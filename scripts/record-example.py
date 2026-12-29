#!/usr/bin/env python3
"""Record a real multi-turn run of the INSTALLED plugin in Claude Code (headless).

Developer tool only; no skill calls it. Usage:
  python3 scripts/record-example.py <case.json> <out-dir>

case.json: {"title": "...", "workdir_files": {"dest": "src"}, "turns": ["first prompt", "reply", ...],
            "allowed_tools": "Read Write Glob Grep Skill",
            "disallowed_tools": "Bash WebFetch WebSearch"}  (both optional; these are the defaults)
Writes <out-dir>/<slug>.md (readable transcript) and <slug>.jsonl (raw stream-json events).
Requires the plugin installed: claude plugin marketplace add <repo>; claude plugin install contractor-skills@contractor-skills
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path


class EventScrubber:
    """Drops base64 payloads (photos read by the assistant) from raw events so transcripts stay small."""

    BASE64 = re.compile(r"^[A-Za-z0-9+/=\s]{2000,}$")

    def _is_blob(self, value) -> bool:
        return isinstance(value, str) and len(value) > 2000 and bool(self.BASE64.match(value))

    def scrub(self, obj):
        if isinstance(obj, dict):
            for key, value in list(obj.items()):
                obj[key] = "<base64 omitted>" if self._is_blob(value) else self.scrub(value)
        elif isinstance(obj, list):
            for i, value in enumerate(obj):
                obj[i] = "<base64 omitted>" if self._is_blob(value) else self.scrub(value)
        return obj


class ClaudeRun:
    DEFAULT_DISALLOWED = "Bash WebFetch WebSearch"

    def __init__(self, workdir: Path, allowed_tools: str, disallowed_tools: str = DEFAULT_DISALLOWED, timeout: int = 420):
        self.workdir = workdir
        self.allowed_tools = allowed_tools
        self.disallowed_tools = disallowed_tools
        self.timeout = timeout
        self.session_id = None
        self.events = []

    def send(self, prompt: str) -> list:
        cmd = ["claude", "-p", prompt, "--output-format", "stream-json", "--verbose",
               "--allowedTools", self.allowed_tools,
               "--disallowedTools", self.disallowed_tools]
        if self.session_id:
            cmd += ["--resume", self.session_id]
        proc = subprocess.run(cmd, cwd=self.workdir, capture_output=True, text=True,
                              timeout=self.timeout, stdin=subprocess.DEVNULL)
        turn_events = [json.loads(line) for line in proc.stdout.splitlines() if line.strip().startswith("{")]
        for ev in turn_events:
            if ev.get("session_id"):
                self.session_id = ev["session_id"]
        self.events.extend(turn_events)
        return turn_events


class TranscriptWriter:
    def __init__(self, title: str, workdir: Path):
        self.lines = [f"# {title}", "",
                      f"Recorded {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')} by `scripts/record-example.py`: "
                      "a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. "
                      "Tool calls are summarized; full events are in the matching `.jsonl`.", ""]
        self.replacements = [(str(workdir), "<job-folder>")]

    def _clean(self, text: str) -> str:
        for old, new in self.replacements:
            text = text.replace(old, new)
        return text

    def init(self, events: list):
        for ev in events:
            if ev.get("type") == "system" and ev.get("subtype") == "init":
                cmds = [c for c in ev.get("slash_commands", []) if c.startswith("contractor-skills")]
                ours = [p for p in ev.get("plugins", []) if p["name"] == "contractor-skills"]
                plugins = [f"{p['name']}@{p.get('version')}" for p in ours]
                self.replacements += [(p["path"], "<plugin-root>") for p in ours if p.get("path")]
                self.lines += [f"Session init: plugin {', '.join(plugins) or 'NOT LOADED'}; skills/commands: {', '.join(cmds)}", ""]
                return

    def turn(self, prompt: str, events: list):
        self.lines += ["---", "", "**Contractor:**", "", "> " + self._clean(prompt).replace("\n", "\n> "), ""]
        for ev in events:
            if ev.get("type") != "assistant":
                continue
            for c in ev["message"].get("content", []):
                if c.get("type") == "tool_use":
                    inp = json.dumps(c.get("input", {}))
                    self.lines += [f"`[tool] {c['name']} {self._clean(inp)[:220]}`", ""]
                elif c.get("type") == "text" and c["text"].strip():
                    self.lines += ["**Assistant:**", "", self._clean(c["text"]).strip(), ""]
        result = next((e for e in events if e.get("type") == "result"), None)
        if result and result.get("subtype") != "success":
            self.lines += [f"_Run ended: {result.get('subtype')}_", ""]

    def files(self, workdir: Path, before: set):
        new = sorted(str(p.relative_to(workdir)) for p in workdir.rglob("*") if p.is_file() and str(p.relative_to(workdir)) not in before)
        if new:
            self.lines += ["---", "", "**Files the assistant saved (after the contractor said where):** " + ", ".join(f"`{n}`" for n in new), ""]
        return new

    def text(self) -> str:
        return "\n".join(self.lines) + "\n"


class ExampleCase:
    def __init__(self, case_path: Path, repo: Path):
        self.spec = json.loads(case_path.read_text())
        self.slug = case_path.stem
        self.repo = repo

    def run(self, out_dir: Path):
        workdir = Path(tempfile.mkdtemp(prefix=f"cs-{self.slug}-"))
        try:
            for dest, src in self.spec.get("workdir_files", {}).items():
                target = workdir / dest
                target.parent.mkdir(parents=True, exist_ok=True)
                src_path = self.repo / src
                shutil.copytree(src_path, target) if src_path.is_dir() else shutil.copy(src_path, target)
            before = {str(p.relative_to(workdir)) for p in workdir.rglob("*") if p.is_file()}
            run = ClaudeRun(workdir, self.spec.get("allowed_tools", "Read Write Glob Grep Skill"),
                            self.spec.get("disallowed_tools", ClaudeRun.DEFAULT_DISALLOWED))
            writer = TranscriptWriter(self.spec["title"], workdir)
            for i, prompt in enumerate(self.spec["turns"]):
                events = run.send(prompt)
                if i == 0:
                    writer.init(events)
                writer.turn(prompt, events)
            saved = writer.files(workdir, before)
            out_dir.mkdir(parents=True, exist_ok=True)
            (out_dir / f"{self.slug}.md").write_text(writer.text())
            with open(out_dir / f"{self.slug}.jsonl", "w") as fh:
                scrubber = EventScrubber()
                for ev in run.events:
                    fh.write(writer._clean(json.dumps(scrubber.scrub(ev))) + "\n")
            saved_dir = out_dir / "saved-files" / self.slug
            for rel in saved:
                (saved_dir / rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy(workdir / rel, saved_dir / rel)
            print(f"{self.slug}: {len(self.spec['turns'])} turns, saved {saved}")
        finally:
            shutil.rmtree(workdir, ignore_errors=True)


if __name__ == "__main__":
    repo_root = Path(__file__).resolve().parent.parent
    ExampleCase(Path(sys.argv[1]), repo_root).run(Path(sys.argv[2]))

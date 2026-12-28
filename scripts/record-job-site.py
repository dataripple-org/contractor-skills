#!/usr/bin/env python3
"""Record real headless Claude Code runs that build a Contractor Skills job site.

Developer tool only; no skill calls it. Unlike record-example.py, every session in one case
shares the same working folder, so a second session (a second job) adds to the job site the
first session made. Each session is a separate conversation (no --resume between sessions).

Usage:
  python3 scripts/record-job-site.py <case.json> <out-dir> [--plugin-dir plugin] [--model <id>] [--state /tmp/x.json]

With --state, each call runs only the next turn and saves progress there, so a long recording can
be driven one bounded call at a time.

case.json: {"title": "...", "workdir_files": {"dest": "src"}, "allowed_tools": "...",
            "sessions": [{"name": "...", "turns": ["prompt", "reply", ...]}, ...]}

Run it with a clean, temporary CLAUDE_CONFIG_DIR. Authentication comes only from the environment
the caller sets for this one command; nothing is hardcoded or stored. The script looks at the auth
environment variables only to scrub their values out of everything it writes.
Writes <out-dir>/<case>.md (readable transcript), <case>.jsonl (raw events, photo bytes dropped)
and <out-dir>/site/ (a copy of the job site folder the assistant wrote).
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path


class SecretScrubber:
    """Removes auth values present in this process's environment from any text written out."""

    ENV_NAMES = ("CLAUDE_CODE_OAUTH_TOKEN", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN")

    def __init__(self):
        self.values = [os.environ[n] for n in self.ENV_NAMES if os.environ.get(n) and len(os.environ[n]) >= 8]

    def clean(self, text: str) -> str:
        for value in self.values:
            text = text.replace(value, "<redacted>")
        return text


class Base64Scrubber:
    """Drops base64 payloads (photos the assistant read) from raw events so transcripts stay small."""

    BASE64 = re.compile(r"^[A-Za-z0-9+/=\s]{2000,}$")

    def scrub(self, obj):
        if isinstance(obj, dict):
            return {k: self.scrub(v) for k, v in obj.items()}
        if isinstance(obj, list):
            return [self.scrub(v) for v in obj]
        if isinstance(obj, str) and len(obj) > 2000 and self.BASE64.match(obj):
            return "<base64 omitted>"
        return obj


class HeadlessSession:
    """One conversation: the first turn starts it, later turns --resume it."""

    def __init__(self, workdir: Path, plugin_dir: Path, allowed_tools: str, model: str, timeout: int = 560):
        self.workdir = workdir
        self.plugin_dir = plugin_dir
        self.allowed_tools = allowed_tools
        self.model = model
        self.timeout = timeout
        self.session_id = None
        self.timed_out = False
        self.events = []

    def send(self, prompt: str) -> list:
        cmd = ["claude", "-p", prompt, "--output-format", "stream-json", "--verbose",
               "--plugin-dir", str(self.plugin_dir),
               "--allowedTools", self.allowed_tools,
               "--disallowedTools", "WebFetch WebSearch",
               "--model", self.model]
        if self.session_id:
            cmd += ["--resume", self.session_id]
        self.timed_out = False
        try:
            proc = subprocess.run(cmd, cwd=self.workdir, capture_output=True, text=True,
                                  timeout=self.timeout, stdin=subprocess.DEVNULL)
            stdout, stderr = proc.stdout, proc.stderr
        except subprocess.TimeoutExpired as exc:
            self.timed_out = True
            stdout = exc.stdout.decode() if isinstance(exc.stdout, bytes) else (exc.stdout or "")
            stderr = ""
        events = [json.loads(line) for line in stdout.splitlines() if line.strip().startswith("{")]
        if self.timed_out:
            events.append({"type": "result", "subtype": "recorder_timeout_will_continue"})
        if not events:
            events = [{"type": "result", "subtype": "error_no_output", "stderr_tail": stderr[-400:]}]
        for ev in events:
            if ev.get("session_id"):
                self.session_id = ev["session_id"]
        self.events.extend(events)
        return events


class TranscriptWriter:
    def __init__(self, title: str, workdir: Path, plugin_dir: Path, model: str, sha: str, secrets: SecretScrubber):
        self.secrets = secrets
        self.replacements = [(str(workdir), "<job-folder>"), (str(plugin_dir), "<plugin-root>"), (str(Path.home()), "<home>")]
        self.lines = [f"# {title}", "",
                      f"Recorded {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')} by `scripts/record-job-site.py`: "
                      f"real headless Claude Code runs (`claude -p`, model `{model}`) with the plugin loaded by `--plugin-dir` "
                      f"from a local clone at `{sha}`, in a brand-new temporary `CLAUDE_CONFIG_DIR`. Every session shares one "
                      "working folder, so the second job is added to the job site the first one made. Tool calls are summarized; "
                      "full events are in the matching `.jsonl`.", ""]

    def clean(self, text: str) -> str:
        for old, new in self.replacements:
            text = text.replace(old, new)
        return self.secrets.clean(text)

    def session(self, name: str):
        self.lines += ["", f"## Session: {name}", "", "_New conversation; same working folder._", ""]

    def init(self, events: list):
        for ev in events:
            if ev.get("type") == "system" and ev.get("subtype") == "init":
                ours = [p for p in ev.get("plugins", []) if p.get("name") == "contractor-skills"]
                skills = [s for s in ev.get("skills", []) + ev.get("slash_commands", []) if str(s).startswith("contractor-skills")]
                self.lines += [f"Session init: plugin {', '.join(p['name'] for p in ours) or 'NOT LOADED'}; "
                               f"skills: {', '.join(sorted(set(map(str, skills))))}; tools: {', '.join(ev.get('tools', []))}", ""]
                return

    def turn(self, prompt: str, events: list):
        self.lines += ["---", "", "**Contractor:**", "", "> " + self.clean(prompt).replace("\n", "\n> "), ""]
        for ev in events:
            if ev.get("type") != "assistant":
                continue
            for c in ev["message"].get("content", []):
                if c.get("type") == "tool_use":
                    inp = json.dumps(c.get("input", {}))
                    self.lines += [f"`[tool] {c['name']} {self.clean(inp)[:220]}`", ""]
                elif c.get("type") == "text" and c["text"].strip():
                    self.lines += ["**Assistant:**", "", self.clean(c["text"]).strip(), ""]
        result = next((e for e in events if e.get("type") == "result"), None)
        if result:
            self.lines += [f"_Turn result: {result.get('subtype')}, {result.get('num_turns', '?')} model turns, "
                           f"{round(result.get('duration_ms', 0) / 1000)} s_", ""]

    def files(self, new: list):
        if new:
            self.lines += ["---", "", "**Files in the working folder after this session:** " + ", ".join(f"`{n}`" for n in new), ""]

    def text(self) -> str:
        return "\n".join(self.lines) + "\n"


class JobSiteCase:
    def __init__(self, case_path: Path, repo: Path, plugin_dir: Path, model: str):
        self.spec = json.loads(case_path.read_text())
        self.slug = case_path.stem
        self.repo = repo
        self.plugin_dir = plugin_dir.resolve()
        self.model = model
        self.secrets = SecretScrubber()

    def sha(self) -> str:
        out = subprocess.run(["git", "rev-parse", "HEAD"], cwd=self.repo, capture_output=True, text=True)
        return out.stdout.strip() or "unknown"

    def stage_inputs(self, workdir: Path):
        for dest, src in self.spec.get("workdir_files", {}).items():
            target = workdir / dest
            target.parent.mkdir(parents=True, exist_ok=True)
            src_path = self.repo / src
            shutil.copytree(src_path, target) if src_path.is_dir() else shutil.copy(src_path, target)

    @staticmethod
    def listing(workdir: Path) -> list:
        return sorted(str(p.relative_to(workdir)) for p in workdir.rglob("*") if p.is_file())

    def run(self, out_dir: Path, state_path: Path = None):
        """Run every turn, or with state_path only the next pending turn (resumable across calls)."""
        state = RecorderState(state_path)
        if state.data is None:
            workdir = Path(tempfile.mkdtemp(prefix=f"cs-{self.slug}-"))
            self.stage_inputs(workdir)
            state.start(workdir, self.sha())
        workdir = Path(state.data["workdir"])
        writer = TranscriptWriter(self.spec["title"], workdir, self.plugin_dir, self.model, state.data["sha"], self.secrets)
        if state.data["lines"]:
            writer.lines = state.data["lines"]
        tools = self.spec.get("allowed_tools", "Read Write Edit Glob Grep Skill")
        sessions = self.spec["sessions"]
        while state.data["session"] < len(sessions):
            session = sessions[state.data["session"]]
            run = HeadlessSession(workdir, self.plugin_dir, tools, self.model)
            run.session_id = state.data["session_id"]
            i = state.data["turn"]
            resuming = bool(state.data.get("continue"))
            if i == 0 and not resuming:
                writer.session(session["name"])
                state.data["events"].append({"type": "recorder_session", "name": session["name"]})
            prompt = "Please continue where you left off." if state.data.get("continue") else session["turns"][i]
            events = run.send(prompt)
            if i == 0 and not resuming:
                writer.init(events)
            writer.turn(prompt, events)
            state.data["events"] += events
            print(f"{self.slug} / {session['name']} / turn {i + 1}: {next((e.get('subtype') for e in events if e.get('type') == 'result'), '?')}", flush=True)
            state.data["session_id"] = run.session_id
            state.data["continue"] = run.timed_out and bool(run.session_id)
            state.data["turn"] = i if state.data["continue"] else i + 1
            if state.data["turn"] >= len(session["turns"]):
                writer.files(self.listing(workdir))
                state.data.update(session=state.data["session"] + 1, turn=0, session_id=None)
            state.data["lines"] = writer.lines
            state.save()
            if state.path and state.data["session"] < len(sessions):
                print("pending turns remain; run again with the same --state", flush=True)
                return
        self.finish(out_dir, workdir, writer, state.data["events"])
        state.clear()

    def finish(self, out_dir: Path, workdir: Path, writer, all_events: list):
        try:
            out_dir.mkdir(parents=True, exist_ok=True)
            (out_dir / f"{self.slug}.md").write_text(writer.text())
            scrub = Base64Scrubber()
            with open(out_dir / f"{self.slug}.jsonl", "w") as fh:
                for ev in all_events:
                    fh.write(writer.clean(json.dumps(scrub.scrub(ev))) + "\n")
            site = workdir / "dataripple-jobs"
            if site.is_dir():
                target = out_dir / "site" / "dataripple-jobs"
                shutil.rmtree(target, ignore_errors=True)
                shutil.copytree(site, target)
            print(f"{self.slug}: wrote transcript and {'site copy' if site.is_dir() else 'NO site folder'}")
        finally:
            shutil.rmtree(workdir, ignore_errors=True)


class RecorderState:
    """Progress of a resumable recording, kept in a JSON file outside the repo (never committed).
    Holds raw events, so it is scrubbed of auth values before every write."""

    def __init__(self, path: Path = None):
        self.path = path
        self.data = json.loads(path.read_text()) if path and path.exists() else None

    def start(self, workdir: Path, sha: str):
        self.data = {"workdir": str(workdir), "sha": sha, "session": 0, "turn": 0,
                     "session_id": None, "lines": [], "events": []}

    def save(self):
        if self.path:
            self.path.write_text(SecretScrubber().clean(json.dumps(self.data)))

    def clear(self):
        if self.path and self.path.exists():
            self.path.unlink()


if __name__ == "__main__":
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit("Usage: python3 scripts/record-job-site.py <case.json> <out-dir> [--plugin-dir plugin] [--model <id>]")
    opts = {"--plugin-dir": "plugin", "--model": "claude-sonnet-5-5", "--state": None}
    for flag in opts:
        if flag in args:
            opts[flag] = args[args.index(flag) + 1]
    repo_root = Path(__file__).resolve().parent.parent
    JobSiteCase(Path(args[0]), repo_root, repo_root / opts["--plugin-dir"], opts["--model"]).run(
        Path(args[1]), Path(opts["--state"]) if opts["--state"] else None)

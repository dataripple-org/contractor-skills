#!/usr/bin/env node
// Local checks for the Contractor Skills plugin. No dependencies.
// Run from the repo root: node scripts/validate.mjs
// Exit code 1 on any error. Placeholders are reported as TODO warnings.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

class Report {
  constructor() { this.errors = []; this.warnings = []; this.passes = 0; }
  error(msg) { this.errors.push(msg); }
  warn(msg) { this.warnings.push(msg); }
  check(ok, msg) { if (ok) this.passes += 1; else this.error(msg); return ok; }
  print() {
    for (const w of this.warnings) console.log(`TODO  ${w}`);
    for (const e of this.errors) console.log(`FAIL  ${e}`);
    console.log(`\n${this.passes} checks passed, ${this.errors.length} failed, ${this.warnings.length} TODO.`);
    return this.errors.length === 0;
  }
}

class Repo {
  constructor(root) { this.root = root; }
  path(rel) { return join(this.root, rel); }
  exists(rel) { return existsSync(this.path(rel)); }
  read(rel) { return readFileSync(this.path(rel), 'utf8'); }
  json(rel) { return JSON.parse(this.read(rel)); }
  files(dir = '.') {
    const out = [];
    const walk = (abs) => {
      for (const name of readdirSync(abs)) {
        if (name === '.git' || name === 'node_modules') continue;
        const p = join(abs, name);
        if (statSync(p).isDirectory()) walk(p); else out.push(relative(this.root, p));
      }
    };
    walk(this.path(dir));
    return out;
  }
}

class ManifestChecks {
  static PLACEHOLDER = 'placeholder.invalid';
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const files = ['plugin.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
      '.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json'];
    const m = {};
    for (const f of files) {
      if (!this.report.check(this.repo.exists(f), `${f} is missing`)) continue;
      try { m[f] = this.repo.json(f); this.report.check(true, ''); }
      catch (e) { this.report.error(`${f} is not valid JSON: ${e.message}`); }
    }
    const portable = m['plugin.json'], claude = m['.claude-plugin/plugin.json'], codex = m['.codex-plugin/plugin.json'];
    if (portable && claude && codex) this.identity(portable, claude, codex);
    if (portable) this.portable(portable);
    if (codex) this.codex(codex);
    if (m['.claude-plugin/marketplace.json'] && portable) this.claudeMarketplace(m['.claude-plugin/marketplace.json'], portable);
    if (m['.agents/plugins/marketplace.json'] && portable) this.codexMarketplace(m['.agents/plugins/marketplace.json'], portable);
    for (const [f, data] of Object.entries(m)) this.placeholders(f, data);
  }

  identity(...manifests) {
    for (const key of ['name', 'version', 'description']) {
      const values = new Set(manifests.map((x) => JSON.stringify(x[key])));
      this.report.check(values.size === 1, `"${key}" differs between plugin.json, .claude-plugin/plugin.json and .codex-plugin/plugin.json`);
    }
    const name = manifests[0].name;
    this.report.check(typeof name === 'string' && name.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name), `name "${name}" must be kebab-case, ≤64 chars`);
    this.report.check(/^\d+\.\d+\.\d+/.test(manifests[0].version || ''), 'version must be semver');
  }

  portable(p) {
    this.report.check(p.$schema === 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json', 'plugin.json needs the Agent Plugins $schema');
    this.report.check(!('extensions' in p), 'plugin.json must not have "extensions" (it would silently override .codex-plugin/plugin.json)');
  }

  codex(c) {
    const r = this.report;
    r.check(!('$schema' in c), '.codex-plugin/plugin.json must omit $schema');
    r.check(c.description && c.description.length <= 4000, 'codex description required, ≤4000');
    r.check(c.author && c.author.name && c.author.name.length <= 120, 'codex author.name required, ≤120');
    r.check(c.skills === './skills/', 'codex "skills" must be "./skills/" (the one shared skills folder)');
    for (const banned of ['mcpServers', 'apps', 'hooks']) r.check(!(banned in c), `codex manifest must not declare "${banned}" (skills-only, no hooks)`);
    const oa = (c.extensions && c.extensions['com.openai']) || {};
    r.check(!('hooks' in oa), 'extensions.com.openai must not declare hooks');
    if (oa.onboardingSkill) r.check(this.repo.exists(oa.onboardingSkill), `onboardingSkill ${oa.onboardingSkill} not found`);
    const i = c.interface || {};
    const limits = { displayName: 30, shortDescription: 30, longDescription: 4000, developerName: 80 };
    for (const [k, max] of Object.entries(limits)) r.check(typeof i[k] === 'string' && i[k].length > 0 && i[k].length <= max, `interface.${k} required, ≤${max} chars (is ${i[k] ? i[k].length : 'missing'})`);
    r.check(typeof i.category === 'string' && i.category.length > 0, 'interface.category required');
    r.check(Array.isArray(i.capabilities) && i.capabilities.length <= 20 && i.capabilities.every((s) => s.length <= 120), 'interface.capabilities: array, ≤20 items, ≤120 chars each');
    const prompts = Array.isArray(i.defaultPrompt) ? i.defaultPrompt : i.defaultPrompt ? [i.defaultPrompt] : [];
    r.check(prompts.length <= 3 && prompts.every((s) => s.length <= 128) && new Set(prompts).size === prompts.length, 'interface.defaultPrompt: ≤3 unique, ≤128 chars');
    for (const k of ['composerIcon', 'logo']) r.check(typeof i[k] === 'string' && i[k].startsWith('./') && this.repo.exists(i[k]), `interface.${k} must be a ./ path to an existing file`);
    for (const k of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) {
      r.check(typeof i[k] === 'string' && i[k].startsWith('https://') && i[k].length <= 1024, `interface.${k} must be HTTPS`);
    }
  }

  claudeMarketplace(mk, portable) {
    const entry = (mk.plugins || []).find((p) => p.name === portable.name);
    if (!this.report.check(Boolean(entry), '.claude-plugin/marketplace.json does not list the plugin')) return;
    this.report.check(entry.source === './', 'Claude marketplace source must be "./" (plugin at repo root)');
    this.report.check(entry.version === portable.version, 'Claude marketplace version must match plugin version');
  }

  codexMarketplace(mk, portable) {
    const entry = (mk.plugins || []).find((p) => p.name === portable.name);
    if (!this.report.check(Boolean(entry), '.agents/plugins/marketplace.json does not list the plugin')) return;
    this.report.check(entry.source && entry.source.path === './', 'Codex marketplace source.path must be "./"');
    this.report.check(entry.policy && entry.policy.installation && entry.policy.authentication && entry.category, 'Codex marketplace entry needs policy.installation, policy.authentication and category');
  }

  placeholders(file, data) {
    const walk = (v, path) => {
      if (typeof v === 'string' && v.includes(ManifestChecks.PLACEHOLDER)) this.report.warn(`${file} ${path} is a placeholder (${v})`);
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    };
    walk(data, '');
  }
}

class SkillChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const dirs = readdirSync(this.repo.path('skills')).filter((d) => statSync(this.repo.path(`skills/${d}`)).isDirectory());
    this.report.check(dirs.length >= 1, 'no skills found in skills/');
    const menu = this.repo.exists('skills/contractor-skills/SKILL.md') ? this.repo.read('skills/contractor-skills/SKILL.md') : '';
    this.report.check(menu.length > 0, 'entry skill skills/contractor-skills/SKILL.md is missing');
    for (const d of dirs) this.skill(d, menu);
  }

  skill(dir, menu) {
    const rel = `skills/${dir}/SKILL.md`;
    if (!this.report.check(this.repo.exists(rel), `${rel} is missing`)) return;
    const text = this.repo.read(rel);
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!this.report.check(Boolean(fm), `${rel} needs YAML frontmatter`)) return;
    const name = (/^name:\s*(.+)$/m.exec(fm[1]) || [])[1];
    const desc = (/^description:\s*(.+)$/m.exec(fm[1]) || [])[1];
    this.report.check(name === dir, `${rel} name "${name}" must equal folder "${dir}"`);
    this.report.check(desc && desc.length >= 20, `${rel} needs a real description`);
    this.report.check(!/\b(Claude|ChatGPT|Codex|OpenAI|Anthropic)\b/.test(text.slice(fm[0].length)), `${rel} must use provider-neutral wording`);
    for (const ref of text.matchAll(/`((?:templates|examples)\/[^`]+)`/g)) {
      this.report.check(this.repo.exists(`skills/${dir}/${ref[1]}`), `${rel} references missing file ${ref[1]}`);
    }
    if (dir !== 'contractor-skills') {
      const label = dir.replace(/-/g, ' ');
      this.report.check(menu.toLowerCase().includes(label), `entry menu doesn't mention skill "${dir}" (add a line to skills/contractor-skills/SKILL.md)`);
    }
  }
}

class HardLineChecks {
  // The free plugin is prompt-and-response only (docs/RULES.md).
  static HOOK_EVENTS = /\b(SessionStart|SessionEnd|UserPromptSubmit|PreToolUse|PostToolUse|PostToolUseFailure|Stop|SubagentStop|PreCompact|Notification)\b/;
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const all = this.repo.files();
    this.report.check(!this.repo.exists('hooks'), 'hooks/ must not exist (Codex auto-discovers hooks/hooks.json)');
    this.report.check(!all.some((f) => /(^|\/)hooks\.json$/.test(f)), 'no hooks.json files allowed');
    for (const f of ['.mcp.json', 'mcp.json', '.app.json', '.lsp.json', 'settings.json']) this.report.check(!this.repo.exists(f), `${f} must not exist (skills-only plugin)`);
    for (const f of ['commands', 'agents', 'bin', 'monitors']) this.report.check(!this.repo.exists(f), `${f}/ must not exist (use skills; nothing that runs on its own)`);
    const manifests = ['plugin.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json'];
    for (const f of manifests) {
      const raw = this.repo.read(f);
      this.report.check(!/"(hooks|mcpServers|apps|monitors|lspServers|userConfig|channels)"\s*:/.test(raw), `${f} declares a hook/server/background component`);
      this.report.check(!HardLineChecks.HOOK_EVENTS.test(raw), `${f} mentions a hook event`);
    }
    for (const f of all.filter((x) => x.startsWith('skills/'))) {
      const t = this.repo.read(f);
      this.report.check(!/\b(cron|setInterval|crontab|launchd|systemd|nohup)\b/i.test(t), `${f} mentions scheduling/background tooling`);
      this.report.check(!/https?:\/\/(?!placeholder\.invalid)/.test(t), `${f} contains a URL (skills make no network calls)`);
    }
  }
}

const root = fileURLToPath(new URL('..', import.meta.url));
const repo = new Repo(root);
const report = new Report();
new ManifestChecks(repo, report).run();
new SkillChecks(repo, report).run();
new HardLineChecks(repo, report).run();
process.exit(report.print() ? 0 : 1);

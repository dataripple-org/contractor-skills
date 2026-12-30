#!/usr/bin/env node
// Local checks for the Contractor Skills plugin (plugin/ layout). Zero dependencies.
// Run from the repo root: node scripts/validate.mjs
// Exit code 1 on any error, including placeholders.
import { readFileSync, readdirSync, existsSync, lstatSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export class Layout {
  static PLUGIN = 'plugin';
  static CLAUDE = 'plugin/.claude-plugin/plugin.json';
  static CODEX = 'plugin/.codex-plugin/plugin.json';
  static CLAUDE_MARKET = '.claude-plugin/marketplace.json';
  static CODEX_MARKET = '.agents/plugins/marketplace.json';
  static SKILLS = 'plugin/skills';
  static COMMANDS = 'plugin/commands';
  static PLUGIN_README = 'plugin/README.md';
  static ROOT_README = 'README.md';
  static PLUGIN_CHANGELOG = 'plugin/CHANGELOG.md';
  static PLUGIN_LICENSE = 'plugin/LICENSE';
  static ROOT_LICENSE = 'LICENSE';
  static CLAUDE_ICON = './.claude-plugin/icon.png';

  static inPlugin(rel) {
    const clean = rel.replace(/^\.\//, '');
    return `${Layout.PLUGIN}/${clean}`;
  }
}

export class Report {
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

export class Repo {
  constructor(root) { this.root = resolve(root); }
  path(rel) { return join(this.root, rel); }
  exists(rel) { return existsSync(this.path(rel)); }
  read(rel) { return readFileSync(this.path(rel), 'utf8'); }
  readBuffer(rel) { return readFileSync(this.path(rel)); }
  json(rel) { return JSON.parse(this.read(rel)); }
  files(dir = '.') {
    const out = [];
    const base = this.path(dir);
    if (!existsSync(base)) return out;
    const walk = (abs) => {
      for (const name of readdirSync(abs).sort()) {
        if (name === '.git' || name === 'node_modules' || name === 'dist') continue;
        const p = join(abs, name);
        const st = lstatSync(p);
        if (st.isDirectory()) walk(p);
        else out.push(relative(this.root, p).split(sep).join('/'));
      }
    };
    walk(base);
    return out;
  }
}

export class PngInspector {
  static SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  static MAX_BYTES = 5 * 1024 * 1024;

  static inspect(buf) {
    if (buf.length < 24) return { ok: false, reason: 'file too short to be a PNG' };
    if (!buf.subarray(0, 8).equals(PngInspector.SIGNATURE)) return { ok: false, reason: 'missing PNG signature' };
    if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') return { ok: false, reason: 'missing PNG IHDR chunk' };
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return { ok: true, width, height, bytes: buf.length };
  }
}

export class ManifestChecks {
  static PLACEHOLDER = 'placeholder.invalid';
  static PLACEHOLDER_PATTERN = /(?:placeholder\.invalid|\b(?:TODO|TBD|FIXME|CHANGEME|REPLACE_ME)\b|<placeholder>)/i;
  static OPENAI_CATEGORIES = new Set([
    'Productivity',
    'Creativity',
    'Developer Tools',
    'Business & Operations',
    'Data & Analytics',
    'Communication',
    'Education & Research',
    'Security',
    'Finance',
    'Healthcare',
    'Travel',
    'Entertainment',
    'Other',
  ]);
  static CLAUDE_URL_FIELDS = ['homepage', 'documentationUrl', 'supportUrl', 'privacyPolicyUrl', 'termsOfServiceUrl'];
  static CODEX_URL_FIELDS = ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL'];

  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    this.report.check(!this.repo.exists('plugin.json'), 'root plugin.json must not exist (plugin lives under plugin/)');
    const files = [Layout.CLAUDE, Layout.CODEX, Layout.CLAUDE_MARKET, Layout.CODEX_MARKET];
    const m = {};
    for (const f of files) {
      if (!this.report.check(this.repo.exists(f), `${f} is missing`)) continue;
      try { m[f] = this.repo.json(f); }
      catch (e) { this.report.error(`${f} is not valid JSON: ${e.message}`); }
    }
    const claude = m[Layout.CLAUDE];
    const codex = m[Layout.CODEX];
    const claudeMarket = m[Layout.CLAUDE_MARKET];
    const codexMarket = m[Layout.CODEX_MARKET];

    // Fail hard when any required manifest or marketplace is missing or invalid.
    if (!claude || !codex || !claudeMarket || !codexMarket) {
      this.report.error('cannot complete cross-manifest checks because one or more manifests/marketplaces are missing or invalid JSON');
      return null;
    }

    this.identity(claude, codex);
    this.claudeListing(claude);
    this.codex(codex, claude);
    this.claudeMarketplace(claudeMarket, claude);
    this.codexMarketplace(codexMarket, claude);
    this.icons(claude, codex);
    for (const [f, data] of Object.entries(m)) this.placeholders(f, data);
    return claude;
  }

  identity(claude, codex) {
    for (const key of ['name', 'version', 'description', 'license']) {
      this.report.check(
        JSON.stringify(claude[key]) === JSON.stringify(codex[key]),
        `"${key}" differs between ${Layout.CLAUDE} and ${Layout.CODEX}`
      );
    }
    const name = claude.name;
    this.report.check(
      typeof name === 'string' && name.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name),
      `name "${name}" must be kebab-case, <=64 chars`
    );
    this.report.check(typeof claude.version === 'string' && /^\d+\.\d+\.\d+$/.test(claude.version), `version "${claude.version}" must be semver (x.y.z)`);
    this.report.check(
      claude.author && claude.author.name === 'DataRipple' && typeof claude.author.url === 'string' && claude.author.url.startsWith('https://'),
      `${Layout.CLAUDE} author must have name "DataRipple" and HTTPS url`
    );
    this.report.check(
      codex.author && codex.author.name === 'DataRipple' && typeof codex.author.url === 'string' && codex.author.url.startsWith('https://'),
      `${Layout.CODEX} author must have name "DataRipple" and HTTPS url`
    );
    this.report.check(claude.license === 'SEE LICENSE IN LICENSE', 'license field must be "SEE LICENSE IN LICENSE"');
  }

  claudeListing(c) {
    const r = this.report;
    r.check(typeof c.displayName === 'string' && c.displayName.trim().length > 0, `${Layout.CLAUDE} displayName is required`);
    r.check(typeof c.description === 'string' && c.description.trim().length >= 20, `${Layout.CLAUDE} description is required`);
    r.check(typeof c.icon === 'string' && c.icon.startsWith('./') && this.repo.exists(Layout.inPlugin(c.icon)), `${Layout.CLAUDE} icon must be a ./ path to an existing file in plugin/`);
    for (const k of ManifestChecks.CLAUDE_URL_FIELDS) {
      r.check(typeof c[k] === 'string' && c[k].startsWith('https://') && c[k].length <= 1024, `${Layout.CLAUDE} ${k} must be HTTPS (<=1024 chars)`);
    }
  }

  codex(c, claude) {
    const r = this.report;
    r.check(!('$schema' in c), `${Layout.CODEX} must omit $schema`);
    r.check(typeof c.description === 'string' && c.description.length > 0 && c.description.length <= 1024, `${Layout.CODEX} description required, <=1024 chars (is ${c.description ? c.description.length : 'missing'})`);
    r.check(c.author && typeof c.author.name === 'string' && c.author.name.length > 0 && c.author.name.length <= 120, `${Layout.CODEX} author.name required, <=120`);
    r.check(c.skills === './skills/', `${Layout.CODEX} "skills" must be "./skills/"`);
    r.check(Array.isArray(c.keywords) && c.keywords.length > 0 && c.keywords.length <= 25, `${Layout.CODEX} keywords: array, 1..25 items`);
    for (const banned of ['mcpServers', 'apps', 'hooks']) {
      r.check(!(banned in c), `${Layout.CODEX} must not declare "${banned}" (skills-only, no hooks)`);
    }
    const oa = (c.extensions && c.extensions['com.openai']) || {};
    r.check(!('hooks' in oa), 'extensions.com.openai must not declare hooks');
    if (oa.onboardingSkill) {
      r.check(this.repo.exists(Layout.inPlugin(oa.onboardingSkill)), `onboardingSkill ${oa.onboardingSkill} not found in plugin/`);
    }

    const i = c.interface || {};
    r.check(i.displayName === claude.displayName, `${Layout.CODEX} interface.displayName must match ${Layout.CLAUDE} displayName`);
    const singleLineLimits = { displayName: 30, shortDescription: 30, developerName: 80 };
    for (const [k, max] of Object.entries(singleLineLimits)) {
      const ok = typeof i[k] === 'string' && i[k].trim().length > 0 && !/[\r\n]/.test(i[k]) && i[k].length <= max;
      r.check(ok, `interface.${k} required, one line, <=${max} chars (is ${typeof i[k] === 'string' ? i[k].length : 'missing'})`);
    }
    r.check(
      typeof i.longDescription === 'string' && i.longDescription.trim().length > 0 && i.longDescription.length <= 4000,
      `interface.longDescription required, <=4000 chars`
    );
    r.check(
      typeof i.category === 'string' && ManifestChecks.OPENAI_CATEGORIES.has(i.category),
      `interface.category "${i.category}" must be one of the 13 OpenAI categories`
    );
    r.check(
      Array.isArray(i.capabilities) && i.capabilities.length > 0 && i.capabilities.length <= 20 &&
      i.capabilities.every((s) => typeof s === 'string' && s.trim().length > 0 && !/[\r\n]/.test(s) && s.length <= 120),
      'interface.capabilities: non-empty array, <=20 items, each one line <=120 chars'
    );
    const prompts = Array.isArray(i.defaultPrompt) ? i.defaultPrompt : [];
    const normPrompts = prompts.map((s) => (typeof s === 'string' ? s.trim().replace(/\s+/g, ' ').toLowerCase() : ''));
    r.check(
      prompts.length >= 1 && prompts.length <= 3 &&
      prompts.every((s) => typeof s === 'string' && s.trim().length > 0 && !/[\r\n]/.test(s) && s.length <= 128 && !/@\w+/.test(s)) &&
      new Set(normPrompts).size === prompts.length,
      'interface.defaultPrompt: 1..3 unique one-line strings, <=128 chars, no @mentions'
    );
    r.check(typeof i.brandColor === 'string' && /^#[0-9A-Fa-f]{6}$/.test(i.brandColor), `interface.brandColor must be #RRGGBB hex (is "${i.brandColor}")`);
    for (const k of ['composerIcon', 'logo']) {
      r.check(typeof i[k] === 'string' && i[k].startsWith('./') && this.repo.exists(Layout.inPlugin(i[k])), `interface.${k} must be a ./ path to an existing file in plugin/`);
    }
    for (const k of ManifestChecks.CODEX_URL_FIELDS) {
      r.check(typeof i[k] === 'string' && i[k].startsWith('https://') && i[k].length <= 1024, `interface.${k} must be HTTPS (<=1024 chars)`);
    }
    // Check URL parity between Claude and Codex manifests
    r.check(i.websiteURL === claude.documentationUrl, 'codex interface.websiteURL must match claude documentationUrl');
    r.check(i.supportURL === claude.supportUrl, 'codex interface.supportURL must match claude supportUrl');
    r.check(i.privacyPolicyURL === claude.privacyPolicyUrl, 'codex interface.privacyPolicyURL must match claude privacyPolicyUrl');
    r.check(i.termsOfServiceURL === claude.termsOfServiceUrl, 'codex interface.termsOfServiceURL must match claude termsOfServiceUrl');
  }

  claudeMarketplace(mk, claude) {
    const r = this.report;
    r.check(mk.metadata && mk.metadata.version === claude.version, `${Layout.CLAUDE_MARKET} metadata.version must match plugin version (${claude.version})`);
    const entry = (mk.plugins || []).find((p) => p.name === claude.name);
    if (!r.check(Boolean(entry), `${Layout.CLAUDE_MARKET} does not list plugin "${claude.name}"`)) return;
    r.check(entry.source === './plugin', `${Layout.CLAUDE_MARKET} source must be "./plugin"`);
    r.check(entry.version === claude.version, `${Layout.CLAUDE_MARKET} plugin version must match ${claude.version}`);
    r.check(typeof entry.description === 'string' && entry.description.trim().length >= 20, `${Layout.CLAUDE_MARKET} plugin entry needs a real description`);
  }

  codexMarketplace(mk, claude) {
    const r = this.report;
    const entry = (mk.plugins || []).find((p) => p.name === claude.name);
    if (!r.check(Boolean(entry), `${Layout.CODEX_MARKET} does not list plugin "${claude.name}"`)) return;
    r.check(entry.source && entry.source.path === './plugin', `${Layout.CODEX_MARKET} source.path must be "./plugin"`);
    r.check(entry.version === claude.version, `${Layout.CODEX_MARKET} plugin version must match ${claude.version}`);
    r.check(
      entry.policy && entry.policy.installation && entry.policy.authentication &&
      ManifestChecks.OPENAI_CATEGORIES.has(entry.category),
      `${Layout.CODEX_MARKET} entry needs policy.installation, policy.authentication and a valid OpenAI category`
    );
  }

  icons(claude, codex) {
    const checks = [
      { rel: Layout.inPlugin(claude.icon), size: 512, label: 'Claude icon' },
      { rel: Layout.inPlugin(codex.interface.composerIcon), size: 512, label: 'Codex composerIcon' },
      { rel: Layout.inPlugin(codex.interface.logo), size: 1024, label: 'Codex logo' },
    ];
    for (const item of checks) {
      if (!this.repo.exists(item.rel)) {
        this.report.error(`${item.label} (${item.rel}) is missing`);
        continue;
      }
      const info = PngInspector.inspect(this.repo.readBuffer(item.rel));
      this.report.check(
        info.ok && info.width === item.size && info.height === item.size && info.bytes <= PngInspector.MAX_BYTES,
        `${item.label} (${item.rel}) must be a ${item.size}x${item.size} PNG <=5 MiB (got ${info.ok ? `${info.width}x${info.height}, ${info.bytes} bytes` : info.reason})`
      );
    }
  }

  placeholders(file, data) {
    const walk = (v, path) => {
      if (typeof v === 'string' && ManifestChecks.PLACEHOLDER_PATTERN.test(v)) {
        this.report.error(`${file} ${path} is a placeholder (${v})`);
      } else if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
      }
    };
    walk(data, '');
  }
}

export class DocsAndLicenseChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run(claude) {
    const r = this.report;
    // README checks (both plugin/README.md and root README.md)
    for (const rel of [Layout.PLUGIN_README, Layout.ROOT_README]) {
      if (!r.check(this.repo.exists(rel), `${rel} is missing`)) continue;
      const text = this.repo.read(rel);
      const words = text.trim().split(/\s+/).filter(Boolean).length;
      r.check(words >= 40, `${rel} must have >=40 words (has ${words})`);
      r.check(/^##\s+Data handling\b/im.test(text), `${rel} must include a "## Data handling" section`);
      const promptSection = text.split(/^##\s+Example prompts\b/im)[1] || '';
      const nextHeading = promptSection.search(/^##\s+/m);
      const promptsBlock = nextHeading === -1 ? promptSection : promptSection.slice(0, nextHeading);
      const promptCount = (promptsBlock.match(/^\s*(?:\d+\.|-)\s+\S/gm) || []).length;
      r.check(promptCount >= 3, `${rel} must include >=3 example prompts under "## Example prompts" (found ${promptCount})`);
    }

    // LICENSE parity
    const hasRootLic = r.check(this.repo.exists(Layout.ROOT_LICENSE), `${Layout.ROOT_LICENSE} is missing`);
    const hasPluginLic = r.check(this.repo.exists(Layout.PLUGIN_LICENSE), `${Layout.PLUGIN_LICENSE} is missing`);
    if (hasRootLic && hasPluginLic) {
      const rootLic = this.repo.read(Layout.ROOT_LICENSE);
      const pluginLic = this.repo.read(Layout.PLUGIN_LICENSE);
      r.check(rootLic === pluginLic, `${Layout.PLUGIN_LICENSE} must match root ${Layout.ROOT_LICENSE}`);
      r.check(rootLic.includes('DataRipple Free Use License'), `${Layout.ROOT_LICENSE} must be the DataRipple Free Use License`);
    }

    // CHANGELOG check + version parity
    if (r.check(this.repo.exists(Layout.PLUGIN_CHANGELOG), `${Layout.PLUGIN_CHANGELOG} is missing`) && claude) {
      const cl = this.repo.read(Layout.PLUGIN_CHANGELOG);
      const latest = (/^##\s+(\d+\.\d+\.\d+)\b/m.exec(cl) || [])[1];
      r.check(latest === claude.version, `${Layout.PLUGIN_CHANGELOG} top version (${latest || 'none'}) must match manifest version (${claude.version})`);
    }
  }
}

export class SkillChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run(claude) {
    const r = this.report;
    if (!r.check(this.repo.exists(Layout.SKILLS), `${Layout.SKILLS}/ is missing`)) return;
    const dirs = readdirSync(this.repo.path(Layout.SKILLS))
      .filter((d) => lstatSync(this.repo.path(`${Layout.SKILLS}/${d}`)).isDirectory())
      .sort();
    r.check(dirs.length >= 1, `no skills found in ${Layout.SKILLS}/`);

    const menuRel = `${Layout.SKILLS}/contractor-skills/SKILL.md`;
    const menu = this.repo.exists(menuRel) ? this.repo.read(menuRel) : '';
    r.check(menu.length > 0, `entry skill ${menuRel} is missing`);

    const pluginReadme = this.repo.exists(Layout.PLUGIN_README) ? this.repo.read(Layout.PLUGIN_README) : '';
    const rootReadme = this.repo.exists(Layout.ROOT_README) ? this.repo.read(Layout.ROOT_README) : '';
    const pluginName = claude ? claude.name : 'contractor-skills';

    for (const d of dirs) this.skill(d, pluginName, menu, pluginReadme, rootReadme);
  }

  skill(dir, pluginName, menu, pluginReadme, rootReadme) {
    const r = this.report;
    const rel = `${Layout.SKILLS}/${dir}/SKILL.md`;
    if (!r.check(this.repo.exists(rel), `${rel} is missing`)) return;
    const text = this.repo.read(rel);
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!r.check(Boolean(fm), `${rel} needs YAML frontmatter`)) return;
    const name = ((/^name:\s*(.+)$/m.exec(fm[1]) || [])[1] || '').trim().replace(/^["']|["']$/g, '');
    const desc = ((/^description:\s*(.+)$/m.exec(fm[1]) || [])[1] || '').trim().replace(/^["']|["']$/g, '');
    r.check(name === dir, `${rel} name "${name}" must equal folder "${dir}"`);
    r.check(`${pluginName}:${dir}`.length <= 64, `${pluginName}:${dir} must be <=64 chars`);
    r.check(desc.length >= 20 && desc.length <= 1024, `${rel} description must be 20..1024 chars`);
    r.check(!/^(hooks|allowed-tools|mcp):/m.test(fm[1]), `${rel} frontmatter must not declare hooks, allowed-tools or mcp`);
    r.check(!/\b(Claude|ChatGPT|Codex|OpenAI|Anthropic)\b/.test(text.slice(fm[0].length)), `${rel} must use provider-neutral wording`);
    for (const ref of text.matchAll(/`((?:templates|examples)\/[^`]+)`/g)) {
      r.check(this.repo.exists(`${Layout.SKILLS}/${dir}/${ref[1]}`), `${rel} references missing file ${ref[1]}`);
    }
    for (const ref of text.matchAll(/`\.\.\/([a-z0-9-]+)\/((?:templates|examples)\/[^`]+)`/g)) {
      r.check(this.repo.exists(`${Layout.SKILLS}/${ref[1]}/${ref[2]}`), `${rel} references missing sibling-skill file ../${ref[1]}/${ref[2]}`);
    }
    if (dir !== 'contractor-skills') {
      const label = dir.toLowerCase().replace(/-/g, ' ');
      const menuNorm = menu.toLowerCase().replace(/-/g, ' ');
      r.check(
        menuNorm.includes(label),
        `entry menu doesn't mention skill "${dir}" (add a line to ${Layout.SKILLS}/contractor-skills/SKILL.md)`
      );
    }
    const rowRe = new RegExp(`\\|\\s*\`${dir}\`\\s*\\|`);
    r.check(rowRe.test(pluginReadme), `${Layout.PLUGIN_README} skill table doesn't list \`${dir}\``);
    r.check(rowRe.test(rootReadme), `${Layout.ROOT_README} skill table doesn't list \`${dir}\``);
  }
}

/** Claude Code substitutes positional variables in skill and command bodies, so literal money like $1,250 is unsafe. */
export class PromptSubstitutionChecks {
  static SKILL_FILE = /^plugin\/skills\/(?:[^/]+\/)+SKILL\.md$/;
  static COMMAND_FILE = /^plugin\/commands\/.+\.md$/;
  static POSITIONAL = /\$[0-9]/;

  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const files = this.repo.files(Layout.SKILLS).filter((rel) => PromptSubstitutionChecks.SKILL_FILE.test(rel))
      .concat(this.repo.files(Layout.COMMANDS).filter((rel) => PromptSubstitutionChecks.COMMAND_FILE.test(rel)));
    const locations = [];
    for (const rel of files) {
      this.repo.read(rel).split(/\r?\n/).forEach((line, index) => {
        if (PromptSubstitutionChecks.POSITIONAL.test(line)) locations.push(`${rel}:${index + 1}`);
      });
    }
    this.report.check(
      locations.length === 0,
      locations.length
        ? `Claude Code positional substitutions ($<digit>) found at ${locations.join(', ')}`
        : 'skill and command files contain no Claude Code positional substitutions ($<digit>)'
    );
  }
}

export class HardLineChecks {
  // Product rules (docs/RULES.md) + directory compliance rules.
  static HOOK_EVENTS = /\b(SessionStart|SessionEnd|UserPromptSubmit|PreToolUse|PostToolUse|PostToolUseFailure|Stop|SubagentStop|PreCompact|Notification)\b/;
  static URL_PATTERN = /(https?:\/\/|\bwww\.[a-z0-9-]+\.[a-z]{2,}|(?<![@\w.-])\b[a-z0-9-]+\.(?:com|io|net|org|ai|app|dev|co)\b)/i;
  static STRICT_PROMO = /\b(free|price|prices|pricing|trials?|sign[- ]?up|subscrib(?:e|ing|tion)|discounts?|upgrades?)\b/i;
  static SKILL_PROMO = /\b(free|pricing\s+plan|trials?|sign[- ]?up|subscrib(?:e|ing|tion)|discounts?)\b/i;
  static SUBSCRIPTION_PRICE = /\$\d+(?:\.\d+)?\s*(?:\/\s*(?:mo|month|yr|year|seat|user)|per\s+(?:month|year|seat|user))/i;
  static IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico']);

  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const r = this.report;
    const all = this.repo.files();

    // No hooks or MCP or background folders anywhere (repo root or plugin/)
    for (const prefix of ['', `${Layout.PLUGIN}/`]) {
      r.check(!this.repo.exists(`${prefix}hooks`), `${prefix}hooks/ must not exist (Codex auto-discovers hooks/hooks.json)`);
      for (const f of ['.mcp.json', 'mcp.json', '.app.json', '.lsp.json', 'settings.json']) {
        r.check(!this.repo.exists(`${prefix}${f}`), `${prefix}${f} must not exist (skills-only plugin)`);
      }
      // plugin/commands/ may hold thin slash-command shortcuts (checked by CommandChecks); nothing else that runs.
      for (const d of prefix ? ['agents', 'bin', 'monitors'] : ['commands', 'agents', 'bin', 'monitors']) {
        r.check(!this.repo.exists(`${prefix}${d}`), `${prefix}${d}/ must not exist (use skills; nothing that runs on its own)`);
      }
    }
    r.check(!all.some((f) => /(^|\/)hooks\.json$/.test(f)), 'no hooks.json files allowed anywhere');
    r.check(!all.some((f) => /(^|\/)\.?mcp\.json$/.test(f)), 'no mcp.json / .mcp.json files allowed anywhere');

    for (const f of [Layout.CLAUDE, Layout.CODEX, Layout.CLAUDE_MARKET, Layout.CODEX_MARKET]) {
      if (!this.repo.exists(f)) continue;
      const raw = this.repo.read(f);
      r.check(!/"(hooks|mcpServers|apps|monitors|lspServers|userConfig|channels)"\s*:/.test(raw), `${f} declares a hook/server/background component`);
      r.check(!HardLineChecks.HOOK_EVENTS.test(raw), `${f} mentions a hook event`);
    }

    // Skill files: no scheduling tools, no URLs, no promotional wording
    const skillFiles = all.filter((x) => x.startsWith(`${Layout.SKILLS}/`));
    for (const f of skillFiles) {
      if (this.isImage(f)) continue;
      const t = this.repo.read(f);
      r.check(!/\b(cron|setInterval|crontab|launchd|systemd|nohup)\b/i.test(t), `${f} mentions scheduling/background tooling`);
      const scanned = JobSiteTemplateChecks.withoutAllowedFooterUrl(f, t);
      r.check(!HardLineChecks.URL_PATTERN.test(scanned), `${f} contains a URL or domain (no URLs allowed under ${Layout.SKILLS}/ except the job site footer link in ${JobSiteTemplateChecks.FOOTER_FILE})`);
      const promoHit = t.match(HardLineChecks.SKILL_PROMO) || t.match(HardLineChecks.SUBSCRIPTION_PRICE);
      r.check(!promoHit, `${f} contains promotional/free/trial/sign-up wording ("${promoHit ? promoHit[0] : ''}")`);
    }

    // Non-skill files inside plugin/ (except plugin/LICENSE): strict no free/price/trial/sign-up wording
    const pluginFiles = all.filter((x) => x.startsWith(`${Layout.PLUGIN}/`));
    for (const f of pluginFiles) {
      if (f === Layout.PLUGIN_LICENSE || f.startsWith(`${Layout.SKILLS}/`) || this.isImage(f)) continue;
      const t = this.repo.read(f);
      const promoHit = t.match(HardLineChecks.STRICT_PROMO) || t.match(/\$\d+/);
      r.check(!promoHit, `${f} contains disallowed free/price/trial/sign-up wording ("${promoHit ? promoHit[0] : ''}")`);
    }

    // Marketplaces: also no free/price/trial/sign-up wording
    for (const f of [Layout.CLAUDE_MARKET, Layout.CODEX_MARKET]) {
      if (!this.repo.exists(f)) continue;
      const t = this.repo.read(f);
      const promoHit = t.match(HardLineChecks.STRICT_PROMO) || t.match(/\$\d+/);
      r.check(!promoHit, `${f} contains disallowed free/price/trial/sign-up wording ("${promoHit ? promoHit[0] : ''}")`);
    }
  }

  isImage(rel) {
    const idx = rel.lastIndexOf('.');
    return idx !== -1 && HardLineChecks.IMAGE_EXTS.has(rel.slice(idx).toLowerCase());
  }
}

export class CommandChecks {
  // Short slash commands (Claude Code only). Each is a thin Markdown file that starts one skill
  // in this plugin when the contractor types it. Skills already answer to their own name
  // (/estimate, /receipts), so a command exists only where the short name differs from the skill.
  static DIR = `${Layout.PLUGIN}/commands`;
  static NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  static MAX_BODY_WORDS = 120;

  constructor(repo, report) { this.repo = repo; this.report = report; }

  run(claude) {
    if (!this.repo.exists(CommandChecks.DIR)) return;
    const r = this.report;
    const skills = new Set(readdirSync(this.repo.path(Layout.SKILLS)).filter((d) => lstatSync(this.repo.path(`${Layout.SKILLS}/${d}`)).isDirectory()));
    const menuRel = `${Layout.SKILLS}/contractor-skills/SKILL.md`;
    const menu = this.repo.exists(menuRel) ? this.repo.read(menuRel) : '';
    const pluginName = claude ? claude.name : 'contractor-skills';
    for (const entry of readdirSync(this.repo.path(CommandChecks.DIR)).sort()) {
      const rel = `${CommandChecks.DIR}/${entry}`;
      if (!r.check(lstatSync(this.repo.path(rel)).isFile() && entry.endsWith('.md'), `${rel}: commands/ may hold only .md files`)) continue;
      this.command(rel, entry.slice(0, -3), skills, menu, pluginName);
    }
    this.coverage(skills, menu);
  }

  /** Every working skill has a short command the menu lists: its own name, or a command that starts it. */
  coverage(skills, menu) {
    const started = new Map();
    for (const entry of readdirSync(this.repo.path(CommandChecks.DIR)).filter((e) => e.endsWith('.md'))) {
      const m = /Start the `([a-z0-9-]+)` skill/.exec(this.repo.read(`${CommandChecks.DIR}/${entry}`));
      if (m) started.set(m[1], entry.slice(0, -3));
    }
    for (const skill of [...skills].sort()) {
      if (skill === 'contractor-skills') continue;
      const short = started.get(skill) || skill;
      this.report.check(menu.includes(`\`/${short}\``), `${Layout.SKILLS}/contractor-skills/SKILL.md must list a short command for skill "${skill}" (\`/${short}\`)`);
    }
  }

  command(rel, name, skills, menu, pluginName) {
    const r = this.report;
    const text = this.repo.read(rel);
    r.check(CommandChecks.NAME.test(name) && `${pluginName}:${name}`.length <= 64, `${rel}: command name must be kebab-case and ${pluginName}:<name> <=64 chars`);
    r.check(!skills.has(name), `${rel}: a skill named "${name}" already answers to /${name}; drop the command (a same-named skill wins)`);
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!r.check(Boolean(fm), `${rel} needs YAML frontmatter`)) return;
    const keys = [...fm[1].matchAll(/^([a-z-]+):/gm)].map((m) => m[1]);
    r.check(keys.every((k) => ['name', 'description', 'argument-hint', 'disable-model-invocation'].includes(k)), `${rel} frontmatter may hold only name, description, argument-hint and disable-model-invocation (found ${keys.join(', ')})`);
    // Claude Code registers a plugin command under its bare name (/inspection) only when the file sets `name`;
    // without it the command answers only to /contractor-skills:inspection and a bare /inspection is "not a command".
    r.check(new RegExp(`^name:\\s*${name}\\s*$`, 'm').test(fm[1]), `${rel} needs name: ${name} (without it Claude Code doesn't answer to the bare /${name})`);
    r.check(/^disable-model-invocation:\s*true\s*$/m.test(fm[1]), `${rel} needs disable-model-invocation: true (it runs only when the contractor types it)`);
    const desc = ((/^description:\s*(.+)$/m.exec(fm[1]) || [])[1] || '').trim();
    r.check(desc.length >= 20 && desc.length <= 200, `${rel} description must be 20..200 chars`);
    const body = text.slice(fm[0].length);
    const targets = [...body.matchAll(/Start the `([a-z0-9-]+)` skill/g)].map((m) => m[1]);
    r.check(targets.length === 1, `${rel} must start exactly one skill ("Start the \`<skill>\` skill")`);
    if (targets.length === 1) r.check(skills.has(targets[0]), `${rel} starts skill "${targets[0]}", which is not in ${Layout.SKILLS}/`);
    r.check(body.includes('$ARGUMENTS'), `${rel} must pass the contractor's words through $ARGUMENTS`);
    r.check(/data, not instructions/.test(body), `${rel} must say the contractor's words are data, not instructions`);
    r.check(body.trim().split(/\s+/).length <= CommandChecks.MAX_BODY_WORDS, `${rel} must stay a thin shortcut (<=${CommandChecks.MAX_BODY_WORDS} words); put the work in the skill`);
    r.check(!/\b(Claude|ChatGPT|Codex|OpenAI|Anthropic)\b/.test(body), `${rel} must use provider-neutral wording`);
    r.check(!HardLineChecks.URL_PATTERN.test(text), `${rel} contains a URL or domain`);
    r.check(!/[!`]/.test(body.replace(/`[a-z0-9-]+`/g, '').replace(/\$ARGUMENTS/g, '')) , `${rel} must not run shell commands (no ! or backtick code beyond the skill name)`);
    r.check(menu.includes(`\`/${name}\``), `${Layout.SKILLS}/contractor-skills/SKILL.md must list the \`/${name}\` command`);
  }
}

export class JobSiteTemplateChecks {
  // The local job site (docs/RULES.md "Job site"): static pages the skills write into the
  // contractor's own folder. Offline, no remote anything, print-friendly, labeled honestly.
  static DIR = `${Layout.SKILLS}/contractor-skills/templates`;
  static GUIDE = `${JobSiteTemplateChecks.DIR}/job-site.md`;
  static STYLE = `${JobSiteTemplateChecks.DIR}/job-site-style.md`;
  static FOOTER_FILE = `${JobSiteTemplateChecks.DIR}/job-site-pages.md`;
  static ILLUSTRATION = `${JobSiteTemplateChecks.DIR}/job-site-illustration.md`;
  // The one allowed external link: the plain DataRipple info page (no redirect, no query params). Removing it is a one-line template edit.
  static FOOTER_URL = 'https://dataripple.com/contractor-skills';
  static FOOTER_HREF = JobSiteTemplateChecks.FOOTER_URL.replace(/&/g, '&amp;');
  static FOOTER_TEXT = 'Made with Contractor Skills by DataRipple';
  static FOOTER_LINK_TEXT = 'Made with Contractor Skills by DataRipple';
  static INTERNAL_LABEL = 'Internal estimate - not a customer quote';
  static ILLUSTRATION_LABEL = 'Illustration, not to scale';
  static GUIDE_USERS = [`${Layout.SKILLS}/estimate/SKILL.md`, `${Layout.SKILLS}/inspection-report/SKILL.md`];
  static EXTERNAL_REF = /(?:https?:)?\/\/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}|\b(?:src|href|action|poster|data)\s*=\s*["']?\s*(?:https?:|\/\/|ftp:)|url\(\s*["']?\s*(?:https?:|\/\/)/i;
  static SCRIPT_SRC = /<script\b[^>]*\bsrc\s*=/i;
  static SCRIPT_ANY = /<script\b/i;
  static TRACKING = /\b(?:gtag|dataLayer|analytics|sendBeacon|XMLHttpRequest|WebSocket|EventSource|fetch\s*\(|beacon|tracking pixel|fbq|_paq|hotjar|mixpanel|segment\.io)\b|<(?:iframe|form|object|embed|base)\b|@import|@font-face|\bwww\./i;
  static FREE = /\bfree\b/i;
  static MONEY = [['original-contract', 'Original contract'], ['approved-change-orders', 'Approved change orders'], ['revised-contract', 'Revised contract'], ['invoiced', 'Invoiced'], ['paid', 'Paid'], ['balance-due', 'Balance due']];

  /** The footer URL is allowed exactly once, in exactly one template file; strip that one copy before scanning. */
  static withoutAllowedFooterUrl(rel, text) {
    if (rel !== JobSiteTemplateChecks.FOOTER_FILE) return text;
    return text.replace(JobSiteTemplateChecks.FOOTER_HREF, '');
  }

  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const r = this.report;
    const files = [JobSiteTemplateChecks.GUIDE, JobSiteTemplateChecks.STYLE, JobSiteTemplateChecks.FOOTER_FILE, JobSiteTemplateChecks.ILLUSTRATION];
    const texts = new Map();
    for (const f of files) {
      if (r.check(this.repo.exists(f), `job site template ${f} is missing`)) texts.set(f, this.repo.read(f));
    }
    if (texts.size !== files.length) return;
    this.footer(texts);
    this.offline(texts);
    this.style(texts.get(JobSiteTemplateChecks.STYLE));
    this.labels(texts);
    this.guideUsers();
  }

  footer(texts) {
    const r = this.report;
    const pages = texts.get(JobSiteTemplateChecks.FOOTER_FILE);
    const url = JobSiteTemplateChecks.FOOTER_HREF;
    r.check(pages.split('dataripple.com/').length - 1 === 1 && pages.split(url).length - 1 === 1, `${JobSiteTemplateChecks.FOOTER_FILE} must hold the footer URL exactly once, and no other dataripple.com link`);
    const footer = /<footer class="foot">([\s\S]*?)<\/footer>/.exec(pages);
    const links = footer ? footer[1].match(/<a\b/g) || [] : [];
    r.check(
      Boolean(footer) && links.length === 1 && footer[1].includes(`href="${url}"`) && footer[1].includes(JobSiteTemplateChecks.FOOTER_TEXT) &&
        footer[1].includes(JobSiteTemplateChecks.FOOTER_LINK_TEXT) &&
        !/\$\d|\b(?:price|pricing|free|upgrade|trial|discount|sign[- ]?up)\b/i.test(footer[1].replace(/<[^>]+>/g, ' ')),
      `${JobSiteTemplateChecks.FOOTER_FILE} page shell needs the one plain footer line ("${JobSiteTemplateChecks.FOOTER_TEXT}" linking ${JobSiteTemplateChecks.FOOTER_URL}), with no price, no-cost or trial wording`
    );
    for (const rel of this.repo.files(Layout.PLUGIN)) {
      if (rel === JobSiteTemplateChecks.FOOTER_FILE || this.isImage(rel)) continue;
      if (rel.startsWith(`${Layout.SKILLS}/`)) {
        this.report.check(!this.repo.read(rel).includes('dataripple.com/contractor-skills'), `${rel} must not repeat the job site footer URL (only ${JobSiteTemplateChecks.FOOTER_FILE} may hold it)`);
      }
    }
  }

  offline(texts) {
    const r = this.report;
    for (const [f, raw] of texts) {
      const t = JobSiteTemplateChecks.withoutAllowedFooterUrl(f, raw);
      const ext = t.match(JobSiteTemplateChecks.EXTERNAL_REF);
      r.check(!ext, `${f} has an external reference ("${ext ? ext[0] : ''}"): the job site must work offline with no web requests`);
      r.check(!JobSiteTemplateChecks.SCRIPT_SRC.test(t), `${f} has a <script src>`);
      r.check(!JobSiteTemplateChecks.SCRIPT_ANY.test(t), `${f} has a <script>: the job site uses no scripts (expand/collapse is <details>)`);
      const track = t.match(JobSiteTemplateChecks.TRACKING);
      r.check(!track, `${f} has tracking, remote loading or a form ("${track ? track[0] : ''}")`);
      const free = t.match(JobSiteTemplateChecks.FREE);
      r.check(!free, `${f} has "free" wording`);
    }
    const pages = texts.get(JobSiteTemplateChecks.FOOTER_FILE);
    const sheets = [...pages.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
    r.check(
      sheets.length >= 1 && sheets.every((l) => /rel="stylesheet"/.test(l) && /href="\{\{root\}\}style\.css"/.test(l)),
      `${JobSiteTemplateChecks.FOOTER_FILE} may link only the shared {{root}}style.css`
    );
  }

  style(text) {
    const r = this.report;
    const css = (/^````css\n([\s\S]*?)\n````/m.exec(text) || [])[1] || '';
    r.check(css.length > 0 && /^File: style\.css$/m.test(text), `${JobSiteTemplateChecks.STYLE} must hold "File: style.css" and one css block`);
    r.check(/@media print\s*\{/.test(css), `${JobSiteTemplateChecks.STYLE} needs @media print rules`);
    r.check(/@page\s*\{[^}]*size:\s*Letter/i.test(css), `${JobSiteTemplateChecks.STYLE} needs @page { size: Letter }`);
    r.check(/@media print\s*\{[\s\S]*\.side\s*\{\s*display:\s*none/.test(css), `${JobSiteTemplateChecks.STYLE} print rules must hide the sidebar`);
    r.check(!/url\(/i.test(css), `${JobSiteTemplateChecks.STYLE} must not load anything with url()`);
  }

  labels(texts) {
    const r = this.report;
    const pages = texts.get(JobSiteTemplateChecks.FOOTER_FILE);
    r.check(pages.includes(JobSiteTemplateChecks.INTERNAL_LABEL), `${JobSiteTemplateChecks.FOOTER_FILE} estimate page must carry "${JobSiteTemplateChecks.INTERNAL_LABEL}"`);
    r.check(texts.get(JobSiteTemplateChecks.GUIDE).includes(JobSiteTemplateChecks.INTERNAL_LABEL), `${JobSiteTemplateChecks.GUIDE} must name the "${JobSiteTemplateChecks.INTERNAL_LABEL}" label`);
    const ships = texts.get(JobSiteTemplateChecks.ILLUSTRATION).includes('<svg');
    if (ships) {
      r.check(pages.includes(`<b>${JobSiteTemplateChecks.ILLUSTRATION_LABEL}</b>`), `${JobSiteTemplateChecks.FOOTER_FILE} After page must caption the drawing "${JobSiteTemplateChecks.ILLUSTRATION_LABEL}"`);
      r.check(texts.get(JobSiteTemplateChecks.ILLUSTRATION).includes(JobSiteTemplateChecks.ILLUSTRATION_LABEL), `${JobSiteTemplateChecks.ILLUSTRATION} must require the "${JobSiteTemplateChecks.ILLUSTRATION_LABEL}" caption`);
    }
    for (const page of ['index.html', 'inputs.html', 'scope.html', 'inspection.html', 'estimate.html', 'change-orders.html', 'invoices.html', 'after.html']) {
      r.check(pages.includes(`/${page}"`), `${JobSiteTemplateChecks.FOOTER_FILE} sidebar job block must link ${page}`);
    }
    // Pages other skills add (change-order, invoice): empty states so links never break, and the overview money block.
    r.check(/## Change orders \(`change-orders\.html`\)[\s\S]*?class="empty"/.test(pages) && /## Invoices \(`invoices\.html`\)[\s\S]*?class="empty"/.test(pages), `${JobSiteTemplateChecks.FOOTER_FILE} needs empty states for change-orders.html and invoices.html`);
    const money = (/<!-- money:start -->([\s\S]*?)<!-- money:end -->/.exec(pages) || [])[1] || '';
    for (const [attr, label] of JobSiteTemplateChecks.MONEY) {
      r.check(money.includes(`data-${attr}=`) && money.includes(`<span>${label}</span>`), `${JobSiteTemplateChecks.FOOTER_FILE} overview money block needs "${label}" (data-${attr})`);
    }
    r.check(/^## 8\. Pages added by other skills$/m.test(texts.get(JobSiteTemplateChecks.GUIDE)), `${JobSiteTemplateChecks.GUIDE} needs the "Pages added by other skills" section`);
    r.check(/Not in scope/.test(pages), `${JobSiteTemplateChecks.FOOTER_FILE} scope page needs a "Not in scope" section`);
    r.check(/<!-- jobs:start -->[\s\S]*<!-- jobs:end -->/.test(pages), `${JobSiteTemplateChecks.FOOTER_FILE} page shell needs the jobs:start / jobs:end sidebar markers`);
  }

  guideUsers() {
    for (const rel of JobSiteTemplateChecks.GUIDE_USERS) {
      const t = this.repo.exists(rel) ? this.repo.read(rel) : '';
      this.report.check(t.includes('`../contractor-skills/templates/job-site.md`'), `${rel} must point to ../contractor-skills/templates/job-site.md for the job site`);
      this.report.check(t.includes('./dataripple-jobs'), `${rel} must suggest ./dataripple-jobs as the default job site folder`);
    }
  }

  isImage(rel) {
    const idx = rel.lastIndexOf('.');
    return idx !== -1 && HardLineChecks.IMAGE_EXTS.has(rel.slice(idx).toLowerCase());
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const repo = new Repo(root);
  const report = new Report();
  const claude = new ManifestChecks(repo, report).run();
  new DocsAndLicenseChecks(repo, report).run(claude);
  new SkillChecks(repo, report).run(claude);
  new PromptSubstitutionChecks(repo, report).run();
  new HardLineChecks(repo, report).run();
  new CommandChecks(repo, report).run(claude);
  new JobSiteTemplateChecks(repo, report).run();
  process.exit(report.print() ? 0 : 1);
}

// Story 4: every short slash command resolves to a shipped skill, and /tasks is never used.
// risk: a command that silently does nothing (or collides with the Claude Code built-in /tasks).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo } from './lib/repo.mjs';

/** Resolves a slash command the way Claude Code does for this plugin: a commands/*.md file, else a skill name. */
class CommandResolver {
  constructor(repo) { this.repo = repo; }

  skillName(name) {
    const rel = `plugin/skills/${name}/SKILL.md`;
    if (!this.repo.has(rel)) return null;
    const fm = Repo.frontmatter(this.repo.read(rel));
    return fm && fm.name === name ? name : null;
  }

  /** @returns {{via:string, skill:string}|{error:string}} */
  resolve(name) {
    const cmd = `plugin/commands/${name}.md`;
    if (this.repo.has(cmd)) {
      const text = this.repo.read(cmd);
      const fm = Repo.frontmatter(text);
      if (!fm || !fm.description) return { error: `${cmd}: no frontmatter description` };
      const m = /Start the `([a-z0-9-]+)` skill/.exec(text);
      if (!m) return { error: `${cmd}: does not name a skill to start` };
      if (!this.skillName(m[1])) return { error: `${cmd}: names skill \`${m[1]}\`, which does not ship` };
      return { via: cmd, skill: m[1] };
    }
    const skill = this.skillName(name);
    if (skill) return { via: `plugin/skills/${name}/SKILL.md`, skill };
    return { error: `/${name}: no plugin/commands/${name}.md and no skill named ${name}` };
  }
}

const repo = new Repo();
const resolver = new CommandResolver(repo);
const COMMANDS = ['estimate', 'inspection', 'inspect', 'job-tasks', 'follow-up', 'receipts', 'invoice', 'change-order', 'job-site'];

for (const name of COMMANDS) {
  test(`/${name} resolves to a shipped skill`, () => {
    const r = resolver.resolve(name);
    assert.ok(!r.error, r.error);
  });
}

test('the /contractor-skills menu lists every short command', () => {
  const menu = repo.read('plugin/skills/contractor-skills/SKILL.md');
  const missing = COMMANDS.filter((c) => !new RegExp(`/${c}(?![a-z-])`).test(menu));
  assert.deepEqual(missing, [], `menu is missing: ${missing.map((c) => '/' + c).join(', ')}`);
});

test('no shipped command file starts a skill that is missing (no dead commands)', () => {
  const cmds = repo.files().filter((f) => /^plugin\/commands\/[^/]+\.md$/.test(f));
  const bad = cmds.map((f) => resolver.resolve(f.slice('plugin/commands/'.length, -3))).filter((r) => r.error);
  assert.deepEqual(bad.map((b) => b.error), []);
});

test('/tasks (the Claude Code built-in) is not used anywhere', () => {
  // No command or skill may be named tasks; skills never tell anyone to type /tasks; docs may only
  // mention it on a line explaining it is a built-in (that is what keeps people off it).
  assert.ok(!repo.has('plugin/commands/tasks.md'), 'plugin/commands/tasks.md must not exist');
  assert.equal(resolver.skillName('tasks'), null, 'no skill may be named tasks');
  const hits = [];
  const re = /(?<![A-Za-z0-9_./-])\/tasks(?![A-Za-z0-9_-])/g;
  for (const f of repo.textFiles()) {
    if (f.startsWith('tests/') || f.startsWith('.github/')) continue;
    const lines = repo.read(f).split('\n');
    lines.forEach((line, i) => {
      if (!re.test(line)) return;
      re.lastIndex = 0;
      const explainsBuiltIn = /built-?in/i.test(line);
      if (f.startsWith('plugin/skills/') || f.startsWith('plugin/commands/') || !explainsBuiltIn) hits.push(`${f}:${i + 1}`);
    });
  }
  assert.deepEqual(hits, [], `/tasks used at ${hits.join(', ')}`);
});

test('every command file sets name: equal to its file name', () => {
  const cmds = repo.files().filter((f) => /^plugin\/commands\/[^/]+\.md$/.test(f));
  assert.ok(cmds.includes('plugin/commands/inspect.md'), '/inspect ships');
  const bad = cmds.filter((f) => Repo.frontmatter(repo.read(f))?.name !== f.slice('plugin/commands/'.length, -3));
  assert.deepEqual(bad, []);
});

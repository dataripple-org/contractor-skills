// Stories 1 and 2: the invoice and change-order skills ship and keep their promises in the text the
// model follows. risk: an invoice or reminder that gets sent, or a draft change order billed as real.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo } from './lib/repo.mjs';

const repo = new Repo();

/** Reads one shipped skill and its templates. */
class Skill {
  constructor(repo, name) {
    this.name = name;
    this.dir = `plugin/skills/${name}`;
    this.exists = repo.has(`${this.dir}/SKILL.md`);
    this.text = this.exists ? repo.read(`${this.dir}/SKILL.md`) : '';
    this.meta = this.exists ? Repo.frontmatter(this.text) : null;
    this.templates = repo.files().filter((f) => f.startsWith(`${this.dir}/templates/`)).map((f) => ({ f, text: repo.read(f) }));
  }
}

const invoice = new Skill(repo, 'invoice');
const changeOrder = new Skill(repo, 'change-order');

test('invoice skill ships with a matching name and a description', () => {
  assert.ok(invoice.exists, 'plugin/skills/invoice/SKILL.md is missing');
  assert.equal(invoice.meta?.name, 'invoice');
  assert.ok(invoice.meta?.description);
});

test('invoice covers deposit, progress and final invoices', () => {
  for (const kind of ['Deposit', 'Progress', 'Final']) assert.match(invoice.text, new RegExp(`\\*\\*${kind}:?\\*\\*`), `no ${kind} rule`);
});

test('payment reminders are polite, firm and final drafts that are never sent or scheduled', () => {
  for (const tone of ['Polite', 'Firm', 'Final notice']) assert.match(invoice.text, new RegExp(`\\*\\*${tone}:?\\*\\*`), `no ${tone} reminder`);
  assert.match(invoice.text, /never send, schedule/i, 'reminders must be drafts that are never sent or scheduled');
  assert.ok(invoice.templates.some((t) => /reminder/.test(t.f)), 'reminder template ships');
});

test('invoices and reminders are labeled drafts', () => {
  assert.match(invoice.text, /Draft invoice\. Review every line/);
});

test('change-order skill ships with a matching name and a description', () => {
  assert.ok(changeOrder.exists);
  assert.equal(changeOrder.meta?.name, 'change-order');
  assert.ok(changeOrder.meta?.description);
});

test('only approved change orders count toward contract totals (drafts never do)', () => {
  const page = changeOrder.templates.find((t) => t.f.endsWith('job-site-page.md'));
  assert.ok(page, 'change-order job-site page template ships');
  assert.match(page.text, /data-status="\{\{draft\|approved\}\}"/, 'each change order row carries draft|approved');
  const rules = [changeOrder.text, page.text, repo.read('plugin/skills/contractor-skills/templates/job-site.md')].join('\n');
  assert.match(rules, /only approved|approved (change orders|ones) only|drafts? (are|is)n't counted|not counted|never counted|don't count|doesn't count/i,
    'the skill must say drafts are not counted in the contract totals');
});

/** Splits Markdown into pipe-table blocks and reads each contract-amount table's labels and status. */
class ContractTables {
  static ROW = /^\s*\|\s*\**([^|*]+?)\**\s*\|[^|]*\$/;

  constructor(text) {
    this.tables = [];
    let cur = [];
    for (const line of text.split(/\r?\n/)) {
      if (/^\s*\|/.test(line)) { cur.push(line); continue; }
      if (cur.length) this.tables.push(cur);
      cur = [];
    }
    if (cur.length) this.tables.push(cur);
  }

  /** Contract-amount tables (an "Original contract" row plus a "This change order" row), as row labels. */
  contractTables() {
    return this.tables
      .map((rows) => rows.map((r) => ContractTables.ROW.exec(r)?.[1].trim()).filter(Boolean))
      .filter((labels) => labels.some((l) => /^Original contract\b/.test(l)) && labels.some((l) => /^This change order\b/.test(l)));
  }
}

const DRAFT_LABELS = ['Current contract (approved changes only)', 'Revised contract if approved (proposed)'];

/** Checks one contract table; returns problems as strings. risk: a draft billed as the new contract. */
function draftTableProblems(labels) {
  const co = labels.find((l) => /^This change order\b/.test(l));
  const problems = [];
  if (/\(proposed/.test(co)) {
    for (const want of DRAFT_LABELS) if (!labels.includes(want)) problems.push(`draft table lacks "${want}"`);
    if (labels.some((l) => /^Revised contract$|new total/i.test(l))) problems.push('draft table calls the proposed figure the revised contract');
  } else if (!/\(approved\)/.test(co)) {
    problems.push(`change order row "${co}" says neither proposed nor approved`);
  }
  return problems;
}

test('change-order template shows a draft as "Current contract (approved changes only)" / "Revised contract if approved (proposed)"', () => {
  // risk: money. A draft change order presented as the revised contract.
  const tpl = changeOrder.templates.find((t) => t.f.endsWith('change-order-template.md'));
  assert.ok(tpl, 'change-order-template.md ships');
  const tables = new ContractTables(tpl.text).contractTables();
  assert.ok(tables.some((l) => l.some((x) => /\(proposed/.test(x))), 'template has a draft contract table');
  for (const labels of tables) assert.deepEqual(draftTableProblems(labels), [], `template table: ${labels.join(' / ')}`);
  const page = changeOrder.templates.find((t) => t.f.endsWith('job-site-page.md'));
  assert.match(page.text, /Draft: "Revised contract if approved \(proposed[,)]/, 'job-site page labels a draft total as proposed');
});

test('every recorded change-order document labels a draft total as proposed, never as the revised contract', () => {
  // risk: money. Recorded turns teach the wording; an old recording would contradict the rule.
  const docs = repo.files().filter((f) => f.startsWith('examples/') && f.endsWith('.md'));
  let checked = 0;
  const bad = [];
  for (const f of docs) {
    for (const labels of new ContractTables(repo.read(f)).contractTables()) {
      checked++;
      for (const p of draftTableProblems(labels)) bad.push(`${f}: ${p}`);
    }
  }
  assert.ok(checked > 0, 'no recorded change-order contract tables found');
  assert.deepEqual(bad, []);
});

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

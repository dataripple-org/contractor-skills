// Stories 2 and 3: every recorded Epic Q job site passes scripts/check-job-site.mjs (8 pages incl.
// Change orders and Invoices; overview money block re-adds to the cent), and a draft change order is
// never counted in the contract totals. risk: money shown to a homeowner that doesn't add up.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Repo, ExampleSites } from './lib/repo.mjs';
import { DataAttrs } from '../scripts/check-job-site.mjs';

/** Runs the repo's own job-site checker on a folder. */
class JobSiteRunner {
  constructor(repo) { this.repo = repo; }
  run(folder) {
    try {
      const out = execFileSync(process.execPath, [this.repo.abs('scripts/check-job-site.mjs'), folder], { cwd: this.repo.root, encoding: 'utf8' });
      return { ok: true, out };
    } catch (e) {
      return { ok: false, out: String(e.stdout || '') + String(e.stderr || '') };
    }
  }
  static failures(out) { return out.split('\n').filter((l) => l.startsWith('FAIL')).slice(0, 15).join('\n'); }
}

const repo = new Repo();
const runner = new JobSiteRunner(repo);
const roots = ExampleSites.roots(repo);

test('Epic Q example job sites exist (change-order input site and shortcut site)', () => {
  assert.ok(roots.includes('examples/inputs/change-order-job-site/dataripple-jobs'));
  assert.ok(roots.some((r) => r.startsWith('examples/job-site/shortcut/site/')));
});

for (const root of roots) {
  test(`check-job-site passes on ${root}`, () => {
    const r = runner.run(root);
    assert.ok(r.ok, `check-job-site failed on ${root}:\n${JobSiteRunner.failures(r.out)}`);
    assert.match(r.out, /change-orders\.html exists/);
    assert.match(r.out, /invoices\.html exists/);
    assert.match(r.out, /Balance due re-added/);
    assert.match(r.out, /Revised contract re-added|Revised contract is "Not given"/);
  });
}

/** A scratch copy of a passing example site with one extra change-order row. */
class ChangeOrderFixture {
  constructor(source) {
    this.dir = mkdtempSync(join(tmpdir(), 'cs-co-'));
    this.root = join(this.dir, 'dataripple-jobs');
    cpSync(source, this.root, { recursive: true });
    this.job = readdirSync(this.root).find((d) => /^\d{4}-\d{2}-\d{2}-/.test(d));
  }
  addRow(status, total) {
    const p = join(this.root, this.job, 'change-orders.html');
    const html = readFileSync(p, 'utf8');
    const row = `<table><tbody><tr data-co="CO-99" data-status="${status}" data-co-total="${total}" data-co-tax-rate="none"><td>CO-99</td></tr></tbody></table>`;
    const doc = '<section data-co-document="CO-99"><p>No tax applies to this change order</p></section>';
    const existing = new DataAttrs(html).rows('data-co');
    const count = existing.length + 1;
    const approved = existing.filter((r) => r['data-status'] === 'approved').length + (status === 'approved' ? 1 : 0);
    const pill = `${count === 1 ? '1 change order' : `${count} change orders`}, ${approved} approved`;
    const withRow = html.replace('</main>', `${row}\n${doc}\n</main>`);
    writeFileSync(p, withRow.replace(/(<span\b[^>]*class="pill"[^>]*>)[^<]*(<\/span>)/i, `$1${pill}$2`));
  }
  dispose() { rmSync(this.dir, { recursive: true, force: true }); }
}

/** A temporary copy of the minimal fixture, used to add a drawing without changing tracked files. */
class IllustrationFixture {
  constructor(source) {
    this.dir = mkdtempSync(join(tmpdir(), 'cs-illustration-'));
    this.root = join(this.dir, 'dataripple-jobs');
    cpSync(source, this.root, { recursive: true });
  }
  addUnlabeledDrawing() {
    const p = join(this.root, '2026-12-29-logo-only', 'after.html');
    const html = readFileSync(p, 'utf8');
    writeFileSync(p, html.replace('</main>', '<figure class="illustration"><svg viewBox="0 0 10 10" role="img"></svg></figure>\n</main>'));
  }
  dispose() { rmSync(this.dir, { recursive: true, force: true }); }
}

test('sidebar logo SVG is not an illustration, but a real unlabeled drawing still fails', () => {
  const source = repo.abs('tests/fixtures/job-site-sidebar-svg/dataripple-jobs');
  const logoOnly = runner.run(source);
  assert.ok(logoOnly.ok, `sidebar logo SVG falsely failed the after-page check:\n${JobSiteRunner.failures(logoOnly.out)}`);

  const drawing = new IllustrationFixture(source);
  try {
    drawing.addUnlabeledDrawing();
    const r = runner.run(drawing.root);
    assert.ok(!r.ok, 'an unlabeled illustration in the marked figure must fail');
    assert.match(r.out, /after\.html: drawing labeled "Illustration, not to scale"/);
  } finally {
    drawing.dispose();
  }
});

/** A copy of the recorded roof site whose estimate has the "no rate given" tax row. */
class NoRateFixture {
  static JOB = '2026-12-29-1418-palm-key-rd-roof';
  static ROW = '<tr><th colspan="5">Tax: not included (add your rate)</th><td class="num" data-tax-rate="not-given">-</td><td></td></tr>';
  constructor(source) {
    this.dir = mkdtempSync(join(tmpdir(), 'cs-norate-'));
    this.root = join(this.dir, 'dataripple-jobs');
    cpSync(source, this.root, { recursive: true });
    this.path = join(this.root, NoRateFixture.JOB, 'estimate.html');
  }
  addRow(row = NoRateFixture.ROW) {
    const html = readFileSync(this.path, 'utf8');
    writeFileSync(this.path, html.replace(/(<td class="num" data-total="[^"]*">[^<]*<\/td><td><\/td><\/tr>)/, `$1\n${row}`));
  }
  /** Mark the overview the way job-site.md tells the skill to (strict per-document tax mode), with the strict notes. */
  markStrictOverview(note = 'Estimate tax is not included yet (no rate given). Balance due = revised contract amount − payments received; tax billed is already included and is not added again.') {
    const path = join(this.root, NoRateFixture.JOB, 'index.html');
    const html = readFileSync(path, 'utf8')
      .replace('<!-- money:start -->', '<!-- money:start -->\n<div data-tax-rounding="per-source-document-once"></div>')
      .replace('<span>Invoiced</span></div>', '<span>Invoiced</span> to date</div>')
      .replace(/<p class="note">Balance due includes tax billed\.[^<]*<\/p>/, `<p class="note">${note}</p>`);
    writeFileSync(path, html);
  }
  dispose() { rmSync(this.dir, { recursive: true, force: true }); }
}

test('no tax rate given is recorded as not-given, never as zero tax', () => {
  const source = repo.abs('examples/job-site/site/dataripple-jobs');
  const good = new NoRateFixture(source);
  const zero = new NoRateFixture(source);
  try {
    good.addRow();
    const unmarked = runner.run(good.root);
    assert.ok(!unmarked.ok, 'a not-given estimate turns on strict tax checks, so an overview without the no-rate caveat must fail');
    assert.match(unmarked.out, /no rate given, so the overview says estimate tax is not included yet/);
    zero.addRow(NoRateFixture.ROW.replace('data-tax-rate="not-given"', 'data-tax-rate="not-given" data-tax="0.00"'));
    const bad = runner.run(zero.root);
    assert.ok(!bad.ok, 'a not-given rate recorded with a zero tax amount must fail');
    good.markStrictOverview();
    const strict = runner.run(good.root);
    assert.ok(strict.ok, `a not-given estimate on a strict-tax overview falsely failed:\n${JobSiteRunner.failures(strict.out)}`);
    assert.match(strict.out, /no rate given, so no tax amount/);
    const invoicesPath = join(good.root, NoRateFixture.JOB, 'invoices.html');
    const invoicesHtml = readFileSync(invoicesPath, 'utf8');
    writeFileSync(invoicesPath, invoicesHtml.replace('</main>', '<span data-contract-total-incl-tax="1.00"></span></main>'));
    assert.ok(!runner.run(good.root).ok, 'a not-given estimate with a stale tax-inclusive invoice contract total must fail');
    writeFileSync(invoicesPath, invoicesHtml);
    const inclusive = new NoRateFixture(source);
    try {
      inclusive.addRow();
      inclusive.markStrictOverview('Contract totals include stated tax. Balance due = revised contract total including stated tax − payments received; tax billed is already included and is not added again.');
      assert.ok(!runner.run(inclusive.root).ok, 'a not-given estimate whose overview calls the contract tax-inclusive must fail');
      const stale = new NoRateFixture(source);
      try {
        stale.addRow(NoRateFixture.ROW.replace('data-tax-rate="not-given"', 'data-tax-rate="not-given" data-taxable-subtotal="100.00"'));
        assert.ok(!runner.run(stale.root).ok, 'a not-given rate with a stale taxable subtotal must fail');
      } finally { stale.dispose(); }
    } finally { inclusive.dispose(); }
  } finally {
    good.dispose();
    zero.dispose();
  }
});

test('a draft change order is not counted in the contract totals; an approved one must be', () => {
  const source = repo.abs('examples/inputs/change-order-job-site/dataripple-jobs');
  const draft = new ChangeOrderFixture(source);
  const approved = new ChangeOrderFixture(source);
  try {
    // Compare with the untouched site, so unrelated example drift doesn't mask or fake the result.
    const fails = (out) => out.split('\n').filter((l) => l.startsWith('FAIL'));
    const base = new Set(fails(runner.run(source).out));
    draft.addRow('draft', '999.00');
    const d = runner.run(draft.root);
    const added = fails(d.out).filter((l) => !base.has(l));
    assert.deepEqual(added, [], 'a draft CO changed the totals check');
    approved.addRow('approved', '999.00');
    const a = runner.run(approved.root);
    assert.ok(!a.ok, 'an approved CO missing from the overview totals must fail the check');
    assert.match(a.out, /FAIL .*Approved change orders re-added = 999\.00/);
  } finally {
    draft.dispose();
    approved.dispose();
  }
});

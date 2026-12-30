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
import { SiteCopy } from './lib/site-fixture.mjs';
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
    assert.match(r.out, /OK: 0 failure\(s\)/);
    assert.match(r.out, /change-orders\.html exists/);
    assert.match(r.out, /invoices\.html exists/);
    assert.match(r.out, /hero balance due (?:data attribute matches|visibly remains Not given)/);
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
  // The minimal fixture predates the redesign and fails unrelated layout checks, so compare against it:
  // only the drawing-label check may change between the logo-only copy and the copy with a drawing.
  const source = repo.abs('tests/fixtures/job-site-sidebar-svg/dataripple-jobs');
  const logoOnly = runner.run(source);
  assert.doesNotMatch(logoOnly.out, /FAIL .*drawing labeled/, 'sidebar logo SVG falsely counted as an unlabeled illustration');

  const drawing = new IllustrationFixture(source);
  try {
    drawing.addUnlabeledDrawing();
    const r = runner.run(drawing.root);
    assert.ok(!r.ok, 'an unlabeled illustration in the marked figure must fail');
    assert.match(r.out, /FAIL .*after\.html: drawing labeled "Illustration, not to scale"/);
  } finally {
    drawing.dispose();
  }
});

// Story: the homeowner is never shown an invented $0.00 tax; an unknown tax rate stays "not included yet".
// Asked: 2026-12-28 · Source: Epic Q acceptance Q14 and Epic R brief R-unknown-values (Not given, tax not included yet).
// Catches: a no-rate estimate recorded as zero tax, a tax-inclusive contract total, or an overview missing the caveat.
// The re-recorded two-jobs site already carries a no-rate estimate (data-tax-rate="not-given"), so the good case is the
// untouched site and each bad case is one mutation of it that must add its own specific failure.
const NO_RATE_SITE = 'examples/job-site/site/dataripple-jobs';
const NO_RATE_JOB = 'palm-key';

test('no tax rate given: the recorded site passes, and each way of faking a tax amount fails for its own reason', () => {
  const good = new SiteCopy(NO_RATE_SITE);
  try {
    const base = good.check();
    assert.ok(base.ok, `the untouched no-rate site must pass:\n${base.failText()}`);
    assert.match(base.out, /no rate given, so no tax amount/);
    assert.match(base.out, /no rate given, so the overview says estimate tax is not included yet/);
  } finally { good.dispose(); }

  const mutations = [
    ['overview drops the "tax not included yet" caveat',
      (s) => s.sub('index.html', /Estimate tax is not included yet \(no rate was given\)\./, 'Totals are final.', NO_RATE_JOB),
      /FAIL .*no rate given, so the overview says estimate tax is not included yet/],
    ['not-given rate recorded with a $0.00 tax amount',
      (s) => s.swap('estimate.html', 'data-tax-rate="not-given"', 'data-tax-rate="not-given" data-tax="0.00"', NO_RATE_JOB),
      /FAIL .*no rate given, so no tax amount or tax-inclusive total is recorded/],
    ['not-given rate with a stale taxable subtotal',
      (s) => s.swap('estimate.html', 'data-tax-rate="not-given"', 'data-tax-rate="not-given" data-taxable-subtotal="100.00"', NO_RATE_JOB),
      /FAIL .*no rate given, so no tax amount or tax-inclusive total is recorded/],
    ['invoice Summary carries a stale tax-inclusive contract total',
      (s) => s.swap('invoices.html', '</main>', '<span data-contract-total-incl-tax="1.00"></span></main>', NO_RATE_JOB),
      /FAIL .*Summary has no data-contract-total-incl-tax/],
    ['overview calls the no-rate contract tax-inclusive',
      (s) => s.sub('index.html', /Estimate tax is not included yet \(no rate was given\)\./, 'Contract totals include stated tax.', NO_RATE_JOB),
      /FAIL .*never calls the contract tax-inclusive/],
  ];
  for (const [label, mutate, expected] of mutations) {
    const site = new SiteCopy(NO_RATE_SITE);
    try {
      mutate(site);
      const r = site.check();
      assert.ok(!r.ok, `${label} must fail`);
      assert.match(r.failText(), expected, `${label}: wrong failure reason:\n${r.failText()}`);
    } finally { site.dispose(); }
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
    // A new draft CO legitimately moves the status pill and lifecycle (derived from documents); money must not move.
    const added = fails(d.out).filter((l) => !base.has(l) && !/status|lifecycle/i.test(l));
    assert.deepEqual(added, [], 'a draft CO changed the totals check');
    approved.addRow('approved', '999.00');
    const a = runner.run(approved.root);
    assert.ok(!a.ok, 'an approved CO missing from the overview totals must fail the check');
    assert.match(a.out, /FAIL .*Approved change orders (?:data attribute matches|visible money matches)/);
  } finally {
    draft.dispose();
    approved.dispose();
  }
});

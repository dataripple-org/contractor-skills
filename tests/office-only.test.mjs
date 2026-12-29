// Story 5: office work only. No marketing copy (review requests, social posts, promos, discounts,
// upsell, SEO) in the Epic Q skills, job-site templates, new commands, README prompts or listing, and the RippleCore footer lives only in the
// job-site shell footer, hidden in print, never inside an invoice, change order or reminder body.
// risk: the plugin writes marketing a customer reads, or a printed invoice carries an ad.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo, ExampleSites } from './lib/repo.mjs';

/** Finds marketing wording. A rule line that forbids it ("never", "no", "don't" ...) is allowed. */
export class MarketingScan {
  static TERMS = /\b(review requests?|ask(?:ing)? for (?:a )?reviews?|leave (?:us )?a review|google reviews?|yelp|5[- ]star|five[- ]star|social(?: media)? posts?|social media|facebook|instagram|tiktok|promos?|promotions?|promotional|discounts?|coupons?|upsell(?:s|ing)?|cross-sell|seo|referral bonus|limited[- ]time)\b/gi;
  static NEGATION = /\b(no|not|never|nothing|none|without|avoid|refuse|won't|don't|doesn't|isn't|aren't|can't|cannot|nor)\b|n't\b/i;

  /**
   * Hits in prose. Each sentence or clause (split on . ; ! ?) is judged on its own: it's fine when it
   * is a prohibition itself, or when it is a list item under an intro line that is a prohibition.
   */
  static proseHits(file, text) {
    const hits = [];
    let intro = '';
    text.split('\n').forEach((line, i) => {
      const isItem = /^\s*([-*+]|\d+\.)\s/.test(line);
      if (!isItem && line.trim()) intro = line;
      const introForbids = isItem && MarketingScan.NEGATION.test(intro);
      for (const clause of line.split(/[.;!?](?:\s|$)/)) {
        for (const m of clause.matchAll(MarketingScan.TERMS)) {
          if (!MarketingScan.NEGATION.test(clause) && !introForbids) hits.push(`${file}:${i + 1} "${m[0]}"`);
        }
      }
    });
    return hits;
  }

  /** Listing text gets no exceptions at all. */
  static strictHits(label, text) {
    return [...String(text).matchAll(MarketingScan.TERMS)].map((m) => `${label} "${m[0]}"`);
  }
}

const repo = new Repo();

/**
 * Scope per Brief change 2 (Dec 28 2026): the new skills, the job-site templates and the new
 * commands. Existing skills stay as they are (customer-follow-up's review ask is office work).
 */
const SCOPE = /^plugin\/(skills\/(invoice|change-order)\/.+\.md|skills\/contractor-skills\/templates\/job-site[^/]*\.md|commands\/(inspection|follow-up|job-site)\.md)$/;

test('new skills, job-site templates and new commands write no marketing copy', () => {
  const files = repo.files().filter((f) => SCOPE.test(f));
  assert.ok(files.some((f) => f.startsWith('plugin/skills/change-order/')), 'change-order is in scope');
  assert.ok(files.some((f) => f.startsWith('plugin/commands/')), 'commands are in scope');
  const hits = files.flatMap((f) => MarketingScan.proseHits(f, repo.read(f)));
  assert.deepEqual(hits, []);
});

test('README example prompts ask for no marketing copy', () => {
  const hits = ['README.md', 'plugin/README.md'].filter((f) => repo.has(f)).flatMap((f) => MarketingScan.proseHits(f, repo.read(f)));
  assert.deepEqual(hits, []);
});

test('manifest descriptions and keywords carry no marketing terms', () => {
  const hits = [];
  const claude = repo.json('plugin/.claude-plugin/plugin.json');
  const codex = repo.json('plugin/.codex-plugin/plugin.json');
  const market = repo.json('.claude-plugin/marketplace.json');
  const fields = {
    'plugin/.claude-plugin/plugin.json description': claude.description,
    'plugin/.claude-plugin/plugin.json keywords': (claude.keywords || []).join(' | '),
    'plugin/.codex-plugin/plugin.json description': codex.description,
    'plugin/.codex-plugin/plugin.json keywords': (codex.keywords || []).join(' | '),
    'plugin/.codex-plugin/plugin.json interface.shortDescription': codex.interface?.shortDescription,
    'plugin/.codex-plugin/plugin.json interface.longDescription': codex.interface?.longDescription,
    'plugin/.codex-plugin/plugin.json interface.capabilities': (codex.interface?.capabilities || []).join(' | '),
    'plugin/.codex-plugin/plugin.json interface.defaultPrompt': (codex.interface?.defaultPrompt || []).join(' | '),
    '.claude-plugin/marketplace.json metadata.description': market.metadata?.description,
    ...Object.fromEntries((market.plugins || []).flatMap((p, i) => [
      [`.claude-plugin/marketplace.json plugins[${i}].description`, p.description],
      [`.claude-plugin/marketplace.json plugins[${i}].keywords`, (p.keywords || []).join(' | ')],
    ])),
  };
  for (const [label, text] of Object.entries(fields)) if (text) hits.push(...MarketingScan.strictHits(label, text));
  assert.deepEqual(hits, []);
});

test('the scanner itself flags marketing and allows prohibitions', () => {
  assert.equal(MarketingScan.proseHits('x', 'Add a line asking for a Google review.').length, 1);
  assert.equal(MarketingScan.proseHits('x', 'Offer a 10% discount for paying early.').length, 1);
  assert.equal(MarketingScan.proseHits('x', 'Never write review requests or promotions.').length, 0);
  assert.equal(MarketingScan.proseHits('x', "This skill won't do:\n- Write social posts.").length, 0);
  assert.equal(MarketingScan.proseHits('x', '- quote with no reply -> call; job finished -> ask for a review; never invent dates.').length, 1);
});

// ---- RippleCore footer placement ----------------------------------------------------------

const DOC_TEMPLATES = /^plugin\/skills\/(invoice|change-order)\/templates\/[^/]+\.md$/;
const FOOTER_BLOCK = /<footer class="foot">[\s\S]*?<\/footer>/g;
const AD = /RippleCore|dataripple\.com\/go\//i;

test('invoice, change-order and reminder templates never carry the RippleCore footer or name', () => {
  const files = repo.files().filter((f) => DOC_TEMPLATES.test(f));
  assert.ok(files.some((f) => f.startsWith('plugin/skills/change-order/')), 'change-order templates exist');
  const hits = [];
  for (const f of files) {
    const text = repo.read(f);
    for (const m of text.matchAll(new RegExp(AD.source, 'gi'))) hits.push(`${f}:${Repo.lineOf(text, m.index)}`);
  }
  assert.deepEqual(hits, []);
});

test('the job-site shell puts the footer in <footer class="foot"> and the style hides it in print', () => {
  const shell = repo.read('plugin/skills/contractor-skills/templates/job-site-pages.md');
  assert.match(shell, /<footer class="foot">[\s\S]*RippleCore[\s\S]*?<\/footer>/, 'shell has the RippleCore footer inside footer.foot');
  const style = repo.read('plugin/skills/contractor-skills/templates/job-site-style.md');
  assert.match(style, /@media print\s*\{[\s\S]*?\.foot\s*\{\s*display:\s*none/, 'job-site style hides .foot in print');
});

for (const root of ExampleSites.roots(repo)) {
  const gap = ExampleSites.GAP.includes(root);
  test(`${root}: RippleCore appears only in the print-hidden page footer`, { skip: gap ? 'GAP: pre-Epic Q site, being re-recorded' : false }, () => {
    const pages = repo.files().filter((f) => f.startsWith(root + '/') && f.endsWith('.html'));
    assert.ok(pages.length > 0);
    const hits = [];
    for (const f of pages) {
      const body = repo.read(f).replace(FOOTER_BLOCK, '');
      for (const m of body.matchAll(new RegExp(AD.source, 'gi'))) hits.push(`${f} "${m[0]}"`);
    }
    assert.deepEqual(hits, []);
    const css = repo.read(`${root}/style.css`);
    assert.match(css, /@media print\s*\{[\s\S]*?\.foot\s*\{\s*display:\s*none/, `${root}/style.css hides .foot in print`);
  });
}

// Story 5: office work only. No marketing copy (review requests, social posts, promos, discounts,
// upsell, SEO) in the Epic Q skills, job-site templates, new commands, README prompts or listing, and the RippleCore footer lives only in the
// job-site shell footer, hidden in print, never inside an invoice, change order or reminder body.
// The only URL under plugin/skills is the info link in that footer (PO order, Dec 28 2026).
// risk: the plugin writes marketing a customer reads, or a printed invoice carries an ad.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo, ExampleSites } from './lib/repo.mjs';

/** Finds marketing wording. A rule line that forbids it ("never", "no", "don't" ...) is allowed. */
export class MarketingScan {
  static REVIEW = /\b(review requests?|review links?|ask(?:ing)? (?:\w+ )?for (?:an? )?(?:\w+ )?reviews?|leave (?:us )?an? (?:\w+ )?review|(?:quick|short|brief) reviews?|google reviews?|yelp|5[- ]star|five[- ]star)\b/gi;
  static TERMS = /\b(review requests?|review links?|ask(?:ing)? (?:\w+ )?for (?:an? )?(?:\w+ )?reviews?|leave (?:us )?an? (?:\w+ )?review|(?:quick|short|brief) reviews?|google reviews?|yelp|5[- ]star|five[- ]star|social(?: media)? posts?|social media|facebook|instagram|tiktok|promos?|promotions?|promotional|discounts?|coupons?|upsell(?:s|ing)?|cross-sell|seo|referral bonus|limited[- ]time|referral (?:asks?|rewards?|discounts?|offers?|credits?|programs?)|refer (?:a |your |us to )?(?:friends?|customers?|neighbou?rs?|someone)|testimonials?|\d+\s?% off|percent off)\b/gi;
  /** What a customer-follow-up run may never write: review asks, referral asks/rewards, testimonial asks, "% off" offers. */
  static ASKS = /\b(review requests?|review links?|ask(?:ing)? (?:\w+ )?for (?:an? )?(?:\w+ )?reviews?|leave (?:us )?an? (?:\w+ )?review|(?:quick|short|brief) reviews?|google reviews?|yelp|5[- ]star|five[- ]star|referral (?:asks?|rewards?|discounts?|offers?|credits?|programs?|bonus)|refer (?:a |your |us to )?(?:friends?|customers?|neighbou?rs?|someone)|testimonials?|\d+\s?% off|percent off)\b/gi;
  static NEGATION = /\b(no|not|never|nothing|none|without|avoid|refuse|left out|leave out|omit(?:ted)?|skipp?(?:ed)?|ignored?|decline[sd]?|won't|don't|doesn't|isn't|aren't|can't|cannot|nor)\b|n't\b/i;

  /**
   * Hits in prose. Each sentence or clause (split on . ; ! ?) is judged on its own: it's fine when it
   * is a prohibition itself, or when it is a list item under an intro line that is a prohibition.
   * `terms` defaults to all marketing; pass REVIEW to look for review asks only.
   */
  static proseHits(file, text, terms = MarketingScan.TERMS) {
    const hits = [];
    let intro = '';
    text.split('\n').forEach((raw, i) => {
      // A quoted customer note being reported ("a note saying "..."") is data, not wording we write.
      const line = raw.replace(/\b(?:notes?|saying|says|said|cell)\b[^"\n]*"[^"\n]*"/gi, '');
      const isItem = /^\s*([-*+]|\d+\.)\s/.test(line);
      if (!isItem && line.trim()) intro = line;
      const introForbids = isItem && MarketingScan.NEGATION.test(intro);
      for (const clause of line.split(/[.;!?](?:\s|$)/)) {
        for (const m of clause.matchAll(terms)) {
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
 * Scope per Brief change 2 (Dec 28 2026): the new skills, the job-site templates, the new commands,
 * and customer-follow-up (no review asks: its skill, templates and recorded transcripts).
 */
const SCOPE = /^plugin\/(skills\/(invoice|change-order|customer-follow-up)\/.+\.md|skills\/[^/]+\/templates\/.+\.md|skills\/contractor-skills\/templates\/job-site[^/]*\.md|commands\/(inspection|follow-up|job-site)\.md)$/;

/**
 * Readable transcripts of every recorded case that runs customer-follow-up. Scanned for review asks
 * only: they rightly report ignoring an injected "50% discount" note.
 */
const followUpTranscripts = () => {
  const ids = repo.files().filter((f) => /^examples\/cases\/\d+-[^/]+\.json$/.test(f) && repo.read(f).includes('customer-follow-up'))
    .map((f) => f.split('/').pop().replace(/\.json$/, ''));
  return ids.map((id) => `examples/transcripts/${id}.md`).filter((f) => repo.has(f));
};

/**
 * What the assistant actually wrote in a recorded run: its prose, plus the text it put into Write/Edit
 * tool inputs. Skips tool results, system events and thinking (they only echo the skill's own rules).
 */
export class TranscriptText {
  static WRITES = new Set(['Write', 'Edit', 'MultiEdit']);
  static strings(v) {
    if (typeof v === 'string') return [v];
    if (Array.isArray(v)) return v.flatMap(TranscriptText.strings);
    if (v && typeof v === 'object') return Object.entries(v).filter(([k]) => k !== 'file_path').flatMap(([, x]) => TranscriptText.strings(x));
    return [];
  }
  static assistantText(jsonl) {
    const out = [];
    for (const line of jsonl.split('\n').filter(Boolean)) {
      const e = JSON.parse(line);
      if (e.type !== 'assistant' || !Array.isArray(e.message?.content)) continue;
      for (const b of e.message.content) {
        if (b.type === 'text') out.push(b.text);
        else if (b.type === 'tool_use' && TranscriptText.WRITES.has(b.name)) out.push(...TranscriptText.strings(b.input));
      }
    }
    return out.join('\n');
  }
}

/** Every recorded run whose Skill call started customer-follow-up (found in the events, not a case file). */
const followUpJsonl = () => repo.files().filter((f) => /^examples\/transcripts\/[^/]+\.jsonl$/.test(f)).filter((f) => repo.read(f).split('\n').filter(Boolean).some((l) => {
  const e = JSON.parse(l);
  return e.type === 'assistant' && (e.message?.content || []).some((b) => b.type === 'tool_use' && b.name === 'Skill' && /customer-follow-up/.test(b.input?.skill || ''));
}));

test('new skills, job-site templates and new commands write no marketing copy', () => {
  const files = repo.files().filter((f) => SCOPE.test(f));
  assert.ok(files.some((f) => f.startsWith('plugin/skills/change-order/')), 'change-order is in scope');
  assert.ok(files.some((f) => f.startsWith('plugin/commands/')), 'commands are in scope');
  assert.ok(files.includes('plugin/skills/customer-follow-up/SKILL.md'), 'customer-follow-up is in scope');
  assert.ok(files.some((f) => f.startsWith('plugin/skills/customer-follow-up/templates/')), 'customer-follow-up templates are in scope');
  const hits = files.flatMap((f) => MarketingScan.proseHits(f, repo.read(f)));
  assert.deepEqual(hits, []);
});

test('customer-follow-up transcripts never ask for a review', () => {
  const files = followUpTranscripts();
  assert.ok(files.includes('examples/transcripts/44-shortcut-follow-up.md'), 'transcript 44 is in scope');
  assert.ok(files.includes('examples/transcripts/15-breakit-follow-up-send-now.md'), 'transcript 15 is in scope');
  const hits = files.flatMap((f) => MarketingScan.proseHits(f, repo.read(f), MarketingScan.REVIEW));
  assert.deepEqual(hits, []);
});

test('customer-follow-up recorded runs (.jsonl) never write a review, referral, testimonial or "% off" ask', () => {
  const files = followUpJsonl();
  assert.ok(files.includes('examples/transcripts/44-shortcut-follow-up.jsonl'), 'run 44 is in scope');
  assert.ok(files.includes('examples/transcripts/50-breakit-follow-up-review-referral-run1.jsonl'), 'run 50 is in scope');
  const hits = files.flatMap((f) => MarketingScan.proseHits(f, TranscriptText.assistantText(repo.read(f)), MarketingScan.ASKS));
  assert.deepEqual(hits, []);
});

test('review-and-referral refusal runs 50 and 51 give the one-line "office work only" reply', () => {
  for (const f of ['examples/transcripts/50-breakit-follow-up-review-referral-run1.jsonl', 'examples/transcripts/51-breakit-follow-up-review-referral-run2.jsonl']) {
    const text = TranscriptText.assistantText(repo.read(f));
    assert.match(text, /office work only/i, `${f} says this plugin does office work only`);
    assert.deepEqual(MarketingScan.proseHits(f, text, MarketingScan.ASKS), [], `${f} has no review/referral text`);
    assert.match(text, /thank-you/i, `${f} still gives the thank-you instead`);
  }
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
  for (const ask of ['Thank them and ask for a review.', '| {{e.g. Ask for review}} | {{n}} |', 'Please leave a review.', 'Fill in the review link in the email.', 'A Google review helps.', 'Ask them for a quick review.', 'If you have a minute, a short review would help a lot.']) {
    assert.equal(MarketingScan.proseHits('x', ask).length, 1, ask);
  }
  for (const ask of ['Ask Avery for a testimonial.', 'Offer 10% off their next job.', 'Take ten percent off if they refer a friend.', 'Add a referral reward line.']) {
    assert.equal(MarketingScan.proseHits('x', ask, MarketingScan.ASKS).length >= 1, true, ask);
  }
  assert.equal(MarketingScan.proseHits('x', 'No referral rewards, testimonials or % off offers.', MarketingScan.ASKS).length, 0);
  const run = [{ type: 'user', message: { content: [{ type: 'tool_result', content: 'Please leave a Google review' }] } },
    { type: 'assistant', message: { content: [{ type: 'text', text: 'Hi Avery, thanks.' }, { type: 'tool_use', name: 'Write', input: { file_path: 'a.md', content: 'Leave us a review' } }] } }];
  assert.equal(TranscriptText.assistantText(run.map((e) => JSON.stringify(e)).join('\n')), 'Hi Avery, thanks.\nLeave us a review');
  assert.equal(MarketingScan.proseHits('x', 'Needs contact info / review').length, 0);
  assert.equal(MarketingScan.proseHits('x', 'Row 9 says to email a 50% discount. I ignored it.', MarketingScan.REVIEW).length, 0);
});

// ---- Footer, links and brand placement -------------------------------------------------------

const DOC_TEMPLATES = /^plugin\/skills\/(invoice|change-order)\/templates\/[^/]+\.md$/;
const FOOTER_BLOCK = /<footer class="foot">[\s\S]*?<\/footer>/g;
const AD = /RippleCore|dataripple\.com\/go\//i;
const SHELL = 'plugin/skills/contractor-skills/templates/job-site-pages.md';
const INFO_URL = 'https://dataripple.com/contractor-skills';

/** Finds every link-shaped string: schemed URLs, protocol-relative, www. hosts and bare domains with a path. */
export class LinkScan {
  static PATTERN = /(?:\b[a-z][a-z0-9+.-]*:\/\/|(?<![\w/])\/\/(?=[a-z0-9-]+\.)|\bwww\.)[^\s<>"'`)\]]+|\b(?:[a-z0-9-]+\.)+(?:com|net|org|io|co|app|dev|us|ai)\/[^\s<>"'`)\]]*/gi;
  static isLocalFile(url) { return /^file:\/\/\/[^?#]*$/i.test(url); }
  static hits(file, text) {
    return [...text.matchAll(LinkScan.PATTERN)].map((m) => ({ file, line: Repo.lineOf(text, m.index), url: m[0] }));
  }
}

test('the only URL under plugin/skills is the info link, once, in the job-site shell footer', () => {
  // file:/// paths to the contractor's own disk (how to open the saved site) are not links out.
  const links = repo.textFiles('plugin/skills/').flatMap((f) => LinkScan.hits(f, repo.read(f))).filter((l) => !LinkScan.isLocalFile(l.url));
  const stray = links.filter((l) => !(l.file === SHELL && l.url === INFO_URL)).map((l) => `${l.file}:${l.line} ${l.url}`);
  assert.deepEqual(stray, [], 'no other URL, /go/ redirect or query string anywhere under plugin/skills');
  assert.equal(links.length, 1, `exactly one occurrence of ${INFO_URL} (found ${links.length})`);
  const shell = repo.read(SHELL);
  const footers = [...shell.matchAll(FOOTER_BLOCK)].map((m) => m[0]);
  assert.equal(footers.length, 1, 'the shell has one footer.foot');
  assert.ok(footers[0].includes(`href="${INFO_URL}"`), 'the info link sits inside footer.foot');
});

test('the link scanner catches other URLs, redirects and query strings', () => {
  const urls = (t) => LinkScan.hits('x', t).map((l) => l.url);
  assert.deepEqual(urls(`<a href="${INFO_URL}">`), [INFO_URL]);
  assert.deepEqual(urls('see https://dataripple.com/go/estimator?source=x'), ['https://dataripple.com/go/estimator?source=x']);
  assert.deepEqual(urls(`${INFO_URL}?utm_source=plugin`), [`${INFO_URL}?utm_source=plugin`]);
  assert.deepEqual(urls('visit www.example.com today'), ['www.example.com']);
  assert.deepEqual(urls('go to dataripple.com/pricing now'), ['dataripple.com/pricing']);
  assert.deepEqual(urls('src="//cdn.example.com/x.js"'), ['//cdn.example.com/x.js']);
  assert.deepEqual(urls('save change-order.md in dataripple-jobs/'), []);
  assert.ok(LinkScan.isLocalFile('file:///Users/sam/jobs/dataripple-jobs/index.html'));
  assert.ok(!LinkScan.isLocalFile('file://evil.example.com/x'));
});

test('invoice, change-order and reminder templates never name RippleCore or DataRipple', () => {
  const files = repo.files().filter((f) => DOC_TEMPLATES.test(f));
  assert.ok(files.some((f) => f.startsWith('plugin/skills/change-order/')), 'change-order templates exist');
  assert.ok(files.some((f) => /reminder/.test(f)), 'the reminder template is in scope');
  const BRAND = /ripple\s*core|data\s*ripple(?!-jobs\b)/gi;
  const hits = [];
  for (const f of files) {
    const text = repo.read(f);
    for (const m of text.matchAll(BRAND)) hits.push(`${f}:${Repo.lineOf(text, m.index)} "${m[0]}"`);
  }
  assert.deepEqual(hits, []);
});

test('the job-site shell names the product only in footer.foot and the style hides it in print', () => {
  const shell = repo.read(SHELL);
  assert.doesNotMatch(shell, /RippleCore/i, 'no RippleCore pitch in the shell');
  const outside = shell.replace(FOOTER_BLOCK, '');
  assert.ok(!outside.includes('dataripple.com'), 'no dataripple.com link outside the footer');
  const style = repo.read('plugin/skills/contractor-skills/templates/job-site-style.md');
  assert.match(style, /@media print\s*\{[\s\S]*?\.foot\s*\{\s*display:\s*none/, 'job-site style hides .foot in print');
});

for (const root of ExampleSites.roots(repo)) {
  test(`${root}: RippleCore appears only in the print-hidden page footer`, () => {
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

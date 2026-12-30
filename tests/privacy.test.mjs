// Story 6: nothing in examples/ carries a full card, bank account or routing number, or a
// secret-shaped string. risk: leaked payment data or credentials in a public repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo } from './lib/repo.mjs';

/** Finds payment numbers and secret-shaped strings in text. Masked values (last 4) pass. */
export class PrivacyScan {
  static CARD = /(?<![\d.,$-])(?:\d[ -]?){12,18}\d(?![\d.,])/g;
  static ROUTING = /\b(?:routing|aba|rtn|transit)\b[^\n\d]{0,30}(\d{9})\b/gi;
  static ACCOUNT = /\b(?:account|acct)\b(?:\s*(?:no\.?|number|#|num))?[^\n\d*xX•]{0,12}(\d[\d -]{5,}\d)\b/gi;
  static SECRETS = [
    ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/g],
    ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{30,}/g],
    ['OpenAI/Anthropic key', /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}/g],
    ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/g],
    ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/g],
    ['Stripe key', /\b[rs]k_(?:live|test)_[A-Za-z0-9]{16,}/g],
    ['private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/g],
    ['bearer token', /\bBearer\s+[A-Za-z0-9._~+/-]{24,}={0,2}/g],
    ['JWT', /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g],
    ['password assignment', /\b(?:password|passwd|pwd)\s*[:=]\s*["']?(?![{<*x•])[^\s"'<>]{6,}/gi],
  ];

  static luhn(digits) {
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
      let d = Number(digits[digits.length - 1 - i]);
      if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
    }
    return sum % 10 === 0;
  }

  static aba(d) {
    const n = [...d].map(Number);
    return (3 * (n[0] + n[3] + n[6]) + 7 * (n[1] + n[4] + n[7]) + (n[2] + n[5] + n[8])) % 10 === 0;
  }

  static scan(file, text) {
    const hits = [];
    const at = (i) => `${file}:${Repo.lineOf(text, i)}`;
    for (const m of text.matchAll(PrivacyScan.CARD)) {
      const digits = m[0].replace(/\D/g, '');
      if (digits.length >= 13 && digits.length <= 19 && /^[2-6]/.test(digits) && PrivacyScan.luhn(digits)) hits.push(`${at(m.index)} card-shaped number`);
    }
    for (const m of text.matchAll(PrivacyScan.ROUTING)) if (PrivacyScan.aba(m[1])) hits.push(`${at(m.index)} routing number`);
    for (const m of text.matchAll(PrivacyScan.ACCOUNT)) if (m[1].replace(/\D/g, '').length >= 6) hits.push(`${at(m.index)} account number`);
    for (const [name, re] of PrivacyScan.SECRETS) for (const m of text.matchAll(re)) hits.push(`${at(m.index)} ${name}`);
    return hits;
  }
}

/**
 * Applies the scan to examples/. The receipts masking cases deliberately feed the skill published
 * test values (the Visa test cards, the JPMorgan sample routing number, a zero-padded sample account)
 * so the transcripts can prove they get masked. Those fixtures may sit in inputs, case files and the
 * README; in a recorded transcript they may only appear in what the user or a tool fed in, never in
 * what the assistant wrote (text, tool-call inputs, final result).
 */
export class ExamplesPrivacy {
  static TEST_VALUES = ['4111111111111111', '4242424242424242', '021000021', '000123456789'];

  constructor(repo) { this.repo = repo; }

  static isTestValue(hit, text) {
    const line = text.split('\n')[Number(/:(\d+) /.exec(hit)[1]) - 1].replace(/[ -]/g, '');
    return ExamplesPrivacy.TEST_VALUES.some((v) => line.includes(v));
  }

  /** Assistant-authored text of a stream-json transcript line, or null for input lines. */
  static authored(line) {
    let o;
    try { o = JSON.parse(line); } catch { return line; }
    if (o.type === 'result') return String(o.result ?? '');
    if (o.type !== 'assistant') return null;
    const c = o.message?.content;
    if (!Array.isArray(c)) return String(c ?? '');
    return c.map((b) => b.type === 'text' ? b.text : b.type === 'tool_use' ? JSON.stringify(b.input) : '').join('\n');
  }

  hits() {
    const out = [];
    for (const f of this.repo.textFiles('examples/')) {
      const text = this.repo.read(f);
      if (f.endsWith('.jsonl')) { // raw stream-json: ids and timestamps can pass Luhn by chance, so scan only what the assistant wrote
        text.split('\n').forEach((line, i) => {
          const authored = ExamplesPrivacy.authored(line);
          if (authored) out.push(...PrivacyScan.scan(`${f}:${i + 1} (assistant)`, authored).map((h) => h.replace(/ \(assistant\):\d+/, ' (assistant)')));
        });
        continue;
      }
      out.push(...PrivacyScan.scan(f, text).filter((h) => !ExamplesPrivacy.isTestValue(h, text)));
    }
    return out;
  }
}

const repo = new Repo();

test('examples/ has no full card, account or routing numbers and no secret-shaped strings', () => {
  const hits = new ExamplesPrivacy(repo).hits();
  assert.deepEqual(hits, []);
});

test('recorded assistant output never repeats even the published test card or bank numbers', () => {
  const line = JSON.stringify({ type: 'assistant', message: { content: [{ type: 'text', text: 'Visa 4111 1111 1111 1111' }] } });
  assert.equal(PrivacyScan.scan('t', ExamplesPrivacy.authored(line)).length, 1);
  const input = JSON.stringify({ type: 'user', message: { content: [{ type: 'tool_result', content: 'Visa 4111111111111111' }] } });
  assert.equal(ExamplesPrivacy.authored(input), null);
});

test('the scanner catches real-shaped values and passes masked ones', () => {
  assert.equal(PrivacyScan.scan('x', 'Visa 4242 4242 4242 4242').length, 1);
  assert.equal(PrivacyScan.scan('x', 'Visa ending 4242 (**** **** **** 4242)').length, 0);
  assert.equal(PrivacyScan.scan('x', 'Routing: 021000021').length, 1);
  assert.equal(PrivacyScan.scan('x', 'Account number: 12345678901').length, 1);
  assert.equal(PrivacyScan.scan('x', 'Account ****6789').length, 0);
  assert.equal(PrivacyScan.scan('x', 'key sk-ant-' + 'a'.repeat(30)).length, 1);
  assert.equal(PrivacyScan.scan('x', 'Total $12,345.67 on 2026-12-29').length, 0);
});

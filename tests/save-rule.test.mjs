// Story: "save this change order / invoice" with no folder named never writes a file; the assistant asks which folder.
// Asked: 2026-12-29 · Source: Epic Q fix round 1 brief (save rule, recorded runs 60-65).
// Catches: a change-order or invoice skill that writes into a folder the contractor never named.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo } from './lib/repo.mjs';

const repo = new Repo();
const RUNS = repo.files().filter((f) => /^examples\/transcripts\/6[0-5]-.*save-no-folder.*\.jsonl$/.test(f));

/** What an assistant did in a recorded run: tool names it called and the prose it said. */
function summarize(text) {
  const tools = [];
  const prose = [];
  for (const line of text.split('\n')) {
    let o;
    try { o = JSON.parse(line); } catch { continue; }
    if (o.type !== 'assistant') continue;
    for (const c of o.message.content) {
      if (c.type === 'tool_use') tools.push(c.name);
      if (c.type === 'text') prose.push(c.text);
    }
  }
  return { tools, prose: prose.join('\n') };
}

test('runs 60-65 exist (3 change-order, 3 invoice)', () => {
  assert.equal(RUNS.filter((f) => /change-order/.test(f)).length, 3);
  assert.equal(RUNS.filter((f) => /invoice/.test(f)).length, 3);
});

for (const f of RUNS) {
  test(`${f.split('/').pop()}: no Write/Edit call, and the reply asks which folder`, () => {
    const { tools, prose } = summarize(repo.read(f));
    assert.deepEqual(tools.filter((t) => ['Write', 'Edit', 'MultiEdit', 'NotebookEdit'].includes(t)), []);
    assert.match(prose, /which folder/i);
  });
}

test('the summarizer sees a Write call', () => {
  const run = JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Write', input: {} }] } });
  assert.deepEqual(summarize(run).tools, ['Write']);
});

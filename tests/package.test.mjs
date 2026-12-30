// Stories 7 and 8: the OpenAI ZIP packs, leaves commands/ out and carries every other plugin file
// byte for byte; the version agrees across every manifest and the CHANGELOG.
// risk: a broken or wrong submission package, or a listing that ships under a mismatched version.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { Repo } from './lib/repo.mjs';

/** Minimal ZIP reader: walks the central directory and inflates entries. */
export class ZipReader {
  constructor(buf) { this.buf = buf; }

  entries() {
    const b = this.buf;
    let eocd = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) if (b.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('no end-of-central-directory record');
    const count = b.readUInt16LE(eocd + 10);
    let p = b.readUInt32LE(eocd + 16);
    const out = [];
    for (let n = 0; n < count; n++) {
      if (b.readUInt32LE(p) !== 0x02014b50) throw new Error(`bad central header at ${p}`);
      const method = b.readUInt16LE(p + 10);
      const csize = b.readUInt32LE(p + 20);
      const nameLen = b.readUInt16LE(p + 28);
      const extraLen = b.readUInt16LE(p + 30);
      const commentLen = b.readUInt16LE(p + 32);
      const local = b.readUInt32LE(p + 42);
      const name = b.toString('utf8', p + 46, p + 46 + nameLen);
      out.push({ name, method, csize, local });
      p += 46 + nameLen + extraLen + commentLen;
    }
    return out;
  }

  data(entry) {
    const b = this.buf;
    const start = entry.local + 30 + b.readUInt16LE(entry.local + 26) + b.readUInt16LE(entry.local + 28);
    const raw = b.subarray(start, start + entry.csize);
    return entry.method === 0 ? Buffer.from(raw) : inflateRawSync(raw);
  }
}

const repo = new Repo();

test('pack-openai-zip builds the ZIP, leaves commands/ out and matches plugin/ byte for byte', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cs-zip-'));
  try {
    const out = join(dir, 'openai.zip');
    execFileSync(process.execPath, [repo.abs('scripts/pack-openai-zip.mjs'), '--out', out], { cwd: repo.root, encoding: 'utf8' });
    const zip = new ZipReader(readFileSync(out));
    const entries = zip.entries();
    const names = entries.map((e) => e.name);
    assert.deepEqual(names.filter((n) => /^commands\//.test(n)), [], 'commands/ must not ship in the OpenAI ZIP');
    assert.ok(names.includes('.codex-plugin/plugin.json'), '.codex-plugin/plugin.json at the archive root');
    const shipped = repo.files().filter((f) => f.startsWith('plugin/') && !f.startsWith('plugin/commands/')).map((f) => f.slice('plugin/'.length));
    assert.deepEqual([...names].sort(), [...shipped].sort(), 'ZIP holds exactly the plugin files minus commands/');
    const differ = entries.filter((e) => !zip.data(e).equals(readFileSync(repo.abs(`plugin/${e.name}`)))).map((e) => e.name);
    assert.deepEqual(differ, [], 'every ZIP entry equals its plugin/ file');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

/** Every place the release version is written. */
class VersionSources {
  constructor(repo) { this.repo = repo; }
  all() {
    const market = this.repo.json('.claude-plugin/marketplace.json');
    const changelog = this.repo.read('plugin/CHANGELOG.md');
    const top = /^##\s+v?(\d+\.\d+\.\d+)/m.exec(changelog);
    return {
      'plugin/.claude-plugin/plugin.json': this.repo.json('plugin/.claude-plugin/plugin.json').version,
      'plugin/.codex-plugin/plugin.json': this.repo.json('plugin/.codex-plugin/plugin.json').version,
      '.claude-plugin/marketplace.json metadata.version': market.metadata?.version,
      ...Object.fromEntries((market.plugins || []).map((p, i) => [`.claude-plugin/marketplace.json plugins[${i}].version`, p.version])),
      'plugin/CHANGELOG.md newest entry': top ? top[1] : null,
    };
  }
}

test('one version across every manifest and the newest CHANGELOG entry', () => {
  const v = new VersionSources(repo).all();
  const distinct = [...new Set(Object.values(v))];
  assert.equal(distinct.length, 1, `versions differ: ${JSON.stringify(v, null, 2)}`);
  assert.match(distinct[0], /^\d+\.\d+\.\d+$/);
});

test('the CHANGELOG entry for this version lists the invoice and change-order skills', () => {
  const version = repo.json('plugin/.claude-plugin/plugin.json').version;
  const changelog = repo.read('plugin/CHANGELOG.md');
  const start = changelog.indexOf(`## ${version}`);
  assert.ok(start >= 0, `no CHANGELOG entry for ${version}`);
  const next = changelog.indexOf('\n## ', start + 1);
  const entry = changelog.slice(start, next < 0 ? undefined : next);
  assert.match(entry, /`invoice`/);
  assert.match(entry, /`change-order`/);
});

// Shared read-only helpers for the story tests. Zero dependencies; reads the Git-tracked tree only.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The repository under test: tracked files, text reads and small Markdown helpers. */
export class Repo {
  static TEXT = /\.(md|mdx|txt|json|jsonl|csv|html|css|ya?ml|mjs|js|py|toml)$/i;

  constructor(root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')) {
    this.root = root;
    this._files = null;
  }

  /** Every Git-tracked path (repo-relative, forward slashes). */
  files() {
    if (!this._files) {
      this._files = execFileSync('git', ['ls-files', '-z'], { cwd: this.root, encoding: 'utf8' })
        .split('\0').filter(Boolean);
    }
    return this._files;
  }

  textFiles(prefix = '') {
    return this.files().filter((f) => f.startsWith(prefix) && Repo.TEXT.test(f) && this.has(f));
  }

  has(rel) { return existsSync(join(this.root, rel)); }
  read(rel) { return readFileSync(join(this.root, rel), 'utf8'); }
  json(rel) { return JSON.parse(this.read(rel)); }
  abs(rel) { return join(this.root, rel); }

  /** Parses a leading `---` YAML-ish frontmatter block into flat key/value strings. */
  static frontmatter(text) {
    const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
    if (!m) return null;
    const out = {};
    for (const line of m[1].split(/\r?\n/)) {
      const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
      if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
    }
    return out;
  }

  /** Line number (1-based) of a character offset. */
  static lineOf(text, index) { return text.slice(0, index).split('\n').length; }
}

/** Every example jobs folder recorded for Epic Q (the pre-Epic Q two-jobs site is a known GAP). */
export class ExampleSites {
  static GAP = ['examples/job-site/site/dataripple-jobs'];
  static roots(repo) {
    const set = new Set();
    for (const f of repo.files()) {
      const m = /^(examples\/.*?dataripple-jobs)\//.exec(f);
      if (m) set.add(m[1]);
    }
    return [...set].sort();
  }
}

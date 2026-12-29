#!/usr/bin/env node
// Builds the OpenAI (ChatGPT / Codex) plugin submission ZIP from a clean Git export of
// HEAD:plugin, with .codex-plugin/plugin.json at the archive root.
// Verifies all documented OpenAI archive & manifest limits before writing.
// Zero dependencies (pure Node + git).
//
// Usage (from repo root): node scripts/pack-openai-zip.mjs [--ref HEAD] [--out dist/...]
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { ManifestChecks, PngInspector } from './validate.mjs';

export class Crc32 {
  static TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      table[i] = c >>> 0;
    }
    return table;
  })();

  static compute(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc = Crc32.TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
}

/** Deterministic zero-dependency ZIP archive writer (deflate + CRC-32). */
export class ZipWriter {
  // Fixed DOS timestamp: 2026-01-01 00:00:00 (deterministic output)
  static DOS_TIME = 0;
  static DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;

  constructor() {
    this.entries = [];
  }

  addFile(name, data) {
    const cleanName = name.replace(/^\/+/, '');
    const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
    this.entries.push({ name: cleanName, data: buf });
  }

  build() {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of this.entries) {
      const nameBuf = Buffer.from(entry.name, 'utf8');
      const crc = Crc32.compute(entry.data);
      const deflated = deflateRawSync(entry.data, { level: 9 });
      const useDeflate = deflated.length < entry.data.length;
      const method = useDeflate ? 8 : 0;
      const payload = useDeflate ? deflated : entry.data;

      // Local file header (30 bytes + name)
      const local = Buffer.alloc(30);
      local.writeUInt32LE(0x04034b50, 0);
      local.writeUInt16LE(20, 4); // version needed: 2.0
      local.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
      local.writeUInt16LE(method, 8);
      local.writeUInt16LE(ZipWriter.DOS_TIME, 10);
      local.writeUInt16LE(ZipWriter.DOS_DATE, 12);
      local.writeUInt32LE(crc, 14);
      local.writeUInt32LE(payload.length, 18);
      local.writeUInt32LE(entry.data.length, 22);
      local.writeUInt16LE(nameBuf.length, 26);
      local.writeUInt16LE(0, 28);

      localParts.push(local, nameBuf, payload);

      // Central directory file header (46 bytes + name)
      const central = Buffer.alloc(46);
      central.writeUInt32LE(0x02014b50, 0);
      central.writeUInt16LE((3 << 8) | 20, 4); // Unix + 2.0
      central.writeUInt16LE(20, 6);
      central.writeUInt16LE(0x0800, 8);
      central.writeUInt16LE(method, 10);
      central.writeUInt16LE(ZipWriter.DOS_TIME, 12);
      central.writeUInt16LE(ZipWriter.DOS_DATE, 14);
      central.writeUInt32LE(crc, 16);
      central.writeUInt32LE(payload.length, 20);
      central.writeUInt32LE(entry.data.length, 24);
      central.writeUInt16LE(nameBuf.length, 28);
      central.writeUInt16LE(0, 30);
      central.writeUInt16LE(0, 32);
      central.writeUInt16LE(0, 34);
      central.writeUInt16LE(0, 36);
      central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // regular file permissions
      central.writeUInt32LE(offset, 42);

      centralParts.push(central, nameBuf);
      offset += local.length + nameBuf.length + payload.length;
    }

    const centralBuf = Buffer.concat(centralParts);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);
    eocd.writeUInt16LE(0, 6);
    eocd.writeUInt16LE(this.entries.length, 8);
    eocd.writeUInt16LE(this.entries.length, 10);
    eocd.writeUInt32LE(centralBuf.length, 12);
    eocd.writeUInt32LE(offset, 16);
    eocd.writeUInt16LE(0, 20);

    return Buffer.concat([...localParts, centralBuf, eocd]);
  }
}

/** Reads a clean file list and blob contents straight from Git (HEAD:plugin). */
export class GitPluginExporter {
  constructor(repoRoot, ref = 'HEAD', subdir = 'plugin') {
    this.repoRoot = resolve(repoRoot);
    this.ref = ref;
    this.subdir = subdir;
  }

  exportFiles() {
    const spec = `${this.ref}:${this.subdir}`;
    const raw = execFileSync('git', ['-C', this.repoRoot, 'ls-tree', '-r', '-z', spec], {
      maxBuffer: 32 * 1024 * 1024,
    });
    const records = raw.toString('utf8').split('\0').filter(Boolean);
    const out = [];
    for (const rec of records) {
      const tab = rec.indexOf('\t');
      if (tab === -1) continue;
      const meta = rec.slice(0, tab).split(' ');
      const mode = meta[0];
      const type = meta[1];
      const oid = meta[2];
      const path = rec.slice(tab + 1);
      if (mode === '120000') throw new Error(`Symlink in ${spec}: ${path}`);
      if (mode === '160000' || type !== 'blob') throw new Error(`Unsupported Git entry (${mode} ${type}) in ${spec}: ${path}`);
      const data = execFileSync('git', ['-C', this.repoRoot, 'cat-file', 'blob', oid], {
        maxBuffer: 128 * 1024 * 1024,
      });
      out.push({ path, data });
    }
    out.sort((a, b) => a.path.localeCompare(b.path));
    return out;
  }
}

/**
 * Leaves out the parts of plugin/ that only Claude Code reads. OpenAI's Claude-plugin guide says
 * commands/ must not ship (convert to skills); every command here is a thin shortcut to a skill
 * that already ships, so dropping commands/ loses no behavior. Everything else is copied as is.
 */
export class OpenAiPackageFilter {
  static CLAUDE_ONLY = ['commands/'];

  split(files) {
    const kept = [];
    const dropped = [];
    for (const f of files) (OpenAiPackageFilter.CLAUDE_ONLY.some((p) => f.path.startsWith(p)) ? dropped : kept).push(f);
    return { kept, dropped };
  }
}

/** Validates OpenAI ZIP archive and manifest rules before writing. */
export class OpenAiArchiveValidator {
  static MAX_ENTRIES = 5000;
  static MAX_ZIP_BYTES = 100 * 1024 * 1024;
  static MAX_MEMBER_BYTES = 100 * 1024 * 1024;
  static MAX_UNCOMPRESSED_BYTES = 512 * 1024 * 1024;
  static MAX_SEGMENTS = 20;
  static MIN_ICON_PX = 48;
  static MAX_ICON_PX = 4096;
  static MAX_ICON_BYTES = 5 * 1024 * 1024;

  validate(files) {
    const errors = [];
    if (files.length === 0) {
      errors.push('archive_empty: no files found in plugin/');
      return { errors, manifest: null, uncompressedBytes: 0 };
    }
    if (files.length > OpenAiArchiveValidator.MAX_ENTRIES) {
      errors.push(`archive_too_many_entries: ${files.length} > ${OpenAiArchiveValidator.MAX_ENTRIES}`);
    }

    const byPath = new Map();
    const normalized = new Set();
    let uncompressedBytes = 0;

    for (const f of files) {
      const p = f.path;
      uncompressedBytes += f.data.length;
      if (!p) errors.push('archive_member_path_empty');
      if (p !== p.trim()) errors.push(`archive_member_path_has_outer_whitespace: ${p}`);
      if (p.includes('\\')) errors.push(`archive_member_path_has_backslash: ${p}`);
      const segs = p.split('/');
      if (segs.includes('..') || segs.includes('') || p.startsWith('/')) {
        errors.push(`archive_member_path_invalid: ${p}`);
      }
      if (segs.length > OpenAiArchiveValidator.MAX_SEGMENTS) {
        errors.push(`archive_member_path_too_deep (${segs.length}): ${p}`);
      }
      if (f.data.length > OpenAiArchiveValidator.MAX_MEMBER_BYTES) {
        errors.push(`archive_member_too_large (${f.data.length} bytes): ${p}`);
      }
      const norm = p.normalize('NFC').toLowerCase();
      if (normalized.has(norm)) errors.push(`archive_member_path_normalization_collision: ${p}`);
      normalized.add(norm);
      if (/(^|\/)\.DS_Store$/i.test(p)) errors.push(`disallowed OS metadata file: ${p}`);
      if (/(^|\/)(hooks\/|hooks\.json$|\.?mcp\.json$)/i.test(p)) errors.push(`disallowed hooks/MCP file: ${p}`);
      if (/^(commands|agents)\//.test(p)) errors.push(`disallowed Claude-only folder (convert to skills): ${p}`);
      byPath.set(p, f.data);
    }

    if (uncompressedBytes > OpenAiArchiveValidator.MAX_UNCOMPRESSED_BYTES) {
      errors.push(`archive_uncompressed_too_large: ${uncompressedBytes} > ${OpenAiArchiveValidator.MAX_UNCOMPRESSED_BYTES}`);
    }

    // One plugin root: .codex-plugin/plugin.json must sit at archive root
    const manifestRoots = files
      .map((f) => f.path)
      .filter((p) => /(^|\/)\.codex-plugin\/plugin\.json$/.test(p));
    if (manifestRoots.length !== 1 || manifestRoots[0] !== '.codex-plugin/plugin.json') {
      errors.push(`expected exactly one root .codex-plugin/plugin.json (found: ${manifestRoots.join(', ') || 'none'})`);
      return { errors, manifest: null, uncompressedBytes };
    }

    let manifest;
    try {
      manifest = JSON.parse(byPath.get('.codex-plugin/plugin.json').toString('utf8'));
    } catch (e) {
      errors.push(`.codex-plugin/plugin.json is invalid JSON: ${e.message}`);
      return { errors, manifest: null, uncompressedBytes };
    }

    // At least 1 skills/<name>/SKILL.md and plugin:skill <= 64
    const skillFiles = files
      .map((f) => f.path)
      .filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(p));
    if (skillFiles.length < 1) {
      errors.push('archive must contain at least one skills/<name>/SKILL.md');
    }
    for (const sf of skillFiles) {
      const skillName = sf.split('/')[1];
      if (`${manifest.name}:${skillName}`.length > 64) {
        errors.push(`plugin:skill identifier "${manifest.name}:${skillName}" exceeds 64 chars`);
      }
    }

    // OpenAI manifest field limits
    if (typeof manifest.name !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(manifest.name) || manifest.name.length > 64) {
      errors.push(`invalid manifest name: ${manifest.name}`);
    }
    if (typeof manifest.description !== 'string' || manifest.description.length === 0 || manifest.description.length > 1024) {
      errors.push(`manifest description must be 1..1024 chars`);
    }
    if (!Array.isArray(manifest.keywords) || manifest.keywords.length > 25) {
      errors.push(`manifest keywords must be an array with <=25 items`);
    }
    const iface = manifest.interface || {};
    if (typeof iface.displayName !== 'string' || iface.displayName.length === 0 || iface.displayName.length > 30) {
      errors.push(`interface.displayName must be 1..30 chars`);
    }
    if (typeof iface.shortDescription !== 'string' || iface.shortDescription.length === 0 || iface.shortDescription.length > 30) {
      errors.push(`interface.shortDescription must be 1..30 chars`);
    }
    if (typeof iface.longDescription !== 'string' || iface.longDescription.length === 0 || iface.longDescription.length > 4000) {
      errors.push(`interface.longDescription must be 1..4000 chars`);
    }
    if (typeof iface.developerName !== 'string' || iface.developerName.length === 0 || iface.developerName.length > 80) {
      errors.push(`interface.developerName must be 1..80 chars`);
    }
    if (!ManifestChecks.OPENAI_CATEGORIES.has(iface.category)) {
      errors.push(`interface.category "${iface.category}" is not one of the 13 OpenAI categories`);
    }
    if (!Array.isArray(iface.capabilities) || iface.capabilities.length > 20 || !iface.capabilities.every((s) => typeof s === 'string' && s.length > 0 && s.length <= 120)) {
      errors.push('interface.capabilities must be <=20 items, <=120 chars each');
    }
    if (!Array.isArray(iface.defaultPrompt) || iface.defaultPrompt.length > 3 || !iface.defaultPrompt.every((s) => typeof s === 'string' && s.length > 0 && s.length <= 128 && !/@\w+/.test(s))) {
      errors.push('interface.defaultPrompt must be <=3 items, <=128 chars each, no @mentions');
    }

    for (const key of ['composerIcon', 'logo']) {
      const rel = typeof iface[key] === 'string' ? iface[key].replace(/^\.\//, '') : '';
      const buf = byPath.get(rel);
      if (!buf) {
        errors.push(`interface.${key} (${iface[key]}) missing from archive`);
        continue;
      }
      const info = PngInspector.inspect(buf);
      if (!info.ok || info.width !== info.height || info.width < OpenAiArchiveValidator.MIN_ICON_PX || info.width > OpenAiArchiveValidator.MAX_ICON_PX || info.bytes > OpenAiArchiveValidator.MAX_ICON_BYTES) {
        errors.push(`interface.${key} (${rel}) failed square PNG/size checks`);
      }
    }

    return { errors, manifest, uncompressedBytes };
  }

  validateCompressed(zipBuf) {
    if (zipBuf.length > OpenAiArchiveValidator.MAX_ZIP_BYTES) {
      return [`archive_too_large: ${zipBuf.length} > ${OpenAiArchiveValidator.MAX_ZIP_BYTES}`];
    }
    return [];
  }
}

export class OpenAiZipPacker {
  constructor(repoRoot, { ref = 'HEAD', outPath = null } = {}) {
    this.repoRoot = resolve(repoRoot);
    this.ref = ref;
    this.outPath = outPath ? resolve(this.repoRoot, outPath) : null;
  }

  run() {
    const exporter = new GitPluginExporter(this.repoRoot, this.ref, 'plugin');
    const { kept: files, dropped } = new OpenAiPackageFilter().split(exporter.exportFiles());
    const validator = new OpenAiArchiveValidator();
    const { errors, manifest, uncompressedBytes } = validator.validate(files);
    if (errors.length > 0) {
      throw new Error(`OpenAI package validation failed:\n- ${errors.join('\n- ')}`);
    }

    const version = manifest.version || '0.0.0';
    const targetPath = this.outPath || resolve(this.repoRoot, 'dist', `${manifest.name}-${version}-openai.zip`);
    const relToPlugin = relative(resolve(this.repoRoot, 'plugin'), targetPath);
    if (!relToPlugin.startsWith('..') && relToPlugin !== '') {
      throw new Error(`Refusing to write ZIP inside plugin/: ${targetPath}`);
    }

    const zip = new ZipWriter();
    for (const f of files) zip.addFile(f.path, f.data);
    const zipBuf = zip.build();

    const compErrors = validator.validateCompressed(zipBuf);
    if (compErrors.length > 0) {
      throw new Error(`OpenAI compressed ZIP check failed:\n- ${compErrors.join('\n- ')}`);
    }

    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, zipBuf);

    return {
      outputPath: relative(this.repoRoot, targetPath).split(sep).join('/'),
      fileCount: files.length,
      droppedClaudeOnly: dropped.map((f) => f.path),
      uncompressedBytes,
      compressedBytes: zipBuf.length,
      version,
    };
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let ref = 'HEAD';
  let outPath = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--ref' && args[i + 1]) { ref = args[++i]; }
    else if (args[i] === '--out' && args[i + 1]) { outPath = args[++i]; }
  }
  const root = fileURLToPath(new URL('..', import.meta.url));
  const res = new OpenAiZipPacker(root, { ref, outPath }).run();
  console.log(
    `wrote ${res.outputPath}: ${res.fileCount} files, ${res.uncompressedBytes} bytes uncompressed, ${res.compressedBytes} bytes (${(res.compressedBytes / 1024).toFixed(1)} KiB) compressed`
  );
  if (res.droppedClaudeOnly.length) console.log(`left out (Claude Code only): ${res.droppedClaudeOnly.join(', ')}`);
}

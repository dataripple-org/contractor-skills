#!/usr/bin/env node
// Renders brand/icon.svg into the plugin's 512x512 icon and 1024x1024 logo PNGs.
// Requires @resvg/resvg-js on NODE_PATH (installed only in a temporary build environment,
// never committed to this repo).
// Usage: NODE_PATH=/path/to/node_modules node scripts/make-icons.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export class IconRenderer {
  static TARGETS = [
    { size: 512, relPath: 'plugin/.claude-plugin/icon.png' },
    { size: 512, relPath: 'plugin/assets/icon.png' },
    { size: 1024, relPath: 'plugin/assets/logo.png' },
  ];

  constructor(rootDir, svgRelPath = 'brand/icon.svg') {
    this.rootDir = resolve(rootDir);
    this.svgPath = resolve(this.rootDir, svgRelPath);
  }

  loadResvg() {
    const req = createRequire(import.meta.url);
    try {
      return req('@resvg/resvg-js').Resvg;
    } catch (err) {
      throw new Error(
        `Cannot load @resvg/resvg-js (${err.message}). Install it in a scratch directory outside the repo and pass NODE_PATH.`
      );
    }
  }

  renderAll() {
    const Resvg = this.loadResvg();
    const svg = readFileSync(this.svgPath, 'utf8');
    const results = [];
    for (const target of IconRenderer.TARGETS) {
      const png = new Resvg(svg, { fitTo: { mode: 'width', value: target.size } }).render().asPng();
      const absOut = resolve(this.rootDir, target.relPath);
      mkdirSync(dirname(absOut), { recursive: true });
      writeFileSync(absOut, png);
      const width = png.readUInt32BE(16);
      const height = png.readUInt32BE(20);
      if (width !== target.size || height !== target.size) {
        throw new Error(`${target.relPath}: expected ${target.size}x${target.size}, got ${width}x${height}`);
      }
      results.push({ path: target.relPath, width, height, bytes: png.length });
    }
    return results;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const rendered = new IconRenderer(root).renderAll();
  for (const r of rendered) {
    console.log(`wrote ${r.path} (${r.width}x${r.height}, ${r.bytes} bytes)`);
  }
}

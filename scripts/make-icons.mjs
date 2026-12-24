// Generates the placeholder plugin icons (assets/icon.png, assets/logo.png) with no dependencies.
// Run: node scripts/make-icons.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

class PngWriter {
  constructor(size, background, foreground) {
    this.size = size;
    this.background = background;
    this.foreground = foreground;
  }

  pixel(x, y) {
    const s = this.size;
    const r = s * 0.18;
    const inRoundedSquare = (() => {
      const cx = Math.min(Math.max(x, r), s - r);
      const cy = Math.min(Math.max(y, r), s - r);
      return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
    })();
    if (!inRoundedSquare) return [0, 0, 0, 0];
    // Simple house glyph: roof triangle + body square.
    const u = x / s, v = y / s;
    const roof = v >= 0.22 && v <= 0.5 && Math.abs(u - 0.5) <= (v - 0.22) * 1.25;
    const body = v > 0.5 && v <= 0.8 && u >= 0.3 && u <= 0.7;
    const door = v > 0.6 && v <= 0.8 && u >= 0.45 && u <= 0.55;
    if ((roof || body) && !door) return [...this.foreground, 255];
    return [...this.background, 255];
  }

  encode() {
    const s = this.size;
    const raw = Buffer.alloc((s * 4 + 1) * s);
    for (let y = 0; y < s; y++) {
      raw[y * (s * 4 + 1)] = 0;
      for (let x = 0; x < s; x++) {
        const p = this.pixel(x + 0.5, y + 0.5);
        p.forEach((c, i) => { raw[y * (s * 4 + 1) + 1 + x * 4 + i] = c; });
      }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(s, 0); ihdr.writeUInt32BE(s, 4);
    ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
    return Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      PngWriter.chunk('IHDR', ihdr),
      PngWriter.chunk('IDAT', deflateSync(raw)),
      PngWriter.chunk('IEND', Buffer.alloc(0)),
    ]);
  }

  static chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(PngWriter.crc32(td));
    return Buffer.concat([len, td, crc]);
  }

  static crc32(buf) {
    let c = ~0;
    for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
    return ~c >>> 0;
  }
}

const blue = [0x1f, 0x6f, 0xeb], white = [255, 255, 255];
writeFileSync(new URL('../assets/icon.png', import.meta.url), new PngWriter(128, blue, white).encode());
writeFileSync(new URL('../assets/logo.png', import.meta.url), new PngWriter(512, blue, white).encode());
console.log('wrote assets/icon.png and assets/logo.png');

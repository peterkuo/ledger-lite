// Original minimalist pocket ledger icon for Ledger Lite.
// Draws a warm paper card notebook inside a calm forest-green frame.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function roundedRect(x, y, cx, cy, hw, hh, r) {
  const dx = Math.max(Math.abs(x - cx) - (hw - r), 0);
  const dy = Math.max(Math.abs(y - cy) - (hh - r), 0);
  return Math.hypot(dx, dy) - r;
}

function mix(a, b, t) {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return (r << 16) | (g << 8) | bl;
}

const BG = 0x345747;
const PAPER = 0xf5f3ec;
const LINE = 0x345747;
const ACCENT = 0x9c4237;
const SOFT = 0xd6d4c8;

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / n;
      const py = (y + 0.5) / n;
      let color = BG;

      // Crisp paper ledger page
      const dPage = roundedRect(px, py, 0.5, 0.5, 0.25, 0.30, 0.05);
      if (dPage < 0.004) {
        const t = Math.max(0, Math.min(1, (0.004 - dPage) / 0.008));
        color = mix(BG, PAPER, t);
      }

      if (dPage < -0.002) {
        // Left subtle binding margin line
        if (Math.abs(px - 0.34) < 0.009 && py > 0.26 && py < 0.74) {
          color = SOFT;
        }
        // Ledger horizontal entry lines
        const lineYs = [0.37, 0.49, 0.61];
        for (let i = 0; i < lineYs.length; i++) {
          const ly = lineYs[i];
          const maxX = i === 0 ? 0.67 : i === 1 ? 0.62 : 0.65;
          const dLine = roundedRect(px, py, (0.39 + maxX) / 2, ly, (maxX - 0.39) / 2, 0.017, 0.017);
          if (dLine < 0.004) {
            const t = Math.max(0, Math.min(1, (0.004 - dLine) / 0.008));
            const ink = i === 0 ? ACCENT : LINE;
            color = mix(color, ink, t * (i === 0 ? 0.92 : 0.85));
          }
        }
        // Small check dots on the binding margin side
        for (let i = 0; i < lineYs.length; i++) {
          const dist = Math.hypot(px - 0.30, py - lineYs[i]);
          if (dist < 0.022) {
            const t = Math.max(0, Math.min(1, (0.022 - dist) / 0.007));
            color = mix(color, i === 0 ? ACCENT : LINE, t);
          }
        }
        // Header bookmark notch at top right
        const dTab = roundedRect(px, py, 0.62, 0.24, 0.036, 0.055, 0.012);
        if (dTab < 0.004) {
          const t = Math.max(0, Math.min(1, (0.004 - dTab) / 0.008));
          color = mix(color, ACCENT, t);
        }
      }

      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated Ledger Lite icons (180, 192, 512).');

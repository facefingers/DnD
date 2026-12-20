// Draws the app icons (a d20 outline) for both versions into pwa/icons/. Run by hand when the look changes:
//   node scripts/make-icons.mjs
// Plain PNGs written with node's zlib, so no image library is needed.
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const LOOKS = {
    dossier: { bg: [213, 215, 209], fg: [176, 37, 16], line: [236, 233, 225] },
    terminal: { bg: [11, 9, 5], fg: [255, 176, 0], line: [11, 9, 5] }
};

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = buf => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc(body), body.length + 4);
    return out;
}
function png(size, pixel) {
    const raw = Buffer.alloc((size * 3 + 1) * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) pixel(x, y).forEach((v, i) => { raw[y * (size * 3 + 1) + 1 + x * 3 + i] = v; });
    const head = Buffer.alloc(13); head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head[8] = 8; head[9] = 2;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const inside = (poly, x, y) => { let r = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) r = !r; } return r; };
const nearSegment = (a, b, x, y, w) => { const dx = b[0] - a[0], dy = b[1] - a[1]; const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) <= w; };

// The d20: a pointy-top hexagon with an up-pointing triangle inside, each hexagon corner between two triangle
// corners joined to both. `scale` is how much of the square it fills.
function shape(scale) {
    const c = 0.5, r = 0.5 * scale;
    const at = (radius, i) => [c + radius * Math.cos((-90 + 60 * i) * Math.PI / 180), c + radius * Math.sin((-90 + 60 * i) * Math.PI / 180)];
    const hex = [0, 1, 2, 3, 4, 5].map(i => at(r, i));
    const tri = [0, 2, 4].map(i => at(r * 0.5, i));
    const spokes = [[1, 0, 1], [3, 1, 2], [5, 2, 0]].flatMap(([h, t1, t2]) => [[hex[h], tri[t1]], [hex[h], tri[t2]]]);
    return { hex, tri, spokes };
}

function render(look, size, scale) {
    const { bg, fg, line } = LOOKS[look];
    const { hex, tri, spokes } = shape(scale);
    const lineWidth = 0.012 * (size >= 256 ? 1 : 1.6);
    return png(size, (px, py) => {
        const S = 3; let r = 0, g = 0, b = 0;
        for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
            const x = (px + (sx + 0.5) / S) / size, y = (py + (sy + 0.5) / S) / size;
            let col = bg;
            if (inside(hex, x, y)) col = fg;
            const onLine = tri.some((p, i) => nearSegment(p, tri[(i + 1) % 3], x, y, lineWidth)) || spokes.some(([a, b2]) => nearSegment(a, b2, x, y, lineWidth));
            if (inside(hex, x, y) && onLine) col = line;
            r += col[0]; g += col[1]; b += col[2];
        }
        return [Math.round(r / (S * S)), Math.round(g / (S * S)), Math.round(b / (S * S))];
    });
}

mkdirSync('pwa/icons', { recursive: true });
for (const look of Object.keys(LOOKS)) {
    writeFileSync(`pwa/icons/${look}-192.png`, render(look, 192, 0.8));
    writeFileSync(`pwa/icons/${look}-512.png`, render(look, 512, 0.8));
    writeFileSync(`pwa/icons/${look}-maskable-512.png`, render(look, 512, 0.56)); // safe zone: the shape stays inside the inner 80%
    writeFileSync(`pwa/icons/${look}-180.png`, render(look, 180, 0.8));
}
console.log('icons written to pwa/icons/');

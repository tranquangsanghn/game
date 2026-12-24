// Dựng thần điện = đỉnh đồi Acropolis (Athens, Hy Lạp) bằng khối vuông tự vẽ, không dùng ảnh ngoài. Chạy: node tools/tao-acropolis.cjs [thu-muc-xem-thu]
//   → web/public/assets/game/than/{nen.webp (mặt đồi + vách đá), vat.webp (atlas công trình / cây), athens.webp (thành phố dưới chân đồi, lát liền mép)}
//   + web/src/game/than-dien-dl.ts (không sửa tay file sinh ra). Mô hình ở tao-acropolis-mau.js; đổi chỗ đặt thì sửa DAT_VAT dưới đây.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { may } = require('./tao-canh-khoi.cjs');
const GOC = path.join(__dirname, '..', 'web');

/** Mặt đồi: COT × HANG khối, mỗi khối 64 đơn vị = 16 điểm ảnh; VACH khối vách đá bên dưới mép */
const KH = 64, COT = 102, HANG = 68, VACH = 8;
/** Mép trái / phải từng hàng khối: bầu dục thon hai đầu, mép bậc thang hơi lởm chởm */
const MEP = [...Array(HANG)].map((_, j) => {
  const t = Math.abs((j + 0.5 - HANG / 2) / (HANG / 2)), a = (COT / 2) * (1 - t ** 3) ** (1 / 2.4);
  const lech = (k) => [0, 1, 0, 2, 1, 0, 1, 2, 0, 1][((j >> 1) * 7 + k) % 10];
  return [Math.max(0, Math.round(COT / 2 - a) + lech(0)), Math.min(COT, Math.round(COT / 2 + a) - lech(4))];
});
// Không để hàng nào thụt vào so với hàng xa giữa đồi hơn (khỏi có hốc vách lẻ loi ở hai hông)
for (let k = 1; k < HANG / 2; k++) for (const [j, n] of [[k, k - 1], [HANG - 1 - k, HANG - k]]) MEP[j] = [Math.min(MEP[j][0], MEP[n][0]), Math.max(MEP[j][1], MEP[n][1])];
/** Chân cổng (khối) */
const CONG = [51, 58];
/** Công trình / cây: [tên mô hình, x, y] (khối, điểm chân = giữa nền) */
const DAT_VAT = [
  ['parthenon', 52, 15], ['erechtheion', 19, 23], ['denNike', 85, 23], ['athena', 29, 35], ['cotDoi', 72, 34],
  // Hai hàng cột dọc Đường Thiêng từ cổng lên đền
  ['cotDai', 38, 39], ['cotGay', 38, 46], ['cotDai', 38, 53], ['cotGay', 63, 39], ['cotDai', 65, 46], ['cotDai', 65, 53],
  ['luLua', 43, 32], ['luLua', 60, 32],
  // Vườn ô liu hai góc dưới, trắc bá phía trên, đá đổ rải mép đồi
  ['oLiu', 13, 45], ['oLiu', 20, 51], ['oLiu', 27, 57], ['oLiu', 12, 52], ['oLiu', 89, 45], ['oLiu', 82, 51], ['oLiu', 75, 57], ['oLiu', 90, 52],
  ['tracBa', 20, 8], ['tracBa', 26, 6], ['tracBa', 32, 5], ['tracBa', 71, 5], ['tracBa', 77, 6], ['tracBa', 83, 8], ['tracBa', 7, 33], ['tracBa', 95, 33],
  ['daDo', 10, 38], ['daDo', 80, 41], ['cotGay', 91, 38], ['daDo', 24, 44], ['cotGay', 79, 14],
  // Cổng Propylaia: không phá được, chỉ mất khi mọi người bị triệu hồi về thần điện
  ['cong', ...CONG],
];

function veNen({ KH, COT, HANG, VACH, MEP, CONG }) {
  let hat = 4321;
  const r = () => ((hat = (hat * 16807) % 2147483647) / 2147483647);
  const O = 16, cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const c = cv(COT * O, (HANG + VACH) * O), g = c.getContext('2d'), d = g.createImageData(c.width, c.height), D = d.data;
  const cham = (x, y, m, s = 1) => { const o = (y * c.width + x) * 4; for (let k = 0; k < 3; k++) D[o + k] = Math.min(255, m[k] * s); D[o + 3] = 255; };
  const trong = (i, j) => j >= 0 && j < HANG && i >= MEP[j][0] && i < MEP[j][1];
  const PHIEN = hex('#9c825f'), PHIEN2 = hex('#977d5b'), KHE = hex('#866e50'), DUONG = hex('#ac926c'), KHED = hex('#957c5a'), DA = hex('#89735a'), DA2 = hex('#7c674f'), DA3 = hex('#967f63'), CO = hex('#6f7448');
  const TUONG = hex('#b0966d'), TUONG2 = hex('#c0a67b'), TUONG3 = hex('#7d6749'), VD = hex('#8d785e'), VD2 = hex('#a08a6d'), VD3 = hex('#64543f');
  // Cách mép bao nhiêu khối
  const xaMep = (i, j) => { let m = 9; for (let b = -5; b <= 5; b++) for (let a = -5; a <= 5; a++) if (!trong(i + a, j + b)) m = Math.min(m, Math.max(Math.abs(a), Math.abs(b))); return m; };
  for (let j = 0; j < HANG + VACH; j++) for (let i = 0; i < COT; i++) {
    if (trong(i, j)) {
      const xa = xaMep(i, j), dt = Math.abs(i + 0.5 - CONG[0]) < 5 && j > 22 && j < 66;
      const tuNhien = !dt && (xa <= 2 || (xa <= 4 && ((i * 7 + j * 13) % 5) < 2));
      // Phiến đá 3 × 2 khối so le, lệch màu rất nhẹ (nền phải trơn cho dễ nhìn nhân vật, gà)
      const hj = j >> 1, li = i + (hj % 2) * 2, pi = Math.floor(li / 3), s = 1 + (((pi * 31 + hj * 17) % 7) - 3) * 0.008;
      for (let v = 0; v < O; v++) for (let u = 0; u < O; u++) {
        const q = r();
        let m;
        if (tuNhien) m = q < 0.1 ? DA2 : q < 0.18 ? DA3 : DA;
        else {
          const khe = (v === O - 1 && j % 2 === 1) || (u === O - 1 && li % 3 === 2);
          m = dt ? (khe ? KHED : DUONG) : khe ? KHE : q < 0.12 ? PHIEN2 : PHIEN;
        }
        cham(i * O + u, j * O + v, m, (tuNhien ? 1 : s) * (1 + (r() - 0.5) * 0.02));
      }
      if (tuNhien && r() < 0.16) for (let n = 0; n < 14; n++) cham(i * O + 2 + (r() * 12 | 0), j * O + 2 + (r() * 12 | 0), CO, 0.9 + r() * 0.3);
      // Mép đồi: viền sáng một bên, gờ tối
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!trong(i + a, j + b)) for (let n = 0; n < O; n++) for (let e = 0; e < 3; e++) {
        const x = a < 0 ? e : a > 0 ? O - 1 - e : n, y = b < 0 ? e : b > 0 ? O - 1 - e : n;
        cham(i * O + x, j * O + y, e < 2 ? TUONG2 : TUONG3);
      }
    } else {
      // Vách: 2 hàng khối đầu là tường thành xếp đá, dưới là vách đá vôi tối dần
      let s = 0;
      for (let k = 1; k <= VACH && !s; k++) if (trong(i, j - k)) s = k;
      if (!s) continue;
      const toi = s <= 2 ? 0.86 - s * 0.05 : 0.74 - (s - 3) * 0.085;
      const bo = [...Array(7)].map(() => [r() * O, r() * O]);
      for (let v = 0; v < O; v++) for (let u = 0; u < O; u++) {
        const y = (s - 1) * O + v;
        let m;
        if (s <= 2) m = y % 8 === 7 || (i * O + u + ((y >> 3) % 2) * 8) % 16 === 15 ? TUONG3 : y % 8 === 0 ? TUONG2 : TUONG;
        else { let a = 99, b = 99; for (const [p, q] of bo) { const e = Math.min(Math.abs(p - u), O - Math.abs(p - u)) ** 2 * 1.7 + Math.min(Math.abs(q - v), O - Math.abs(q - v)) ** 2 * 0.6; if (e < a) { b = a; a = e; } else if (e < b) b = e; } m = b - a < 4 ? VD3 : a < 5 ? VD2 : VD; }
        cham(i * O + u, j * O + v, m, toi * (1 + (r() - 0.5) * 0.05));
      }
      if (s > 2 && r() < 0.12) for (let n = 0; n < 40; n++) cham(i * O + (r() * O | 0), j * O + (r() ** 2 * O | 0), CO, toi * (0.8 + r() * 0.4));
    }
  }
  g.putImageData(d, 0, 0);

  // ─── Athens nhìn từ trên đồi lúc chạng vạng: mái ngói, tường trắng, phố, cây; lát liền mép 4 phía ───
  const T = 1024, tp = cv(T, T), x = tp.getContext('2d');
  x.fillStyle = '#6d7152'; x.fillRect(0, 0, T, T);
  const hop = (a, b, w, h, m) => { x.fillStyle = m; for (const p of [-T, 0, T]) for (const q of [-T, 0, T]) if (a + p < T && a + p + w > 0 && b + q < T && b + q + h > 0) x.fillRect(Math.round(a + p), Math.round(b + q), w, h); };
  for (let n = 0; n < 2600; n++) hop(r() * T, r() * T, 6, 4, r() < 0.5 ? '#666a4c' : '#75795a');
  const PHO = 128;
  for (let k = 0; k < T; k += PHO) { hop(0, k, T, 12, '#9a8f7c'); hop(k, 0, 12, T, '#9a8f7c'); }
  const MAI = [['#b5573a', '#93422b'], ['#a94e35', '#893b27'], ['#c26a48', '#9c4f34'], ['#8f8a80', '#736f67']], nha = [];
  for (let a = 0; a < T / PHO; a++) for (let b = 0; b < T / PHO; b++) {
    if (r() < 0.12) { for (let n = 0; n < 14; n++) nha.push({ cay: 1, x: a * PHO + 22 + r() * 90, y: b * PHO + 30 + r() * 88 }); continue; }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      if (r() < 0.14) { nha.push({ cay: 1, x: a * PHO + 26 + i * 36, y: b * PHO + 40 + j * 36 }); continue; }
      nha.push({ x: a * PHO + 17 + i * 37 + (r() * 4 | 0), y: b * PHO + 24 + j * 35 + (r() * 4 | 0), w: 24 + (r() * 9 | 0), s: 13 + (r() * 5 | 0), c: 8 + (r() * 8 | 0), m: MAI[(r() * MAI.length) | 0], t: r() < 0.7 ? '#d8d0bf' : '#cdb994' });
    }
  }
  nha.sort((p, q) => p.y - q.y);
  for (const n of nha) {
    if (n.cay) { hop(n.x - 5, n.y - 9, 11, 9, '#4d6238'); hop(n.x - 3, n.y - 12, 7, 5, '#5b7343'); continue; }
    const { x: X, y: Y, w, s, c: H, m, t } = n;
    hop(X + w, Y - H + 4, 5, H + s - 4, 'rgba(30,26,40,0.35)');
    hop(X, Y + s - H, w, H, t);
    for (let k = 4; k < w - 4; k += 7) hop(X + k, Y + s - H + 3, 3, 4, r() < 0.25 ? '#ffd98a' : '#6b6560');
    hop(X - 1, Y - H, w + 2, s / 2 | 0, m[1]); hop(X - 1, Y - H + (s / 2 | 0), w + 2, Math.ceil(s / 2), m[0]);
  }
  // Phủ sương tím chiều cho xa và chìm hẳn xuống dưới
  x.fillStyle = 'rgba(54,48,78,0.66)'; x.fillRect(0, 0, T, T);
  return { nen: c.toDataURL('image/webp', 0.9), nenPng: c.toDataURL(), tp: tp.toDataURL('image/webp', 0.8), tpPng: tp.toDataURL() };
}

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('LỖI', e.message));
  const doc = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
  const kq = await p.evaluate(`(() => { ${doc('tao-canh-khoi-mau.js')}\n${doc('tao-acropolis-mau.js')}\n const kq = (${may.toString()})({ GACH, HINH: HINH_THAN, DAT: {} }); return { ...kq, loai: Object.fromEntries(Object.entries(HINH_THAN).map(([k, v]) => [k, v.loai])) }; })()`);
  const nen = await p.evaluate(`(${veNen.toString()})(${JSON.stringify({ KH, COT, HANG, VACH, MEP, CONG })})`);
  await b.close();
  const ra = path.join(GOC, 'public/assets/game/than'); fs.mkdirSync(ra, { recursive: true });
  const ghi = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  ghi(path.join(ra, 'vat.webp'), kq.canh); ghi(path.join(ra, 'nen.webp'), nen.nen); ghi(path.join(ra, 'athens.webp'), nen.tp);
  if (process.argv[2]) { ghi(path.join(process.argv[2], 'vat.png'), kq.png); ghi(path.join(process.argv[2], 'nen.png'), nen.nenPng); ghi(path.join(process.argv[2], 'athens.png'), nen.tpPng); }
  // Đường viền: xuống dọc mép phải, lên dọc mép trái
  const vien = [];
  const them = (x, y) => { const q = vien.at(-1), o = vien.at(-2); if (q && q[0] === x && q[1] === y) return; if (o && ((o[0] === q[0] && q[0] === x) || (o[1] === q[1] && q[1] === y))) vien.pop(); vien.push([x, y]); };
  for (let j = 0; j < HANG; j++) { them(MEP[j][1] * KH, j * KH); them(MEP[j][1] * KH, (j + 1) * KH); }
  for (let j = HANG - 1; j >= 0; j--) { them(MEP[j][0] * KH, (j + 1) * KH); them(MEP[j][0] * KH, j * KH); }
  const hinh = Object.entries(kq.meta).map(([t, m]) => {
    const chan = kq.nen[t].map(([x, y]) => [Math.round(x * m.k), Math.round(y * m.k)]);
    return `  ${t}: { loai: '${kq.loai[t]}', sx: ${m.sx}, sy: ${m.sy}, w: ${m.w}, h: ${m.h}, ax: ${m.ax}, ay: ${m.ay}, k: ${m.k}, than: ${JSON.stringify(m.than)}, mau: ${JSON.stringify(m.mau).replace(/"/g, "'")}, chan: ${JSON.stringify(chan)} },`;
  }).join('\n');
  fs.writeFileSync(path.join(GOC, 'src/game/than-dien-dl.ts'), `// Sinh bởi tools/tao-acropolis.cjs (không sửa tay): thần điện = đỉnh đồi Acropolis. Toạ độ tính từ góc trên trái khung THAN, đơn vị thế giới.
import type { KhungHinh } from './khoi-hinh';
export const THAN_RONG = ${COT * KH};
export const THAN_CAO = ${HANG * KH};
/** Vách đá vẽ dưới mép đồi (nằm trong ảnh than/nen.webp) */
export const THAN_VACH = ${VACH * KH};
/** Chân cổng Propylaia ở mép nam */
export const THAN_CONG_O: [number, number] = [${CONG[0] * KH}, ${CONG[1] * KH}];
export const THAN_VIEN: [number, number][] = ${JSON.stringify(vien)};
/** Khung từng hình trong than/vat.webp (như HINH_KHOI) + \`chan\`: 4 góc nền trên mặt đất tính từ điểm chân; loai: kiểu nổ khi trúng chưởng */
export interface ThanHinh extends KhungHinh { loai: 'cay' | 'choi' | 'dien' | 'cong'; chan: [number, number][] }
export const THAN_HINH = {
${hinh}
} satisfies Record<string, ThanHinh>;
export const THAN_DAT: [keyof typeof THAN_HINH, number, number][] = [
${DAT_VAT.map(([t, x, y]) => `  ['${t}', ${x * KH}, ${y * KH}],`).join('\n')}
];
`);
  console.log(Object.keys(kq.meta).length, 'hình, atlas cao', kq.h, ', viền', vien.length, 'điểm');
})();

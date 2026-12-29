// Dựng atlas máy bay bằng KHỐI VUÔNG kiểu Minecraft (tự vẽ bằng code, không dùng ảnh ngoài), dùng chung bộ dựng khối của tao-canh-khoi.cjs.
// Chạy: node tools/tao-atlas-may-bay.cjs → web/public/assets/game/may_bay.png (SP_MB trong game.ts: 2 cột × 3 hàng khung 512, quay mặt phải)
// Khung: 0 đậu · 1 bay · 2 bay nhanh · 3 cất / hạ cánh (bụi) · 4 trúng đòn · 5 nổ
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { may } = require('./tao-canh-khoi.cjs');

// Toạ độ khối: mũi máy bay về +x (chếch xuống phải), y về phía người xem, z lên cao. Tâm thân ở (TX, TY).
function mauMayBay(GACH) {
  Object.assign(GACH, {
    mbVang: { b: ['min', '#f2bd35', '#e6ae28'], t: ['min', '#ffd456', '#f6c741'] },
    mbVien: { b: ['min', '#c98a1c', '#ba7d15'], t: ['min', '#dda030', '#cf9226'] },
    mbDo: { b: ['min', '#d23a30', '#c03028'], t: ['min', '#e6504a', '#d8433b'] },
    mbKinh: { b: ['kinh', '#7cc3ea', '#4a7f9f'], t: ['kinh', '#a5dcf7', '#5f97b6'] },
    mbCuaSo: { b: ['cuaSo', '#f2bd35', '#c98a1c', '#4a86ad'], t: ['min', '#ffd456', '#f6c741'] },
    mbThep: { b: ['min', '#8d959d', '#7f878f'], t: ['min', '#a9b1b8', '#9ba3ab'] },
    mbDen: { b: ['min', '#2f3238', '#26292e'] },
    mbChay: { b: ['nhieu', '#4a3a26', '#2c2622', '#8a6420'] },
    mbLuaXanh: { b: ['nhieu', '#58b8ff', '#9fe0ff', '#3a8cf0'], sang: 1 },
    mbLuaTrang: { b: ['min', '#fff6c8', '#ffe98a'], sang: 1 },
    mbLuaDo: { b: ['nhieu', '#f0501c', '#ff7a22', '#c93a12'], sang: 1 },
    mbBui: { b: ['nhieu', '#e2d3b0', '#d3c29b', '#f0e5c9'] },
    mbKhoi: { b: ['nhieu', '#55524f', '#45423f', '#686461'] },
    mbKhoiToi: { b: ['nhieu', '#35322f', '#292624', '#474340'] },
  });
  const TX = 5.5, TY = 0.5, PP = 22;
  const than = (K, hong) => {
    const v = (x, y, z, t) => K.P(x, y, z, hong && (x * 5 + y * 3 + z * 7 + 40) % 6 === 0 ? 'mbChay' : t);
    const hop = (x, y, z, w, d, h, t) => { for (let c = 0; c < h; c++) for (let b = 0; b < d; b++) for (let a = 0; a < w; a++) v(x + a, y + b, z + c, t); };
    // Thân, bụng viền sẫm, mũi thon
    hop(1, -1, 1, 10, 3, 1, 'mbVien');
    hop(0, -1, 2, 11, 3, 2, 'mbVang');
    hop(11, -1, 2, 1, 3, 1, 'mbVien');
    for (const x of [2, 4]) v(x, 1, 3, 'mbCuaSo');
    // Buồng lái kính
    hop(6, -1, 4, 4, 3, 1, 'mbKinh');
    hop(6, -1, 5, 3, 3, 1, 'mbKinh');
    hop(10, -1, 3, 1, 3, 1, 'mbKinh');
    if (hong) { K.P(8, 1, 5, 'mbDen'); K.P(9, 0, 4, 'mbDen'); }
    // Cánh, đầu cánh đỏ dựng lên, vạch đỏ
    hop(3, -8, 3, 3, 7, 1, 'mbVang');
    hop(3, 2, 3, 3, hong ? 5 : 7, 1, 'mbVang');
    for (const y of [-8, 8]) if (!hong || y < 0) { hop(3, y, 3, 3, 1, 1, 'mbDo'); hop(3, y, 4, 2, 1, 1, 'mbDo'); }
    for (const y of [-6, 6]) hop(3, y, 3, 3, 1, 1, 'trang');
    // Đuôi đứng, đuôi ngang
    hop(-1, -3, 3, 2, 7, 1, 'mbVang');
    for (const y of [-3, 3]) hop(-1, y, 3, 2, 1, 1, 'mbDo');
    hop(-1, 0, 4, 2, 1, 1, 'mbVang');
    hop(-1, 0, 5, 1, 1, 2, 'mbDo');
    // Cánh quạt ở mũi
    v(12, 0, 2, 'mbThep');
    for (const [y, z] of [[-1, 1], [1, 3], [-1, 3], [1, 1]]) K.P(12, y, z, 'mbDen', [0.3, 0.15, 0.15, 0.6, 0.85, 0.85]);
    // Hai động cơ dưới cánh
    for (const y of [-4, 4]) { hop(2, y, 2, 5, 1, 1, 'mbThep'); K.P(1, y, 2, 'mbDen'); }
    // Bánh xe
    for (const [x, y] of [[9, 1], [4, 1], [9, -1], [4, -1]]) K.P(x, y, 0, 'mbDen', [0, 0.3, 0, 1, 1, 1]);
  };
  const lua = (K, dai, xanh) => {
    for (const y of [-4, 4]) for (let i = 0; i < dai; i++) {
      const w = 0.42 - (i / dai) * 0.24;
      K.P(-i, y, 2, i === 0 ? 'mbLuaTrang' : xanh ? 'mbLuaXanh' : i < dai / 2 ? 'lua' : 'mbLuaDo', [0, 0.5 - w, 0.5 - w, 1, 0.5 + w, 0.5 + w]);
    }
  };
  const cuc = (K, x, y, z, t, s = 0.5) => K.P(x, y, z, t, [0.5 - s, 0.5 - s, 0.5 - s, 0.5 + s, 0.5 + s, 0.5 + s]);
  const HINH = {
    khung0: (K) => than(K),
    khung1: (K) => { than(K); lua(K, 3, true); },
    khung2: (K) => {
      than(K); lua(K, 6, false);
      // Vệt gió khối dẹt phía sau
      for (const [x, y, z] of [[-3, -1, 5], [-4, 1, 3], [-3, 7, 3], [-2, -7, 4]]) for (let i = 0; i < 2; i++) K.P(x + i, y, z, 'trang', [0, 0.42, 0.42, 1, 0.58, 0.58]);
    },
    khung3: (K, r) => {
      than(K); lua(K, 4, false);
      for (let i = 0; i < 26; i++) { const g = (i / 26) * Math.PI * 2, R = 7 + r() * 1.6; const x = Math.round(TX + Math.cos(g) * R), y = Math.round(TY + Math.sin(g) * R); if (!K.lay(x, y, 0)) cuc(K, x, y, 0, 'mbBui', 0.25 + r() * 0.25); }
    },
    khung4: (K, r) => {
      than(K, true); lua(K, 2, false);
      for (const [x, y, z] of [[4, 1, 4], [5, 2, 4], [7, 1, 6]]) cuc(K, x, y, z, 'lua', 0.42);
      for (const [cx, cy, z0] of [[3, 0, 5], [7, 0, 7]]) for (let i = 0; i < 6; i++) for (let j = 0; j < 2 + (i >> 1); j++) cuc(K, Math.round(cx - i * 0.8 + (r() - 0.5) * 2), Math.round(cy + (r() - 0.5) * 2), z0 + i, i < 2 ? 'mbKhoiToi' : 'mbKhoi', 0.3 + r() * 0.2);
    },
    khung5: (K, r) => {
      // Quả cầu lửa lởm chởm, khói quanh rìa, mảnh máy bay văng ra
      const TZ = 4;
      K.S(5, 0, TZ, 5.3, 5.3, 5.3, (x, y, z, d) => (d > 0.55 && r() < 0.3 ? null : d > 0.8 ? (r() < 0.45 ? 'mbKhoi' : 'mbLuaDo') : r() < 0.35 ? 'mbLuaTrang' : r() < 0.6 ? 'lua' : 'mbLuaDo'));
      const manh = ['mbVang', 'mbVang', 'mbKinh', 'mbDo', 'mbThep', 'mbVien', 'mbKhoiToi', 'lua'];
      for (let i = 0; i < 46; i++) { const g = r() * Math.PI * 2, f = Math.acos(2 * r() - 1), R = 6.4 + r() * 2; cuc(K, Math.round(5 + Math.cos(g) * Math.sin(f) * R), Math.round(Math.sin(g) * Math.sin(f) * R), Math.round(TZ + Math.cos(f) * R), manh[i % manh.length], 0.25 + r() * 0.25); }
    },
  };
  // `nen` = điểm mặt đất ngay dưới tâm thân: để mọi khung trùng khít nhau
  return { GACH, DAT: {}, PP, HINH: Object.fromEntries(Object.entries(HINH).map(([t, f]) => [t, { f, pp: PP, bien: 1, nen: [TX, TY, TX, TY] }])) };
}

/**
 * Dựng các mô hình khung (`mau(GACH)` trả { GACH, DAT, HINH: { khung0, khung1… } }, mỗi mô hình có `nen` = điểm mặt đất dưới tâm thân) rồi xếp thành atlas.
 * o = { mau, cot, hang, w, h, x, y, bong, ra }: khung w × h điểm ảnh, điểm mặt đất dưới tâm thân ở (x, y) trong khung; bong[i] = độ đậm bóng tròn vẽ sẵn dưới khung i
 */
async function xuatAtlas(o) {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => console.log('LỖI', e.message));
  const goc = fs.readFileSync(path.join(__dirname, 'tao-canh-khoi-mau.js'), 'utf8');
  const kq = await p.evaluate(`(async () => { ${goc}
    const o = ${JSON.stringify({ ...o, mau: undefined })};
    const kq = (${may.toString()})((${o.mau.toString()})(GACH));
    const anh = new Image(); anh.src = kq.png; await anh.decode();
    const c = document.createElement('canvas'); c.width = o.w * o.cot; c.height = o.h * o.hang; const g = c.getContext('2d'), tran = [];
    for (let i = 0; i < o.cot * o.hang; i++) {
      const m = kq.meta['khung' + i], n = kq.nen['khung' + i][0], X = (i % o.cot) * o.w, Y = Math.floor(i / o.cot) * o.h;
      const x = Math.round(o.x - m.ax - n[0]), y = Math.round(o.y - m.ay - n[1]);
      if (x < 0 || y < 0 || x + m.w > o.w || y + m.h > o.h) tran.push([i, x, y, m.w, m.h]);
      g.save(); g.beginPath(); g.rect(X, Y, o.w, o.h); g.clip();
      if (o.bong?.[i]) { g.fillStyle = 'rgba(16,20,34,' + o.bong[i] + ')'; for (let v = -6; v < 6; v++) { const r = Math.round(13 * Math.sqrt(1 - ((v + 0.5) / 6) ** 2)); g.fillRect(X + o.x - r * 11, Y + o.y + v * 11, r * 22, 11); } }
      g.drawImage(anh, m.sx, m.sy, m.w, m.h, X + x, Y + y, m.w, m.h); g.restore();
    }
    return { png: c.toDataURL(o.ra.endsWith('.webp') ? 'image/webp' : 'image/png', 0.92), tran };
  })()`);
  await b.close();
  if (kq.tran.length) console.log('Tràn khung [khung, x, y, rộng, cao]:', JSON.stringify(kq.tran));
  fs.writeFileSync(path.join(__dirname, '..', 'web/public/assets/game', o.ra), Buffer.from(kq.png.split(',')[1], 'base64'));
}

module.exports = { xuatAtlas };
// Tâm khung (256, 256) là tâm thân; mặt đất dưới tâm khung 84 điểm ảnh (= MB_CENTRO / MB_TO trong game.ts)
if (require.main === module) xuatAtlas({ mau: mauMayBay, cot: 2, hang: 3, w: 512, h: 512, x: 256, y: 256 + 84, ra: 'may_bay.png' });

// Dựng atlas phi thuyền bằng KHỐI VUÔNG kiểu Minecraft (tự vẽ bằng code, không dùng ảnh ngoài; quả cầu trắng mắt đỏ, 4 chân).
// Chạy: node tools/tao-atlas-phi-thuyen.cjs → web/public/assets/game/phi_thuyen.webp (SP_PT trong game.ts: 6 cột × 2 hàng, khung logic 300 × 264, ảnh gấp đôi)
// Khung: 0 đậu · 1 cửa hé sáng · 2 cửa mở · 3 cửa mở + thang · 4 cất cánh bụi · 5 phụt lửa · 6 nhấc lên · 7 bay ngang (quay phải)
//        8 hạ xuống · 9 chạm đất bụi · 10 đất đá văng · 11 khói tan
const { xuatAtlas } = require('./tao-atlas-may-bay.cjs');

function mauPhiThuyen(GACH) {
  Object.assign(GACH, {
    ptTrang: { b: ['khoiLon', '#e9edf1', '#f8fafc', '#b9c1ca'], t: ['min', '#f7f9fb', '#eaeef2'] },
    ptXam: { b: ['min', '#aab3bd', '#9da6b0'], t: ['min', '#c2cad2', '#b5bdc6'] },
    ptThep: { b: ['min', '#59626d', '#4e5661'], t: ['min', '#737d89', '#67707b'] },
    ptDo: { b: ['min', '#e0182c', '#cf1024'], t: ['min', '#ff4a56', '#f03a48'] },
    ptDoSang: { b: ['min', '#ff5a66', '#ff7a82'], t: ['min', '#ff8a92', '#ff7a82'] },
    ptDem: { b: ['min', '#262b33', '#1e2229'], t: ['min', '#343a44', '#2c313a'] },
    ptDen: { b: ['nhieu', '#ffd98a', '#ffe9b4', '#ffc65a'], sang: 1 },
    ptGhe: { b: ['min', '#a8442e', '#963a26'], t: ['min', '#c2563e', '#b04a34'] },
    ptLua: { b: ['nhieu', '#4db4ff', '#8ddcff', '#2f8cf0'], sang: 1 },
    ptLuaSang: { b: ['min', '#e9fbff', '#c8f2ff'], sang: 1 },
    ptDat: { b: ['nhieu', '#7a5a3c', '#694c31', '#8d6b4a'] },
    ptKhoi: { b: ['nhieu', '#a9aaad', '#999a9e', '#bcbdc0'] },
  });
  const CZ = 8, R = 5.3; // tâm quả cầu cao CZ khối, bán kính R
  const cuc = (K, x, y, z, t, s) => { x = Math.round(x); y = Math.round(y); z = Math.round(z); if (!K.lay(x, y, z)) K.P(x, y, z, t, [0.5 - s, 0.5 - s, 0.5 - s, 0.5 + s, 0.5 + s, 0.5 + s]); };
  /** Thân cầu + mắt đỏ (cửa) ở mặt trước (+y); nang = nhấc lên; cua: 0 đóng · 1 hé · 2 mở · 3 mở + thang */
  const than = (K, nang = 0, cua = 0) => {
    const z0 = CZ + nang;
    K.S(0, 0, z0, R, R, R, (x, y, z) => (z - z0 <= -4 ? 'ptThep' : z - z0 === -3 ? 'ptXam' : 'ptTrang'));
    // Chân choãi bốn góc, ống phụt giữa bụng
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      for (const [x, y, z] of [[3, 3, 4], [3, 3, 5], [4, 3, 5], [4, 4, 5], [4, 4, 6], [4, 4, 7], [4, 4, 8]]) K.P(x * a, y * b, z0 - z, z === 8 ? 'ptDem' : 'ptThep');
    }
    K.B(-1, -1, z0 - 6, 3, 3, 1, 'ptThep');
    // Lặp các khối trên đĩa tròn mặt trước; matY = lớp ngoài cùng của thân ở (x, z)
    const dia = (r2, f) => { for (let z = -4; z <= 4; z++) for (let x = -4; x <= 4; x++) if (x * x + z * z <= r2) f(x, z); };
    const matY = (x, z) => { let y = 5; while (y > 0 && x * x + y * y + z * z > R * R * 1.02) y--; return y; };
    const mat = (x0, y0, dz) => { // nắp cửa: vành sẫm, mắt đỏ lồi có đốm sáng
      dia(10, (x, z) => K.P(x + x0, y0, z0 + dz + z, x * x + z * z <= 5 ? 'ptDo' : 'ptXam'));
      dia(2, (x, z) => K.P(x + x0, y0 + 1, z0 + dz + z, x === -1 && z === 1 ? 'ptDoSang' : 'ptDo'));
    };
    if (cua === 0) {
      dia(13, (x, z) => { const y = matY(x, z); for (let q = y; q <= 4; q++) K.P(x, q, z0 + z, 'ptXam'); K.P(x, Math.max(y, 4), z0 + z, 'ptThep'); });
      mat(0, 5, 0);
      return;
    }
    // Khoét khoang lái, trong có đèn, ghế, bảng điều khiển
    dia(13, (x, z) => { for (let y = 1; y <= 6; y++) K.P(x, y, z0 + z, null); K.P(x, 0, z0 + z, cua === 1 ? 'ptDen' : 'ptDem'); });
    dia(18, (x, z) => { if (x * x + z * z > 10) { const y = matY(x, z); K.P(x, Math.max(y, 3), z0 + z, 'ptThep'); } });
    if (cua === 1) { mat(1, 6, 0); for (const [x, y, z, s] of [[4, 5, 5, 0.3], [5, 5, 7, 0.25], [4, 5, 8, 0.35]]) cuc(K, x, y, z0 + z, 'trang', s); return; }
    dia(10, (x, z) => { if (z === 2) K.P(x, 1, z0 + z, 'ptDen'); });
    K.B(-1, 1, z0 - 2, 2, 2, 1, 'ptGhe'); K.B(-1, 1, z0 - 1, 2, 1, 2, 'ptGhe'); K.P(2, 1, z0 - 1, 'mayTinh'); K.P(2, 1, z0 - 2, 'ptThep');
    // Nắp cửa mở sang phải (xoay cạnh về phía trước)
    for (let z = -3; z <= 3; z++) for (let y = -3; y <= 3; y++) if (y * y + z * z <= 10) { K.P(5, y + 8, z0 + z, y * y + z * z <= 5 ? 'ptDem' : 'ptXam'); if (y * y + z * z <= 5) K.P(6, y + 8, z0 + z, 'ptDo'); }
    // Thang bậc xuống đất
    if (cua === 3) for (let i = 0; i < 5; i++) K.B(-1, 5 + i, z0 - 4 - i, 2, 1, 1, 'ptXam');
  };
  /** Cột lửa xanh phụt xuống từ bụng và bốn chân, tới sát z = day */
  const lua = (K, nang, dai) => {
    for (let i = 0; i < dai; i++) {
      const s = 1.5 - (i / dai) * 1.1, z = CZ + nang - 7 - i;
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) if (Math.max(Math.abs(x), Math.abs(y)) <= s) K.P(x, y, z, i < dai * 0.45 && x * x + y * y < 2 ? 'ptLuaSang' : 'ptLua', s < 1 ? [0.5 - s * 0.5, 0.5 - s * 0.5, 0, 0.5 + s * 0.5, 0.5 + s * 0.5, 1] : undefined);
    }
    for (const a of [-4, 4]) for (const b of [-4, 4]) for (let i = 0; i < dai * 0.45; i++) { const s = 0.4 - (i / dai) * 0.5; K.P(a, b, CZ + nang - 9 - i, i ? 'ptLua' : 'ptLuaSang', [0.5 - s, 0.5 - s, 0, 0.5 + s, 0.5 + s, 1]); }
  };
  const vong = (K, r, n, R0, R1, z1, t, s0, s1) => { for (let i = 0; i < n; i++) { const g = ((i + r() * 0.6) / n) * Math.PI * 2, q = R0 + r() * (R1 - R0); cuc(K, Math.cos(g) * q, Math.sin(g) * q, r() * z1, t, s0 + r() * (s1 - s0)); } };
  const HINH = [
    (K) => than(K), (K) => than(K, 0, 1), (K) => than(K, 0, 2), (K) => than(K, 0, 3),
    (K, r) => { than(K); lua(K, 0, 2); vong(K, r, 26, 6.5, 8.5, 0.4, 'ptLuaSang', 0.15, 0.35); vong(K, r, 16, 6.5, 9, 1, 'ptKhoi', 0.25, 0.45); },
    (K, r) => { than(K, 3); lua(K, 3, 5); vong(K, r, 34, 3, 9, 0.4, 'ptLua', 0.2, 0.4); vong(K, r, 16, 7, 9.5, 1.4, 'ptKhoi', 0.3, 0.5); },
    (K) => { than(K, 3); lua(K, 3, 7); },
    (K, r) => { // bay ngang: mắt đỏ quay về mũi (+x), lửa phụt phía sau
      K.S(0, 0, CZ, R, R, R, (x) => (x <= -4 ? 'ptThep' : x === -3 ? 'ptXam' : 'ptTrang'));
      for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) { const d = y * y + z * z; if (d <= 13) { K.P(4, y, CZ + z, 'ptThep'); if (d <= 10) K.P(5, y, CZ + z, d <= 5 ? 'ptDo' : 'ptXam'); if (d <= 2) K.P(6, y, CZ + z, y === 1 && z === 1 ? 'ptDoSang' : 'ptDo'); } }
      for (const a of [-1, 1]) for (const b of [-1, 1]) { for (const [x, y, z] of [[-4, 3, 3], [-5, 3, 3], [-5, 4, 3], [-5, 4, 4], [-6, 4, 4]]) K.P(x, y * a, CZ + z * b, 'ptThep'); for (let i = 0; i < 4; i++) { const s = 0.42 - i * 0.08; K.P(-7 - i, 4 * a, CZ + 4 * b, i ? 'ptLua' : 'ptLuaSang', [0, 0.5 - s, 0.5 - s, 1, 0.5 + s, 0.5 + s]); } }
      for (let i = 0; i < 8; i++) { const q = 2.3 - i * 0.28; for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) if (y * y + z * z <= q * q) K.P(-6 - i, y, CZ + z, i < 4 && y * y + z * z < 2 ? 'ptLuaSang' : 'ptLua'); }
      for (let i = 0; i < 8; i++) { const g = (i / 8) * Math.PI * 2, x = -6 + Math.round(r() * 5); for (let j = 0; j < 2; j++) K.P(x + j, Math.round(Math.cos(g) * 6.5), CZ + Math.round(Math.sin(g) * 6.5), 'ptLuaSang', [0, 0.4, 0.4, 1, 0.6, 0.6]); }
    },
    (K) => { than(K, 3); lua(K, 3, 3); },
    (K, r) => { than(K); lua(K, 0, 2); vong(K, r, 60, 6, 9.5, 3, 'ptDat', 0.3, 0.5); },
    (K, r) => { than(K); vong(K, r, 40, 6, 8.5, 1.5, 'ptDat', 0.35, 0.5); vong(K, r, 26, 7.5, 10, 9, 'ptDat', 0.15, 0.35); },
    (K, r) => { than(K); vong(K, r, 24, 6, 8, 0.4, 'ptDat', 0.25, 0.45); for (let i = 0; i < 30; i++) { const z = r() * 9; cuc(K, -6 - r() * 2 - z * 0.15, -3 + r() * 5, 1 + z, 'ptKhoi', 0.25 + r() * 0.25); } },
  ];
  // Tâm khối (0, 0) là tâm thân
  return { GACH, DAT: {}, HINH: Object.fromEntries(HINH.map((f, i) => ['khung' + i, { f, pp: 22, bien: 1, nen: [0.5, 0.5, 0.5, 0.5] }])) };
}

// Neo logic (150, 230) = điểm ảnh (300, 460); mặt đất dưới tâm thân cao hơn neo một chút vì chân trước nằm thấp hơn
xuatAtlas({ mau: mauPhiThuyen, cot: 6, hang: 2, w: 600, h: 528, x: 300, y: 400, bong: [0.32, 0.32, 0.32, 0.32, 0.32, 0.2, 0, 0, 0, 0.32, 0.32, 0.32], ra: 'phi_thuyen.webp' });

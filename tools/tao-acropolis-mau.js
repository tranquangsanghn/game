// Mô hình khối các công trình trên thần điện (đỉnh đồi Acropolis, Athens) cho tools/tao-acropolis.cjs; dùng chung bảng GACH và các hàm của tao-canh-khoi-mau.js.
// `nen` = chỗ chiếm trên mặt đất theo khối [x0, y0, x1, y1] (vật cản), `u` = cạnh một khối tính bằng đơn vị thế giới, `loai` = kiểu nổ khi trúng chưởng.
const cotTron = [0.1, 0.1, 0, 0.9, 0.9, 1];
/** Cột cẩm thạch to (khối nhỏ 30): đế, thân có rãnh, đầu cột */
const thanCot = (K, x, y, cao, dau) => {
  K.B(x - 2, y - 2, 0, 5, 5, 1, 'matOng');
  K.C(x, y, 1, 1.5, cao, 'cotMat');
  if (!dau) return;
  K.C(x, y, cao + 1, 2, 1, 'matOngTron'); K.B(x - 2, y - 2, cao + 2, 5, 5, 1, 'matOng');
};
const HINH_THAN = {
  /** Đền Parthenon: 8 × 14 cột, diềm xanh, đầu hồi vàng xanh, mái ngói sập một góc phía sau; cờ tím của Frieza hai bên cửa */
  parthenon: { loai: 'dien', u: 64, pp: 32, nen: [0, 0, 19, 31], f(K, r) {
    for (let i = 0; i < 3; i++) K.B(i, i, 0, 19 - 2 * i, 31 - 2 * i, i + 1, 'matOng');
    const X = 2, Y = 2, Z = 3, W = 15, D = 27, H = 7;
    K.B(X + 3, Y + 3, Z, 9, 21, H, 'matOng');
    K.B(X + 6, Y + 23, Z, 3, 1, 6, 'hocToi'); K.P(X + 5, Y + 23, Z + 6, 'matOngTron');
    for (const x of [X + 4, X + 10]) K.B(x, Y + 24, Z + 2, 1, 1, 5, null);
    for (let z = Z; z < Z + H; z++) {
      for (let x = 0; x < W; x += 2) for (const y of [0, D - 1]) K.P(X + x, Y + y, z, 'cotMat', cotTron);
      for (let y = 0; y < D; y += 2) for (const x of [0, W - 1]) K.P(X + x, Y + y, z, 'cotMat', cotTron);
    }
    for (let x = 0; x < W; x += 2) K.P(X + x, Y + D - 1, Z + H - 1, 'matOngTron');
    for (let y = 0; y < D; y += 2) K.P(X + W - 1, Y + y, Z + H - 1, 'matOngTron');
    for (const x of [5, 9]) for (let z = 1; z < 6; z++) K.P(X + x, Y + D, Z + z, z === 3 ? 'vang' : 'tim', [0.15, 0, 0, 0.85, 0.12, 1]);
    K.B(X, Y, Z + H, W, D, 1, 'matOngTron');
    K.B(X, Y, Z + H + 1, W, D, 1, (x, y) => ((x + y) % 2 ? 'xanhCo' : 'matOngTron'));
    K.B(X - 1, Y - 1, Z + H + 2, W + 2, D + 2, 1, 'matOng');
    dauHoi(K, X - 1, Y - 1, Z + H + 3, W + 2, D + 2, 'ngoiDo', 1);
    // Góc mái sập phía sau bên phải: mép nham nhở, thấy trần đá
    K.m.forEach((v, k) => { if (v.z >= Z + H + 3 && v.x > 8 && v.y < 13 + ((v.x * 5 + v.z * 3) % 4) - 2) K.m.delete(k); });
    for (const [x, y] of [[10, 5], [13, 8], [11, 10], [15, 4]]) K.P(x, y, Z + H + 3, 'matOng');
    for (const x of [X - 1, X + W]) K.P(x, Y + D, Z + H + 4, 'dongVang', [0.25, 0.25, 0, 0.75, 0.75, 1]);
  } },
  /** Đền Erechtheion: hiên 6 cột phía trước, hiên 4 tượng thiếu nữ (Caryatid) đội mái bên hông */
  erechtheion: { loai: 'choi', u: 64, pp: 32, nen: [0, 0, 14, 13], f(K) {
    K.B(0, 0, 0, 9, 13, 1, 'matOng'); K.B(1, 1, 1, 7, 9, 6, 'matOng'); K.B(3, 9, 1, 3, 1, 4, 'hocToi');
    for (let z = 1; z < 7; z++) for (let x = 1; x < 8; x += 2) K.P(x, 11, z, 'cotMat', [0.15, 0.15, 0, 0.85, 0.85, 1]);
    K.B(1, 1, 7, 7, 11, 1, (x, y) => ((x + y) % 2 ? 'xanhCo' : 'matOngTron')); K.B(0, 0, 8, 9, 13, 1, 'matOng');
    dauHoi(K, 0, 0, 9, 9, 13, 'ngoiDo', 1);
    K.B(8, 5, 0, 6, 8, 2, 'matOng');
    for (const [x, y] of [[9, 12], [11, 12], [13, 12], [13, 10], [13, 8], [13, 6]]) { K.P(x, y, 2, 'trang', [0.15, 0.15, 0, 0.85, 0.85, 1]); K.P(x, y, 3, 'trang', [0.2, 0.2, 0, 0.8, 0.8, 0.6]); K.P(x, y, 4, 'da2', [0.27, 0.27, -0.4, 0.73, 0.73, 0.25]); K.P(x, y, 5, 'matOngTron', [0.15, 0.15, -0.75, 0.85, 0.85, 0]); }
    K.B(8, 5, 5, 6, 8, 1, 'matOngTron');
  } },
  /** Đền Athena Nike nhỏ: 4 cột trước, 4 cột sau */
  denNike: { loai: 'choi', u: 64, pp: 32, nen: [0, 0, 9, 11], f(K) {
    K.B(0, 0, 0, 9, 11, 1, 'matOng'); K.B(1, 1, 1, 7, 9, 1, 'matOngTron'); K.B(1, 3, 2, 7, 5, 5, 'matOng'); K.B(3, 7, 2, 3, 1, 4, 'hocToi');
    for (let z = 2; z < 7; z++) for (let x = 1; x < 8; x += 2) for (const y of [1, 9]) K.P(x, y, z, 'cotMat', [0.15, 0.15, 0, 0.85, 0.85, 1]);
    K.B(1, 1, 7, 7, 9, 1, (x, y) => ((x + y) % 2 ? 'xanhCo' : 'matOngTron')); K.B(0, 0, 8, 9, 11, 1, 'matOng');
    dauHoi(K, 0, 0, 9, 9, 11, 'ngoiDo', 1);
  } },
  /** Tượng đồng nữ thần Athena cầm giáo và khiên trên bệ đá */
  athena: { loai: 'choi', u: 34, pp: 17, nen: [-4, -4, 5, 5], f(K) {
    K.B(-4, -4, 0, 9, 9, 2, 'matOng'); K.B(-3, -3, 2, 7, 7, 4, 'matOngTron'); K.B(-3, -3, 5, 7, 7, 1, 'xanhCo'); K.B(-4, -4, 6, 9, 9, 1, 'matOng');
    K.C(0, 0, 7, (z) => (z < 2 ? 2.5 : z < 6 ? 2.05 : 1.7), 9, (x, y, z) => ((x + y + 8) % 3 === 0 ? 'dongToi' : 'dongVang'));
    K.B(-2, -1, 16, 5, 3, 4, 'dongVang'); K.B(-2, 1, 17, 5, 1, 2, 'dongToi'); K.B(0, 1, 18, 1, 1, 1, 'vang');
    K.B(-1, -1, 20, 3, 3, 3, 'da2'); for (const x of [-1, 1]) K.P(x, 2, 21, 'den', [0.25, 0, 0.2, 0.75, 0.06, 0.8]);
    K.B(-1, -1, 22, 3, 3, 2, 'dongVang'); K.B(-1, -2, 20, 3, 1, 4, 'dongVang'); K.B(0, -3, 21, 1, 6, 1, null); K.B(0, -2, 24, 1, 4, 2, 'do'); K.B(0, -3, 21, 1, 1, 4, 'do');
    // tay phải cầm giáo, tay trái tựa khiên tròn
    K.B(3, 0, 17, 2, 1, 1, 'da2'); K.B(5, 0, 17, 1, 1, 1, 'da2'); for (let z = 7; z < 28; z++) if (z !== 17) K.P(5, 0, z, 'vanTram', [0.25, 0.25, 0, 0.75, 0.75, 1]); K.P(5, 0, 28, 'vang'); K.P(5, 0, 29, 'vang', [0.25, 0.25, 0, 0.75, 0.75, 1]);
    for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) { const d = Math.hypot(x, z); if (d < 3.4) K.P(x - 4, 3, 10 + z, d > 2.4 ? 'vang' : d < 1.1 ? 'vang' : 'do'); }
    K.B(-3, 1, 14, 1, 2, 1, 'da2');
  } },
  /** Đôi cột còn đỡ một đoạn xà */
  cotDoi: { loai: 'choi', u: 32, pp: 16, nen: [-2, -2, 13, 3], f(K) { thanCot(K, 0, 0, 14, 1); thanCot(K, 10, 0, 14, 1); K.B(-2, -1, 17, 15, 3, 2, 'matOngTron'); K.B(-2, -2, 19, 13, 5, 1, (x) => (x % 2 ? 'xanhCo' : 'matOng')); K.B(-2, -2, 20, 9, 5, 1, 'matOng'); K.B(-1, -1, 21, 4, 3, 1, 'matOng'); } },
  cotDai: { loai: 'cay', u: 32, pp: 16, nen: [-2, -2, 3, 3], f(K) { thanCot(K, 0, 0, 14, 1); } },
  /** Cột gãy, khúc đổ nằm bên cạnh */
  cotGay: { loai: 'cay', u: 32, pp: 16, nen: [-2, -2, 9, 3], f(K) { thanCot(K, 0, 0, 6, 0); K.P(-1, 0, 6, null); K.P(-1, 1, 6, null); K.P(0, 1, 6, null); K.P(1, -1, 7, 'cotMat'); K.P(0, -1, 7, 'cotMat'); for (let x = 4; x < 9; x++) for (let y = -1; y < 2; y++) for (let z = 0; z < 3; z++) if (!(y && z !== 1) || (y === 0)) K.P(x, y, z, 'cotMat'); K.P(4, 3, 0, 'matOng'); K.P(6, 3, 0, 'matOng', [0, 0, 0, 1, 1, 0.6]); } },
  daDo: { loai: 'cay', u: 40, pp: 20, nen: [0, 0, 7, 5], f(K) { K.B(0, 1, 0, 3, 2, 2, 'matOng'); K.B(3, 0, 0, 2, 3, 1, 'matOngTron'); K.B(4, 2, 0, 3, 2, 1, 'matOng'); K.B(1, 3, 0, 2, 2, 1, 'cotMat'); K.P(1, 1, 2, 'matOngTron'); K.P(5, 2, 1, 'xanhCo'); K.P(6, 0, 0, 'coVang'); K.P(0, 4, 0, 'coCao'); } },
  /** Lư lửa đồng trên bệ */
  luLua: { loai: 'cay', u: 40, pp: 20, nen: [0, 0, 3, 3], f(K) { K.B(0, 0, 0, 3, 3, 1, 'matOng'); K.P(1, 1, 1, 'cotMat'); K.P(1, 1, 2, 'cotMat'); K.B(0, 0, 3, 3, 3, 1, 'dongToi'); K.B(0, 0, 4, 3, 3, 1, 'lua'); K.B(0, 1, 5, 2, 2, 1, 'lua'); K.P(1, 1, 6, 'lua2'); K.P(0, 0, 4, 'dongVang', [0, 0, 0, 1, 1, 0.5]); K.P(2, 2, 4, 'dongVang', [0, 0, 0, 1, 1, 0.5]); K.P(1, 2, 5, 'lua2'); } },
  oLiu: { loai: 'cay', u: 64, pp: 32, nen: [0, 0, 1, 1], f(K, r) { K.B(0, 0, 0, 1, 1, 2, 'goKeo'); K.P(1, 0, 1, 'goKeo', [0, 0.2, 0.3, 0.7, 0.8, 1]); K.P(1, 0, 2, 'goKeo'); K.P(-1, 0, 2, 'goKeo'); tan(K, 0, 0, 4, 2.5, 1.5, 'laOliu', 'laOliu', r); tan(K, 2, 1, 3, 1.4, 1, 'laOliu', 'laOliu', r); } },
  tracBa: { loai: 'cay', u: 50, pp: 25, nen: [0, 0, 1, 1], f(K) { K.B(0, 0, 0, 1, 1, 2, 'goThong'); for (const [z, q] of [[1, 1], [2, 1.5], [3, 1.6], [4, 1.5], [5, 1.5], [6, 1.2], [7, 1], [8, 1], [9, 0.5]]) K.C(0, 0, z, q, 1, 'laTrac'); } },
  /** Cổng Propylaia ở mép nam: màn sáng tím đưa về châu Âu (không phải vật phá được) */
  cong: { loai: 'cong', u: 52, pp: 26, neo: 'truoc', nen: [0, 0, 13, 4], f(K) {
    K.B(0, 0, 0, 13, 4, 1, 'matOng'); K.B(4, 2, 1, 5, 1, 7, 'mangTim'); K.B(4, 1, 1, 5, 1, 7, 'hocToi');
    for (const x of [0, 9]) K.B(x, 0, 1, 4, 3, 7, 'matOng');
    for (let z = 1; z < 8; z++) for (const x of [0, 3, 9, 12]) K.P(x, 3, z, 'cotMat', [0.05, 0.05, 0, 0.95, 0.95, 1]);
    K.B(0, 0, 8, 13, 4, 1, (x, y) => ((x + y) % 2 ? 'xanhCo' : 'matOngTron'));
    dauHoi(K, 0, 0, 9, 13, 4, 'ngoiDo', 1);
  } },
};

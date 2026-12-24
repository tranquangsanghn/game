// Bảng gạch (GACH), mô hình khối (HINH) và loại đất (DAT) cho tools/tao-canh-khoi.cjs. Toạ độ khối: x sang phải, y về phía người xem, z lên cao.
// GACH: b = mặt bên, t = mặt trên (thiếu thì như mặt bên) — [mẫu, màu chính, màu phụ, màu rãnh]; trong = nhìn xuyên qua; sang = tự phát sáng; cay = hình điểm ảnh hai tấm chéo
const GACH = {
  // Gỗ, lá
  goSoi: { b: ['vo', '#6f5432', '#7d6039', '#54401f'], t: ['khoanh', '#b08d55', '#9a7844', '#5e4727'] },
  goThong: { b: ['vo', '#4b3420', '#583e27', '#36240f'], t: ['khoanh', '#8a673e', '#775631', '#3d2a14'] },
  goRung: { b: ['vo', '#6a5426', '#7a6230', '#4e3d17'], t: ['khoanh', '#a9834b', '#92703c', '#54421a'] },
  goKeo: { b: ['vo', '#6d655a', '#7b7267', '#565046'], t: ['khoanh', '#b5653a', '#a0552e', '#605a50'] },
  goBach: { b: ['vachNgang', '#e6e4dc', '#dcdad0', '#4a4a48'], t: ['khoanh', '#d2c08c', '#bfae7a', '#dddbd2'] },
  goDao: { b: ['vo', '#4a2c36', '#573541', '#361e26'], t: ['khoanh', '#d9a5a0', '#c89490', '#40262f'] },
  laSoi: { b: ['la', '#4f9a33', '#62b240', '#3a7a26'], trong: 1 },
  laSoi2: { b: ['la', '#5fae3a', '#76c64a', '#46892b'], trong: 1 },
  laThong: { b: ['la', '#2f6140', '#3b7650', '#234c31'], trong: 1 },
  laRung: { b: ['la', '#2c8a2e', '#3aa53a', '#1d6a22'], trong: 1 },
  laKeo: { b: ['la', '#8fa63a', '#a5bb48', '#728829'], trong: 1 },
  laPhong: { b: ['la', '#e0702a', '#f2933a', '#bd4c1c'], trong: 1 },
  laPhong2: { b: ['la', '#d6482a', '#ea6a34', '#a93219'], trong: 1 },
  laDao: { b: ['la', '#f2a3c8', '#fbc4dc', '#dd7fae'], trong: 1 },
  laBach: { b: ['la', '#8aa27a', '#a0b78f', '#6c855e'], trong: 1 },
  laCo: { b: ['la', '#4da83c', '#6ac24c', '#36862b'], trong: 1 },
  laTuyet: { b: ['phu', '#f7fbff', '#3b6f4c', '#2a5539'], t: ['min', '#f7fbff', '#e3eef8'], trong: 1 },
  tre: { b: ['vachNgang', '#7fb52f', '#92c93c', '#5f8f1f'], t: ['min', '#a4d552', '#7fb52f'] },
  laTre: { b: ['la', '#86bf3a', '#a2d64f', '#659a28'], trong: 1 },
  vanSoi: { b: ['van', '#b8945f', '#c5a26c', '#8c6d40'] },
  vanThong: { b: ['van', '#7e5c36', '#8b6740', '#5b4022'] },
  vanTram: { b: ['van', '#4f3420', '#5b3d27', '#362213'] },
  vanDo: { b: ['van', '#b23a2c', '#c04838', '#862519'] },
  vanTrang: { b: ['van', '#ece6d8', '#f5f0e4', '#c5bda9'] },
  // Đá, gạch
  da: { b: ['nhieu', '#8f9194', '#7f8184', '#9da0a3'] },
  daCuoi: { b: ['da', '#8a8c8e', '#a2a4a6', '#5f6163'] },
  daReu: { b: ['da', '#7f8a6c', '#94a27b', '#56604a'] },
  gachDa: { b: ['khoiLon', '#94979a', '#a5a8ab', '#6d7073'] },
  gachReu: { b: ['khoiLon', '#8a9478', '#9dab82', '#626b52'] },
  gachMaya: { b: ['khoiLon', '#b9b193', '#cac3a6', '#8b8468'] },
  gachThanh: { b: ['gach', '#b29d7c', '#c1ae8f', '#8b7859'] },
  gachDo: { b: ['gach', '#a4513b', '#b4604a', '#7c3626'] },
  daToi: { b: ['nhieu', '#4c4e57', '#40424a', '#5b5d67'] },
  soi: { b: ['da', '#8b8580', '#a19a94', '#6a645f'] },
  caThach: { b: ['min', '#f3f0ea', '#e4dfd6'] },
  caThachVien: { b: ['khoiLon', '#efebe3', '#fbf9f5', '#cdc7bb'] },
  catDa: { b: ['lop', '#e2cd92', '#d3bc7e', '#c5ab69'], t: ['min', '#ead9a3', '#dcc88c'] },
  catDaKhac: { b: ['khoiLon', '#dcc688', '#e8d59c', '#b89c5a'], t: ['min', '#ead9a3', '#dcc88c'] },
  catDaDo: { b: ['lop', '#c8652c', '#b85722', '#a34a1a'], t: ['min', '#d2712f', '#c26427'] },
  datNungDo: { b: ['min', '#a8472c', '#9a3e25'] },
  datNungCam: { b: ['min', '#c4682f', '#b45c27'] },
  datNungVang: { b: ['min', '#d39a45', '#c48c3a'] },
  datNungTrang: { b: ['min', '#dcbfa6', '#cfb098'] },
  datNungNau: { b: ['min', '#7a4a32', '#6d402a'] },
  dat: { b: ['nhieu', '#8a6242', '#775236', '#99704e'] },
  bun: { b: ['min', '#b98a5c', '#a97b4f'] },
  coDat: { b: ['phu', '#6cb343', '#8a6242', '#775236'], t: ['nhieu', '#6cb343', '#5fa43a', '#7cc251'] },
  // Tuyết, băng, nước
  tuyet: { b: ['min', '#f4f9ff', '#dfeaf6'] },
  tuyetDa: { b: ['phu', '#f4f9ff', '#8b8f96', '#7c8087'], t: ['min', '#f4f9ff', '#dfeaf6'] },
  bang: { b: ['nhieu', '#9cc9f5', '#86b8ec', '#c3e1ff'] },
  bangDam: { b: ['nhieu', '#6fa3ea', '#5e92dc', '#8dbaf5'] },
  nuoc: { b: ['nhieu', '#3f86d8', '#3679c9', '#5c9ce6'], mo: 0.8 },
  // Màu trơn (len)
  trang: { b: ['min', '#f1f1ee', '#e2e2de'] }, den: { b: ['min', '#25262c', '#1c1d22'] }, xam: { b: ['min', '#6b7076', '#5f646a'] }, do: { b: ['min', '#c23230', '#ae2826'] },
  cam: { b: ['min', '#ee8226', '#dc7219'] }, vang: { b: ['min', '#f5c933', '#e6b821'] }, xanhLa: { b: ['min', '#4f9b33', '#448a2a'] }, xanh: { b: ['min', '#3b62c4', '#3155b2'] },
  xanhNhat: { b: ['min', '#63b8e6', '#52a9d9'] }, tim: { b: ['min', '#8a3fb4', '#7b34a3'] }, hong: { b: ['min', '#ee9ab8', '#e189a9'] }, nau: { b: ['min', '#6e4a2e', '#603f26'] },
  hocToi: { b: ['min', '#191420', '#130f19'], sang: 1 },
  vangKhoi: { b: ['khoiLon', '#fbd84b', '#fff08a', '#dca824'] },
  dongXanh: { b: ['min', '#5fb49a', '#53a58c'], t: ['min', '#73c6ab', '#62b69b'] },
  sat: { b: ['gian', '#7d5a3e', '#6b4b33', '-'], t: ['min', '#8d6849', '#7d5a3e'], trong: 1 },
  satDac: { b: ['van', '#7d5a3e', '#8c6849', '#5c402a'] },
  // Acropolis: đá cẩm thạch ngả mật ong, tán ô liu, trắc bá, màn sáng tím ở cổng thần điện
  matOng: { b: ['khoiLon', '#e3c994', '#f0dcae', '#b4945f'], t: ['min', '#ecd6a6', '#dfc593'] },
  matOngTron: { b: ['min', '#e8d09d', '#dcc08a'] },
  cotMat: { b: ['vachDoc', '#f0dcb0', '#d9be8a', '#bfa06a'], t: ['khoanh', '#ecd6a6', '#dfc593', '#c9ab74'] },
  daVoi: { b: ['da', '#a08a6b', '#b39c7b', '#7a6750'], t: ['nhieu', '#a8916f', '#97815f', '#b7a07d'] },
  xanhCo: { b: ['min', '#33599b', '#2b4d8a'] },
  dongVang: { b: ['nhieu', '#c08a34', '#d9a548', '#9a6b22'] },
  dongToi: { b: ['nhieu', '#8a5f28', '#a37434', '#6f4a1c'] },
  da2: { b: ['min', '#eac6a0', '#deb78f'] },
  laOliu: { b: ['la', '#7d9160', '#95a878', '#5f7346'], trong: 1 },
  laTrac: { b: ['la', '#2c5234', '#386441', '#1f3d26'], trong: 1 },
  mangTim: { b: ['nhieu', '#8a4fe0', '#b184f7', '#6a35bd'], sang: 1 },
  thepXam: { b: ['vachNgang', '#b9c1c7', '#aab3ba'], t: ['min', '#c8cfd4', '#b9c1c7'] },
  ton: { b: ['vachNgang', '#a9b4b8', '#98a5aa'], t: ['ngoi', '#b0563c', '#c0654a', '#8d402a'] },
  ngoiDo: { b: ['ngoi', '#c0492e', '#d35c3d', '#93301b'] },
  ngoiXanh: { b: ['ngoi', '#2f7f6a', '#3d9880', '#1f5c4c'] },
  ngoiXam: { b: ['ngoi', '#5a6470', '#6b7683', '#414a54'] },
  ngoiVang: { b: ['ngoi', '#e0a92f', '#f1bf49', '#b07f1b'] },
  rom: { b: ['tranh', '#d9b23c', '#e8c557', '#b38d25'], t: ['khoanh', '#d9b23c', '#c7a02f', '#a8831f'] },
  tranh: { b: ['tranh', '#b99a55', '#c9ab66', '#917538'] },
  // Có cửa sổ, chữ, ánh sáng
  cuaTrang: { b: ['cuaSo', '#ece6d8', '#c5bda9', '#5b8fb8'], t: ['min', '#ece6d8', '#ded6c4'] },
  cuaGo: { b: ['cuaSo', '#7e5c36', '#5b4022', '#7ab6d6'], t: ['van', '#7e5c36', '#8b6740', '#5b4022'] },
  cuaBun: { b: ['cuaSo', '#b98a5c', '#8f683f', '#3a2a22'], t: ['min', '#b98a5c', '#a97b4f'] },
  cuaDo: { b: ['cuaSo', '#b23a2c', '#ece6d8', '#5b8fb8'], t: ['van', '#b23a2c', '#c04838', '#862519'] },
  toaXam: { b: ['toaNha', '#8c97a3', '#8c97a3', '#3c5a78'], t: ['min', '#9aa4af', '#8c97a3'] },
  toaXanh: { b: ['toaNha', '#5b87a8', '#5b87a8', '#a9dbf2'], t: ['min', '#6b97b8', '#5b87a8'] },
  toaNau: { b: ['toaNha', '#b08a66', '#b08a66', '#4c4236'], t: ['min', '#bd9874', '#b08a66'] },
  toaKem: { b: ['toaNha', '#d9cfb8', '#d9cfb8', '#5a7690'], t: ['min', '#e2d9c4', '#d9cfb8'] },
  kinhToi: { b: ['kinh', '#355a78', '#2a465e'] },
  mayTinh: { b: ['kinh', '#7fc4e8', '#e9f6fb'] },
  den2: { b: ['min', '#ffd76a', '#ffe9a6'], sang: 1 },
  lua: { b: ['nhieu', '#ff9d2e', '#ffd34d', '#ff6a1f'], sang: 1 },
  // Bánh sinh nhật
  cotSocola: { b: ['nhieu', '#6b3d22', '#7a4929', '#59311a'] },
  cotVani: { b: ['nhieu', '#e9bd72', '#f3cd88', '#d6a659'] },
  nhanDau: { b: ['lop', '#e8476f', '#f6789a', '#fff3e6'] },
  socolaKem: { b: ['kemChay', '#fff6ee', '#6b3d22', '#59311a'], t: ['com', '#fff6ee', '#f4e6da'] },
  hongKem: { b: ['kemChay', '#ff9fc0', '#e9bd72', '#d6a659'], t: ['com', '#ffadc9', '#ff9fc0'] },
  daoKem: { b: ['kemChay', '#7a3f20', '#ff9fc0', '#ef8bae'], t: ['com', '#7a3f20', '#8a4a28'] },
  hongTron: { b: ['min', '#ff9fc0', '#ef8bae'] },
  bongKem: { b: ['min', '#ffffff', '#f1e9e4'] },
  dauTay: { b: ['com', '#e3263c', '#c81d33'], t: ['min', '#3f9b35', '#57b548'] },
  nenHong: { b: ['soc', '#ff5d8f', '#ffffff'], t: ['min', '#ffffff', '#ffe3ec'] },
  nenXanh: { b: ['soc', '#3ba7ee', '#ffffff'], t: ['min', '#ffffff', '#e3f3ff'] },
  nenVang: { b: ['soc', '#ffc928', '#ffffff'], t: ['min', '#ffffff', '#fff4d0'] },
  lua2: { b: ['min', '#fff0a0', '#ffd34d'], sang: 1 },
  biNgo: { b: ['vo', '#e07f1f', '#ec9130', '#b8620f'], t: ['khoanh', '#d9791b', '#c96d14', '#e58a28'] },
  matSang: { b: ['dau', '#ece6d8', '#25262c'], t: ['min', '#ece6d8', '#ded6c4'] },
  // Hai tấm chéo
  hoaDo: { cay: ['....rrr.........', '...rrrrr........', '...rryrr..rr....', '....rrr..rrrr...', '.....g...ryrr...', '.....g....rr....', '..g..g....g.....', '..gg.g...gg.....', '...ggg..gg......', '....gg.gg.......', '.....ggg........', '......g.........'], mau: { r: '#e23b34', y: '#ffd84a', g: '#3f8f2e' } },
  hoaVang: { cay: ['......yyy.......', '.....yywyy......', '..yy..yyy.......', '.yywy..g........', '..yy...g........', '...g...g..g.....', '...gg..g.gg.....', '....gg.ggg......', '.....gggg.......', '......gg........'], mau: { y: '#ffd23f', w: '#e08a1e', g: '#4b9c34' } },
  hoaTim: { cay: ['.....pp...pp....', '....pppp.pppp...', '....ppwp.pwpp...', '.....pp...pp....', '......g...g.....', '......g..gg.....', '...g..gg.g......', '...gg..ggg......', '....gggg........', '......gg........'], mau: { p: '#b469e0', w: '#ffe27a', g: '#3f8f2e' } },
  coCao: { cay: ['..g....g.....g..', '..g..h.g..h..g..', '..gg.h.gg.h.gg..', '...g.hh.g.h.g...', '...gg.h.gghgg...', '....g.hh.ghg....', '....gg.hhghg....', '.....g.hhgg.....', '.....ghhgg......', '......hhgg......'], mau: { g: '#4d9a38', h: '#6cbb4a' } },
  coVang: { cay: ['..g....g.....g..', '..g..h.g..h..g..', '..gg.h.gg.h.gg..', '...g.hh.g.h.g...', '...gg.h.gghgg...', '....g.hh.ghg....', '....gg.hhghg....', '.....g.hhgg.....', '.....ghhgg......', '......hhgg......'], mau: { g: '#b99a3e', h: '#d8bb58' } },
  lua1: { cay: ['..y...y...y..y..', '.yyy.yyy.yyyyyy.', '.yoy.yoy.yoyyoy.', '.yyy.yyy.yyyyyy.', '.yoy.yoy.yoyyoy.', '..y...y...y..y..', '..g...g...g..g..', '..g...g...g..g..', '..g...g...g..g..', '..g...g...g..g..', '..gg..gg..g..g..', '..g...g...g..g..'], mau: { y: '#f0cd55', o: '#d5a52e', g: '#b9992f' } },
  luaXanh: { cay: ['..g...g...g..g..', '..g.g.g.g.g.g...', '.gg.g.gg.gg.gg..', '..ggg..ggg.gg...', '..gg...gg..gg...', '..g...gg...g....', '..gg...g..gg....', '..g...g...g.....'], mau: { g: '#7cc33e' } },
  duongXiC: { cay: ['.......g........', '..g...ggg...g...', '.ggg..ggg..ggg..', '..ggg.ggg.ggg...', 'g..ggg.g.ggg..g.', 'gg..ggggggg..gg.', '.ggg..ggg..ggg..', '..gggg.g.gggg...', '....ggggggg.....', '......ggg.......'], mau: { g: '#2f9c3c' } },
  buiKhoC: { cay: ['..b.....b....b..', '..bb..b.b...bb..', '...b..bbb.b.b...', '...bb..b.bbbb...', '.b..bb.b.b......', '.bbb.bbbbb.bb...', '....bbbb.bbb....', '......bbbb......', '.......bb.......'], mau: { b: '#93683a' } },
};

const giua = (n) => (n - 1) / 2;
/** Mái dốc hai bên (nóc chạy theo x): phủ w × d từ (x, y), bắt đầu ở cao z */
const mai = (K, x, y, z, w, d, t, hoi) => { for (let i = 0; i < Math.ceil(d / 2); i++) { K.B(x, y + i, z + i, w, 1, 1, t); K.B(x, y + d - 1 - i, z + i, w, 1, 1, t); if (hoi && d - 2 - 2 * i > 0) { K.B(x + 1, y + i + 1, z + i, 1, d - 2 - 2 * i, 1, hoi); K.B(x + w - 2, y + i + 1, z + i, 1, d - 2 - 2 * i, 1, hoi); } } };
/** Mái dốc nóc chạy theo y (đầu hồi quay về phía người xem) */
const maiHoi = (K, x, y, z, w, d, t, hoi) => { for (let i = 0; i < Math.ceil(w / 2); i++) { K.B(x + i, y, z + i, 1, d, 1, t); K.B(x + w - 1 - i, y, z + i, 1, d, 1, t); if (hoi && w - 2 - 2 * i > 0) { K.B(x + i + 1, y + d - 2, z + i, w - 2 - 2 * i, 1, 1, hoi); K.B(x + i + 1, y + 1, z + i, w - 2 - 2 * i, 1, 1, hoi); } } };
/** Mái chùa bốn mái: vành rộng ở dưới, góc cong lên, thu dần tới nóc */
const maiChua = (K, cx, cy, z, r, t, cao = 2, vien = 'vangKhoi') => { for (let i = 0; i < cao; i++) K.B(cx - r + i, cy - r + i, z + i, 2 * (r - i) + 1, 2 * (r - i) + 1, 1, t); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { K.P(cx + a * r, cy + b * r, z + 1, t); K.P(cx + a * (r + 1), cy + b * (r + 1), z + 1, vien, [0.2, 0.2, 0, 0.8, 0.8, 0.8]); } };
const tan = (K, cx, cy, z, rx, rz, l1, l2, r) => K.S(cx, cy, z, rx, rx, rz, (x, y, c, d) => (d > 0.72 && r() < 0.28 ? null : r() < 0.35 ? l2 : l1));
const RAO = [0.36, 0.36, 0, 0.64, 0.64, 1];

/** Bánh sinh nhật 3 tầng to bằng căn nhà (đĩa, tầng socola, tầng vani dâu, tầng hồng phủ socola, dâu tây, nến); i = khung ngọn lửa. Ba khung chỉ khác ngọn lửa nên thân đứng yên khi lặp */
const banhKem = (i) => ({ f(K) {
  for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (Math.abs(x) + Math.abs(y) < 10) K.P(x, y, 0, 'caThach', [0, 0, 0, 1, 1, 0.45]);
  const tang = (q, z, h, cot, kem) => K.B(-q, -q, z, 2 * q + 1, 2 * q + 1, h, (a, b, c) => (c === h - 1 ? kem : cot(c)));
  tang(4, 0, 5, (c) => (c === 2 ? 'nhanDau' : 'cotSocola'), 'socolaKem');
  tang(3, 5, 3, (c) => (c === 0 ? 'cotVani' : 'nhanDau'), 'hongKem');
  tang(2, 8, 2, () => 'hongTron', 'daoKem');
  // Viền bông kem dưới chân mỗi tầng, dâu tây quanh mép trên
  const vien = (q, z, t, buoc, hinh) => { for (let a = -q; a <= q; a += buoc) for (const [x, y] of [[a, -q], [a, q], [-q, a], [q, a]]) K.P(x, y, z, t, hinh); };
  vien(4, 5, 'dauTay', 2, [0.2, 0.2, 0, 0.8, 0.8, 0.62]);
  vien(3, 8, 'bongKem', 2, [0.18, 0.18, 0, 0.82, 0.82, 0.5]);
  const nen = (x, y, z, t, cao, k) => {
    for (let c = 0; c < cao; c++) K.P(x, y, z + c, t, [0.32, 0.32, 0, 0.68, 0.68, 1]);
    const [dx, l] = [[0, 0.75], [0.1, 0.95], [-0.1, 0.62]][(i + k) % 3];
    K.P(x, y, z + cao, 'lua', [0.27, 0.27, 0.08, 0.73, 0.73, l]);
    K.P(x, y, z + cao + 1, 'lua2', [0.38 + dx, 0.38 + dx, l - 1, 0.62 + dx, 0.62 + dx, l - 0.62]);
  };
  [[-2, -2, 'nenXanh'], [2, -2, 'nenHong'], [-2, 2, 'nenHong'], [2, 2, 'nenXanh'], [0, 0, 'nenVang']].forEach(([x, y, t], k) => nen(x, y, 10, t, k === 4 ? 3 : 2, k));
} });
/** Đầu hồi tam giác + mái dốc hai bên (nóc chạy theo y): phủ x0..x0+w-1, y0..y0+d-1 từ cao z, thoai thoải 1 / 2; mặt trước nền xanh viền đá, chấm vàng */
const dauHoi = (K, x0, y0, z, w, d, ngoi, vang) => {
  for (let i = 0; i * 4 < w; i++) for (let y = 0; y < d; y++) for (let x = i * 2; x < w - i * 2; x++) {
    const mep = x < i * 2 + 2 || x >= w - i * 2 - 2, truoc = y >= d - 1;
    K.P(x0 + x, y0 + y, z + i, truoc ? (mep ? 'matOngTron' : vang && (x + i) % 3 === 0 ? 'dongVang' : 'xanhCo') : mep ? ngoi : 'matOng');
  }
  // chỏm mái: khối bằng nửa bậc cho đỡ gắt
  K.B(x0 + (w - 1) / 2, y0, z + Math.ceil(w / 4), 1, d, 1, null);
  for (let y = 0; y < d; y++) K.P(x0 + (w - 1) / 2, y0 + y, z + Math.ceil(w / 4), y === d - 1 ? 'dongVang' : ngoi, [0, 0, 0, 1, 1, y === d - 1 ? 0.9 : 0.35]);
};
/** Acropolis thu nhỏ trên bản đồ thế giới: đồi đá vôi, đền Parthenon trên đỉnh, cổng Propylaia ở chân đồi có màn sáng tím = lối vào thần điện; `vo` = đền đã bị phá, còn cột gãy */
const doiAcro = (vo) => ({ neo: 'truoc', f(K, r) {
  for (let z = 0; z < 6; z++) for (let x = 0; x < 21; x++) for (let y = 0; y < 16; y++) {
    const le = z * 0.35 + (z % 2) * 0.3 + r() * 0.5, g = Math.min(x, 20 - x) + Math.min(y, 15 - y);
    if (Math.min(x, 20 - x, y, 15 - y) >= le && g > 1 + z * 0.5) K.P(x, y, z, z === 5 ? (r() < 0.25 ? 'coDat' : 'matOng') : 'daVoi');
  }
  for (const [x, y] of [[2, 13], [17, 13], [18, 9], [2, 7]]) tan(K, x, y, 6, 1.3, 1.2, 'laOliu', 'laOliu', r);
  // Đền
  K.B(5, 2, 6, 11, 12, 1, 'matOngTron');
  if (vo) {
    for (let x = 5; x < 16; x += 2) K.B(x, 13, 7, 1, 1, 1 + (r() * 4 | 0), 'cotMat', 0);
    for (let y = 3; y < 13; y += 2) { K.B(15, y, 7, 1, 1, 1 + (r() * 4 | 0), 'cotMat'); K.B(5, y, 7, 1, 1, 2, 'cotMat'); }
    K.B(8, 6, 7, 3, 2, 1, 'matOng'); K.P(12, 9, 7, 'matOng');
  } else {
    K.B(7, 4, 7, 7, 8, 4, 'matOngTron'); K.B(9, 11, 7, 3, 1, 3, 'hocToi');
    for (let z = 7; z < 11; z++) { for (let x = 5; x < 16; x += 2) for (const y of [2, 13]) K.P(x, y, z, 'cotMat', [0.12, 0.12, 0, 0.88, 0.88, 1]); for (let y = 2; y < 14; y += 2) for (const x of [5, 15]) K.P(x, y, z, 'cotMat', [0.12, 0.12, 0, 0.88, 0.88, 1]); K.P(15, 13, z, 'cotMat', [0.12, 0.12, 0, 0.88, 0.88, 1]); }
    K.B(5, 2, 11, 11, 12, 1, (x, y) => ((x + y) % 2 ? 'xanhCo' : 'matOngTron'));
    dauHoi(K, 5, 2, 12, 11, 12, 'ngoiDo', 0);
  }
  // Cổng Propylaia ở chân đồi
  K.B(6, 14, 0, 9, 3, 7, null);
  K.B(8, 13, 0, 5, 2, 6, 'hocToi'); K.B(8, 15, 0, 5, 1, 6, 'mangTim');
  for (const x of [6, 14]) K.B(x, 14, 0, 1, 2, 6, 'matOng');
  for (const x of [7, 13]) { K.B(x, 14, 0, 1, 2, 6, 'matOng'); for (let z = 0; z < 6; z++) K.P(x, 16, z, 'cotMat', [0.05, 0.05, 0, 0.95, 0.95, 1]); }
  K.B(6, 14, 6, 9, 3, 1, (x) => (x % 2 ? 'xanhCo' : 'matOngTron'));
  dauHoi(K, 6, 14, 7, 9, 3, 'ngoiDo', 1);
  for (const x of [5, 15]) { K.P(x, 16, 0, 'matOng'); K.P(x, 16, 1, 'dongToi', [0.1, 0.1, 0, 0.9, 0.9, 0.5]); K.P(x, 16, 1, 'lua', [0.2, 0.2, 0.2, 0.8, 0.8, 1]); }
} });
const HINH = {
  acropolis: doiAcro(false),
  acropolisVo: doiAcro(true),
  // ─── Cây ───
  soi: { f(K, r) { K.B(0, 0, 0, 1, 1, 4, 'goSoi'); tan(K, 0, 0, 5, 2.6, 2.2, 'laSoi', 'laSoi2', r); K.B(0, 0, 7, 1, 1, 1, 'laSoi2'); } },
  soiTo: { f(K, r) { K.B(0, 0, 0, 1, 1, 5, 'goSoi'); K.P(1, 0, 3, 'goSoi'); K.P(-1, 0, 4, 'goSoi'); tan(K, 0, 0, 6, 3.2, 2.4, 'laSoi', 'laSoi2', r); tan(K, 2, 1, 5, 1.9, 1.5, 'laSoi2', 'laSoi', r); tan(K, -2, 0, 5, 1.8, 1.5, 'laSoi', 'laSoi2', r); } },
  phong: { f(K, r) { K.B(0, 0, 0, 1, 1, 4, 'goThong'); tan(K, 0, 0, 5, 2.7, 2.3, 'laPhong', 'laPhong2', r); } },
  phongVang: { f(K, r) { K.B(0, 0, 0, 1, 1, 4, 'goBach'); tan(K, 0, 0, 5, 2.2, 2.6, 'laPhong', 'laKeo', r); } },
  thong: { f(K) { K.B(0, 0, 0, 1, 1, 9, 'goThong'); for (const [z, q] of [[2, 3], [3, 2.1], [4, 2.9], [5, 1.6], [6, 2.1], [7, 1], [8, 1.4], [9, 0.6]]) K.C(0, 0, z, q, 1, (x, y) => (x || y ? 'laThong' : z > 8 ? 'laThong' : 'goThong')); K.P(0, 0, 10, 'laThong'); } },
  thongTuyet: { f(K) { K.B(0, 0, 0, 1, 1, 9, 'goThong'); for (const [z, q] of [[2, 3], [3, 2.1], [4, 2.9], [5, 1.6], [6, 2.1], [7, 1], [8, 1.4], [9, 0.6]]) K.C(0, 0, z, q, 1, (x, y) => (x || y ? 'laTuyet' : z > 8 ? 'laTuyet' : 'goThong')); K.P(0, 0, 10, 'tuyet'); } },
  rung: { f(K, r) { K.B(0, 0, 0, 2, 2, 9, 'goRung'); for (const [x, y] of [[-1, 0], [2, 1], [0, 2], [1, -1]]) K.B(x, y, 0, 1, 1, 1 + (r() * 2 | 0), 'goRung'); tan(K, 0.5, 0.5, 9.5, 4.1, 2, 'laRung', 'laSoi', r); tan(K, -2, 1, 6, 1.8, 1.2, 'laRung', 'laSoi', r); tan(K, 3, 1, 7, 1.7, 1.2, 'laRung', 'laSoi', r); for (const [x, y, h] of [[-3, 2, 4], [3, 3, 3], [1, 4, 4]]) K.B(x, y, 8 - h, 1, 1, h, 'laRung'); } },
  keo: { f(K, r) { K.B(0, 0, 0, 1, 1, 3, 'goKeo'); K.P(1, 0, 3, 'goKeo'); K.P(2, 0, 4, 'goKeo'); K.P(-1, 0, 2, 'goKeo'); K.P(-2, 0, 3, 'goKeo'); K.C(2, 0, 5, 3.1, 1, 'laKeo'); K.C(2, 0, 6, 1.8, 1, 'laKeo'); K.C(-3, 0, 4, 2.1, 1, 'laKeo'); K.C(-3, 0, 5, 1.1, 1, 'laKeo'); } },
  baobab: { f(K, r) { K.C(0, 0, 0, (z) => (z < 1 ? 2.3 : z < 6 ? 1.6 : 1.1), 8, 'goKeo'); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0.7, -0.7]]) { K.P(a * 2, b * 2, 7, 'goKeo'); K.P(a * 3, b * 3, 8, 'goKeo'); tan(K, a * 4, b * 4, 9, 1.7, 1, 'laKeo', 'laSoi', r); } tan(K, 0, 0, 9, 1.6, 1, 'laKeo', 'laSoi', r); } },
  co: { f(K) { [0, 0, 0, 0, 1, 1, 1].forEach((x, z) => K.P(x, 0, z, 'goRung')); const c = 1, z = 7; K.P(c, 0, z, 'laCo'); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { K.P(c + a, b, z, 'laCo'); K.P(c + 2 * a, 2 * b, z, 'laCo'); K.P(c + 3 * a, 3 * b, z - 1, 'laCo'); } for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { K.P(c + a, b, z, 'laCo'); K.P(c + 2 * a, 2 * b, z - 1, 'laCo'); } K.P(c + 1, 0, z - 1, 'nau', [0, 0.25, 0.4, 0.5, 0.75, 1]); K.P(c, 1, z - 1, 'nau', [0.25, 0, 0.4, 0.75, 0.5, 1]); } },
  dao: { f(K, r) { K.B(0, 0, 0, 1, 1, 3, 'goDao'); K.P(1, 0, 3, 'goDao'); K.P(-1, 0, 2, 'goDao'); K.P(-2, 0, 3, 'goDao'); tan(K, 1, 0, 5, 2.9, 1.7, 'laDao', 'laDao', r); tan(K, -2, 0, 4, 1.9, 1.3, 'laDao', 'laDao', r); for (const [x, y] of [[3, 1], [-3, 1], [0, 2]]) K.P(x, y, 3, 'laDao'); } },
  trucTre: { f(K, r) { for (const [x, y, h] of [[0, 0, 9], [2, 0, 7], [1, 2, 8], [-1, 1, 6], [3, 2, 9], [-2, -1, 7]]) { for (let z = 0; z < h; z++) K.P(x, y, z, 'tre', [0.3, 0.3, 0, 0.7, 0.7, 1]); K.P(x, y, h, 'laTre'); K.P(x + 1, y, h - 1, 'laTre'); K.P(x, y + 1, h - 2, 'laTre'); if (r() < 0.6) K.P(x - 1, y, h - 3, 'laTre'); } } },
  bachDan: { f(K, r) { K.B(0, 0, 0, 1, 1, 7, 'goBach'); K.P(1, 0, 4, 'goBach'); K.P(-1, 0, 5, 'goBach'); tan(K, 0, 0, 8, 2.3, 1.4, 'laBach', 'laBach', r); tan(K, 2, 0, 5, 1.5, 1, 'laBach', 'laBach', r); tan(K, -2, 0, 6, 1.5, 1, 'laBach', 'laBach', r); } },
  tao: { f(K, r) { K.B(0, 0, 0, 1, 1, 3, 'goSoi'); tan(K, 0, 0, 4.4, 2.6, 2, 'laSoi2', 'laSoi', r); for (const [x, y, z] of [[1, 2, 5], [-1, 2, 4], [2, 1, 4], [0, 3, 4], [2, 2, 3], [-2, 1, 5]]) K.P(x, y, z, 'do', [0.2, 0.2, 0.2, 0.8, 0.8, 0.8]); } },
  // ─── Vật nhỏ ───
  xuongRong: { f(K) { K.B(0, 0, 0, 1, 1, 5, 'xanhLa'); K.P(1, 0, 2, 'xanhLa'); K.B(2, 0, 2, 1, 1, 2, 'xanhLa'); K.P(-1, 0, 1, 'xanhLa'); K.B(-2, 0, 1, 1, 1, 3, 'xanhLa'); K.P(0, 0, 5, 'hong', [0.25, 0.25, 0, 0.75, 0.75, 0.4]); } },
  duongXi: { f(K) { K.P(0, 0, 0, 'duongXiC'); K.P(1, 1, 0, 'duongXiC'); K.P(-1, 1, 0, 'coCao'); } },
  hoa: { f(K) { K.P(0, 0, 0, 'hoaDo'); K.P(1, 1, 0, 'hoaVang'); K.P(-1, 1, 0, 'hoaTim'); K.P(2, 0, 0, 'coCao'); K.P(0, 2, 0, 'hoaVang'); } },
  tulip: { f(K) { for (let x = 0; x < 6; x++) for (let y = 0; y < 3; y++) K.P(x, y, 0, ['hoaDo', 'hoaVang', 'hoaTim'][y]); } },
  coKho: { f(K) { K.P(0, 0, 0, 'coVang'); K.P(1, 0, 0, 'buiKhoC'); K.P(0, 1, 0, 'coVang'); } },
  coXanh: { f(K) { K.P(0, 0, 0, 'coCao'); K.P(1, 1, 0, 'coCao'); K.P(-1, 0, 0, 'coCao'); } },
  luaMach: { f(K) { for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) K.P(x, y, 0, 'lua1'); K.P(5, 0, 0, 'rom'); } },
  ruongLua: { f(K) { K.B(0, 0, 0, 9, 6, 1, (x, y) => (x === 0 || y === 0 || x === 8 || y === 5 || x === 4 ? 'coDat' : 'nuoc')); for (let x = 1; x < 8; x++) for (let y = 1; y < 5; y++) if (x !== 4) K.P(x, y, 1, 'luaXanh'); } },
  bui: { f(K, r) { K.S(0, 0, 0.4, 1.6, 1.3, 1.2, () => (r() < 0.4 ? 'laSoi2' : 'laSoi')); K.m.forEach((v, k) => { if (v.z < 0) K.m.delete(k); }); } },
  buiHoa: { f(K, r) { K.S(0, 0, 0.4, 1.6, 1.3, 1.2, () => (r() < 0.3 ? 'laDao' : 'laSoi')); K.m.forEach((v, k) => { if (v.z < 0) K.m.delete(k); }); K.P(2, 1, 0, 'hoaVang'); } },
  daCuoi: { f(K) { K.B(0, 0, 0, 3, 2, 1, 'daCuoi'); K.P(1, 0, 1, 'daReu'); K.P(3, 1, 0, 'daReu'); K.P(0, 2, 0, 'daCuoi', [0, 0, 0, 1, 1, 0.5]); } },
  luongTuyet: { f(K) { K.B(0, 0, 0, 4, 2, 1, 'tuyet'); K.P(1, 0, 1, 'tuyet', [0, 0, 0, 1, 1, 0.5]); K.P(4, 1, 0, 'tuyet', [0, 0, 0, 1, 1, 0.5]); K.P(-1, 1, 0, 'tuyet', [0, 0, 0, 1, 1, 0.5]); } },
  nguoiTuyet: { f(K) { K.B(0, 0, 0, 2, 2, 2, 'tuyet'); K.P(0, 1, 2, 'tuyet', [0.2, 0, 0, 1, 0.9, 1]); K.P(1, 1, 2, 'tuyet', [0, 0, 0, 0.8, 0.9, 1]); K.B(0, 1, 3, 1, 1, 1, 'biNgo'); K.P(1, 1, 3, 'biNgo'); K.P(-1, 1, 1, 'nau', [0, 0.4, 0.4, 1, 0.6, 0.6]); K.P(2, 1, 1, 'nau', [0, 0.4, 0.4, 1, 0.6, 0.6]); } },
  tangBang: { f(K) { for (const [x, y, h] of [[0, 0, 7], [1, 0, 5], [0, 1, 4], [-1, 0, 3], [2, 1, 3], [-2, 1, 2], [1, 1, 2]]) K.B(x, y, 0, 1, 1, h, h > 4 ? 'bangDam' : 'bang'); } },
  chimCanhCut: { u: 26, f(K) { for (const [x, y] of [[0, 0], [5, 2], [-5, 3]]) { K.B(x, y, 0, 3, 2, 4, 'den'); K.B(x, y + 2, 0, 3, 1, 3, 'trang'); K.B(x, y, 4, 3, 3, 2, 'den'); K.P(x + 1, y + 3, 4, 'cam'); K.P(x, y + 2, 5, 'trang'); K.P(x + 2, y + 2, 5, 'trang'); K.P(x, y + 3, 0, 'cam', [0, 0, 0, 1, 1, 0.4]); K.P(x + 2, y + 3, 0, 'cam', [0, 0, 0, 1, 1, 0.4]); } } },
  rom: { f(K) { K.B(0, 0, 0, 2, 1, 1, 'rom'); K.P(0, 0, 1, 'rom'); K.P(2, 1, 0, 'rom'); } },
  biNgoRuong: { f(K) { K.B(0, 0, 0, 6, 3, 1, (x, y) => (y === 1 ? 'dat' : 'coDat')); for (const x of [0, 2, 5]) K.P(x, 2, 1, 'biNgo'); K.P(1, 0, 1, 'biNgo'); K.P(3, 0, 1, 'coCao'); K.P(4, 1, 1, 'coCao'); } },
  hangRao: { f(K) { for (let x = 0; x < 8; x++) K.P(x, 0, 0, 'vanSoi', x % 2 ? [0, 0.42, 0.35, 1, 0.58, 0.85] : RAO); } },
  namDo: { f(K) { K.B(0, 0, 0, 1, 1, 3, 'trang'); K.B(-1, -1, 3, 3, 3, 1, (x, y) => ((x + y) % 3 === 1 ? 'trang' : 'do')); K.P(2, 1, 0, 'trang', [0.3, 0.3, 0, 0.7, 0.7, 0.6]); K.P(2, 1, 1, 'do', [0, 0, -0.4, 1, 1, 0]); } },
  // ─── Nhà dân từng vùng ───
  nhaA: { neo: 'truoc', f(K) { K.B(0, 0, 0, 9, 7, 1, 'gachDa'); K.T(1, 1, 1, 7, 5, 3, (x, y) => (x % 3 === 0 ? 'vanTram' : 'trang')); K.B(4, 5, 1, 1, 1, 2, 'vanDo'); K.P(2, 5, 2, 'cuaGo'); K.P(6, 5, 2, 'cuaGo'); K.P(7, 3, 2, 'cuaGo'); mai(K, 0, 0, 4, 9, 7, 'ngoiDo', 'trang'); for (const x of [-1, 9]) { K.P(x, 0, 5, 'ngoiDo'); K.P(x, 6, 5, 'ngoiDo'); K.P(x, 3, 8, 'ngoiDo'); } K.P(3, 6, 3, 'den2', [0.3, 0.3, 0, 0.7, 0.7, 0.7]); K.P(5, 6, 3, 'den2', [0.3, 0.3, 0, 0.7, 0.7, 0.7]); } },
  banhKem0: banhKem(0), banhKem1: banhKem(1), banhKem2: banhKem(2),
  nhaPhi: { neo: 'truoc', f(K) { K.C(0, 0, 0, 2.7, 3, (x, y) => (x * x + y * y > 3.5 ? 'bun' : null)); K.B(0, 3, 0, 1, 1, 2, 'hocToi'); K.B(-3, 2, 0, 1, 1, 1, 'nau'); for (let i = 0; i < 4; i++) K.C(0, 0, 3 + i, 3.7 - i, 1, 'tranh'); K.P(0, 0, 7, 'tranh', RAO); K.P(2, 2, 1, 'cuaBun'); } },
  nhaAu: { neo: 'truoc', f(K) { K.B(0, 0, 0, 7, 7, 1, 'daCuoi'); const t = (x, y, z) => (x % 6 === 0 && y % 6 === 0 ? 'vanTram' : z === 2 || (x + z) % 4 === 3 ? 'vanTram' : 'caThach'); K.T(0, 0, 1, 7, 7, 5, t); K.B(3, 6, 0, 1, 1, 2, 'vanThong'); for (const [x, z] of [[1, 1], [5, 1], [1, 4], [3, 4], [5, 4]]) K.P(x, 6, z, 'cuaTrang'); for (const [y, z] of [[2, 4], [4, 1]]) K.P(6, y, z, 'cuaTrang'); maiHoi(K, -1, -1, 6, 9, 9, 'gachDo', 'caThach'); K.P(3, 6, 7, 'cuaTrang'); K.B(5, 2, 7, 1, 1, 4, 'daCuoi'); K.P(1, 7, 1, 'hoaDo'); K.P(5, 7, 1, 'hoaVang'); } },
  nhaBac: { neo: 'truoc', f(K) { K.B(0, 0, 0, 9, 7, 1, 'daCuoi'); K.T(0, 0, 1, 9, 6, 3, (x, y) => (x % 8 === 0 && y % 5 === 0 ? 'goThong' : 'vanThong')); K.B(4, 5, 1, 1, 1, 2, 'vanTram'); K.P(2, 5, 2, 'cuaGo'); K.P(6, 5, 2, 'cuaGo'); K.P(8, 3, 2, 'cuaGo'); for (const x of [0, 8]) K.B(x, 6, 1, 1, 1, 2, 'goThong'); mai(K, -1, -1, 4, 11, 9, 'vanTram', 'vanThong'); K.B(7, 1, 5, 1, 1, 5, 'gachDo'); K.P(1, 6, 1, 'rom'); } },
  nhaNam: { neo: 'truoc', f(K) { for (const x of [0, 3, 6]) for (const y of [0, 4]) K.B(x, y, 0, 1, 1, 2, 'goRung'); K.B(-1, 0, 2, 9, 6, 1, 'vanSoi'); K.T(0, 0, 3, 7, 5, 2, 'tre'); K.B(3, 4, 3, 1, 1, 2, 'hocToi'); K.P(1, 4, 4, 'hocToi'); K.P(5, 4, 4, 'hocToi'); mai(K, -1, -1, 5, 9, 7, 'tranh', 'tranh'); for (let i = 0; i < 3; i++) K.P(3, 6 + i, 2 - i, 'vanSoi', [0, 0, 0, 1, 1, 0.5]); } },
  nhaUc: { neo: 'truoc', f(K) { K.B(0, 0, 0, 9, 5, 1, 'vanSoi'); K.T(0, 0, 1, 9, 5, 2, 'vanTrang'); K.B(4, 4, 1, 1, 1, 2, 'vanThong'); K.P(2, 4, 1, 'cuaTrang'); K.P(6, 4, 1, 'cuaTrang'); K.P(8, 2, 1, 'cuaTrang'); for (const x of [-1, 4, 9]) K.P(x, 6, 0, 'trang', [0.35, 0.35, 0, 0.65, 0.65, 1]), K.P(x, 6, 1, 'trang', [0.35, 0.35, 0, 0.65, 0.65, 1]), K.P(x, 6, 2, 'trang', [0.35, 0.35, 0, 0.65, 0.65, 1]); mai(K, -1, -1, 3, 11, 8, 'ton', 'vanTrang'); K.C(12, 1, 0, 1.4, 4, 'thepXam'); K.C(12, 1, 4, 1.4, 1, 'ton'); } },
  nhaTuyet: { neo: 'truoc', f(K) { K.T(0, 0, 0, 7, 6, 3, (x, y) => (x % 6 === 0 && y % 5 === 0 ? 'goThong' : 'vanTram')); K.B(3, 5, 0, 1, 1, 2, 'vanSoi'); K.P(1, 5, 1, 'den2', [0.1, 0, 0.1, 0.9, 1.02, 0.9]); K.P(5, 5, 1, 'den2', [0.1, 0, 0.1, 0.9, 1.02, 0.9]); mai(K, -1, -1, 3, 9, 8, 'tuyet', 'vanTram'); K.B(5, 1, 5, 1, 1, 3, 'daCuoi'); } },
  // Lục địa Gà: nông trại
  chuongGa: { neo: 'truoc', f(K) { for (const x of [0, 5]) for (const y of [0, 3]) K.P(x, y, 0, 'vanSoi'); K.B(0, 0, 1, 6, 4, 1, 'vanSoi'); K.T(0, 0, 2, 6, 4, 3, (x, y) => (x % 5 === 0 && y % 3 === 0 ? 'vanTrang' : 'vanDo')); K.B(2, 3, 2, 1, 1, 2, 'hocToi'); K.P(4, 3, 3, 'cuaDo'); K.P(5, 1, 3, 'cuaDo'); maiHoi(K, -1, -1, 5, 8, 6, 'vanTrang', 'vanDo'); for (let i = 0; i < 2; i++) K.P(2, 4 + i, 1 - i, 'vanSoi', [0.1, 0, 0, 0.9, 1, 0.5]); K.P(7, 3, 0, 'rom'); K.P(4, 5, 0, 'trang', [0.3, 0.3, 0, 0.7, 0.7, 0.5]); } },
  khoThoc: { neo: 'truoc', f(K) { K.B(0, 0, 0, 11, 9, 1, 'daCuoi'); K.T(0, 0, 1, 11, 9, 5, (x, y) => ((x % 10 === 0 && y % 8 === 0) ? 'vanTrang' : 'vanDo')); K.B(3, 8, 0, 5, 1, 4, (x, y, z) => (x === 0 || x === 4 || z === 3 || x === z || x === 4 - z ? 'vanTrang' : 'vanDo')); K.B(4, 8, 5, 3, 1, 1, 'vanTrang'); for (const y of [2, 5]) K.P(10, y, 3, 'cuaDo'); for (let i = 0; i < 3; i++) { K.B(-1 + i, -1, 6 + 2 * i, 1, 11, 2, 'ngoiXam'); K.B(11 - i, -1, 6 + 2 * i, 1, 11, 2, 'ngoiXam'); K.B(i, 8, 6 + 2 * i, 11 - 2 * i, 1, 2, 'vanDo'); } K.B(2, -1, 11, 7, 11, 1, 'ngoiXam'); K.B(4, 8, 7, 3, 1, 2, 'hocToi'); K.C(14, 3, 0, 2.2, 10, 'thepXam'); K.C(14, 3, 10, 2.2, 1, 'xam'); K.C(14, 3, 11, 1.2, 1, 'xam'); } },
  buNhin: { f(K) { K.B(0, 0, 0, 1, 1, 1, 'vanSoi'); K.P(0, 0, 0, 'vanSoi', RAO); K.P(0, 0, 1, 'rom'); K.P(0, 0, 2, 'xanh'); K.P(-1, 0, 2, 'xanh', [0, 0.3, 0.4, 1, 0.7, 0.9]); K.P(1, 0, 2, 'xanh', [0, 0.3, 0.4, 1, 0.7, 0.9]); K.P(0, 0, 3, 'biNgo'); K.P(0, 0, 4, 'nau', [-0.2, -0.2, 0, 1.2, 1.2, 0.2]); K.P(0, 0, 5, 'nau', [0.2, 0.2, -0.8, 0.8, 0.8, -0.2]); } },
  // ─── Kỳ quan ───
  kimTuThap: { neo: 'truoc', f(K) { for (let i = 0; i < 9; i++) K.B(i, i, i, 17 - 2 * i, 17 - 2 * i, 1, i > 7 ? 'vangKhoi' : 'catDa'); K.B(7, 16, 0, 3, 1, 1, 'catDaKhac'); } },
  /** Kim tự tháp có cửa: lối vào mê cung bom */
  kimTuCua: { neo: 'truoc', f(K) {
    for (let i = 0; i < 13; i++) K.B(i, i, i, 25 - 2 * i, 25 - 2 * i, 1, i > 11 ? 'vangKhoi' : i % 4 === 3 ? 'catDaKhac' : 'catDa');
    K.B(7, 20, 0, 11, 6, 7, 'catDaKhac'); K.B(6, 20, 7, 13, 7, 1, 'catDa'); K.B(8, 21, 8, 9, 5, 1, 'catDaKhac');
    K.B(7, 26, 6, 11, 1, 1, (x) => (x % 2 ? 'xanh' : 'vangKhoi')); K.B(11, 26, 8, 3, 1, 2, 'vangKhoi'); K.P(12, 27, 8, 'xanhNhat');
    K.B(10, 20, 0, 5, 6, 5, null); K.B(10, 22, 0, 5, 1, 5, 'hocToi'); K.B(10, 21, 0, 5, 1, 5, 'hocToi'); K.B(9, 25, 0, 1, 2, 6, 'vangKhoi'); K.B(15, 25, 0, 1, 2, 6, 'vangKhoi');
    for (const x of [8, 16]) { K.P(x, 26, 3, 'vanSoi', [0.38, 0, 0, 0.62, 0.3, 0.6]); K.P(x, 26, 4, 'lua', [0.3, 0, -0.4, 0.7, 0.4, 0.3]); }
    for (const x of [3, 20]) { K.B(x, 26, 0, 2, 2, 1, 'catDaKhac'); K.B(x, 26, 1, 2, 2, 7, 'catDa'); K.P(x, 26, 8, 'vangKhoi'); K.P(x + 1, 26, 8, 'vangKhoi'); K.P(x, 27, 8, 'vangKhoi'); K.P(x + 1, 27, 8, 'vangKhoi'); }
    K.B(10, 27, 0, 5, 2, 1, (x) => (x === 0 || x === 4 ? 'vangKhoi' : 'do')); K.B(10, 26, 0, 5, 1, 1, null); } },
  /** Cửa hang còn lại sau khi kim tự tháp bị phá */
  cuaHang: { neo: 'truoc', f(K, r) { K.S(6, 3, 0, 6.4, 3.6, 6.6, () => (r() < 0.25 ? 'catDaKhac' : r() < 0.4 ? 'daCuoi' : 'da')); K.m.forEach((v, k) => { if (v.z < 0) K.m.delete(k); }); K.B(4, 3, 0, 5, 5, 4, null); K.B(5, 3, 4, 3, 5, 1, null); K.B(3, 3, 0, 7, 1, 5, 'hocToi'); K.B(3, 6, 0, 1, 1, 4, 'gachDa'); K.B(9, 6, 0, 1, 1, 4, 'gachDa'); K.B(3, 6, 4, 7, 1, 1, 'gachDa'); K.P(3, 7, 3, 'lua', [0.3, 0, 0, 0.7, 0.4, 0.7]); K.P(9, 7, 3, 'lua', [0.3, 0, 0, 0.7, 0.4, 0.7]); for (const [x, y] of [[0, 7], [1, 8], [11, 7], [12, 6]]) K.P(x, y, 0, 'catDa'); } },
  nhanSu: { neo: 'truoc', f(K) { K.B(0, 0, 0, 7, 13, 1, 'catDaKhac'); K.B(1, 0, 1, 5, 9, 3, 'catDa'); K.B(1, 9, 1, 2, 4, 1, 'catDa'); K.B(4, 9, 1, 2, 4, 1, 'catDa'); K.B(1, 6, 4, 5, 3, 1, 'catDa'); K.B(2, 5, 5, 3, 3, 4, 'catDa'); K.B(1, 5, 5, 1, 2, 4, (a, b, c) => (c % 2 ? 'xanh' : 'vangKhoi')); K.B(5, 5, 5, 1, 2, 4, (a, b, c) => (c % 2 ? 'xanh' : 'vangKhoi')); K.B(1, 5, 9, 5, 2, 1, 'vangKhoi'); K.B(2, 7, 8, 3, 1, 1, 'xanh'); K.P(2, 7, 7, 'den', [0.2, 0, 0.2, 0.8, 1.02, 0.7]); K.P(4, 7, 7, 'den', [0.2, 0, 0.2, 0.8, 1.02, 0.7]); K.P(3, 8, 5, 'vangKhoi', [0.25, 0, 0, 0.75, 0.5, 1]); } },
  obelisk: { f(K) { K.B(-1, -1, 0, 3, 3, 1, 'catDaKhac'); K.B(0, 0, 1, 1, 1, 7, 'catDa'); K.P(0, 0, 8, 'vangKhoi', [0.15, 0.15, 0, 0.85, 0.85, 0.7]); } },
  eiffel: { neo: 'truoc', f(K) {
    const hw = (z) => (z < 8 ? 8 - z * 0.45 : z < 16 ? 4.2 - (z - 8) * 0.24 : 2 - (z - 16) * 0.12);
    for (let z = 0; z < 27; z++) { const h = Math.max(0, Math.round(hw(z))), d = z < 8 ? 3 : z < 16 ? 2 : 9; for (const a of [-1, 1]) for (const b of [-1, 1]) for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { const x = h - i, y = h - j; if (x < 0 || y < 0) continue; K.P(a * x, b * y, z, z % 4 === 0 || z > 20 ? 'satDac' : 'sat'); } }
    for (const [z, q] of [[7, 6], [15, 4]]) { K.B(-q, -q, z, 2 * q + 1, 2 * q + 1, 1, 'satDac'); K.T(-q, -q, z + 1, 2 * q + 1, 2 * q + 1, 1, 'sat'); }
    for (let x = -4; x <= 4; x++) for (const y of [-6, 6]) if (Math.abs(x) > 2) K.P(x, y, 6, 'sat');
    K.B(-1, -1, 26, 3, 3, 1, 'satDac'); for (let z = 27; z < 31; z++) K.P(0, 0, z, 'satDac', RAO); K.P(0, 0, 31, 'do', [0.3, 0.3, 0, 0.7, 0.7, 0.4]);
    for (const a of [-1, 1]) for (const b of [-1, 1]) K.B(a > 0 ? 6 : -9, b > 0 ? 6 : -9, 0, 4, 4, 1, 'gachDa'); } },
  coiXayGio: { neo: 'truoc', f(K) { K.C(0, 0, 0, (z) => (z < 1 ? 3.4 : z < 4 ? 2.9 : 2.2), 8, (x, y, z) => (z < 2 ? 'daCuoi' : 'caThach')); K.B(0, 3, 0, 1, 1, 2, 'vanThong'); K.P(2, 2, 4, 'cuaTrang'); K.P(-1, 2, 5, 'cuaTrang'); K.C(0, 0, 8, 2.9, 1, 'vanTram'); K.C(0, 0, 9, 2, 1, 'ngoiDo'); K.C(0, 0, 10, 1, 1, 'ngoiDo'); const y = 4, z = 8; K.P(0, 3, z, 'goThong'); K.P(0, y, z, 'goThong'); for (let i = 1; i < 6; i++) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { K.P(a * i, y, z + b * i, 'vanTram', [0, 0.35, 0, 1, 0.65, 1]); if (i > 1) K.P(a * i, y, z + b * (i - 1), 'trang', [0, 0.42, 0, 1, 0.58, 1]); } } },
  dauTruong: { neo: 'truoc', f(K) { for (let x = -11; x <= 11; x++) for (let y = -9; y <= 9; y++) { const d = Math.hypot(x / 11, y / 9); if (d > 1.03 || d < 0.5) { if (d < 0.5) K.P(x, y, 0, 'catDa', [0, 0, 0, 1, 1, 0.2]); continue; } const ngoai = d > 0.86; const g = Math.atan2(y, x), vo = g > -0.6 && g < 0.9; const h = ngoai ? (vo ? 5 : 9) : Math.max(1, Math.round((d - 0.5) * 12)); for (let z = 0; z < h; z++) { const cua = ngoai && z % 3 !== 2 && Math.round(g * 9) % 2 === 0 && z < 8; K.P(x, y, z, cua ? (z % 3 === 1 || z % 3 === 0 ? 'hocToi' : 'gachThanh') : z % 3 === 2 ? 'caThachVien' : 'gachThanh'); } } } },
  dongHo: { neo: 'truoc', f(K) { K.B(-1, -1, 0, 7, 7, 2, 'gachThanh'); K.B(0, 0, 2, 5, 5, 12, (x, y, z) => ((x === 1 || x === 3 || y === 1 || y === 3) && z % 4 !== 3 ? 'kinhToi' : 'gachThanh')); K.B(-1, -1, 14, 7, 7, 5, 'gachThanh'); for (let a = 0; a < 3; a++) for (let z = 0; z < 3; z++) { K.P(1 + a, 5, 15 + z, 'trang'); K.P(5, 1 + a, 15 + z, 'trang'); } K.P(2, 6, 16, 'den', [0.4, 0, 0.4, 0.6, 0.1, 1.4]); K.P(3, 6, 16, 'den', [-0.6, 0, 0.4, 0.4, 0.1, 0.6]); K.P(6, 2, 16, 'den', [0, 0.4, 0.4, 0.1, 0.6, 1.4]); for (const [x, y] of [[-1, 5], [5, 5], [5, -1], [-1, -1]]) { K.B(x, y, 14, 1, 1, 6, 'vangKhoi'); } K.B(-1, -1, 19, 7, 7, 1, 'vangKhoi'); for (let i = 0; i < 4; i++) K.B(i, i, 20 + i * 2, 5 - 2 * i, 5 - 2 * i, 2, i > 2 ? null : 'ngoiXam'); K.B(2, 2, 24, 1, 1, 3, 'vangKhoi'); } },
  vuongMien: { neo: 'truoc', f(K) {
    K.B(-8, -6, 0, 17, 13, 2, 'gachDo'); K.B(-7, -5, 2, 15, 11, 1, 'caThachVien'); for (let i = 0; i < 5; i++) { K.B(-6 + i * 3, 6, 0, 1, 1, 2, 'hocToi'); }
    const thap = (x, y, r, h, a, b, to) => { K.C(x, y, 3, r, h, (u, v, z) => (z === h - 1 || z === 3 ? 'caThachVien' : (u + v) % 3 === 0 && z % 4 > 1 ? 'hocToi' : 'gachDo')); const z0 = 3 + h; for (let z = 0; z < to * 2 + 2; z++) { const q = [0.75, 1, 1.05, 0.95, 0.7, 0.4, 0.2][Math.min(6, Math.round((z / (to * 2 + 1)) * 6))] * to; K.C(x, y, z0 + z, q, 1, (u, v) => (((Math.atan2(v - y, u - x) * 4) / Math.PI + z * 0.9 + 80) % 2 < 1 ? a : b)); } const d = z0 + to * 2 + 2; K.P(x, y, Math.round(d), 'vangKhoi', RAO); K.P(x, y, Math.round(d) + 1, 'vangKhoi', [0.2, 0.4, 0, 0.8, 0.6, 0.3]); };
    thap(-6, -3, 1.5, 5, 'xanh', 'trang', 2); thap(6, -3, 1.5, 6, 'vang', 'xanhLa', 2); thap(-5, 3, 1.5, 4, 'do', 'xanhLa', 2); thap(5, 3, 1.5, 4, 'xanhNhat', 'vang', 2);
    K.C(0, 0, 3, 2.3, 8, (x, y, z) => (z % 4 === 0 ? 'caThachVien' : 'gachDo')); for (let i = 0; i < 6; i++) K.C(0, 0, 11 + i, 2.2 - i * 0.3, 1, i % 2 ? 'xanhLa' : 'do'); for (let i = 0; i < 3; i++) K.C(0, 0, 17 + i, [1, 1, 0.4][i], 1, 'vangKhoi'); K.P(0, 0, 20, 'vangKhoi', RAO); } },
  truongThanh: { neo: 'truoc', f(K) { const cao = (x) => 5 + Math.round(1.6 * Math.sin(x * 0.28)); for (let x = 0; x < 30; x++) { const h = cao(x); K.B(x, 0, 0, 1, 4, h, (a, b, z) => (z < 2 ? 'daCuoi' : 'gachThanh')); K.B(x, 1, h - 1, 1, 2, 1, 'gachDa'); if (x % 2) { K.P(x, 3, h, 'gachThanh'); K.P(x, 0, h, 'gachThanh'); } else K.P(x, 3, h, 'gachThanh', [0, 0, 0, 1, 1, 0.45]); } for (const x of [3, 21]) { K.B(x, -1, 0, 6, 6, 9, (a, b, z) => (z < 2 ? 'daCuoi' : 'gachThanh')); for (const q of [1, 4]) { K.B(x + q, 4, 6, 1, 1, 2, 'hocToi'); K.P(x + 5, q, 6, 'hocToi'); } for (let i = 0; i < 6; i += 2) { K.P(x + i, 4, 9, 'gachThanh'); K.P(x + 5, i - 1, 9, 'gachThanh'); K.P(x, i - 1, 9, 'gachThanh'); } K.B(x + 1, 0, 9, 4, 4, 2, 'vanDo'); mai(K, x, -1, 11, 6, 6, 'ngoiXam', 'vanDo'); } } },
  chuaThap: { neo: 'truoc', f(K) { K.B(-6, -6, 0, 13, 13, 1, 'gachDa'); K.B(-1, 6, 0, 3, 2, 1, 'gachDa', [0, 0, 0, 1, 1, 0.5]); let z = 1; for (let i = 0; i < 6; i++) { const q = 4 - Math.floor(i * 0.6); K.T(-q, -q, z, 2 * q + 1, 2 * q + 1, 2, (x, y) => ((x === 0 || x === 2 * q) && (y === 0 || y === 2 * q) ? 'vanTram' : (x + y) % 2 ? 'do' : 'vanDo')); K.B(0, q, z, 1, 1, 2, i ? 'cuaGo' : 'hocToi'); K.P(q, 0, z + 1, 'cuaGo'); K.B(-q, -q, z + 1, 1, 1, 1, 'vanTram'); maiChua(K, 0, 0, z + 2, q + 2, 'ngoiXanh', 1); K.B(-q, -q, z + 3, 2 * q + 1, 2 * q + 1, 1, 'ngoiXanh'); z += 4; } K.C(0, 0, z, 1, 1, 'vangKhoi'); for (let i = 1; i < 4; i++) K.P(0, 0, z + i, 'vangKhoi', RAO); } },
  chuaMotCot: { neo: 'truoc', f(K) { K.B(-7, -6, 0, 15, 13, 1, (x, y) => (x === 0 || y === 0 || x === 14 || y === 12 ? 'gachDa' : 'nuoc')); for (const [x, y] of [[-5, 4], [5, 3], [-4, -3], [4, 5], [6, -2]]) { K.P(x, y, 1, 'xanhLa', [0.05, 0.05, 0, 0.95, 0.95, 0.12]); K.P(x, y, 1, 'xanhLa', [0.05, 0.05, 0, 0.95, 0.95, 0.12]); if (x % 2) K.P(x, y, 1, 'hoaTim'); } K.B(-1, -1, 1, 3, 3, 4, 'gachDa'); for (const [a, b] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) K.P(a, b, 4, 'vanTram'); K.B(-3, -3, 5, 7, 7, 1, 'vanTram'); for (let i = -3; i <= 3; i++) { if (i) K.P(i, 3, 6, 'vanDo', [0, 0.7, 0, 1, 0.9, 0.6]); K.P(3, i, 6, 'vanDo', [0.7, 0, 0, 0.9, 1, 0.6]); } K.T(-2, -2, 6, 5, 5, 3, (x, y) => (x % 4 === 0 && y % 4 === 0 ? 'vanDo' : 'vanThong')); K.B(0, 2, 6, 1, 1, 2, 'hocToi'); maiChua(K, 0, 0, 9, 4, 'ngoiDo', 3); K.B(-1, 0, 12, 3, 1, 1, 'ngoiDo'); K.P(0, 0, 13, 'vangKhoi', [0.2, 0.2, 0, 0.8, 0.8, 0.8]); K.P(-2, 0, 12, 'vangKhoi', RAO); K.P(2, 0, 12, 'vangKhoi', RAO); for (let i = 0; i < 5; i++) K.B(-1, 4 + i, 5 - i, 3, 1, 1, 'gachDa'); } },
  taj: { neo: 'truoc', f(K) {
    K.B(-12, -9, 0, 25, 20, 1, 'caThachVien'); K.B(-7, -6, 1, 15, 13, 8, 'caThach');
    for (const [x, y] of [[-7, -6], [7, -6], [-7, 6], [7, 6]]) K.B(x, y, 1, 1, 1, 8, null);
    const vom = (x, z, w, h, y) => { for (let a = 0; a < w; a++) for (let c = 0; c < h; c++) if (c < h - 1 - Math.abs(a - giua(w)) * 0.8 || Math.abs(a - giua(w)) < 0.6) K.P(x + a, y, z + c, 'hocToi'); };
    K.B(-3, 7, 1, 7, 1, 9, 'caThachVien'); vom(-2, 1, 5, 7, 7); K.P(0, 7, 1, 'vanTram'); for (const x of [-6, 5]) { vom(x, 1, 2, 3, 6); vom(x, 5, 2, 3, 6); } for (const y of [-3, 1]) { K.B(7, y, 1, 1, 2, 3, 'xam'); K.B(7, y, 5, 1, 2, 3, 'xam'); }
    const dome = (x, y, z, q) => { K.C(x, y, z, q * 0.85, Math.ceil(q * 0.6), 'caThachVien'); const z0 = z + Math.ceil(q * 0.6); K.S(x, y, z0 + q * 0.8, q, q, q * 1.12, (a, b, c) => (c >= z0 ? 'caThach' : null)); const t = Math.round(z0 + q * 1.92); K.P(x, y, t, 'vangKhoi', [0.25, 0.25, 0, 0.75, 0.75, 1]); K.P(x, y, t + 1, 'vangKhoi', RAO); };
    dome(0, 0, 9, 4.2); for (const [x, y] of [[-5, 4], [5, 4], [5, -4], [-5, -4]]) dome(x, y, 9, 1.5);
    for (const [x, y] of [[-11, 9], [11, 9], [11, -8], [-11, -8]]) { K.C(x, y, 1, 1, 13, (a, b, z) => (z % 5 === 4 ? 'caThachVien' : 'caThach')); K.C(x, y, 14, 1.4, 1, 'caThachVien'); K.C(x, y, 15, 1, 1, 'caThach'); K.P(x, y, 16, 'vangKhoi', RAO); }
    K.B(-2, 9, 0, 5, 2, 1, 'nuoc'); } },
  phuSi: { neo: 'truoc', f(K, r) { const R = 17; for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) { const d = Math.hypot(x, y); const h = Math.round(19 * Math.exp(-d / 7.4) - 1.2 + (r() - 0.5) * 0.7); const hh = d < 2.4 ? Math.min(h, 12) : h; for (let z = Math.max(0, hh - 4); z <= hh; z++) K.P(x, y, z, z > 9 ? 'tuyet' : z > 7 ? 'tuyetDa' : z > 3 ? 'daToi' : z > 1 ? 'da' : z === hh ? 'coDat' : 'dat'); } } },
  nuThan: { neo: 'truoc', f(K) { K.B(-7, -7, 0, 15, 15, 1, 'gachDa'); K.B(-5, -5, 1, 11, 11, 2, 'gachThanh'); K.B(-3, -3, 3, 7, 7, 6, (x, y, z) => ((x === 0 || x === 6 || y === 0 || y === 6) && z % 3 === 1 && (x + y) % 2 ? 'hocToi' : 'gachThanh')); K.B(-4, -4, 9, 9, 9, 1, 'gachDa'); const d = 'dongXanh'; K.C(0, 0, 10, (z) => 2.6 - z * 0.11, 9, (x, y) => ((x + 9) % 2 && y > 0 ? 'dongXanh' : d)); K.C(0, 0, 19, 1.9, 2, d); K.B(-1, -1, 21, 3, 3, 1, d); K.B(-1, -1, 22, 3, 3, 3, d); K.P(-1, 1, 23, 'den', [0.2, 0, 0.3, 0.7, 1.02, 0.7]); K.P(1, 1, 23, 'den', [0.3, 0, 0.3, 0.8, 1.02, 0.7]); K.B(-2, -1, 25, 5, 3, 1, 'vangKhoi'); for (const x of [-3, -1, 1, 3]) K.P(x, 0, 26, 'vangKhoi', RAO); K.P(0, 0, 27, 'vangKhoi', RAO); K.P(0, 0, 26, 'vangKhoi', RAO); K.P(-2, 0, 20, d); K.B(-3, 0, 20, 1, 1, 8, d); K.B(-4, -1, 28, 3, 3, 1, 'vangKhoi'); K.P(-3, 0, 29, 'lua'); K.P(-3, 0, 30, 'lua', [0.2, 0.2, 0, 0.8, 0.8, 0.8]); K.B(2, 1, 16, 1, 2, 3, d); K.B(2, 3, 16, 2, 1, 3, 'caThachVien'); } },
  nhaChocTroi: { neo: 'truoc', f(K) { K.B(-1, -1, 0, 24, 13, 1, 'xam'); const t = (x, y, w, d, h, g) => K.B(x, y, 1, w, d, h, g); t(0, 0, 6, 6, 17, 'toaXanh'); K.B(1, 1, 18, 4, 4, 1, 'xam'); K.P(2, 2, 19, 'do', RAO); t(8, 0, 7, 7, 14, 'toaKem'); K.B(9, 1, 15, 5, 5, 6, 'toaKem'); K.B(10, 2, 21, 3, 3, 4, 'toaKem'); K.B(11, 3, 25, 1, 1, 2, 'thepXam'); K.P(11, 3, 27, 'thepXam', RAO); K.P(11, 3, 28, 'do', RAO); t(17, 1, 5, 5, 11, 'toaNau'); K.B(18, 2, 12, 3, 3, 2, 'thepXam'); t(1, 8, 5, 3, 7, 'toaNau'); K.B(2, 9, 8, 2, 1, 1, 'thepXam'); t(16, 8, 6, 3, 9, 'toaXam'); t(9, 9, 4, 2, 5, 'toaXam'); for (const x of [7, 14]) { K.P(x, 10, 1, 'goSoi', RAO); K.P(x, 10, 2, 'laSoi'); } } },
  maya: { neo: 'truoc', f(K, r) { for (let i = 0; i < 6; i++) K.B(i * 2, i * 2, i * 2, 25 - 4 * i, 25 - 4 * i, 2, (x, y, z) => (z === 1 && (x === 0 || y === 0 || x === 24 - 4 * i || y === 24 - 4 * i) ? 'gachMaya' : r() < 0.14 ? 'gachReu' : 'gachMaya')); K.T(9, 9, 12, 7, 7, 4, 'gachMaya'); K.B(11, 15, 12, 3, 1, 3, 'hocToi'); K.B(15, 11, 12, 1, 3, 3, 'hocToi'); K.B(8, 8, 16, 9, 9, 1, 'gachReu'); K.B(10, 10, 17, 5, 5, 1, 'gachMaya'); for (let i = 0; i < 12; i++) { K.B(10, 25 - i, 0, 5, 1, i + 1, (x) => (x === 0 || x === 4 ? 'gachReu' : 'caThachVien')); } for (const [x, y, z] of [[3, 22, 4], [20, 21, 4], [6, 18, 8]]) K.P(x, y, z, 'laRung'); } },
  chuaCuuThe: { neo: 'truoc', f(K, r) { K.S(0, 0, -1, 10, 8, 8, (x, y, z) => (z < 0 ? null : r() < 0.25 ? 'da' : 'coDat')); K.B(-2, -2, 7, 5, 5, 3, 'gachDa'); const t = 'caThach'; K.C(0, 0, 10, (z) => 1.6 - z * 0.05, 11, t); K.B(-8, 0, 18, 17, 1, 2, t); K.B(-6, 0, 17, 13, 1, 1, t); K.B(-9, 0, 18, 1, 1, 1, t); K.B(9, 0, 18, 1, 1, 1, t); K.B(-1, -1, 21, 3, 3, 3, t); K.P(-1, 1, 22, 'xam', [0.3, 0, 0.3, 0.8, 1.02, 0.6]); K.P(1, 1, 22, 'xam', [0.2, 0, 0.3, 0.7, 1.02, 0.6]); for (const [x, y] of [[-6, 4], [6, 3], [-3, 6]]) { K.B(x, y, 4, 1, 1, 2, 'goRung'); K.S(x, y, 6, 1.4, 1.4, 1, 'laRung'); } } },
  nhaHat: { neo: 'truoc', f(K) { K.B(-1, -1, 0, 31, 12, 2, 'datNungNau'); K.B(0, 0, 2, 29, 10, 1, 'datNungTrang'); const buom = (x0, y0, w, h) => { for (let z = 0; z < h; z++) { const u = z / h, q = (w / 2) * Math.sqrt(1 - u * u), dai = Math.round(h * 0.8 * (1 - u * 0.55)); for (let i = 0; i < dai; i++) for (let y = Math.ceil(-q); y <= q; y++) if (Math.abs(y) > q - 1.3 || z >= h - 1 || i === 0) K.P(x0 + Math.round(u * u * h * 0.35) + i * 1, y0 + y, 3 + z, i === 0 ? 'caThachVien' : 'trang'); } }; const v = (x, h, w) => { for (let i = 0; i < h; i++) { const c = Math.round(h * Math.sqrt(1 - (i / h) ** 2)); for (let y = -w; y <= w; y++) { const hz = Math.round(c * (1 - (Math.abs(y) / (w + 0.6)) ** 2)); for (let z = Math.max(0, hz - 3); z < hz; z++) K.P(x + i, 5 + y, 3 + z, 'trang'); if (i === 0) for (let z = 0; z < hz - 1; z++) K.P(x, 5 + y, 3 + z, 'kinhToi'); } } }; void buom; v(20, 7, 3); v(13, 10, 4); v(5, 13, 4); v(0, 8, 4); K.B(-1, 10, 1, 31, 1, 1, 'datNungTrang'); } },
  uluru: { neo: 'truoc', f(K, r) { K.S(0, 0, -2, 16, 8, 9.5, (x, y, z) => (z < 0 ? null : z % 3 === 2 ? 'datNungCam' : (x * 7 + 300) % 5 === 0 ? 'datNungDo' : 'catDaDo')); K.S(9, 1, -2, 9, 6, 7.5, (x, y, z) => (z < 0 ? null : z % 3 === 1 ? 'datNungCam' : 'catDaDo')); } },
  mesa: { neo: 'truoc', f(K, r) { const m = ['datNungDo', 'datNungDo', 'datNungCam', 'datNungCam', 'datNungVang', 'datNungCam', 'datNungTrang', 'datNungDo', 'datNungCam', 'datNungDo', 'datNungVang', 'datNungCam']; const g = [...Array(16)].map(() => 0.82 + r() * 0.36); for (let z = 0; z < 12; z++) { const R = z < 3 ? 7.5 - z : 4.6; for (let x = -8; x <= 8; x++) for (let y = -7; y <= 7; y++) { const a = ((Math.atan2(y, x) / Math.PI + 1) * 8) % 16; if (Math.hypot(x, y * 1.2) <= R * g[a | 0]) K.P(x, y, z, m[z]); } } } },
  moai: { neo: 'truoc', f(K) { const d = (x, y, h, t) => { K.B(x, y, 0, 3, 3, h, t); K.B(x, y + 1, h, 3, 2, 1, t); K.B(x, y + 3, h - 1, 3, 1, 1, t); K.B(x + 1, y + 3, h - 3, 1, 1, 2, t); K.P(x, y + 2, h - 2, 'daToi'); K.P(x + 2, y + 2, h - 2, 'daToi'); K.B(x, y + 3, h - 5, 3, 1, 1, t); K.P(x - 1, y + 1, h - 3, t); K.P(x + 3, y + 1, h - 3, t); }; d(0, 0, 9, 'da'); d(7, 1, 7, 'gachReu'); d(-7, 1, 8, 'da'); } },
  leuCo: { neo: 'truoc', f(K) { K.C(0, 0, 0, 3.4, 3, (x, y, z) => (x * x + y * y < 7 ? null : z === 2 ? 'do' : 'vanTrang')); K.B(0, 3, 0, 1, 1, 2, 'cam'); K.C(0, 0, 3, 3.4, 1, 'trang'); K.C(0, 0, 4, 2.2, 1, 'vanTrang'); K.C(0, 0, 5, 1, 1, 'xanh'); } },
  igloo: { neo: 'truoc', f(K) { K.S(0, 0, 0, 3.6, 3.6, 3.8, (x, y, z) => (z < 0 ? null : (x + y + z) % 2 ? 'tuyet' : 'bang')); K.B(-1, 3, 0, 3, 2, 3, 'tuyet'); K.B(0, 4, 0, 1, 1, 2, 'hocToi'); } },
  daHenge: { neo: 'truoc', f(K) { for (let i = 0; i < 5; i++) { const a = -Math.PI * (0.02 + i * 0.24), x = Math.round(Math.cos(a) * 7), y = Math.round(Math.sin(a) * 6); K.B(x, y, 0, 2, 1, 5, i % 2 ? 'daReu' : 'da'); if (i < 4) K.B(x - 2, y, 5, 5, 1, 1, 'da'); } K.B(-2, 1, 0, 2, 1, 4, 'da'); K.B(2, 1, 0, 2, 1, 4, 'daReu'); K.B(-2, 1, 4, 6, 1, 1, 'da'); K.B(6, 3, 0, 3, 1, 1, 'daReu'); } },
  // ─── Đá Úc ───
  daDoTo: { neo: 'truoc', f(K, r) { K.S(0, 0, -0.5, 4.3, 3, 5, (x, y, z, d) => (z < 0 || (d > 0.8 && r() < 0.3) ? null : z % 3 === 1 ? 'datNungCam' : 'catDaDo')); K.B(3, 1, 0, 2, 2, 2, 'datNungDo'); } },
  daDoVua: { f(K, r) { K.S(0, 0, -0.3, 2.3, 1.8, 3, (x, y, z) => (z < 0 ? null : r() < 0.3 ? 'datNungDo' : 'catDaDo')); } },
  daDoNho: { f(K) { K.B(0, 0, 0, 2, 1, 1, 'catDaDo'); K.P(0, 0, 1, 'datNungDo', [0, 0, 0, 1, 1, 0.5]); K.P(2, 1, 0, 'datNungDo', [0, 0, 0, 0.8, 0.8, 0.6]); } },
  // ─── Trên biển ───
  thuyenBuom: { bien: 1, f(K) { K.B(0, 0, 0, 11, 3, 1, 'vanTram'); K.B(-1, 0, 1, 13, 3, 1, 'vanThong'); K.B(-2, 1, 1, 1, 1, 1, 'vanThong'); K.T(-1, 0, 2, 13, 3, 1, 'vanSoi'); K.B(8, 0, 2, 4, 3, 2, 'vanSoi'); for (const [x, h] of [[2, 10], [7, 11]]) { K.B(x, 1, 2, 1, 1, h, 'goSoi'); K.B(x - 1, 2, 4, 1, 1, h - 4, 'trang'); K.B(x, 2, 4, 3, 1, h - 5, (a, b, z) => (z === 2 ? 'do' : 'trang')); } K.P(7, 1, 13, 'do', [0, 0.4, 0, 1.6, 0.6, 0.8]); } },
  caVoi: { bien: 1, f(K) { K.S(0, 0, 0, 6, 3, 3.4, (x, y, z) => (z < 0 ? null : 'xanh')); K.B(-5, 1, 0, 4, 2, 1, 'trang'); K.P(-4, 2, 1, 'trang', [0.2, 0, 0.2, 0.8, 1.02, 0.8]); K.B(6, 0, 0, 2, 1, 2, 'xanh'); K.B(8, 0, 2, 1, 1, 2, 'xanh'); K.B(8, -2, 4, 2, 5, 1, 'xanh'); K.B(-1, 0, 4, 1, 1, 2, 'mayTinh'); K.B(-3, 0, 6, 5, 1, 1, 'mayTinh'); } },
  nuiBangTroi: { bien: 1, f(K, r) { for (const [x, y, q, h] of [[0, 0, 4, 9], [5, 1, 3, 6], [-5, 1, 2.6, 4]]) for (let z = 0; z < h; z++) K.C(x, y, z, q * (1 - z / (h + 1)), 1, z > h * 0.45 ? 'tuyet' : r() < 0.4 ? 'bangDam' : 'bang'); } },
};

const coDeco = (g, h) => [[[3, 4, g], [5, 2, g], [10, 9, g], [12, 11, g]], [[4, 9, h], [11, 4, h]]];
/** Loại đất: m = màu mặt trên (chính, phụ, phụ), soc = màu rãnh ngang (ruộng), deco = chấm hoa / cỏ ở hai biến thể hiếm, vach = mặt đứng (lớp mặt, lớp sâu) */
const DAT = {
  cat: { m: ['#ecd495', '#e3c884', '#f3dfa8'], deco: coDeco('#d8bb73', '#c9ab62'), vach: [['lop', '#e2cd92', '#d3bc7e', '#c5ab69'], ['lop', '#d2b878', '#c4a968', '#b2965a']] },
  bien: { m: ['#f3e2b0', '#ebd8a0', '#f9ecc4'], deco: coDeco('#fff7df', '#e8b9a0'), vach: [['lop', '#e2cd92', '#d3bc7e', '#c5ab69'], ['lop', '#cdb378', '#bfa568', '#ad9258']] },
  xavan: { m: ['#c9b557', '#bda94b', '#d4c268'], deco: coDeco('#a8963a', '#e4d583'), vach: [['phu', '#c9b557', '#8a6242', '#775236'], ['nhieu', '#8a6242', '#775236', '#99704e']] },
  rung: { m: ['#4aa53c', '#419735', '#57b447'], deco: coDeco('#35832c', '#e8627e'), vach: [['phu', '#4aa53c', '#7a5638', '#69472d'], ['da', '#7f8a6c', '#94a27b', '#56604a']] },
  co: { m: ['#7cc24f', '#71b646', '#89cc5b'], deco: coDeco('#5ea53a', '#fff2a8'), vach: [['phu', '#7cc24f', '#8a6242', '#775236'], ['nhieu', '#8f9194', '#7f8184', '#9da0a3']] },
  au: { m: ['#64b45a', '#59a750', '#72c067'], deco: coDeco('#f4f4f4', '#ff7d8f'), vach: [['phu', '#64b45a', '#8a6242', '#775236'], ['da', '#8a8c8e', '#a2a4a6', '#5f6163']] },
  thu: { m: ['#b3a247', '#a5943d', '#c0b055'], deco: coDeco('#d9722c', '#c9482a'), vach: [['phu', '#b3a247', '#7e5a3a', '#6c4a2e'], ['nhieu', '#8f9194', '#7f8184', '#9da0a3']] },
  thao: { m: ['#a2c266', '#96b65a', '#aecd74'], deco: coDeco('#83a548', '#f7b7d0'), vach: [['phu', '#a2c266', '#a07a50', '#8d6942'], ['nhieu', '#a07a50', '#8d6942', '#b08a5e']] },
  ruong: { m: ['#8bc34a', '#7eb63f', '#99cf59'], soc: '#6aa534', deco: coDeco('#5f9a30', '#f6e27a'), vach: [['phu', '#8bc34a', '#7a5638', '#69472d'], ['nhieu', '#7a5638', '#69472d', '#8a6545']] },
  tuyet: { m: ['#f2f7fc', '#e4edf7', '#ffffff'], deco: coDeco('#d3e2f1', '#c3d8ec'), vach: [['phu', '#f4f9ff', '#8a8f98', '#7a7f88'], ['nhieu', '#80858e', '#70757e', '#90959e']] },
  bang: { m: ['#cfe5f8', '#bcd9f2', '#e2f1fd'], deco: coDeco('#a8cdee', '#ffffff'), vach: [['nhieu', '#b3d6f6', '#9cc7ee', '#cfe6fb'], ['nhieu', '#86b8ec', '#74a8e0', '#9cc7f2']] },
  nuiDa: { m: ['#a3a5a4', '#969897', '#b0b2b1'], deco: coDeco('#808281', '#7da35c'), vach: [['da', '#8a8c8e', '#a2a4a6', '#5f6163'], ['nhieu', '#7d7f82', '#6d6f72', '#8b8d90']] },
  hem: { m: ['#cf7d43', '#c27138', '#da8c53'], deco: coDeco('#b06330', '#e6b063'), vach: [['vachNgang', '#c4682f', '#d39a45'], ['vachNgang', '#a8472c', '#dcbfa6']] },
  uc: { m: ['#cf5f2b', '#c25523', '#da6e38'], deco: coDeco('#b04a1c', '#c9a74a'), vach: [['lop', '#c8652c', '#b85722', '#a34a1a'], ['min', '#a8472c', '#9a3e25']] },
  // Lục địa Gà: cỏ sẫm, chấm rất nhạt để gà, trứng, táo nổi rõ (đừng làm sáng lại)
  vuon: { m: ['#3d4f2f', '#394a2c', '#415433'], deco: coDeco('#4c6239', '#566a3f'), vach: [['phu', '#3d4f2f', '#5a4029', '#4d3622'], ['nhieu', '#5a4029', '#4d3622', '#654a31']] },
};

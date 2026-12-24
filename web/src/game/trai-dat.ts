// Hình các lục địa của bản đồ Trái Đất (chỉ dữ liệu + hình học, không đụng canvas).
// Mỗi vùng đất là một đa giác [kinh độ, vĩ độ] thật, vẽ tay đơn giản hoá, và có HAI bộ toạ độ:
//  - Quả cầu (lúc bay, `CAU_DIA`): mọi vùng dùng chung một phép chiếu trụ giữ diện tích (`kinhX` / `viY`) nên vị trí, hướng, diện tích đúng như Trái Đất thật.
//  - Mặt đất (lúc đi bộ, `LUC_DIA`, cũng là toạ độ thế giới của cả game): mỗi lục địa giữ nguyên hình nhưng phóng / thu riêng về độ rộng vừa chơi (`BO_CUC`).
// Đổi qua lại bằng `xuongDat()` / `lenCau()`; xe bay lái theo toạ độ quả cầu, chỗ dưới đất tính ra từ đó.
// Đường nối như Trái Đất thật: Âu – Á liền nhau ở Ural và Kavkaz, Á – Phi ở Sinai, Bắc Mỹ – Nam Mỹ ở Panama. Châu Úc và Lục địa Gà
// nằm riêng giữa biển: sang khối khác phải đi máy bay hoặc phi thuyền.

import { hyp } from './toan';
import type { Dat, TenHinh } from './khoi-hinh';

const RAD = Math.PI / 180;
/** Đơn vị thế giới mỗi độ kinh, bán kính Trái Đất tương ứng, toạ độ x của kinh tuyến 0 và y của xích đạo */
const DO = 140;
export const TD_R = DO / RAD;
const KINH_0 = 5200;
export const XICH_DAO = -3300;
/** Hệ số kéo dọc của phép chiếu (hình ít méo nhất quanh vĩ độ 37). Quá vĩ độ VI_CAT thì chiếu tiếp kiểu Mercator để hai cực còn chỗ (thần điện, Nam Cực) */
export const TD_K = 1.57;
const VI_CAT = 72;
const mercR = (s: number) => 0.5 * Math.log((1 + s) / (1 - s));
export const TD_SIN = Math.sin(VI_CAT * RAD);
export const TD_MERC = mercR(TD_SIN);
/** Kinh độ (độ) → x, vĩ độ (độ) → y trên bản đồ quả cầu */
const kinhX = (lon: number) => KINH_0 + lon * DO;
const viY = (lat: number) => {
  const s = Math.sin(Math.abs(lat) * RAD), g = s <= TD_SIN ? TD_K * s : TD_K * TD_SIN + mercR(s) - TD_MERC;
  return XICH_DAO - Math.sign(lat) * g * TD_R;
};
/** y quả cầu → vĩ độ (radian) */
export const yVi = (y: number) => {
  const g = (XICH_DAO - y) / TD_R, a = Math.abs(g), s = a / TD_K;
  return Math.sign(g) * (s <= TD_SIN ? Math.asin(s) : 2 * Math.atan(Math.exp(a - TD_K * TD_SIN + TD_MERC)) - Math.PI / 2);
};
/** Khung bản đồ quả cầu: ngang đúng 360 độ kinh, cắt giữa Thái Bình Dương (eo Bering) */
export const CAU = { x0: -18800, y0: -25200, x1: -18800 + 360 * DO, y1: 13600 };

export interface VungDat {
  ten: string;
  dat: Dat;
  /** Đa giác bờ (chưa cộng nhiễu) */
  da: [number, number][];
  /** Vùng khí hậu khác tô đè lên `dat` (đa giác, cắt theo bờ lúc vẽ) */
  vung: { dat: Dat; da: [number, number][] }[];
  x0: number; y0: number; x1: number; y1: number;
}

type Ll = [number, number];
interface Khai { ten: string; dat: Dat; da: Ll[]; vung?: { dat: Dat; da: Ll[] }[] }

/** Dải ngang giữa hai vĩ độ (cả chiều ngang), mép lượn nhẹ */
const dai = (a: number, b: number, lech = 3): Ll[] => {
  const t: Ll[] = [], d: Ll[] = [];
  for (let l = -190; l <= 190; l += 5) {
    t.push([l, Math.min(84, b + Math.sin(l * 0.21) * lech)]);
    d.push([l, Math.max(-84, a + Math.sin(l * 0.17 + 2) * lech)]);
  }
  return [...t, ...d.reverse()];
};

const KHAI: Khai[] = [
  { ten: 'Châu Á', dat: 'thao',
    da: [[68, 69], [73, 72], [82, 73], [100, 74.5], [113, 73.5], [130, 71.5], [150, 71.5], [168, 69.5], [180, 68], [186, 66], [179, 63], [168, 60.5], [163, 57], [157, 51.5], [155.5, 57.5],
      [150, 59.5], [142, 58.5], [136.5, 54.5], [141, 52], [138.5, 47], [131, 43], [129.5, 36], [126.5, 34.8], [125, 39.5], [120.5, 39.5], [122, 36.5], [120, 34], [122.5, 30], [117.5, 24], [111, 21],
      [106.5, 19.5], [109.5, 13], [105.5, 9], [101.5, 13], [101, 8], [104.5, 2], [101.5, 2.5], [97.5, 9], [97, 16.5], [94, 18], [91, 22], [87, 21], [81, 15.5], [80, 10.5], [77.5, 8], [73.5, 16], [72, 20.5],
      [66, 25], [57.5, 26], [51.5, 29], [50.5, 25.5], [56, 24], [59, 21.5], [54, 16.5], [45, 13.4], [43.3, 15], [40.5, 20.5], [36.5, 26.5], [35, 29.5], [34.5, 31.4], [35.5, 36.2], [27.5, 36.5], [27, 39.8], [35, 41.8], [42, 41],
      [48.5, 38.5], [53.5, 37.5], [54, 43], [53.5, 47], [58, 51.5], [59.5, 60], [60, 68]],
    vung: [{ dat: 'cat', da: [[25, 10], [60, 10], [62, 36], [60, 47], [45, 47], [25, 44]] }, { dat: 'hem', da: [[82, 37], [95, 36.5], [112, 41], [113, 45.5], [98, 47], [82, 42.5]] },
      { dat: 'ruong', da: [[100, 24], [104, 36], [118, 39], [126, 34], [126, 18], [104, 17]] }, { dat: 'ruong', da: [[70, 24], [90, 27], [90, 19], [78, 14], [70, 15]] },
      { dat: 'rung', da: [[92, 0], [125, 0], [125, 19], [104, 24], [90, 26]] }, { dat: 'tuyet', da: dai(62, 84) }, { dat: 'nuiDa', da: [[74, 33], [86, 28.5], [97, 29], [99, 33], [88, 35.5], [77, 36.5]] }] },
  { ten: 'Châu Phi', dat: 'xavan',
    da: [[-6, 34.8], [3, 36.5], [10, 37], [11.5, 33.5], [20, 31], [23.5, 32], [29, 31], [32, 31.5], [34.5, 31.4], [35, 29.5], [34, 27.5], [35.7, 24], [37, 21], [39, 15.5], [42.7, 11.5], [48.5, 10.8], [47, 6], [41, -2], [39.5, -7], [40.5, -14.5], [35.5, -21],
      [35, -24.5], [32, -28.5], [27, -33.8], [19, -34.6], [15, -26.5], [12.5, -17], [13.5, -9], [9.5, -1], [9.5, 4], [4, 6.3], [-4, 5.2], [-8, 4.5], [-13, 8.5], [-17, 14.5], [-16, 21], [-10, 29]],
    vung: [{ dat: 'cat', da: dai(15.5, 45, 1.2) }, { dat: 'rung', da: [[8, 7], [18, 7.5], [29, 4], [30, -4], [20, -7], [8, -6]] }, { dat: 'cat', da: [[10, -19], [21, -20], [22, -29], [12, -31]] }] },
  { ten: 'Nam Mỹ', dat: 'rung',
    da: [[-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -5.5], [-35, -9], [-39, -14], [-40.5, -21], [-48, -26], [-53, -33], [-57.5, -36.5], [-62, -39.5], [-64.5, -43], [-66, -47],
      [-67.5, -51], [-66, -54.5], [-71, -54], [-75, -49], [-73.5, -40], [-71.5, -30], [-70.5, -18], [-76, -14], [-81, -5.5], [-80, 0], [-77.5, 4]],
    vung: [{ dat: 'co', da: [[-70, -21], [-40, -19], [-40, -46], [-70, -44]] }, { dat: 'nuiDa', da: [[-90, 2], [-77.5, 1], [-73, -12], [-66.5, -20], [-69, -35], [-90, -36]] }, { dat: 'bang', da: dai(-70, -47, 1) }] },
  { ten: 'Bắc Mỹ', dat: 'thu',
    da: [[-165, 68], [-156, 71], [-141, 70], [-128, 70], [-115, 69], [-102, 70], [-92, 71], [-86, 68], [-93, 62], [-93, 58], [-86, 55.5], [-81.5, 51.5], [-78.5, 54.5], [-78, 61], [-70, 60.5], [-64, 60],
      [-60, 55], [-55.5, 52], [-60, 48.5], [-65, 48.5], [-63.5, 45], [-70, 43], [-74, 40], [-76, 36], [-81, 31.5], [-79.5, 25.3], [-82, 25.8], [-84, 30], [-90, 29.5], [-97, 28], [-97.5, 22], [-94.5, 18.5],
      [-91, 19], [-90, 21.5], [-86.5, 21.3], [-88, 16.5], [-83.5, 15], [-82.5, 10], [-86, 11], [-92, 14], [-97, 16], [-105, 19.5], [-110, 25.5], [-114, 29], [-118, 33.5], [-122.5, 37.5], [-124.5, 42],
      [-124.5, 47.5], [-131, 54.5], [-140, 59.5], [-150, 60], [-157, 57], [-164, 54.5], [-160, 59], [-166, 61.5], [-162, 65]],
    vung: [{ dat: 'hem', da: [[-122, 41], [-104, 42], [-98, 31], [-99, 17], [-125, 17], [-125, 34]] }, { dat: 'rung', da: [[-99, 20], [-90, 18], [-80, 22], [-80, 6], [-99, 6]] }, { dat: 'tuyet', da: dai(57, 84) }] },
  { ten: 'Châu Âu', dat: 'au',
    da: [[-9.5, 43.3], [-2, 43.6], [-1.5, 46], [-4.8, 48.4], [2, 51], [8, 54], [8, 57.5], [11, 57.5], [11, 54.6], [19, 55], [23.5, 58.5], [30, 60.5], [23.5, 61.5], [24, 65], [20, 64], [17.5, 60.5], [16.5, 56.5],
      [13, 56], [11, 59], [6, 58.3], [5, 62], [13, 66.5], [20, 70], [28, 71], [40, 68], [50, 68.5], [61, 69], [61, 60], [59.5, 52], [52, 47.5], [47.5, 42.5], [40, 44.5], [34, 46], [28.5, 44], [27, 41],
      [23.5, 40], [23, 37], [21, 37.5], [19, 42], [14, 45.3], [18.3, 40.4], [16, 38], [10.5, 43], [4, 43.3], [-0.5, 39], [-2, 37.2], [-9.3, 37.5]],
    vung: [{ dat: 'tuyet', da: dai(63, 84, 1.5) }, { dat: 'nuiDa', da: [[5.5, 45], [10, 45.6], [16.5, 46.2], [16, 48.6], [8, 48.3], [5.5, 47]] }] },
  { ten: 'Châu Úc', dat: 'uc',
    da: [[113.5, -22], [114.5, -34.5], [118.5, -35.2], [124, -33.3], [131, -31.8], [136, -34.8], [140, -38], [146, -39], [150.5, -37.5], [153.3, -31], [153, -25], [147, -19.5], [142.8, -11.5], [140, -17], [136, -15.8],
      [136, -12], [131, -11.8], [128.5, -15], [122, -18]],
    vung: [{ dat: 'co', da: [[144, -42], [156, -42], [156, -8], [147, -16], [149, -26], [146, -34]] }, { dat: 'co', da: [[110, -30], [117, -31], [120, -37], [110, -37]] }] },
  // Ai Cập: đúng chỗ thật ở đông bắc châu Phi (cả bán đảo Sinai), bờ biển trùng bờ châu Phi; nới sang tây / nam cho đủ chỗ 4 công trình và các cổng dịch chuyển
  { ten: 'Ai Cập', dat: 'cat',
    da: [[16.5, 32], [20, 31], [23.5, 32], [29, 31], [32, 31.5], [34.5, 31.4], [35, 29.5], [34, 27.5], [35.7, 24], [37, 21], [38.2, 17.5], [16.5, 17.5]] },
  // Đảo nhỏ, chỉ để đẹp (đi máy bay tới được), không nối với lục địa nào
  { ten: 'Đảo Anh', dat: 'au', da: [[-5.5, 50.2], [1, 51.2], [0.5, 53], [-2, 56], [-2, 58], [-5.5, 58.5], [-5, 55], [-3, 53.5], [-5, 52]] },
  { ten: 'Madagascar', dat: 'xavan', da: [[49, -12], [50.5, -16], [47.5, -25], [44, -25], [43.5, -21], [44.5, -16.5]] },
  { ten: 'Nhật Bản', dat: 'ruong', da: [[130.5, 31.5], [135, 33.6], [141.5, 34.8], [142.5, 39.5], [145.5, 43.3], [141.8, 45.3], [139.5, 41], [136, 37.2], [131, 34.5]] },
  { ten: 'Sumatra', dat: 'rung', da: [[95.5, 5.5], [98.5, 4], [106, -3], [105.5, -6], [102, -4], [97, 2]] },
  { ten: 'Borneo', dat: 'rung', da: [[109, 1.5], [113, 3.5], [117, 7], [119, 5], [117.5, 1], [116, -4], [110.5, -3]] },
  { ten: 'New Guinea', dat: 'rung', da: [[131, -0.8], [135, -3], [141, -2.6], [147, -6], [150, -10.5], [146, -8.5], [141, -9], [138, -8], [133, -4]] },
  { ten: 'New Zealand', dat: 'co', da: [[173, -34.5], [178.5, -37.7], [176, -41.3], [172.5, -43.8], [170.5, -46], [167, -46], [171, -42.5], [174, -39.5]] },
  { ten: 'Nam Cực', dat: 'bang',
    da: [[-150, -77], [-135, -74.5], [-115, -73.5], [-100, -72], [-80, -72.5], [-68, -69], [-63, -64.5], [-57, -63.5], [-61, -68], [-61, -73.5], [-50, -77], [-35, -77], [-20, -73], [-8, -70.5], [12, -69.5], [30, -69], [40, -69], [52, -66.5],
      [68, -68], [78, -69], [90, -66.5], [110, -66], [130, -66], [145, -67], [160, -70], [168, -73], [164, -77.5], [160, -78], [-150, -78]] },
];

/** Bố cục mặt đất: phóng / thu lục địa `tl` lần, điểm neo (kinh, vĩ độ) đặt ở (x, y) thế giới. Độ rộng như map đảo cũ: châu Á ≈ 1,5 lần khung vườn gà (6400²),
 *  các lục địa khác ≈ 2/3; châu Phi rộng hơn một chút vì Ai Cập chiếm góc đông bắc. Hướng giữa các lục địa vẫn như Trái Đất thật */
interface BoCuc { tl: number; lon: number; lat: number; x: number; y: number }
const BO_CUC: Record<string, BoCuc> = {
  'Châu Á': { tl: 0.7625, lon: 90, lat: 45, x: 19122, y: -8428 },
  'Châu Phi': { tl: 0.67, lon: 16.5, lat: 17.5, x: 8042, y: -3860 },
  'Nam Mỹ': { tl: 0.784, lon: -60, lat: -15, x: -4045, y: 1040 },
  'Bắc Mỹ': { tl: 0.7246, lon: -100, lat: 45, x: -8174, y: -8984 },
  'Châu Âu': { tl: 1.057, lon: 25, lat: 50, x: 10105, y: -10092 },
  'Châu Úc': { tl: 1.18, lon: 135, lat: -25, x: 25052, y: 4794 },
  // Ai Cập giữ cỡ riêng cho đủ chỗ 4 công trình và các cổng dịch chuyển, neo ở góc tây nam nên liền với châu Phi
  'Ai Cập': { tl: 1, lon: 16.5, lat: 17.5, x: 8042, y: -3860 },
  'Nam Cực': { tl: 0.35, lon: 0, lat: -70, x: 15350, y: 9900 },
};
/** Đảo nhỏ đi theo lục địa gần nó */
const THEO: Record<string, string> = { 'Đảo Anh': 'Châu Âu', Madagascar: 'Châu Phi', 'Nhật Bản': 'Châu Á', Sumatra: 'Châu Á', Borneo: 'Châu Á', 'New Guinea': 'Châu Á', 'New Zealand': 'Châu Úc' };
/** Phép đổi quả cầu → mặt đất của một vùng: đất = cầu × tl + (dx, dy) */
interface Doi { tl: number; dx: number; dy: number }
const doiCua = (ten: string): Doi => {
  const b = BO_CUC[THEO[ten] ?? ten]!;
  return { tl: b.tl, dx: b.x - kinhX(b.lon) * b.tl, dy: b.y - viY(b.lat) * b.tl };
};
/** Kinh, vĩ độ → mặt đất, theo phép đổi của vùng `ten` */
export const datLl = (ten: string, lon: number, lat: number) => {
  const d = doiCua(ten);
  return { x: Math.round(kinhX(lon) * d.tl + d.dx), y: Math.round(viY(lat) * d.tl + d.dy) };
};
const dungVung = (k: Khai, d: Doi): VungDat => {
  const ch = (ds: Ll[]) => ds.map(([l, v]): [number, number] => [Math.round(kinhX(l) * d.tl + d.dx), Math.round(viY(v) * d.tl + d.dy)]);
  const da = ch(k.da), xs = da.map((p) => p[0]), ys = da.map((p) => p[1]);
  return { ten: k.ten, dat: k.dat, da, vung: (k.vung ?? []).map((v) => ({ dat: v.dat, da: ch(v.da) })), x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
};
const DOI = KHAI.map((k) => doiCua(k.ten));
/** Các vùng trên mặt đất (toạ độ thế giới) */
export const LUC_DIA: VungDat[] = KHAI.map((k, i) => dungVung(k, DOI[i]!));
/** Các vùng trên quả cầu, cùng chỉ số với LUC_DIA */
export const CAU_DIA: VungDat[] = KHAI.map((k) => dungVung(k, { tl: 1, dx: 0, dy: 0 }));
/** Chỉ số châu Úc (núi đá của bóng ma Goku) trong LUC_DIA; 0..4 là 5 đảo Cell */
export const UC = 5;
/** Chỉ số Ai Cập (nằm trong châu Phi, góc đông bắc; vùng riêng của mê cung bom, không có Cell) trong LUC_DIA */
export const AC = 6;

/** Khoảng cách có dấu tới bờ vùng `v` (dương = trong đất). Chắc chắn nhỏ hơn `san` thì trả luôn cận trên cho nhanh */
export function sauVung(v: VungDat, x: number, y: number, san = -Infinity): number {
  const bx = Math.max(v.x0 - x, 0, x - v.x1), by = Math.max(v.y0 - y, 0, y - v.y1);
  if (bx > 0 || by > 0) {
    const xa = -hyp(bx, by);
    if (xa < san) return xa;
  }
  const d = v.da;
  let m = Infinity, vao = false;
  for (let i = 0, j = d.length - 1; i < d.length; j = i++) {
    const ax = d[j]![0], ay = d[j]![1], cx = d[i]![0], cy = d[i]![1];
    const vx = cx - ax, vy = cy - ay;
    if (ay > y !== cy > y && x < (vx * (y - ay)) / vy + ax) vao = !vao;
    let t = ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = x - ax - vx * t, ey = y - ay - vy * t;
    const e = ex * ex + ey * ey;
    if (e < m) m = e;
  }
  return vao ? Math.sqrt(m) : -Math.sqrt(m);
}

/** Tâm vùng (điểm trong đất xa bờ nhất, ưu tiên gần giữa hình) và bán kính tương đương √(diện tích / π) */
export function tamVung(v: VungDat): { x: number; y: number; r: number } {
  let s = 0, gx = 0, gy = 0;
  v.da.forEach(([ax, ay], i) => {
    const [bx, by] = v.da[(i + 1) % v.da.length]!;
    const c = ax * by - bx * ay;
    s += c; gx += (ax + bx) * c; gy += (ay + by) * c;
  });
  gx /= 3 * s; gy /= 3 * s;
  let tot = -Infinity, x = gx, y = gy;
  for (let px = v.x0; px <= v.x1; px += 200) for (let py = v.y0; py <= v.y1; py += 200) {
    const d = sauVung(v, px, py) - hyp(px - gx, py - gy) * 0.35;
    if (d > tot) { tot = d; x = px; y = py; }
  }
  return { x, y, r: Math.sqrt(Math.abs(s) / 2 / Math.PI) };
}

/** Đường đất nối các vùng (các điểm giữa đường, hai đầu lấn vào đất): chỉ những chỗ Trái Đất thật có nối */
export const DUONG_NOI: [number, number][][] = ([
  [['Ai Cập', 33.2, 29.4], ['Ai Cập', 34.6, 30.2], ['Châu Á', 35.2, 31], ['Châu Á', 37.2, 31.3]], // Phi – Á: bán đảo Sinai
  [['Bắc Mỹ', -84.5, 11.2], ['Bắc Mỹ', -82.8, 10.2], ['Nam Mỹ', -77.2, 7.6], ['Nam Mỹ', -75, 6]], // Bắc Mỹ – Nam Mỹ: eo Panama
  [['Châu Âu', 58, 64], ['Châu Á', 64, 62.5]], [['Châu Âu', 57.5, 55], ['Châu Á', 63, 55]], // Âu – Á: dãy Ural
  [['Châu Âu', 42.5, 45.5], ['Châu Âu', 44.5, 43.4], ['Châu Á', 44.5, 40.5], ['Châu Á', 46, 38]], // Âu – Á: dãy Kavkaz giữa Biển Đen và biển Caspi
] as [string, number, number][][]).map((d) => d.map(([ten, lon, lat]): [number, number] => { const p = datLl(ten, lon, lat); return [p.x, p.y]; }));
/** Các chỗ nối đó trên quả cầu */
export const DUONG_CAU: [number, number][][] = ([
  [[32.5, 30], [34.5, 30.2], [37, 31]],
  [[-84.5, 10.8], [-81, 8.6], [-78, 8.4], [-75.5, 6.5]],
  [[60.5, 67.5], [60.2, 60], [58.7, 52], [53.5, 48.5]],
  [[41.5, 45.5], [44, 42.5], [45, 39.5]],
] as Ll[][]).map((d) => d.map(([l, v]): [number, number] => [kinhX(l), viY(v)]));

/** Hai vùng tròn nằm riêng giữa biển, cùng cỡ trên quả cầu và mặt đất: Lục địa Gà (cùng một chỗ ở cả hai bản đồ) và vùng an toàn quanh Đảo Sinh Tồn */
export const ST_CAU = { x: 16500, y: 2700 };
export const ST_DAT = { x: 16300, y: 3700 };
const TRON = [
  { cx: 3200, cy: 3200, x: 3200, y: 3200, r: 3250 },
  { cx: ST_CAU.x, cy: ST_CAU.y, x: ST_DAT.x, y: ST_DAT.y, r: 3800 },
];
/** Ai Cập nằm trong châu Phi nên phải xét trước */
const THU_TU = [6, ...KHAI.map((_, i) => i).filter((i) => i !== 6)];
/** Đổi toạ độ: trong vùng nào thì đúng phép đổi của vùng đó, giữa biển thì pha các vùng theo độ gần (1 / khoảng cách²). `tl` = tỉ lệ mặt đất / quả cầu ở đó */
function doi(x: number, y: number, len: boolean): { x: number; y: number; tl: number } {
  let sx = 0, sy = 0, sw = 0, st = 0;
  const cong = (w: number, tx: number, ty: number, tl: number) => { sx += tx * w; sy += ty * w; st += tl * w; sw += w; };
  for (const t of TRON) {
    const ax = len ? t.x : t.cx, ay = len ? t.y : t.cy, tx = x - ax + (len ? t.cx : t.x), ty = y - ay + (len ? t.cy : t.y), d = hyp(x - ax, y - ay) - t.r;
    if (d <= 0) return { x: tx, y: ty, tl: 1 };
    cong(1 / (d * d), tx, ty, 1);
  }
  for (const i of THU_TU) {
    const q = DOI[i]!, d = -sauVung((len ? LUC_DIA : CAU_DIA)[i]!, x, y);
    const tx = len ? (x - q.dx) / q.tl : x * q.tl + q.dx, ty = len ? (y - q.dy) / q.tl : y * q.tl + q.dy;
    if (d <= 0) return { x: tx, y: ty, tl: q.tl };
    cong(1 / (d * d), tx, ty, q.tl);
  }
  return { x: sx / sw, y: sy / sw, tl: st / sw };
}
/** Điểm trên quả cầu → chỗ dưới mặt đất */
export const xuongDat = (x: number, y: number) => doi(x, y, false);
/** Điểm trên mặt đất → chỗ trên quả cầu */
export const lenCau = (x: number, y: number) => doi(x, y, true);

/** Điểm nằm trong đa giác */
export function trongDaGiac(d: [number, number][], x: number, y: number): boolean {
  let vao = false;
  for (let i = 0, j = d.length - 1; i < d.length; j = i++) {
    const [ax, ay] = d[j]!, [bx, by] = d[i]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) vao = !vao;
  }
  return vao;
}
/** Loại đất tại (x, y) trong vùng `v` (vùng khí hậu khai sau đè lên vùng khai trước, như lúc vẽ) */
export function datTai(v: VungDat, x: number, y: number): Dat {
  let dat = v.dat;
  for (const u of v.vung) if (trongDaGiac(u.da, x, y)) dat = u.dat;
  return dat;
}

/** Công trình / kỳ quan: đặt theo kinh, vĩ độ của vùng `ten` (không cản đường, trúng chưởng thì vỡ) */
const KY: [string, TenHinh, number, number][] = [
  // Ai Cập chỉ có đúng 4 công trình này, không cây cối / vật nhỏ nào khác
  ['Ai Cập', 'kimTuCua', 27.6, 27.5], ['Ai Cập', 'kimTuThap', 23.6, 24.3], ['Ai Cập', 'obelisk', 30, 24.2], ['Ai Cập', 'nhanSu', 31.5, 22.8],
  ['Châu Phi', 'baobab', 31, -18], ['Châu Phi', 'baobab', 19, -13],
  ['Châu Á', 'chuaMotCot', 105.5, 21.3], ['Châu Á', 'truongThanh', 104, 36], ['Châu Á', 'taj', 78, 26], ['Châu Á', 'chuaThap', 115, 31], ['Châu Á', 'leuCo', 95, 52.5], ['Châu Á', 'leuCo', 102.5, 50.5],
  ['Châu Á', 'leuCo', 72, 50], ['Châu Á', 'igloo', 140, 68], ['Châu Á', 'igloo', 95, 70],
  ['Châu Âu', 'eiffel', 2.6, 48], ['Châu Âu', 'coiXayGio', 9.5, 52], ['Châu Âu', 'coiXayGio', 23, 53.5], ['Châu Âu', 'dauTruong', 12, 43.4], ['Châu Âu', 'acropolis', 22, 41], ['Châu Âu', 'vuongMien', 37.6, 56], ['Châu Âu', 'coiXayGio', -4, 39.5],
  ['Đảo Anh', 'dongHo', -1.8, 54], ['Đảo Anh', 'daHenge', -3, 51.3],
  ['Bắc Mỹ', 'nuThan', -74.5, 41.3], ['Bắc Mỹ', 'nhaChocTroi', -87, 42], ['Bắc Mỹ', 'mesa', -116, 38.5], ['Bắc Mỹ', 'mesa', -105, 38], ['Bắc Mỹ', 'mesa', -106.5, 30.5], ['Bắc Mỹ', 'maya', -101.6, 20.5], ['Bắc Mỹ', 'igloo', -110, 65], ['Bắc Mỹ', 'igloo', -145, 65],
  ['Nam Mỹ', 'chuaCuuThe', -44.5, -21.5], ['Nam Mỹ', 'maya', -71, -12.5], ['Nam Mỹ', 'moai', -68.5, -29],
  ['Châu Úc', 'uluru', 131, -23.5], ['Châu Úc', 'nhaHat', 148, -33.2],
  ['Nhật Bản', 'phuSi', 137.2, 36],
];
export const KY_QUAN: { hinh: TenHinh; x: number; y: number }[] = KY.map(([ten, hinh, lon, lat]) => ({ hinh, ...datLl(ten, lon, lat) }));
/** Kim tự tháp có cửa: lối vào mê cung bom (đứng trước cửa là vào) */
export const KIM_TU_CUA = KY_QUAN.find((k) => k.hinh === 'kimTuCua')!;
/** Đồi Acropolis ở Hy Lạp: cổng ở chân đồi là lối vào thần điện */
export const DOI_ACRO = KY_QUAN.find((k) => k.hinh === 'acropolis')!;
/** Làng mạc: nhà đúng kiểu từng vùng quây quanh một điểm, kèm ruộng / vật nhỏ xen giữa */
export const LANG: { nha: TenHinh; phu: TenHinh[]; so: number; x: number; y: number }[] = ([
  ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 4, 5, 12], ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 4, 28, 8], ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 3, 22, -25],
  ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua', 'ruongLua'], 5, 113, 26], ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua'], 3, 104, 16], ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua'], 3, 121, 46], ['Châu Á', 'nhaTuyet', ['luongTuyet', 'nguoiTuyet'], 3, 118, 66], ['Châu Á', 'nhaA', ['ruongLua', 'bui'], 3, 84, 24.5],
  ['Nhật Bản', 'nhaA', ['ruongLua'], 2, 142.4, 42.8],
  ['Châu Âu', 'nhaAu', ['luaMach', 'tulip', 'tulip'], 5, 17, 50], ['Châu Âu', 'nhaAu', ['luaMach', 'tulip'], 4, 31, 51], ['Châu Âu', 'nhaAu', ['luaMach', 'bui'], 3, -4, 41.5], ['Châu Âu', 'nhaTuyet', ['nguoiTuyet', 'luongTuyet'], 3, 45, 65],
  ['Bắc Mỹ', 'nhaBac', ['biNgoRuong', 'luaMach', 'hangRao'], 5, -98, 42], ['Bắc Mỹ', 'nhaBac', ['biNgoRuong', 'hangRao'], 3, -112, 51], ['Bắc Mỹ', 'nhaTuyet', ['nguoiTuyet', 'luongTuyet'], 3, -103, 63],
  ['Nam Mỹ', 'nhaNam', ['duongXi', 'hoa'], 5, -61, -5], ['Nam Mỹ', 'nhaNam', ['luaMach', 'bui'], 3, -58, -29],
  ['Châu Úc', 'nhaUc', ['rom', 'hangRao'], 4, 143, -28], ['Châu Úc', 'nhaUc', ['coKho', 'rom'], 3, 119, -30],
] as [string, TenHinh, TenHinh[], number, number, number][]).map(([ten, nha, phu, so, lon, lat]) => ({ nha, phu, so, ...datLl(ten, lon, lat) }));
/** Vật trên biển (thuyền, cá voi) và chim cánh cụt ở Nam Cực, theo kinh, vĩ độ trên quả cầu */
export const TREN_BIEN: { hinh: TenHinh; x: number; y: number }[] = ([
  ['thuyenBuom', -40, 5], ['thuyenBuom', -30, 30], ['thuyenBuom', 18, 34.7], ['thuyenBuom', 62, 14], ['thuyenBuom', 114, 15], ['thuyenBuom', -115, 10], ['thuyenBuom', 155, 25],
  ['caVoi', -50, 40], ['caVoi', -25, 5], ['caVoi', 42, -42], ['caVoi', 165, 30], ['caVoi', -100, -25], ['caVoi', 10, -48], ['caVoi', 105, -45],
  ['chimCanhCut', -100, -74.5], ['chimCanhCut', -20, -76], ['chimCanhCut', 15, -73], ['chimCanhCut', 70, -72], ['chimCanhCut', 120, -70],
] as [TenHinh, number, number][]).map(([hinh, lon, lat]) => { const p = xuongDat(kinhX(lon), viY(lat)); return { hinh, x: Math.round(p.x), y: Math.round(p.y) }; });

/** Cây cối / vật nhỏ theo loại đất: `cay` đổ được khi trúng đòn (đấm, đá, chưởng), `vat` chỉ chưởng mới phá */
export const THAM_THUC: Record<Dat, { cay: TenHinh[]; vat: TenHinh[] }> = {
  cat: { cay: ['co'], vat: ['xuongRong', 'xuongRong', 'coKho'] },
  bien: { cay: ['co'], vat: ['daCuoi', 'coKho'] },
  xavan: { cay: ['keo', 'keo', 'baobab'], vat: ['coKho', 'coKho', 'daCuoi'] },
  rung: { cay: ['rung', 'rung', 'co'], vat: ['duongXi', 'duongXi', 'hoa', 'bui'] },
  co: { cay: ['soi', 'soiTo'], vat: ['hoa', 'coXanh', 'bui'] },
  au: { cay: ['soi', 'soiTo', 'thong'], vat: ['hoa', 'buiHoa', 'tulip', 'coXanh'] },
  thu: { cay: ['phong', 'phong', 'phongVang', 'thong'], vat: ['namDo', 'coKho', 'biNgoRuong', 'bui'] },
  thao: { cay: ['dao', 'dao', 'thong', 'soi'], vat: ['hoa', 'coXanh', 'buiHoa'] },
  ruong: { cay: ['trucTre', 'trucTre', 'dao'], vat: ['ruongLua', 'coXanh', 'hoa'] },
  tuyet: { cay: ['thongTuyet', 'thongTuyet'], vat: ['luongTuyet', 'nguoiTuyet', 'daCuoi'] },
  bang: { cay: ['tangBang'], vat: ['luongTuyet', 'chimCanhCut'] },
  nuiDa: { cay: ['thong'], vat: ['daCuoi', 'daCuoi', 'coXanh'] },
  hem: { cay: ['keo'], vat: ['xuongRong', 'daDoVua', 'daDoNho', 'coKho'] },
  uc: { cay: ['bachDan', 'bachDan', 'keo'], vat: ['daDoTo', 'daDoVua', 'daDoNho', 'coKho', 'coKho'] },
  vuon: { cay: ['tao'], vat: ['hoa'] },
};

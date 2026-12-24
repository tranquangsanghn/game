// Hình các lục địa của bản đồ Trái Đất (chỉ dữ liệu + hình học, không đụng canvas).
// Mỗi vùng đất là một đa giác [kinh độ, vĩ độ] vẽ tay đơn giản hoá, chiếu Mercator rồi đặt vào thế giới theo `X` / `Y` riêng
// (không đúng tỉ lệ thật: Đại Tây Dương nới rộng cho vừa vườn gà + mê cung bom, châu Úc phóng to, châu Á thu nhỏ).
// Vòng đi bộ: Á (0) → Phi (1) → Nam Mỹ (2) → Bắc Mỹ (3) → Âu (4) → Á; châu Úc (5) nối từ Đông Nam Á.

import { hyp } from './toan';
import type { TenHinh } from './trai-dat-hinh';

/** Vĩ độ → toạ độ Mercator (tính bằng độ ở xích đạo) */
export const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;

/** Loại đất (chọn mẫu nền, cây cối) */
export type Dat = 'cat' | 'xavan' | 'rung' | 'co' | 'tuyet' | 'thao' | 'hem' | 'uc';

export interface VungDat {
  ten: string;
  dat: Dat;
  /** Đa giác bờ theo toạ độ thế giới (chưa cộng nhiễu) */
  da: [number, number][];
  /** Vùng khí hậu khác tô đè lên `dat` (đa giác thế giới, cắt theo bờ lúc vẽ) */
  vung: { dat: Dat; da: [number, number][] }[];
  x0: number; y0: number; x1: number; y1: number;
}

type Ll = [number, number];
interface Khai { ten: string; dat: Dat; X: (lon: number) => number; Y: (m: number) => number; da: Ll[]; vung?: { dat: Dat; da: Ll[] }[] }

// Phép đặt từng khối vào thế giới
const phiX = (l: number) => 10700 + l * 110, phiY = (m: number) => 8700 - m * 120;
const auX = phiX, auY = (m: number) => 7800 - m * 120;
const aX = (l: number) => 15780 + (l - 38) * 96.8, aY = (m: number) => 4920 - (m - 31.5) * 105.6;
const nmX = (l: number) => 1200 + (l + 35) * 121, nmY = (m: number) => 8700 - m * 132;
const bmX = (l: number) => -4400 + (l + 80) * 85, bmY = (m: number) => 8000 - m * 100;
const ucX = (l: number) => 24900 + (l - 113) * 165, ucY = (m: number) => 10700 - (m + 11) * 150;
const glX = (l: number) => 1700 + (l + 43) * 85, glY = (m: number) => -3100 - (m - 75.5) * 70;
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
  { ten: 'Châu Á', dat: 'thao', X: aX, Y: aY,
    da: [[62, 68], [73, 72], [82, 73], [100, 74.5], [113, 73.5], [130, 71.5], [150, 71.5], [168, 69.5], [178, 67.5], [178, 63.5], [168, 60.5], [163, 57], [157, 51.5], [155.5, 57.5],
      [150, 59.5], [142, 58.5], [136.5, 54.5], [141, 52], [138.5, 47], [131, 43], [129.5, 36], [126.5, 34.8], [125, 39.5], [120.5, 39.5], [122, 36.5], [120, 34], [122.5, 30], [117.5, 24], [111, 21],
      [106.5, 19.5], [109.5, 13], [105.5, 9], [101.5, 13], [101, 8], [104.5, 2], [101.5, 2.5], [97.5, 9], [97, 16.5], [93, 18.5], [91, 22], [87, 21], [81, 15.5], [80, 10.5], [77.5, 8], [73.5, 16], [72, 20.5],
      [66, 25], [57.5, 26], [51.5, 29], [50.5, 25.5], [56, 24], [59, 21.5], [54, 16.5], [46, 13.5], [43, 15], [40, 20.5], [35.5, 27.5], [34, 31.5], [35.5, 36.2], [27.5, 36.5], [27, 39.8], [35, 41.8], [42, 41],
      [48.5, 38.5], [53.5, 37.5], [54, 43], [54, 47.5], [61, 51.5], [62.5, 60]],
    vung: [{ dat: 'cat', da: [[25, 10], [60, 10], [62, 36], [60, 47], [45, 47], [25, 44]] }, { dat: 'cat', da: [[82, 37], [95, 36.5], [112, 41], [113, 45.5], [98, 47], [82, 42.5]] },
      { dat: 'rung', da: [[92, 0], [125, 0], [125, 25], [104, 28], [90, 26]] }, { dat: 'tuyet', da: dai(62, 84) }, { dat: 'tuyet', da: [[74, 33], [86, 28.5], [97, 29], [99, 33], [88, 35.5], [77, 36.5]] }] },
  { ten: 'Châu Phi', dat: 'xavan', X: phiX, Y: phiY,
    da: [[-6, 35.3], [3, 37], [10, 37], [11.5, 33.5], [20, 31], [24, 32], [32, 31], [35, 27], [37.3, 21], [39.5, 15], [43, 11.3], [48.5, 10.8], [47, 6], [41, -2], [39.5, -7], [40.5, -14.5], [35.5, -21],
      [35, -24.5], [32, -28.5], [27, -33.8], [19, -34.6], [15, -26.5], [12.5, -17], [13.5, -9], [9.5, -1], [9.5, 4], [4, 6.3], [-4, 5.2], [-8, 4.5], [-13, 8.5], [-17, 14.5], [-16, 21], [-10, 29]],
    vung: [{ dat: 'cat', da: dai(15.5, 45, 1.2) }, { dat: 'rung', da: [[8, 7], [18, 7.5], [29, 4], [30, -4], [20, -7], [8, -6]] }, { dat: 'cat', da: [[10, -19], [21, -20], [22, -29], [12, -31]] }] },
  { ten: 'Nam Mỹ', dat: 'rung', X: nmX, Y: nmY,
    da: [[-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -5.5], [-35, -9], [-39, -14], [-40.5, -21], [-48, -26], [-53, -33], [-57.5, -36.5], [-62, -39.5], [-64.5, -43], [-66, -47],
      [-67.5, -51], [-66, -54.5], [-71, -54], [-75, -49], [-73.5, -40], [-71.5, -30], [-70.5, -18], [-76, -14], [-81, -5.5], [-80, 0], [-77.5, 4]],
    vung: [{ dat: 'co', da: [[-70, -21], [-40, -19], [-40, -46], [-70, -44]] }, { dat: 'hem', da: [[-90, 2], [-77.5, 1], [-73, -12], [-66.5, -20], [-69, -35], [-90, -36]] }, { dat: 'tuyet', da: dai(-70, -45.5, 1) }] },
  { ten: 'Bắc Mỹ', dat: 'co', X: bmX, Y: bmY,
    da: [[-165, 68], [-156, 71], [-141, 70], [-128, 70], [-115, 69], [-102, 70], [-92, 71], [-86, 68], [-93, 62], [-93, 58], [-86, 55.5], [-81.5, 51.5], [-78.5, 54.5], [-78, 61], [-70, 60.5], [-64, 60],
      [-60, 55], [-55.5, 52], [-60, 48.5], [-65, 48.5], [-63.5, 45], [-70, 43], [-74, 40], [-76, 36], [-81, 31.5], [-79.5, 25.3], [-82, 25.8], [-84, 30], [-90, 29.5], [-97, 28], [-97.5, 22], [-94.5, 18.5],
      [-91, 19], [-90, 21.5], [-86.5, 21.3], [-88, 16.5], [-83.5, 15], [-82.5, 10], [-86, 11], [-92, 14], [-97, 16], [-105, 19.5], [-110, 25.5], [-114, 29], [-118, 33.5], [-122.5, 37.5], [-124.5, 42],
      [-124.5, 47.5], [-131, 54.5], [-140, 59.5], [-150, 60], [-157, 57], [-164, 54.5], [-160, 59], [-166, 61.5], [-162, 65]],
    vung: [{ dat: 'hem', da: [[-122, 41], [-104, 42], [-98, 31], [-99, 17], [-125, 17], [-125, 34]] }, { dat: 'rung', da: [[-99, 20], [-90, 18], [-80, 22], [-80, 6], [-99, 6]] }, { dat: 'tuyet', da: dai(57, 84) }] },
  { ten: 'Châu Âu', dat: 'co', X: auX, Y: auY,
    da: [[-9.5, 43.3], [-2, 43.6], [-1.5, 46], [-4.8, 48.4], [2, 51], [8, 54], [8, 57.5], [11, 57.5], [11, 54.6], [19, 55], [23.5, 58.5], [30, 60.5], [23.5, 61.5], [24, 65], [20, 64], [17.5, 60.5], [16.5, 56.5],
      [13, 56], [11, 59], [6, 58.3], [5, 62], [13, 66.5], [20, 70], [28, 71], [40, 68], [50, 68.5], [59, 69], [58.5, 60], [57.5, 52], [50, 47.5], [47.5, 42.5], [40, 44.5], [34, 46], [28.5, 44], [27, 41],
      [23.5, 40], [23, 37], [21, 37.5], [19, 42], [14, 45.3], [18.3, 40.4], [16, 38], [10.5, 43], [4, 43.3], [-0.5, 39], [-2, 37], [-9.3, 37.2]],
    vung: [{ dat: 'tuyet', da: dai(63, 84, 1.5) }, { dat: 'tuyet', da: [[5.5, 45.3], [10, 46], [15.5, 46.6], [15, 48], [8, 47.7], [5.5, 46.6]] }] },
  { ten: 'Châu Úc', dat: 'uc', X: ucX, Y: ucY,
    da: [[113.5, -22], [114.5, -34.5], [118.5, -35.2], [124, -33.3], [131, -31.8], [136, -34.8], [140, -38], [146, -39], [150.5, -37.5], [153.3, -31], [153, -25], [147, -19.5], [142.8, -11.5], [140, -17], [136, -15.8],
      [136, -12], [131, -11.8], [128.5, -15], [122, -18]],
    vung: [{ dat: 'co', da: [[144, -42], [156, -42], [156, -8], [147, -16], [149, -26], [146, -34]] }, { dat: 'co', da: [[110, -30], [117, -31], [120, -37], [110, -37]] }] },
  // Đảo nhỏ, chỉ để đẹp (đi máy bay tới được); Greenland + Iceland là chặng nghỉ trên đường Bắc Mỹ → Âu
  { ten: 'Greenland', dat: 'tuyet', X: glX, Y: glY, da: [[-44, 60], [-41, 65], [-24, 70], [-20, 75.5], [-30, 78.3], [-50, 78.6], [-66, 76.5], [-55, 71], [-52, 65]] },
  { ten: 'Đảo Baffin', dat: 'tuyet', X: bmX, Y: bmY, da: [[-81, 73], [-70, 71], [-61, 66.5], [-65, 63.3], [-74, 65.2], [-80, 69.5]] },
  { ten: 'Iceland', dat: 'tuyet', X: (l) => 5700 + (l + 19) * 160, Y: (m) => -3200 - (m - 86) * 130, da: [[-24, 65.5], [-20, 66.3], [-14.5, 66], [-14, 64.5], [-19, 63.4], [-23, 64]] },
  { ten: 'Đảo Anh', dat: 'co', X: (l) => auX(l) - 150, Y: auY, da: [[-5.5, 50.2], [1, 51.2], [0.5, 53], [-2, 56], [-2, 58], [-5.5, 58.5], [-5, 55], [-3, 53.5], [-5, 52]] },
  { ten: 'Madagascar', dat: 'rung', X: (l) => phiX(l) + 250, Y: phiY, da: [[49, -12], [50.5, -16], [47.5, -25], [44, -25], [43.5, -21], [44.5, -16.5]] },
  { ten: 'Nhật Bản', dat: 'co', X: (l) => aX(l) + 350, Y: aY, da: [[130.5, 31.5], [135, 34], [140.5, 35.3], [142, 39.5], [145.5, 43.3], [141.8, 45.3], [140, 41], [137, 37.2], [131, 34.3]] },
  { ten: 'Sumatra', dat: 'rung', X: (l) => aX(l) + 500, Y: (m) => aY(m) + 250, da: [[95.5, 5.5], [98.5, 4], [106, -3], [105.5, -6], [102, -4], [97, 2]] },
  { ten: 'Borneo', dat: 'rung', X: (l) => aX(l) + 900, Y: (m) => aY(m) + 200, da: [[109, 1.5], [113, 3.5], [117, 7], [119, 5], [117.5, 1], [116, -4], [110.5, -3]] },
  { ten: 'New Guinea', dat: 'rung', X: (l) => 28500 + (l - 141) * 110, Y: (m) => 8900 - m * 120, da: [[131, -0.8], [135, -3], [141, -2.6], [147, -6], [150, -10.5], [146, -8.5], [141, -9], [138, -8], [133, -4]] },
  { ten: 'New Zealand', dat: 'co', X: (l) => 32000 + (l - 174) * 130, Y: (m) => 15600 - (m + 46) * 110, da: [[173, -34.5], [178.5, -37.7], [176, -41.3], [172.5, -43.8], [170.5, -46], [167, -46], [171, -42.5], [174, -39.5]] },
  { ten: 'Nam Cực', dat: 'tuyet', X: (l) => 10000 + l * 125, Y: (y) => y, da: [] },
];

const NC_Y = 19600;
const chieu = (k: Khai, d: Ll[]): [number, number][] => d.map(([l, v]) => [Math.round(k.X(l)), Math.round(k.Y(merc(v)))]);
export const LUC_DIA: VungDat[] = KHAI.map((k) => {
  // Nam Cực: dải băng dài phía nam, bờ bắc lượn sóng + bán đảo chĩa về Nam Mỹ
  const da: [number, number][] = k.da.length ? chieu(k, k.da) : [
    [-3600, NC_Y - 300], [-2300, NC_Y + 500], [-1200, NC_Y + 1100], [600, NC_Y + 900], [3000, NC_Y + 400], [6500, NC_Y + 100], [10000, NC_Y - 100], [14000, NC_Y + 100], [17500, NC_Y - 200], [21500, NC_Y + 100],
    [24500, NC_Y + 900], [24000, NC_Y + 2100], [17000, NC_Y + 2600], [8000, NC_Y + 2700], [0, NC_Y + 2500], [-3300, NC_Y + 1800], [-4300, NC_Y + 600],
  ];
  const xs = da.map((p) => p[0]), ys = da.map((p) => p[1]);
  return { ten: k.ten, dat: k.dat, da, vung: (k.vung ?? []).map((v) => ({ dat: v.dat, da: chieu(k, v.da) })), x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
});
/** Chỉ số châu Úc (núi đá của bóng ma Goku) trong LUC_DIA; 0..4 là 5 đảo Cell */
export const UC = 5;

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

/** Đường đi bộ nối các vùng (các điểm giữa đường, hai đầu lấn vào đất): eo đất / đảo nhỏ như bản đồ thật */
export const DUONG_NOI: [number, number][][] = [
  [[15900, 4700], [15000, 4650], [13900, 4700]], // Á – Phi: Sinai (Ai Cập)
  [[10300, 7700], [8600, 8350], [5600, 8750], [2800, 8900], [600, 9450]], // Phi – Nam Mỹ: vắt qua Đại Tây Dương
  [[-3700, 8200], [-4300, 7700], [-4650, 7100], [-4500, 6400]], // Nam Mỹ – Bắc Mỹ: eo Panama
  [[-3400, 700], [-3300, -700], [-2700, -1400], [-1200, -2900], [400, -3700], [1700, -3600]], // Bắc Mỹ – Baffin – Greenland
  [[1700, -3600], [3200, -3300], [5400, -3150], [7400, -3000], [9600, -2300], [11700, -1700]], // Greenland – Iceland – Na Uy
  [[16700, -1500], [17600, -1300], [18700, -1100]], // Âu – Á: dãy Ural
  [[21850, 6350], [21850, 7100], [22000, 7700], [22900, 8900], [24300, 9500], [26200, 10100], [28000, 11700]], // Đông Nam Á – châu Úc
];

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

/** Công trình / kỳ quan: đặt theo kinh, vĩ độ của vùng `ten` (chỉ để ngắm, không cản đường) */
const KY: [string, TenHinh, number, number][] = [
  ['Châu Phi', 'kimTuThap', 27, 26], ['Châu Phi', 'nhanSu', 32, 23], ['Châu Phi', 'baobab', 30, -16],
  ['Châu Á', 'chuaMotCot', 106.5, 22], ['Châu Á', 'truongThanh', 112, 42], ['Châu Á', 'taj', 79, 24], ['Châu Á', 'chuaThap', 113, 31], ['Châu Á', 'leuCo', 98, 50], ['Châu Á', 'leuCo', 103, 48.5],
  ['Châu Á', 'leuCo', 72, 50], ['Châu Á', 'igloo', 140, 68], ['Châu Á', 'igloo', 95, 70],
  ['Châu Âu', 'eiffel', 3, 47.5], ['Châu Âu', 'coiXayGio', 9.5, 52], ['Châu Âu', 'coiXayGio', 17, 52.5], ['Châu Âu', 'dauTruong', 13.5, 42.3], ['Châu Âu', 'vuongMien', 40, 56], ['Châu Âu', 'coiXayGio', -4, 39.5],
  ['Đảo Anh', 'dongHo', -0.8, 52],
  ['Bắc Mỹ', 'nuThan', -71, 45.5], ['Bắc Mỹ', 'nhaChocTroi', -79, 41], ['Bắc Mỹ', 'mesa', -110, 36], ['Bắc Mỹ', 'mesa', -113, 32.5], ['Bắc Mỹ', 'mesa', -105, 32], ['Bắc Mỹ', 'maya', -98.5, 21], ['Bắc Mỹ', 'igloo', -110, 65], ['Bắc Mỹ', 'igloo', -145, 65],
  ['Nam Mỹ', 'chuaCuuThe', -45, -20.5], ['Nam Mỹ', 'maya', -72, -12.5], ['Nam Mỹ', 'moai', -69.5, -29],
  ['Châu Úc', 'uluru', 131, -23.5], ['Châu Úc', 'nhaHat', 149.5, -32.5],
  ['Nhật Bản', 'phuSi', 139, 36.8], ['Greenland', 'igloo', -40, 72], ['Greenland', 'igloo', -46, 70], ['Iceland', 'tangBang', -18, 65],
];
export const KY_QUAN: { hinh: TenHinh; x: number; y: number }[] = KY.map(([ten, hinh, lon, lat]) => {
  const k = KHAI.find((v) => v.ten === ten)!;
  return { hinh, x: Math.round(k.X(lon)), y: Math.round(k.Y(merc(lat))) };
});
/** Vật trên biển (thuyền, cá voi, núi băng trôi) theo toạ độ thế giới, và chim cánh cụt / băng ở Nam Cực */
export const TREN_BIEN: { hinh: TenHinh; x: number; y: number }[] = [
  ['thuyenBuom', -700, 7600], ['thuyenBuom', 7900, 1500], ['thuyenBuom', 12700, 3350], ['thuyenBuom', 18200, 9000], ['thuyenBuom', 25600, 6300], ['thuyenBuom', -9200, 6800], ['thuyenBuom', 24000, 6900],
  ['caVoi', -1000, 3600], ['caVoi', 5200, -1700], ['caVoi', 17400, 14800], ['caVoi', 29500, 5200], ['caVoi', -9000, 10500], ['caVoi', 13500, 16200], ['caVoi', 25500, 17600],
  ['nuiBangTroi', -1600, -8400], ['nuiBangTroi', 7600, -8300], ['nuiBangTroi', 8300, -11200], ['nuiBangTroi', -2100, -11800], ['nuiBangTroi', 11600, -5700], ['nuiBangTroi', 17000, -5300], ['nuiBangTroi', 2300, 18600], ['nuiBangTroi', 12000, 18300], ['nuiBangTroi', 20500, 18500],
  ['chimCanhCut', 1500, 21100], ['chimCanhCut', 5200, 20700], ['chimCanhCut', 9800, 20500], ['chimCanhCut', 15000, 21000], ['chimCanhCut', 20500, 20700],
].map(([hinh, x, y]) => ({ hinh: hinh as TenHinh, x: x as number, y: y as number }));

/** Cây cối / vật nhỏ theo loại đất: `cay` đổ được khi trúng đòn, `vat` chỉ để ngắm */
export const THAM_THUC: Record<Dat, { cay: TenHinh[]; vat: TenHinh[] }> = {
  cat: { cay: ['co'], vat: ['xuongRong', 'coKho', 'coKho'] },
  xavan: { cay: ['keo', 'keo', 'baobab'], vat: ['coKho', 'coKho'] },
  rung: { cay: ['rung', 'rung', 'co'], vat: ['duongXi', 'duongXi', 'hoa'] },
  co: { cay: ['soi', 'soi', 'phong', 'thong'], vat: ['hoa', 'luaMach'] },
  tuyet: { cay: ['thongTuyet', 'thongTuyet'], vat: ['luongTuyet', 'luongTuyet', 'tangBang'] },
  thao: { cay: ['dao', 'thong', 'tre'], vat: ['hoa', 'coKho', 'luaMach'] },
  hem: { cay: ['thong', 'keo'], vat: ['xuongRong', 'xuongRong', 'coKho'] },
  uc: { cay: ['bachDan', 'bachDan'], vat: ['coKho', 'coKho'] },
};

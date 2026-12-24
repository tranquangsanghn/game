// Hình các lục địa của bản đồ Trái Đất (chỉ dữ liệu + hình học, không đụng canvas).
// Mỗi vùng đất là một đa giác [kinh độ, vĩ độ] vẽ tay đơn giản hoá, chiếu Mercator rồi đặt vào thế giới theo `X` / `Y` riêng.
// Mỗi khối có tỉ lệ riêng để diện tích tương đối gần như thật (Á > Phi > Bắc Mỹ > Nam Mỹ > Âu > Úc; bù phần Mercator phóng to gần cực).
// Đường nối như Trái Đất thật: Âu – Á liền nhau ở dãy Ural, Á – Phi ở Sinai, Bắc Mỹ – Nam Mỹ ở Panama. Châu Úc và Lục địa Gà
// nằm riêng giữa biển: sang khối khác phải đi máy bay hoặc phi thuyền.

import { hyp } from './toan';
import type { Dat, TenHinh } from './khoi-hinh';

/** Vĩ độ → toạ độ Mercator (tính bằng độ ở xích đạo) */
export const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;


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
const phiX = (l: number) => 6300 + l * 138, phiY = (m: number) => -700 - m * 170;
const auX = (l: number) => 7706 + l * 100, auY = (m: number) => -4700 - m * 83;
const aX = (l: number) => 8302 + l * 92, aY = (m: number) => -1990 - m * 118;
const nmX = (l: number) => 4200 + l * 140, nmY = (m: number) => -3134 - m * 152;
const bmX = (l: number) => 480 + l * 90, bmY = (m: number) => -3400 - m * 106;
const ucX = (l: number) => 21200 + (l - 113) * 146, ucY = (m: number) => 200 - (m + 11) * 133;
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
    vung: [{ dat: 'cat', da: [[25, 10], [60, 10], [62, 36], [60, 47], [45, 47], [25, 44]] }, { dat: 'hem', da: [[82, 37], [95, 36.5], [112, 41], [113, 45.5], [98, 47], [82, 42.5]] },
      { dat: 'ruong', da: [[100, 24], [104, 36], [118, 39], [126, 34], [126, 18], [104, 17]] }, { dat: 'ruong', da: [[70, 24], [90, 27], [90, 19], [78, 14], [70, 15]] },
      { dat: 'rung', da: [[92, 0], [125, 0], [125, 19], [104, 24], [90, 26]] }, { dat: 'tuyet', da: dai(62, 84) }, { dat: 'nuiDa', da: [[74, 33], [86, 28.5], [97, 29], [99, 33], [88, 35.5], [77, 36.5]] }] },
  { ten: 'Châu Phi', dat: 'xavan', X: phiX, Y: phiY,
    da: [[-6, 35.3], [3, 37], [10, 37], [11.5, 33.5], [20, 31], [24, 32], [32, 31], [35, 27], [37.3, 21], [39.5, 15], [43, 11.3], [48.5, 10.8], [47, 6], [41, -2], [39.5, -7], [40.5, -14.5], [35.5, -21],
      [35, -24.5], [32, -28.5], [27, -33.8], [19, -34.6], [15, -26.5], [12.5, -17], [13.5, -9], [9.5, -1], [9.5, 4], [4, 6.3], [-4, 5.2], [-8, 4.5], [-13, 8.5], [-17, 14.5], [-16, 21], [-10, 29]],
    vung: [{ dat: 'cat', da: dai(15.5, 45, 1.2) }, { dat: 'rung', da: [[8, 7], [18, 7.5], [29, 4], [30, -4], [20, -7], [8, -6]] }, { dat: 'cat', da: [[10, -19], [21, -20], [22, -29], [12, -31]] }] },
  { ten: 'Nam Mỹ', dat: 'rung', X: nmX, Y: nmY,
    da: [[-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -5.5], [-35, -9], [-39, -14], [-40.5, -21], [-48, -26], [-53, -33], [-57.5, -36.5], [-62, -39.5], [-64.5, -43], [-66, -47],
      [-67.5, -51], [-66, -54.5], [-71, -54], [-75, -49], [-73.5, -40], [-71.5, -30], [-70.5, -18], [-76, -14], [-81, -5.5], [-80, 0], [-77.5, 4]],
    vung: [{ dat: 'co', da: [[-70, -21], [-40, -19], [-40, -46], [-70, -44]] }, { dat: 'nuiDa', da: [[-90, 2], [-77.5, 1], [-73, -12], [-66.5, -20], [-69, -35], [-90, -36]] }, { dat: 'bang', da: dai(-70, -47, 1) }] },
  { ten: 'Bắc Mỹ', dat: 'thu', X: bmX, Y: bmY,
    da: [[-165, 68], [-156, 71], [-141, 70], [-128, 70], [-115, 69], [-102, 70], [-92, 71], [-86, 68], [-93, 62], [-93, 58], [-86, 55.5], [-81.5, 51.5], [-78.5, 54.5], [-78, 61], [-70, 60.5], [-64, 60],
      [-60, 55], [-55.5, 52], [-60, 48.5], [-65, 48.5], [-63.5, 45], [-70, 43], [-74, 40], [-76, 36], [-81, 31.5], [-79.5, 25.3], [-82, 25.8], [-84, 30], [-90, 29.5], [-97, 28], [-97.5, 22], [-94.5, 18.5],
      [-91, 19], [-90, 21.5], [-86.5, 21.3], [-88, 16.5], [-83.5, 15], [-82.5, 10], [-86, 11], [-92, 14], [-97, 16], [-105, 19.5], [-110, 25.5], [-114, 29], [-118, 33.5], [-122.5, 37.5], [-124.5, 42],
      [-124.5, 47.5], [-131, 54.5], [-140, 59.5], [-150, 60], [-157, 57], [-164, 54.5], [-160, 59], [-166, 61.5], [-162, 65]],
    vung: [{ dat: 'hem', da: [[-122, 41], [-104, 42], [-98, 31], [-99, 17], [-125, 17], [-125, 34]] }, { dat: 'rung', da: [[-99, 20], [-90, 18], [-80, 22], [-80, 6], [-99, 6]] }, { dat: 'tuyet', da: dai(57, 84) }] },
  { ten: 'Châu Âu', dat: 'au', X: auX, Y: auY,
    da: [[-9.5, 43.3], [-2, 43.6], [-1.5, 46], [-4.8, 48.4], [2, 51], [8, 54], [8, 57.5], [11, 57.5], [11, 54.6], [19, 55], [23.5, 58.5], [30, 60.5], [23.5, 61.5], [24, 65], [20, 64], [17.5, 60.5], [16.5, 56.5],
      [13, 56], [11, 59], [6, 58.3], [5, 62], [13, 66.5], [20, 70], [28, 71], [40, 68], [50, 68.5], [59, 69], [58.5, 60], [57.5, 52], [50, 47.5], [47.5, 42.5], [40, 44.5], [34, 46], [28.5, 44], [27, 41],
      [23.5, 40], [23, 37], [21, 37.5], [19, 42], [14, 45.3], [18.3, 40.4], [16, 38], [10.5, 43], [4, 43.3], [-0.5, 39], [-2, 37], [-9.3, 37.2]],
    vung: [{ dat: 'tuyet', da: dai(63, 84, 1.5) }, { dat: 'nuiDa', da: [[5.5, 45], [10, 45.6], [16.5, 46.2], [16, 48.6], [8, 48.3], [5.5, 47]] }] },
  { ten: 'Châu Úc', dat: 'uc', X: ucX, Y: ucY,
    da: [[113.5, -22], [114.5, -34.5], [118.5, -35.2], [124, -33.3], [131, -31.8], [136, -34.8], [140, -38], [146, -39], [150.5, -37.5], [153.3, -31], [153, -25], [147, -19.5], [142.8, -11.5], [140, -17], [136, -15.8],
      [136, -12], [131, -11.8], [128.5, -15], [122, -18]],
    vung: [{ dat: 'co', da: [[144, -42], [156, -42], [156, -8], [147, -16], [149, -26], [146, -34]] }, { dat: 'co', da: [[110, -30], [117, -31], [120, -37], [110, -37]] }] },
  // Đảo nhỏ, chỉ để đẹp (đi máy bay tới được), không nối với lục địa nào
  { ten: 'Greenland', dat: 'bang', X: (l) => 600 + (l + 43) * 60, Y: (m) => -11500 - (m - 75.5) * 49, da: [[-44, 60], [-41, 65], [-24, 70], [-20, 75.5], [-30, 78.3], [-50, 78.6], [-66, 76.5], [-55, 71], [-52, 65]] },
  { ten: 'Đảo Baffin', dat: 'tuyet', X: bmX, Y: bmY, da: [[-81, 73], [-70, 71], [-61, 66.5], [-65, 63.3], [-74, 65.2], [-80, 69.5]] },
  { ten: 'Iceland', dat: 'bang', X: (l) => 4300 + (l + 19) * 75, Y: (m) => -11300 - (m - 86) * 61, da: [[-24, 65.5], [-20, 66.3], [-14.5, 66], [-14, 64.5], [-19, 63.4], [-23, 64]] },
  { ten: 'Đảo Anh', dat: 'au', X: (l) => 6900 + (l + 2) * 80, Y: (m) => -9950 - (m - 64) * 66, da: [[-5.5, 50.2], [1, 51.2], [0.5, 53], [-2, 56], [-2, 58], [-5.5, 58.5], [-5, 55], [-3, 53.5], [-5, 52]] },
  { ten: 'Madagascar', dat: 'xavan', X: (l) => 12600 + (l - 43) * 175, Y: (m) => 1700 - (m + 12) * 200, da: [[49, -12], [50.5, -16], [47.5, -25], [44, -25], [43.5, -21], [44.5, -16.5]] },
  { ten: 'Nhật Bản', dat: 'ruong', X: (l) => aX(l) + 450, Y: aY, da: [[130.5, 31.5], [135, 34], [140.5, 35.3], [142, 39.5], [145.5, 43.3], [141.8, 45.3], [140, 41], [137, 37.2], [131, 34.3]] },
  { ten: 'Sumatra', dat: 'rung', X: (l) => 17200 + (l - 95.5) * 145, Y: (m) => -900 - m * 167, da: [[95.5, 5.5], [98.5, 4], [106, -3], [105.5, -6], [102, -4], [97, 2]] },
  { ten: 'Borneo', dat: 'rung', X: (l) => 19000 + (l - 109) * 150, Y: (m) => -1100 - m * 170, da: [[109, 1.5], [113, 3.5], [117, 7], [119, 5], [117.5, 1], [116, -4], [110.5, -3]] },
  { ten: 'New Guinea', dat: 'rung', X: (l) => 24700 + (l - 141) * 147, Y: (m) => -2100 - m * 160, da: [[131, -0.8], [135, -3], [141, -2.6], [147, -6], [150, -10.5], [146, -8.5], [141, -9], [138, -8], [133, -4]] },
  { ten: 'New Zealand', dat: 'co', X: (l) => 29000 + (l - 174) * 115, Y: (m) => 4900 - (m + 46) * 97, da: [[173, -34.5], [178.5, -37.7], [176, -41.3], [172.5, -43.8], [170.5, -46], [167, -46], [171, -42.5], [174, -39.5]] },
  { ten: 'Nam Cực', dat: 'bang', X: (l) => l, Y: (y) => y, da: [] },
];

const NC_Y = 8900;
const chieu = (k: Khai, d: Ll[]): [number, number][] => d.map(([l, v]) => [Math.round(k.X(l)), Math.round(k.Y(merc(v)))]);
export const LUC_DIA: VungDat[] = KHAI.map((k) => {
  // Nam Cực: dải băng dài phía nam, bờ bắc lượn sóng + bán đảo chĩa về Nam Mỹ
  const da: [number, number][] = k.da.length ? chieu(k, k.da) : [
    [-10600, NC_Y - 300], [-9300, NC_Y + 500], [-8200, NC_Y + 1100], [-6400, NC_Y + 900], [-4000, NC_Y + 400], [-500, NC_Y + 100], [3000, NC_Y - 100], [7000, NC_Y + 100], [10500, NC_Y - 200], [14500, NC_Y + 100], [17500, NC_Y + 900], [17000, NC_Y + 2100], [10000, NC_Y + 2600], [1000, NC_Y + 2700], [-7000, NC_Y + 2500], [-10300, NC_Y + 1800], [-11300, NC_Y + 600],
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

/** Đường đất nối các vùng (các điểm giữa đường, hai đầu lấn vào đất): chỉ những chỗ Trái Đất thật có nối */
export const DUONG_NOI: [number, number][][] = [
  [[10500, -5950], [11150, -5900], [11900, -5900]], // Phi – Á: bán đảo Sinai
  [[-7200, -4850], [-6880, -4420], [-6450, -4150]], // Bắc Mỹ – Nam Mỹ: eo Panama
  [[13720, -9500], [13780, -10400], [13800, -11300], [13760, -12700]], // Âu – Á: dãy Ural (liền một dải)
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

/** Công trình / kỳ quan: đặt theo kinh, vĩ độ của vùng `ten` (không cản đường, trúng chưởng thì vỡ) */
const KY: [string, TenHinh, number, number][] = [
  ['Châu Phi', 'kimTuCua', 25.5, 25], ['Châu Phi', 'kimTuThap', 17, 24.5], ['Châu Phi', 'kimTuThap', 12, 27.5], ['Châu Phi', 'nhanSu', 31.5, 21.5], ['Châu Phi', 'obelisk', 19.5, 20.5], ['Châu Phi', 'baobab', 30, -16], ['Châu Phi', 'baobab', 20, -14],
  ['Châu Á', 'chuaMotCot', 105, 23], ['Châu Á', 'truongThanh', 104, 45.5], ['Châu Á', 'truongThanh', 113.5, 46], ['Châu Á', 'taj', 79, 23], ['Châu Á', 'chuaThap', 113, 31], ['Châu Á', 'leuCo', 97, 52], ['Châu Á', 'leuCo', 102, 50.5],
  ['Châu Á', 'leuCo', 72, 50], ['Châu Á', 'igloo', 140, 68], ['Châu Á', 'igloo', 95, 70],
  ['Châu Âu', 'eiffel', 6, 49.5], ['Châu Âu', 'coiXayGio', 12, 52.6], ['Châu Âu', 'coiXayGio', 23, 53.5], ['Châu Âu', 'dauTruong', 12.6, 44.6], ['Châu Âu', 'tru', 23.2, 41.6], ['Châu Âu', 'vuongMien', 39.0, 60.2], ['Châu Âu', 'coiXayGio', -4, 39.5],
  ['Đảo Anh', 'dongHo', -0.8, 52], ['Châu Âu', 'daHenge', -0.5, 46.8],
  ['Bắc Mỹ', 'nuThan', -71, 45.5], ['Bắc Mỹ', 'nhaChocTroi', -80, 40], ['Bắc Mỹ', 'mesa', -110, 36], ['Bắc Mỹ', 'mesa', -112, 33], ['Bắc Mỹ', 'mesa', -104, 31], ['Bắc Mỹ', 'maya', -100.5, 22], ['Bắc Mỹ', 'igloo', -110, 65], ['Bắc Mỹ', 'igloo', -145, 65],
  ['Nam Mỹ', 'chuaCuuThe', -45, -20.5], ['Nam Mỹ', 'maya', -71, -12.5], ['Nam Mỹ', 'moai', -68.5, -29],
  ['Châu Úc', 'uluru', 131, -23.5], ['Châu Úc', 'nhaHat', 148, -32.5],
  ['Nhật Bản', 'phuSi', 139, 36.8], ['Greenland', 'igloo', -40, 72], ['Greenland', 'igloo', -46, 70], ['Iceland', 'tangBang', -18, 65],
];
const datLl = (ten: string, lon: number, lat: number) => {
  const k = KHAI.find((v) => v.ten === ten)!;
  return { x: Math.round(k.X(lon)), y: Math.round(k.Y(merc(lat))) };
};
export const KY_QUAN: { hinh: TenHinh; x: number; y: number }[] = KY.map(([ten, hinh, lon, lat]) => ({ hinh, ...datLl(ten, lon, lat) }));
/** Kim tự tháp có cửa: lối vào mê cung bom (đứng trước cửa là vào) */
export const KIM_TU_CUA = KY_QUAN.find((k) => k.hinh === 'kimTuCua')!;
/** Làng mạc: nhà đúng kiểu từng vùng quây quanh một điểm, kèm ruộng / vật nhỏ xen giữa */
export const LANG: { nha: TenHinh; phu: TenHinh[]; so: number; x: number; y: number }[] = ([
  ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 4, 5, 12], ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 4, 28, 8], ['Châu Phi', 'nhaPhi', ['rom', 'coKho'], 3, 22, -25],
  ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua', 'ruongLua'], 5, 113, 26], ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua'], 3, 104, 16], ['Châu Á', 'nhaA', ['ruongLua', 'ruongLua'], 3, 121, 46], ['Châu Á', 'nhaTuyet', ['luongTuyet', 'nguoiTuyet'], 3, 118, 66], ['Châu Á', 'nhaA', ['ruongLua', 'bui'], 3, 84, 24.5],
  ['Nhật Bản', 'nhaA', ['ruongLua'], 2, 142.4, 42.8],
  ['Châu Âu', 'nhaAu', ['luaMach', 'tulip', 'tulip'], 5, 17, 50], ['Châu Âu', 'nhaAu', ['luaMach', 'tulip'], 4, 31, 51], ['Châu Âu', 'nhaAu', ['luaMach', 'bui'], 3, -4, 41.5], ['Châu Âu', 'nhaTuyet', ['nguoiTuyet', 'luongTuyet'], 3, 45, 65],
  ['Bắc Mỹ', 'nhaBac', ['biNgoRuong', 'luaMach', 'hangRao'], 5, -92, 41], ['Bắc Mỹ', 'nhaBac', ['biNgoRuong', 'hangRao'], 3, -112, 51], ['Bắc Mỹ', 'nhaTuyet', ['nguoiTuyet', 'luongTuyet'], 3, -103, 63],
  ['Nam Mỹ', 'nhaNam', ['duongXi', 'hoa'], 5, -61, -5], ['Nam Mỹ', 'nhaNam', ['luaMach', 'bui'], 3, -58, -29],
  ['Châu Úc', 'nhaUc', ['rom', 'hangRao'], 4, 143, -28], ['Châu Úc', 'nhaUc', ['coKho', 'rom'], 3, 119, -30],
] as [string, TenHinh, TenHinh[], number, number, number][]).map(([ten, nha, phu, so, lon, lat]) => ({ nha, phu, so, ...datLl(ten, lon, lat) }));
/** Vật trên biển (thuyền, cá voi, núi băng trôi) theo toạ độ thế giới, và chim cánh cụt / băng ở Nam Cực */
export const TREN_BIEN: { hinh: TenHinh; x: number; y: number }[] = [
  ['thuyenBuom', 800, -4200], ['thuyenBuom', 2300, -7600], ['thuyenBuom', 9100, -7900], ['thuyenBuom', 14600, 900], ['thuyenBuom', 20900, -4300], ['thuyenBuom', -9900, -4300], ['thuyenBuom', 25200, -5200],
  ['caVoi', -2300, -7100], ['caVoi', 2300, -1700], ['caVoi', 10900, 5600], ['caVoi', 26400, -7600], ['caVoi', -9500, 1500], ['caVoi', 7300, 7400], ['caVoi', 19600, 6400],
  ['nuiBangTroi', -3100, -13200], ['nuiBangTroi', 3000, -13100], ['nuiBangTroi', 5900, -12900], ['nuiBangTroi', -8600, -15300], ['nuiBangTroi', 10100, -14300], ['nuiBangTroi', 12600, -14600], ['nuiBangTroi', -3500, 7500], ['nuiBangTroi', 4500, 7900], ['nuiBangTroi', 13500, 7300],
  ['chimCanhCut', -5500, 10400], ['chimCanhCut', -1800, 10000], ['chimCanhCut', 2800, 9800], ['chimCanhCut', 8000, 10300], ['chimCanhCut', 13500, 10000],
].map(([hinh, x, y]) => ({ hinh: hinh as TenHinh, x: x as number, y: y as number }));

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

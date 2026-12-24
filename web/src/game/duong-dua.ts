// Đường đua ngựa Mông Cổ: đường chính ngoằn ngoèo từ sa mạc Gobi (nam) lên lễ hội Naadam (bắc), qua cồn cát, hẻm núi, vách đá, thảo nguyên,
// sông, đèo núi, rừng thông, hồ băng, kèm mạng ngã rẽ kiểu mê cung (NHANH): đường tắt, đường vòng, đường cụt.
// File này chỉ có hình học (không vẽ, không có trạng thái cuộc đua): đường tâm, độ cao mặt đất, mặt nước, vật cản đứng yên.
// Mọi con đường nằm chung một dãy điểm mẫu: đoạn 0 = đường chính, đoạn 1.. = các nhánh nối tiếp phía sau (xem `doan`); s = chỉ số điểm mẫu × BUOC nên mỗi đoạn có dải s riêng.
// Toạ độ như Đảo Sinh Tồn: x đông, y nam, z lên (người cao 120). s = quãng dọc đường tâm, u = lệch ngang (âm = trái, dương = phải theo chiều chạy).
import { hyp } from './toan';

/** Khoảng cách hai điểm mẫu của đường tâm */
export const BUOC = 100;
/** Cạnh một ô mặt đất, số ô mỗi khối thô (vùng xa đường vẽ bằng khối thô) */
export const O_DAT = 120;
export const KHOI_THO = 4;
/** Mặt đất vẽ mịn trong chừng này quanh đường tâm */
const TAM_MIN = 2400;
const LE_BAN_DO = 9600;
/** Ngựa không ra sát mép lề quá chừng này */
export const LE_NGUA = 45;
/** Cạnh ô của bảng tra điểm mẫu gần nhất (phải lớn hơn nửa bề rộng đường + lề lớn nhất) */
const O_TRA = 1700;

export type MatDat = 'cat' | 'da' | 'do' | 'co' | 'dat' | 'tuyet' | 'bang' | 'nuoc' | 'cau' | 'bun';

export interface Chang {
  ten: string; icon: string;
  /** Nửa bề rộng mặt đường; lề chạy được thêm mỗi bên (chậm hơn), hết lề là bị chặn */
  nua: number; le: number;
  /** Mặt đường / hai bên */
  duong: MatDat; ngoai: MatDat;
  /** Gợn lên xuống dọc đường · đồi hai bên · núi xa (cao, cách lề) · vách dựng sát lề */
  gon: number; doi: number; nui: number; nuiXa: number; vach: number; /** Bờ đất dựng sát lề (tường mê cung, để thấy rõ chỗ nào là đường) */ tuong: number;
  /** Các đoạn: T = thẳng [dài], R / L = cua phải / trái [độ, bán kính]; z = độ cao cuối đoạn */
  doan: [loai: 'T' | 'R' | 'L', a: number, r?: number, z?: number][];
}

export const CHANG: Chang[] = [
  { ten: 'Cồn cát Khongor', icon: '🏜️', nua: 580, le: 420, duong: 'cat', ngoai: 'cat', gon: 105, doi: 300, nui: 700, nuiXa: 900, vach: 0, tuong: 210,
    doan: [['T', 2900], ['R', 45, 2600], ['L', 90, 2000], ['R', 135, 1700], ['T', 4800], ['L', 180, 1500], ['T', 7400], ['R', 180, 1500], ['T', 3600], ['L', 90, 1500]] },
  { ten: 'Hẻm núi Yol', icon: '🏔️', nua: 390, le: 50, duong: 'da', ngoai: 'da', gon: 30, doi: 60, nui: 500, nuiXa: 200, vach: 640, tuong: 0,
    doan: [['R', 60, 1300], ['L', 110, 1000], ['T', 500], ['R', 120, 900], ['L', 130, 850], ['R', 110, 850], ['T', 2600], ['L', 100, 1100], ['T', 1600], ['R', 50, 1300]] },
  { ten: 'Vách đỏ Bayanzag', icon: '⛰️', nua: 430, le: 110, duong: 'do', ngoai: 'do', gon: 0, doi: 90, nui: 700, nuiXa: 700, vach: 0, tuong: 260,
    doan: [['R', 85, 1000, 80], ['T', 2300, 0, 200], ['L', 170, 900, 280], ['T', 4600, 0, 460], ['R', 170, 900, 540], ['T', 4600, 0, 720], ['L', 170, 900, 800], ['T', 4600, 0, 960], ['R', 170, 900, 1020], ['T', 2300, 0, 1060], ['L', 85, 1000, 1080]] },
  { ten: 'Thảo nguyên', icon: '🐎', nua: 850, le: 800, duong: 'co', ngoai: 'co', gon: 45, doi: 160, nui: 650, nuiXa: 1700, vach: 0, tuong: 150,
    doan: [['T', 1500, 0, 1040], ['L', 80, 3000, 1000], ['T', 3300, 0, 940], ['R', 170, 2300, 900], ['T', 6600, 0, 780], ['L', 170, 2300, 720], ['T', 3300, 0, 660], ['R', 80, 3000, 600]] },
  { ten: 'Sông Orkhon', icon: '🌊', nua: 540, le: 380, duong: 'dat', ngoai: 'co', gon: 0, doi: 130, nui: 700, nuiXa: 1300, vach: 0, tuong: 140,
    doan: [['R', 75, 1600, 420], ['T', 2900, 0, 400], ['L', 150, 1500], ['T', 4400], ['R', 150, 1500], ['T', 4400], ['L', 75, 1600, 430]] },
  { ten: 'Đèo Khangai', icon: '🗻', nua: 410, le: 90, duong: 'dat', ngoai: 'da', gon: 0, doi: 100, nui: 1300, nuiXa: 500, vach: 0, tuong: 240,
    doan: [['R', 85, 800, 520], ['T', 2400, 0, 700], ['L', 170, 800, 820], ['T', 4200, 0, 1140], ['R', 170, 800, 1260], ['T', 4200, 0, 1580], ['L', 170, 800, 1700], ['T', 2000, 0, 1850], ['R', 85, 1000, 1900], ['L', 60, 1700, 1700], ['R', 120, 1400, 1350], ['L', 60, 1700, 1080], ['T', 700, 0, 1000]] },
  { ten: 'Rừng thông', icon: '🌲', nua: 640, le: 320, duong: 'dat', ngoai: 'co', gon: 45, doi: 170, nui: 600, nuiXa: 900, vach: 0, tuong: 170,
    doan: [['L', 80, 1500, 960], ['T', 2400], ['R', 165, 1300, 920], ['T', 6400], ['L', 170, 1300, 860], ['T', 4700], ['R', 85, 1500, 800]] },
  { ten: 'Hồ băng Khövsgöl', icon: '❄️', nua: 800, le: 650, duong: 'bang', ngoai: 'tuyet', gon: 0, doi: 0, nui: 900, nuiXa: 1500, vach: 0, tuong: 170,
    doan: [['T', 1200, 0, 700], ['R', 75, 2400, 700], ['T', 2800], ['L', 150, 2100], ['T', 5600], ['R', 75, 2400]] },
  { ten: 'Lễ hội Naadam', icon: '🏆', nua: 700, le: 500, duong: 'co', ngoai: 'co', gon: 40, doi: 130, nui: 700, nuiXa: 1500, vach: 0, tuong: 120,
    doan: [['L', 65, 1500, 760], ['R', 130, 1300], ['T', 1000], ['L', 65, 1500], ['T', 6200, 0, 800]] },
];

/** Vật đứng yên. rao / go / nut = nhảy qua được (chắn từ u - dai / 2 tới u + dai / 2) · da / cay = khối cứng bán kính r · bun = vũng bùn bán kính r */
export interface VatDua { loai: 'rao' | 'go' | 'nut' | 'da' | 'cay' | 'bun'; s: number; u: number; x: number; y: number; goc: number; dai: number; r: number; hat: number }
/** Cảnh hai bên đường (không va chạm, nằm ngoài lề) */
export interface CanhVat { loai: 'thong' | 'thongTuyet' | 'cay' | 'da' | 'leu' | 'ovoo' | 'coKho' | 'laCo' | 'daDo' | 'bangDung' | 'daNui' | 'khanDai'; x: number; y: number; goc: number; hat: number; to: number }
/** Cầu gỗ bắc qua sông: dọc đường từ s0 tới s1, ngang từ u0 tới u1, cao z */
export interface Cau { s0: number; s1: number; u0: number; u1: number; z: number }

export type LoaiNhanh = 'tat' | 'vong' | 'cut';
/** Ngã rẽ: tách ra / nhập vào ở [đoạn, quãng từ đầu đoạn đó] (đoạn 0 = đường chính, n = nhánh thứ n), den null = không nối đi đâu (đường cụt; loại 'vong' mà den null thì gần cuối có nhánh khác rẽ ra nối tiếp); `qua` = các điểm đường đi qua */
export interface Nhanh { loai: LoaiNhanh; tu: [number, number]; den: [number, number] | null; qua: [number, number][]; nua: number; z?: number }

export const NHANH: Nhanh[] = [
  // 1 · cồn cát: chui qua khe giữa hai cồn, bỏ khúc ôm phía đông
  { loai: 'tat', tu: [0, 14300], den: [0, 24000], qua: [[5300, -11000], [5750, -11900], [5300, -12800]], nua: 280 },
  // 2 · cồn cát, rẽ phải ngay sau xuất phát
  { loai: 'cut', tu: [0, 3000], den: null, qua: [[1600, -4000], [3400, -4600], [4600, -6000], [4400, -7600]], nua: 270 },
  // 3 · nhánh cụt trong đường cụt
  { loai: 'cut', tu: [2, 2800], den: null, qua: [[5600, -4900], [7400, -4600], [8600, -5800]], nua: 250 },
  // 4 · vòng ngoài cồn cát phía đông
  { loai: 'vong', tu: [0, 17200], den: [0, 21200], qua: [[9600, -10200], [11600, -11200], [11700, -13200], [9600, -14200]], nua: 300 },
  // 5 · cồn cát phía tây
  { loai: 'vong', tu: [0, 30300], den: null, qua: [[-3200, -14000], [-5200, -14600], [-5800, -16400], [-4600, -17800]], nua: 270 },
  // 6 · hẻm Yol phía đông
  { loai: 'cut', tu: [0, 41500], den: null, qua: [[6600, -20000], [8200, -19600], [9600, -20800], [9400, -22400]], nua: 240, z: 60 },
  // 7 · hẻm Yol phía tây
  { loai: 'cut', tu: [0, 48800], den: null, qua: [[4200, -26800], [2600, -27600], [2000, -29200]], nua: 240, z: 80 },
  // 8 · hẻm Yol phía đông bắc
  { loai: 'cut', tu: [0, 52000], den: null, qua: [[8400, -29000], [10000, -29400], [11400, -30600]], nua: 240, z: 60 },
  // 9 · vách đỏ: dốc đứng nối hai tầng vách
  { loai: 'tat', tu: [0, 63200], den: [0, 73600], qua: [[7000, -35000], [6600, -35750], [7200, -36500]], nua: 250 },
  // 10 · vách đỏ phía tây
  { loai: 'cut', tu: [0, 68200], den: null, qua: [[2200, -34600], [600, -34400], [-400, -35800]], nua: 250, z: 40 },
  // 11 · vách đỏ phía đông
  { loai: 'cut', tu: [0, 76400], den: null, qua: [[11200, -37400], [12800, -36600], [13000, -34800]], nua: 250, z: -40 },
  // 12 · thảo nguyên: xuyên đồi
  { loai: 'tat', tu: [0, 94400], den: [0, 106200], qua: [[3400, -48000], [2900, -49200], [3400, -50400]], nua: 290 },
  // 13 · thảo nguyên: trông y như đường tắt mà cụt
  { loai: 'cut', tu: [0, 107600], den: null, qua: [[8400, -52200], [8600, -53200], [7400, -54000], [5600, -54700], [3800, -55200]], nua: 270 },
  // 14 · thảo nguyên vòng ngoài phía đông
  { loai: 'vong', tu: [0, 112200], den: [0, 116600], qua: [[12800, -51400], [14800, -52600], [14900, -55000], [12800, -56600]], nua: 300 },
  // 15 · thảo nguyên phía tây
  { loai: 'cut', tu: [0, 100200], den: null, qua: [[-2400, -48800], [-4200, -48000], [-5600, -49200]], nua: 270, z: 40 },
  // 16 · bờ sông: men theo bờ đông
  { loai: 'tat', tu: [0, 134000], den: [0, 146200], qua: [[6500, -66400], [6900, -67800], [7500, -69100]], nua: 270 },
  // 17 · bờ sông phía tây
  { loai: 'cut', tu: [0, 140200], den: null, qua: [[800, -67000], [-1000, -66600], [-2600, -67800]], nua: 260, z: 20 },
  // 18 · đèo: dốc đứng cắt tầng đèo
  { loai: 'tat', tu: [0, 154900], den: [0, 163600], qua: [[9700, -75400], [8900, -76000], [9300, -76800]], nua: 240 },
  // 19 · đèo phía tây
  { loai: 'cut', tu: [0, 160500], den: null, qua: [[5200, -76400], [3800, -77200], [3600, -79000]], nua: 240, z: 80 },
  // 20 · đèo phía đông
  { loai: 'vong', tu: [0, 167200], den: null, qua: [[13600, -78400], [15000, -79400], [14800, -81200]], nua: 240, z: 60 },
  // 21 · rừng: luồn giữa hai vạt thông
  { loai: 'tat', tu: [0, 190000], den: [0, 200000], qua: [[9600, -91500], [9900, -92400], [9400, -93200]], nua: 260 },
  // 22 · rừng: lối mòn cụt phía đông nam
  { loai: 'cut', tu: [0, 181500], den: null, qua: [[6700, -88600], [7900, -89300], [9400, -89000], [11200, -88600]], nua: 260, z: 20 },
  // 23 · rừng vòng ngoài
  { loai: 'vong', tu: [0, 193800], den: [0, 196800], qua: [[14400, -90400], [16200, -91600], [16000, -94000], [14200, -95200]], nua: 290 },
  // 24 · hồ băng phía tây
  { loai: 'cut', tu: [0, 207000], den: null, qua: [[4000, -99000], [2200, -99400], [1400, -101200]], nua: 270 },
  // 25 · hồ băng: khe nứt giữa hai vách băng
  { loai: 'tat', tu: [0, 209200], den: [0, 220600], qua: [[8200, -100400], [8100, -102000], [7800, -103600]], nua: 290 },
  // 26 · hồ băng phía đông
  { loai: 'cut', tu: [0, 214600], den: null, qua: [[13600, -101200], [15200, -102000], [15600, -103800]], nua: 270 },
  // 27 · lễ hội phía tây
  { loai: 'vong', tu: [0, 228600], den: null, qua: [[-600, -110400], [-2400, -111200], [-2600, -113200]], nua: 270 },
  // 28 · rẽ khỏi vòng ngoài cồn cát
  { loai: 'cut', tu: [4, 6000], den: null, qua: [[13600, -12400], [15200, -11800], [15800, -10200]], nua: 250 },
  // 29 · từ cồn cát phía tây vòng lên cửa hẻm Yol
  { loai: 'vong', tu: [5, 6200], den: [0, 40000], qua: [[-3600, -19200], [-600, -20200], [2600, -19600]], nua: 260 },
  // 30 · hẻm Yol, ngách của ngách
  { loai: 'cut', tu: [8, 2700], den: null, qua: [[10000, -28000], [11600, -27400], [13000, -28000]], nua: 240, z: 40 },
  // 31 · vách đỏ, ngách phía tây
  { loai: 'cut', tu: [10, 2800], den: null, qua: [[400, -33200], [-1200, -32400], [-2800, -32800]], nua: 240 },
  // 32 · rẽ khỏi vòng ngoài thảo nguyên
  { loai: 'cut', tu: [14, 6800], den: null, qua: [[16400, -53800], [17800, -52600], [18200, -51000]], nua: 250 },
  // 33 · thảo nguyên phía tây, nhánh thứ hai
  { loai: 'cut', tu: [15, 3400], den: null, qua: [[-4200, -46600], [-5800, -45600]], nua: 250 },
  // 34 · bờ sông phía tây, nhánh thứ hai
  { loai: 'cut', tu: [17, 3200], den: null, qua: [[-1800, -65200], [-3200, -64000]], nua: 250 },
  // 35 · đèo phía đông vòng xuống cửa rừng
  { loai: 'vong', tu: [20, 4800], den: [0, 178200], qua: [[13800, -83000], [12600, -84600], [10600, -85600]], nua: 250 },
  // 36 · rẽ khỏi vòng ngoài rừng
  { loai: 'cut', tu: [23, 6000], den: null, qua: [[17600, -93000], [19200, -92200], [19800, -90600]], nua: 250 },
  // 37 · hồ băng phía tây, nhánh thứ hai
  { loai: 'cut', tu: [24, 4000], den: null, qua: [[1000, -98000], [-800, -97400], [-2200, -98200]], nua: 250 },
  // 38 · hồ băng phía đông, nhánh thứ hai
  { loai: 'cut', tu: [26, 4400], den: null, qua: [[16800, -101400], [17800, -100000]], nua: 250 },
  // 39 · lễ hội phía tây vòng lên khán đài
  { loai: 'vong', tu: [27, 5600], den: [0, 235800], qua: [[-1400, -115600], [600, -116800], [2400, -117000]], nua: 260 },
];

export const bamSo = (a: number, b: number, c = 0): number => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const muot = (k: number) => { const t = Math.max(0, Math.min(1, k)); return t * t * (3 - 2 * t); };
/** Nhiễu mịn 0..1 */
const nhieu = (x: number, y: number, c: number): number => {
  const i = Math.floor(x), j = Math.floor(y), a = muot(x - i), b = muot(y - j);
  const t = bamSo(i, j, c) * (1 - a) + bamSo(i + 1, j, c) * a, d = bamSo(i, j + 1, c) * (1 - a) + bamSo(i + 1, j + 1, c) * a;
  return t * (1 - b) + d * b;
};
/** Trung bình trượt cửa sổ 2·r + 1 */
const lamMuot = (a: number[], r: number): number[] => {
  const kq: number[] = [];
  let tong = 0;
  const lay = (i: number) => a[Math.max(0, Math.min(a.length - 1, i))]!;
  for (let i = -r; i <= r; i++) tong += lay(i);
  for (let i = 0; i < a.length; i++) { kq.push(tong / (2 * r + 1)); tong += lay(i + r + 1) - lay(i - r); }
  return kq;
};

export interface ViTri { i: number; s: number; u: number }

/** Một con đường trong mạng: điểm mẫu [a, b); tu / den = điểm mẫu của đường khác mà đầu / cuối nó nối vào (-1 = không nối: hai đầu đường chính, cuối đường cụt) */
export interface Doan { a: number; b: number; tu: number; den: number; loai: 'chinh' | LoaiNhanh }

export class DuongDua {
  /** Điểm mẫu cách nhau BUOC: vị trí, độ cao, hướng, độ cong (rad / đơn vị, dương = rẽ phải), chặng, nửa bề rộng, lề */
  x: number[] = []; y: number[] = []; z: number[] = []; g: number[] = []; k: number[] = []; c: number[] = [];
  nua: number[] = []; le: number[] = [];
  /** Tổng số điểm mẫu mọi con đường / riêng đường chính (đoạn 0) */
  n = 0; nc = 0;
  doan: Doan[] = [];
  /** Đoạn của từng điểm mẫu; quãng ngắn nhất còn lại tới đích (qua mọi ngã rẽ, dùng để xếp hạng) */
  dg: number[] = []; con: number[] = [];
  /** Khúc đầu của mỗi ngã rẽ (từ đường mẹ tới ngay ngoài cổng gỗ): bản đồ luôn vẽ, phần sau phải đi qua mới hiện */
  mieng!: Uint8Array;
  /** Cổng gỗ ở đầu / cuối mỗi ngã rẽ: điểm mẫu vừa ra khỏi đường kia */
  cong: number[] = [];
  private hash = new Map<number, number[]>();
  /** Vạch xuất phát và vạch đích (theo s) */
  readonly xuatPhat = 900;
  dich = 0;
  /** Quãng đầu / cuối từng chặng */
  s0: number[] = [];
  // Lưới góc ô mặt đất
  gx = 0; gy = 0; nx = 0; ny = 0;
  cao!: Float32Array;
  /** Mực nước ở góc ô (-1e9 = không có nước) */
  nuoc!: Float32Array;
  /** Khối thô được vẽ mịn */
  min!: Uint8Array;
  /** Điểm mẫu gần nhất và khoảng cách tới đường tâm của từng góc ô */
  gan!: Int32Array; xa!: Float32Array;
  vat: VatDua[] = [];
  canh: CanhVat[] = [];
  cau: Cau[] = [];
  /** Các chỗ lội sông (s giữa sông) */
  loi: number[] = [];
  song: { x: number; y: number }[] = [];
  readonly mucSong = 372;
  readonly songRong = 330;

  constructor() {
    this.dungTam();
    for (const v of NHANH) this.themNhanh(v);
    this.dungMang();
    this.dungSong();
    this.dungDat();
    this.dungVat();
    this.dungCanh();
  }

  private dungTam(): void {
    const k: number[] = [], z: number[] = [];
    let zCuoi = 0;
    CHANG.forEach((ch, c) => {
      this.s0.push(k.length * BUOC);
      const dau = k.length;
      for (const [loai, a, r = 0, zToi = zCuoi] of ch.doan) {
        const dai = loai === 'T' ? a : (a * Math.PI * r) / 180, so = Math.max(1, Math.round(dai / BUOC));
        const cong = loai === 'T' ? 0 : ((loai === 'R' ? 1 : -1) * a * Math.PI) / 180 / (so * BUOC);
        for (let i = 0; i < so; i++) { k.push(cong); z.push(zCuoi + ((zToi - zCuoi) * (i + 1)) / so); this.c.push(c); }
        zCuoi = zToi;
      }
      // Gợn đồi dọc đường, tắt dần ở hai đầu chặng
      const so = k.length - dau;
      if (ch.gon) for (let i = 0; i < so; i++) z[dau + i]! += ch.gon * Math.min(1, i / 14, (so - 1 - i) / 14) * (Math.sin((i * BUOC) / 330) * 0.65 + Math.sin((i * BUOC) / 610 + 1) * 0.6);
    });
    this.n = k.length;
    this.k = lamMuot(k, 3);
    this.z = lamMuot(z, 5);
    this.nua = lamMuot(this.c.map((c) => CHANG[c]!.nua), 9);
    this.le = lamMuot(this.c.map((c) => CHANG[c]!.le), 9);
    let x = 0, y = 0, g = -Math.PI / 2;
    for (let i = 0; i < this.n; i++) {
      this.x.push(x); this.y.push(y); this.g.push(g);
      const g2 = g + this.k[i]! * BUOC;
      this.dg.push(0);
      x += Math.cos((g + g2) / 2) * BUOC;
      y += Math.sin((g + g2) / 2) * BUOC;
      g = g2;
    }
    this.dich = (this.n - 1) * BUOC - 1800;
    this.nc = this.n;
    this.doan.push({ a: 0, b: this.n, tu: -1, den: -1, loai: 'chinh' });
  }

  /** Thêm một ngã rẽ: đường cong trơn qua các điểm `qua`, độ cao nối êm vào đường nó tách ra / nhập vào */
  private themNhanh(v: Nhanh): void {
    const tim = ([d, s]: [number, number]) => { const g = this.doan[d]!; return Math.max(g.a, Math.min(g.b - 1, g.a + Math.round(s / BUOC))); };
    const tu = tim(v.tu), den = v.den ? tim(v.den) : -1, a = this.n;
    const P: [number, number][] = [[this.x[tu]!, this.y[tu]!], ...v.qua];
    if (den >= 0) P.push([this.x[den]!, this.y[den]!]);
    // Catmull-Rom hướng tâm rồi lấy mẫu lại cách đều
    const min: [number, number][] = [];
    for (let i = 0; i < P.length - 1; i++) {
      const p1 = P[i]!, p2 = P[i + 1]!, p0 = P[i - 1] ?? [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]], p3 = P[i + 2] ?? [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
      const kc = (m: readonly number[], n: readonly number[]) => Math.max(1, Math.sqrt(hyp(n[0]! - m[0]!, n[1]! - m[1]!))), d1 = kc(p0, p1), d2 = kc(p1, p2), d3 = kc(p2, p3);
      const cr = (m: 0 | 1, k: number) => {
        const t1 = (p1[m]! - p0[m]!) / d1 - (p2[m]! - p0[m]!) / (d1 + d2) + (p2[m]! - p1[m]!) / d2, t2 = (p2[m]! - p1[m]!) / d2 - (p3[m]! - p1[m]!) / (d2 + d3) + (p3[m]! - p2[m]!) / d3;
        const u = t1 * d2, w = t2 * d2, e = p1[m]! - p2[m]!;
        return p1[m]! + u * k + (-3 * e - 2 * u - w) * k * k + (2 * e + u + w) * k * k * k;
      };
      for (let j = 0; j < 40; j++) min.push([cr(0, j / 40), cr(1, j / 40)]);
    }
    min.push(P[P.length - 1]!);
    const L = [0];
    for (let i = 1; i < min.length; i++) L.push(L[i - 1]! + hyp(min[i]![0] - min[i - 1]![0], min[i]![1] - min[i - 1]![1]));
    const dai = L[L.length - 1]!, so = Math.max(8, Math.round(dai / BUOC)) + 1, X: number[] = [], Y: number[] = [], G: number[] = [];
    for (let i = 0, j = 0; i < so; i++) {
      const s = (dai * i) / (so - 1);
      while (j < L.length - 2 && L[j + 1]! < s) j++;
      const k = (s - L[j]!) / Math.max(1e-6, L[j + 1]! - L[j]!);
      X.push(min[j]![0] + (min[j + 1]![0] - min[j]![0]) * k); Y.push(min[j]![1] + (min[j + 1]![1] - min[j]![1]) * k);
    }
    // Hướng liên tục (không nhảy 2π) để nội suy được
    for (let i = 0; i < so; i++) {
      const p = Math.max(0, i - 1), q = Math.min(so - 1, i + 1);
      let g = Math.atan2(Y[q]! - Y[p]!, X[q]! - X[p]!);
      if (i) g = G[i - 1]! + Math.atan2(Math.sin(g - G[i - 1]!), Math.cos(g - G[i - 1]!));
      G.push(g);
    }
    // Độ cao: đi thẳng từ đầu tới cuối; còn trong tầm đường kia thì theo đúng độ cao đường kia
    const c = this.c[tu]!, z0 = this.z[tu]!, z1 = den >= 0 ? this.z[den]! : z0 + (v.z ?? 0), Z: number[] = [];
    const theo = (i: number, m: number): [number, number] => {
      const g = this.doan[this.dg[m]!]!;
      let gan = m, tot = 1e18;
      for (let j = Math.max(g.a, m - 45); j <= Math.min(g.b - 1, m + 45); j++) { const e = (X[i]! - this.x[j]!) ** 2 + (Y[i]! - this.y[j]!) ** 2; if (e < tot) { tot = e; gan = j; } }
      return [this.caoTam(X[i]!, Y[i]!, gan), 1 - muot((Math.sqrt(tot) - this.nua[gan]! - this.le[gan]! * 0.6) / 500)];
    };
    for (let i = 0; i < so; i++) {
      let z = z0 + (z1 - z0) * muot(i / (so - 1));
      const [zt, kt] = theo(i, tu);
      if (i < 45) z += (zt - z) * kt;
      if (den >= 0 && so - i < 45) { const [zd, kd] = theo(i, den); z += (zd - z) * kd; }
      Z.push(z);
    }
    for (let i = 0; i < so; i++) {
      this.x.push(X[i]!); this.y.push(Y[i]!); this.g.push(G[i]!);
      this.k.push(i && i < so - 1 ? (G[i + 1]! - G[i - 1]!) / (2 * BUOC) : 0);
      this.c.push(c);
      // Cuối đường cụt phình ra thành bãi quay đầu
      this.nua.push(den < 0 ? v.nua + 140 * muot((i - so + 9) / 7) : v.nua); this.le.push(70);
    }
    this.z.push(...lamMuot(Z, 6));
    this.n = this.x.length;
    this.doan.push({ a, b: this.n, tu, den, loai: v.loai });
    for (let i = a; i < this.n; i++) this.dg.push(this.doan.length - 1);
  }

  /** Bảng tra điểm mẫu theo ô và quãng còn lại tới đích của mọi điểm mẫu */
  private dungMang(): void {
    for (let i = 0; i < this.n; i++) {
      const k = Math.floor(this.x[i]! / O_TRA) * 4096 + Math.floor(this.y[i]! / O_TRA), ds = this.hash.get(k);
      if (ds) ds.push(i); else this.hash.set(k, [i]);
    }
    this.mieng = new Uint8Array(this.n);
    /** Từ đầu (buoc 1) hoặc cuối (buoc -1) nhánh đi vào tới khi ra khỏi hẳn đường nó nối vào */
    const raKhoi = (tu: number, noi: number, buoc: 1 | -1): number => {
      const g = this.doan[this.dg[noi]!]!, nh = this.doan[this.dg[tu]!]!;
      let i = tu;
      for (; i > nh.a && i < nh.b - 1 || i === tu; i += buoc) {
        let e = 1e9;
        for (let j = Math.max(g.a, noi - 60); j <= Math.min(g.b - 1, noi + 60); j++) e = Math.min(e, hyp(this.x[i]! - this.x[j]!, this.y[i]! - this.y[j]!) - this.nua[j]! - this.le[j]!);
        if (e > 60) break;
      }
      return i;
    };
    for (const g of this.doan) {
      if (g.tu >= 0) { const i = raKhoi(g.a, g.tu, 1); this.cong.push(i); this.mieng.fill(1, g.a, Math.min(g.b, i + 3)); }
      if (g.den >= 0) this.cong.push(raKhoi(g.b - 1, g.den, -1));
    }
    this.con = new Array<number>(this.n).fill(1e9);
    const ke = new Map<number, number[]>(), noi = (a: number, b: number) => { for (const [p, q] of [[a, b], [b, a]] as const) ke.set(p, [...(ke.get(p) ?? []), q]); };
    for (const g of this.doan) { if (g.tu >= 0) noi(g.tu, g.a); if (g.den >= 0) noi(g.den, g.b - 1); }
    const cho: number[] = [];
    for (let i = Math.floor(this.dich / BUOC); i < this.nc; i++) { this.con[i] = this.dich - i * BUOC; cho.push(i); }
    while (cho.length) {
      const i = cho.pop()!, g = this.doan[this.dg[i]!]!, moi = (j: number, w: number) => { if (this.con[j]! > this.con[i]! + w + 1e-6) { this.con[j] = this.con[i]! + w; cho.push(j); } };
      for (const j of ke.get(i) ?? []) moi(j, 0);
      if (i > g.a) moi(i - 1, BUOC);
      if (i < g.b - 1 && i < this.dich / BUOC - 1) moi(i + 1, BUOC);
    }
  }

  /** Sông Orkhon chảy từ đông nam sang tây bắc, cắt đường đua ở giữa 3 đoạn thẳng của chặng */
  private dungSong(): void {
    const c = CHANG.findIndex((q) => q.ten.startsWith('Sông'));
    let s = this.s0[c]!;
    for (const [loai, a, r = 0] of CHANG[c]!.doan) {
      const dai = loai === 'T' ? a : (a * Math.PI * r) / 180;
      if (loai === 'T') this.loi.push(Math.round((s + dai / 2) / BUOC) * BUOC);
      s += Math.round(dai / BUOC) * BUOC;
    }
    const [p, q, t] = this.loi.map((v) => this.diem(v, 0)) as [ViTriThe, ViTriThe, ViTriThe];
    const nut = [[p.x + 12000, p.y + 5200], [p.x + 5000, p.y + 3600], [p.x + 700, p.y + 2000], [p.x, p.y], [q.x, q.y], [t.x, t.y], [t.x - 700, t.y - 2000], [t.x - 5000, t.y - 3600], [t.x - 12000, t.y - 5200]] as const;
    for (let i = 0; i < nut.length - 1; i++) {
      const lay = (j: number) => nut[Math.max(0, Math.min(nut.length - 1, j))]!;
      const [a, b, d, e] = [lay(i - 1), lay(i), lay(i + 1), lay(i + 2)], so = Math.ceil(hyp(d[0] - b[0], d[1] - b[1]) / 120);
      for (let j = 0; j < so; j++) {
        const v = j / so, cr = (m: 0 | 1) => 0.5 * (2 * b[m] + (d[m] - a[m]) * v + (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m]) * v * v + (3 * b[m] - a[m] - 3 * d[m] + e[m]) * v * v * v);
        this.song.push({ x: cr(0), y: cr(1) });
      }
    }
    // Lần qua sông thứ hai có cây cầu gỗ hẹp lệch sang phải: chạy trên cầu thì nhanh, trượt ra ngoài thì phải lội
    this.cau.push({ s0: this.loi[1]! - 480, s1: this.loi[1]! + 480, u0: 150, u1: 390, z: this.mucSong + 36 });
  }

  private dungDat(): void {
    const min = (a: number[]) => a.reduce((p, q) => Math.min(p, q)), max = (a: number[]) => a.reduce((p, q) => Math.max(p, q));
    const T = O_DAT * KHOI_THO;
    this.gx = Math.floor((min(this.x) - LE_BAN_DO) / T) * T;
    this.gy = Math.floor((min(this.y) - LE_BAN_DO) / T) * T;
    const kx = Math.ceil((max(this.x) + LE_BAN_DO - this.gx) / T), ky = Math.ceil((max(this.y) + LE_BAN_DO - this.gy) / T);
    this.nx = kx * KHOI_THO + 1;
    this.ny = ky * KHOI_THO + 1;
    const N = this.nx * this.ny;
    this.cao = new Float32Array(N);
    this.nuoc = new Float32Array(N).fill(-1e9);
    this.gan = new Int32Array(N).fill(-1);
    this.xa = new Float32Array(N).fill(1e9);
    const khoa = new Float32Array(N).fill(1e9);
    const wt = new Float32Array(N), wz = new Float32Array(N);
    // Quét quanh từng điểm mẫu: gần thì mọi góc ô, xa thì chỉ góc của khối thô
    const quet = (tam: number, buocMau: number, buocO: number) => {
      for (let i = 0; i < this.n; i += buocMau) {
        const X = this.x[i]!, Y = this.y[i]!, le = this.nua[i]!, mep = le + this.le[i]!;
        const le0 = (v: number, g0: number) => Math.max(0, Math.ceil((v - tam - g0) / O_DAT / buocO) * buocO);
        const i1 = Math.min(this.nx - 1, Math.floor((X + tam - this.gx) / O_DAT)), j1 = Math.min(this.ny - 1, Math.floor((Y + tam - this.gy) / O_DAT));
        for (let j = le0(Y, this.gy); j <= j1; j += buocO) for (let q = le0(X, this.gx); q <= i1; q += buocO) {
          const dx = this.gx + q * O_DAT - X, dy = this.gy + j * O_DAT - Y, d2 = dx * dx + dy * dy;
          if (d2 > tam * tam) continue;
          const d = Math.sqrt(d2), o = j * this.nx + q, w = 1 / Math.pow(Math.max(40, d - le * 0.8), 3) ;
          wt[o]! += w; wz[o]! += w * this.z[i]!;
          const kh = d <= mep ? d - le : 1e5 + d - mep;
          if (kh < khoa[o]!) { khoa[o] = kh; this.xa[o] = d; this.gan[o] = i; }
        }
      }
    };
    quet(TAM_MIN + 700, 1, 1);
    quet(LE_BAN_DO + 3000, 10, KHOI_THO);
    const dai = (f: (c: Chang) => number) => lamMuot(this.c.map((c) => f(CHANG[c]!)), 12);
    const doi = dai((c) => c.doi), nui = dai((c) => c.nui), nuiXa = dai((c) => c.nuiXa), vach = dai((c) => c.vach + c.tuong);
    for (let j = 0; j < this.ny; j++) for (let q = 0; q < this.nx; q++) {
      const o = j * this.nx + q, i = this.gan[o]!;
      if (i < 0) { this.cao[o] = 200; continue; }
      const x = this.gx + q * O_DAT, y = this.gy + j * O_DAT, d = this.xa[o]!, mep = this.nua[i]! + this.le[i]!;
      let h = wz[o]! / wt[o]!;
      // Mặt đường lấy đúng độ cao đường tâm (nội suy theo chỗ chiếu xuống), ra ngoài mới hoà vào trung bình
      const trong = 1 - muot((d - this.nua[i]!) / Math.max(120, this.le[i]!));
      if (trong > 0) h += (this.caoTam(x, y, i) - h) * trong;
      h += doi[i]! * (nhieu(x / 1100, y / 1100, 1) - 0.35) * muot((d - this.nua[i]! * 0.9) / 900);
      h += vach[i]! * (0.8 + 0.4 * nhieu(x / 500, y / 500, 2)) * muot((d - mep - 20) / 260);
      h += nui[i]! * (0.35 + 1.5 * nhieu(x / 2300, y / 2300, 3) + 0.35 * nhieu(x / 700, y / 700, 4)) * muot((d - mep - nuiXa[i]!) / 3400);
      this.cao[o] = h;
    }
    // Lòng sông
    for (const p of this.song) {
      const R = this.songRong * 1.9;
      for (let j = Math.max(0, Math.ceil((p.y - R - this.gy) / O_DAT)); j <= Math.min(this.ny - 1, (p.y + R - this.gy) / O_DAT); j++) for (let q = Math.max(0, Math.ceil((p.x - R - this.gx) / O_DAT)); q <= Math.min(this.nx - 1, (p.x + R - this.gx) / O_DAT); q++) {
        const d = hyp(this.gx + q * O_DAT - p.x, this.gy + j * O_DAT - p.y), o = j * this.nx + q;
        if (d > R) continue;
        this.nuoc[o] = this.mucSong;
        const day = this.mucSong - 62, k = muot((d - this.songRong * 0.55) / (R - this.songRong * 0.55));
        this.cao[o] = Math.min(this.cao[o]!, day + k * 420);
      }
    }
    // Khối thô nào gần đường thì vẽ mịn
    this.min = new Uint8Array(kx * ky);
    for (let b = 0; b < ky; b++) for (let a = 0; a < kx; a++) {
      const o = (b * this.nx + a) * KHOI_THO;
      const mucXa = Math.min(this.xa[o]!, this.xa[o + KHOI_THO]!, this.xa[o + KHOI_THO * this.nx]!, this.xa[o + KHOI_THO * this.nx + KHOI_THO]!);
      if (mucXa < TAM_MIN - 300 || (this.nuoc[o]! > -1e8 && mucXa < 1e8)) this.min[b * kx + a] = mucXa < TAM_MIN ? 1 : 0;
    }
  }
  /** Độ cao đường tâm ở chỗ (x, y) chiếu xuống gần điểm mẫu i */
  private caoTam(x: number, y: number, i: number): number {
    const g = this.doan[this.dg[i]!]!, d = ((x - this.x[i]!) * Math.cos(this.g[i]!) + (y - this.y[i]!) * Math.sin(this.g[i]!)) / BUOC, a = Math.max(g.a, Math.min(g.b - 1.001, i + d)), j = Math.floor(a);
    return this.z[j]! + (this.z[j + 1]! - this.z[j]!) * (a - j);
  }

  // ─── Tra cứu ───

  /** Điểm (s, u) trên đường: toạ độ và hướng chạy */
  diem(s: number, u: number): ViTriThe {
    const v = Math.max(0, Math.min(this.n - 1.001, s / BUOC)), i = Math.min(Math.floor(v), this.doan[this.dg[Math.floor(v)]!]!.b - 2), k = Math.min(1, v - i);
    const g = this.g[i]! + (this.g[i + 1]! - this.g[i]!) * k;
    return { x: this.x[i]! + (this.x[i + 1]! - this.x[i]!) * k - Math.sin(g) * u, y: this.y[i]! + (this.y[i + 1]! - this.y[i]!) * k + Math.cos(g) * u, goc: g };
  }
  /** Chiếu (x, y) xuống mạng đường: con đường đang đứng trên (sâu trong mặt đường nhất), ngoài mọi đường thì đường có mép gần nhất */
  chieu(x: number, y: number, cu: number): ViTri {
    const cx = Math.floor(x / O_TRA), cy = Math.floor(y / O_TRA);
    let i = cu, tot = 1e18;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const j of this.hash.get((cx + a) * 4096 + cy + b) ?? []) {
      const d = hyp(x - this.x[j]!, y - this.y[j]!), lim = this.nua[j]! + this.le[j]! - LE_NGUA, k = d <= lim ? d - this.nua[j]! : 1e5 + d - lim;
      if (k < tot) { tot = k; i = j; }
    }
    return this.taiMau(x, y, i);
  }
  /** Chiếu (x, y) xuống riêng một đoạn, tìm quanh điểm mẫu cu của đoạn đó */
  chieuDoan(x: number, y: number, cu: number): ViTri {
    const g = this.doan[this.dg[cu]!]!;
    let i = cu, tot = 1e18;
    for (let j = Math.max(g.a, cu - 12); j <= Math.min(g.b - 1, cu + 16); j++) {
      const dx = x - this.x[j]!, dy = y - this.y[j]!, d = dx * dx + dy * dy;
      if (d < tot) { tot = d; i = j; }
    }
    return this.taiMau(x, y, i);
  }
  private taiMau(x: number, y: number, i: number): ViTri {
    const dx = x - this.x[i]!, dy = y - this.y[i]!, cg = Math.cos(this.g[i]!), sg = Math.sin(this.g[i]!), g = this.doan[this.dg[i]!]!;
    return { i, s: Math.max(g.a * BUOC, Math.min((g.b - 1) * BUOC, i * BUOC + Math.max(-BUOC, Math.min(BUOC, dx * cg + dy * sg)))), u: -dx * sg + dy * cg };
  }
  /** Quãng ngắn nhất còn lại tới đích khi đang ở (i, s) */
  conLai(i: number, s: number): number {
    const g = this.doan[this.dg[i]!]!, k = s / BUOC - i, j = Math.max(g.a, Math.min(g.b - 1, i + (k >= 0 ? 1 : -1)));
    return this.con[i]! + (this.con[j]! - this.con[i]!) * Math.abs(k);
  }
  /** Khoảng cách từ (x, y) tới mép (kể cả lề) của con đường gần nhất: âm = đang ở trong một con đường nào đó */
  ngoaiLe(x: number, y: number): number {
    const v = this.chieu(x, y, 0);
    return hyp(x - this.x[v.i]!, y - this.y[v.i]!) - this.nua[v.i]! - this.le[v.i]!;
  }
  private luoi(a: Float32Array, x: number, y: number): number {
    const fx = Math.max(0, Math.min(this.nx - 1.001, (x - this.gx) / O_DAT)), fy = Math.max(0, Math.min(this.ny - 1.001, (y - this.gy) / O_DAT)), i = Math.floor(fx), j = Math.floor(fy), kx = fx - i, ky = fy - j, o = j * this.nx + i;
    return (a[o]! * (1 - kx) + a[o + 1]! * kx) * (1 - ky) + (a[o + this.nx]! * (1 - kx) + a[o + this.nx + 1]! * kx) * ky;
  }
  /** Độ cao mặt đất (chưa tính cầu) */
  caoDat(x: number, y: number): number { return this.luoi(this.cao, x, y); }
  cauTai(s: number, u: number): Cau | undefined { return this.cau.find((c) => s > c.s0 && s < c.s1 && u > c.u0 - 25 && u < c.u1 + 25); }
  /** Độ sâu nước (0 = khô) */
  sauNuoc(x: number, y: number): number {
    const o = Math.round((y - this.gy) / O_DAT) * this.nx + Math.round((x - this.gx) / O_DAT);
    return (this.nuoc[o] ?? -1e9) < -1e8 ? 0 : Math.max(0, this.mucSong - this.caoDat(x, y));
  }
  /** Loại mặt đất (không tính nước, cầu, vũng bùn) */
  matDat(i: number, u: number): MatDat {
    const c = CHANG[this.c[i]!]!;
    if (Math.abs(u) > this.nua[i]!) return c.ngoai;
    // Mảng băng trơn trong hẻm Yol
    if (c.ngoai === 'da' && c.vach && this.bangYol(i, u)) return 'bang';
    return c.duong;
  }
  /** Đường chính ở s có ngã rẽ gần đó (không đặt vật cản, vật phẩm chỗ ngã ba) */
  ganRe(s: number, tam = 1000): boolean {
    return this.doan.some((g) => g.tu >= 0 && (Math.abs(g.tu * BUOC - s) < tam || (g.den >= 0 && Math.abs(g.den * BUOC - s) < tam)));
  }
  bangYol(i: number, u: number): boolean { return nhieu(i / 7, u / 260 + 50, 9) > 0.7; }

  // ─── Vật cản, cảnh hai bên ───

  private dungVat(): void {
    let hat = 1;
    const rnd = () => bamSo(hat++, 77, 5);
    const them = (loai: VatDua['loai'], s: number, u: number, dai = 0, r = 0) => { const p = this.diem(s, u); this.vat.push({ loai, s, u, x: p.x, y: p.y, goc: p.goc, dai, r, hat: hat++ }); };
    // Thưa: cứ 1200–1900 đơn vị một chỗ phải xử lý; mỗi chặng một kiểu thử tài
    let truocDay = 0;
    for (let s = this.xuatPhat + 3000; s < this.dich - 1800; s += 1200 + rnd() * 700) {
      const i = Math.round(s / BUOC), c = this.c[i]!, nua = this.nua[i]!, cong = Math.abs(this.k[i]!) > 1 / 1300;
      if (this.loi.some((q) => Math.abs(q - s) < 1000) || this.ganRe(s)) continue;
      const h = rnd(), u = (rnd() - 0.5) * 1.3 * nua;
      if (c === 1 || c === 2 || c === 5) {
        // Hẻm, vách, đèo: đá lở nằm một bên đường, chỉ đặt ở chỗ không cua gấp
        if (!cong) { const ben = rnd() < 0.5 ? -1 : 1; them('da', s, ben * nua * (0.35 + 0.3 * rnd()), 0, 62); if (h < 0.4) them('go', s + 750, -ben * nua * 0.45, nua * 0.95); }
      } else if (c === 6) {
        // Rừng: luồn giữa các gốc thông
        for (let q = 0; q < 3; q++) them('cay', s + q * 270, (((q + truocDay) % 3) - 1) * nua * 0.58 + (rnd() - 0.5) * 160, 0, 40);
        if (h < 0.55) them('go', s + 780, 0, nua * 2);
        truocDay++;
      } else if (c === 7) {
        if (h < 0.6) them('nut', s, u * 0.7, nua * (0.9 + 0.7 * rnd())); else { them('da', s, u, 0, 70); them('da', s + 200, u + (u > 0 ? -430 : 430), 0, 58); }
      } else if (cong && c !== 0) continue;
      else if (h < 0.5) them('rao', s, rnd() < 0.4 ? 0 : (rnd() < 0.5 ? -1 : 1) * nua * 0.45, rnd() < 0.4 ? nua * 2 : nua * 1.1);
      else if (h < 0.75 && c !== 0) them('bun', s, u, 0, 170);
      else { them('da', s, u, 0, 66); }
    }
    // Ngã rẽ: hẹp hơn nên vật cản nhỏ và thưa, tránh hai đầu và khúc cua gấp
    for (const g of this.doan) if (g.loai !== 'chinh') for (let s = g.a * BUOC + 1700; s < (g.b - 1) * BUOC - 1500; s += 1300 + rnd() * 700) {
      const i = Math.round(s / BUOC), c = this.c[i]!, nua = this.nua[i]!, h = rnd(), u = (rnd() < 0.5 ? -1 : 1) * nua * (0.35 + 0.3 * rnd());
      if (Math.abs(this.k[i]!) > 1 / 1100 || this.ganRe(s) || this.sauNuoc(this.x[i]!, this.y[i]!) > 0) continue;
      if (c === 7) them(h < 0.6 ? 'nut' : 'da', s, h < 0.6 ? 0 : u, nua * 1.3, 50);
      else if (c === 6) them(h < 0.5 ? 'cay' : 'go', s, h < 0.5 ? u : 0, nua * 2, 40);
      else if (h < 0.5) them('da', s, u, 0, 52);
      else them(c === 1 || c === 2 || c === 5 ? 'go' : 'rao', s, u * 0.6, nua * 1.2);
    }
    // Rào kín cả đường trước khán đài: cú nhảy cuối cùng
    them('rao', this.dich - 2300, 0, 1500);
    this.vat.sort((a, b) => a.s - b.s);
  }

  private dungCanh(): void {
    const LOAI: CanhVat['loai'][][] = [
      ['coKho', 'coKho', 'coKho', 'daDo'], ['daNui', 'da', 'da'], ['daDo', 'daDo', 'coKho'], ['laCo', 'laCo', 'laCo', 'da', 'leu'], ['cay', 'cay', 'laCo', 'thong', 'da'],
      ['daNui', 'da', 'thong', 'thong'], ['thong', 'thong', 'thong', 'cay'], ['bangDung', 'thongTuyet', 'thongTuyet'], ['laCo', 'leu', 'laCo', 'cay'],
    ];
    const DAY = [0.5, 0.5, 0.5, 0.5, 0.7, 0.75, 1.7, 0.5, 0.8];
    const o = new Set<number>();
    for (let i = 4; i < this.n - 4; i += 2) for (const ben of [-1, 1]) for (let q = 0; q < 4; q++) {
      const c = this.c[i]!, h = bamSo(i, ben * 7 + q, 11);
      if (h > DAY[c]! * 0.3) continue;
      const loai = LOAI[c]![Math.floor(bamSo(i, ben * 7 + q, 12) * LOAI[c]!.length)]!;
      const rong = loai === 'leu' ? 260 : 110;
      const xa = this.nua[i]! + this.le[i]! + rong + (CHANG[c]!.vach + CHANG[c]!.tuong ? 260 : 0) + bamSo(i, ben * 7 + q, 13) * 1500;
      const p = this.diem(i * BUOC, ben * xa);
      const k = Math.round((p.y - this.gy) / O_DAT) * this.nx + Math.round((p.x - this.gx) / O_DAT);
      const m = this.gan[k]!;
      // Không lấn vào khúc đường khác, không mọc giữa sông, không đứng chồng nhau
      if (m < 0 || this.xa[k]! < this.nua[m]! + this.le[m]! + rong * 0.8 || this.nuoc[k]! > -1e8 && this.cao[k]! < this.mucSong + 30) continue;
      const khoa = Math.round(p.x / (rong * 1.7)) * 100003 + Math.round(p.y / (rong * 1.7));
      if (o.has(khoa)) continue;
      o.add(khoa);
      this.canh.push({ loai, x: p.x, y: p.y, goc: h * 40, hat: i * 8 + q, to: 0.8 + 0.6 * bamSo(i, q, 14) });
    }
    // Khán đài, lều hội hai bên đoạn về đích; đống đá ovoo buộc khăn xanh trên đỉnh đèo và đầu thảo nguyên
    for (let s = this.dich - 3600; s < this.dich + 1300; s += 620) for (const ben of [-1, 1]) {
      const p = this.diem(s, ben * (700 + 500 + 170));
      this.canh.push({ loai: 'khanDai', x: p.x, y: p.y, goc: p.goc + (ben > 0 ? -Math.PI / 2 : Math.PI / 2), hat: Math.round(s), to: 1 });
    }
    for (const [c, k] of [[3, 0.05], [5, 0.62], [7, 0.02]] as const) {
      const s = this.s0[c]! + k * ((this.s0[c + 1] ?? 0) - this.s0[c]!), i = Math.round(s / BUOC), p = this.diem(s, this.nua[i]! + this.le[i]! + 150);
      this.canh.push({ loai: 'ovoo', x: p.x, y: p.y, goc: 0, hat: c, to: 1 });
    }
    const kd = this.canh.filter((v) => v.loai === 'khanDai' || v.loai === 'ovoo');
    this.canh = this.canh.filter((v) => kd.includes(v) || !kd.some((q) => hyp(q.x - v.x, q.y - v.y) < 480));
  }
}
export interface ViTriThe { x: number; y: number; goc: number }

let duongNho: DuongDua | null = null;
/** Đường đua (cố định, dựng một lần lúc vào map đua) */
export const duongDua = (): DuongDua => (duongNho ??= new DuongDua());

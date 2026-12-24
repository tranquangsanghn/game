// Đường đua ngựa Mông Cổ: một con đường ngoằn ngoèo duy nhất từ sa mạc Gobi (nam) lên lễ hội Naadam (bắc), qua cồn cát, hẻm núi, vách đá, thảo nguyên,
// sông, đèo núi, rừng thông, hồ băng. File này chỉ có hình học (không vẽ, không có trạng thái cuộc đua): đường tâm, độ cao mặt đất, mặt nước, vật cản đứng yên.
// Toạ độ như Đảo Sinh Tồn: x đông, y nam, z lên (người cao 120). s = quãng dọc đường tâm, u = lệch ngang (âm = trái, dương = phải theo chiều chạy).
import { hyp } from './toan';

/** Khoảng cách hai điểm mẫu của đường tâm */
export const BUOC = 100;
/** Cạnh một ô mặt đất, số ô mỗi khối thô (vùng xa đường vẽ bằng khối thô) */
export const O_DAT = 120;
export const KHOI_THO = 4;
/** Mặt đất vẽ mịn trong chừng này quanh đường tâm */
const TAM_MIN = 2900;
const LE_BAN_DO = 9600;

export type MatDat = 'cat' | 'da' | 'do' | 'co' | 'dat' | 'tuyet' | 'bang' | 'nuoc' | 'cau' | 'bun';

export interface Chang {
  ten: string; icon: string;
  /** Nửa bề rộng mặt đường; lề chạy được thêm mỗi bên (chậm hơn), hết lề là bị chặn */
  nua: number; le: number;
  /** Mặt đường / hai bên */
  duong: MatDat; ngoai: MatDat;
  /** Gợn lên xuống dọc đường · đồi hai bên · núi xa (cao, cách lề) · vách dựng sát lề */
  gon: number; doi: number; nui: number; nuiXa: number; vach: number;
  /** Các đoạn: T = thẳng [dài], R / L = cua phải / trái [độ, bán kính]; z = độ cao cuối đoạn */
  doan: [loai: 'T' | 'R' | 'L', a: number, r?: number, z?: number][];
}

export const CHANG: Chang[] = [
  { ten: 'Cồn cát Khongor', icon: '🏜️', nua: 580, le: 420, duong: 'cat', ngoai: 'cat', gon: 105, doi: 300, nui: 700, nuiXa: 900, vach: 0,
    doan: [['T', 2900], ['R', 45, 2600], ['L', 90, 2000], ['R', 95, 1700], ['T', 600], ['L', 100, 1400], ['R', 100, 1300], ['L', 50, 2000]] },
  { ten: 'Hẻm núi Yol', icon: '🏔️', nua: 390, le: 50, duong: 'da', ngoai: 'da', gon: 30, doi: 60, nui: 500, nuiXa: 200, vach: 640,
    doan: [['R', 60, 1300], ['L', 110, 1000], ['T', 500], ['R', 120, 900], ['L', 130, 850], ['R', 110, 850], ['T', 700], ['L', 50, 1300]] },
  { ten: 'Vách đỏ Bayanzag', icon: '⛰️', nua: 430, le: 110, duong: 'do', ngoai: 'do', gon: 0, doi: 90, nui: 700, nuiXa: 700, vach: 0,
    doan: [['R', 85, 1000, 80], ['T', 1500, 0, 230], ['L', 170, 800, 330], ['T', 3000, 0, 560], ['R', 170, 800, 660], ['T', 3000, 0, 880], ['L', 170, 800, 980], ['T', 1500, 0, 1050], ['R', 85, 1000, 1080]] },
  { ten: 'Thảo nguyên', icon: '🐎', nua: 850, le: 800, duong: 'co', ngoai: 'co', gon: 45, doi: 160, nui: 650, nuiXa: 1700, vach: 0,
    doan: [['T', 2500, 0, 1000], ['R', 40, 4600], ['T', 2600, 0, 850], ['L', 80, 3400], ['T', 2400, 0, 700], ['R', 40, 4200, 600]] },
  { ten: 'Sông Orkhon', icon: '🌊', nua: 540, le: 380, duong: 'dat', ngoai: 'co', gon: 0, doi: 130, nui: 700, nuiXa: 1300, vach: 0,
    doan: [['R', 75, 1600, 420], ['T', 1900, 0, 400], ['L', 150, 1300], ['T', 2100], ['R', 150, 1300], ['T', 2100], ['L', 75, 1600, 430]] },
  { ten: 'Đèo Khangai', icon: '🗻', nua: 410, le: 90, duong: 'dat', ngoai: 'da', gon: 0, doi: 100, nui: 1300, nuiXa: 500, vach: 0,
    doan: [['R', 85, 800, 560], ['T', 1800, 0, 760], ['L', 170, 720, 900], ['T', 2700, 0, 1220], ['R', 170, 720, 1350], ['T', 2700, 0, 1680], ['L', 170, 720, 1800], ['T', 1300, 0, 1900], ['R', 85, 1000, 1940],
      ['L', 60, 1700, 1720], ['R', 120, 1400, 1350], ['L', 60, 1700, 1080], ['T', 700, 0, 1000]] },
  { ten: 'Rừng thông', icon: '🌲', nua: 640, le: 320, duong: 'dat', ngoai: 'co', gon: 45, doi: 170, nui: 600, nuiXa: 900, vach: 0,
    doan: [['L', 70, 1500, 960], ['R', 125, 1200, 900], ['T', 900], ['L', 115, 1200, 860], ['R', 60, 1500, 800]] },
  { ten: 'Hồ băng Khövsgöl', icon: '❄️', nua: 800, le: 650, duong: 'bang', ngoai: 'tuyet', gon: 0, doi: 0, nui: 900, nuiXa: 1500, vach: 0,
    doan: [['T', 1700, 0, 700], ['R', 50, 2800, 700], ['T', 1500], ['L', 100, 2000], ['T', 1500], ['R', 50, 2800]] },
  { ten: 'Lễ hội Naadam', icon: '🏆', nua: 700, le: 500, duong: 'co', ngoai: 'co', gon: 40, doi: 130, nui: 700, nuiXa: 1500, vach: 0,
    doan: [['R', 65, 1500, 760], ['L', 130, 1200], ['R', 65, 1500], ['T', 6200, 0, 800]] },
];

/** Vật đứng yên. rao / go / nut = nhảy qua được (chắn từ u - dai / 2 tới u + dai / 2) · da / cay = khối cứng bán kính r · bun = vũng bùn bán kính r */
export interface VatDua { loai: 'rao' | 'go' | 'nut' | 'da' | 'cay' | 'bun'; s: number; u: number; x: number; y: number; goc: number; dai: number; r: number; hat: number }
/** Cảnh hai bên đường (không va chạm, nằm ngoài lề) */
export interface CanhVat { loai: 'thong' | 'thongTuyet' | 'cay' | 'da' | 'leu' | 'ovoo' | 'coKho' | 'laCo' | 'daDo' | 'bangDung' | 'daNui' | 'khanDai'; x: number; y: number; goc: number; hat: number; to: number }
/** Cầu gỗ bắc qua sông: dọc đường từ s0 tới s1, ngang từ u0 tới u1, cao z */
export interface Cau { s0: number; s1: number; u0: number; u1: number; z: number }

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

export class DuongDua {
  /** Điểm mẫu cách nhau BUOC: vị trí, độ cao, hướng, độ cong (rad / đơn vị, dương = rẽ phải), chặng, nửa bề rộng, lề */
  x: number[] = []; y: number[] = []; z: number[] = []; g: number[] = []; k: number[] = []; c: number[] = [];
  nua: number[] = []; le: number[] = [];
  n = 0;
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
      x += Math.cos((g + g2) / 2) * BUOC;
      y += Math.sin((g + g2) / 2) * BUOC;
      g = g2;
    }
    this.dich = (this.n - 1) * BUOC - 1800;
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
    const wt = new Float32Array(N), wz = new Float32Array(N);
    // Quét quanh từng điểm mẫu: gần thì mọi góc ô, xa thì chỉ góc của khối thô
    const quet = (tam: number, buocMau: number, buocO: number) => {
      for (let i = 0; i < this.n; i += buocMau) {
        const X = this.x[i]!, Y = this.y[i]!, le = this.nua[i]!;
        const le0 = (v: number, g0: number) => Math.max(0, Math.ceil((v - tam - g0) / O_DAT / buocO) * buocO);
        const i1 = Math.min(this.nx - 1, Math.floor((X + tam - this.gx) / O_DAT)), j1 = Math.min(this.ny - 1, Math.floor((Y + tam - this.gy) / O_DAT));
        for (let j = le0(Y, this.gy); j <= j1; j += buocO) for (let q = le0(X, this.gx); q <= i1; q += buocO) {
          const dx = this.gx + q * O_DAT - X, dy = this.gy + j * O_DAT - Y, d2 = dx * dx + dy * dy;
          if (d2 > tam * tam) continue;
          const d = Math.sqrt(d2), o = j * this.nx + q, w = 1 / Math.pow(Math.max(40, d - le * 0.8), 3) ;
          wt[o]! += w; wz[o]! += w * this.z[i]!;
          if (d < this.xa[o]!) { this.xa[o] = d; this.gan[o] = i; }
        }
      }
    };
    quet(TAM_MIN + 700, 1, 1);
    quet(LE_BAN_DO + 3000, 10, KHOI_THO);
    const dai = (f: (c: Chang) => number) => lamMuot(this.c.map((c) => f(CHANG[c]!)), 12);
    const doi = dai((c) => c.doi), nui = dai((c) => c.nui), nuiXa = dai((c) => c.nuiXa), vach = dai((c) => c.vach);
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
    const d = ((x - this.x[i]!) * Math.cos(this.g[i]!) + (y - this.y[i]!) * Math.sin(this.g[i]!)) / BUOC, a = Math.max(0, Math.min(this.n - 1.001, i + d)), j = Math.floor(a);
    return this.z[j]! + (this.z[j + 1]! - this.z[j]!) * (a - j);
  }

  // ─── Tra cứu ───

  /** Điểm (s, u) trên đường: toạ độ và hướng chạy */
  diem(s: number, u: number): ViTriThe {
    const a = Math.max(0, Math.min(this.n - 1.001, s / BUOC)), i = Math.floor(a), k = a - i;
    const g = this.g[i]! + (this.g[i + 1]! - this.g[i]!) * k;
    return { x: this.x[i]! + (this.x[i + 1]! - this.x[i]!) * k - Math.sin(g) * u, y: this.y[i]! + (this.y[i + 1]! - this.y[i]!) * k + Math.cos(g) * u, goc: g };
  }
  /** Chiếu (x, y) xuống đường tâm, chỉ tìm quanh điểm mẫu cũ (không nhảy sang khúc đường khác nằm cạnh) */
  chieu(x: number, y: number, cu: number): ViTri {
    let i = cu, tot = 1e18;
    for (let j = Math.max(0, cu - 8); j <= Math.min(this.n - 1, cu + 14); j++) {
      const dx = x - this.x[j]!, dy = y - this.y[j]!, d = dx * dx + dy * dy;
      if (d < tot) { tot = d; i = j; }
    }
    const dx = x - this.x[i]!, dy = y - this.y[i]!, cg = Math.cos(this.g[i]!), sg = Math.sin(this.g[i]!);
    return { i, s: Math.max(0, i * BUOC + Math.max(-BUOC, Math.min(BUOC, dx * cg + dy * sg))), u: -dx * sg + dy * cg };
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
      if (this.loi.some((q) => Math.abs(q - s) < 1000)) continue;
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
      const xa = this.nua[i]! + this.le[i]! + rong + (CHANG[c]!.vach ? 260 : 0) + bamSo(i, ben * 7 + q, 13) * 1500;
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

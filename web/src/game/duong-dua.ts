// Mê cung đua ngựa Mông Cổ: lưới MC_N × MC_N ô, tường cao bao kín và ngăn giữa các lối đi; 9 vùng đất chia theo 3 × 3 khu.
// File này chỉ có hình học (không vẽ, không có trạng thái cuộc đua): lối đi, độ cao mặt đất, mặt nước, vật cản đứng yên.
// Mê cung cố định, chỗ xuất phát và chỗ để ngọc thì mỗi ván một khác (`cap`, dua-ngua.ts chọn).
// Mọi lối đi nằm chung một dãy điểm mẫu: đoạn 0 = lối dài nhất, đoạn 1.. = lối tắt, lối vòng, ngõ cụt (xem `doan`); s = chỉ số điểm mẫu × BUOC nên mỗi đoạn có dải s riêng.
// Toạ độ như Đảo Sinh Tồn: x đông, y nam, z lên (người cao 120). s = quãng dọc đường tâm, u = lệch ngang (âm = trái, dương = phải theo chiều chạy).
import { hyp } from './toan';

/** Khoảng cách hai điểm mẫu của đường tâm */
export const BUOC = 100;
/** Cạnh một ô mặt đất, số ô mỗi khối thô (vùng xa đường vẽ bằng khối thô) */
export const O_DAT = 120;
export const KHOI_THO = 4;
/** Mặt đất vẽ mịn trong chừng này quanh đường tâm */
const TAM_MIN = 2400;
const LE_BAN_DO = 6600;
/** Ngựa không ra sát mép lề quá chừng này */
export const LE_NGUA = 45;
/** Cạnh ô của bảng tra điểm mẫu gần nhất (phải lớn hơn nửa bề rộng đường + lề lớn nhất) */
const O_TRA = 1200;
/** Mê cung: số ô mỗi cạnh, cạnh một ô (tim lối này tới tim lối kế bên), bán kính bo góc cua, hạt giống (cố định để người chơi nhớ được đường) */
export const MC_N = 13;
export const MC_D = 2700;
const MC_CUA = 850;
const MC_HAT = 299;
/** Số lối tắt / lối vòng đục thêm qua tường */
const MC_TAT = 5;
const MC_VONG = 5;
/** Xuất phát ở hai vòng ô ngoài cùng, ngọc cách tâm mê cung ít nhất chừng này ô về phía đối diện, đường ngắn nhất dài từ .. tới .. ô */
const CAP_XA = 3;
const CAP_DAI = [68, 94] as const;

export type MatDat = 'cat' | 'da' | 'do' | 'co' | 'dat' | 'tuyet' | 'bang' | 'nuoc' | 'cau' | 'bun';

export interface Chang {
  ten: string;
  /** Nửa bề rộng mặt đường; lề chạy được thêm mỗi bên (chậm hơn), hết lề là tường */
  nua: number; le: number;
  /** Mặt đường / hai bên */
  duong: MatDat; ngoai: MatDat;
  /** Tường mê cung cao chừng này (camera sau lưng ngựa cao ~250: thấp hơn là nhìn qua được sang lối bên) */
  tuong: number;
  /** Trên mặt đường có mảng băng trơn */
  mangBang?: boolean;
}

export const CHANG: Chang[] = [
  { ten: 'Cồn cát Khongor', nua: 500, le: 70, duong: 'cat', ngoai: 'cat', tuong: 420 },
  { ten: 'Hẻm núi Yol', nua: 430, le: 50, duong: 'da', ngoai: 'da', tuong: 640, mangBang: true },
  { ten: 'Vách đỏ Bayanzag', nua: 450, le: 60, duong: 'do', ngoai: 'do', tuong: 520 },
  { ten: 'Thảo nguyên', nua: 520, le: 70, duong: 'co', ngoai: 'co', tuong: 400 },
  { ten: 'Sông Orkhon', nua: 500, le: 70, duong: 'dat', ngoai: 'co', tuong: 400 },
  { ten: 'Đèo Khangai', nua: 440, le: 60, duong: 'dat', ngoai: 'da', tuong: 520 },
  { ten: 'Rừng thông', nua: 500, le: 70, duong: 'dat', ngoai: 'co', tuong: 400 },
  { ten: 'Hồ băng Khövsgöl', nua: 530, le: 70, duong: 'bang', ngoai: 'tuyet', tuong: 440 },
  { ten: 'Lễ hội Naadam', nua: 520, le: 70, duong: 'co', ngoai: 'co', tuong: 400 },
];
/** Vùng đất theo khu, từ bắc xuống nam, tây sang đông */
const KHU = [[6, 8, 7], [3, 4, 5], [2, 0, 1]];

/** Vật đứng yên. rao / go / nut = nhảy qua được (chắn từ u - dai / 2 tới u + dai / 2) · da / cay = khối cứng bán kính r · bun = vũng bùn bán kính r */
export interface VatDua { loai: 'rao' | 'go' | 'nut' | 'da' | 'cay' | 'bun'; s: number; u: number; x: number; y: number; goc: number; dai: number; r: number; hat: number }
/** Cảnh hai bên đường (không va chạm, nằm ngoài lề) */
export interface CanhVat { loai: 'thong' | 'thongTuyet' | 'cay' | 'da' | 'leu' | 'ovoo' | 'coKho' | 'laCo' | 'daDo' | 'bangDung' | 'daNui' | 'khanDai'; x: number; y: number; goc: number; hat: number; to: number }
/** Cầu gỗ bắc qua sông: dọc đường từ s0 tới s1, ngang từ u0 tới u1, cao z */
export interface Cau { s0: number; s1: number; u0: number; u1: number; z: number }

/** tat = lối tắt · vong = lối vòng (nối lại đường chính nhưng dài hơn) · cut = ngõ cụt */
export type LoaiNhanh = 'tat' | 'vong' | 'cut';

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
/** Bộ sinh số ngẫu nhiên theo hạt giống */
const ngauNhien = (hat: number) => { let i = 0; return () => bamSo(hat, i++, 41); };

/** Các lối đi của mê cung, mỗi lối là dãy ô (cột + hàng × MC_N, hàng 0 ở phía bắc): lối đầu = đường chính, các lối sau bắt đầu ở một ô đã có lối trước đi qua */
export function sinhMeCung(hat: number): { loai: 'chinh' | LoaiNhanh; o: number[]; /** hai ô có tường bị đục thông */ duc?: [number, number] }[] {
  const N = MC_N, rnd = ngauNhien(hat), vao = (N - 1) * N + (N >> 1), ra = N >> 1, cha = new Int32Array(N * N).fill(-2), HUONG = [-N, 1, N, -1];
  const ke = (o: number, h: number): number => { const c = o % N, r = Math.floor(o / N); return (h === 0 && r === 0) || (h === 1 && c === N - 1) || (h === 2 && r === N - 1) || (h === 3 && c === 0) ? -1 : o + HUONG[h]!; };
  // Đào hầm theo chiều sâu, hơi thích đi thẳng cho có quãng phi
  cha[vao] = -1;
  const chong: [number, number][] = [[vao, 0]];
  while (chong.length) {
    const [o, h0] = chong[chong.length - 1]!, ds = [0, 1, 2, 3].filter((h) => { const k = ke(o, h); return k >= 0 && cha[k] === -2; });
    if (!ds.length || (o === ra && chong.length > 1)) { chong.pop(); continue; }
    const h = ds.includes(h0) && rnd() < 0.3 ? h0 : ds[Math.floor(rnd() * ds.length)]!, k = ke(o, h);
    cha[k] = o;
    chong.push([k, h]);
  }
  const chinh: number[] = [];
  for (let o = ra; o >= 0; o = cha[o]!) chinh.unshift(o);
  const lo: ReturnType<typeof sinhMeCung> = [{ loai: 'chinh', o: chinh }], dung = new Uint8Array(N * N), thu = new Map(chinh.map((o, i) => [o, i]));
  for (const o of chinh) dung[o] = 1;
  /** Từ ô o ngược lên tới đường chính */
  const len = (o: number): number[] => { const kq = [o]; while (!thu.has(o)) kq.push((o = cha[o]!)); return kq; };
  // Đục thêm tường nối hai chỗ của đường chính: bớt được nhiều ô thì là lối tắt, không thì là lối vòng
  const ung: { o: number[]; duc: [number, number]; a: number; b: number; bot: number; xao: number }[] = [];
  for (let o = 0; o < N * N; o++) for (const h of [1, 2]) {
    const k = ke(o, h);
    if (k < 0 || cha[k] === o || cha[o] === k || cha[k] === -2 || cha[o] === -2) continue;
    const p = len(o), q = len(k), xuoi = thu.get(p[p.length - 1]!)! < thu.get(q[q.length - 1]!)!, [d, c] = xuoi ? [p, q] : [q, p], a = thu.get(d[d.length - 1]!)!, b = thu.get(c[c.length - 1]!)!;
    if (a !== b) ung.push({ o: [...d.reverse(), ...c], duc: [o, k], a, b, bot: b - a - (d.length + c.length - 1), xao: rnd() });
  }
  ung.sort((x, y) => x.xao - y.xao);
  const khoang: [number, number][] = [];
  for (const [loai, so, it, nhieuNhat] of [['tat', MC_TAT, 4, 12], ['vong', MC_VONG, -7, 0]] as const) {
    let n = 0;
    for (const u of ung) {
      if (n >= so || u.bot < it || u.bot > nhieuNhat || u.o.length < (loai === 'tat' ? 2 : 5) || u.o.slice(1, -1).some((o) => dung[o])) continue;
      if (loai === 'tat' && khoang.some(([a, b]) => u.a < b && a < u.b)) continue;
      if (loai === 'tat') khoang.push([u.a, u.b]);
      for (const o of u.o) dung[o] = 1;
      lo.push({ loai, o: u.o, duc: u.duc });
      n++;
    }
  }
  // Phần còn lại của cây là ngõ cụt: mỗi nhánh đi theo con dài nhất
  const con: number[][] = Array.from({ length: N * N }, () => []), sau = new Int32Array(N * N);
  for (let o = 0; o < N * N; o++) if (cha[o]! >= 0) con[cha[o]!]!.push(o);
  const doSau = (o: number): number => (sau[o] = 1 + Math.max(0, ...con[o]!.map(doSau)));
  doSau(vao);
  for (let o = 0; o < N * N; o++) if (dung[o]) ngoCut(o);
  function ngoCut(o: number): void {
    for (const k of con[o]!) if (!dung[k]) {
      const ds = [o];
      for (let v = k; v >= 0; v = con[v]!.filter((w) => !dung[w]).sort((x, y) => sau[y]! - sau[x]!)[0] ?? -1) { dung[v] = 1; ds.push(v); }
      lo.push({ loai: 'cut', o: ds });
      for (const v of ds.slice(1)) ngoCut(v);
    }
  }
  return lo;
}
/** Tâm ô */
export const tamO = (o: number): [number, number] => [((o % MC_N) - (MC_N - 1) / 2) * MC_D, (Math.floor(o / MC_N) - (MC_N - 1) / 2) * MC_D];

/** Trung bình trượt cửa sổ 2·r + 1 */
const lamMuot = (a: number[], r: number): number[] => {
  const kq: number[] = [];
  let tong = 0;
  const lay = (i: number) => a[Math.max(0, Math.min(a.length - 1, i))]!;
  for (let i = -r; i <= r; i++) tong += lay(i);
  for (let i = 0; i < a.length; i++) { kq.push(tong / (2 * r + 1)); tong += lay(i + r + 1) - lay(i - r); }
  return kq;
};

/** Đường chạy qua các điểm P (toàn góc vuông, bo tròn), điểm mẫu cách nhau BUOC: toạ độ, hướng, độ cong */
export function keDuong(P: [number, number][]): { x: number[]; y: number[]; g: number[]; k: number[] } {
  const min: [number, number][] = [P[0]!];
  for (let i = 1; i < P.length - 1; i++) {
    const [p, q, r] = [P[i - 1]!, P[i]!, P[i + 1]!], a = [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])] as const, b = [Math.sign(r[0] - q[0]), Math.sign(r[1] - q[1])] as const;
    if (a[0] === b[0] && a[1] === b[1]) continue;
    const cx = q[0] + (b[0] - a[0]) * MC_CUA, cy = q[1] + (b[1] - a[1]) * MC_CUA;
    for (let j = 0; j <= 24; j++) { const t = (j / 24) * (Math.PI / 2), c = Math.cos(t), s = Math.sin(t); min.push([cx + (-b[0] * c + a[0] * s) * MC_CUA, cy + (-b[1] * c + a[1] * s) * MC_CUA]); }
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
  return { x: X, y: Y, g: G, k: G.map((_, i) => (i && i < so - 1 ? (G[i + 1]! - G[i - 1]!) / (2 * BUOC) : 0)) };
}

export interface ViTri { i: number; s: number; u: number }

/** Một con đường trong mạng: điểm mẫu [a, b); tu / den = điểm mẫu của đường khác mà đầu / cuối nó nối vào (-1 = không nối: hai đầu đường chính, cuối đường cụt) */
export interface Doan { a: number; b: number; tu: number; den: number; loai: 'chinh' | LoaiNhanh }

export class DuongDua {
  /** Điểm mẫu cách nhau BUOC: vị trí, độ cao, hướng, độ cong (rad / đơn vị, dương = rẽ phải), chặng, nửa bề rộng, lề */
  x: number[] = []; y: number[] = []; z: number[] = []; g: number[] = []; k: number[] = []; c: number[] = [];
  nua: number[] = []; le: number[] = [];
  /** Tổng số điểm mẫu mọi con đường */
  n = 0;
  doan: Doan[] = [];
  /** Đoạn của từng điểm mẫu */
  dg: number[] = [];
  private keMau = new Map<number, number[]>();
  /** Ô mê cung: các ô kề đi sang được, điểm mẫu ở tâm ô, các chỗ tường bị đục (a × 1000 + b, a < b) */
  keO: number[][] = Array.from({ length: MC_N * MC_N }, () => []);
  mauO: number[] = [];
  duc = new Set<number>();
  /** Các cặp (ô xuất phát, ô để ngọc) theo 8 phía của chỗ xuất phát */
  cap: [number, number][][] = [];
  /** Tâm các ngã ba / ngã tư và các ngõ cụt (không đặt vật cản, vật phẩm sát đó) */
  private nga: [number, number][] = [];
  private hash = new Map<number, number[]>();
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
  /** Các khúc suối chảy dọc lối đi (s giữa khúc), điểm giữa dòng của từng khúc */
  loi: number[] = [];
  song: { x: number; y: number }[][] = [];
  readonly mucSong = 372;
  private uot!: Float32Array;
  /** Chỗ đàn cừu băng qua (s) */
  choCuu: number[] = [];

  constructor() {
    this.dungLoi();
    this.dungMang();
    this.dungSong();
    this.dungDat();
    this.dungVat();
    this.dungCanh();
    this.dungCap();
  }

  /** Vùng đất ở (x, y), ranh giới hơi lượn */
  private vung(x: number, y: number): number {
    const lay = (v: number, w: number) => Math.max(0, Math.min(2, Math.floor(((v + (nhieu(w / 1500, 3, 21) - 0.5) * 900) / (MC_N * MC_D) + 0.5) * 3)));
    return KHU[lay(y, x)]![lay(x, y)]!;
  }
  /** Độ cao nền (chưa có tường): bằng phẳng, đèo Khangai nhô cao, cồn cát và thảo nguyên gợn nhẹ */
  private nen(x: number, y: number): number {
    const K = (MC_N * MC_D) / 3, trong = (cx: number, cy: number, r: number) => 1 - muot(hyp(x - cx * K, y - cy * K) / r);
    const gon = 0.5 * (Math.sin(x / 430) + Math.sin(y / 390 + 1));
    return 400 + 800 * trong(1.05, 0, 5200) + 210 * trong(-1, 1, 5000) + gon * (75 * muot(trong(0, 1.1, 5600) * 2) + 45 * muot(trong(-1, 0, 5200) * 2) + 40 * muot(trong(-1, -1, 5200) * 2));
  }

  private dungLoi(): void {
    const lo = sinhMeCung(MC_HAT), mau = new Map<number, number>(), bac = new Map<number, number>();
    for (const l of lo) {
      const P = l.o.map(tamO), chinh = l.loai === 'chinh', cuoi = l.o[l.o.length - 1]!;
      l.o.forEach((o, i) => bac.set(o, (bac.get(o) ?? 0) + (i > 0 ? 1 : 0) + (i < l.o.length - 1 ? 1 : 0)));
      for (let i = 1; i < l.o.length; i++) { this.keO[l.o[i - 1]!]!.push(l.o[i]!); this.keO[l.o[i]!]!.push(l.o[i - 1]!); }
      if (l.duc) this.duc.add(Math.min(...l.duc) * 1000 + Math.max(...l.duc));
      const tu = chinh ? -1 : mau.get(l.o[0]!)!, den = chinh || l.loai === 'cut' ? -1 : mau.get(cuoi)!;
      this.themLoi(P, tu, den, l.loai);
      const g = this.doan[this.doan.length - 1]!;
      for (const o of l.o) if (!mau.has(o)) {
        const [x, y] = tamO(o);
        let tot = 1e18, gan = g.a;
        for (let i = g.a; i < g.b; i++) { const e = (this.x[i]! - x) ** 2 + (this.y[i]! - y) ** 2; if (e < tot) { tot = e; gan = i; } }
        mau.set(o, gan);
      }
    }
    for (const [o, n] of bac) if (n !== 2) this.nga.push(tamO(o));
    for (const [o, i] of mau) this.mauO[o] = i;
  }

  /** Thêm một lối đi qua các điểm P */
  private themLoi(P: [number, number][], tu: number, den: number, loai: Doan['loai']): void {
    const { x: X, y: Y, g: G, k } = keDuong(P), so = X.length, a = this.n;
    const c = X.map((x, i) => this.vung(x, Y[i]!)), nua = lamMuot(c.map((v) => CHANG[v]!.nua), 6), le = lamMuot(c.map((v) => CHANG[v]!.le), 6);
    for (let i = 0; i < so; i++) {
      this.x.push(X[i]!); this.y.push(Y[i]!); this.g.push(G[i]!); this.z.push(this.nen(X[i]!, Y[i]!)); this.c.push(c[i]!);
      this.k.push(k[i]!);
      // Cuối ngõ cụt phình ra thành bãi quay đầu
      this.nua.push(nua[i]! + (loai === 'cut' ? 110 * muot((i - so + 9) / 7) : loai === 'chinh' ? 110 * Math.max(muot((i - so + 9) / 7), muot((8 - i) / 7)) : 0)); this.le.push(le[i]!);
      this.dg.push(this.doan.length);
    }
    this.n = this.x.length;
    this.doan.push({ a, b: this.n, tu, den, loai });
  }

  /** Bảng tra điểm mẫu theo ô và chỗ các con đường nối nhau */
  private dungMang(): void {
    for (let i = 0; i < this.n; i++) {
      const k = Math.floor(this.x[i]! / O_TRA) * 4096 + Math.floor(this.y[i]! / O_TRA), ds = this.hash.get(k);
      if (ds) ds.push(i); else this.hash.set(k, [i]);
    }
    const noi = (a: number, b: number) => { for (const [p, q] of [[a, b], [b, a]] as const) this.keMau.set(p, [...(this.keMau.get(p) ?? []), q]); };
    for (const g of this.doan) { if (g.tu >= 0) noi(g.tu, g.a); if (g.den >= 0) noi(g.den, g.b - 1); }
  }
  /** Quãng ngắn nhất từ mọi điểm mẫu tới điểm mẫu dich */
  quangToi(dich: number): Float32Array {
    const con = new Float32Array(this.n).fill(1e9);
    con[dich] = 0;
    let lop = [dich];
    while (lop.length) {
      const sau: number[] = [];
      for (const i of lop) {
        const g = this.doan[this.dg[i]!]!, moi = (j: number, w: number) => { if (con[j]! > con[i]! + w) { con[j] = con[i]! + w; sau.push(j); } };
        for (const j of this.keMau.get(i) ?? []) moi(j, 0);
        if (i > g.a) moi(i - 1, BUOC);
        if (i < g.b - 1) moi(i + 1, BUOC);
      }
      lop = sau;
    }
    return con;
  }
  /** Đường ngắn nhất (dãy ô) từ ô tu tới ô den, chỉ qua những chỗ tường đục mà biet() trả true */
  duongO(tu: number, den: number, biet: (duc: number) => boolean): number[] {
    const truoc = new Map([[den, -1]]), cho = [den];
    for (let i = 0; i < cho.length && !truoc.has(tu); i++) for (const v of this.keO[cho[i]!]!) {
      const k = Math.min(v, cho[i]!) * 1000 + Math.max(v, cho[i]!);
      if (truoc.has(v) || (this.duc.has(k) && !biet(k))) continue;
      truoc.set(v, cho[i]!); cho.push(v);
    }
    const kq: number[] = [];
    for (let o = tu; o >= 0; o = truoc.get(o) ?? -1) kq.push(o);
    return kq;
  }
  /** Ô có tâm gần (x, y) nhất */
  oGan(x: number, y: number): number {
    const v = (q: number) => Math.max(0, Math.min(MC_N - 1, Math.round(q / MC_D + (MC_N - 1) / 2)));
    return v(y) * MC_N + v(x);
  }
  /** Chọn sẵn các cặp chỗ xuất phát - chỗ để ngọc: xuất phát sát rìa, ngọc ở phía đối diện qua tâm; cả hai ở ngõ cụt hoặc giữa quãng thẳng, trống vật cản */
  private dungCap(): void {
    const C = (MC_N - 1) / 2, tot = (o: number, trong: number) => {
      const k = this.keO[o]!, [x, y] = tamO(o);
      return (k.length === 1 || (k.length === 2 && k[0]! - o === o - k[1]!)) && !this.vat.some((v) => hyp(v.x - x, v.y - y) < trong + v.r)
        && !this.loi.some((s) => { const p = this.diem(s, 0); return hyp(p.x - x, p.y - y) < 1300; });
    };
    this.cap = Array.from({ length: 8 }, () => []);
    for (let o = 0; o < MC_N * MC_N; o++) {
      const x = (o % MC_N) - C, y = Math.floor(o / MC_N) - C;
      if (Math.max(Math.abs(x), Math.abs(y)) < C - 1 || !tot(o, 800)) continue;
      const xa = new Map([[o, 0]]);
      for (const v of xa.keys()) for (const w of this.keO[v]!) if (!xa.has(w)) xa.set(w, xa.get(v)! + 1);
      for (const [p, dai] of xa) {
        const px = (p % MC_N) - C, py = Math.floor(p / MC_N) - C, r = hyp(px, py);
        if (dai < CAP_DAI[0] || dai > CAP_DAI[1] || r < CAP_XA || -(x * px + y * py) / r / hyp(x, y) < 0.8 || !tot(p, 350)) continue;
        this.cap[Math.round((Math.atan2(y, x) / Math.PI) * 4 + 8) % 8]!.push([o, p]);
      }
    }
    this.cap = this.cap.filter((d) => d.length);
  }

  /** Chỗ giữa một quãng thẳng dài, xa ngã ba và ngõ cụt */
  private giuaThang(i: number): boolean {
    const g = this.doan[this.dg[i]!]!;
    if (i < g.a + 9 || i > g.b - 10 || this.ganRe(i * BUOC, 1050)) return false;
    for (let j = i - 8; j <= i + 8; j++) if (Math.abs(this.k[j]!) > 1e-5) return false;
    return true;
  }
  /** Vùng sông: suối chảy dọc vài quãng thẳng của lối đi, cứ hai khúc thì một khúc có cầu gỗ hẹp lệch một bên. Thảo nguyên, lễ hội: đàn cừu băng qua */
  private dungSong(): void {
    this.uot = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      const s = i * BUOC, c = this.c[i]!;
      if (!this.giuaThang(i)) continue;
      if (c === 4 && this.loi.every((q) => Math.abs(q - s) > 2000)) {
        this.loi.push(s);
        const dong: { x: number; y: number }[] = [];
        for (let j = i - 8; j <= i + 8; j++) { this.uot[j] = muot((8.5 - Math.abs(j - i)) / 3); dong.push({ x: this.x[j]!, y: this.y[j]! }); }
        this.song.push(dong);
        if (this.loi.length % 2) this.cau.push({ s0: s - 800, s1: s + 800, u0: 150, u1: 390, z: this.mucSong + 36 });
      } else if ((c === 3 || c === 8) && this.choCuu.every((q) => Math.abs(q - s) > 4200)) this.choCuu.push(s);
    }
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
    // Quét quanh từng điểm mẫu: gần thì mọi góc ô, xa thì chỉ góc của khối thô
    const quet = (tam: number, buocMau: number, buocO: number) => {
      for (let i = 0; i < this.n; i += buocMau) {
        const X = this.x[i]!, Y = this.y[i]!, mep = this.nua[i]! + this.le[i]!;
        const le0 = (v: number, g0: number) => Math.max(0, Math.ceil((v - tam - g0) / O_DAT / buocO) * buocO);
        const i1 = Math.min(this.nx - 1, Math.floor((X + tam - this.gx) / O_DAT)), j1 = Math.min(this.ny - 1, Math.floor((Y + tam - this.gy) / O_DAT));
        for (let j = le0(Y, this.gy); j <= j1; j += buocO) for (let q = le0(X, this.gx); q <= i1; q += buocO) {
          const dx = this.gx + q * O_DAT - X, dy = this.gy + j * O_DAT - Y, d2 = dx * dx + dy * dy;
          if (d2 > tam * tam) continue;
          const d = Math.sqrt(d2), o = j * this.nx + q;
          const kh = d - mep;
          if (kh < khoa[o]!) { khoa[o] = kh; this.xa[o] = d; this.gan[o] = i; }
        }
      }
    };
    quet(TAM_MIN + 700, 1, 1);
    quet(LE_BAN_DO + 3000, 10, KHOI_THO);
    for (let j = 0; j < this.ny; j++) for (let q = 0; q < this.nx; q++) {
      const o = j * this.nx + q, i = this.gan[o]!;
      if (i < 0) { this.cao[o] = 400; continue; }
      const x = this.gx + q * O_DAT, y = this.gy + j * O_DAT, d = this.xa[o]!, mep = this.nua[i]! + this.le[i]!;
      let h = this.nen(x, y);
      // Khúc suối: lòng suối thấp hơn mặt nước, chỉ trong lối đi
      if (this.uot[i]! > 0 && d < mep + 200) { h += (this.mucSong - 62 - h) * this.uot[i]!; this.nuoc[o] = this.mucSong; }
      // Tường mê cung dựng sát lề, ngoài mê cung là núi
      h += CHANG[this.c[i]!]!.tuong * (0.92 + 0.3 * nhieu(x / 900, y / 900, 2)) * muot((d - mep - 5) / 150);
      h += 900 * (0.35 + 1.5 * nhieu(x / 2300, y / 2300, 3) + 0.35 * nhieu(x / 700, y / 700, 4)) * muot((d - mep - 1500) / 3400);
      this.cao[o] = h;
    }
    // Khối thô nào gần đường thì vẽ mịn
    this.min = new Uint8Array(kx * ky);
    for (let b = 0; b < ky; b++) for (let a = 0; a < kx; a++) {
      const o = (b * this.nx + a) * KHOI_THO;
      const mucXa = Math.min(this.xa[o]!, this.xa[o + KHOI_THO]!, this.xa[o + KHOI_THO * this.nx]!, this.xa[o + KHOI_THO * this.nx + KHOI_THO]!);
      if (mucXa < TAM_MIN - 300) this.min[b * kx + a] = 1;
    }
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
  /** Quãng ngắn nhất còn lại tới đích khi đang ở (i, s); con = quangToi(đích) */
  conLai(con: Float32Array, i: number, s: number): number {
    const g = this.doan[this.dg[i]!]!, k = s / BUOC - i, j = Math.max(g.a, Math.min(g.b - 1, i + (k >= 0 ? 1 : -1)));
    return con[i]! + (con[j]! - con[i]!) * Math.abs(k);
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
    if (c.mangBang && this.bangYol(i, u)) return 'bang';
    return c.duong;
  }
  /** Chỗ s có gần ngã ba / ngõ cụt không (không đặt vật cản, vật phẩm ở đó) */
  ganRe(s: number, tam = 800): boolean {
    const i = Math.max(0, Math.min(this.n - 1, Math.round(s / BUOC))), x = this.x[i]!, y = this.y[i]!;
    return this.nga.some((p) => hyp(p[0] - x, p[1] - y) < tam);
  }
  bangYol(i: number, u: number): boolean { return nhieu(i / 7, u / 260 + 50, 9) > 0.7; }

  // ─── Vật cản, cảnh hai bên ───

  private dungVat(): void {
    let hat = 1;
    const rnd = () => bamSo(hat++, 77, 5);
    const them = (loai: VatDua['loai'], s: number, u: number, dai = 0, r = 0) => { const p = this.diem(s, u); this.vat.push({ loai, s, u, x: p.x, y: p.y, goc: p.goc, dai, r, hat: hat++ }); };
    // Mọi lối đi cùng một luật (nhìn vật cản không đoán được lối nào đúng): giữa các quãng thẳng, xa ngã ba, thỉnh thoảng một chỗ phải xử lý
    let truocDay = 0;
    for (const g of this.doan) for (let s = g.a * BUOC + 900, het = (g.b - 1) * BUOC - 900; s < het; s += 200) {
      const i = Math.round(s / BUOC), c = this.c[i]!, nua = this.nua[i]!, h = rnd(), u = (rnd() < 0.5 ? -1 : 1) * nua * (0.25 + 0.4 * rnd());
      if (Math.abs(this.k[i]!) > 1 / 1300 || this.ganRe(s) || this.loi.some((q) => Math.abs(q - s) < 1100) || this.choCuu.some((q) => Math.abs(q - s) < 600)) continue;
      if (rnd() < 0.45) { s += 900; continue; }
      if (c === 1 || c === 2 || c === 5) { if (h < 0.6) them('da', s, u, 0, 62); else them('go', s, u * 0.6, nua * 1.1); }
      else if (c === 6) {
        // Rừng: luồn giữa các gốc thông hoặc nhảy qua thân cây đổ
        if (h < 0.55) { them('cay', s - 150, ((truocDay % 3) - 1) * nua * 0.55, 0, 40); them('cay', s + 200, (((truocDay + 1) % 3) - 1) * nua * 0.55, 0, 40); } else them('go', s, 0, nua * 2.2);
        truocDay++;
      } else if (c === 7) { if (h < 0.6) them('nut', s, u * 0.5, nua * (0.9 + 0.7 * rnd())); else them('da', s, u, 0, 64); }
      else if (h < 0.5) them('rao', s, rnd() < 0.4 ? 0 : u, rnd() < 0.4 ? nua * 2.2 : nua * 1.1);
      else if (h < 0.75 && c !== 0) them('bun', s, u, 0, 170);
      else them('da', s, u, 0, 66);
      s += 1200 + rnd() * 600;
    }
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
      const xa = this.nua[i]! + this.le[i]! + rong + 160 + bamSo(i, ben * 7 + q, 13) * 700;
      const p = this.diem(i * BUOC, ben * xa);
      const k = Math.round((p.y - this.gy) / O_DAT) * this.nx + Math.round((p.x - this.gx) / O_DAT);
      const m = this.gan[k]!;
      // Không lấn vào khúc đường khác, không đứng chồng nhau
      if (m < 0 || this.xa[k]! < this.nua[m]! + this.le[m]! + rong * 0.8 + 90) continue;
      const khoa = Math.round(p.x / (rong * 1.7)) * 100003 + Math.round(p.y / (rong * 1.7));
      if (o.has(khoa)) continue;
      o.add(khoa);
      this.canh.push({ loai, x: p.x, y: p.y, goc: h * 40, hat: i * 8 + q, to: 0.8 + 0.6 * bamSo(i, q, 14) });
    }
    // Khán đài hai bên một quãng thẳng ở lễ hội; đống đá ovoo buộc khăn xanh trên tường ở đèo, thảo nguyên, hồ băng
    const hoi = this.c.map((v, i) => (v === 8 && this.giuaThang(i) ? i : -1)).filter((i) => i >= 0), giua = hoi[hoi.length >> 1];
    if (giua !== undefined) for (const q of [-620, 0, 620]) for (const ben of [-1, 1]) {
      const p = this.diem(giua * BUOC + q, ben * (590 + 170));
      this.canh.push({ loai: 'khanDai', x: p.x, y: p.y, goc: p.goc + (ben > 0 ? -Math.PI / 2 : Math.PI / 2), hat: giua * 100 + q, to: 1 });
    }
    for (const c of [3, 5, 7]) {
      const ds = this.c.map((v, i) => (v === c && Math.abs(this.k[i]!) < 1e-5 ? i : -1)).filter((i) => i >= 0), i = ds[ds.length >> 1];
      if (i === undefined) continue;
      const p = this.diem(i * BUOC, this.nua[i]! + this.le[i]! + 330);
      this.canh.push({ loai: 'ovoo', x: p.x, y: p.y, goc: 0, hat: c, to: 1 });
    }
    const kd = this.canh.filter((v) => v.loai === 'khanDai' || v.loai === 'ovoo');
    this.canh = this.canh.filter((v) => kd.includes(v) || !kd.some((q) => hyp(q.x - v.x, q.y - v.y) < 480));
  }
}
export interface ViTriThe { x: number; y: number; goc: number }

let duongNho: DuongDua | null = null;
/** Mê cung đua (cố định, dựng một lần lúc vào map đua) */
export const duongDua = (): DuongDua => (duongNho ??= new DuongDua());

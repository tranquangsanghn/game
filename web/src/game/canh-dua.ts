// Cảnh 3D khối vuông của map đua ngựa Mông Cổ, camera sau lưng ngựa: dựng mặt đất (đồi, núi, hẻm, sông, hồ băng), cây cối, lều, vật cản thành lưới một lần,
// mỗi khung thêm ngựa / người cưỡi / vật phẩm / đàn cừu / bụi rồi giao cho May3D (ve-3d.ts) vẽ ở canvas WebGL riêng. Chỉ đọc DuaNgua, không đổi trạng thái.
// HUD (hạng, sức bền, bản đồ) ở ve-dua-ngua.ts. Xem mục "Nguyên tắc đua ngựa" trong CLAUDE.md.
import { hyp } from './toan';
import { BUOC, CHANG, KHOI_THO, O_DAT, bamSo, duongDua, type CanhVat, type DuongDua, type MatDat, type VatDua } from './duong-dua';
import { NGA_T, VP, vMax, type DuaNgua, type LoaiVp, type TayDua } from './dua-ngua';
import { DV, bam, hopNguoi, lat, layDa, mauHop, truc, type Gach, type HopVe, type TenDa, type Truc, type V3 } from './ve-khoi';
import { datNv3, type TenNv3, type VeNv } from './nhan-vat-3d';
import { Luoi, May3D, rgb, trongNhin, trucCam, xepGan, type Cam, type CanhVe, type Mau } from './ve-3d';

const TAU = Math.PI * 2;
const TRANG: Mau = [255, 255, 255, 255];
/** Mảnh cảnh tĩnh (số ô mỗi cạnh), chỉ vẽ mảnh trong góc nhìn */
const MANH_O = 16;
const MANH = MANH_O * O_DAT;
/** Sương xa: bắt đầu / mờ hẳn */
const SUONG: [number, number] = [3900, 8800];
/** Bậc khối của đồi núi ngoài đường chạy */
const BAC = 60;

const GACH: Gach[] = ['cat', 'co', 'coKho', 'da', 'dat', 'duong', 'tuyet', 'phuTuyet', 'nuoc', 'go', 'laThong', 'la', 'laSang', 'thach', 'rom', 'van', 'cuoi', 'goTrang'];
type Lop = Gach | 'trang';

/** Ô dốc hơn mức này (chênh cao 4 góc) là sườn vách, tô màu vách */
const DOC_VACH = 60;
/** Gạch và màu nhuộm: mặt đường (sáng) · ngoài lề · vách bậc thang và sườn tường (tối, khác màu đường cho dễ nhìn lối) */
const KIEU: Record<MatDat, { duong: [Lop, string]; ngoai: [Lop, string]; vach: [Lop, string] }> = {
  cat: { duong: ['thach', '#fbe6b8'], ngoai: ['cat', '#f0cf94'], vach: ['thach', '#a9713f'] },
  da: { duong: ['thach', '#f0e4c8'], ngoai: ['da', '#c9c8d0'], vach: ['da', '#9c9cac'] },
  do: { duong: ['thach', '#fbd3a8'], ngoai: ['thach', '#c8683c'], vach: ['thach', '#94402a'] },
  co: { duong: ['thach', '#d6de92'], ngoai: ['co', '#ffffff'], vach: ['dat', '#c4b4a8'] },
  dat: { duong: ['thach', '#f3d49c'], ngoai: ['co', '#ffffff'], vach: ['dat', '#c4b4a8'] },
  tuyet: { duong: ['tuyet', '#ffffff'], ngoai: ['tuyet', '#ffffff'], vach: ['da', '#93a3bb'] },
  bang: { duong: ['thach', '#b4e6fb'], ngoai: ['tuyet', '#ffffff'], vach: ['da', '#93a3bb'] },
  nuoc: { duong: ['nuoc', '#ffffff'], ngoai: ['nuoc', '#ffffff'], vach: ['dat', '#ffffff'] },
  cau: { duong: ['van', '#ffffff'], ngoai: ['van', '#ffffff'], vach: ['van', '#ffffff'] },
  bun: { duong: ['dat', '#8a7058'], ngoai: ['dat', '#8a7058'], vach: ['dat', '#ffffff'] },
};
/** Màu sương / chân trời và trời cao từng chặng */
const TROI: [[number, number, number], [number, number, number]][] = [
  [[0.96, 0.9, 0.78], [0.45, 0.7, 0.93]], [[0.82, 0.88, 0.93], [0.42, 0.64, 0.86]], [[0.97, 0.87, 0.76], [0.42, 0.66, 0.92]], [[0.84, 0.93, 0.98], [0.3, 0.6, 0.93]], [[0.84, 0.93, 0.98], [0.3, 0.6, 0.93]],
  [[0.85, 0.91, 0.96], [0.36, 0.6, 0.88]], [[0.82, 0.91, 0.92], [0.4, 0.66, 0.86]], [[0.92, 0.96, 0.99], [0.52, 0.76, 0.94]], [[0.88, 0.94, 0.98], [0.3, 0.6, 0.93]],
];

/** Trục mô hình quay theo hướng, ngẩng / chúi (doc) và nghiêng sang bên (nghieng > 0 = nghiêng phải) */
function trucNg(goc: number, doc: number, nghieng: number): Truc {
  const t = truc(goc, 1, doc), c = Math.cos(nghieng), s = Math.sin(nghieng);
  const r: V3 = [t.r[0] * c - t.u[0] * s, t.r[1] * c - t.u[1] * s, t.r[2] * c - t.u[2] * s], u: V3 = [t.u[0] * c + t.r[0] * s, t.u[1] * c + t.r[1] * s, t.u[2] * c + t.r[2] * s];
  return { f: t.f, r, u, dk: 1 };
}
const quay = (a: number, b: number, z: number, h: [number, number, number, number, number, number], vung: number, mau: string): HopVe => ({ a, b, z, a0: h[0], a1: h[1], b0: h[2], b1: h[3], z0: h[4], z1: h[5], vung, mau, sau: 0 });
const toi = (m: string, k: number): string => '#' + rgb(m).slice(0, 3).map((v) => Math.max(0, Math.min(255, Math.round(v * k))).toString(16).padStart(2, '0')).join('');

/** Các hộp của con ngựa (đơn vị thế giới, chân ở gốc): pha = nhịp phi, manh = 0 đứng .. 1 phi nước đại, bay = đang nhảy */
export function hopNgua(mau: string, bom: string, yen: string, pha: number, manh: number, bay: boolean): HopVe[] {
  const ds: HopVe[] = [], den = '#2a2320', dam = toi(mau, 0.72), nhun = Math.sin(pha) * 4 * manh, z = nhun;
  ds.push(quay(-6, 0, 82 + z, [-58, 58, -20, 20, -21, 22], 0, mau), quay(34, 0, 84 + z, [-10, 24, -17, 17, -24, 14], 0, mau), quay(-46, 0, 86 + z, [-20, 14, -21.5, 21.5, -18, 20], 0, mau));
  // Yên và khăn lót màu của ngựa
  ds.push(quay(-6, 0, 104 + z, [-24, 20, -22.5, 22.5, -20, 3], 0, yen), quay(-6, 0, 107 + z, [-19, 15, -13, 13, 0, 7], 0, '#6b3f22'));
  // Cổ, đầu, bờm gật theo nhịp
  const co = -0.72 - 0.16 * Math.sin(pha + 0.6) * manh, cz = 96 + z, tx = 46 - Math.sin(co) * 50, tz = cz + Math.cos(co) * 50, dau = co * 0.35 - 0.3;
  ds.push(quay(46, 0, cz, [-15, 13, -10, 10, -8, 54], co, mau), quay(46, 0, cz, [-22, -13, -4.5, 4.5, 2, 60], co, bom));
  ds.push(quay(tx, 0, tz, [-10, 24, -9.5, 9.5, -11, 11], dau, mau), quay(tx, 0, tz, [22, 40, -7.5, 7.5, -10, 6], dau, dam), quay(tx, 0, tz, [-12, -2, -4, 4, 9, 20], dau, bom));
  for (const b of [-6, 6]) ds.push(quay(tx, b, tz, [-7, -2, -2.5, 2.5, 10, 21], dau, mau), quay(tx, b * 1.62, tz, [8, 13, -0.8, 0.8, 1, 6], dau, den));
  ds.push(quay(tx, 0, tz, [18, 21, -10, 10, -11.5, 9], dau, '#5a3420'));
  // Đuôi bay về sau
  const duoi = -0.35 - 0.75 * manh + 0.12 * Math.sin(pha * 0.9);
  ds.push(quay(-64, 0, 100 + z, [-7, 5, -5.5, 5.5, -34, 0], duoi, bom), quay(-64 + Math.sin(duoi) * 32, 0, 100 + z - Math.cos(duoi) * 32, [-6, 4, -4.5, 4.5, -32, 0], duoi * 0.8, bom));
  // Chân: hai chân sau đạp, hai chân trước vươn; ống chân gập khi thu về
  for (const [a, b, lech, truoc] of [[-46, -12.5, 0, 0], [-46, 12.5, 0.55, 0], [36, -12, 2.7, 1], [36, 12, 3.3, 1]] as const) {
    const s = Math.sin(pha + lech), c = Math.cos(pha + lech), v = bay ? (truoc ? 1.0 : -0.95) : s * 0.95 * manh, gap = bay ? (truoc ? -1.6 : -0.35) : -Math.max(0, c) * 1.25 * manh - 0.05, h = 68 + z * 0.5;
    ds.push(quay(a, b, h, [-9, 9, -7, 7, -37, 4], v, mau));
    const ka = a + Math.sin(v) * 34, kz = h - Math.cos(v) * 34, w = v + gap;
    ds.push(quay(ka, b, kz, [-6, 5.5, -5.2, 5.2, -29, 2], w, dam), quay(ka, b, kz, [-7, 7.5, -6, 6, -35, -28], w, den));
  }
  return ds;
}
/** Người cưỡi của ngựa máy, cùng thứ tự với NGUA */
const KY_SI: TenNv3[] = ['cuaDo', 'cuThan', 'maGuong', 'cuaTim', 'vuaGa', 'cuaXanh'];

interface Manh { x: number; y: number; dau: number; so: number }

export class CanhDua {
  private may: May3D | null = null;
  private hong = false;
  private d: DuongDua = duongDua();
  private lop = new Map<Lop, number>();
  private gach: HTMLCanvasElement[] = [];
  private manh: Manh[] = [];
  private tinh: Float32Array | null = null;
  private daLop = new Map<string, number>();
  private duc = new Luoi(2048);
  private nguoi = new Luoi(256);
  private trong = new Luoi(512);
  private trongLuoi = new Luoi(1);
  private nv: VeNv[] = [];
  /** Màu trời đang hoà dần của từng con ngựa được xem */
  private mau: { t: number; m: number[] }[] = [];
  private cam: (Cam & { t: number; rong: number; id: number })[] = [];

  constructor() {
    for (const g of GACH) { this.lop.set(g, this.gach.length); this.gach.push(lat(g)); }
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const g = c.getContext('2d')!;
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 16, 16);
    this.lop.set('trang', this.gach.length);
    this.gach.push(c);
  }

  get canvas(): HTMLCanvasElement | null { return this.may?.cv ?? null; }

  /** Bắt đầu một khung: canvas 3D cỡ w × h điểm ảnh. false = máy không vẽ được 3D */
  batDau(cha: HTMLCanvasElement, w: number, h: number): boolean {
    if (this.may?.mat) { this.may.cv.remove(); this.may = null; }
    if (!this.may && !this.hong) {
      try { this.may = this.taoMay(cha); } catch (e) { this.hong = true; console.error('Đua ngựa: không vẽ được 3D', e); }
    }
    if (!this.may) return false;
    const cv = this.may.cv;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    return true;
  }
  private taoMay(cha: HTMLCanvasElement): May3D {
    const cv = document.createElement('canvas');
    cv.className = 'canvas-3d';
    cv.setAttribute('aria-hidden', 'true');
    cv.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.tinh ??= this.dungTinh();
    const da = ['mabu', 'zinbu', 'vegeta'].map((t, i) => {
      this.daLop.set(t, i);
      const q = layDa(t as TenDa).da, c = document.createElement('canvas');
      c.width = c.height = 128;
      c.getContext('2d')!.drawImage(q.c, 0, 0, q.c.width, q.cao, 0, 0, q.c.width, q.cao);
      return c;
    });
    const bong = document.createElement('canvas');
    bong.width = bong.height = 1;
    const may = new May3D(cv, { gach: this.gach, da, coDa: 128, o: new Uint8Array(1), soO: 1, bong, tinh: this.tinh });
    cha.before(cv);
    return may;
  }

  // ─── Cảnh đứng yên ───

  private mot(t: Lop, tren: Lop = t): [number, number, number] { return [this.lop.get(t)!, this.lop.get(tren)!, this.lop.get(t)!]; }

  private dungTinh(): Float32Array {
    const d = this.d, ds = new Map<number, Luoi>();
    const o = (x: number, y: number): Luoi => {
      const k = Math.floor((y - d.gy) / MANH) * 1000 + Math.floor((x - d.gx) / MANH);
      let m = ds.get(k);
      if (!m) ds.set(k, (m = new Luoi(256)));
      return m;
    };
    this.dungDat(o);
    for (const v of d.vat) this.themVat(o(v.x, v.y), v);
    for (const v of d.canh) this.themCanh(o(v.x, v.y), v);
    this.themDuong(o);
    let tong = 0;
    for (const m of ds.values()) tong += m.duLieu.length;
    const f = new Float32Array(tong);
    let p = 0;
    for (const [k, m] of ds) {
      f.set(m.duLieu, p);
      this.manh.push({ x: d.gx + ((k % 1000) + 0.5) * MANH, y: d.gy + (Math.floor(k / 1000) + 0.5) * MANH, dau: p / 28, so: m.n });
      p += m.duLieu.length;
    }
    return f;
  }

  /** Mặt đất: gần đường là dốc mịn (đúng độ cao ngựa chạy), ngoài lề là bậc khối vuông, xa hẳn thì khối thô 4 × 4 ô */
  private dungDat(o: (x: number, y: number) => Luoi): void {
    const d = this.d, nx = d.nx, K = KHOI_THO, kx = (nx - 1) / K, ky = (d.ny - 1) / K;
    /** 4 góc (tây bắc, đông bắc, đông nam, tây nam) của ô (i, j) sau khi làm bậc; ô trong khối thô thì theo khối */
    const goc = (i: number, j: number): [number, number, number, number] => {
      const bi = Math.floor(i / K), bj = Math.floor(j / K);
      if (bi < 0 || bj < 0 || bi >= kx || bj >= ky) return [-400, -400, -400, -400];
      if (!d.min[bj * kx + bi]) { const h = this.caoTho(bi, bj); return [h, h, h, h]; }
      const q = j * nx + i, a = d.cao[q]!, b = d.cao[q + 1]!, c = d.cao[q + nx + 1]!, e = d.cao[q + nx]!, g = d.gan[q]!;
      if (d.nuoc[q]! > -1e8 || (g >= 0 && Math.min(d.xa[q]!, d.xa[q + nx + 1]!, d.xa[q + 1]!, d.xa[q + nx]!) < d.nua[g]! + d.le[g]! + 10)) return [a, b, c, e];
      const h = Math.round((a + b + c + e) / 4 / BAC) * BAC;
      return [h, h, h, h];
    };
    const lopMau = (t: [Lop, string]): [number, Mau] => [this.lop.get(t[0])!, rgb(t[1])];
    /** Gạch của ô có điểm mẫu gần nhất g, cách tim đường xa, cao h */
    const kieu = (g: number, xa: number, h: number, i: number, j: number, docMax: number): { tren: [Lop, string]; vach: [Lop, string] } => {
      const ch = CHANG[d.c[g]!]!, x = d.gx + (i + 0.5) * O_DAT, y = d.gy + (j + 0.5) * O_DAT;
      if (xa < d.nua[g]! + (bamSo(i, j, 3) - 0.5) * 90) {
        const u = -(x - d.x[g]!) * Math.sin(d.g[g]!) + (y - d.y[g]!) * Math.cos(d.g[g]!);
        const m = ch.mangBang && d.bangYol(g, u) ? 'bang' : ch.duong;
        return { tren: KIEU[m].duong, vach: KIEU[m].vach };
      }
      const k = KIEU[ch.ngoai], cao = h - d.z[g]!;
      // Núi cao: đá xám, đỉnh phủ tuyết (sa mạc và vách đỏ thì giữ màu đất)
      if (ch.ngoai !== 'cat' && ch.ngoai !== 'do') {
        if (cao > 820 + 200 * bamSo(i >> 2, j >> 2, 6) || h > 2350) return { tren: ['phuTuyet', '#ffffff'], vach: KIEU.da.vach };
        if (cao > 460 + 160 * bamSo(i >> 1, j >> 1, 6)) return { tren: KIEU.da.ngoai, vach: KIEU.da.vach };
      }
      // Sườn tường mê cung: cùng màu vách (tối) để tách hẳn khỏi mặt đường (sáng)
      if (docMax > DOC_VACH && ch.ngoai !== 'do') return { tren: k.vach, vach: k.vach };
      if (ch.ngoai === 'co' && bamSo(i >> 3, j >> 3, 8) < 0.3) return { tren: ['coKho', '#f4f0c8'], vach: k.vach };
      if (ch.ngoai === 'do') {
        const v: [Lop, string] = [k.vach[0], Math.floor(h / 120) % 2 ? '#9c452c' : '#843722'];
        return { tren: docMax > DOC_VACH ? v : [k.ngoai[0], Math.floor(h / 120) % 2 ? '#c06a42' : '#b0582e'], vach: v };
      }
      return { tren: k.ngoai, vach: k.vach };
    };
    // Vách giữa hai ô kề nhau: cạnh từ P tới Q, độ cao bên cao (hp, hq) và bên thấp (lp, lq); nhìn từ bên thấp thì P ở bên trái
    const vach = (l: Luoi, px: number, py: number, qx: number, qy: number, hp: number, hq: number, lp: number, lq: number, v: [Lop, string], sang: number) => {
      const [lop, [r, g, b]] = lopMau(v), a = (px + py) / 60, c = a + (Math.abs(qx - px) + Math.abs(qy - py)) / 60;
      l.goc4([px, py, hp, qx, qy, hq, qx, qy, lq, px, py, lp], a, -Math.max(hp, hq) / 60, c, -Math.min(lp, lq) / 60, lop, r * sang, g * sang, b * sang);
    };
    const canh = (i: number, j: number, a: readonly number[], v: [Lop, string], l: Luoi, bo: (di: number, dj: number) => [number, number, number, number] | null) => {
      const x0 = d.gx + i * O_DAT, y0 = d.gy + j * O_DAT, x1 = x0 + O_DAT, y1 = y0 + O_DAT, S = 0.5;
      let n = bo(1, 0);
      if (n && (a[1]! > n[0] + S || a[2]! > n[3] + S)) vach(l, x1, y1, x1, y0, a[2]!, a[1]!, Math.min(a[2]!, n[3]), Math.min(a[1]!, n[0]), v, 0.7);
      n = bo(-1, 0);
      if (n && (a[0]! > n[1] + S || a[3]! > n[2] + S)) vach(l, x0, y0, x0, y1, a[0]!, a[3]!, Math.min(a[0]!, n[1]), Math.min(a[3]!, n[2]), v, 0.95);
      n = bo(0, 1);
      if (n && (a[3]! > n[0] + S || a[2]! > n[1] + S)) vach(l, x0, y1, x1, y1, a[3]!, a[2]!, Math.min(a[3]!, n[0]), Math.min(a[2]!, n[1]), v, 0.86);
      n = bo(0, -1);
      if (n && (a[0]! > n[3] + S || a[1]! > n[2] + S)) vach(l, x1, y0, x0, y0, a[1]!, a[0]!, Math.min(a[1]!, n[2]), Math.min(a[0]!, n[3]), v, 0.78);
    };
    for (let bj = 0; bj < ky; bj++) for (let bi = 0; bi < kx; bi++) {
      const x0 = d.gx + bi * K * O_DAT, y0 = d.gy + bj * K * O_DAT, l = o(x0 + 1, y0 + 1);
      if (!d.min[bj * kx + bi]) {
        // Khối thô: một mặt trên + vách từng ô ở 4 cạnh
        const h = this.caoTho(bi, bj), q0 = (bj * nx + bi) * K, g = d.gan[q0]! >= 0 ? d.gan[q0]! : -1;
        if (g < 0) continue;
        const k = kieu(g, 1e6, h, bi * K, bj * K, 0), [lop, [r, gg, b]] = lopMau(k.tren), T = K * O_DAT;
        l.goc4([x0, y0, h, x0 + T, y0, h, x0 + T, y0 + T, h, x0, y0 + T, h], 0, 0, T / 60, T / 60, lop, r * 0.98, gg * 0.98, b * 0.98);
        for (let e = 0; e < K; e++) for (const [i, j, di, dj] of [[K - 1, e, 1, 0], [0, e, -1, 0], [e, K - 1, 0, 1], [e, 0, 0, -1]] as const) {
          const I = bi * K + i, J = bj * K + j;
          canh(I, J, [h, h, h, h], k.vach, l, (a, c) => (a === di && c === dj ? goc(I + a, J + c) : null));
        }
        continue;
      }
      for (let j = bj * K; j < bj * K + K; j++) for (let i = bi * K; i < bi * K + K; i++) {
        const a = goc(i, j), q = j * nx + i, g = d.gan[q]!;
        if (g < 0) continue;
        const X = d.gx + i * O_DAT, Y = d.gy + j * O_DAT, xa = (d.xa[q]! + d.xa[q + nx + 1]!) / 2;
        const ex = (a[1] + a[2] - a[0] - a[3]) / 2, ey = (a[2] + a[3] - a[0] - a[1]) / 2, docMax = Math.max(...a) - Math.min(...a);
        const k = kieu(g, xa, a[0], i, j, docMax), [lop, [r, gg, b]] = lopMau(k.tren);
        // Nắng phía tây: sườn quay về tây sáng hơn; thêm đậm nhạt nhẹ theo ô cho ra khối
        const s = Math.max(0.55, Math.min(1.12, 0.97 + (ex / O_DAT) * 0.5 - (ey / O_DAT) * 0.12)) * (0.97 + 0.05 * bamSo(i, j, 5));
        l.goc4([X, Y, a[0], X + O_DAT, Y, a[1], X + O_DAT, Y + O_DAT, a[2], X, Y + O_DAT, a[3]], (i % 2) * 2, (j % 2) * 2, (i % 2) * 2 + 2, (j % 2) * 2 + 2, lop, r * s, gg * s, b * s);
        canh(i, j, a, k.vach, l, (di, dj) => goc(i + di, j + dj));
        if (d.nuoc[q]! > -1e8 && Math.min(...a) < d.mucSong) {
          const z = d.mucSong, m = 1 + 0.06 * (bamSo(i, j, 7) - 0.5);
          l.goc4([X, Y, z, X + O_DAT, Y, z, X + O_DAT, Y + O_DAT, z, X, Y + O_DAT, z], 0, 0, 2, 2, this.lop.get('nuoc')!, 235 * m, 248 * m, 252);
        }
      }
    }
  }
  private caoTho(bi: number, bj: number): number {
    const d = this.d, q = (bj * d.nx + bi) * KHOI_THO, t = KHOI_THO * d.nx;
    return Math.round((d.cao[q]! + d.cao[q + KHOI_THO]! + d.cao[q + t]! + d.cao[q + t + KHOI_THO]!) / 4 / 120) * 120;
  }

  /** Hộp thẳng trục tâm (x, y), rộng w × dd, từ z0 tới z1 */
  private hop(l: Luoi, x: number, y: number, w: number, dd: number, z0: number, z1: number, lop: Lop, mau: string | null = null, tren: Lop = lop): void {
    l.hop(x - w / 2, x + w / 2, y - dd / 2, y + dd / 2, z0, z1, this.mot(lop, tren), mau ? rgb(mau) : TRANG);
  }
  /** Mảng phẳng bám mặt đất (u, s quanh điểm giữa), màu đặc */
  private mang(l: Luoi, s0: number, s1: number, u0: number, u1: number, len: number, lop: Lop, mau: string): void {
    const d = this.d, p = [d.diem(s1, u0), d.diem(s1, u1), d.diem(s0, u1), d.diem(s0, u0)], [r, g, b] = rgb(mau), z = p.map((q) => d.caoDat(q.x, q.y) + len);
    l.goc4([p[0]!.x, p[0]!.y, z[0]!, p[1]!.x, p[1]!.y, z[1]!, p[2]!.x, p[2]!.y, z[2]!, p[3]!.x, p[3]!.y, z[3]!], 0, 0, (u1 - u0) / 60, (s1 - s0) / 60, this.lop.get(lop)!, r, g, b);
  }
  /** Mô hình màu đặc quay theo hướng goc */
  private hinh(l: Luoi, ds: HopVe[], goc: number, x: number, y: number, z: number, tl = 1, lop: Lop = 'trang'): void {
    l.moHinh(ds, truc(goc, 1), x, y, z, tl, this.lop.get(lop)!);
  }

  private themVat(l: Luoi, v: VatDua): void {
    const d = this.d, z = d.caoDat(v.x, v.y);
    if (v.loai === 'rao' || v.loai === 'go') {
      // Bám theo mặt đất từng khúc
      const so = Math.max(2, Math.round(v.dai / 190)), w = v.dai / so;
      for (let i = 0; i < so; i++) {
        const u = v.u - v.dai / 2 + (i + 0.5) * w, p = d.diem(v.s, u), zz = d.caoDat(p.x, p.y);
        if (v.loai === 'rao') {
          const m = i % 2 ? '#e0392e' : '#f6f2ea';
          this.hinh(l, [mauHop(-5, 5, -w / 2, w / 2, 52, 66, m), mauHop(-4, 4, -w / 2, w / 2, 24, 35, i % 2 ? '#f6f2ea' : '#e0392e'), mauHop(-8, 8, -w / 2 - 8, -w / 2 + 8, -20, 78, '#8a5a2c'), ...(i === so - 1 ? [mauHop(-8, 8, w / 2 - 8, w / 2 + 8, -20, 78, '#8a5a2c')] : [])], v.goc, p.x, p.y, zz);
        } else this.hinh(l, [mauHop(-22, 22, -w / 2, w / 2, -8, 40, '#ffffff'), ...(i === 0 ? [mauHop(-17, 17, -w / 2 - 2, -w / 2, 0, 34, '#ffe0a8')] : []), ...(i === so - 1 ? [mauHop(-17, 17, w / 2, w / 2 + 2, 0, 34, '#ffe0a8')] : [])], v.goc, p.x, p.y, zz, 1, 'go');
      }
    } else if (v.loai === 'nut') {
      const so = Math.max(3, Math.round(v.dai / 90)), w = v.dai / so;
      for (let i = 0; i < so; i++) {
        const u = v.u - v.dai / 2 + i * w, q = (bam(v.hat, i) - 0.5) * 40, r = 34 + 26 * bam(v.hat, i, 2);
        this.mang(l, v.s - r - 14 + q, v.s + r + 14 + q, u, u + w + 1, 3, 'trang', '#f4fcff');
        this.mang(l, v.s - r + q, v.s + r + q, u, u + w + 1, 5, 'nuoc', '#7fa8cc');
      }
    } else if (v.loai === 'bun') {
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j < 9.5 + bam(v.hat, i, j) * 3) this.mang(l, v.s + (i - 0.5) * 50, v.s + (i + 0.5) * 50, v.u + (j - 0.5) * 50, v.u + (j + 0.5) * 50, 3, 'dat', (i + j) % 2 ? '#8f7257' : '#7d6249');
    } else if (v.loai === 'cay') this.thong(l, v.x, v.y, z, 1.05, false, v.hat, 260);
    else this.da(l, v.x, v.y, z, v.r, CHANG[d.c[Math.round(v.s / BUOC)]!]!.duong === 'do' ? '#d0764a' : '#c9c6c0', v.hat);
  }
  private thong(l: Luoi, x: number, y: number, z: number, to: number, tuyet: boolean, hat: number, than = 0): void {
    // than = thân cao thêm: cây đứng giữa đường thì tán phải cao hơn camera, không che mắt người chơi
    const th = 0.9 + 0.25 * bam(hat, 1);
    this.hop(l, x, y, than ? 34 : 44 * to, than ? 34 : 44 * to, z - 40, z + 150 * to + than, 'go');
    z += than;
    for (const [w, a] of [[250, 120], [205, 180], [155, 240], [105, 300], [52, 360]] as const) {
      this.hop(l, x, y, w * to * th, w * to * th, z + a * to, z + (a + 58) * to, 'laThong');
      if (tuyet) this.hop(l, x, y, w * to * th + 8, w * to * th + 8, z + (a + 46) * to, z + (a + 62) * to, 'phuTuyet');
    }
  }
  private da(l: Luoi, x: number, y: number, z: number, r: number, mau: string, hat: number): void {
    const h = r * (1.35 + 0.5 * bam(hat, 2));
    this.hop(l, x, y, r * 1.8, r * 1.5, z - 60, z + h * 0.55, 'cuoi', mau);
    this.hop(l, x + r * 0.1, y - r * 0.08, r * 1.35, r * 1.8, z - 60, z + h * 0.4, 'da', mau);
    this.hop(l, x - r * 0.1, y, r * 1.2, r * 1.1, z + h * 0.5, z + h * 0.85, 'da', mau);
    this.hop(l, x + r * 0.05, y, r * 0.7, r * 0.7, z + h * 0.8, z + h, 'da', mau);
  }

  private themCanh(l: Luoi, v: CanhVat): void {
    const z = Math.min(this.d.caoDat(v.x, v.y), this.d.caoDat(v.x + 60, v.y + 60), this.d.caoDat(v.x - 60, v.y - 60)) - 20, k = v.to, { x, y } = v;
    switch (v.loai) {
      case 'thong': case 'thongTuyet': this.thong(l, x, y, z, k * 1.25, v.loai === 'thongTuyet', v.hat); break;
      case 'da': this.da(l, x, y, z, 70 * k, '#d4d2cd', v.hat); break;
      case 'daNui': this.da(l, x, y, z, 150 * k, '#bdbab6', v.hat); break;
      case 'daDo': for (let i = 0, w = 260 * k; i < 5; i++, w *= 0.86) this.hop(l, x + (bam(v.hat, i) - 0.5) * 30, y, w, w * 0.8, z + i * 70 * k - 30, z + (i + 1) * 70 * k - 30, 'thach', i % 2 ? '#d98a58' : '#b4532c'); break;
      case 'bangDung': for (const [a, b, w, h] of [[0, 0, 90, 260], [70, 30, 60, 170], [-60, 40, 55, 130]] as const) this.hop(l, x + a * k, y + b * k, w * k, w * k, z, z + h * k, 'thach', '#9fdcf6'); break;
      case 'coKho': case 'laCo': for (let i = 0; i < 5; i++) { const a = i * 1.26, q = 20 * k; this.hop(l, x + Math.cos(a) * q * 1.6, y + Math.sin(a) * q * 1.6, q, q, z, z + (45 + 40 * bam(v.hat, i)) * k, v.loai === 'laCo' ? 'laSang' : 'rom'); } break;
      case 'cay': {
        this.hop(l, x, y, 46 * k, 46 * k, z, z + 190 * k, 'go');
        const la: Lop = bam(v.hat, 3) < 0.5 ? 'la' : 'laSang';
        this.hop(l, x, y, 260 * k, 240 * k, z + 160 * k, z + 230 * k, la);
        this.hop(l, x + 8, y - 6, 210 * k, 200 * k, z + 230 * k, z + 290 * k, la);
        this.hop(l, x, y, 120 * k, 120 * k, z + 290 * k, z + 330 * k, la);
        break;
      }
      case 'leu': {
        // Lều ger: thân tròn bậc thang trắng, đai xanh, mái nón, ống khói, cửa đỏ
        const w = 330;
        for (const [a, b] of [[1, 0.42], [0.86, 0.72], [0.72, 0.86], [0.42, 1]] as const) { this.hop(l, x, y, w * a, w * b, z, z + 135, 'thach', '#fbf7ec'); this.hop(l, x, y, w * a + 6, w * b + 6, z + 92, z + 108, 'trang', '#2f6fd8'); }
        for (let i = 0; i < 4; i++) for (const [a, b] of [[1, 0.6], [0.6, 1]] as const) this.hop(l, x, y, w * a * (1 - i * 0.23), w * b * (1 - i * 0.23), z + 135 + i * 24, z + 160 + i * 24, 'thach', i % 2 ? '#e8ddc4' : '#f6efdd');
        this.hop(l, x, y, 20, 20, z + 220, z + 290, 'cuoi');
        for (const s of [-1, 1]) this.hop(l, x, y + (s * w) / 2, 74, 10, z, z + 104, 'trang', '#d8632c');
        break;
      }
      case 'ovoo':
        for (let i = 0; i < 6; i++) this.hop(l, x, y, 260 - i * 40, 260 - i * 40, z + i * 34, z + (i + 1) * 34, 'cuoi');
        this.hop(l, x, y, 14, 14, z + 200, z + 420, 'go');
        for (let i = 0; i < 6; i++) { const a = i * 1.05; this.hinh(l, [mauHop(0, 110, -2, 2, -10, 12, ['#2f6fd8', '#f2d13b', '#e0392e', '#f6f2ea', '#5be36b', '#2f6fd8'][i]!)], a, x, y, z + 390 - i * 24); }
        break;
      case 'khanDai': {
        // Khán đài: 4 bậc ghế đông người xem, mái vải sọc
        const ds: HopVe[] = [];
        for (let b = 0; b < 4; b++) {
          ds.push(mauHop(-50 - b * 60, 10 - b * 60, -270, 270, -30, 40 + b * 42, b % 2 ? '#a4713c' : '#b98448'));
          for (let i = 0; i < 9; i++) {
            const m = bam(v.hat, b * 10 + i);
            if (m < 0.2) continue;
            const q = -240 + i * 60, zz = 40 + b * 42, c = ['#e0392e', '#2f78c4', '#f0a22e', '#6fc23f', '#8550b8', '#f4f1e8'][Math.floor(m * 97) % 6]!;
            ds.push(mauHop(-32 - b * 60, -10 - b * 60, q - 16, q + 16, zz, zz + 44, c), mauHop(-31 - b * 60, -11 - b * 60, q - 10, q + 10, zz + 44, zz + 64, '#d99e6e'), mauHop(-32 - b * 60, -10 - b * 60, q - 11, q + 11, zz + 62, zz + 70, '#2a2320'));
          }
        }
        for (const q of [-265, 265]) ds.push(mauHop(-232, -220, q - 6, q + 6, 0, 330, '#e8e4da'), mauHop(0, 12, q - 6, q + 6, 0, 300, '#e8e4da'));
        for (let i = 0; i < 9; i++) ds.push(mauHop(-240, 30, -270 + i * 60, -210 + i * 60, 318, 330, i % 2 ? '#f6f2ea' : '#2f6fd8'));
        this.hinh(l, ds, v.goc, x, y, z + 20);
        break;
      }
    }
  }

  /** Rào cuối ngõ cụt, cầu gỗ, biển chỉ khúc cua, cờ hai bên lối đi */
  private themDuong(o: (x: number, y: number) => Luoi): void {
    const d = this.d;
    // Cuối đường cụt: hàng rào đỏ trắng chắn ngang trước vách
    const cuoi = d.doan.flatMap((g): [number, number][] => (g.tu >= 0 ? (g.den < 0 ? [[g.b - 1, 0]] : []) : [[g.a, Math.PI], [g.b - 1, 0]]));
    for (const [i, nguoc] of cuoi) {
      if (d.keO[d.oGan(d.x[i]!, d.y[i]!)]!.length !== 1) continue;
      const a = d.g[i]! + nguoc, xa = d.nua[i]! + d.le[i]! - 10, x = d.x[i]! + Math.cos(a) * xa, y = d.y[i]! + Math.sin(a) * xa, ds: HopVe[] = [];
      for (let q = 0; q < 6; q++) ds.push(mauHop(-8, 8, -240 + q * 80, -160 + q * 80, 60, 110, q % 2 ? '#f6f2ea' : '#e0392e'), mauHop(-8, 8, -240 + q * 80, -160 + q * 80, 140, 190, q % 2 ? '#e0392e' : '#f6f2ea'));
      for (const b of [-230, 0, 230]) ds.push(mauHop(-10, 10, b - 10, b + 10, -60, 205, '#6b6f76'));
      this.hinh(o(x, y), ds, a, x, y, d.caoDat(x, y));
    }
    for (const c of d.cau) for (let s = c.s0; s < c.s1; s += 60) {
      const p = d.diem(s + 30, (c.u0 + c.u1) / 2), l = o(p.x, p.y), w = (c.u1 - c.u0) / 2;
      this.hinh(l, [mauHop(-30, 28, -w, w, -14, 0, '#ffffff')], p.goc, p.x, p.y, c.z, 1, 'van');
      if (Math.round((s - c.s0) / 60) % 3 === 0) this.hinh(l, [-w, w].map((b) => mauHop(-7, 7, b - 7, b + 7, -130, 52, '#8a5a2c')), p.goc, p.x, p.y, c.z);
      this.hinh(l, [-w, w].map((b) => mauHop(-30, 30, b - 4, b + 4, 34, 44, '#c23230')), p.goc, p.x, p.y, c.z);
    }
    // Biển mũi tên đỏ trắng ở mép ngoài khúc cua gấp, cờ nhỏ hai bên đường
    for (let i = 14; i < d.n - 6; i++) {
      const doan = d.doan[d.dg[i]!]!;
      if (i < doan.a + 5 || i > doan.b - 6) continue;
      const k = d.k[i]!, s = i * BUOC;
      if (Math.abs(k) > 1 / 1250 && i % 4 === 0) {
        const ben = k > 0 ? -1 : 1, p = d.diem(s, ben * (d.nua[i]! + d.le[i]! + 40));
        if (d.ngoaiLe(p.x, p.y) < 15) continue;
        const l = o(p.x, p.y), ds = [mauHop(-4, 4, -5, 5, -40, 60, '#6b6f76'), mauHop(-3, 3, -62, 62, 50, 132, '#f6f2ea')];
        // Mũi tên chỉ về phía trong khúc cua, vẽ cả hai mặt (ngựa chạy chiều nào cũng gặp)
        for (const x of [-6, 3]) for (let q = 0; q < 2; q++) for (let e = -2; e <= 2; e++) ds.push(mauHop(x, x + 3, -ben * (q * 44 - 34 + 22 - Math.abs(e) * 11) - 11, -ben * (q * 44 - 34 + 22 - Math.abs(e) * 11) + 11, 84 + e * 14, 98 + e * 14, '#e0392e'));
        this.hinh(l, ds, p.goc, p.x, p.y, d.caoDat(p.x, p.y));
      } else if (i % 7 === 0 && !d.loi.some((q) => Math.abs(q - s) < 700)) for (const ben of [-1, 1]) {
        const p = d.diem(s, ben * (d.nua[i]! + 30));
        // Lối nào cũng cắm cờ như nhau (không chỉ ra đường đúng), chừa miệng ngã ba
        if (d.ganRe(s, 750)) continue;
        const m = ['#2f6fd8', '#ffd23f', '#e0392e', '#5be36b'][Math.floor(i / 7) % 4]!;
        this.hinh(o(p.x, p.y), [mauHop(-4, 4, -4, 4, -20, 130, '#f6f2ea'), mauHop(-46, -4, -2, 2, 92, 128, m), mauHop(-66, -46, -2, 2, 101, 119, m)], p.goc, p.x, p.y, d.caoDat(p.x, p.y));
      }
    }
  }

  // ─── Mỗi khung ───

  /** Camera thứ i (nửa màn hình) bám sau lưng ngựa r, đuổi theo mượt; nước rút thì góc nhìn mở rộng */
  camera(g: DuaNgua, r: TayDua, i: number, w: number, h: number, t: number): Cam {
    const d = this.d;
    let c = this.cam[i];
    const huong = r.nga > 0 ? g.huongDuong(r) : r.troi + Math.atan2(Math.sin(r.huong - r.troi), Math.cos(r.huong - r.troi)) * 0.4;
    if (!c || t < c.t || t - c.t > 0.8 || c.id !== r.id) c = this.cam[i] = { x: 0, y: 0, z: r.z + 250, goc: huong, doc: 0, nghieng: 0, tx: 1, ty: 1, t, rong: 0, id: r.id };
    const dt = t - c.t;
    c.t = t;
    c.goc += Math.atan2(Math.sin(huong - c.goc), Math.cos(huong - c.goc)) * Math.min(1, dt * 5.5);
    const nhanh = Math.max(0, r.v / vMax(r.dl) - 0.95) * 2.2;
    c.rong += (Math.min(1, nhanh) - c.rong) * Math.min(1, dt * 3);
    // Lúc đếm ngược: camera lùi xa rồi tiến lại
    const xa = 400 + 60 * c.rong + g.dem * 60, cx = r.x - Math.cos(c.goc) * xa, cy = r.y - Math.sin(c.goc) * xa;
    const san = Math.max(d.caoDat(cx, cy), d.caoDat((cx + r.x) / 2, (cy + r.y) / 2) - 40) + 120, muonZ = Math.max(san, r.z + r.cao * 0.35 + 225 + g.dem * 25);
    c.z += (muonZ - c.z) * Math.min(1, dt * 9);
    c.z = Math.max(c.z, san - 60);
    c.x = cx; c.y = cy;
    const nhinX = r.x + Math.cos(c.goc) * 420, nhinY = r.y + Math.sin(c.goc) * 420, nz = r.z + 95 + (d.caoDat(nhinX, nhinY) - r.z) * 0.35;
    c.doc += (Math.atan2(nz - c.z, xa + 420) - c.doc) * Math.min(1, dt * 8 + (dt === 0 ? 1 : 0));
    c.nghieng = r.lai * 0.035 * Math.min(1, r.v / 900) + (r.vap > 0 ? Math.sin(t * 60) * 0.02 : 0);
    c.ty = Math.max(0.56, 0.46 * (h / w)) * (1 + 0.16 * c.rong);
    c.tx = (c.ty * w) / h;
    return c;
  }

  /** Vẽ một nửa màn hình (điểm ảnh canvas: từ x, rộng w); da[p] = tên bộ da khối vuông của người chơi p */
  ve(g: DuaNgua, r: TayDua, cam: Cam, x: number, w: number, t: number, da: string[]): void {
    const { duc, nguoi, trong } = this, d = this.d;
    duc.xoa(); nguoi.xoa(); trong.xoa(); this.nv.length = 0;
    const fx = Math.cos(cam.goc), fy = Math.sin(cam.goc), R = MANH * 0.71 + 200, sec = Math.sqrt(1 + cam.tx * cam.tx), manh: [number, number][] = [];
    const thay = (px: number, py: number, bk: number, xa: number) => { const dx = px - cam.x, dy = py - cam.y, z = dx * fx + dy * fy; return z > -bk && z < xa && Math.abs(dy * fx - dx * fy) < Math.max(0, z) * cam.tx + bk * sec; };
    // Mảnh gần vẽ trước: chỗ bị tường / đất gần che thì GPU bỏ qua luôn, khỏi tô chồng
    for (const m of xepGan(this.manh.filter((q) => thay(q.x, q.y, R, SUONG[1])), cam)) manh.push([m.dau, m.so]);
    const tc = trucCam(cam);
    for (const o of g.dua) if (thay(o.x, o.y, 200, 9000) && trongNhin(cam, tc, o.x, o.y, o.z + o.cao + 110, 260) && this.thayNgua(cam, o)) this.veNgua(g, o, t, da);
    for (const v of g.vp) if (v.cho <= 0 && thay(v.x, v.y, 80, 5200)) this.veVp(v.loai, v.x, v.y, v.z, t);
    for (const c of g.cuu) {
      const p = d.diem(c.s, c.u);
      if (thay(p.x, p.y, 300, 7000)) this.veCuu(c.s, c.u, p.goc + (c.huong * Math.PI) / 2, t);
    }
    for (const h of g.hieu) if (thay(h.x, h.y, 200, 4000)) for (let i = 0; i < 9; i++) {
      const k = h.t / 0.8, a = i * 0.7 + bam(i, 4), q = 40 + k * (h.loai === 'va' ? 190 : 130), s = 24 * (1 - k);
      this.o(h.x + Math.cos(a) * q, h.y + Math.sin(a) * q, h.z + Math.sin(k * 3) * 70 * bam(i, 6), s, i % 3 ? h.mau : '#ffffff');
    }
    this.veHaiDau(g, t, thay);
    this.veNuoc(t, thay);
    // Màu trời hoà dần sang vùng đất đang chạy
    const c = d.c[r.i]!, dich = [...TROI[c]![0], ...TROI[c]![1]];
    let q = this.mau[r.id];
    if (!q || t < q.t || t - q.t > 0.8) q = this.mau[r.id] = { t, m: dich };
    const kt = Math.min(1, (t - q.t) * 1.2), m = q.m.map((v, i) => v + (dich[i]! - v) * kt);
    q.t = t; q.m = m;
    const v: CanhVe = { suong: SUONG, mauSuong: [m[0]!, m[1]!, m[2]!], troi: [m[3]!, m[4]!, m[5]!], khongDat: true, bo: [0, 0, 1e9], bo1: [0, 0, 0], nem: [0, 0, 0], gio: t };
    this.may!.ve(x, w, cam, v, manh, duc, nguoi, trong, this.trongLuoi, this.trongLuoi, this.nv);
  }

  /** Ngựa + người cưỡi không bị vách đất che kín: 3 tia tới ngang đầu người cưỡi (đất đặc nên đầu khuất là cả con khuất), đất phải cao hơn tia hẳn 70 mới tính là che */
  thayNgua(cam: Cam, r: TayDua): boolean {
    const dx = r.x - cam.x, dy = r.y - cam.y, d = hyp(dx, dy), dinh = r.z + r.cao + 260;
    if (d < 700) return true;
    const n = Math.ceil(d / 60);
    for (const q of [0, -110, 110]) {
      const x1 = r.x - (dy / d) * q, y1 = r.y + (dx / d) * q;
      let che = false;
      for (let i = 1; i < n - 1 && !che; i++) { const k = i / n; che = this.d.caoDat(cam.x + (x1 - cam.x) * k, cam.y + (y1 - cam.y) * k) > cam.z + (dinh - cam.z) * k + 70; }
      if (!che) return true;
    }
    return false;
  }

  private o(x: number, y: number, z: number, s: number, mau: string): void {
    if (s > 0) this.duc.hop(x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2, this.mot('trang'), rgb(mau));
  }
  private mo(x: number, y: number, z: number, s: number, mau: string, a: number): void {
    const [r, g, b] = rgb(mau);
    this.trong.hop(x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2, this.mot('trang'), [r, g, b, a * 255], false, false);
  }
  /** Bóng bám mặt đất dưới vật dài a, rộng b, hướng goc */
  private bong(x: number, y: number, goc: number, a: number, b: number, dam: number, zCau = -1e9): void {
    const c = Math.cos(goc), s = Math.sin(goc), p: number[] = [];
    for (const [i, j] of [[a, -b], [a, b], [-a, b], [-a, -b]] as const) { const X = x + c * i - s * j, Y = y + s * i + c * j; p.push(X, Y, Math.max(this.d.caoDat(X, Y), zCau) + 5); }
    this.trong.goc4(p as unknown as Parameters<Luoi['goc4']>[0], 0, 0, 1, 1, this.lop.get('trang')!, 10, 14, 30, dam * 255);
  }

  private veNgua(g: DuaNgua, r: TayDua, t: number, da: string[]): void {
    const manh = r.nga > 0 ? 0.1 : Math.min(1, r.v / 700), bay = r.nhay > 0, k = 1 - r.nhay / 0.72;
    // Ngã: ngựa đổ nghiêng rồi đứng dậy
    const nga = r.nga > 0 ? Math.sin(Math.min(1, (NGA_T - r.nga) * 3.4) * (Math.PI / 2)) * Math.min(1, r.nga * 2.2) : 0;
    const doc = bay ? 0.42 * Math.cos(k * Math.PI) + r.doc * 0.4 : r.doc + (r.vap > 0 ? -0.2 : 0), nghieng = r.lai * 0.24 * Math.min(1, r.v / 700) + nga * 1.35;
    const tr = trucNg(r.huong, doc, nghieng), z = r.z + r.cao - (r.sauNuoc > 18 ? 6 : 0) + nga * 16, m = r.dl.mau;
    if (r.mien > 0 && r.nga <= 0 && Math.floor(t * 12) % 3 === 0) return;
    this.bong(r.x, r.y, r.huong, 74, 24, 0.34 * (1 - r.cao / 260), g.duong.cauTai(r.s, r.u)?.z);
    this.duc.moHinh(hopNgua(NGUA_LONG[r.ki]![0], NGUA_LONG[r.ki]![1], m, r.pha, manh, bay), tr, r.x, r.y, z, 1, this.lop.get('trang')!);
    // Người cưỡi: nhấp nhô theo nhịp, rạp người khi nước rút
    const cui = (r.rut || r.vp.toc > 0 ? 0.55 : 0.22) + (bay ? 0.25 : 0), nhun = Math.abs(Math.sin(r.pha)) * 6 * manh, cz = 112 + nhun, px = r.x + tr.u[0] * cz - tr.f[0] * 6, py = r.y + tr.u[1] * cz - tr.f[1] * 6, pz = z + tr.u[2] * cz - tr.f[2] * 6;
    if (r.nguoi >= 0) {
      const ten = da[r.nguoi] ?? 'mabu', trN = trucNg(r.huong, doc - cui * 0.8, nghieng), tl = 0.86;
      const ds = hopNguoi(ten, { goc: 0, t: r.pha / 11, chay: false, nhay: false, tu: 'ngoi', nga: 0, sung: null, dam: 0, nem: false }).map((h) => (h.phan === layDa(ten as TenDa).da.phan['tay'] ? { ...h, vung: 1.0 + 0.15 * Math.sin(r.pha) } : h));
      this.nguoi.moHinh(ds, trN, px - trN.u[0] * 9, py - trN.u[1] * 9, pz - trN.u[2] * 9, DV * tl, this.daLop.get(ten) ?? 0, layDa(ten as TenDa).da, 128);
      const quan = ten === 'vegeta' ? '#26479c' : '#f4f2ee', giay = ten === 'zinbu' ? '#1f1a22' : '#e8b93a', chan: HopVe[] = [];
      for (const b of [-24, 24]) chan.push(quay(6, b, 2, [-8, 9, -6, 6, -38, 4], 0.4, quan), quay(20, b, -32, [-7, 14, -6.5, 6.5, -11, 2], 0, giay));
      this.duc.moHinh(chan, tr, px, py, pz, 1, this.lop.get('trang')!);
    } else datNv3(this.nv, KY_SI[r.ki]!, { goc: 0, t: r.pha / 11, chay: false, nhay: false, tu: 'dung', nga: 0, sung: null, dam: 0, nem: false }, trucNg(r.huong, doc - cui * 0.7, nghieng), px, py, pz, 0.86, true);
    // Giáp: tấm che ngực và mông màu cam; mana / nước: đốm sáng quanh chân
    if (r.vp.giap > 0) this.duc.moHinh([mauHop(44, 60, -21, 21, 54, 100, '#ff9a4a'), mauHop(-70, -30, -24, 24, 74, 110, '#ff9a4a'), mauHop(58, 62, -8, 8, 66, 90, '#ffe0b0')], tr, r.x, r.y, z, 1, this.lop.get('trang')!);
    for (const [q, mau] of [['mana', VP.mana.mau], ['nuoc', VP.nuoc.mau]] as const) if (r.vp[q] > 0) for (let i = 0; i < 6; i++) {
      const a = t * 3 + (i * TAU) / 6 + (q === 'nuoc' ? 0.5 : 0);
      this.o(r.x + Math.cos(a) * 85, r.y + Math.sin(a) * 85, z + 40 + 24 * Math.sin(t * 5 + i), 11, mau);
    }
    if (r.vp.toc > 0 || r.rut) for (let i = 0; i < 5; i++) {
      const q = 90 + ((t * 900 + i * 47) % 230), b = (bam(i, 2) - 0.5) * 90;
      this.mo(r.x - tr.f[0] * q + tr.r[0] * b, r.y - tr.f[1] * q + tr.r[1] * b, z + 30 + bam(i, 3) * 90, 12, r.vp.toc > 0 ? VP.toc.mau : '#ffffff', 0.55);
    }
    // Bụi / nước / tuyết tung sau vó
    if (!bay && r.v > 320) {
      const nuoc = r.sauNuoc > 18, mau = nuoc ? '#d8f2ff' : r.mat === 'cat' ? '#ecd29a' : r.mat === 'do' ? '#d98a58' : r.mat === 'tuyet' || r.mat === 'bang' ? '#ffffff' : r.mat === 'co' ? '#c9c08a' : r.mat === 'bun' ? '#6b5138' : '#cbb48a';
      for (let i = 0; i < 7; i++) {
        const q = (t * 1.9 + i / 7 + r.id * 0.13) % 1, a = 50 + q * (nuoc ? 60 : 190), b = (bam(i, r.id) - 0.5) * (50 + q * 110), s = (nuoc ? 15 : 16 + q * 30) * Math.min(1, r.v / 800);
        this.mo(r.x - tr.f[0] * a + tr.r[0] * b, r.y - tr.f[1] * a + tr.r[1] * b, r.z + (nuoc ? 20 + Math.sin(q * Math.PI) * 90 : 10 + q * 60), s, mau, (nuoc ? 0.8 : 0.5) * (1 - q));
      }
    }
  }

  private veVp(loai: LoaiVp, x: number, y: number, z: number, t: number): void {
    const l = VP[loai], zz = z + 62 + 7 * Math.sin(t * 3 + x), ds: HopVe[] = [];
    if (loai === 'co') for (let i = 0; i < 7; i++) { const a = i * 0.9, q = i ? 15 : 0; ds.push(quay(Math.cos(a) * q, Math.sin(a) * q, -28, [-5, 5, -5, 5, 0, 46 + 14 * bam(i, 1)], (bam(i, 5) - 0.5) * 0.5, i % 2 ? '#4fae3a' : '#7fe06a')); }
    else if (loai === 'nuoc') ds.push(mauHop(-22, 22, -22, 22, -30, 16, '#5cc8ff'), mauHop(-14, 14, -14, 14, 16, 28, '#c8ecff'), mauHop(-9, 9, -9, 9, 28, 40, '#8a5a2c'), mauHop(-23, 23, -23, 23, -12, -2, '#ffffff'));
    else if (loai === 'mana') ds.push(mauHop(-15, 15, -15, 15, -32, 32, '#c38bff'), mauHop(-27, 27, -15, 15, -17, 17, '#a35cf0'), mauHop(-15, 15, -27, 27, -17, 17, '#a35cf0'), mauHop(-8, 8, -8, 8, -42, 42, '#eedcff'));
    else if (loai === 'toc') ds.push(mauHop(-8, 8, -4, 22, 8, 42, '#ffd23f'), mauHop(-8, 8, -22, 20, -4, 10, '#ffe88a'), mauHop(-8, 8, -22, 2, -38, -4, '#ffd23f'));
    else ds.push(mauHop(-7, 7, -28, 28, -8, 36, '#ff9a4a'), mauHop(-7, 7, -20, 20, -24, -8, '#ff9a4a'), mauHop(-7, 7, -10, 10, -38, -24, '#ff9a4a'), mauHop(-9, 9, -5, 5, -22, 28, '#fff2dc'), mauHop(-9, 9, -18, 18, 6, 16, '#fff2dc'));
    this.duc.moHinh(ds, truc(t * 1.8 + x, 1), x, y, zz, 1.15, this.lop.get('trang')!);
    // Cột sáng nhạt để thấy từ xa
    const [r, g, b] = rgb(l.mau);
    this.trong.hop(x - 34, x + 34, y - 34, y + 34, z + 4, z + 210, this.mot('trang'), [r, g, b, 46], false, false);
    this.bong(x, y, 0, 40, 40, 0.25);
  }

  private veCuu(s: number, u: number, goc: number, t: number): void {
    const d = this.d;
    for (let i = 0; i < 9; i++) {
      const p = d.diem(s + (bam(i, 1) - 0.5) * 260, u + (bam(i, 2) - 0.5) * 300), z = d.caoDat(p.x, p.y), b = Math.sin(t * 9 + i * 1.7);
      const ds = [mauHop(-26, 24, -16, 16, 20, 52, '#f6f2ea'), mauHop(22, 42, -9, 9, 34, 56, '#3a3230'), mauHop(18, 28, -11, 11, 48, 60, '#f6f2ea')];
      for (const [a, c, q] of [[-16, -9, 1], [-16, 9, -1], [14, -9, -1], [14, 9, 1]] as const) ds.push(quay(a, c, 22, [-4, 4, -4, 4, -22, 0], b * 0.5 * q, '#3a3230'));
      this.duc.moHinh(ds, truc(goc, 1), p.x, p.y, z + Math.abs(b) * 3, 1.15, this.lop.get('trang')!);
      this.bong(p.x, p.y, goc, 32, 18, 0.25);
    }
  }

  /** Cổng xuất phát, cổng đích có viên ngọc rồng 6 sao treo giữa (mỗi ván một chỗ nên vẽ mỗi khung) */
  private veHaiDau(g: DuaNgua, t: number, thay: (x: number, y: number, bk: number, xa: number) => boolean): void {
    const d = this.d, X = g.xuatPhat, D = g.dich;
    for (const [q, tien, mau] of [[X, 95, '#2f6fd8'], [D, 0, '#d8332a']] as const) {
      const c = Math.cos(q.goc), s = Math.sin(q.goc), x = q.x + c * tien, y = q.y + s * tien;
      if (!thay(x, y, 700, 9000)) continue;
      const i = d.mauO[q.o]!, rong = d.nua[i]! + d.le[i]! - 30, z = d.caoDat(x, y), ds: HopVe[] = [];
      for (const b of [-1, 1]) ds.push(mauHop(-24, 24, b * rong - 24, b * rong + 24, -80, 460, mau), mauHop(-30, 30, b * rong - 30, b * rong + 30, 440, 470, '#ffd23f'));
      ds.push(mauHop(-16, 16, -rong, rong, 380, 440, mau));
      for (let k = 0; k < 16; k++) ds.push(mauHop(-17, 17, -rong + (k * rong) / 8, -rong + ((k + 1) * rong) / 8, 352, 380, k % 2 ? '#ffffff' : '#1c1c22'));
      this.hinh(this.duc, ds, q.goc, x, y, z);
      // Vạch ô vuông bám mặt đất
      const L = this.lop.get('trang')!, w = rong / 8;
      for (let j = 0; j < 3; j++) for (let k = 0; k < 16; k++) {
        const a = j * 60 - 90, b = -rong + k * w, m = (k + j) % 2 ? 30 : 255, p: number[] = [];
        for (const [e, f] of [[a + 60, b], [a + 60, b + w], [a, b + w], [a, b]] as const) { const px = x + c * e - s * f, py = y + s * e + c * f; p.push(px, py, d.caoDat(px, py) + 4); }
        this.duc.goc4(p as unknown as Parameters<Luoi['goc4']>[0], 0, 0, 1, 1, L, m, m, m);
      }
    }
    if (!thay(D.x, D.y, 200, 9000)) return;
    const z = d.caoDat(D.x, D.y) + 215 + 10 * Math.sin(t * 2.4), ds: HopVe[] = [];
    // Quả cầu khối vuông, 6 ngôi sao đỏ ở cả bốn mặt
    for (const [a, b] of [[74, 30], [66, 46], [54, 58], [34, 70]] as const) ds.push(mauHop(-a, a, -b, b, -b, b, '#ff9d1e'), mauHop(-b, b, -a, a, -b, b, '#ff9d1e'), mauHop(-b, b, -b, b, -a, a, '#ffb43a'));
    for (const [b, h] of [[-26, 14], [0, 26], [26, 14], [-26, -14], [0, -26], [26, -14]] as const) for (const q of [-79, 73]) ds.push(mauHop(q, q + 6, b - 7, b + 7, h - 7, h + 7, '#d8231c'), mauHop(b - 7, b + 7, q, q + 6, h - 7, h + 7, '#d8231c'));
    this.duc.moHinh(ds, truc(t * 1.2, 1), D.x, D.y, z, 1, this.lop.get('trang')!);
    this.trong.hop(D.x - 95, D.x + 95, D.y - 95, D.y + 95, z - 215, z + 700, this.mot('trang'), [255, 200, 70, 50], false, false);
  }

  /** Bọt sóng trôi theo các khúc suối */
  private veNuoc(t: number, thay: (x: number, y: number, bk: number, xa: number) => boolean): void {
    const z = this.d.mucSong + 3, L = this.lop.get('trang')!;
    for (const ds of this.d.song) for (let i = 2; i < ds.length - 3; i++) {
      const p = ds[i]!, q = ds[i + 1]!;
      if (!thay(p.x, p.y, 380, 5200)) continue;
      const k = (t * 1.1 + bam(i, 1)) % 1, dx = q.x - p.x, dy = q.y - p.y, m = hyp(dx, dy) || 1, ux = dx / m, uy = dy / m;
      for (let j = 0; j < 2; j++) {
        const b = (bam(i, j, 3) - 0.5) * 520, x = p.x + dx * k - uy * b, y = p.y + dy * k + ux * b, a = 60, c = 7;
        this.trong.goc4([x - uy * -c, y + ux * -c, z, x + ux * a - uy * -c, y + uy * a + ux * -c, z, x + ux * a - uy * c, y + uy * a + ux * c, z, x - uy * c, y + ux * c, z], 0, 0, 1, 1, L, 255, 255, 255, 150 * Math.sin(k * Math.PI));
      }
    }
  }
}
/** Màu lông và bờm 6 con ngựa (theo NGUA) */
export const NGUA_LONG: [string, string][] = [['#a8482a', '#3a1c12'], ['#d8b98a', '#f4ead2'], ['#f1f1ee', '#c9d6e2'], ['#3a3440', '#17131c'], ['#8a6a4a', '#4a3524'], ['#7d8ea3', '#e6edf4']];

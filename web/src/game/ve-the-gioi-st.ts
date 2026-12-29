// Thế giới 3D của Đảo Sinh Tồn nhìn bằng mắt nhân vật (góc nhìn thứ nhất): dựng đảo (nhà, cây, đá, vật núp) thành lưới khối một lần, mỗi khung thêm
// nhân vật / xe / đồ / đạn / hiệu ứng / tay cầm súng rồi giao cho May3D (ve-3d.ts) vẽ. Chỉ đọc dữ liệu của SinhTon, không đổi trạng thái.
// HUD (chữ, tâm ngắm, bản đồ nhỏ) ở ve-sinh-ton.ts. Xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md.
import { hyp } from './toan';
import {
  SUNG, MAU_HIEM, ST_TG, O_ST, KHU, YTE_T, DU_T, THINH_T, XAC_T, TUONG_BUA_T, TUONG_DAY, CUA_RONG, XE_HP, HU_T, banDoSt, gocLech, trenDaoSt, trongBui, vungDat,
  type SinhTon, type Linh, type NhaSt, type HopSt, type TronSt, type LoaiSung, type HieuUng,
} from './sinh-ton';
import {
  DV, KHUNG_NHA, bam, hopChao, hopDo, hopDu, hopHom, hopMayBay, hopNguoi, hopSung, hopXe, lat, layDa, mauHop, truc,
  type DangNguoi, type Gach, type HinhDo, type HopVe, type TenDa,
} from './ve-khoi';
import { datNv3, laNv3, taySung3, type VeNv } from './nhan-vat-3d';
import { Luoi, May3D, rgb, trongNhin, trucCam, xepGan, type Cam, type TrucCam, type CanhVe, type Mau } from './ve-3d';

const TAU = Math.PI * 2;
export const MAU_NGUOI = ['#4da3ff', '#ffe23b'];
export const TEN_DA = ['mabu', 'zinbu', 'vegeta'];
/** Tầm mắt khi đứng / gục; độ cao máy bay (và lúc bắt đầu rơi dù); độ cao đường đạn */
const MAT = 104;
const MAT_GUC = 34;
export const CAO_MB = 2200;
const CAO_DAN = 95;
/** Chiều cao tường nhà, cửa ra vào */
const CAO_TUONG = 215;
const CAO_CUA = 165;
/** Mảnh cảnh tĩnh MANH × MANH đơn vị, chỉ vẽ mảnh trong góc nhìn; cỏ hoa chỉ vẽ trong CO_XA */
const MANH = 960;
const CO_XA = 1900;
/** Bán kính nổ lựu đạn (vòng đỏ lúc ngắm ném) */
const NEM_BK = 270;

// ─── Bảng lớp ảnh gạch ───

const LOP_THEM = ['trang', 'cuaSo', 'coCao', 'hoa', 'mai', 'song', 'ke', 'luoiBo'] as const;
const LOP_GACH: Gach[] = ['phuTuyet', 'da', 'gach', 'go', 'goTrang', 'la', 'laSang', 'laThong', 'laRung', 'laDua', 'rom', 'thung', 'cat2', 'thach', 'cuoi', 'van', 'betong', 'gachda', 'dat'];
type TenLop = Gach | (typeof LOP_THEM)[number];
/** 8 lớp đầu là nước (cho sóng trôi trong shader mặt đất): 2 loại × 4 biến thể, rồi tới các loại đất khác */
let LOP: Map<TenLop, number>;

function anhThem(ten: (typeof LOP_THEM)[number]): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const g = c.getContext('2d')!;
  const o = (m: string, x: number, y: number, w: number, h: number) => { g.fillStyle = m; g.fillRect(x, y, w, h); };
  if (ten === 'trang') o('#fff', 0, 0, 16, 16);
  if (ten === 'cuaSo') { o('#5a4024', 0, 0, 16, 16); o('#7fc4e8', 2, 2, 5, 12); o('#7fc4e8', 9, 2, 5, 12); o('#d6f2ff', 3, 3, 2, 4); o('#d6f2ff', 10, 3, 2, 4); o('#5a4024', 0, 8, 16, 1); }
  if (ten === 'coCao') for (const [x, h] of [[1, 6], [3, 10], [5, 7], [7, 13], [9, 9], [11, 12], [13, 6], [14, 9]] as const) { o('#c8c8c8', x, 16 - h, 1, h); o('#fff', x, 16 - h, 1, 2); }
  if (ten === 'hoa') { o('#3f7a2a', 7, 7, 1, 9); o('#3f7a2a', 5, 11, 2, 1); o('#3f7a2a', 8, 12, 2, 1); o('#f2d13b', 5, 3, 5, 5); o('#e8483c', 7, 5, 1, 1); o('#e8483c', 5, 3, 1, 1); o('#e8483c', 9, 7, 1, 1); }
  if (ten === 'mai') { o('#fff', 0, 0, 16, 16); for (let y = 0; y < 16; y += 4) { o('#b9b9b9', 0, y + 3, 16, 1); for (let x = (y % 8) / 2; x < 16; x += 4) o('#cfcfcf', x, y, 1, 3); } }
  if (ten === 'song') { o('#fff', 0, 0, 16, 16); for (let x = 0; x < 16; x += 4) { o('#bdbdbd', x, 0, 1, 16); o('#dedede', x + 1, 0, 1, 16); } }
  if (ten === 'ke') { o('#7d5b32', 0, 0, 16, 16); for (let h = 0; h < 2; h++) { o('#4a3018', 1, 1 + h * 8, 14, 6); for (let b = 0; b < 7; b++) o(['#c0392b', '#2f6fb0', '#3f8f4c', '#e2a52e', '#8a4fb0'][Math.floor(bam(b, h, 7) * 5)]!, 1 + b * 2, 2 + h * 8, 1, 5); } }
  if (ten === 'luoiBo') { g.globalAlpha = 0.45; o('#fff', 0, 0, 16, 16); g.globalAlpha = 1; o('#fff', 0, 0, 16, 1); o('#fff', 0, 0, 1, 16); }
  return c;
}

const TRANG: Mau = [255, 255, 255, 255];
const dang = (d: Partial<DangNguoi>): DangNguoi => ({ goc: 0, t: 0, chay: false, nhay: false, tu: 'dung', nga: 0, sung: null, dam: 0, nem: false, ...d });
export const tenDa = (l: { loai: string; ki: number }): string => (l.loai === 'nv' ? TEN_DA[l.ki] ?? 'mabu' : l.loai);
/** Độ cao của người so với mặt đất (đang ngồi máy bay / đang rơi dù) */
/** Đoạn thẳng (x1, y1) → (x2, y2) cắt hộp h */
function catHop(x1: number, y1: number, x2: number, y2: number, h: HopSt): boolean {
  let a = 0, b = 1;
  for (const [p, d, lo, hi] of [[x1, x2 - x1, h.x, h.x + h.w], [y1, y2 - y1, h.y, h.y + h.h]] as const) {
    if (Math.abs(d) < 1e-6) { if (p < lo || p > hi) return false; continue; }
    const u = (lo - p) / d, v = (hi - p) / d;
    a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v));
    if (a > b) return false;
  }
  return true;
}
export const doCao = (l: Linh): number => (l.trang === 'may' ? CAO_MB : l.trang === 'du' ? (l.duT / DU_T) * CAO_MB : 0);
/** Cỡ cánh tay của chính mình trong góc nhìn thứ nhất */
const CO_TAY = 1.5;
export const sungTay = (l: Linh) => l.sung[l.cam] ?? l.sung[1 - l.cam] ?? null;

type KieuCay = 'soi' | 'bach' | 'thong' | 'thongTuyet' | 'dua' | 'rung';
function kieuCay(o: TronSt): KieuCay {
  if (!trenDaoSt(o.x, o.y, 620)) return 'dua';
  const v = vungDat(o.x, o.y);
  const h = bam(Math.round(o.x), Math.round(o.y));
  return v === 'tuyet' ? 'thongTuyet' : v === 'rung' ? (h < 0.75 ? 'rung' : 'thong') : v === 'kho' ? (h < 0.6 ? 'bach' : 'soi') : h < 0.6 ? 'soi' : h < 0.85 ? 'bach' : 'thong';
}

interface Manh { x: number; y: number; dau: number; so: number; coDau: number; coSo: number }

export class TheGioiSt {
  private may: May3D | null = null;
  private hong = false;
  private manh: Manh[] = [];
  private tinh: Float32Array | null = null;
  private gach: HTMLCanvasElement[] = [];
  private oLop: Uint8Array;
  private daLop = new Map<string, number>();
  // Lưới dựng lại mỗi khung
  private duc = new Luoi(2048);
  private nguoi = new Luoi(1024);
  private trong = new Luoi(1024);
  private tay = new Luoi(64);
  private tayDa = new Luoi(16);
  private nv: VeNv[] = [];
  /** Các đoạn tường nhà (không tính thùng, rơm… thấp hơn đầu nhân vật) */
  private tuongNha: HopSt[] | null = null;
  /** Camera của nửa màn hình đang vẽ (để lọc nhân vật) */
  private camVe: { c: Cam; t: TrucCam } | null = null;
  /** Góc nhìn đang hiện của từng người chơi (đuổi theo hướng thật cho mượt khi máy đánh hộ), tầm mắt */
  private nhin: ({ goc: number; mat: number; t: number } | null)[] = [null, null];

  /** o = loại gạch từng ô (soO × soO), ten = tên các loại đó, 2 loại đầu là nước */
  constructor(o: Uint8Array, private soO: number, ten: Gach[]) {
    LOP = new Map();
    // Loại đất i, biến thể b ở lớp i * 4 + b
    for (const g of ten) for (let b = 0; b < 4; b++) { if (!b) LOP.set(g, this.gach.length); this.gach.push(lat(g, b)); }
    for (const g of LOP_GACH) if (!LOP.has(g)) { LOP.set(g, this.gach.length); this.gach.push(lat(g)); }
    for (const g of LOP_THEM) { LOP.set(g, this.gach.length); this.gach.push(anhThem(g)); }
    this.oLop = new Uint8Array(o.length);
    for (let i = 0; i < o.length; i++) this.oLop[i] = o[i]! * 4 + Math.floor(bam(i % soO, Math.floor(i / soO), 9) * 4);
  }

  /** Bắt đầu một khung: canvas 3D cỡ w × h điểm ảnh. false = máy không vẽ được 3D */
  batDau(cha: HTMLCanvasElement, w: number, h: number): boolean {
    if (this.may?.mat) { this.may.cv.remove(); this.may = null; }
    if (!this.may && !this.hong) {
      try { this.may = this.taoMay(cha); } catch (e) { this.hong = true; console.error('Đảo Sinh Tồn: không vẽ được 3D', e); }
    }
    if (!this.may) return false;
    const cv = this.may.cv;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    return true;
  }
  /** Canvas 3D (nằm giữa canvas nền và canvas chính) */
  get canvas(): HTMLCanvasElement | null { return this.may?.cv ?? null; }

  private taoMay(cha: HTMLCanvasElement): May3D {
    const cv = document.createElement('canvas');
    cv.className = 'canvas-3d';
    cv.setAttribute('aria-hidden', 'true');
    // Mất ngữ cảnh WebGL thì khung sau tạo canvas mới (batDau)
    cv.addEventListener('webglcontextlost', (e) => e.preventDefault());
    const tinh = this.tinh ?? this.dungCanhTinh();
    this.tinh = tinh;
    const ten = ['mabu', 'zinbu', 'vegeta'];
    const da = ten.map((t, i) => {
      this.daLop.set(t, i);
      const d = layDa(t as TenDa).da, c = document.createElement('canvas');
      c.width = c.height = 128;
      c.getContext('2d')!.drawImage(d.c, 0, 0, d.c.width, d.cao, 0, 0, d.c.width, d.cao);
      return c;
    });
    const may = new May3D(cv, { gach: this.gach, da, coDa: 128, o: this.oLop, soO: this.soO, bong: this.anhBong(), tinh });
    cha.before(cv);
    return may;
  }

  // ─── Cảnh đứng yên ───

  /** Ảnh bóng đổ cả đảo (alpha = độ tối): nắng phía tây nên bóng ngả sang đông, trong nhà tối hơn ngoài trời */
  private anhBong(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = c.height = this.soO * 4;
    const g = c.getContext('2d')!, k = c.width / ST_TG, bd = banDoSt();
    g.scale(k, k);
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.beginPath();
    const bong = (x: number, y: number, w: number, h: number, z: number) => { g.moveTo(x, y); g.lineTo(x + z * 0.7, y - z * 0.18); g.lineTo(x + w + z * 0.7, y - z * 0.18); g.lineTo(x + w + z * 0.7, y + h - z * 0.18); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); };
    for (const n of bd.nha) bong(n.x, n.y, n.w, n.h, 230);
    for (const v of bd.vat) bong(v.x, v.y, v.w, v.h, v.z);
    for (const o of bd.tron) {
      if (o.loai === 'cay') { g.rect(o.x - 15, o.y - 14, 120, 28); g.rect(o.x + 50, o.y - 110, 210, 190); }
      else bong(o.x - o.r * 0.85, o.y - o.r * 0.7, o.r * 1.7, o.r * 1.4, o.loai === 'thap' ? 500 : 140);
    }
    for (const o of bd.bui) g.rect(o.x - o.r * 0.8, o.y - o.r * 0.7, o.r * 1.9, o.r * 1.4);
    g.fill();
    return c;
  }

  private dungCanhTinh(): Float32Array {
    const bd = banDoSt(), ds = new Map<number, { v: Luoi; co: Luoi }>();
    const o = (x: number, y: number) => {
      const k = Math.floor(y / MANH) * 1000 + Math.floor(x / MANH);
      let m = ds.get(k);
      if (!m) ds.set(k, (m = { v: new Luoi(32), co: new Luoi(16) }));
      return m;
    };
    bd.nha.forEach((n, i) => this.themNha(o(n.x + n.w / 2, n.y + n.h / 2).v, n, i));
    bd.tron.forEach((t, i) => {
      const l = o(t.x, t.y).v;
      if (t.loai === 'cay') this.themCay(l, t, i % 6); else if (t.loai === 'da') this.themDa(l, t); else this.themThap(l, t);
    });
    for (const v of bd.vat) this.themVat(o(v.x + v.w / 2, v.y + v.h / 2).v, v);
    // Vạch sơn đường băng
    const sb = KHU[0]!, T = this.mot('trang');
    for (let x = sb.x - 1300; x < sb.x + 1300; x += 240) o(x, sb.y + 512).v.hop(x, x + 120, sb.y + 505, sb.y + 520, 0, 2.5, T, rgb('#e8e8e8'), false, false);
    // Cỏ cao, hoa: thưa cho thoáng mắt
    const LA: Partial<Record<Gach, string>> = { co: '#5f9c3e', coKho: '#a89545', coRung: '#3b7f2e' };
    const dat = [...LOP].filter(([, i]) => i % 4 === 0 && i < 64);
    for (let j = 0; j < this.soO; j++) for (let i = 0; i < this.soO; i++) {
      const h = bam(i, j, 21);
      if (h > 0.085) continue;
      const lop = this.oLop[j * this.soO + i]! >> 2, mau = LA[dat[lop]?.[0] as Gach];
      if (!mau) continue;
      const x = (i + 0.2 + bam(i, j, 22) * 0.6) * O_ST, y = (j + 0.2 + bam(i, j, 23) * 0.6) * O_ST;
      const hoa = h < 0.014, w = hoa ? 17 : 26, z = hoa ? 40 : 30 + bam(i, j, 24) * 26, m = hoa ? TRANG : rgb(mau), L = LOP.get(hoa ? 'hoa' : 'coCao')!;
      const l = o(x, y).co;
      for (const [dx, dy] of [[1, 0.6], [-1, -0.6], [0.6, -1], [-0.6, 1]] as const) l.mat(x - dx * w, y - dy * w, z, dx * w * 2, dy * w * 2, 0, 0, 0, -z, 0, 0, 1, 1, L, m[0], m[1], m[2], 255);
    }
    // Ghép thành một lưới, nhớ đoạn của từng mảnh
    let tong = 0;
    for (const m of ds.values()) tong += m.v.duLieu.length + m.co.duLieu.length;
    const f = new Float32Array(tong), motMat = 28;
    let p = 0;
    for (const [k, m] of ds) {
      const a = m.v.duLieu, b = m.co.duLieu;
      f.set(a, p);
      f.set(b, p + a.length);
      this.manh.push({ x: (k % 1000 + 0.5) * MANH, y: (Math.floor(k / 1000) + 0.5) * MANH, dau: p / motMat, so: m.v.n, coDau: (p + a.length) / motMat, coSo: m.co.n });
      p += a.length + b.length;
    }
    return f;
  }
  private mot(t: TenLop, tren: TenLop = t, duoi: TenLop = t): [number, number, number] {
    return [LOP.get(t)!, LOP.get(tren)!, LOP.get(duoi)!];
  }

  private themNha(l: Luoi, n: NhaSt, i: number): void {
    const k = KHUNG_NHA[n.khu]!, tg = this.mot(k.tuong), T = TUONG_DAY, x1 = n.x + n.w, y1 = n.y + n.h;
    const son = this.mot('trang'), nau = rgb('#5a4024');
    // 4 cạnh: đoạn tường chừa cửa, lanh tô trên cửa, khung cửa, cửa sổ hai mặt
    for (let c = 0; c < 4; c++) {
      const ngang = c % 2 === 0;
      const tu = ngang ? n.x : n.y, toi = ngang ? x1 : y1;
      const a = c === 0 ? n.y : c === 1 ? x1 - T : c === 2 ? y1 - T : n.x;
      const cua = n.cua.find((q) => q.canh === c);
      const khoi = (s0: number, s1: number, z0: number, z1: number, lop: [number, number, number], mau: Mau, loi = 0, vua = false) =>
        ngang ? l.hop(s0, s1, a - loi, a + T + loi, z0, z1, lop, mau, vua) : l.hop(a - loi, a + T + loi, s0, s1, z0, z1, lop, mau, vua);
      const doan: [number, number][] = cua ? [[tu, cua.tu], [cua.tu + CUA_RONG, toi]] : [[tu, toi]];
      for (const [s0, s1] of doan) {
        khoi(s0, s1, 0, CAO_TUONG, tg, TRANG);
        khoi(s0, s1, 0, 18, this.mot('cuoi'), TRANG, 3);
        for (let s = s0 + 70; s + 80 < s1 - 45; s += 165) khoi(s, s + 80, 82, 156, this.mot('cuaSo'), TRANG, 3, true);
      }
      if (cua) {
        khoi(cua.tu, cua.tu + CUA_RONG, CAO_CUA, CAO_TUONG, tg, TRANG);
        khoi(cua.tu - 8, cua.tu + CUA_RONG + 8, CAO_CUA - 6, CAO_CUA + 8, son, nau, 5);
        khoi(cua.tu - 8, cua.tu + 4, 0, CAO_CUA, son, nau, 5);
        khoi(cua.tu + CUA_RONG - 4, cua.tu + CUA_RONG + 8, 0, CAO_CUA, son, nau, 5);
      }
    }
    // Kệ sách, rương sát tường bắc (chỉ để đẹp, mỏng hơn khoảng cách va chạm với tường)
    const c0 = n.cua.find((q) => q.canh === 0);
    for (let x = n.x + 50, q = 0; x + 110 < x1 - 40; x += 130, q++) {
      if (c0 && x + 110 > c0.tu && x < c0.tu + CUA_RONG) continue;
      const m = bam(i, q, 5);
      if (m < 0.35) l.hop(x, x + 100, n.y + T, n.y + T + 26, 0, 132, this.mot('ke', 'van'), TRANG, true);
      else if (m < 0.6) { l.hop(x + 10, x + 85, n.y + T, n.y + T + 30, 0, 46, this.mot('thung'), TRANG, true); l.hop(x + 42, x + 52, n.y + T + 30, n.y + T + 32, 22, 34, son, rgb('#f2d13b')); }
    }
    // Mái: trần gỗ, mái bằng có gờ + cục nóng, hoặc mái bậc thang + ống khói
    const mau = rgb(n.mai), mai = this.mot('mai', 'mai', 'van');
    if (k.bang) {
      l.hop(n.x - 15, x1 + 15, n.y - 15, y1 + 15, CAO_TUONG, CAO_TUONG + 24, [mai[0], LOP.get('betong')!, mai[2]], mau);
      for (const [a, b, c, d] of [[n.x - 15, x1 + 15, n.y - 15, n.y], [n.x - 15, x1 + 15, y1, y1 + 15], [n.x - 15, n.x, n.y, y1], [x1, x1 + 15, n.y, y1]] as const) l.hop(a, b, c, d, CAO_TUONG + 24, CAO_TUONG + 46, mai, mau);
      l.hop(n.x + 60, n.x + 140, n.y + 60, n.y + 120, CAO_TUONG + 24, CAO_TUONG + 66, this.mot('song'), rgb('#c9ccd1'));
      return;
    }
    const bac = Math.max(2, Math.min(7, Math.floor(n.h / 2 / 34)));
    for (let b = 0; b < bac; b++) l.hop(n.x - 18, x1 + 18, n.y - 18 + b * 32, y1 + 18 - b * 32, CAO_TUONG + b * 24, CAO_TUONG + (b + 1) * 24, mai, mau);
    if (n.khu === 6 || n.khu === 7 || n.khu === 1) l.hop(x1 - 100, x1 - 55, n.y + n.h * 0.3, n.y + n.h * 0.3 + 40, CAO_TUONG, CAO_TUONG + bac * 24 + 60, this.mot('gach'), TRANG);
  }

  private themCay(l: Luoi, o: TronSt, bien: number): void {
    const kieu = kieuCay(o), th = bien % 2 ? 18 : 0, r = o.r * 0.8;
    const khoi = (cx: number, cy: number, w: number, d: number, z0: number, z1: number, t: TenLop, tren: TenLop = t, duoi: TenLop = t, mau = TRANG) =>
      l.hop(o.x + cx - w / 2, o.x + cx + w / 2, o.y + cy - d / 2, o.y + cy + d / 2, z0, z1, this.mot(t, tren, duoi), mau);
    if (kieu === 'dua') {
      for (let i = 0; i < 9; i++) khoi(i * i * 0.9, 0, r * 1.6, r * 1.6, i * 30, i * 30 + 30, 'go');
      const x = 66;
      for (const [dx, dy, w, d] of [[-90, 0, 130, 34], [90, 0, 130, 34], [0, -90, 34, 130], [0, 90, 34, 130], [-70, -70, 60, 60], [70, 70, 60, 60], [70, -70, 60, 60], [-70, 70, 60, 60]] as const) khoi(x + dx, dy, w, d, 256, 272, 'laDua');
      khoi(x, 0, 60, 60, 262, 290, 'laDua');
      khoi(x - 28, 24, 22, 22, 236, 258, 'trang', 'trang', 'trang', rgb('#6b4a22'));
      khoi(x + 22, 28, 22, 22, 236, 258, 'trang', 'trang', 'trang', rgb('#7a5528'));
      return;
    }
    if (kieu === 'thong' || kieu === 'thongTuyet') {
      khoi(0, 0, r * 1.7, r * 1.7, 0, 150, 'go');
      const tuyet = kieu === 'thongTuyet';
      [[230 + th, 135], [186, 185], [142, 235], [96, 285], [48, 335]].forEach(([w, z]) => {
        khoi(0, 0, w!, w!, z!, z! + 50, 'laThong');
        if (tuyet) khoi(0, 0, w! + 8, w! + 8, z! + 38, z! + 54, 'phuTuyet');
      });
      return;
    }
    const la: TenLop = kieu === 'bach' ? 'laSang' : kieu === 'rung' ? 'laRung' : 'la';
    const cao = kieu === 'rung' ? 200 : kieu === 'bach' ? 180 : 155, R = kieu === 'rung' ? 285 : kieu === 'bach' ? 190 : 240;
    khoi(0, 0, r * 1.7, r * 1.7, 0, cao + 30, kieu === 'bach' ? 'goTrang' : 'go');
    khoi(0, 0, R, R * 0.92, cao, cao + 60, la);
    khoi(th / 2, -6, R * 0.82, R * 0.8, cao + 60, cao + 115, la);
    khoi(-th / 2, 4, R * 0.5, R * 0.5, cao + 115, cao + 155, la);
    khoi(R * 0.42, R * 0.2, R * 0.3, R * 0.36, cao + 20, cao + 72, la);
    khoi(-R * 0.44, -R * 0.12, R * 0.26, R * 0.4, cao - 14, cao + 40, la);
    if (kieu === 'soi' && bien % 3 === 0) for (let i = 0; i < 6; i++) { const g = i * 1.05; khoi(Math.cos(g) * R * 0.36, Math.sin(g) * R * 0.34, 14, 14, cao - 14, cao, 'trang', 'trang', 'trang', rgb('#e0392e')); }
  }
  private themDa(l: Luoi, o: TronSt): void {
    const t: TenLop = vungDat(o.x, o.y) === 'tuyet' ? 'phuTuyet' : 'da', R = o.r, h = Math.max(140, R * 1.5);
    const khoi = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, ben: TenLop) => l.hop(o.x + x0 * R, o.x + x1 * R, o.y + y0 * R, o.y + y1 * R, z0 * h, z1 * h, this.mot(ben, t, 'da'), TRANG);
    khoi(-0.95, 0.9, -0.7, 0.75, 0, 0.55, 'cuoi');
    khoi(-0.7, 0.7, -0.95, 0.92, 0, 0.42, 'da');
    khoi(-0.72, 0.6, -0.6, 0.6, 0.5, 0.86, 'da');
    khoi(-0.3, 0.5, -0.45, 0.35, 0.8, 1, 'da');
  }
  private themThap(l: Luoi, o: TronSt): void {
    const khoi = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, t: TenLop, mau = TRANG) => l.hop(o.x + x0, o.x + x1, o.y + y0, o.y + y1, z0, z1, this.mot(t), mau);
    khoi(-80, 80, -80, 80, 0, 130, 'gachda');
    for (let i = 0; i < 9; i++) for (const x of [-55, 39]) for (const y of [-55, 39]) khoi(x, x + 16, y, y + 16, 130 + i * 45, 175 + i * 45, 'trang', rgb(i % 2 ? '#e8e8e8' : '#cf3a30'));
    for (let i = 1; i < 9; i += 2) { khoi(-55, 55, -50, -42, 130 + i * 45, 138 + i * 45, 'trang', rgb('#b8bcc2')); khoi(-55, 55, 42, 50, 130 + i * 45, 138 + i * 45, 'trang', rgb('#b8bcc2')); }
    khoi(-75, 75, -75, 75, 535, 555, 'betong');
  }
  private themVat(l: Luoi, v: ReturnType<typeof banDoSt>['vat'][number]): void {
    const { x, y, w, h, z } = v, x1 = x + w, y1 = y + h;
    if (v.loai === 'thung') { l.hop(x, x1, y, y1, 0, 90, this.mot('thung'), TRANG, true); l.hop(x + 12, x1 - 22, y + 10, y1 - 14, 90, z, this.mot('thung'), TRANG, true); }
    else if (v.loai === 'rom') l.hop(x, x1, y, y1, 0, z, this.mot('rom'), TRANG);
    else if (v.loai === 'cat') { l.hop(x, x1, y, y1, 0, z * 0.5, this.mot('cat2'), TRANG); l.hop(x + 6, x1 - 6, y + 5, y1 - 5, z * 0.5, z, this.mot('cat2'), TRANG); }
    else if (v.loai === 'cont') { l.hop(x, x1, y, y1, 0, z, this.mot('song'), rgb(v.mau)); for (const q of [x - 2, x1 - 8]) l.hop(q, q + 10, y - 2, y1 + 2, 0, z + 2, this.mot('trang'), rgb('#3a3e45')); }
    else {
      // Quầy chợ: bàn bày trái cây, lưng quầy kín (vật chắn hết đạn), mái vải sọc
      l.hop(x, x1, y, y1, 0, z, this.mot('thung', 'van'), TRANG);
      l.hop(x + 6, x1 - 6, y + h / 2 - 5, y + h / 2 + 5, z, 185, this.mot('van'), TRANG);
      ['#e0392e', '#f0a22e', '#6fc23f', '#f2d13b'].forEach((m, i) => { for (const q of [y + 8, y1 - 30]) l.hop(x + 10 + i * 42, x + 40 + i * 42, q, q + 22, z, z + 14, this.mot('trang'), rgb(m)); });
      for (let i = 0; i * 30 < w + 30; i++) l.hop(x - 15 + i * 30, x + 15 + i * 30, y - 25, y1 + 25, 185, 200, this.mot('trang'), rgb(i % 2 ? '#f4f1e8' : v.mau));
    }
  }

  // ─── Mỗi khung ───

  /** Camera của người chơi: mắt nhân vật, nhún theo bước chân, rung khi nổ; trên máy bay / rơi dù thì nhìn chếch xuống */
  camera(st: SinhTon, l: Linh, w: number, h: number, t: number): Cam {
    let n = this.nhin[l.p];
    if (!n || t < n.t || t - n.t > 1) n = this.nhin[l.p] = { goc: l.huong, mat: MAT, t };
    const dt = t - n.t;
    n.t = t;
    // Người chơi xoay bằng cần thì hướng đổi từ từ sẵn; máy đánh hộ quay phắt thì camera quay theo dần
    const lech = gocLech(l.huong, n.goc);
    n.goc = Math.abs(lech) < 0.12 ? l.huong : n.goc + Math.max(-8 * dt, Math.min(8 * dt, lech));
    const chet = l.trang === 'chet', nam = l.trang === 'guc' || chet;
    n.mat += ((nam ? MAT_GUC : MAT) - n.mat) * Math.min(1, dt * 7);
    const cao = doCao(l), lac = st.lac[l.p] ?? 0, nhun = l.di && l.trang === 'dat' ? Math.sin(l.ph * 11) * 3.2 : 0;
    let z = cao + n.mat + nhun;
    // Trên xe: người lái ngồi lùi và thấp để thấy đầu xe, người sau nhìn qua đầu người lái
    const lai = l.xe?.nguoi[0] === l.id, a = l.xe ? (lai ? -34 : -58) : 0, hx = l.xe?.huong ?? 0;
    if (l.xe) z = (lai ? 126 : 172) + (l.xe.v > 30 ? Math.sin(t * 40) * 0.8 : 0);
    const ty = Math.max(0.6, 0.74 * (h / w));
    return {
      x: l.x + Math.cos(hx) * a, y: l.y + Math.sin(hx) * a, z,
      goc: n.goc + Math.sin(t * 71) * lac * 0.05, doc: Math.max(-1.45, l.nhin - 0.75 * Math.min(1, cao / 1100) - (lai ? 0.08 : 0)) + Math.cos(t * 83) * lac * 0.05,
      nghieng: chet ? 0.9 : l.trang === 'guc' ? 0.22 : 0, tx: (ty * w) / h, ty,
    };
  }

  /** Vẽ một nửa màn hình (điểm ảnh canvas: từ x, rộng w) nhìn từ mắt l */
  ve(st: SinhTon, l: Linh, cam: Cam, x: number, w: number, t: number): void {
    const { duc, nguoi, trong, tay, tayDa } = this;
    for (const q of [duc, nguoi, trong, tay, tayDa]) q.xoa();
    this.nv.length = 0;
    this.camVe = { c: cam, t: trucCam(cam) };
    const cao = cam.z > 400;
    const suong: [number, number] = cao ? [5000 + cam.z * 2, 15000 + cam.z * 3] : [2600, 8200];
    this.canhDong(st, l, cam, t, cao ? 20000 : 6500);
    if (l.trang === 'dat') this.veTay(st, l, t);
    // Mảnh cảnh tĩnh nằm trong góc nhìn
    const f = trucCam(cam).f, fx = Math.cos(cam.goc), fy = Math.sin(cam.goc), R = MANH * 0.71 + 330, sec = Math.sqrt(1 + cam.tx * cam.tx), manh: [number, number][] = [];
    // Mảnh gần vẽ trước (xepGan) để GPU bỏ qua chỗ bị che
    for (const m of xepGan(this.manh, cam)) {
      const dx = m.x - cam.x, dy = m.y - cam.y, d = hyp(dx, dy);
      if (d > suong[1] + R) continue;
      const z = dx * fx + dy * fy;
      // Nhìn chếch xuống nhiều thì phần dưới chân cũng thấy: chỉ lọc theo góc ngang khi nhìn gần ngang
      if (f[2] > -0.5 && (z < -R || Math.abs(dy * fx - dx * fy) > Math.max(0, z) * cam.tx + R * sec)) continue;
      manh.push([m.dau, m.so]);
      if (!cao && d < CO_XA && m.coSo) manh.push([m.coDau, m.coSo]);
    }
    const b = st.bo, nem = l.trang === 'dat' && st.mucNem(l) > 0 ? st.tamNem(l) : null;
    const v: CanhVe = {
      suong, mauSuong: [0.92, 0.94, 0.96], bo: [b.x, b.y, b.r], bo1: [b.x1, b.y1, b.xong ? 0 : b.r1], nem: nem ? [nem.x, nem.y, NEM_BK] : [0, 0, 0], gio: t,
    };
    this.may!.ve(x, w, cam, v, manh, duc, nguoi, trong, tay, tayDa, this.nv);
  }

  /** Hộp vuông cạnh s tâm (x, y, z) màu đặc */
  private o(x: number, y: number, z: number, s: number, mau: string): void {
    if (s > 0) this.duc.hop(x - s / 2, x + s / 2, y - s / 2, y + s / 2, z - s / 2, z + s / 2, this.mot('trang'), rgb(mau));
  }
  /** Hộp trong suốt (a = 0..1) */
  private mo(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, mau: string, a: number): void {
    const [r, g, b] = rgb(mau);
    this.trong.hop(x0, x1, y0, y1, z0, z1, this.mot('trang'), [r, g, b, a * 255]);
  }
  /** Bóng vuông dưới chân vật động */
  private bong(x: number, y: number, r: number, a = 0.32): void {
    this.trong.mat(x - r, y - r, 2, r * 2, 0, 0, 0, r * 2, 0, 0, 0, 1, 1, LOP.get('trang')!, 8, 14, 46, a * 255);
  }
  /** Vệt thẳng dày d từ a tới b, luôn quay mặt về camera */
  private vach(cam: Cam, ax: number, ay: number, az: number, bx: number, by: number, bz: number, d: number, mau: string, a: number): void {
    const ex = bx - ax, ey = by - ay, ez = bz - az, cx = ax - cam.x, cy = ay - cam.y, cz = az - cam.z;
    let nx = ey * cz - ez * cy, ny = ez * cx - ex * cz, nz = ex * cy - ey * cx;
    const L = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    nx *= d / L; ny *= d / L; nz *= d / L;
    const [r, g, b] = rgb(mau);
    this.trong.mat(ax - nx / 2, ay - ny / 2, az - nz / 2, ex, ey, ez, nx, ny, nz, 0, 0, 1, 1, LOP.get('trang')!, r, g, b, a * 255);
  }
  private hinh(ds: HopVe[], goc: number, x: number, y: number, z: number, tl = 1, nhay = false, nga = 0): void {
    if (nhay) ds = ds.map((h) => ({ ...h, mau: '#ffffff' }));
    this.duc.moHinh(ds.filter((h) => !h.mo), truc(goc, 1, nga), x, y, z, tl, LOP.get('trang')!);
    const kinh = ds.filter((h) => h.mo);
    if (kinh.length) this.trong.moHinh(kinh, truc(goc, 1, nga), x, y, z, tl, LOP.get('trang')!);
  }
  /** Nhân vật (chân ở x, y, z) có hiện trên camera đang vẽ không: trong khung nhìn và không bị tường nhà che kín */
  thayNv(x: number, y: number, z: number): boolean {
    const { c, t } = this.camVe!;
    if (!trongNhin(c, t, x, y, z + 65, 125)) return false;
    // Tường cao hơn cả tầm mắt lẫn đầu nhân vật: đứng dưới đất thì chỉ cần xét trên mặt phẳng. 5 tia trải hết bề ngang thân, bị chặn cả 5 mới coi là khuất
    if (c.z > CAO_TUONG - 15 || z > 60) return true;
    const dx = x - c.x, dy = y - c.y, d = hyp(dx, dy);
    if (d < 200) return true;
    const tuong = (this.tuongNha ??= banDoSt().tuong.filter((h) => !('loai' in h))), nx = -dy / d, ny = dx / d;
    return [0, -40, 40, -80, 80].some((q) => !tuong.some((h) => catHop(c.x, c.y, x + nx * q, y + ny * q, h)));
  }
  /** Quái là nhân vật 3D trơn (nhan-vat-3d.ts); người chơi là nhân vật khối: thân dán da, súng tô màu; vừa trúng đòn thì trắng toát */
  private veNguoi(ten: string, d: DangNguoi, x: number, y: number, z: number, tl = 1): void {
    if (!this.thayNv(x, y, z)) return;
    const tr = truc(d.goc, 1, d.nga);
    if (laNv3(ten)) {
      datNv3(this.nv, ten, d, tr, x, y, z, tl);
      if (d.sung && d.tu !== 'du') this.duc.moHinh(hopSung(d.sung, ...taySung3(ten, d), 1), tr, x, y, z, tl, LOP.get('trang')!);
      return;
    }
    const ds = hopNguoi(ten, d);
    if (d.nhay) { this.duc.moHinh(ds.map((h) => ({ ...h, mau: '#ffffff' })), tr, x, y, z, DV * tl, LOP.get('trang')!); return; }
    this.nguoi.moHinh(ds.filter((h) => h.phan), tr, x, y, z, DV * tl, this.daLop.get(ten) ?? 0, layDa(ten as TenDa).da, 128);
    const sung = ds.filter((h) => h.mau);
    if (sung.length) this.duc.moHinh(sung, tr, x, y, z, DV * tl, LOP.get('trang')!);
  }

  /** Mọi vật chuyển động / phá được quanh camera (trong tầm xa) */
  private canhDong(st: SinhTon, toi: Linh, cam: Cam, t: number, xa: number): void {
    const fx = Math.cos(cam.goc), fy = Math.sin(cam.goc), ngang = cam.doc > -0.5;
    /** Trong tầm và không nằm hẳn sau lưng (r = bán kính vật) */
    const thay = (x: number, y: number, r: number, tam = xa) => {
      const dx = x - cam.x, dy = y - cam.y;
      return dx * dx + dy * dy < tam * tam && (!ngang || dx * fx + dy * fy > -r);
    };
    const bd = banDoSt();
    // Bụi rậm: đang núp bên trong thì hạ thấp + mờ đi để còn nhìn ra ngoài
    for (const o of bd.bui) {
      if (!thay(o.x, o.y, 150)) continue;
      const v = vungDat(o.x, o.y), la = this.mot(v === 'tuyet' ? 'laThong' : v === 'kho' ? 'laSang' : v === 'rung' ? 'laRung' : 'la'), R = o.r;
      const nup = !toi.xe && cam.z < 200 && hyp(cam.x - o.x, cam.y - o.y) < R + 25;
      const khoi = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => (nup ? this.trong : this.duc).hop(o.x + x0 * R, o.x + x1 * R, o.y + y0 * R, o.y + y1 * R, z0, z1, la, nup ? [255, 255, 255, 110] : TRANG);
      khoi(-0.95, 0.95, -0.7, 0.75, 0, nup ? 45 : 82);
      khoi(-0.65, 0.7, -0.95, 0.95, 0, nup ? 38 : 70);
      if (!nup) khoi(-0.55, 0.6, -0.5, 0.55, 82, 122);
    }
    for (const c of st.chan) {
      if (!thay(c.x, c.y, 200)) continue;
      if (c.loai === 'phuy') {
        const m = rgb(c.nhay > 0 ? '#ffffff' : '#d23b2e'), T = this.mot('trang');
        this.duc.hop(c.x - 27, c.x + 27, c.y - 27, c.y + 27, 0, 96, T, m);
        for (const z of [8, 44, 84]) this.duc.hop(c.x - 29, c.x + 29, c.y - 29, c.y + 29, z, z + 7, T, rgb('#8f1f17'));
        this.duc.hop(c.x - 28.5, c.x + 28.5, c.y - 28.5, c.y + 28.5, 56, 78, T, rgb('#f2d13b'));
        this.bong(c.x + 12, c.y - 3, 34);
        continue;
      }
      // Tường gỗ (búa): mọc lên từ mặt đất, sắp tan thì nhấp nháy, càng ít máu càng sẫm
      const z = 160 * Math.min(1, c.t / 0.16), k = 130 + 125 * Math.max(0, Math.min(1, c.hp / 320)), con = TUONG_BUA_T - c.t;
      if (con < 3 && Math.floor(t * 8) % 3 === 0) continue;
      this.duc.hop(c.x - c.hw, c.x + c.hw, c.y - c.hh, c.y + c.hh, 0, z, this.mot('van'), c.nhay > 0 ? TRANG : [k, k, k, 255]);
      for (const zz of [22, 118]) if (z > zz + 20) this.duc.hop(c.x - c.hw - 3, c.x + c.hw + 3, c.y - c.hh - 3, c.y + c.hh + 3, zz, zz + 18, this.mot('trang'), rgb('#6f4a1f'));
    }
    for (const d of st.do) {
      if (!thay(d.x, d.y, 60, Math.min(xa, 3600)) || cao(cam)) continue;
      const mau = d.loai === 'sung' ? MAU_HIEM[SUNG[d.sung!].hiem]! : d.loai === 'yte' ? '#7dffa0' : d.loai === 'bua' ? '#e0b070' : '#ff8a5a';
      const hiem = d.sung ? SUNG[d.sung].hiem : 0;
      this.hinh(hopDo((d.loai === 'sung' ? d.sung! : d.loai) as HinhDo), t * 1.3 + d.id, d.x, d.y, 44 + Math.sin(t * 2.6 + d.id) * 6, 0.9);
      // Khung sáng dưới đất + cột sáng để thấy từ xa (súng xịn cột cao)
      this.mo(d.x - 38, d.x + 38, d.y - 38, d.y + 38, 2, 5, mau, 0.45);
      const H = hiem >= 3 ? 900 : 230;
      this.mo(d.x - 9, d.x + 9, d.y - 9, d.y + 9, 5, H, mau, 0.2);
      this.mo(d.x - 20, d.x + 20, d.y - 20, d.y + 20, 5, H * 0.6, mau, 0.12);
    }
    for (const o of st.xe) {
      if (!thay(o.x, o.y, 160)) continue;
      this.hinh(hopXe(o.mau, t, Math.abs(o.v) > 30), o.huong, o.x, o.y, 0, 1, o.nhay > 0);
      this.bong(o.x, o.y, 78);
      o.nguoi.forEach((id, i) => {
        const l = st.linh.find((q) => q.id === id);
        if (!l || l === toi) return;
        const a = i === 0 ? 2 : -58, lai = i === 0;
        this.veNguoi(tenDa(l), dang({ goc: lai ? o.huong : l.huong, t: l.ph, tu: 'ngoi', nhay: l.nhay > 0, sung: lai ? null : sungTay(l)?.loai ?? null }), o.x + Math.cos(o.huong) * a, o.y + Math.sin(o.huong) * a, 44);
      });
      if (Math.abs(o.v) > 250) this.khoi(o.x - Math.cos(o.huong) * 110, o.y - Math.sin(o.huong) * 110, 20, t * 2, '#cbb48a', 4, 60);
      if (o.hp < XE_HP * 0.35) this.khoi(o.x + Math.cos(o.huong) * 70, o.y + Math.sin(o.huong) * 70, 70, t * 1.5, o.hp < XE_HP * 0.18 ? '#ff7a2b' : '#4a4a4a', 6, 170);
    }
    for (const x of st.xac) {
      if (!thay(x.x, x.y, 100)) continue;
      this.veNguoi(tenDa(x), dang({ goc: x.huong, nga: Math.min(1, x.t * 3.5) * 1.5, nhay: x.t < 0.1 }), x.x, x.y, 14 - Math.max(0, x.t - XAC_T + 0.6) * 75);
    }
    for (const l of st.linh) {
      if (l === toi || l.xe || l.trang === 'chet' || l.trang === 'may' || !thay(l.x, l.y, 120)) continue;
      this.veLinh(st, l, t);
    }
    // Hòm tiếp tế đang rơi (khói đỏ đánh dấu chỗ rơi), máy bay chở quân
    for (const h of st.thinh) {
      if (h.mo || !thay(h.x, h.y, 200, 16000)) continue;
      const z = (h.t / THINH_T) * 1800;
      this.hinh(hopHom(), t * 0.5, h.x, h.y, z);
      this.veDu('#e0392e', t, h.x, h.y, z, 1.25, cam);
      this.khoi(h.x, h.y, 20, t, '#ff4b3b', 9, 420);
      this.bong(h.x, h.y, 60);
    }
    if (!st.mb.xong && toi.trang !== 'may') {
      const m = st.mb;
      this.hinh(hopMayBay(t), Math.atan2(m.y2 - m.y1, m.x2 - m.x1), m.x1 + (m.x2 - m.x1) * m.k, m.y1 + (m.y2 - m.y1) * m.k, CAO_MB + 120, 1.5);
    }
    for (const o of bd.tron) {
      if (o.loai !== 'thap' || !thay(o.x, o.y, 200)) continue;
      this.hinh(hopChao(), t * 0.9, o.x, o.y, 555);
    }
    for (const q of st.luu) {
      const v = st.viTriLuu(q);
      if (!thay(v.x, v.y, 40)) continue;
      this.hinh(hopDo('luu'), q.t * 9, v.x, v.y, v.z + 16, 0.8, q.t > 0.7 && Math.floor(q.t * 14) % 2 === 1);
    }
    this.veDan(st, toi, cam, thay);
    for (const h of st.hu) if (thay(h.x, h.y, 300)) this.hieuUng(h);
    this.veNem(st, toi, t);
    this.veBo(st, cam, t);
  }

  private veLinh(st: SinhTon, l: Linh, t: number): void {
    const da = tenDa(l);
    if (l.trang === 'du') {
      const z = doCao(l);
      this.veDu(l.p >= 0 ? MAU_NGUOI[l.p]! : ['#f0a22e', '#6fc23f', '#8a4fb0', '#e8e8e8'][l.id % 4]!, t + l.id, l.x, l.y, z, 1.2, null);
      this.veNguoi(da, dang({ goc: l.huong, t: l.ph, tu: 'du' }), l.x, l.y, z);
      this.bong(l.x, l.y, 45);
      return;
    }
    this.bong(l.x + 8, l.y, 34);
    if (l.trang === 'guc') {
      this.veNguoi(da, dang({ goc: l.huong, t: l.ph, nga: 1.45, chay: l.di, nhay: l.nhay > 0 }), l.x, l.y, 16);
      return;
    }
    const sc = sungTay(l), nem = st.mucNem(l) > 0;
    this.veNguoi(da, dang({ goc: l.huong, t: l.ph, chay: l.di, nhay: l.nhay > 0, sung: nem ? null : sc?.loai ?? null, dam: sc ? 0 : l.chop, nem }), l.x, l.y, 0);
    if (l.chop > 0 && sc && !nem) {
      const q = SUNG[sc.loai].dai * 0.72 + 42, x = l.x + Math.cos(l.huong) * q - Math.sin(l.huong) * 8, y = l.y + Math.sin(l.huong) * q + Math.cos(l.huong) * 8;
      this.o(x, y, 84, 26, '#ffe27a');
      this.mo(x - 24, x + 24, y - 24, y + 24, 60, 108, '#ff9a2b', 0.5);
    }
    if (l.dungYte > 0) this.dauCong(l.x, l.y, t);
    // Vừa nhảy dù xuống lại: khung sáng = đang bất tử
    if (l.batTu > 0) this.mo(l.x - 48, l.x + 48, l.y - 48, l.y + 48, 0, 150, '#78dcff', 0.25 + 0.12 * Math.sin(t * 12));
  }
  private dauCong(x: number, y: number, t: number): void {
    const T = this.mot('trang'), m = rgb('#5be36b');
    for (let i = 0; i < 4; i++) {
      const k = (t * 0.9 + i / 4) % 1, a = i * 1.7, X = x + Math.cos(a) * 50, Y = y + Math.sin(a) * 50, z = 20 + k * 130, s = 1 - k * 0.6;
      this.duc.hop(X - 4 * s, X + 4 * s, Y - 4 * s, Y + 4 * s, z - 12 * s, z + 12 * s, T, m);
      this.duc.hop(X - 12 * s, X + 12 * s, Y - 4 * s, Y + 4 * s, z - 4 * s, z + 4 * s, T, m);
      this.duc.hop(X - 4 * s, X + 4 * s, Y - 12 * s, Y + 12 * s, z - 4 * s, z + 4 * s, T, m);
    }
  }
  private veDu(mau: string, t: number, x: number, y: number, z: number, tl: number, cam: Cam | null): void {
    const goc = Math.sin(t * 0.6) * 0.4;
    this.hinh(hopDu(mau), goc, x, y, z, tl);
    if (cam) for (const b of [-118, 118]) this.vach(cam, x, y, z + 80, x - Math.sin(goc) * b * tl, y + Math.cos(goc) * b * tl, z + 200 * tl, 4, '#eeeeee', 0.9);
  }
  /** Cụm khói khối vuông bay lên */
  private khoi(x: number, y: number, z: number, t: number, mau: string, so: number, len: number): void {
    for (let i = 0; i < so; i++) {
      const k = (t * 0.55 + i / so) % 1, s = 16 + k * 44, q = 60 * (0.4 + k), X = x + (bam(i, 3) - 0.5) * q, Y = y + (bam(i, 4) - 0.5) * q, Z = z + k * len;
      this.mo(X - s / 2, X + s / 2, Y - s / 2, Y + s / 2, Z - s / 2, Z + s / 2, mau, 0.6 * (1 - k));
    }
  }

  /** Đạn: vệt sáng; đạn của mình đi từ nòng súng (lệch phải, thấp hơn mắt) chụm dần về tâm ngắm */
  private veDan(st: SinhTon, toi: Linh, cam: Cam, thay: (x: number, y: number, r: number) => boolean): void {
    for (const d of st.dan) {
      if (!thay(d.x, d.y, 200)) continue;
      const v = hyp(d.vx, d.vy) || 1, ux = d.vx / v, uy = d.vy / v, minh = d.chu === toi.id;
      const goc = d.xe >= 0 ? 44 : 0;
      const diem = (s: number): [number, number, number] => {
        const lui = d.di - s, k = minh ? 1 - Math.min(1, lui / 700) : 0;
        return [d.x - ux * s - uy * 16 * k, d.y - uy * s + ux * 16 * k, (minh ? cam.z - 5 : CAO_DAN + goc) - 17 * k];
      };
      const [ax, ay, az] = diem(0), [bx, by, bz] = diem(Math.min(d.dai * 2.2, Math.max(0, d.di - (minh ? 90 : 0)))), [cx, cy, cz] = diem(Math.min(d.dai * 4.5, Math.max(0, d.di - (minh ? 90 : 0))));
      this.vach(cam, ax, ay, az, cx, cy, cz, 9, '#ffaa3c', 0.4);
      this.vach(cam, ax, ay, az, bx, by, bz, 4, d.mau, 1);
    }
  }

  private hieuUng(h: HieuUng): void {
    const k = h.t / HU_T[h.loai];
    if (h.loai === 'toe' || h.loai === 'mau') {
      const mau = h.loai === 'toe' ? ['#fff3c0', '#c9b48a', '#8a8078'] : ['#ff5a4a', '#d8281e', '#9c1610'];
      for (let i = 0; i < 7; i++) { const g = i * 0.9 + h.x, d = 6 + k * 60; this.o(h.x + Math.cos(g) * d, h.y + Math.sin(g) * d, CAO_DAN + Math.sin(i * 2.3) * d * 0.7 - k * k * 60, 9 * (1 - k), mau[i % 3]!); }
    } else if (h.loai === 'bua') {
      for (let i = 0; i < 16; i++) { const g = i * 2.4, d = 30 + k * 170 * (0.5 + bam(i, 2)); this.o(h.x + Math.cos(g) * d, h.y + Math.sin(g) * d, 30 + bam(i, 5) * 80 + Math.sin(k * 3) * 50, 18 * (1 - k), i % 2 ? '#c99a5b' : '#8a5a2c'); }
    } else if (h.loai === 'no') {
      // Nổ khối: chớp trắng → cầu lửa → khói xám, mảnh đất văng
      if (k < 0.16) this.mo(h.x - 150, h.x + 150, h.y - 150, h.y + 150, 0, 260, '#fff7d6', 0.8);
      for (let i = 0; i < 26; i++) {
        const g = i * 2.4, q = Math.sqrt(k) * (60 + bam(i, 11) * 210), tuoi = k + bam(i, 13) * 0.25, s = (70 + bam(i, 12) * 60) * (k < 0.4 ? 0.6 + k : Math.max(0, 1.67 * (1 - k)));
        this.o(h.x + Math.cos(g) * q, h.y + Math.sin(g) * q, 50 + bam(i, 14) * 220 * Math.sqrt(k), s, tuoi < 0.22 ? '#fff0a0' : tuoi < 0.38 ? '#ffb02e' : tuoi < 0.55 ? '#f0641e' : tuoi < 0.75 ? '#6b625c' : '#4a4643');
      }
      for (let i = 0; i < 14; i++) { const g = i * 1.7, q = k * (180 + bam(i, 15) * 260); this.o(h.x + Math.cos(g) * q, h.y + Math.sin(g) * q, Math.sin(k * Math.PI) * (160 + bam(i, 16) * 200), 18 * (1 - k * 0.6), i % 2 ? '#7f593b' : '#565656'); }
    } else for (let i = 0; i < 12; i++) { const g = (i / 12) * TAU, d = 40 + k * 150; this.o(h.x + Math.cos(g) * d, h.y + Math.sin(g) * d, 12 + k * 30, 26 * (1 - k), i % 2 ? '#d9c596' : '#c0ab7c'); }
  }

  /** Đang giữ Y: chuỗi ô vàng theo đường ném (vòng nổ đỏ tô ngay trên mặt đất) */
  private veNem(st: SinhTon, l: Linh, t: number): void {
    if (l.trang !== 'dat' || st.mucNem(l) <= 0) return;
    const d = st.tamNem(l);
    for (let i = 2; i < 16; i++) {
      const k = (i + (t * 3) % 1) / 16;
      this.o(l.x + (d.x - l.x) * k, l.y + (d.y - l.y) * k, 60 * (1 - k) + Math.sin(k * Math.PI) * 220, 9, '#ffe27a');
    }
  }

  /** Tường năng lượng tím ở mép bo */
  private veBo(st: SinhTon, cam: Cam, t: number): void {
    const b = st.bo, N = 120, L = LOP.get('luoiBo')!;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU, c = ((i + 1) / N) * TAU;
      const x = b.x + Math.cos(a) * b.r, y = b.y + Math.sin(a) * b.r, ex = b.x + Math.cos(c) * b.r - x, ey = b.y + Math.sin(c) * b.r - y, rong = hyp(ex, ey) / 120;
      if (hyp(x - cam.x, y - cam.y) > 14000) continue;
      for (let q = 0; q < 4; q++) this.trong.mat(x, y, (q + 1) * 170, ex, ey, 0, 0, 0, -170, 0, t * 0.4 - (q + 1) * 1.4, rong, t * 0.4 - q * 1.4, L, 196, 110, 255, [150, 105, 62, 26][q]!);
    }
  }

  /** Tay và đồ cầm của chính mình (toạ độ camera: trước, phải, lên): súng giật khi bắn, hạ xuống khi nạp đạn, đấm, giơ lựu đạn, bôi thuốc, búa */
  private veTay(st: SinhTon, l: Linh, t: number): void {
    if (l.xe && l.xe.nguoi[0] === l.id) return;
    const T = LOP.get('trang')!, da = layDa(tenDa(l) as TenDa).da, lopDa = this.daLop.get(tenDa(l)) ?? 0, phan = da.phan['tay']!;
    const nhun = l.di ? 1 : 0.15, dx = Math.sin(l.ph * 5.5) * 1.3 * nhun, dz = -Math.abs(Math.cos(l.ph * 5.5)) * 1.4 * nhun;
    /** Cánh tay: bàn tay ở (f, r, u), khuỷu lùi về sau theo góc ngang / dọc */
    const canh = (f: number, r: number, u: number, ngang: number, doc: number) =>
      this.tayDa.moHinh([{ a: 0, b: 0, z: 0, a0: -phan.d / 2, a1: phan.d / 2, b0: -phan.w / 2, b1: phan.w / 2, z0: -phan.h * 0.12, z1: phan.h * 0.88, vung: Math.PI / 2 - doc, phan, sau: 0 }], truc(ngang, 1), f, r, u, CO_TAY, lopDa, da, 128);
    const vat = (ds: HopVe[], f: number, r: number, u: number, tl: number, ngang = 0, nga = 0) => this.tay.moHinh(ds, truc(ngang, 1, nga), f, r, u, tl, T);
    if (st.mucNem(l) > 0) {
      canh(30, 17, -4, -0.25, -0.5);
      vat(hopDo('luu'), 31, 17, 1, 0.17, t * 0.6);
      canh(34, -15, -15, 0.35, -0.3);
      return;
    }
    if (l.dungYte > 0) {
      const k = 1 - l.dungYte / YTE_T;
      vat(hopDo('yte'), 36, 0, -13 + Math.sin(k * 25) * 0.8, 0.3, Math.PI);
      canh(35, 11, -15, -0.3, -0.35);
      canh(35, -11, -15, 0.3, -0.35);
      return;
    }
    if (l.hoiBua > 0) {
      const k = l.hoiBua / 0.5, g = Math.sin(k * Math.PI) * 1.3;
      vat(hopDo('bua'), 34, 12, -10 + g * 5, 0.42, Math.PI / 2, 0.2 + g * 0.5);
      canh(33, 12, -17, -0.2, -0.4);
      return;
    }
    const sc = sungTay(l);
    if (!sc) {
      const dam = l.chop > 0 ? Math.sin((l.chop / 0.15) * Math.PI) * 17 : 0;
      canh(32 + dam, 17 - dam * 0.5 + dx, -15 + dam * 0.5 + dz, -0.25, -0.3);
      canh(32, -17 + dx, -16 + dz, 0.25, -0.3);
      return;
    }
    const nap = l.nap > 0 ? Math.sin(Math.PI * Math.min(1, l.nap / SUNG[sc.loai].nap)) : 0;
    const giat = l.chop > 0 ? 4 : 0, nga = 0.03 + (giat ? 0.05 : 0) - nap * 0.35;
    const f = 31 - giat + (sc.loai === 'luc' ? 6 : 0), r = 12 + dx, u = -13.5 + dz - nap * 9;
    vat(hopSung(sc.loai as LoaiSung, 0, 0, 0, 1), f, r, u, 0.34, -0.05, nga);
    canh(f - 1, r, u - 3.5, -0.12, -0.25);
    if (sc.loai !== 'luc') canh(f + 10 - nap * 9, r - 3, u - 3 - nap * 4, 0.55, -0.4);
    if (giat && l.nap <= 0) {
      const q = f + SUNG[sc.loai].dai * 0.34 * 0.72 + 4;
      vat([mauHop(-2, 6, -5, 5, -5, 5, '#ffb02e'), mauHop(-3, 9, -2.6, 2.6, -2.6, 2.6, '#fffbe0')], q, r - 1, u + 3, 0.8);
    }
  }

  /** Kẻ địch o đang thật sự nhìn thấy được (không núp bụi ở xa) */
  loRo(toi: Linh, o: Linh): boolean {
    return hyp(o.x - toi.x, o.y - toi.y) < 380 || !trongBui(o.x, o.y);
  }
}
const cao = (c: Cam): boolean => c.z > 1500;

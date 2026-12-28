// Đua ngựa Mông Cổ: 6 con ngựa cùng chạy trong mê cung (duong-dua.ts: tường cao, ngã ba, lối tắt, lối vòng, ngõ cụt), không làn, không chiêu, không bắn nhau.
// Thắng nhờ lái khéo: chọn đường vào cua, ghì cương đúng lúc, giữ sức để nước rút, nhảy rào đúng nhịp, tránh bùn / đá / nước sâu, núp gió sau ngựa khác.
// Chỉ có logic (không vẽ): Game tạo DuaNgua khi cả đội đã nhập vào tượng ngựa, mỗi khung gọi capNhat(dt, nhap); ve-dua-ngua.ts và canh-dua.ts đọc ra vẽ.
import { hyp } from './toan';
import { BUOC, CHANG, LE_NGUA, duongDua, keDuong, tamO, type DuongDua, type MatDat, type VatDua } from './duong-dua';

/** Đếm ngược trước khi chạy (giây) */
export const DEM_NGUOC = 3;
/** Có người về đích rồi thì chạy thêm chừng này giây cho thấy kết quả mới kết thúc */
const KET_T = 3.2;
/** Quá chừng này giây (tính từ lúc chạy) mà người chơi chưa về đích thì thua ván đua */
export const DUA_HAN = 300;
/** Ngựa máy không biết hết lối tắt: đường nó đi dài hơn đường ngắn nhất tối đa chừng này lần */
const TUYEN_DU = 1.12;
/** Số ván đua cả game: thua hết thì thua cả game */
export const DUA_SO_VAN = 2;
/** Cú nhảy (X): thời gian bay, độ cao, hồi */
export const NHAY_T = 0.72;
export const NHAY_CAO = 135;
const NHAY_HOI = 0.95;
/** Đâm mạnh (đá, cây, rào, vách) là ngã: nằm tại chỗ chừng này giây mới sống dậy đua tiếp (ngựa máy cũng vậy); sau đó miễn va chạm một lúc */
export const NGA_T = 10;
/** Chạy từ tốc độ này trở lên mà đâm thẳng thì ngã; đâm vách thì phải gần vuông góc (sin góc đâm) */
const NGA_V = 480;
const NGA_VACH = 0.8;
const MIEN_T = 1.6;
/** Nước rút (giữ A): nhanh hơn, tốn sức bền mỗi giây; hết sức thì mệt tới khi hồi lại MET_HET */
const RUT_HE = 1.2;
const RUT_TON = 0.17;
const MET_HE = 0.76;
const MET_HET = 0.25;
/** Gia tốc hướng tâm chịu được: ngựa càng nhanh cua càng rộng; ghì cương (B) cua gắt hơn nhưng chậm lại */
const CUA = 800;
const CUA_KHEO = 90;
const GHI_CUA = 1.5;
const GHI_TOC = 0.66;
/** Núp gió ngay sau ngựa khác: khoảng cách dọc / ngang */
const NUP_DAI = 620;
const NUP_NGANG = 130;

// ─── 6 con ngựa ───

export interface NguaDl {
  ten: string; loai: string; mau: string; mau2: string;
  /** Chỉ số 1–5: tốc độ · tăng tốc · sức bền · khéo (cua gắt) */
  toc: number; tang: number; ben: number; kheo: number;
  /** Sở trường riêng (chạy trên loại mặt đất đó gần như không chậm / không trượt), mô tả */
  gioi: MatDat | 'doc' | 'gio'; mo: string;
}
export const NGUA: NguaDl[] = [
  { ten: 'Hỏa Vân', loai: 'Ngựa sa mạc', mau: '#e8412c', mau2: '#ffb347', toc: 3, tang: 3, ben: 4, kheo: 3, gioi: 'cat', mo: 'Chạy trên cát không bị chậm' },
  { ten: 'Thanh Phong', loai: 'Ngựa thảo nguyên', mau: '#22c3a0', mau2: '#c8fff0', toc: 5, tang: 2, ben: 3, kheo: 2, gioi: 'gio', mo: 'Phi nhanh nhất trên đường thẳng, cua hơi rộng' },
  { ten: 'Bạch Tuyết', loai: 'Ngựa hồ băng', mau: '#a8e4ff', mau2: '#ffffff', toc: 3, tang: 3, ben: 3, kheo: 4, gioi: 'bang', mo: 'Chạy trên băng tuyết không trượt' },
  { ten: 'Tử Lôi', loai: 'Ngựa nước rút', mau: '#9b5cff', mau2: '#fff27a', toc: 4, tang: 5, ben: 2, kheo: 3, gioi: 'dat', mo: 'Tăng tốc rất nhanh, hơi mau mệt' },
  { ten: 'Thạch Mã', loai: 'Ngựa núi', mau: '#a0703f', mau2: '#e0c090', toc: 2, tang: 3, ben: 5, kheo: 3, gioi: 'doc', mo: 'Leo dốc khoẻ, dai sức nhất' },
  { ten: 'Lam Giang', loai: 'Ngựa sông', mau: '#2b7bff', mau2: '#9fe8ff', toc: 3, tang: 3, ben: 3, kheo: 5, gioi: 'nuoc', mo: 'Lội nước, lội bùn không chậm' },
];
/** Tốc độ phi tối đa (đơn vị / giây), chưa tính nước rút */
export const vMax = (d: NguaDl): number => 965 + 20 * d.toc;

// ─── Vật phẩm (chạy qua là ăn, tác dụng ngay) ───

export type LoaiVp = 'co' | 'nuoc' | 'mana' | 'toc' | 'giap';
export const VP: Record<LoaiVp, { ten: string; icon: string; mau: string; mo: string; t: number }> = {
  co: { ten: 'Cỏ non', icon: '🌿', mau: '#6fe06a', mo: 'hồi nửa bình sức bền', t: 0 },
  nuoc: { ten: 'Nước mát', icon: '💧', mau: '#5cc8ff', mo: 'khoẻ: nước rút 7 giây không tốn sức', t: 7 },
  mana: { ten: 'Mana', icon: '🔮', mau: '#c38bff', mo: 'khéo: cua gắt hơn, không trượt trong 9 giây', t: 9 },
  toc: { ten: 'Tăng tốc', icon: '⚡', mau: '#ffd23f', mo: 'nhanh hơn hẳn trong 3,5 giây', t: 3.5 },
  giap: { ten: 'Giáp', icon: '🛡️', mau: '#ff9a4a', mo: 'đỡ 1 lần va vấp trong 20 giây', t: 20 },
};
export const DS_VP = ['co', 'nuoc', 'mana', 'toc', 'giap'] as LoaiVp[];
export interface VatPhamDua { loai: LoaiVp; s: number; x: number; y: number; z: number; /** giây còn lại tới lúc mọc lại (0 = đang có) */ cho: number }

/** Đàn cừu băng qua đường */
export interface DanCuu { s: number; u: number; bien: number; nhip: number; pha: number; huong: number }

/** Con đường ngựa máy định đi từ chỗ đứng tới ngọc: điểm mẫu cách nhau BUOC (s = chỉ số × BUOC, u dương = bên phải theo chiều chạy), vật cản và cầu trên đường đó */
interface Tuyen { x: number[]; y: number[]; g: number[]; k: number[]; vat: { o: VatDua; s: number; u: number }[]; cau: { s: number; u: number }[] }

/** Một tay đua (ngựa + người cưỡi) */
export interface TayDua {
  id: number;
  /** Con ngựa đã chọn (chỉ số NGUA, cũng là tượng đã nhập) */
  ki: number; dl: NguaDl;
  /** 0 / 1 = người chơi, -1 = máy */
  nguoi: number; ten: string;
  x: number; y: number; z: number; /** đang bay cao chừng này so với mặt đất */ cao: number;
  /** Hướng đầu ngựa, hướng thân ngựa đang trôi (trên băng lệch nhau) */
  huong: number; troi: number; v: number;
  i: number; s: number; u: number;
  /** Đang bẻ lái (-1..1, mượt), nghiêng thân, độ dốc dọc thân (rad), pha hoạt ảnh phi */
  lai: number; doc: number; pha: number;
  /** Nước đi mong muốn (phần của tốc độ tối đa) */
  ga: number; rut: boolean; ghi: boolean;
  suc: number; met: boolean; nup: boolean;
  nhay: number; nhayHoi: number;
  nga: number; vap: number; mien: number;
  /** Giây còn lại của từng vật phẩm */
  vp: Record<LoaiVp, number>;
  mat: MatDat; sauNuoc: number;
  /** Đang chạy ngoài mặt đường */
  ngoai: boolean;
  hang: number; xong: number;
  /** Đã báo đường cụt trong lần rẽ này */
  bao: number;
  /** Máy: tài lái, vị trí ngang ưa thích, giờ đổi ý, vật cản đã quyết định cách xử lý, sẽ nhảy hụt */
  ai: { tai: number; u: number; doi: number; vat: VatDua | null; hut: boolean; rut: boolean; /** con đường định đi, quãng đã đi và lệch ngang trên đó */ tuyen: Tuyen; s: number; lech: number; /** quãng xa nhất đã tới, lúc đó; đang gỡ kẹt tới lúc nào, bẻ về bên nào */ moc: number; luc: number; go: number; ben: number };
  /** Quãng ngắn nhất còn lại tới đích */
  con: number;
}

/** Điều khiển của một người chơi trong khung này (Game đọc tay cầm rồi đưa vào) */
export interface NhapDua {
  /** Cần trái / chữ thập: x trái - phải, y lên (-) thúc ngựa / xuống (+) ghì cương */
  x: number; y: number;
  /** A giữ = nước rút · X vừa bấm = nhảy · B giữ = ghì cương ôm cua */
  rut: boolean; nhay: boolean; ghi: boolean;
}

export type LoaiHieu = 'va' | 'dep' | 'an' | 'toe';
export interface HieuUng { loai: LoaiHieu; x: number; y: number; z: number; t: number; mau: string }
export interface TinDua { p: number; text: string; mau: string; t: number }

/** Hệ số tốc độ từng loại mặt đất, độ bám khi cua (càng lớn càng ít trượt) */
const MAT: Record<MatDat, [toc: number, bam: number]> = {
  cat: [0.93, 5], da: [1, 9], do: [0.98, 8], co: [1, 9], dat: [1, 9], tuyet: [0.86, 4], bang: [1, 1.5], nuoc: [0.6, 5], cau: [1.02, 9], bun: [0.5, 5],
};
const goc = (a: number): number => { const t = Math.PI * 2; a = ((a % t) + t) % t; return a > Math.PI ? a - t : a; };
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const taoNgauNhien = (hat: number) => () => {
  hat |= 0; hat = (hat + 0x6d2b79f5) | 0;
  let t = Math.imul(hat ^ (hat >>> 15), 1 | hat);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export class DuaNgua {
  readonly duong: DuongDua = duongDua();
  /** Đồng hồ trận (giây, tính cả đếm ngược), giây đếm ngược còn lại */
  t = 0;
  dem = DEM_NGUOC;
  dua: TayDua[] = [];
  vp: VatPhamDua[] = [];
  cuu: DanCuu[] = [];
  hieu: HieuUng[] = [];
  tin: TinDua[] = [];
  /** Người chơi về đích đầu tiên (0 / 1), -1 = chưa ai / máy về trước */
  nguoiVe = -1;
  /** Hết giờ mà chưa ai về đích */
  hetGio = false;
  /** 'thang' = người chơi về đích đầu tiên · 'thua' = ngựa máy về trước hoặc hết giờ */
  ketQua: 'chua' | 'thang' | 'thua' = 'chua';
  /** Đã có con về đích đầu tiên: số giây từ lúc đó (-1 = chưa) */
  ket = -1;
  /** Rung tay cầm, tiếng động cần phát (Game lấy ra rồi xoá) */
  rung: { p: number; ms: number; manh: number }[] = [];
  tieng: string[] = [];
  private rnd: () => number;
  /** Ô xuất phát (hướng chạy ra goc), ô để ngọc rồng: mỗi ván một chỗ, ngọc luôn ở phía đối diện của mê cung */
  readonly xuatPhat: { o: number; x: number; y: number; goc: number };
  readonly dich: { o: number; x: number; y: number; goc: number; i: number };
  /** Quãng ngắn nhất từ từng điểm mẫu tới ngọc */
  private con: Float32Array;

  /** chon[p] = ngựa người chơi p chọn (chỉ số NGUA), -1 = không chơi; ten[p] = tên nhân vật */
  constructor(chon: number[], ten: string[], hat = Date.now(), /** ván đua thứ mấy (1..DUA_SO_VAN) */ readonly van = 1) {
    this.rnd = taoNgauNhien(hat);
    // Bốc phía xuất phát trước rồi mới bốc cặp, để phía nào cũng hay gặp như nhau
    const d = this.duong, boc = <T>(ds: T[]): T => ds[Math.floor(this.rnd() * ds.length)]!, [oX, oD] = boc(boc(d.cap));
    const [xx, xy] = tamO(oX), [dx, dy] = tamO(oD), ngan = d.duongO(oX, oD, () => true), huong = (a: number, b: number) => { const p = tamO(a), q = tamO(b); return Math.atan2(q[1] - p[1], q[0] - p[0]); };
    this.xuatPhat = { o: oX, x: xx, y: xy, goc: huong(oX, ngan[1]!) };
    this.dich = { o: oD, x: dx, y: dy, goc: huong(ngan[ngan.length - 2]!, oD), i: d.mauO[oD]! };
    this.con = d.quangToi(this.dich.i);
    const nguoi = chon.map((ki, p) => ({ ki, p })).filter((x) => x.ki >= 0);
    const may = NGUA.map((_, ki) => ki).filter((ki) => !nguoi.some((x) => x.ki === ki));
    const ds = [...nguoi, ...may.map((ki) => ({ ki, p: -1 }))];
    const cho = [0, 1, 2, 3, 4, 5];
    for (let i = cho.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [cho[i], cho[j]] = [cho[j]!, cho[i]!]; }
    const tai = [0.85, 0.84, 0.83, 0.815, 0.805, 0.795];
    ds.forEach((x, k) => {
      const dl = NGUA[x.ki]!, lech = (cho[k]! - 2.5) * 150, g = this.xuatPhat.goc, x0 = xx - Math.sin(g) * lech, y0 = xy + Math.cos(g) * lech, v = d.chieu(x0, y0, d.mauO[oX]!);
      this.dua.push({
        id: k, ki: x.ki, dl, nguoi: x.p, ten: x.p >= 0 ? ten[x.p] ?? dl.ten : dl.ten,
        x: x0, y: y0, z: d.caoDat(x0, y0), cao: 0, huong: g, troi: g, v: 0, i: v.i, s: v.s, u: v.u,
        lai: 0, doc: 0, pha: k * 1.3, ga: 0.6, rut: false, ghi: false, suc: 1, met: false, nup: false, nhay: 0, nhayHoi: 0, nga: 0, vap: 0, mien: 0,
        vp: { co: 0, nuoc: 0, mana: 0, toc: 0, giap: 0 }, mat: 'cat', sauNuoc: 0, ngoai: false, hang: k + 1, xong: -1, bao: 0,
        ai: { tai: tai[Math.max(0, k - nguoi.length)]! + this.rnd() * 0.012, u: lech / 500, doi: 0, vat: null, hut: false, rut: false, tuyen: this.taoTuyen(oX, k - nguoi.length), s: 0, lech, moc: 0, luc: DEM_NGUOC + 1, go: 0, ben: 1 },
        con: d.conLai(this.con, v.i, v.s),
      });
    });
    this.raiVp();
    for (const s of d.choCuu) if (this.xaHaiDau(s, 1500)) this.cuu.push({ s, u: 0, bien: 430, nhip: 0.42 + 0.1 * this.rnd(), pha: this.rnd() * 6, huong: 1 });
  }

  /** Con đường ngựa máy thứ k (0 = giỏi nhất, âm = lái hộ người chơi) đi từ ô tu tới ngọc: chỉ biết vài chỗ tường đục, nhưng không vòng quá xa so với đường ngắn nhất */
  private taoTuyen(tu: number, k: number): Tuyen {
    const d = this.duong, ngan = d.duongO(tu, this.dich.o, () => true).length, tat = [0.2, 0.16, 0.12, 0.09, 0.06, 0.04][Math.max(0, k)]!, biet = new Set<number>();
    let o: number[] = [];
    for (let q = tat; ; q += 0.05) {
      for (const v of d.duc) if (this.rnd() < q) biet.add(v);
      o = d.duongO(tu, this.dich.o, (v) => biet.has(v));
      if (o.length <= ngan * TUYEN_DU + 1) break;
    }
    const P = o.map(tamO), c = P[P.length - 1]!, t = P[P.length - 2] ?? [c[0], c[1] - 1];
    // Kéo dài qua ngọc một đoạn để lúc tới gần vẫn có chỗ nhìn trước mà lái
    const m = hyp(c[0] - t[0], c[1] - t[1]);
    P.push([c[0] + ((c[0] - t[0]) / m) * 1500, c[1] + ((c[1] - t[1]) / m) * 1500]);
    const kd = keDuong(P);
    const chieu = (x: number, y: number) => { const v = this.ganTuyen(kd, x, y, 0, kd.x.length - 1); return v.xa < 620 ? { s: v.s, u: v.u } : null; };
    return {
      ...kd,
      vat: d.vat.flatMap((v) => { const q = chieu(v.x, v.y); return q ? [{ o: v, ...q }] : []; }).sort((a, b) => a.s - b.s),
      cau: d.cau.flatMap((v) => { const p = d.diem((v.s0 + v.s1) / 2, (v.u0 + v.u1) / 2), q = chieu(p.x, p.y); return q ? [q] : []; }),
    };
  }
  /** Chỗ gần (x, y) nhất trên con đường, trong các điểm mẫu tu .. den */
  private ganTuyen(d: { x: number[]; y: number[]; g: number[] }, x: number, y: number, tu: number, den: number): { s: number; u: number; xa: number } {
    let i = tu, tot = 1e18;
    for (let j = Math.max(0, tu); j <= Math.min(d.x.length - 1, den); j++) { const e = (d.x[j]! - x) ** 2 + (d.y[j]! - y) ** 2; if (e < tot) { tot = e; i = j; } }
    const dx = x - d.x[i]!, dy = y - d.y[i]!, c = Math.cos(d.g[i]!), s = Math.sin(d.g[i]!);
    return { s: Math.max(0, i * BUOC + kep(dx * c + dy * s, -BUOC, BUOC)), u: -dx * s + dy * c, xa: Math.sqrt(tot) };
  }
  /** Chỗ s cách cả chỗ xuất phát lẫn viên ngọc hơn tam */
  private xaHaiDau(s: number, tam: number): boolean {
    const p = this.duong.diem(s, 0);
    return [this.xuatPhat, this.dich].every((q) => hyp(q.x - p.x, q.y - p.y) > tam);
  }

  /** Hàng 3 vật phẩm khác loại nhau rải đều dọc đường, né vật cản và ngã ba; cuối ngõ cụt cũng có */
  private raiVp(): void {
    const d = this.duong;
    const duoc = (q: number) => !d.vat.some((v) => Math.abs(v.s - q) < 330) && !d.loi.some((l) => Math.abs(l - q) < 900) && !d.ganRe(q, 650) && this.xaHaiDau(q, 1300);
    for (const g of d.doan) for (let s = g.a * BUOC + 900, het = (g.b - 1) * BUOC - 700; s < het; s += 120) if (duoc(s)) { this.hangVp(s); s += 3600 + this.rnd() * 1200; }
    for (const g of d.doan) if (g.loai === 'cut' && this.xaHaiDau((g.b - 4) * BUOC, 1300)) this.hangVp((g.b - 4) * BUOC);
  }

  private hangVp(q: number): void {
    const d = this.duong, nua = d.nua[Math.round(q / BUOC)]!, ds = [...DS_VP].sort(() => this.rnd() - 0.5);
    for (let k = 0; k < 3; k++) {
      const p = d.diem(q, (k - 1) * nua * 0.62);
      this.vp.push({ loai: ds[k]!, s: q, x: p.x, y: p.y, z: d.caoDat(p.x, p.y), cho: 0 });
    }
  }

  /** Số giây còn lại trước khi hết giờ */
  get conGio(): number { return Math.max(0, DUA_HAN - Math.max(0, this.t - DEM_NGUOC)); }

  capNhat(dt: number, nhap: (NhapDua | null)[]): void {
    // Chia bước nhỏ để ngựa nhanh không nhảy qua vật cản khi máy chậm
    const so = Math.max(1, Math.ceil(dt / 0.02));
    for (let k = 0; k < so; k++) this.buoc(dt / so, nhap, k === 0);
  }

  private buoc(dt: number, nhap: (NhapDua | null)[], dau: boolean): void {
    this.t += dt;
    for (const h of this.hieu) h.t += dt;
    this.hieu = this.hieu.filter((h) => h.t < 0.8);
    for (const c of this.tin) c.t += dt;
    this.tin = this.tin.filter((c) => c.t < 1.5);
    for (const v of this.vp) if (v.cho > 0) v.cho = Math.max(0, v.cho - dt);
    for (const c of this.cuu) { const g = this.t * c.nhip + c.pha; c.u = Math.sin(g) * c.bien; c.huong = Math.cos(g) > 0 ? 1 : -1; }
    if (this.dem > 0) {
      const cu = Math.ceil(this.dem);
      this.dem = Math.max(0, this.dem - dt);
      if (Math.ceil(this.dem) !== cu) this.tieng.push(this.dem > 0 ? 'nhat' : 'bua');
      return;
    }
    if (this.ket >= 0) {
      this.ket += dt;
      if (this.ket >= KET_T) this.ketQua = this.nguoiVe >= 0 ? 'thang' : 'thua';
    }
    if (this.ket < 0 && this.conGio <= 0) { this.ket = 0; this.hetGio = true; }
    for (const r of this.dua) {
      const n = r.nguoi >= 0 && r.xong < 0 ? nhap[r.nguoi] ?? null : null;
      this.chay(r, dt, n ? { ...n, nhay: n.nhay && dau } : this.aiLai(r, dt));
    }
    this.chenNhau();
    // Hạng: ai về trước xếp trước, còn lại theo quãng ngắn nhất còn lại tới đích
    [...this.dua].sort((a, b) => (a.xong >= 0 ? a.xong : 1e9) - (b.xong >= 0 ? b.xong : 1e9) || a.con - b.con).forEach((r, k) => { r.hang = k + 1; });
  }

  private bao(r: TayDua, text: string, mau: string): void {
    if (r.nguoi < 0) return;
    this.tin = this.tin.filter((c) => c.p !== r.nguoi);
    this.tin.push({ p: r.nguoi, text, mau, t: 0 });
  }
  private keu(r: TayDua, ten: string): void { if (r.nguoi >= 0) this.tieng.push(ten); }

  /** Một bước của một con ngựa theo điều khiển n */
  private chay(r: TayDua, dt: number, n: NhapDua): void {
    const d = this.duong;
    for (const k of DS_VP) r.vp[k] = Math.max(0, r.vp[k] - dt);
    r.mien = Math.max(0, r.mien - dt);
    r.vap = Math.max(0, r.vap - dt);
    r.nhayHoi = Math.max(0, r.nhayHoi - dt);
    if (r.nga > 0) {
      r.nga -= dt;
      r.v = Math.max(0, r.v - 2600 * dt);
      if (r.nga <= 0) { r.nga = 0; r.mien = MIEN_T; r.huong = r.troi = this.huongDuong(r); r.v = 260; r.ai.luc = this.t; }
      this.dat(r, dt);
      return;
    }
    // Nước đi: lên = phi hết sức, xuống = ghì, thả = nước kiệu; đang bẻ lái mà không đẩy lên / xuống thì giữ nguyên nước đi
    if (n.y < -0.3) r.ga = 1;
    else if (n.y > 0.45) r.ga = 0.25;
    else if (Math.abs(n.x) < 0.3) r.ga = 0.62;
    r.ghi = n.ghi;
    r.lai += kep(n.x - r.lai, -7 * dt, 7 * dt);
    const bay = r.nhay > 0;
    // Sức bền
    r.rut = n.rut && !r.met && r.suc > 0 && r.ga > 0.9 && !r.ghi && r.xong < 0;
    r.nup = this.dua.some((o) => {
      if (o === r || o.con >= r.con || r.con - o.con > NUP_DAI || d.dg[o.i] !== d.dg[r.i] || o.v < 500) return false;
      return Math.abs(o.u - r.u) < NUP_NGANG;
    });
    if (r.rut && r.vp.nuoc <= 0) r.suc -= (RUT_TON / (0.7 + 0.1 * r.dl.ben)) * dt;
    else if (!r.rut) r.suc += (r.v < 640 ? 0.1 : 0.05) * (0.7 + 0.1 * r.dl.ben) * dt;
    if (r.nup) r.suc += 0.035 * dt;
    if (r.doc > 0.06 && r.dl.gioi !== 'doc') r.suc -= r.doc * 0.16 * dt;
    r.suc = kep(r.suc, 0, 1);
    if (r.suc <= 0 && !r.met) { r.met = true; this.bao(r, '💦 NGỰA MỆT!', '#ffb27a'); }
    if (r.met && r.suc >= MET_HET) r.met = false;
    // Tốc độ muốn tới
    const gioi = r.dl.gioi === r.mat || (r.dl.gioi === 'bang' && r.mat === 'tuyet') || (r.dl.gioi === 'nuoc' && r.mat === 'bun');
    let [toc, bam] = MAT[r.mat];
    if (r.ngoai && r.mat !== 'nuoc' && r.mat !== 'bun') toc *= 0.74;
    if (gioi) { toc = 1 - (1 - toc) * 0.25; bam = Math.max(bam, 7); }
    if (r.vp.mana > 0) bam = 9;
    const doc = r.doc > 0 ? 1 - Math.tan(r.doc) * (r.dl.gioi === 'doc' ? 0.45 : 1.15) : 1 - Math.tan(r.doc) * 0.55;
    const vm = vMax(r.dl);
    let muon = vm * r.ga * toc * kep(doc, 0.7, 1.12);
    if (r.rut) muon *= RUT_HE;
    if (r.vp.toc > 0) muon *= 1.24;
    if (r.nup) muon *= 1.03;
    if (r.met) muon *= MET_HE;
    if (r.ghi) muon = Math.min(muon, vm * GHI_TOC);
    if (r.vap > 0) muon *= 0.45;
    if (r.nguoi < 0) muon *= r.ai.tai * this.theoNguoi(r);
    if (r.xong >= 0) muon = 0;
    if (!bay) {
      const len = (190 + 45 * r.dl.tang) * (r.vp.toc > 0 ? 2.2 : 1) * (r.rut ? 1.3 : 1), ham = r.ga < 0.5 || r.ghi ? 1050 : 620;
      r.v += kep(muon - r.v, -ham * dt, len * dt);
    }
    // Bẻ lái: càng nhanh cua càng rộng; đang bay thì gần như không lái được
    const suc = (CUA + CUA_KHEO * r.dl.kheo) * (r.ghi ? GHI_CUA : 1) * (r.vp.mana > 0 ? 1.35 : 1), wm = Math.min(2.7, suc / Math.max(260, r.v));
    r.huong += r.lai * wm * (bay ? 0.25 : 1) * dt;
    // Ngựa tự nương theo đường khi thả cương (chiều nào cũng được: gặp đường cụt thì phải quay đầu chạy ngược ra)
    const lech = goc(this.huongDuong(r) - r.huong);
    if (Math.abs(n.x) < 0.12) r.huong += kep(lech, -0.32 * dt, 0.32 * dt);
    const truot = goc(r.huong - r.troi);
    r.troi += truot * Math.min(1, (bay ? 0.5 : bam) * dt);
    if (Math.abs(truot) > 0.25) r.v -= r.v * (Math.abs(truot) - 0.25) * 0.5 * dt;
    // Nhảy
    if (n.nhay && !bay && r.nhayHoi <= 0 && r.v > 300 && r.xong < 0) { r.nhay = NHAY_T; r.nhayHoi = NHAY_HOI; this.keu(r, 'nhay'); }
    const caoCu = r.cao;
    if (r.nhay > 0) {
      r.nhay = Math.max(0, r.nhay - dt);
      const k = 1 - r.nhay / NHAY_T;
      r.cao = 4 * NHAY_CAO * k * (1 - k);
      if (r.nhay <= 0) { r.cao = 0; this.keu(r, 'vo'); }
    }
    const sCu = r.s;
    r.x += Math.cos(r.troi) * r.v * dt;
    r.y += Math.sin(r.troi) * r.v * dt;
    this.dat(r, dt);
    this.vaCham(r, sCu, Math.max(caoCu, r.cao));
    this.nhat(r);
    // Nhịp vó
    const pha = r.pha;
    r.pha += dt * (bay ? 2.5 : 3 + r.v / 95);
    if (!bay && r.v > 200 && Math.floor(pha / Math.PI) !== Math.floor(r.pha / Math.PI)) this.keu(r, r.sauNuoc > 20 ? 'loi' : 'vo');
    if (r.xong < 0 && d.dg[r.i] === d.dg[this.dich.i] && Math.abs(r.s - this.dich.i * BUOC) < 120 && !this.hetGio) {
      r.xong = this.t;
      if (this.ket < 0) { this.ket = 0; if (r.nguoi >= 0) this.nguoiVe = r.nguoi; }
    }
  }

  /** Hướng dọc con đường đang đứng, chọn chiều gần hướng ngựa đang quay hơn */
  huongDuong(r: TayDua): number {
    const g = this.duong.g[r.i]!;
    return Math.abs(goc(g - r.huong)) > Math.PI / 2 ? g + Math.PI : g;
  }

  /** Cập nhật vị trí theo đường, chặn ở lề, độ cao, độ dốc, loại mặt đất */
  private dat(r: TayDua, dt: number): void {
    const d = this.duong;
    let v = d.chieu(r.x, r.y, r.i);
    const lim = d.nua[v.i]! + d.le[v.i]! - LE_NGUA, dx0 = r.x - d.x[v.i]!, dy0 = r.y - d.y[v.i]!, xa = hyp(dx0, dy0);
    if (xa > lim && Math.abs(v.u) <= lim) {
      // Cuối đường cụt: vách tròn chặn lại, đâm thẳng vào thì dừng hẳn
      const g = d.doan[d.dg[v.i]!]!;
      if (v.i === g.a || v.i === g.b - 1) {
        r.x = d.x[v.i]! + (dx0 / xa) * lim; r.y = d.y[v.i]! + (dy0 / xa) * lim;
        const dam = (Math.cos(r.troi) * dx0 + Math.sin(r.troi) * dy0) / xa;
        this.damVach(r, dam);
        r.v -= r.v * Math.min(0.9, 5 * Math.max(0, dam) * dt);
        v = d.chieu(r.x, r.y, v.i);
      }
    }
    if (Math.abs(v.u) > lim) {
      // Sượt vách / hết lề: trượt dọc theo (chiều đang chạy), mất tốc độ
      const p = d.diem(v.s, Math.sign(v.u) * lim), nguoc = Math.abs(goc(r.troi - p.goc)) > Math.PI / 2, g = nguoc ? p.goc + Math.PI : p.goc, lech = goc(r.troi - g);
      r.x = p.x; r.y = p.y;
      if (lech * v.u * (nguoc ? -1 : 1) > 0) { this.damVach(r, Math.abs(Math.sin(lech))); r.troi -= lech * Math.min(1, 9 * dt); r.huong -= goc(r.huong - g) * Math.min(1, 5 * dt); r.v -= r.v * Math.min(0.9, (0.9 + 2 * Math.abs(lech)) * dt); }
      v = d.chieu(r.x, r.y, v.i);
    }
    const doanCu = d.dg[r.i];
    r.i = v.i; r.s = v.s; r.u = v.u;
    r.con = d.conLai(this.con, r.i, r.s);
    if (r.nguoi >= 0) {
      const g = d.doan[d.dg[r.i]!]!;
      if (doanCu !== d.dg[r.i]) r.bao = 0;
      if (((g.loai === 'cut' && r.i > g.b - 9) || (g.loai === 'chinh' && ((r.i > g.b - 9 && d.keO[d.oGan(d.x[g.b - 1]!, d.y[g.b - 1]!)]!.length === 1) || (r.i < g.a + 9 && d.keO[d.oGan(d.x[g.a]!, d.y[g.a]!)]!.length === 1)))) && !r.bao && this.t > DEM_NGUOC + 8 && r.con > 1200) { r.bao = 1; this.bao(r, '⛔ NGÕ CỤT! QUAY LẠI', '#ff8a7a'); }
    }
    const cau = d.cauTai(r.s, r.u), z = cau ? Math.max(cau.z, d.caoDat(r.x, r.y)) : d.caoDat(r.x, r.y);
    r.sauNuoc = cau ? 0 : d.sauNuoc(r.x, r.y);
    r.ngoai = Math.abs(r.u) > d.nua[r.i]! + 20;
    r.mat = cau ? 'cau' : r.sauNuoc > 18 ? 'nuoc' : d.matDat(r.i, r.u);
    if (!cau && r.nhay <= 0) for (const o of this.vatGan(r.s, 260)) if (o.loai === 'bun' && hyp(o.x - r.x, o.y - r.y) < o.r) r.mat = 'bun';
    const cx = Math.cos(r.huong) * 80, cy = Math.sin(r.huong) * 80;
    const dz = cau ? 0 : (d.caoDat(r.x + cx, r.y + cy) - d.caoDat(r.x - cx, r.y - cy)) / 160;
    r.doc += (Math.atan(dz) - r.doc) * Math.min(1, dt * 9);
    r.z += (z - r.z) * Math.min(1, dt * 22);
  }

  /** Vật cản đứng yên quanh s, chỉ trên cùng con đường */
  vatGan(s: number, tam: number, truoc = tam): VatDua[] {
    const ds = this.duong.vat, g = this.duong.doan[this.duong.dg[Math.max(0, Math.min(this.duong.n - 1, Math.round(s / BUOC)))]!]!, dau = Math.max(s - tam, g.a * BUOC), cuoi = Math.min(s + truoc, (g.b - 1) * BUOC);
    let a = 0, b = ds.length;
    while (a < b) { const m = (a + b) >> 1; if (ds[m]!.s < dau) a = m + 1; else b = m; }
    const kq: VatDua[] = [];
    for (let i = a; i < ds.length && ds[i]!.s < cuoi; i++) kq.push(ds[i]!);
    return kq;
  }

  private vaCham(r: TayDua, sCu: number, cao: number): void {
    for (const o of this.vatGan(r.s, 170)) {
      if (o.loai === 'bun') continue;
      if (o.loai === 'da' || o.loai === 'cay') {
        const dx = r.x - o.x, dy = r.y - o.y, m = hyp(dx, dy) || 1, R = o.r + 34;
        if (m >= R || r.mien > 0 || (o.loai === 'da' && r.cao > 105)) continue;
        // Đâm thẳng thì ngã, sượt thì khựng; đẩy ra mép vật
        const ngang = Math.abs(-Math.sin(r.troi) * dx + Math.cos(r.troi) * dy);
        r.x = o.x + (dx / m) * (R + 2); r.y = o.y + (dy / m) * (R + 2);
        this.va(r, ngang < R * 0.52);
        continue;
      }
      // Chạy chiều nào cũng phải nhảy; vừa đổi sang đường khác (s nhảy cóc) thì không tính
      if (Math.abs(r.s - sCu) > 300 || sCu < o.s === r.s < o.s || Math.abs(r.u - o.u) > o.dai / 2 + 20) continue;
      if (cao >= (o.loai === 'rao' ? 42 : o.loai === 'go' ? 30 : 4)) {
        if (r.cao > NHAY_CAO * 0.8) {
          r.v = Math.min(vMax(r.dl) * 1.25, r.v + 70);
          r.suc = Math.min(1, r.suc + 0.05);
          this.hieu.push({ loai: 'dep', x: r.x, y: r.y, z: r.z + 90, t: 0, mau: '#fff2a8' });
          this.bao(r, '✨ NHẢY ĐẸP!', '#fff2a8');
        }
        continue;
      }
      if (r.mien <= 0) this.va(r, r.v > vMax(r.dl) * 0.62);
    }
    // Đàn cừu: chen qua thì chậm lại
    for (const c of this.cuu) if (Math.abs(c.s - r.s) < 170 && Math.abs(c.u - r.u) < 190 && r.cao < 60) r.v = Math.max(330, r.v - 1900 * 0.02);
  }

  /** Chạm vách: đâm gần vuông góc khi đang phi nhanh thì ngã, chạy sượt dọc vách thì không */
  private damVach(r: TayDua, dam: number): void {
    if (dam > NGA_VACH && r.v > NGA_V && r.nga <= 0 && r.mien <= 0 && r.xong < 0) this.va(r, true);
  }

  /** Va vấp: có giáp thì vỡ giáp, nặng thì ngã ngựa, nhẹ thì khựng lại */
  private va(r: TayDua, nang: boolean): void {
    this.hieu.push({ loai: 'va', x: r.x, y: r.y, z: r.z + 60, t: 0, mau: r.vp.giap > 0 ? '#ff9a4a' : '#d9c7a0' });
    this.keu(r, 'va');
    r.nhay = 0; r.cao = 0;
    if (r.vp.giap > 0) { r.vp.giap = 0; r.mien = 1; this.bao(r, '🛡️ GIÁP ĐỠ!', '#ffbf8a'); return; }
    if (nang && r.v > NGA_V) {
      r.nga = NGA_T; r.v *= 0.35;
      if (r.nguoi >= 0) { this.bao(r, '💥 NGÃ NGỰA!', '#ff8a7a'); this.rung.push({ p: r.nguoi, ms: 450, manh: 1 }); }
      return;
    }
    r.vap = 0.7; r.v *= 0.45; r.mien = 0.7;
    if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 180, manh: 0.6 });
  }

  private nhat(r: TayDua): void {
    if (r.cao > 100) return;
    for (const v of this.vp) {
      if (v.cho > 0 || Math.abs(v.s - r.s) > 160 || hyp(v.x - r.x, v.y - r.y) > 105) continue;
      v.cho = 4;
      const q = VP[v.loai];
      if (v.loai === 'co') r.suc = Math.min(1, r.suc + 0.5);
      else { r.vp[v.loai] = q.t; if (v.loai === 'nuoc') r.suc = Math.min(1, r.suc + 0.15); }
      this.hieu.push({ loai: 'an', x: v.x, y: v.y, z: v.z + 60, t: 0, mau: q.mau });
      this.bao(r, `${q.icon} ${q.ten.toUpperCase()}!`, q.mau);
      this.keu(r, 'nhat');
    }
  }

  /** Ngựa chạy sát nhau thì chen vai, không xuyên qua nhau */
  private chenNhau(): void {
    for (let i = 0; i < this.dua.length; i++) for (let j = i + 1; j < this.dua.length; j++) {
      const a = this.dua[i]!, b = this.dua[j]!;
      if (Math.abs(a.s - b.s) > 170 || a.nga > 0 || b.nga > 0 || a.mien > 0 || b.mien > 0 || Math.abs(a.cao - b.cao) > 80) continue;
      const g = this.duong.g[a.i]!, dx = b.x - a.x, dy = b.y - a.y, doc = dx * Math.cos(g) + dy * Math.sin(g), ng = -dx * Math.sin(g) + dy * Math.cos(g);
      if (Math.abs(ng) > 78 || Math.abs(doc) > 165) continue;
      const day = (78 - Math.abs(ng)) * 0.18 * (ng >= 0 ? 1 : -1);
      a.x += Math.sin(g) * day; a.y -= Math.cos(g) * day;
      b.x -= Math.sin(g) * day; b.y += Math.cos(g) * day;
      // Húc đuôi: con sau chậm lại theo con trước
      const [sau, truoc] = doc > 0 ? [a, b] : [b, a];
      if (Math.abs(ng) < 45 && Math.abs(doc) > 60 && sau.v > truoc.v) sau.v = Math.max(truoc.v * 0.98, sau.v - 25);
    }
  }

  // ─── Ngựa máy ───

  /** Máy dẫn quá xa người chơi thì thả sức một chút, bị bỏ xa thì cố thêm: cuộc đua luôn sát nhau */
  private theoNguoi(r: TayDua): number {
    let dau = 1e9;
    for (const o of this.dua) if (o.nguoi >= 0) dau = Math.min(dau, o.con);
    return dau > 1e8 ? 1 : 1 + kep((r.con - dau) / 26000, -0.09, 0.05);
  }

  /** Cập nhật chỗ đứng trên con đường định đi; lạc hẳn ra ngoài (người chơi vừa buông tay cầm ở chỗ khác) thì tính lại đường từ ô đang đứng */
  private theoTuyen(r: TayDua): void {
    const a = r.ai, i = Math.round(a.s / BUOC);
    let v = this.ganTuyen(a.tuyen, r.x, r.y, i - 14, i + 18);
    if (v.xa > 750) {
      v = this.ganTuyen(a.tuyen, r.x, r.y, 0, a.tuyen.x.length - 1);
      if (v.xa > 750) { a.tuyen = this.taoTuyen(this.duong.oGan(r.x, r.y), r.nguoi >= 0 ? -1 : r.id); a.moc = 0; v = this.ganTuyen(a.tuyen, r.x, r.y, 0, 20); }
    }
    a.s = v.s; a.lech = v.u;
  }

  private aiLai(r: TayDua, dt: number): NhapDua {
    const d = this.duong, a = r.ai, n: NhapDua = { x: 0, y: -1, rut: false, nhay: false, ghi: false };
    a.doi -= dt;
    if (r.xong >= 0) { n.y = 1; return n; }
    this.theoTuyen(r);
    const T = a.tuyen, cuoi = T.x.length - 1, nua = d.nua[r.i]!;
    if (a.doi <= 0) { a.doi = 2 + this.rnd() * 4; a.u = (this.rnd() - 0.5) * 1.1; }
    // Độ cong ở chỗ còn cách q
    const cong = (q: number) => T.k[Math.min(cuoi, Math.round((a.s + q) / BUOC))]!;
    // Vị trí ngang: ôm phía trong khúc cua sắp tới
    let u = a.u * nua * 0.8 + kep(cong(500) * 420, -0.5, 0.5) * nua;
    // Lần qua sông có cầu: nửa số ngựa nhắm lên cầu
    for (const c of T.cau) if (a.s > c.s - 2300 && a.s < c.s + 800 && r.id % 2) u = c.u;
    const xa = 300 + r.v * 0.75;
    let gan: { s: number; u: number; dai: number } | null = null;
    const tranh: { loai: string; s: number; u: number; r: number }[] = [];
    for (const { o: goc0, s, u: lechVat } of T.vat) {
      if (s < a.s - 60) continue;
      if (s > a.s + xa + 260) break;
      const o = { loai: goc0.loai, s, u: lechVat, dai: goc0.dai, r: goc0.r };
      if (o.s < a.s - (o.loai === 'da' || o.loai === 'cay' ? o.r : -20)) continue;
      if (o.loai === 'da' || o.loai === 'cay' || o.loai === 'bun') {
        tranh.push(o);
      } else {
        if (a.vat !== goc0) { if (gan) continue; a.vat = goc0; a.hut = this.rnd() < 0.05; }
        // Rào ngắn mà có khoảng trống gần thì vòng, không thì nhảy
        const ria = o.dai / 2 + 90, t = o.u - ria, p = o.u + ria, chon = Math.abs(u - t) < Math.abs(u - p) ? t : p;
        if (r.id % 3 === 0 && Math.abs(chon) < nua - 60 && Math.abs(chon - a.lech) < (o.s - a.s) * 0.45) u = chon;
        gan ??= o;
      }
    }
    if (gan && Math.abs(a.lech - gan.u) < gan.dai / 2 + 40) {
      const con = gan.s - a.s, nhip = r.v * NHAY_T;
      if (con < nhip * (a.hut ? 0.04 : 0.48)) n.nhay = true;
    }
    u = kep(u, -(nua - 70), nua - 70);
    if (tranh.length) {
      // Dò các chỗ đặt ngựa trên bề ngang đường, chọn chỗ gần ý muốn nhất mà đường chạy tới đó không vướng đá / cây / bùn
      const mong = u, dich = a.s + 260 + r.v * 0.36;
      let tot = 1e9;
      for (let q = -10; q <= 10; q++) {
        const w = (q / 10) * (nua - 60);
        let gia = Math.abs(w - mong) * 0.6 + Math.abs(w - a.lech) * 0.35;
        for (const o of tranh) {
          const k = kep((o.s - a.s) / (dich - a.s), 0, 1), thieu = o.r + 95 - Math.abs(a.lech + (w - a.lech) * Math.min(1, k * 1.35) - o.u);
          if (thieu > 0) gia += (o.loai === 'bun' ? 250 : 900) + thieu * 8;
        }
        if (gia < tot) { tot = gia; u = w; }
      }
    }
    // Lái theo điểm nhìn trước
    const nhin = 260 + r.v * 0.36, j = Math.min(cuoi, Math.round((a.s + nhin) / BUOC)), gj = T.g[j]!, lech = goc(Math.atan2(T.y[j]! + Math.cos(gj) * u - r.y, T.x[j]! - Math.sin(gj) * u - r.x) - r.huong);
    n.x = kep(lech * 3.2, -1, 1);
    // Cua gấp phía trước: ghì cương vừa đủ
    const suc = (CUA + CUA_KHEO * r.dl.kheo) * 0.95;
    let thang = true;
    for (let q = 0; q < 1500; q += 150) {
      const k = Math.abs(cong(q));
      if (k > 1 / 2600) thang = false;
      const vc = Math.sqrt(suc / Math.max(1e-5, k));
      if (r.v * r.v > vc * vc + 2 * 700 * q) { if (q < 160) n.ghi = true; else n.y = 1; }
    }
    if (r.mat === 'bang') n.x *= 0.8;
    // Ghì mãi vào vách mà không tiến được: bẻ hẳn sang bên kia một lúc
    if (a.s > a.moc + 100 || a.moc > a.s + 1500) { a.moc = a.s; a.luc = this.t; }
    else if (this.t - a.luc > 2.6 && r.nga <= 0) { a.luc = this.t; a.go = this.t + 1.1; a.ben = n.x > 0 ? -1 : 1; }
    if (this.t < a.go) { n.x = a.ben; n.ghi = true; }
    a.rut = r.suc > (a.rut ? 0.3 : 0.75) || r.con < 6500;
    n.rut = a.rut && thang && n.y < 0;
    return n;
  }
}

export { CHANG };

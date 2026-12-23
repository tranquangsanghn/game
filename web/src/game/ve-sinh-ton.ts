// Vẽ Đảo Sinh Tồn (Canvas 2D, phong cách khối vuông kiểu Minecraft): chơi 2 người thì màn hình chia đôi dọc (Mabu trái, Zinbu phải),
// mỗi nửa một camera bám người đó; chơi 1 người thì cả màn hình. Chỉ đọc dữ liệu của SinhTon, không đổi trạng thái. Chỉ vẽ vật nằm trong
// khung nhìn của từng nửa. Hình khối (gạch lát, nhà, cây, nhân vật, súng, xe) ở ve-khoi.ts.
// Gọi từ VeCanvas.ve() thay cho thế giới khi đang ở Đảo Sinh Tồn (xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md).
import { hyp } from './toan';
import {
  SUNG, MAU_HIEM, ST_TG, O_ST, ST_HP, ST_MANG, ST_SO, KHU, CUU_T, YTE_T, DU_T, THINH_T, XAC_T, TUONG_BUA_T, XE_HP, HU_T, CUA_RONG, banDoSt, cachDuong, nhaChua, trenDaoSt, trongBui, vungDat,
  type SinhTon, type Linh, type DoSt, type ChanSt, type XeSt, type XacSt, type NhaSt, type VatSt, type TronSt, type LoaiSung, type HieuUng,
} from './sinh-ton';
import {
  DV, PX, MAU_XE, anhTuongBua, anhBui, anhCay, anhDa, anhNha, anhPhuy, anhThap, anhTrongNha, anhVat, bam, caoNha, dan, lat, sangMau,
  veChao, veDo3, veDu, veHom, veLuuDan, veMayBay, veNguoi, veXe, type DangNguoi, type Gach, type HinhDo, type KieuCay,
} from './ve-khoi';

type Ctx = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** Khe đen giữa hai nửa màn hình */
const GIUA_W = 10;
/** Màu người chơi: P1 xanh, P2 đỏ */
/** Màu người chơi 1 / 2 (không dùng đỏ: đỏ là màu của kẻ địch) */
const MAU_NGUOI = ['#4da3ff', '#ffe23b'];
/** Bản đồ nhỏ duy nhất, chung cả đội, sát thanh đen trên ở giữa màn hình (chỗ avatar); lúc còn người chơi trên máy bay thì phóng to để chọn chỗ nhảy */
const BD_CO = 210;
const BD_TO = 330;
/** Ngang ngực: súng / đạn vẽ cao hơn mặt đất chừng này */
const NGUC = 58;
/** Nền chia mảng MANG × MANG khối, dựng sẵn thành ảnh (tối đa MANG_TAO mảng mỗi khung, giữ MANG_GIU mảng dùng gần nhất) */
const MANG = 16;
const MANG_TAO = 3;
const MANG_GIU = 110;
const SO_O = ST_TG / O_ST;
/** Bậc nền từng loại ô (để viền cỏ mọc lấn sang ô thấp hơn) */
const CO: ReadonlySet<Gach> = new Set<Gach>(['co', 'coKho', 'coRung', 'tuyet']);
const MAU_O: Partial<Record<Gach, string>> = {
  co: '#6cab47', coKho: '#b6a652', coRung: '#4a963a', tuyet: '#eff5fa', cat: '#e3d194', duong: '#b4965e', nhua: '#53555a', betong: '#9fa19b',
  gachda: '#97968f', cuoi: '#7c7c7c', van: '#b0854f', ruong: '#a08a3a', nuoc: '#3f8fd0', nuocSau: '#2b6bae',
};
const TEN_DA = ['mabu', 'zinbu', 'vegeta'];

/** Vật trong khung nhìn chờ vẽ theo thứ tự y */
type VatVe =
  | { y: number; k: 'nha'; o: NhaSt; i: number; mo: number } | { y: number; k: 'tuongNam'; o: NhaSt; i: number }
  | { y: number; k: 'cay'; o: TronSt; i: number } | { y: number; k: 'da' | 'thap'; o: TronSt } | { y: number; k: 'bui'; o: { x: number; y: number; r: number } }
  | { y: number; k: 'vat'; o: VatSt } | { y: number; k: 'chan'; o: ChanSt } | { y: number; k: 'do'; o: DoSt } | { y: number; k: 'nguoi'; o: Linh } | { y: number; k: 'xe'; o: XeSt } | { y: number; k: 'xac'; o: XacSt };

export class VeSinhTon {
  // Khung nhìn của nửa đang vẽ (toạ độ thế giới)
  private vx0 = 0; private vy0 = 0; private vx1 = 0; private vy1 = 0;
  private o: Uint8Array | null = null;
  private tenO: Gach[] = [];
  private toanCanh: HTMLCanvasElement | null = null;
  private daoTheGioi: HTMLCanvasElement | null = null;
  private mang = new Map<number, HTMLCanvasElement>();
  private conTao = 0;
  private ds: VatVe[] = [];

  private trong(x: number, y: number, le: number): boolean {
    return x > this.vx0 - le && x < this.vx1 + le && y > this.vy0 - le && y < this.vy1 + le;
  }
  private trongHop(x: number, y: number, w: number, h: number): boolean {
    return x < this.vx1 && x + w > this.vx0 && y < this.vy1 && y + h > this.vy0;
  }

  /** Người (Linh) camera của nửa p đang bám: chính người đó, chết rồi thì đồng đội còn sống */
  private nguoiXem(st: SinhTon, p: number): Linh | undefined {
    const l = st.nv(p);
    if (l && l.trang !== 'chet') return l;
    return st.linh.find((o) => o.p >= 0 && o.trang !== 'chet') ?? l;
  }

  ve(ctx: Ctx, st: SinhTon, W: number, H: number, t: number): void {
    this.conTao = MANG_TAO;
    const ds = st.linh.filter((l) => l.p >= 0).map((l) => l.p).sort();
    const hai = ds.length > 1;
    const w = hai ? (W - GIUA_W) / 2 : W;
    ds.forEach((p, i) => {
      const x0 = hai && i === 1 ? w + GIUA_W : 0;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, 0, w, H);
      ctx.clip();
      ctx.translate(x0, 0);
      this.veNua(ctx, st, p, w, H, t, hai ? i : -1);
      ctx.restore();
    });
    if (hai) {
      ctx.fillStyle = '#000';
      ctx.fillRect(w, 0, GIUA_W, H);
    }
    const co = this.coBanDo(st);
    this.veBanDo(ctx, st, (W - co) / 2, 4, co, t);
  }
  private coBanDo(st: SinhTon): number {
    return st.linh.some((l) => l.p >= 0 && l.trang === 'may') ? BD_TO : BD_CO;
  }

  /** ben: nửa trái 0 / phải 1, chơi 1 người -1 (bản đồ nhỏ nằm giữa màn hình nên chữ phải hạ xuống dưới nó) */
  private veNua(ctx: Ctx, st: SinhTon, p: number, w: number, H: number, t: number, ben: number): void {
    const xem = this.nguoiXem(st, p);
    const toi = st.nv(p);
    if (!xem || !toi) return;
    // Trên máy bay / đang rơi dù thì lùi camera xa để chọn chỗ đáp; ngồi xe thì lùi theo tốc độ
    let k = Math.max(0.4, Math.min(0.66, w / 1400));
    if (xem.trang === 'may') k *= 0.45;
    else if (xem.trang === 'du') k *= 0.5 + 0.5 * (1 - xem.duT / DU_T);
    else if (xem.xe) k *= 1 - 0.25 * Math.min(1, xem.xe.v / 900);
    const lac = st.lac[p] ?? 0;
    const cx = xem.x + (lac > 0 ? Math.sin(t * 71) * lac * 46 : 0), cy = xem.y - NGUC + (lac > 0 ? Math.cos(t * 83) * lac * 46 : 0);
    this.vx0 = cx - w / 2 / k; this.vx1 = cx + w / 2 / k;
    this.vy0 = cy - H / 2 / k; this.vy1 = cy + H / 2 / k;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(w / 2, H / 2);
    ctx.scale(k, k);
    ctx.translate(-cx, -cy);
    this.veNen(ctx, t);
    this.veBong(ctx, st);
    this.veVat(ctx, st, toi, xem, t);
    this.veTrenCao(ctx, st, xem, t, k);
    this.veBo(ctx, st, t);
    this.veNgamNem(ctx, st, toi, t);
    // Số sát thương / đồ vừa nhặt (chỉ người đó thấy)
    for (const s of st.so) {
      if (s.xem !== p || !this.trong(s.x, s.y, 200)) continue;
      ctx.globalAlpha = Math.min(1, 2 * (0.9 - s.t));
      this.chu(ctx, s.text, s.x, s.y, Math.round((s.t < 0.12 ? 24 + s.t * 90 : 34) / k), s.mau);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    this.veHudNua(ctx, st, p, toi, xem, w, H, t, ben);
  }

  // ─── Nền: mỗi ô 60 × 60 là một khối gạch ───

  /** Loại gạch của từng ô (tính một lần cho cả đảo) */
  private luoiO(): Uint8Array {
    if (this.o) return this.o;
    const bd = banDoSt();
    const o = new Uint8Array(SO_O * SO_O);
    const ten: Gach[] = ['nuocSau', 'nuoc', 'cat', 'co', 'coKho', 'coRung', 'tuyet', 'duong', 'nhua', 'betong', 'gachda', 'van', 'ruong', 'cuoi'];
    this.tenO = ten;
    const so = (g: Gach) => ten.indexOf(g);
    const SAN: Record<string, Gach> = { '#5d5f63': 'nhua', '#8a8a82': 'betong', '#b8a98a': 'gachda', '#7b6a55': 'van' };
    const trai = KHU[7]!;
    for (let j = 0; j < SO_O; j++) for (let i = 0; i < SO_O; i++) {
      const x = (i + 0.5) * O_ST, y = (j + 0.5) * O_ST;
      let g: Gach;
      if (!trenDaoSt(x, y)) g = trenDaoSt(x, y, -330 + bam(i, j) * 90) ? 'nuoc' : 'nuocSau';
      else if (!trenDaoSt(x, y, 230 + bam(i >> 1, j >> 1) * 80)) g = 'cat';
      else {
        const v = vungDat(x, y);
        g = v === 'tuyet' ? 'tuyet' : v === 'kho' ? 'coKho' : v === 'rung' ? 'coRung' : 'co';
        // Ruộng lúa quanh Trang Trại
        const rx = x - trai.x, ry = y - trai.y;
        if (Math.abs(rx) < 1300 && Math.abs(ry) < 1100 && ((Math.floor((rx + 2000) / 420) + Math.floor((ry + 2000) / 360)) % 3 === 0) && (rx + 2000) % 420 > 60 && (ry + 2000) % 360 > 60) g = 'ruong';
      }
      if (g !== 'nuoc' && g !== 'nuocSau') {
        for (const d of bd.duong) if (cachDuong(d, x, y) < d.rong / 2 - 8 + (bam(i, j, 5) - 0.5) * 40) { g = 'duong'; break; }
      }
      o[j * SO_O + i] = so(g);
    }
    const phu = (x: number, y: number, w: number, h: number, g: Gach) => {
      for (let j = Math.round(y / O_ST); j < Math.round((y + h) / O_ST); j++) for (let i = Math.round(x / O_ST); i < Math.round((x + w) / O_ST); i++) {
        const k = j * SO_O + i;
        if (i >= 0 && j >= 0 && i < SO_O && j < SO_O && o[k]! > 1) o[k] = so(g);
      }
    };
    for (const s of bd.san) phu(s.x, s.y, s.w, s.h, SAN[s.mau] ?? 'betong');
    for (const n of bd.nha) {
      phu(n.x, n.y, n.w, n.h, 'van');
      // Lối đá trước mỗi cửa để dễ thấy cửa ở đâu
      for (const c of n.cua) {
        if (c.canh === 0) phu(c.tu, n.y - 120, CUA_RONG, 120, 'cuoi');
        else if (c.canh === 2) phu(c.tu, n.y + n.h, CUA_RONG, 120, 'cuoi');
        else if (c.canh === 1) phu(n.x + n.w, c.tu, 120, CUA_RONG, 'cuoi');
        else phu(n.x - 120, c.tu, 120, CUA_RONG, 'cuoi');
      }
    }
    this.o = o;
    return o;
  }
  private gachO(i: number, j: number): Gach {
    // Tính lưới trước rồi mới đọc tenO (luoiO() gán tenO ở lần đầu)
    const o = this.luoiO();
    return i < 0 || j < 0 || i >= SO_O || j >= SO_O ? 'nuocSau' : this.tenO[o[j * SO_O + i]!]!;
  }

  /** Dựng ảnh một mảng nền (MANG × MANG khối, 16 điểm ảnh mỗi khối) */
  private taoMang(ci: number, cj: number): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = c.height = MANG * PX;
    const g = c.getContext('2d')!;
    for (let b = 0; b < MANG; b++) for (let a = 0; a < MANG; a++) {
      const i = ci * MANG + a, j = cj * MANG + b, x = a * PX, y = b * PX;
      const ten = this.gachO(i, j);
      g.drawImage(lat(ten, Math.floor(bam(i, j, 9) * 4)), x, y);
      const cham = (mau: string, px: number, py: number, w: number, h: number) => { g.fillStyle = mau; g.fillRect(x + px, y + py, w, h); };
      const nuoc = ten === 'nuoc' || ten === 'nuocSau';
      if (nuoc) {
        // Bờ phía bắc là đất: thấy vách khối đất cao hơn mặt nước + bọt nước
        const bac = this.gachO(i, j - 1);
        if (bac !== 'nuoc' && bac !== 'nuocSau') {
          g.drawImage(lat(CO.has(bac) ? 'dat' : 'cat'), 0, 0, PX, 9, x, y, PX, 9);
          cham('rgba(30,15,0,0.3)', 0, 0, PX, 9);
          for (let q = 0; q < PX; q += 2) cham('rgba(255,255,255,0.75)', q, 9 + (bam(i * 8 + q, j) < 0.5 ? 1 : 0), 2, 1);
        }
        for (const [di, dj, px, py, w, h] of [[-1, 0, 0, 0, 1, PX], [1, 0, PX - 1, 0, 1, PX], [0, 1, 0, PX - 1, PX, 1]] as const) {
          const o = this.gachO(i + di, j + dj);
          if (o !== 'nuoc' && o !== 'nuocSau') cham('rgba(255,255,255,0.6)', px, py, w, h);
        }
        continue;
      }
      if (CO.has(ten)) {
        // Cỏ cao, hoa, sỏi: rất thưa cho nền thoáng mắt
        const h = bam(i, j, 21);
        const px = 2 + Math.floor(bam(i, j, 22) * 9), py = 4 + Math.floor(bam(i, j, 23) * 8);
        if (ten !== 'tuyet' && h < 0.05) { const la = ten === 'co' ? '#4d8a31' : ten === 'coKho' ? '#8f8036' : '#2f6d24'; cham(la, px, py, 1, 3); cham(la, px + 2, py - 2, 1, 5); cham(la, px + 4, py - 1, 1, 4); cham('rgba(255,255,255,0.18)', px + 2, py - 2, 1, 1); }
        else if (ten !== 'tuyet' && h < 0.065) { const m = ['#f2d13b', '#e8483c', '#f3f1ff', '#c06be0'][Math.floor(bam(i, j, 24) * 4)]!; cham('#3f7a2a', px + 1, py + 1, 1, 3); cham(m, px, py - 1, 3, 1); cham(m, px + 1, py - 2, 1, 3); cham('#fff3a0', px + 1, py - 1, 1, 1); }
        else if (h < 0.075) { cham('#8a8c8f', px, py, 3, 2); cham('#b1b3b6', px, py, 2, 1); }
      } else {
        // Cỏ mọc lấn mép vào đường / cát / ruộng
        for (const [di, dj] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) {
          const o = this.gachO(i + di, j + dj);
          if (!CO.has(o) || ten === 'van' || ten === 'nhua' || ten === 'betong' || ten === 'gachda') continue;
          const nen = lat(o);
          for (let q = 0; q < PX; q += 2) {
            const s = 1 + Math.floor(bam(i * PX + q, j * 4 + di + 2 * dj, 31) * 4);
            const [px, py, w, h] = di < 0 ? [0, q, s, 2] : di > 0 ? [PX - s, q, s, 2] : dj < 0 ? [q, 0, 2, s] : [q, PX - s, 2, s];
            g.drawImage(nen, px, py, w, h, x + px, y + py, w, h);
          }
        }
        if (ten === 'cat' && bam(i, j, 41) < 0.05) { cham('#f6efe0', 5, 6, 3, 2); cham('#d9a58a', 6, 7, 1, 1); }
      }
    }
    // Vạch sơn đường băng
    const sb = KHU[0]!;
    g.fillStyle = '#e8e8e8';
    for (let x = sb.x - 1300; x < sb.x + 1300; x += 240) g.fillRect(x / DV - ci * MANG * PX, (sb.y + 505) / DV - cj * MANG * PX, 32, 4);
    return c;
  }
  private nhoMang(ci: number, cj: number): HTMLCanvasElement | null {
    const khoa = cj * 1000 + ci;
    let c = this.mang.get(khoa) ?? null;
    if (c) { this.mang.delete(khoa); this.mang.set(khoa, c); return c; }
    if (this.conTao <= 0) return null;
    this.conTao--;
    c = this.taoMang(ci, cj);
    this.mang.set(khoa, c);
    if (this.mang.size > MANG_GIU) this.mang.delete(this.mang.keys().next().value!);
    return c;
  }

  /** Ảnh toàn cảnh đảo (3 điểm ảnh mỗi khối): bản đồ nhỏ, và lót nền trong lúc mảng chi tiết chưa dựng xong */
  private layToanCanh(): HTMLCanvasElement {
    if (this.toanCanh) return this.toanCanh;
    const S = 3;
    const c = document.createElement('canvas');
    c.width = c.height = SO_O * S;
    const g = c.getContext('2d')!;
    for (let j = 0; j < SO_O; j++) for (let i = 0; i < SO_O; i++) {
      g.fillStyle = sangMau(MAU_O[this.gachO(i, j)] ?? '#888888', 0.94 + 0.12 * Math.round(bam(i, j, 3) * 4) / 4);
      g.fillRect(i * S, j * S, S, S);
    }
    const f = S / O_ST;
    for (const o of banDoSt().tron) { g.fillStyle = o.loai === 'cay' ? 'rgba(25,80,25,0.75)' : '#77797c'; g.fillRect(o.x * f - 2, o.y * f - 2, 4, 4); }
    for (const n of banDoSt().nha) { g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(n.x * f + 2, n.y * f + 2, n.w * f, n.h * f); g.fillStyle = n.mai; g.fillRect(n.x * f, n.y * f, n.w * f, n.h * f); }
    this.toanCanh = c;
    return c;
  }

  /** Ảnh cả đảo đặt trên bản đồ thế giới (nhìn từ máy bay) và bản đồ nhỏ: gạch khối + cây + nhà, biển quanh bờ mờ dần vào vực. Dựng một lần */
  layDaoTheGioi(): HTMLCanvasElement {
    if (this.daoTheGioi) return this.daoTheGioi;
    const S = 6;
    const c = document.createElement('canvas');
    c.width = c.height = SO_O * S;
    const g = c.getContext('2d')!;
    for (let j = 0; j < SO_O; j++) for (let i = 0; i < SO_O; i++) {
      const x = (i + 0.5) * O_ST, y = (j + 0.5) * O_ST;
      // Biển quanh bờ: 5 bậc mờ dần
      let a = 1;
      if (!trenDaoSt(x, y, -260)) {
        a = 0;
        for (let b = 1; b <= 5; b++) if (trenDaoSt(x, y, -260 - b * 130 + bam(i, j, 51) * 90)) { a = 1 - b / 6; break; }
      }
      if (!a) continue;
      g.globalAlpha = a;
      g.drawImage(lat(this.gachO(i, j), Math.floor(bam(i, j, 9) * 4)), 0, 0, PX, PX, i * S, j * S, S, S);
    }
    g.globalAlpha = 1;
    const f = S / O_ST;
    const o = (mau: string, x: number, y: number, w: number, h: number) => { g.fillStyle = mau; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const bd = banDoSt();
    const vat = [...bd.tron.map((t) => ({ y: t.y, t, n: null })), ...bd.nha.map((n) => ({ y: n.y + n.h, t: null, n }))].sort((a, b) => a.y - b.y);
    for (const v of vat) {
      if (v.n) {
        const x = v.n.x * f, y = v.n.y * f, w = v.n.w * f, h = v.n.h * f;
        o('rgba(8,14,46,0.3)', x + 5, y + 2, w + 3, h);
        o('#8a6a4a', x, y + h - 9, w, 9);
        o(v.n.mai, x - 1, y - 10, w + 2, h + 2);
        o('rgba(255,255,255,0.22)', x - 1, y - 10, w + 2, 3);
        for (let k = 6; k < h; k += 6) o('rgba(0,0,0,0.13)', x - 1, y - 10 + k, w + 2, 2);
      } else {
        const x = v.t.x * f, y = v.t.y * f;
        o('rgba(8,14,46,0.28)', x - 3, y - 2, 13, 6);
        if (v.t.loai === 'cay') { o('#5b3d22', x - 1, y - 4, 3, 6); o('#255f22', x - 7, y - 14, 14, 11); o('#37812f', x - 6, y - 17, 12, 8); o('#4fa040', x - 4, y - 18, 7, 4); }
        else { o('#6f7276', x - 5, y - 7, 11, 9); o('#9a9da1', x - 5, y - 7, 9, 3); }
      }
    }
    this.daoTheGioi = c;
    return c;
  }

  private veNen(ctx: Ctx, t: number): void {
    ctx.fillStyle = '#2b6bae';
    ctx.fillRect(this.vx0, this.vy0, this.vx1 - this.vx0, this.vy1 - this.vy0);
    const M = MANG * O_ST, n = Math.ceil(SO_O / MANG);
    const i0 = Math.max(0, Math.floor(this.vx0 / M)), i1 = Math.min(n - 1, Math.floor(this.vx1 / M));
    const j0 = Math.max(0, Math.floor(this.vy0 / M)), j1 = Math.min(n - 1, Math.floor(this.vy1 / M));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const c = this.nhoMang(i, j);
      if (c) ctx.drawImage(c, i * M, j * M, M + 1.5, M + 1.5);
      else {
        const s = MANG * 3;
        ctx.drawImage(this.layToanCanh(), i * s, j * s, s, s, i * M, j * M, M + 1.5, M + 1.5);
      }
    }
    // Ánh nước lấp lánh (ô vuông nhỏ nhấp nháy, vị trí cố định)
    const O = 300;
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    for (let j = Math.floor(this.vy0 / O); j <= Math.floor(this.vy1 / O); j++) for (let i = Math.floor(this.vx0 / O); i <= Math.floor(this.vx1 / O); i++) {
      const s = Math.sin(t * 1.6 + bam(i, j) * 20);
      if (s < 0.3) continue;
      const x = Math.floor((i + bam(i, j, 1)) * O / DV) * DV, y = Math.floor((j + bam(i, j, 2)) * O / DV) * DV;
      if (trenDaoSt(x, y, -110)) continue;
      ctx.fillRect(x, y, DV * (4 + 6 * s), DV);
      ctx.fillRect(x + DV * 5, y + DV * 3, DV * 5 * s, DV);
    }
  }

  /** Bóng đổ của nhà / cây / vật (nắng từ phía tây: bóng ngả sang đông), vẽ dưới mọi vật */
  private veBong(ctx: Ctx, st: SinhTon): void {
    const bd = banDoSt();
    ctx.fillStyle = 'rgba(8,14,46,0.26)';
    ctx.beginPath();
    const bong = (x: number, y: number, w: number, h: number, z: number) => {
      ctx.moveTo(x, y + h); ctx.lineTo(x + z * 0.7, y + h - z * 0.18); ctx.lineTo(x + w + z * 0.7, y + h - z * 0.18); ctx.lineTo(x + w + z * 0.7, y - z * 0.18); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.closePath();
    };
    for (const n of bd.nha) if (this.trongHop(n.x, n.y, n.w + 200, n.h)) bong(n.x, n.y, n.w, n.h, 190);
    for (const v of bd.vat) if (this.trongHop(v.x, v.y, v.w + 150, v.h)) bong(v.x, v.y, v.w, v.h, v.z);
    for (const o of bd.tron) {
      if (!this.trong(o.x, o.y, 260)) continue;
      if (o.loai === 'cay') { ctx.rect(o.x - 15, o.y - 12, 90, 24); ctx.rect(o.x + 40, o.y - 75, 170, 130); }
      else bong(o.x - o.r, o.y - o.r * 0.55, o.r * 2, o.r * 1.2, o.loai === 'thap' ? 420 : o.r * 0.9);
    }
    for (const c of st.chan) if (this.trong(c.x, c.y, 200)) bong(c.x - c.hw, c.y - c.hh, c.hw * 2, c.hh * 2, 70);
    ctx.fill();
  }

  // ─── Vật, người, đạn (xếp theo y) ───

  private kieuCay(o: TronSt): KieuCay {
    if (!trenDaoSt(o.x, o.y, 620)) return 'dua';
    const v = vungDat(o.x, o.y);
    const h = bam(Math.round(o.x), Math.round(o.y));
    return v === 'tuyet' ? 'thongTuyet' : v === 'rung' ? (h < 0.75 ? 'rung' : 'thong') : v === 'kho' ? (h < 0.6 ? 'bach' : 'soi') : h < 0.6 ? 'soi' : h < 0.85 ? 'bach' : 'thong';
  }

  private veVat(ctx: Ctx, st: SinhTon, toi: Linh, xem: Linh, t: number): void {
    const bd = banDoSt();
    const duoiDat = xem.trang === 'dat' || xem.trang === 'guc';
    const nhaXem = duoiDat ? nhaChua(xem.x, xem.y) : -1;
    const nguoi = st.linh.filter((l) => l.trang !== 'chet' && l.trang !== 'may' && l.trang !== 'du' && !l.xe && this.trong(l.x, l.y, 250));
    const ds = this.ds;
    ds.length = 0;
    bd.nha.forEach((n, i) => {
      const cao = caoNha(n);
      if (!this.trongHop(n.x - 30, n.y - cao - 60, n.w + 60, n.h + cao + 90)) return;
      if (i === nhaXem) {
        ds.push({ y: n.y, k: 'nha', o: n, i, mo: -1 }, { y: n.y + n.h, k: 'tuongNam', o: n, i });
        return;
      }
      // Có người đứng khuất ngay sau nhà (dải phía bắc bị mái che) mà người xem cũng ở phía bắc thì nhà mờ đi
      const khuat = duoiDat && xem.y < n.y + 40 && nguoi.some((l) => l.x > n.x - 40 && l.x < n.x + n.w + 40 && l.y <= n.y + 10 && l.y > n.y - cao - 20);
      ds.push({ y: n.y + n.h, k: 'nha', o: n, i, mo: khuat ? 0.45 : 1 });
    });
    bd.tron.forEach((o, i) => {
      if (!this.trong(o.x, o.y - 100, 330)) return;
      ds.push(o.loai === 'cay' ? { y: o.y + 10, k: 'cay', o, i } : { y: o.y + o.r * 0.5, k: o.loai, o });
    });
    for (const o of bd.bui) if (this.trong(o.x, o.y, 150)) ds.push({ y: o.y + o.r * 0.55, k: 'bui', o });
    for (const o of bd.vat) if (this.trongHop(o.x - 30, o.y - o.z - 90, o.w + 60, o.h + o.z + 100)) ds.push({ y: o.y + o.h, k: 'vat', o });
    for (const o of st.chan) if (this.trong(o.x, o.y, 250)) ds.push({ y: o.y + o.hh, k: 'chan', o });
    for (const o of st.do) if (this.trong(o.x, o.y, 90)) ds.push({ y: o.y, k: 'do', o });
    for (const o of st.xe) if (this.trong(o.x, o.y, 200)) ds.push({ y: o.y + 40, k: 'xe', o });
    for (const o of st.xac) if (this.trong(o.x, o.y, 200)) ds.push({ y: o.y, k: 'xac', o });
    for (const o of nguoi) ds.push({ y: o.y, k: 'nguoi', o });
    ds.sort((a, b) => a.y - b.y);
    // Khói đỏ đánh dấu chỗ hòm tiếp tế sắp rơi
    for (const h of st.thinh) if (!h.mo && this.trong(h.x, h.y, 400)) this.khoi(ctx, h.x, h.y, t, '#ff4b3b', 9, 330);
    for (const v of ds) {
      switch (v.k) {
        case 'nha':
          ctx.globalAlpha = Math.max(0, v.mo) || 1;
          dan(ctx, v.mo < 0 ? anhTrongNha(v.o, v.i, 0) : anhNha(v.o, v.i), v.o.x, v.o.y);
          break;
        case 'tuongNam': dan(ctx, anhTrongNha(v.o, v.i, 1), v.o.x, v.o.y); break;
        case 'cay': {
          // Có người (mình, hoặc người khác ở gần) đứng khuất sau tán cây thì cây mờ đi
          const che = duoiDat && nguoi.some((l) => Math.abs(l.x - v.o.x) < 135 && l.y < v.o.y + 12 && l.y > v.o.y - 250 && (l === xem || hyp(l.x - xem.x, l.y - xem.y) < 1100));
          ctx.globalAlpha = che ? 0.42 : 1;
          dan(ctx, anhCay(this.kieuCay(v.o), v.i % 6), v.o.x, v.o.y);
          break;
        }
        case 'da': dan(ctx, anhDa(v.o.r, vungDat(v.o.x, v.o.y) === 'tuyet'), v.o.x, v.o.y); break;
        case 'thap':
          dan(ctx, anhThap(), v.o.x, v.o.y);
          ctx.save();
          ctx.translate(v.o.x, v.o.y - 127 * DV);
          veChao(ctx, t * 0.9);
          ctx.restore();
          break;
        case 'bui': {
          const la = vungDat(v.o.x, v.o.y);
          ctx.globalAlpha = duoiDat && hyp(xem.x - v.o.x, xem.y - v.o.y) < v.o.r + 25 ? 0.5 : 1;
          dan(ctx, anhBui(v.o.r, la === 'tuyet' ? 'laThong' : la === 'kho' ? 'laSang' : la === 'rung' ? 'laRung' : 'la'), v.o.x, v.o.y);
          break;
        }
        case 'vat': dan(ctx, anhVat(v.o), v.o.x, v.o.y); break;
        case 'chan': this.veChan(ctx, v.o, t); break;
        case 'do': this.veDo(ctx, v.o, t); break;
        case 'xe': this.veXeNguoi(ctx, st, v.o, t); break;
        case 'xac': {
          ctx.save();
          ctx.translate(v.o.x, v.o.y);
          ctx.globalAlpha = Math.min(1, (XAC_T - v.o.t) * 1.6);
          veNguoi(ctx, this.tenDa(v.o), this.dang({ goc: v.o.huong, nga: Math.min(1, v.o.t * 3.5) * 1.5, nhay: v.o.t < 0.1 }));
          ctx.restore();
          break;
        }
        case 'nguoi': this.veLinh(ctx, st, v.o, toi, t); break;
      }
      ctx.globalAlpha = 1;
    }
    // Lựu đạn đang bay
    for (const q of st.luu) {
      const v = st.viTriLuu(q);
      if (!this.trong(v.x, v.y, 300)) continue;
      ctx.fillStyle = 'rgba(8,14,46,0.3)';
      ctx.fillRect(v.x - 12, v.y - 6, 24, 12);
      ctx.save();
      ctx.translate(v.x, v.y - v.z - 12);
      veLuuDan(ctx, q.t * 9);
      if (q.t > 0.7 && Math.floor(q.t * 14) % 2) { ctx.fillStyle = '#ff3b2b'; ctx.fillRect(-7, -30, 14, 14); }
      ctx.restore();
    }
    // Đạn: vệt sáng
    for (const d of st.dan) {
      if (!this.trong(d.x, d.y, 300)) continue;
      const v = hyp(d.vx, d.vy) || 1, ux = d.vx / v, uy = d.vy / v;
      ctx.strokeStyle = 'rgba(255,170,60,0.45)';
      ctx.lineWidth = 13;
      ctx.beginPath(); ctx.moveTo(d.x - ux * d.dai * 4, d.y - NGUC - uy * d.dai * 4); ctx.lineTo(d.x, d.y - NGUC); ctx.stroke();
      ctx.strokeStyle = d.mau;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(d.x - ux * d.dai * 2, d.y - NGUC - uy * d.dai * 2); ctx.lineTo(d.x, d.y - NGUC); ctx.stroke();
    }
    for (const h of st.hu) if (this.trong(h.x, h.y, 400)) this.veHieuUng(ctx, h);
  }

  private tenDa(l: { loai: string; ki: number }): string {
    return l.loai === 'nv' ? TEN_DA[l.ki] ?? 'mabu' : l.loai;
  }
  private dang(d: Partial<DangNguoi>): DangNguoi {
    return { goc: 0, t: 0, chay: false, nhay: false, tu: 'dung', nga: 0, sung: null, dam: 0, nem: false, ...d };
  }

  private veChan(ctx: Ctx, c: ChanSt, t: number): void {
    if (c.loai === 'phuy') {
      dan(ctx, anhPhuy(), c.x, c.y);
      if (c.nhay > 0) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(c.x - 26, c.y - 100, 52, 126); }
      return;
    }
    // Tường gỗ (búa): mọc lên từ mặt đất, sắp tan thì nhấp nháy, càng ít máu càng trong
    const a = anhTuongBua(c.hw * 2, c.hh * 2), moc = Math.min(1, c.t / 0.16);
    const con = TUONG_BUA_T - c.t;
    ctx.globalAlpha = (0.55 + 0.45 * Math.max(0, c.hp / 320)) * (con < 3 && Math.floor(t * 8) % 2 ? 0.55 : 1);
    const h = a.c.height * DV, day = c.y + c.hh;
    ctx.drawImage(a.c, c.x - c.hw - a.nx * DV, day - (h - 2 * DV) * moc, a.c.width * DV, h * moc);
    if (c.nhay > 0) { ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.fillRect(c.x - c.hw, day - 34 * DV, c.hw * 2, 34 * DV); }
    ctx.globalAlpha = 1;
  }

  private veDo(ctx: Ctx, d: DoSt, t: number): void {
    const nho = Math.sin(t * 2.6 + d.id) * 7;
    const mau = d.loai === 'sung' ? MAU_HIEM[SUNG[d.sung!].hiem]! : d.loai === 'yte' ? '#7dffa0' : d.loai === 'bua' ? '#e0b070' : '#ff8a5a';
    // Ô vuông phát sáng + cột sáng nhạt theo độ hiếm
    const r = 40 + Math.sin(t * 4 + d.id) * 3;
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = mau;
    ctx.fillRect(d.x - r, d.y - r * 0.6, r * 2, r * 1.2);
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = mau;
    ctx.lineWidth = 4;
    ctx.strokeRect(d.x - r, d.y - r * 0.6, r * 2, r * 1.2);
    if (d.sung && SUNG[d.sung].hiem >= 3) {
      ctx.globalAlpha = 0.16;
      ctx.fillRect(d.x - 26, d.y - 420, 52, 420);
      ctx.globalAlpha = 0.22;
      ctx.fillRect(d.x - 12, d.y - 420, 24, 420);
    }
    ctx.globalAlpha = 1;
    veDo3(ctx, this.hinhDo(d), d.x, d.y - 34 + nho, t * 1.3 + d.id);
  }
  private hinhDo(d: DoSt): HinhDo {
    return d.loai === 'sung' ? d.sung! : d.loai;
  }

  private veXeNguoi(ctx: Ctx, st: SinhTon, x: XeSt, t: number): void {
    ctx.save();
    ctx.translate(x.x, x.y);
    ctx.fillStyle = 'rgba(8,14,46,0.28)';
    ctx.save();
    ctx.rotate(x.huong);
    ctx.fillRect(-100, -54, 212, 116);
    ctx.restore();
    veXe(ctx, x.huong, x.mau, t, x.nhay > 0, x.v > 30);
    // Người ngồi trên xe (xa vẽ trước)
    const cho = x.nguoi.map((id, i) => ({ l: st.linh.find((o) => o.id === id), a: i === 0 ? 2 : -58 })).filter((o) => o.l);
    cho.sort((a, b) => Math.sin(x.huong) * (a.a - b.a));
    for (const { l, a } of cho) {
      ctx.save();
      ctx.translate(Math.cos(x.huong) * a, Math.sin(x.huong) * a - 44);
      const sc = l!.sung[l!.cam] ?? l!.sung[1 - l!.cam];
      const lai = x.nguoi[0] === l!.id;
      veNguoi(ctx, this.tenDa(l!), this.dang({ goc: lai ? x.huong : l!.huong, t: l!.ph, tu: 'ngoi', nhay: l!.nhay > 0, sung: lai ? null : sc?.loai ?? null }));
      ctx.restore();
    }
    ctx.restore();
    // Khói bụi sau xe, bốc cháy khi sắp nổ
    if (x.v > 250) this.khoi(ctx, x.x - Math.cos(x.huong) * 110, x.y - Math.sin(x.huong) * 110, t * 2, '#cbb48a', 4, 60);
    if (x.hp < XE_HP * 0.35) this.khoi(ctx, x.x + Math.cos(x.huong) * 60, x.y + Math.sin(x.huong) * 60 - 50, t * 1.5, x.hp < XE_HP * 0.18 ? '#ff7a2b' : '#4a4a4a', 6, 150);
    if (x.nguoi.length || x.hp < XE_HP) this.thanh(ctx, x.x, x.y - 175, 130, 12, x.hp / XE_HP, cho.some((o) => o.l!.p < 0) ? '#ff3b3b' : '#ffb02e');
  }

  /** Cụm khói ô vuông bay lên từ (x, y) */
  private khoi(ctx: Ctx, x: number, y: number, t: number, mau: string, so: number, cao: number): void {
    ctx.fillStyle = mau;
    for (let i = 0; i < so; i++) {
      const k = (t * 0.55 + i / so) % 1;
      const s = 16 + k * 40;
      ctx.globalAlpha = 0.6 * (1 - k);
      ctx.fillRect(x + (bam(i, 3) - 0.5) * 60 * (0.4 + k) - s / 2, y - k * cao - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
  }
  private thanh(ctx: Ctx, x: number, y: number, w: number, h: number, k: number, mau: string): void {
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(x - w / 2 - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = mau;
    ctx.fillRect(x - w / 2, y, w * Math.max(0, Math.min(1, k)), h);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(x - w / 2, y, w * Math.max(0, Math.min(1, k)), h * 0.35);
  }

  private veLinh(ctx: Ctx, st: SinhTon, l: Linh, toi: Linh, t: number): void {
    const khuat = l.p < 0 && hyp(l.x - toi.x, l.y - toi.y) > 380 && trongBui(l.x, l.y);
    const mo = khuat ? 0.25 : 1;
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.globalAlpha = mo;
    const da = this.tenDa(l);
    if (l.trang === 'guc') {
      // Gục: nằm, vòng đỡ dậy
      ctx.fillStyle = 'rgba(200,20,20,0.35)';
      ctx.fillRect(-60, -30, 120, 60);
      veNguoi(ctx, da, this.dang({ goc: l.huong, t: l.ph, nga: 1.45, chay: l.di, nhay: l.nhay > 0 }));
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(0, -40, 100, 0, TAU); ctx.stroke();
      ctx.strokeStyle = l.cuu > 0 ? '#5be36b' : '#ff4d4d';
      ctx.beginPath(); ctx.arc(0, -40, 100, -Math.PI / 2, -Math.PI / 2 + TAU * (l.cuu > 0 ? l.cuu : l.gucHp / 100)); ctx.stroke();
      this.chu(ctx, '🆘', 0, -165 + Math.sin(t * 6) * 8, 56, '#fff');
      ctx.restore();
      return;
    }
    // Bóng ô vuông dưới chân, vòng màu người chơi
    ctx.fillStyle = 'rgba(8,14,46,0.3)';
    ctx.fillRect(-30, -16, 78, 32);
    if (l.p >= 0) {
      // Viền tối lót dưới cho rõ trên nền cát / đồng khô
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 12;
      ctx.strokeRect(-44, -27, 88, 54);
      ctx.strokeStyle = MAU_NGUOI[l.p]!;
      ctx.lineWidth = 6;
      ctx.strokeRect(-44, -27, 88, 54);
      // Mũi tên chỉ hướng ngắm
      ctx.save();
      ctx.scale(1, 0.72);
      ctx.rotate(l.huong);
      ctx.fillStyle = MAU_NGUOI[l.p]!;
      ctx.beginPath(); ctx.moveTo(88, 0); ctx.lineTo(64, -14); ctx.lineTo(64, 14); ctx.fill();
      ctx.restore();
    } else {
      // Kẻ địch: viền đỏ dưới chân cho dễ thấy
      ctx.strokeStyle = 'rgba(255,60,50,0.75)';
      ctx.lineWidth = 5;
      ctx.strokeRect(-40, -24, 80, 48);
    }
    // Vừa nhảy dù xuống lại: khung sáng nhấp nháy = đang bất tử
    if (l.batTu > 0) {
      ctx.fillStyle = `rgba(120,220,255,${0.22 + 0.14 * Math.sin(t * 12)})`;
      ctx.fillRect(-58, -150, 116, 170);
      ctx.strokeStyle = '#9fe8ff';
      ctx.lineWidth = 6;
      ctx.strokeRect(-58, -150, 116, 170);
    }
    const sc = l.sung[l.cam] ?? l.sung[1 - l.cam];
    const nem = st.mucNem(l) > 0;
    veNguoi(ctx, da, this.dang({ goc: l.huong, t: l.ph, chay: l.di, nhay: l.nhay > 0, sung: nem ? null : sc?.loai ?? null, dam: sc ? 0 : l.chop, nem }));
    // Chớp lửa đầu nòng: ô vuông vàng trắng
    if (l.chop > 0 && sc && !nem) {
      const xa = SUNG[sc.loai].dai * 0.72 + 42;
      const x = Math.cos(l.huong) * xa - Math.sin(l.huong) * 8, y = Math.sin(l.huong) * xa * 0.72 - 84;
      ctx.fillStyle = '#ff9a2b'; ctx.fillRect(x - 20, y - 20, 40, 40);
      ctx.fillStyle = '#ffe27a'; ctx.fillRect(x - 13, y - 13, 26, 26);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 6, y - 6, 12, 12);
    }
    // Hồi máu: dấu cộng xanh bay lên
    if (l.dungYte > 0) {
      ctx.fillStyle = '#5be36b';
      for (let i = 0; i < 4; i++) {
        const k = (t * 0.9 + i / 4) % 1, x = (bam(i, 7) - 0.5) * 90, y = -20 - k * 130;
        ctx.globalAlpha = 1 - k;
        ctx.fillRect(x - 4, y - 12, 8, 24); ctx.fillRect(x - 12, y - 4, 24, 8);
      }
      ctx.globalAlpha = mo;
      this.thanh(ctx, 0, -196, 110, 10, 1 - l.dungYte / YTE_T, '#5be36b');
    }
    // Thanh máu + tên: người chơi luôn hiện, bot chỉ khi vừa bị bắn
    if (l.p >= 0 || l.biBanT < 3) {
      this.thanh(ctx, 0, -168, 116, 14, l.hp / ST_HP, l.p >= 0 ? '#5be36b' : '#ff5a5a');
      this.chu(ctx, l.ten, 0, -190 - (l.dungYte > 0 ? 24 : 0), 28, l.p >= 0 ? MAU_NGUOI[l.p]! : '#ffd0d0');
    }
    ctx.restore();
  }

  private veHieuUng(ctx: Ctx, h: HieuUng): void {
    const k = h.t / HU_T[h.loai];
    const o = (x: number, y: number, s: number, mau: string) => { ctx.fillStyle = mau; ctx.fillRect(x - s / 2, y - s / 2, s, s); };
    const y0 = h.y - NGUC;
    if (h.loai === 'toe' || h.loai === 'mau') {
      ctx.globalAlpha = 1 - k;
      const mau = h.loai === 'toe' ? ['#fff3c0', '#c9b48a', '#8a8078'] : ['#ff5a4a', '#d8281e', '#9c1610'];
      if (h.loai === 'toe' && k < 0.3) o(h.x, y0, 26, '#fff6c8');
      for (let i = 0; i < 6; i++) { const g = i * 1.05 + h.x, d = 12 + k * 72; o(h.x + Math.cos(g) * d, y0 + Math.sin(g) * d * 0.7 + k * k * 46, 11 * (1 - k * 0.5), mau[i % 3]!); }
    } else if (h.loai === 'bua') {
      ctx.globalAlpha = 1 - k;
      for (let i = 0; i < 16; i++) { const g = i * 0.4 * TAU, d = 30 + k * 170 * (0.5 + bam(i, 2)); o(h.x + Math.cos(g) * d, h.y - 40 + Math.sin(g) * d * 0.6 - Math.sin(k * 3) * 50, 18 * (1 - k * 0.6), i % 2 ? '#c99a5b' : '#8a5a2c'); }
    } else if (h.loai === 'no') {
      // Nổ khối: chớp trắng → cầu lửa ô vuông → khói xám, mảnh đất văng
      if (k < 0.16) { ctx.globalAlpha = 0.9; o(h.x, y0 + 20, 300, '#fff7d6'); }
      for (let i = 0; i < 26; i++) {
        const g = i * 2.4, xa = Math.sqrt(k) * (60 + bam(i, 11) * 210), s = (70 + bam(i, 12) * 60) * (k < 0.4 ? 0.6 + k : 1.25 - k * 0.9);
        const tuoi = k + bam(i, 13) * 0.25;
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, k - 0.45) * 1.8);
        o(h.x + Math.cos(g) * xa, y0 + 20 + Math.sin(g) * xa * 0.7 - k * 110 * bam(i, 14), s, tuoi < 0.22 ? '#fff0a0' : tuoi < 0.38 ? '#ffb02e' : tuoi < 0.55 ? '#f0641e' : tuoi < 0.75 ? '#6b625c' : '#4a4643');
      }
      ctx.globalAlpha = Math.max(0, 1 - k * 1.1);
      for (let i = 0; i < 14; i++) { const g = i * 1.7, xa = k * (180 + bam(i, 15) * 260); o(h.x + Math.cos(g) * xa, h.y + Math.sin(g) * xa * 0.7 - Math.sin(k * Math.PI) * (120 + bam(i, 16) * 130), 18, i % 2 ? '#7f593b' : '#565656'); }
    } else {
      ctx.globalAlpha = 1 - k;
      for (let i = 0; i < 12; i++) { const g = (i / 12) * TAU, d = 40 + k * 150; o(h.x + Math.cos(g) * d, h.y + Math.sin(g) * d * 0.5 - k * 20, 26 * (1 - k * 0.6), i % 2 ? '#d9c596' : '#c0ab7c'); }
    }
    ctx.globalAlpha = 1;
  }

  /** Những thứ ở trên cao, vẽ đè lên cảnh: người nhảy dù, hòm tiếp tế, máy bay, mây khối */
  private veTrenCao(ctx: Ctx, st: SinhTon, xem: Linh, t: number, k: number): void {
    const cao = st.linh.filter((l) => l.trang === 'du' && this.trong(l.x, l.y - 500, 900)).sort((a, b) => a.y - b.y);
    for (const l of cao) {
      const z = (l.duT / DU_T) * 900;
      ctx.fillStyle = 'rgba(8,14,46,0.3)';
      ctx.fillRect(l.x - 45, l.y - 20, 90, 40);
      ctx.save();
      ctx.translate(l.x, l.y - z);
      ctx.scale(1.4, 1.4);
      veDu(ctx, l.p >= 0 ? MAU_NGUOI[l.p]! : ['#f0a22e', '#6fc23f', '#8a4fb0', '#e8e8e8'][l.id % 4]!, t + l.id);
      veNguoi(ctx, this.tenDa(l), this.dang({ goc: l.huong, t: l.ph, tu: 'du', chay: false }));
      if (l.p >= 0) this.chu(ctx, l.ten, 0, -285, 34, MAU_NGUOI[l.p]!);
      ctx.restore();
    }
    for (const h of st.thinh) {
      if (h.mo || !this.trong(h.x, h.y, 1300)) continue;
      ctx.fillStyle = 'rgba(8,14,46,0.35)';
      ctx.fillRect(h.x - 50, h.y - 28, 100, 56);
      ctx.save();
      ctx.translate(h.x, h.y - (h.t / THINH_T) * 1100);
      veHom(ctx, t);
      ctx.translate(0, 10);
      ctx.scale(1.25, 1.25);
      veDu(ctx, '#e0392e', t);
      ctx.restore();
    }
    if (!st.mb.xong) {
      const mx = st.mb.x1 + (st.mb.x2 - st.mb.x1) * st.mb.k, my = st.mb.y1 + (st.mb.y2 - st.mb.y1) * st.mb.k;
      if (this.trong(mx, my, 1400)) {
        const goc = Math.atan2(st.mb.y2 - st.mb.y1, st.mb.x2 - st.mb.x1);
        ctx.save();
        ctx.translate(mx + 260, my + 160);
        ctx.rotate(goc);
        ctx.fillStyle = 'rgba(8,14,46,0.25)';
        ctx.fillRect(-300, -50, 600, 100); ctx.fillRect(-30, -430, 120, 860); ctx.fillRect(-290, -160, 80, 320);
        ctx.restore();
        ctx.save();
        ctx.translate(mx, my - 300);
        ctx.scale(1.5, 1.5);
        veMayBay(ctx, goc, t);
        ctx.restore();
      }
    }
    // Mây khối trôi khi nhìn từ trên cao
    if (xem.trang === 'may' || xem.trang === 'du') {
      const G = 2400, troi = t * 60;
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.62 * (xem.trang === 'du' ? Math.min(1, xem.duT / 3) : 1);
      for (let j = Math.floor(this.vy0 / G) - 1; j <= Math.floor(this.vy1 / G); j++) for (let i = Math.floor((this.vx0 - troi) / G) - 1; i <= Math.floor((this.vx1 - troi) / G); i++) {
        if (bam(i, j, 51) < 0.35) continue;
        const x = (i + bam(i, j, 52)) * G + troi, y = (j + bam(i, j, 53)) * G, w = 420 + bam(i, j, 54) * 500;
        ctx.fillRect(x, y, w, 160); ctx.fillRect(x + w * 0.2, y - 120, w * 0.55, 120); ctx.fillRect(x - 120, y + 60, 120, 100);
      }
      ctx.globalAlpha = 1;
      for (const q of KHU) if (this.trong(q.x, q.y, 1000)) this.chu(ctx, q.ten, q.x, q.y - 250, 21 / k, '#ffffff');
    }
  }

  /** Đang giữ Y: đường ném lựu đạn (chuỗi ô vuông) và vòng nổ */
  private veNgamNem(ctx: Ctx, st: SinhTon, l: Linh, t: number): void {
    if (l.trang !== 'dat' || st.mucNem(l) <= 0) return;
    const d = st.tamNem(l);
    ctx.fillStyle = '#ffe27a';
    for (let i = 1; i < 12; i++) {
      const k = (i + (t * 3) % 1) / 12;
      ctx.fillRect(l.x + (d.x - l.x) * k - 6, l.y + (d.y - l.y) * k - 60 * (1 - k) - Math.sin(k * Math.PI) * 220 - 6, 12, 12);
    }
    ctx.fillStyle = 'rgba(255,90,40,0.2)';
    ctx.strokeStyle = '#ff6a3b';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(d.x, d.y, 270, 0, TAU); ctx.fill(); ctx.stroke();
  }

  // ─── Vòng bo ───

  private veBo(ctx: Ctx, st: SinhTon, t: number): void {
    const b = st.bo;
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.vx0 - 10, this.vy0 - 10, this.vx1 - this.vx0 + 20, this.vy1 - this.vy0 + 20);
    ctx.arc(b.x, b.y, Math.max(1, b.r), 0, TAU, true);
    ctx.fillStyle = 'rgba(110,40,220,0.3)';
    ctx.fill('evenodd');
    // Tường năng lượng: các vòng chồng cao dần, mờ dần
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(200,120,255,${0.6 - i * 0.11})`;
      ctx.lineWidth = i ? 30 : 16;
      ctx.beginPath(); ctx.arc(b.x, b.y - i * 32, Math.max(1, b.r), 0, TAU); ctx.stroke();
    }
    if (!b.xong && b.r1 > 0) {
      ctx.setLineDash([60, 45]);
      ctx.lineDashOffset = -t * 60;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(b.x1, b.y1, Math.max(1, b.r1), 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  // ─── HUD mỗi nửa (toạ độ màn hình của nửa đó) ───

  private chu(ctx: Ctx, text: string, x: number, y: number, co: number, mau: string, canh: CanvasTextAlign = 'center'): void {
    ctx.font = `800 ${co}px ${FONT}`;
    ctx.textAlign = canh;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(3, co / 5);
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = mau;
    ctx.fillText(text, x, y);
  }
  /** Khung HUD kiểu ô đồ Minecraft: nền tối, viền sáng / tối hai bên */
  private khung(ctx: Ctx, x: number, y: number, w: number, h: number, vien = '#8b8f98'): void {
    ctx.fillStyle = 'rgba(16,18,28,0.72)';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = vien;
    ctx.fillRect(x, y, w, 3); ctx.fillRect(x, y, 3, h);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x, y + h - 3, w, 3); ctx.fillRect(x + w - 3, y, 3, h);
  }

  private veHudNua(ctx: Ctx, st: SinhTon, p: number, toi: Linh, xem: Linh, w: number, H: number, t: number, ben: number): void {
    const yChu = ben < 0 ? this.coBanDo(st) + 40 : 196;
    // Ngoài bo: phủ tím nhấp nháy
    if ((toi.trang === 'dat' || toi.trang === 'guc') && st.ngoaiBo(toi.x, toi.y)) {
      ctx.fillStyle = `rgba(150,40,220,${0.18 + 0.1 * Math.sin(t * 6)})`;
      ctx.fillRect(0, 0, w, H);
      this.chu(ctx, '⚠ NGOÀI BO! CHẠY VÀO VÒNG TRẮNG', w / 2, yChu, 28, '#ff9de2');
    }
    // Tin hạ gục (chung cả đội: chỉ hiện một lần, góc trên trái)
    if (ben < 1) st.tin.forEach((x, i) => {
      ctx.globalAlpha = Math.min(1, 6 - x.t);
      this.chu(ctx, x.text, 16, 24 + i * 23, 15, x.ta ? '#ffe27a' : '#e8e8e8', 'left');
    });
    ctx.globalAlpha = 1;
    // Bị bắn: viền đỏ + vạch chỉ hướng kẻ bắn
    if (toi.biBanT < 1 && toi.trang !== 'chet') {
      const a = toi.biBanTu;
      ctx.strokeStyle = `rgba(255,40,40,${0.8 * (1 - toi.biBanT)})`;
      ctx.lineWidth = 16;
      ctx.beginPath(); ctx.arc(w / 2, H / 2, Math.min(w, H) * 0.3, a - 0.3, a + 0.3); ctx.stroke();
    }
    const nguyHiem = toi.trang === 'dat' && toi.hp < 50;
    if (toi.trang !== 'chet' && (toi.biBanT < 0.25 || nguyHiem)) {
      ctx.strokeStyle = `rgba(255,0,0,${toi.biBanT < 0.25 ? 0.5 * (1 - toi.biBanT / 0.25) + 0.1 : 0.22 + 0.14 * Math.sin(t * 6)})`;
      ctx.lineWidth = 30;
      ctx.strokeRect(0, 0, w, H);
    }
    if (toi.trang === 'dat') this.veOSung(ctx, st, toi, w, H);
    // Trạng thái lớn giữa màn hình
    if (toi.trang === 'may') this.veHuongDan(ctx, st, w, H, t);
    else if (toi.trang === 'guc') this.chu(ctx, `🆘 BẠN BỊ GỤC: ĐỢI ĐỒNG ĐỘI ĐỠ DẬY (${Math.ceil(toi.gucHp)})`, w / 2, H / 2 + 150, Math.min(26, w / 28), '#ff6b6b');
    else if (toi.trang === 'chet' && st.ketQua === 'chua') {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, H - 130, w, 90);
      this.chu(ctx, `☠ BẠN ĐÃ BỊ HẠ · HẠNG #${toi.hang}`, w / 2, H - 100, 30, '#ff6b6b');
      if (xem !== toi) this.chu(ctx, `Đang xem ${xem.ten} chiến đấu`, w / 2, H - 64, 19, '#fff');
    }
    const bao = st.bao[p];
    if (bao && bao.t > 0 && st.ketQua === 'chua') {
      ctx.globalAlpha = Math.min(1, bao.t);
      this.chu(ctx, bao.text, w / 2, yChu + 40, Math.min(28, w / 28), '#ffe27a');
      ctx.globalAlpha = 1;
    }
    if (st.ketQua !== 'chua') this.veKetQua(ctx, st, toi, w, H);
  }

  /** Giữa dưới: 2 ô súng (ô đang cầm to, viền theo độ hiếm), đạn, thanh nạp; gợi ý lên xe, đỡ đồng đội */
  private veOSung(ctx: Ctx, st: SinhTon, l: Linh, w: number, H: number): void {
    const y = H - 86, W1 = 214, W2 = 116;
    const x0 = w / 2 - (W1 + W2 + 8) / 2;
    const cam = l.sung[l.cam] ? l.cam : 1 - l.cam;
    [cam, 1 - cam].forEach((i, k) => {
      const sc = l.sung[i], x = k ? x0 + W1 + 8 : x0, cw = k ? W2 : W1;
      this.khung(ctx, x, y, cw, 72, sc ? MAU_HIEM[SUNG[sc.loai].hiem] : '#5b5f68');
      if (!sc) { this.chu(ctx, k ? 'trống' : '👊 Đi qua súng để nhặt', x + cw / 2, y + 36, k ? 15 : 16, '#b8bcc6'); return; }
      const dl = SUNG[sc.loai];
      veDo3(ctx, sc.loai, x + (k ? 58 : 62), y + (k ? 32 : 36), 0, k ? 0.62 : 0.78);
      if (k) { this.chu(ctx, `${sc.dan}`, x + cw / 2, y + 58, 15, '#dfe3ea'); return; }
      this.chu(ctx, dl.ten, x + W1 - 10, y + 18, 15, MAU_HIEM[dl.hiem]!, 'right');
      this.chu(ctx, `${sc.dan}`, x + W1 - 48, y + 47, 30, sc.dan < dl.bang * 0.25 ? '#ff6b6b' : '#fff', 'right');
      this.chu(ctx, `/ ${dl.bang}`, x + W1 - 44, y + 51, 15, '#b8bcc6', 'left');
      if (l.nap > 0) { ctx.fillStyle = '#ffe27a'; ctx.fillRect(x + 3, y + 64, (W1 - 6) * (1 - l.nap / dl.nap), 5); }
    });
    if (l.nap > 0) this.chu(ctx, 'ĐANG NẠP ĐẠN…', w / 2, y - 18, 17, '#ffe27a');
    if (l.dungYte > 0) this.chu(ctx, `➕ Đang hồi máu ${l.dungYte.toFixed(1)}s`, w / 2, y - 44, 20, '#5be36b');
    if (l.xe) this.chu(ctx, l.xe.nguoi[0] === l.id ? '🚙 Đẩy cần để lái · B xuống xe' : '🚙 Giữ A để bắn · B xuống xe', w / 2, l.nap > 0 ? y - 44 : y - 18, 19, '#ffe27a');
    else if (st.xeGan(l)) this.chu(ctx, '🚙 B: LÊN XE', w / 2, H / 2 + 110, 26, '#ffe27a');
    const g = st.linh.find((o) => o.p >= 0 && o.trang === 'guc' && o.cuu > 0 && hyp(o.x - l.x, o.y - l.y) < 200);
    if (g) this.chu(ctx, `🤝 Đang đỡ ${g.ten} dậy ${Math.round(g.cuu * 100)}%  (${Math.ceil((1 - g.cuu) * CUU_T)}s)`, w / 2, H / 2 + 150, 24, '#5be36b');
  }

  /** Bảng nút bấm lúc còn trên máy bay */
  private veHuongDan(ctx: Ctx, st: SinhTon, w: number, H: number, t: number): void {
    const cw = Math.min(560, w - 60), x = (w - cw) / 2, y = H - 318;
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 5);
    this.chu(ctx, '✈ BẤM A ĐỂ NHẢY DÙ', w / 2, y - 34, 38, '#ffe27a');
    ctx.globalAlpha = 1;
    this.khung(ctx, x, y, cw, 270, '#ffd23f');
    const NUT: [string, string, string][] = [
      ['A', '#5be36b', 'Giữ để bắn (tự ngắm kẻ địch gần nhất, tự nạp đạn)'], ['X', '#4da3ff', 'Dùng búa dựng tường gỗ chắn đạn trước mặt'],
      ['Y', '#ffd23f', 'Bấm: đổi súng · Giữ rồi thả: ném lựu đạn'], ['B', '#ff5a5a', 'Lên / xuống xe · Dùng hộp y tế hồi máu'],
    ];
    NUT.forEach(([n, m, s], i) => {
      const yy = y + 34 + i * 42;
      ctx.fillStyle = m; ctx.fillRect(x + 18, yy - 15, 30, 30);
      this.chu(ctx, n, x + 33, yy, 18, '#fff');
      this.chu(ctx, s, x + 62, yy, Math.min(17, cw / 32), '#fff', 'left');
    });
    this.chu(ctx, `❤ Mỗi người ${ST_MANG} mạng · Cả đội hết mạng là THUA CẢ GAME`, w / 2, y - 76, Math.min(22, w / 28), '#ff8a65');
    this.chu(ctx, 'Đi qua đồ là tự nhặt · Núp bụi khó bị thấy · Bắn thùng phuy đỏ là nổ', w / 2, y + 206, Math.min(16, cw / 34), '#cfe8ff');
    this.thanh(ctx, w / 2, y + 236, cw - 60, 12, st.mb.k, '#ffd23f');
  }

  private veKetQua(ctx: Ctx, st: SinhTon, toi: Linh, w: number, H: number): void {
    const thang = st.ketQua === 'thang';
    const ng = st.linh.filter((l) => l.p >= 0);
    const cw = Math.min(620, w - 40), h = 190 + ng.length * 40, x = (w - cw) / 2, y = H / 2 - h / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(0, 0, w, H);
    this.khung(ctx, x, y, cw, h, thang ? '#ffd23f' : '#ff8a65');
    this.chu(ctx, thang ? '🏆 SỐNG SÓT CUỐI CÙNG!' : `HẠNG #${st.hangDoi}`, w / 2, y + 48, Math.min(48, cw / 16), thang ? '#ffd23f' : '#ff8a65');
    this.chu(ctx, thang ? `Nhận ngọc rồng 7 sao!${ng.some((l) => l.trang === 'chet' || l.trang === 'guc') ? ' Đồng đội sống lại!' : ''}` : 'Cả đội bị loại: THUA CẢ GAME!', w / 2, y + 92, 22, '#fff');
    const cot = [0.06, 0.42, 0.62, 0.84];
    ['Người chơi', 'Hạ', 'Sát thương', 'Sống'].forEach((s, i) => this.chu(ctx, s, x + cw * cot[i]!, y + 130, 15, '#b8bcc6', i ? 'center' : 'left'));
    ng.forEach((l, i) => {
      const yy = y + 162 + i * 40;
      if (l === toi) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x + 10, yy - 18, cw - 20, 36); }
      const s = Math.floor(l.songT);
      [l.ten, `${l.ha}`, `${Math.round(l.satGay)}`, `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`].forEach((v, c) => this.chu(ctx, v, x + cw * cot[c]!, yy, 22, c ? '#fff' : MAU_NGUOI[l.p]!, c ? 'center' : 'left'));
    });
  }

  /** Thông tin trận trên thanh đen trên (thay khung thông tin từng nửa): số người còn sống, giờ bo */
  thongTin(st: SinhTon): { chu: string; mau: string } {
    const bc = st.boCon();
    const g = Math.floor(Math.max(0, bc.giay));
    const mm = `${Math.floor(g / 60)}:${String(g % 60).padStart(2, '0')}`;
    return { chu: `👥 Còn ${st.conSong}/${ST_SO}   ·   ${st.bo.xong ? 'Bo cuối cùng!' : bc.co ? `⚠ Bo đang co ${mm}` : `⏱ Bo co sau ${mm}`}`, mau: bc.co ? '#ff7ad0' : '#ffd27a' };
  }

  /** Bản đồ nhỏ: đảo (dựng sẵn thành ảnh), bo hiện tại / kế tiếp, đường máy bay, hòm tiếp tế, xe, đồng đội */
  private veBanDo(ctx: Ctx, st: SinhTon, x: number, y: number, S: number, t: number): void {
    const f = S / ST_TG;
    this.khung(ctx, x - 4, y - 4, S + 8, S + 8, '#d8dce6');
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, S, S);
    ctx.clip();
    ctx.drawImage(this.layToanCanh(), x, y, S, S);
    const b = st.bo;
    ctx.beginPath();
    ctx.rect(x, y, S, S);
    ctx.arc(x + b.x * f, y + b.y * f, Math.max(0.5, b.r * f), 0, TAU, true);
    ctx.fillStyle = 'rgba(110,40,220,0.38)';
    ctx.fill('evenodd');
    ctx.strokeStyle = '#d58bff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + b.x * f, y + b.y * f, Math.max(0.5, b.r * f), 0, TAU); ctx.stroke();
    if (!b.xong) {
      ctx.strokeStyle = '#fff';
      ctx.beginPath(); ctx.arc(x + b.x1 * f, y + b.y1 * f, Math.max(0.5, b.r1 * f), 0, TAU); ctx.stroke();
      // Đang ở ngoài vòng kế tiếp: vạch chỉ đường vào
      for (const l of st.linh) {
        if (l.p < 0 || l.trang !== 'dat') continue;
        const d = hyp(l.x - b.x1, l.y - b.y1);
        if (d > b.r1) {
          ctx.strokeStyle = MAU_NGUOI[l.p]!;
          ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(x + l.x * f, y + l.y * f); ctx.lineTo(x + (b.x1 + ((l.x - b.x1) / d) * b.r1) * f, y + (b.y1 + ((l.y - b.y1) / d) * b.r1) * f); ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }
    if (!st.mb.xong) {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x + st.mb.x1 * f, y + st.mb.y1 * f); ctx.lineTo(x + st.mb.x2 * f, y + st.mb.y2 * f); ctx.stroke();
      ctx.setLineDash([]);
      ctx.save();
      ctx.translate(x + (st.mb.x1 + (st.mb.x2 - st.mb.x1) * st.mb.k) * f, y + (st.mb.y1 + (st.mb.y2 - st.mb.y1) * st.mb.k) * f);
      ctx.scale(0.075, 0.075);
      veMayBay(ctx, Math.atan2(st.mb.y2 - st.mb.y1, st.mb.x2 - st.mb.x1), t);
      ctx.restore();
    }
    for (const o of st.xe) { ctx.fillStyle = '#000'; ctx.fillRect(x + o.x * f - 4, y + o.y * f - 3, 8, 6); ctx.fillStyle = MAU_XE[o.mau % MAU_XE.length]!; ctx.fillRect(x + o.x * f - 3, y + o.y * f - 2, 6, 4); }
    for (const h of st.thinh) {
      if (h.mo && !st.do.some((d) => hyp(d.x - h.x, d.y - h.y) < 200)) continue;
      ctx.fillStyle = Math.floor(t * 4) % 2 ? '#ff3b3b' : '#ffd23f';
      ctx.fillRect(x + h.x * f - 4, y + h.y * f - 4, 8, 8);
    }
    for (const o of st.linh) {
      if (o.p < 0 || o.trang === 'chet') continue;
      ctx.save();
      ctx.translate(x + o.x * f, y + o.y * f);
      ctx.rotate(o.trang === 'may' ? 0 : o.huong);
      ctx.fillStyle = MAU_NGUOI[o.p]!;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-5, -5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // ─── Thanh đen bên: máu, súng, đồ mang theo (thay nút chiêu của Mabu / Zinbu) ───

  /** Chân dung khối của người chơi trong nửa vòng tròn góc dưới (chân ở gốc toạ độ) */
  veChanDung(ctx: Ctx, st: SinhTon, p: number, t: number): void {
    const l = st.nv(p);
    if (!l) return;
    ctx.save();
    if (l.trang === 'chet') ctx.globalAlpha = 0.35;
    const sc = l.sung[l.cam] ?? l.sung[1 - l.cam];
    veNguoi(ctx, this.tenDa(l), this.dang({ goc: Math.PI / 2 + (p === 0 ? -0.5 : 0.5), t, sung: sc?.loai ?? null, nhay: l.nhay > 0 }));
    ctx.restore();
  }

  veThanhBen(ctx: Ctx, st: SinhTon, p: number, xt: number, H: number, r: number): void {
    const l = st.nv(p);
    if (!l) return;
    const mo = l.trang === 'chet' ? 0.35 : 1;
    ctx.save();
    ctx.globalAlpha = mo;
    ctx.imageSmoothingEnabled = false;
    // Ô từ dưới lên: A súng đang cầm · Y súng thứ hai / lựu đạn · X búa · B hộp y tế
    const o = (i: number, chu: string, mau: string, sang: boolean, so: string, hinh: HinhDo | null, to: number) => {
      const y = H - 50 - i * 72;
      this.khung(ctx, xt - r, y - r, r * 2, r * 2, sang ? mau : '#4a4d55');
      ctx.globalAlpha = mo * (sang ? 1 : 0.4);
      if (hinh) veDo3(ctx, hinh, xt, y - 2, hinh in SUNG ? 0 : 1.15, to);
      else this.chu(ctx, '👊', xt, y, 22, '#fff');
      ctx.globalAlpha = mo;
      this.chu(ctx, chu, xt + r - 7, y - r + 8, 13, mau);
      if (so) this.chu(ctx, so, xt, y + r - 9, 13, '#fff');
    };
    const cam: LoaiSung | null = (l.sung[l.cam] ?? l.sung[1 - l.cam])?.loai ?? null;
    const phu = l.sung[l.cam] ? l.sung[1 - l.cam] : null;
    const dan = l.sung[l.cam] ?? l.sung[1 - l.cam];
    o(0, 'A', '#5be36b', true, dan ? `${dan.dan}` : '', cam, 0.44);
    o(1, 'Y', '#ffd23f', !!phu || l.luu > 0, `💣×${l.luu}`, phu ? phu.loai : 'luu', phu ? 0.4 : 0.55);
    o(2, 'X', '#4da3ff', l.bua > 0, `×${l.bua}`, 'bua', 0.55);
    o(3, 'B', '#ff5a5a', l.yte > 0, `×${l.yte}`, 'yte', 0.55);
    // Bình máu, số hạ
    const y = H - 50 - 4 * 72;
    const hp = l.trang === 'guc' ? l.gucHp : l.hp;
    this.khung(ctx, xt - r, y - r, r * 2, r * 2, '#d8dce6');
    ctx.fillStyle = l.trang === 'guc' ? '#ff8a3b' : hp < 50 ? '#ff3b3b' : '#3fbf55';
    const cao = (r * 2 - 8) * Math.max(0, Math.min(1, hp / (l.trang === 'guc' ? 100 : ST_HP)));
    ctx.fillRect(xt - r + 4, y + r - 4 - cao, r * 2 - 8, cao);
    this.chu(ctx, `${Math.ceil(hp)}`, xt, y, 17, '#fff');
    this.chu(ctx, `☠ ${l.ha}`, xt, y - r - 16, 15, '#ffe27a');
    this.chu(ctx, `❤ ${l.mang}/${ST_MANG}`, xt, y - r - 40, 17, l.mang > 1 ? '#ff8a8a' : '#ff3b3b');
    ctx.restore();
  }
}

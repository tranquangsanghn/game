// Đảo Sinh Tồn, góc nhìn thứ nhất: cảnh 3D nhìn từ mắt nhân vật do ve-the-gioi-st.ts vẽ ở canvas WebGL riêng nằm dưới canvas chính; file này vẽ
// HUD (Canvas 2D) đè lên: tâm ngắm, tên / thanh máu trên đầu, súng đạn, bản đồ nhỏ, thanh đen bên. Chơi 2 người thì màn hình chia đôi dọc
// (Mabu trái, Zinbu phải), mỗi nửa một camera; chơi 1 người (hoặc một người đã chết hẳn) thì cả màn hình. Chỉ đọc dữ liệu của SinhTon, không đổi trạng thái.
// Gọi từ VeCanvas.ve() thay cho thế giới khi đang ở Đảo Sinh Tồn (xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md).
import { hyp } from './toan';
import {
  SUNG, MAU_HIEM, ST_TG, O_ST, ST_HP, ST_MANG, KHU, CUU_T, CUA_RONG, banDoSt, cachDuong, gocLech, thayNhau, trenDaoSt, vungDat,
  type SinhTon, type Linh, type DoSt, type LoaiSung,
} from './sinh-ton';
import { MAU_XE, PX, bam, lat, sangMau, veDo3, veMayBay, veNguoi, type Gach, type HinhDo } from './ve-khoi';
import { MAU_NGUOI, TheGioiSt, doCao, sungTay, tenDa } from './ve-the-gioi-st';
import { trucCam, type Cam, type TrucCam } from './ve-3d';

type Ctx = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** Trần hệ số điểm ảnh của canvas 3D (cho nhẹ máy) */
const DPR_3D = 1.5;
/** Khe đen giữa hai nửa màn hình */
const GIUA_W = 10;
/** Bản đồ nhỏ duy nhất, chung cả đội, sát thanh đen trên ở giữa màn hình (chỗ avatar); lúc còn người chơi trên máy bay thì phóng to để chọn chỗ nhảy */
const BD_CO = 210;
const BD_TO = 330;
const SO_O = ST_TG / O_ST;
const MAU_O: Partial<Record<Gach, string>> = {
  co: '#6cab47', coKho: '#b6a652', coRung: '#4a963a', tuyet: '#eff5fa', cat: '#e3d194', duong: '#b4965e', nhua: '#53555a', betong: '#9fa19b',
  gachda: '#97968f', cuoi: '#7c7c7c', van: '#b0854f', ruong: '#a08a3a', nuoc: '#3f8fd0', nuocSau: '#2b6bae',
};
/** Tên / thanh máu kẻ địch chỉ hiện trong tầm này */
const TEN_XA = 1900;

export class VeSinhTon {
  private the: TheGioiSt | null = null;
  // Phép chiếu của nửa đang vẽ: camera, trục, cỡ nửa màn hình (đơn vị khung nhìn)
  private cam!: Cam;
  private truc!: TrucCam;
  private w = 0;
  private h = 0;
  private o: Uint8Array | null = null;
  private tenO: Gach[] = [];
  private toanCanh: HTMLCanvasElement | null = null;
  private daoTheGioi: HTMLCanvasElement | null = null;

  /** Người chơi có phần màn hình riêng: chết hẳn thì mất phần của mình, màn chuyển sang chế độ 1 người cho người còn lại (cả đội chết: người chết sau cùng) */
  private nguoiMan(st: SinhTon): Linh[] {
    const ds = st.linh.filter((l) => l.p >= 0).sort((a, b) => a.p - b.p);
    const con = ds.filter((l) => l.trang !== 'chet');
    return con.length || !ds.length ? con : [ds.reduce((a, b) => (b.hang < a.hang ? b : a))];
  }

  /** Canvas 3D đặt đúng phần map của khung game (ox, oy, s: phép chiếu khung nhìn → điểm ảnh CSS), dpr = hệ số điểm ảnh */
  ve(ctx: Ctx, st: SinhTon, W: number, H: number, t: number, chieu: { s: number; ox: number; oy: number }, dpr: number): void {
    this.luoiO();
    this.the ??= new TheGioiSt(this.o!, SO_O, this.tenO);
    const k = chieu.s * Math.min(dpr, DPR_3D), pw = Math.max(1, Math.round(W * k)), ph = Math.max(1, Math.round(H * k));
    const co3d = this.the.batDau(ctx.canvas, pw, ph);
    const cv = this.the.canvas;
    if (cv) {
      const d = cv.style, dat = `${chieu.ox}px|${chieu.oy}px|${W * chieu.s}px|${H * chieu.s}px`;
      if (dat !== this.khungCss) { this.khungCss = dat; [d.left, d.top, d.width, d.height] = dat.split('|') as [string, string, string, string]; }
      if (d.display !== 'block') d.display = 'block';
    }
    const ds = this.nguoiMan(st);
    const hai = ds.length > 1;
    const w = hai ? (W - GIUA_W) / 2 : W;
    ds.forEach((toi, i) => {
      const x0 = hai && i === 1 ? w + GIUA_W : 0;
      this.w = w;
      this.h = H;
      this.cam = this.the!.camera(st, toi, w, H, t);
      this.truc = trucCam(this.cam);
      if (co3d) this.the!.ve(st, toi, this.cam, Math.round(x0 * k), Math.round(w * k), t);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, 0, w, H);
      ctx.clip();
      ctx.translate(x0, 0);
      if (!co3d) {
        ctx.fillStyle = '#16324a';
        ctx.fillRect(0, 0, w, H);
        this.chu(ctx, 'Trình duyệt chưa bật WebGL nên không vẽ được cảnh 3D', w / 2, H / 2 - 120, Math.min(24, w / 28), '#ff8a65');
      }
      this.veTrenDau(ctx, st, toi, t);
      this.veHudNua(ctx, st, toi, w, H, t, hai ? i : -1);
      ctx.restore();
    });
    if (hai) {
      ctx.fillStyle = '#000';
      ctx.fillRect(w, 0, GIUA_W, H);
    }
    const co = this.coBanDo(st);
    this.veBanDo(ctx, st, (W - co) / 2, 4, co, t);
  }
  private khungCss = '';
  /** Rời đảo: giấu canvas 3D (giữ lại để lần sau khỏi dựng) */
  an(): void {
    const cv = this.the?.canvas;
    if (cv && cv.style.display !== 'none') cv.style.display = 'none';
  }
  private coBanDo(st: SinhTon): number {
    return st.linh.some((l) => l.p >= 0 && l.trang === 'may') ? BD_TO : BD_CO;
  }

  // ─── Chữ và thanh máu gắn với vật trong cảnh 3D ───

  /** Điểm trong thế giới → chỗ trên nửa màn hình (x, y) và độ xa z; ở sau lưng thì null */
  private chieu(x: number, y: number, z: number): { x: number; y: number; z: number } | null {
    const c = this.cam, { r, u, f } = this.truc, dx = x - c.x, dy = y - c.y, dz = z - c.z;
    const zf = dx * f[0] + dy * f[1] + dz * f[2];
    if (zf < 20) return null;
    return { x: this.w / 2 + ((dx * r[0] + dy * r[1] + dz * r[2]) / zf / c.tx) * (this.w / 2), y: this.h / 2 - ((dx * u[0] + dy * u[1] + dz * u[2]) / zf / c.ty) * (this.h / 2), z: zf };
  }

  private veTrenDau(ctx: Ctx, st: SinhTon, toi: Linh, t: number): void {
    // Tên khu khi nhìn từ trên cao
    if (this.cam.z > 700) for (const q of KHU) { const v = this.chieu(q.x, q.y, 260); if (v) this.chu(ctx, q.ten, v.x, v.y, 19, '#ffffff'); }
    const mat = toi.trang === 'dat' || toi.trang === 'guc';
    for (const l of st.linh) {
      if (l === toi || l.trang === 'chet' || l.trang === 'may') continue;
      const d = hyp(l.x - toi.x, l.y - toi.y);
      const v = this.chieu(l.x, l.y, doCao(l) + (l.trang === 'guc' ? 70 : l.xe ? 185 : 142));
      if (!v || v.x < -60 || v.x > this.w + 60) continue;
      if (l.p >= 0) {
        // Đồng đội: luôn hiện (cả khi bị che) để tìm được nhau
        this.chu(ctx, l.ten, v.x, v.y - 22, 17, MAU_NGUOI[l.p]!);
        if (l.trang === 'guc') this.chu(ctx, `🆘 ${l.cuu > 0 ? `${Math.round(l.cuu * 100)}%` : Math.ceil(l.gucHp)}`, v.x, v.y - 44 + Math.sin(t * 6) * 3, 24, '#ff6b6b');
        this.thanh(ctx, v.x, v.y - 8, 64, 7, l.trang === 'guc' ? l.gucHp / 100 : l.hp / ST_HP, l.trang === 'guc' ? '#ff8a3b' : '#5be36b');
        if (d > 900) this.chu(ctx, `${Math.round(d / O_ST)}m`, v.x, v.y + 12, 13, '#e8e8e8');
        continue;
      }
      // Kẻ địch: tam giác đỏ + thanh máu, chỉ khi thật sự nhìn thấy
      if (!mat || l.trang !== 'dat' || d > TEN_XA || !this.the!.loRo(toi, l) || !thayNhau(toi.x, toi.y, l.x, l.y)) continue;
      ctx.fillStyle = '#ff3b30';
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(v.x, v.y); ctx.lineTo(v.x - 7, v.y - 10); ctx.lineTo(v.x + 7, v.y - 10); ctx.closePath(); ctx.stroke(); ctx.fill();
      if (l.biBanT < 3 || d < 700) this.thanh(ctx, v.x, v.y - 20, 56, 6, l.hp / ST_HP, '#ff5a5a');
      if (l.biBanT < 3) this.chu(ctx, l.ten, v.x, v.y - 31, 14, '#ffd0d0');
    }
    // Tên món đồ gần nhất trước mặt
    if (toi.trang === 'dat' && !toi.xe) {
      let gan: DoSt | null = null, dMin = 620;
      for (const o of st.do) {
        const d = hyp(o.x - toi.x, o.y - toi.y);
        if (d < dMin && Math.abs(gocLech(Math.atan2(o.y - toi.y, o.x - toi.x), toi.huong)) < 0.6 && thayNhau(toi.x, toi.y, o.x, o.y)) { dMin = d; gan = o; }
      }
      const v = gan && this.chieu(gan.x, gan.y, 92);
      if (v) this.chu(ctx, gan!.sung ? SUNG[gan!.sung].ten : gan!.loai === 'yte' ? 'Hộp y tế' : gan!.loai === 'bua' ? 'Búa' : 'Lựu đạn', v.x, v.y, 16, gan!.sung ? MAU_HIEM[SUNG[gan!.sung].hiem]! : '#fff');
    }
    // Số sát thương bay lên ở kẻ địch, tên món vừa nhặt hiện trên ô súng (chỉ người đó thấy)
    let hang = 0;
    for (const s of st.so) {
      if (s.xem !== toi.p) continue;
      ctx.globalAlpha = Math.min(1, 2 * (0.9 - s.t));
      if (s.nhat) this.chu(ctx, s.text, this.w / 2, this.h - 150 - hang++ * 28 - s.t * 30, 21, s.mau);
      else { const v = this.chieu(s.x, s.y, s.z); if (v) this.chu(ctx, s.text, v.x, v.y, Math.round(s.t < 0.12 ? 18 + s.t * 80 : 27), s.mau); }
    }
    ctx.globalAlpha = 1;
  }

  /** Tâm ngắm (nở theo độ lệch của súng), dấu X lúc bắn trúng; các mũi tên quanh tâm chỉ đồng đội, vòng an toàn, khẩu súng gần nhất khi chưa có súng */
  private veTam(ctx: Ctx, st: SinhTon, l: Linh, w: number, H: number): void {
    const x = w / 2, y = H / 2 + Math.tan(this.cam.doc) / this.cam.ty * (H / 2);
    const lai = l.xe && l.xe.nguoi[0] === l.id, sc = sungTay(l);
    if (!lai && Math.abs(this.cam.doc) < 0.6) {
      // Đạn bay ngang tầm mắt nên tâm ngắm nằm trên đường chân trời
      const lech = sc ? (SUNG[sc.loai].lech * (l.di ? 1.3 : 1) / this.cam.tx) * (w / 2) : 12, r = Math.min(70, 5 + lech + (l.chop > 0 ? 4 : 0));
      for (const [day, mau] of [[7, 'rgba(0,0,0,0.65)'], [3.5, '#ffffff']] as const) {
        ctx.strokeStyle = mau;
        ctx.lineWidth = day;
        ctx.beginPath();
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) { ctx.moveTo(x + a * r, y + b * r); ctx.lineTo(x + a * (r + 13), y + b * (r + 13)); }
        ctx.stroke();
      }
      ctx.fillStyle = '#fff';
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      if (st.so.some((s) => s.xem === l.p && !s.nhat && s.t < 0.16)) {
        ctx.strokeStyle = '#ff4b3b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]] as const) { ctx.moveTo(x + a * 8, y + b * 8); ctx.lineTo(x + a * 19, y + b * 19); }
        ctx.stroke();
      }
    }
    const R = Math.min(w, H) * 0.19;
    const chi = (tx: number, ty: number, chu: string, mau: string, luon = false) => {
      const g = gocLech(Math.atan2(ty - l.y, tx - l.x), this.cam.goc);
      if (!luon && Math.abs(g) < Math.atan(this.cam.tx) * 0.9) return;
      const a = g - Math.PI / 2, px = w / 2 + Math.cos(a) * R, py = H / 2 + Math.sin(a) * R;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a);
      ctx.fillStyle = mau;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-7, -11); ctx.lineTo(-2, 0); ctx.lineTo(-7, 11); ctx.closePath(); ctx.stroke(); ctx.fill();
      ctx.restore();
      this.chu(ctx, `${chu} ${Math.round(hyp(tx - l.x, ty - l.y) / O_ST)}m`, w / 2 + Math.cos(a) * (R + 36), H / 2 + Math.sin(a) * (R + 30), 14, mau);
    };
    for (const o of st.linh) if (o !== l && o.p >= 0 && (o.trang === 'dat' || o.trang === 'guc')) chi(o.x, o.y, o.trang === 'guc' ? '🆘' : o.ten, MAU_NGUOI[o.p]!);
    const b = st.bo, d = hyp(l.x - b.x1, l.y - b.y1);
    if (st.ngoaiBo(l.x, l.y) || (!b.xong && d > b.r1 && b.co)) chi(b.x1, b.y1, '🛡 Vòng', '#ffffff', true);
    if (!sc) {
      let gan: DoSt | null = null, dMin = 6000;
      for (const o of st.do) { const k = hyp(o.x - l.x, o.y - l.y); if (o.sung && k < dMin) { dMin = k; gan = o; } }
      if (gan && dMin > 200) chi(gan.x, gan.y, '🔫', '#ffe27a', true);
    }
  }

  // ─── Lưới ô mặt đất, bản đồ ───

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

  /** Ảnh toàn cảnh đảo (3 điểm ảnh mỗi khối) cho bản đồ nhỏ */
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
    const S = 4;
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

  private thanh(ctx: Ctx, x: number, y: number, w: number, h: number, k: number, mau: string): void {
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(x - w / 2 - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = mau;
    ctx.fillRect(x - w / 2, y, w * Math.max(0, Math.min(1, k)), h);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(x - w / 2, y, w * Math.max(0, Math.min(1, k)), h * 0.35);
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

  private veHudNua(ctx: Ctx, st: SinhTon, toi: Linh, w: number, H: number, t: number, ben: number): void {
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
      // Vạch nằm phía trên tâm = bị bắn từ trước mặt, phía dưới = từ sau lưng
      const a = toi.biBanTu - this.cam.goc - Math.PI / 2;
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
    if (toi.trang === 'dat') { this.veTam(ctx, st, toi, w, H); this.veOSung(ctx, st, toi, w, H); }
    // Trạng thái lớn giữa màn hình
    if (toi.trang === 'may') this.veHuongDan(ctx, st, w, H, t);
    else if (toi.trang === 'guc') this.chu(ctx, `🆘 BẠN BỊ GỤC: ĐỢI ĐỒNG ĐỘI ĐỠ DẬY (${Math.ceil(toi.gucHp)})`, w / 2, H / 2 + 150, Math.min(26, w / 28), '#ff6b6b');
    const bao = st.bao[toi.p];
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
    const cw = Math.min(560, w - 60), x = (w - cw) / 2, y = H - 340;
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 5);
    this.chu(ctx, '✈ BẤM A ĐỂ NHẢY DÙ', w / 2, y - 34, 38, '#ffe27a');
    ctx.globalAlpha = 1;
    this.khung(ctx, x, y, cw, 296, '#ffd23f');
    this.chu(ctx, '🕹 Cần trái: đi lại · Cần phải (hoặc chữ thập ◀ ▶): xoay người', w / 2, y + 26, Math.min(17, cw / 33), '#9fe8ff');
    const NUT: [string, string, string][] = [
      ['A', '#5be36b', 'Giữ để bắn (tự ngắm địch trước mặt, tự nạp đạn)'], ['X', '#4da3ff', 'Dùng búa dựng tường gỗ chắn đạn trước mặt'],
      ['Y', '#ffd23f', 'Bấm: đổi súng · Giữ rồi thả: ném lựu đạn'], ['B', '#ff5a5a', 'Lên / xuống xe · Dùng hộp y tế hồi máu'],
    ];
    NUT.forEach(([n, m, s], i) => {
      const yy = y + 62 + i * 42;
      ctx.fillStyle = m; ctx.fillRect(x + 18, yy - 15, 30, 30);
      this.chu(ctx, n, x + 33, yy, 18, '#fff');
      this.chu(ctx, s, x + 62, yy, Math.min(17, cw / 32), '#fff', 'left');
    });
    this.chu(ctx, `❤ Mỗi người ${ST_MANG} mạng · Cả đội hết mạng là THUA CẢ GAME`, w / 2, y - 76, Math.min(22, w / 28), '#ff8a65');
    this.chu(ctx, 'Đi qua đồ là tự nhặt · Núp bụi khó bị thấy · Bắn thùng phuy đỏ là nổ', w / 2, y + 234, Math.min(16, cw / 34), '#cfe8ff');
    this.thanh(ctx, w / 2, y + 264, cw - 60, 12, st.mb.k, '#ffd23f');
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
    return { chu: `👥 Còn ${st.conSong}/${st.linh.length}   ·   ${st.bo.xong ? 'Bo cuối cùng!' : bc.co ? `⚠ Bo đang co ${mm}` : `⏱ Bo co sau ${mm}`}`, mau: bc.co ? '#ff7ad0' : '#ffd27a' };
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
    veNguoi(ctx, tenDa(l), { goc: Math.PI / 2 + (p === 0 ? -0.5 : 0.5), t, chay: false, tu: 'dung', nga: 0, dam: 0, nem: false, sung: sc?.loai ?? null, nhay: l.nhay > 0 });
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

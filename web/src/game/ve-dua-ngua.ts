// Màn đua ngựa Mông Cổ: cảnh 3D nhìn từ sau lưng ngựa do canh-dua.ts vẽ ở canvas WebGL riêng nằm dưới canvas chính; file này vẽ phần đè lên (Canvas 2D):
// hạng, sức bền, mũi tên báo khúc cua, vật phẩm đang có, bản đồ quanh ngựa (ngã rẽ chưa đi qua thì chỉ thấy miệng), bản đồ cả đường, bảng hướng dẫn, thanh đen bên. Chơi 2 người thì chia đôi dọc, dải giữa là bản đồ;
// chơi 1 người thì cả màn hình, bản đồ đè ở mép phải. Chỉ đọc DuaNgua, không đổi trạng thái (xem mục "Nguyên tắc đua ngựa" trong CLAUDE.md).
import { BUOC, CHANG } from './duong-dua';
import { DS_VP, DUA_SO_VAN, VP, type DuaNgua, type TayDua } from './dua-ngua';
import { CanhDua, NGUA_LONG, hopNgua } from './canh-dua';
import { truc, veHop } from './ve-khoi';
import { trucCam, type Cam } from './ve-3d';
import type { KhungSprite } from './sprite';

type Ctx = CanvasRenderingContext2D;
const FONT = 'Khoi, system-ui, sans-serif';

/** Người chơi theo thứ tự tượng từ trái sang phải (ki = chỉ số tượng): tượng bên trái điều khiển nửa màn hình / thanh đen bên trái */
export const nguaTheoBen = (d: DuaNgua): TayDua[] => d.dua.filter((r) => r.nguoi >= 0).sort((a, b) => a.ki - b.ki);

/** Atlas khối vuông (tools/tao-atlas-ngua.py) cho tượng ngựa ở Mông Cổ và chân dung trên thanh đen: hàng 0–5 sáu con ngựa theo NGUA · 6 ngựa đá */
export const SP_NGUA: KhungSprite = { atlas: 'assets/game/ngua_atlas.webp', atlasW: 3000, atlasH: 2300, w: 200, h: 230, cot: 15, neoX: 100, neoY: 165 };
export const NGUA_HANG_DA = 6;
export const NGUA_KHUNG = { dung: 0, phi: [1, 2, 3, 4, 5, 6], trai: [7, 8, 9, 10], phai: [11, 12, 13, 14] };

/** Hình mượn của bộ vẽ chính: viên ngọc rồng 6 sao */
export interface HinhDua { ngoc: (ctx: Ctx, x: number, y: number, k: number) => void }

/** Trần hệ số điểm ảnh của canvas 3D (cho nhẹ máy) */
const DPR_3D = 1.5;
/** Bề rộng dải bản đồ nhỏ */
const GIUA_W = 170;
/** Màu người chơi theo thứ tự p */
export const MAU_NGUOI = ['#4da3ff', '#ff5a5a'];
/** Màu tuyến đường từng chặng trên bản đồ nhỏ */
const MAU_CHANG = ['#f0c878', '#b9c4cc', '#e0763f', '#8fcf4f', '#5cb8f0', '#d8d3cb', '#3f9a4a', '#bff0ff', '#ffd23f'];

export class VeDuaNgua {
  private the: CanhDua | null = null;
  private khungCss = '';
  private banDo: { cv: HTMLCanvasElement; k: number; cao: number; w: number } | null = null;

  /** Vẽ cả màn đua vào khung 0..W × 0..H; canvas 3D đặt đúng phần map của khung game (ox, oy, s: phép chiếu khung nhìn → điểm ảnh CSS), dpr = hệ số điểm ảnh */
  ve(ctx: Ctx, d: DuaNgua, W: number, H: number, t: number, h: HinhDua, chieu: { s: number; ox: number; oy: number }, dpr: number): void {
    this.the ??= new CanhDua();
    const k = chieu.s * Math.min(dpr, DPR_3D), co3d = this.the.batDau(ctx.canvas, Math.max(1, Math.round(W * k)), Math.max(1, Math.round(H * k))), cv = this.the.canvas;
    if (cv) {
      const st = cv.style, dat = `${chieu.ox}px|${chieu.oy}px|${W * chieu.s}px|${H * chieu.s}px`;
      if (dat !== this.khungCss) { this.khungCss = dat; [st.left, st.top, st.width, st.height] = dat.split('|') as [string, string, string, string]; }
      if (st.display !== 'block') st.display = 'block';
    }
    const xem = nguaTheoBen(d);
    if (!xem.length) xem.push(d.dua[0]!);
    const hai = xem.length > 1, w = hai ? (W - GIUA_W) / 2 : W, da: string[] = [];
    for (const r of d.dua) if (r.nguoi >= 0) da[r.nguoi] = r.ten.toLowerCase();
    xem.forEach((r, i) => {
      const x0 = i ? W - w : 0, cam = this.the!.camera(d, r, i, w, H, t);
      if (co3d) this.the!.ve(d, r, cam, Math.round(x0 * k), Math.round(w * k), t, da);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, 0, w, H);
      ctx.clip();
      ctx.translate(x0, 0);
      if (!co3d) {
        ctx.fillStyle = '#16324a';
        ctx.fillRect(0, 0, w, H);
        this.chu(ctx, 'Trình duyệt chưa bật WebGL nên không vẽ được cảnh 3D', w / 2, H / 2, Math.min(24, w / 28), '#ff8a65');
      }
      this.veHud(ctx, d, r, cam, w, H, t, hai ? w : W - GIUA_W);
      ctx.restore();
    });
    this.veBanDo(ctx, d, hai ? (W - GIUA_W) / 2 : W - GIUA_W, H, t, hai, h);
  }
  /** Không đua nữa: giấu canvas 3D (giữ lại để lần sau khỏi dựng) */
  an(): void {
    const cv = this.the?.canvas;
    if (cv && cv.style.display !== 'none') cv.style.display = 'none';
  }

  private chu(ctx: Ctx, text: string, x: number, y: number, co: number, mau: string, canh: CanvasTextAlign = 'center'): void {
    ctx.font = `bold ${co}px ${FONT}`;
    ctx.textAlign = canh;
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.lineWidth = Math.max(3, co / 6);
    ctx.strokeText(text, x, y);
    ctx.fillStyle = mau;
    ctx.fillText(text, x, y);
    ctx.lineJoin = 'miter';
  }
  /** Chữ tự thu nhỏ cho vừa bề rộng */
  private chuVua(ctx: Ctx, text: string, x: number, y: number, co: number, mau: string, rong: number, canh: CanvasTextAlign = 'center'): void {
    ctx.font = `bold ${co}px ${FONT}`;
    const w = ctx.measureText(text).width;
    this.chu(ctx, text, x, y, w > rong ? Math.max(12, Math.floor((co * rong) / w)) : co, mau, canh);
  }

  // ─── Đè lên cảnh 3D của một người ───

  private veHud(ctx: Ctx, d: DuaNgua, r: TayDua, cam: Cam, w: number, H: number, t: number, rong: number): void {
    const giua = rong / 2;
    // Đồng đội: tam giác màu + tên trên đầu
    for (const o of d.dua) if (o !== r && o.nguoi >= 0) {
      const v = this.chieu(cam, w, H, o.x, o.y, o.z + 250);
      if (!v || v.z > 9000) continue;
      ctx.fillStyle = MAU_NGUOI[o.nguoi]!;
      ctx.beginPath(); ctx.moveTo(v.x, v.y); ctx.lineTo(v.x - 9, v.y - 14); ctx.lineTo(v.x + 9, v.y - 14); ctx.fill();
      this.chu(ctx, o.ten, v.x, v.y - 26, 18, MAU_NGUOI[o.nguoi]!);
    }
    if (d.dem > 0) {
      const n = Math.ceil(d.dem);
      if (d.t > 0) this.chu(ctx, String(n), giua, H * 0.34, 110 + 60 * (d.dem - n + 1), '#ffd23f');
      return;
    }
    if (d.ket < 0 && d.t < 4.1) this.chu(ctx, 'PHI!', giua, H * 0.34, 120, '#7dff7d');
    // Hạng
    this.chu(ctx, String(r.hang), 22, 52, 84, r.hang === 1 ? '#ffd23f' : r.hang <= 3 ? '#ffffff' : '#ffb27a', 'left');
    this.chu(ctx, '/6', 62, 68, 34, '#ffffff', 'left');
    // Bình sức bền + tốc độ ở giữa đáy
    const bw = Math.min(320, rong * 0.5), bx = giua - bw / 2, by = H - 42, vo = r.vp.nuoc > 0;
    ctx.fillStyle = '#0d1420';
    ctx.fillRect(bx - 4, by - 4, bw + 8, 26);
    ctx.fillStyle = r.met ? (Math.floor(t * 6) % 2 ? '#ff5a3a' : '#7a2a20') : vo ? VP.nuoc.mau : r.suc > 0.5 ? '#5be36b' : r.suc > 0.25 ? '#ffd23f' : '#ff8a3b';
    ctx.fillRect(bx, by, bw * r.suc, 18);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let i = 1; i < 8; i++) ctx.fillRect(bx + (bw * i) / 8 - 1, by, 2, 18);
    this.chu(ctx, `${Math.round(r.v / 14)}`, giua, by - 24, 34, r.rut || r.vp.toc > 0 ? '#ffd23f' : '#ffffff');
    if (r.nup) this.chu(ctx, '🌬️', bx + bw + 24, by + 9, 26, '#ffffff');
    // Vật phẩm đang có tác dụng: ô vuông, phần sáng tụt dần theo giờ còn lại
    let x = bx - 34;
    for (const l of DS_VP) if (r.vp[l] > 0) {
      ctx.fillStyle = '#0d1420';
      ctx.fillRect(x - 19, by - 14, 38, 38);
      const k = Math.min(1, r.vp[l] / VP[l].t);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = VP[l].mau;
      ctx.fillRect(x - 17, by - 12 + 34 * (1 - k), 34, 34 * k);
      ctx.globalAlpha = 1;
      this.chu(ctx, VP[l].icon, x, by + 6, 23, '#ffffff');
      x -= 44;
    }
    if (r.xong < 0) this.veBaoCua(ctx, d, r, giua, H * 0.19, t);
    // Ngay chỗ đua đầu tiên: nhắc nhảy khi tới đúng tầm
    if (r.xong < 0 && r.nhay <= 0 && d.duong.c[r.i] === 0) {
      const o = d.vatGan(r.s, 0, r.v * 0.5 + 60).find((v) => (v.loai === 'rao' || v.loai === 'go') && v.s > r.s && Math.abs(v.u - r.u) < v.dai / 2 + 30);
      if (o) this.chu(ctx, 'X', giua, H * 0.42, 70, '#4da3ff');
    }
    for (const c of d.tin) if (c.p === r.nguoi) {
      ctx.globalAlpha = Math.min(1, (1.5 - c.t) * 3);
      this.chuVua(ctx, c.text, giua, H * 0.3 - c.t * 22, 38, c.mau, rong - 30);
      ctx.globalAlpha = 1;
    }
    this.veQuanh(ctx, d, r, rong - 86, 86, 74, t);
    // Sắp hết giờ
    if (d.ket < 0 && d.conGio <= 30) this.chu(ctx, `⏰ ${Math.ceil(d.conGio)}`, giua, 40, 44, Math.floor(t * 4) % 2 ? '#ff5a3a' : '#ffffff');
    if (d.ket >= 0) {
      const nhat = d.nguoiVe === r.nguoi && r.nguoi >= 0;
      if (nhat) this.chuVua(ctx, '🏆 VỀ NHẤT!', giua, H * 0.4, 92 + 5 * Math.sin(t * 6), '#ffd23f', rong - 30);
      else if (d.nguoiVe >= 0) this.chuVua(ctx, '🏆 ĐỒNG ĐỘI VỀ NHẤT!', giua, H * 0.4, 60, '#7dff7d', rong - 30);
      else {
        this.chuVua(ctx, d.hetGio ? '⏰ HẾT GIỜ!' : `HẠNG ${r.hang}`, giua, H * 0.4, 84, '#ff9a7a', rong - 30);
        this.chuVua(ctx, d.van < DUA_SO_VAN ? `THUA VÁN ${d.van}: CÒN ${DUA_SO_VAN - d.van} VÁN NỮA` : `THUA CẢ ${DUA_SO_VAN} VÁN: THUA CẢ GAME!`, giua, H * 0.4 + 68, 36, '#ffffff', rong - 30);
      }
    }
  }

  /** Mũi tên báo khúc cua sắp tới: số mũi tên = độ gấp, đỏ nhấp nháy khi đang chạy quá nhanh so với khúc cua */
  private veBaoCua(ctx: Ctx, d: DuaNgua, r: TayDua, x: number, y: number, t: number): void {
    const p = d.duong, xa = 350 + r.v * 1.5, doan = p.doan[p.dg[r.i]!]!, chieu = Math.cos(p.g[r.i]! - r.huong) >= 0 ? 1 : -1;
    let k = 0;
    // Chạy ngược chiều đường (vừa quay đầu ở đường cụt) thì cua đổi bên
    for (let q = 2, i = r.i + 2 * chieu; q < xa / BUOC && i >= doan.a && i < doan.b; q++, i += chieu) if (Math.abs(p.k[i]!) > Math.abs(k)) k = p.k[i]! * chieu;
    const gap = Math.abs(k);
    if (gap < 1 / 2300) return;
    const so = gap > 1 / 950 ? 3 : gap > 1 / 1500 ? 2 : 1, nhanh = r.v * r.v * gap > (800 + 90 * r.dl.kheo) * (r.vp.mana > 0 ? 1.35 : 1) * 1.02, b = Math.sign(k);
    ctx.fillStyle = nhanh ? (Math.floor(t * 8) % 2 ? '#ff4b3b' : '#ffb0a0') : '#ffd23f';
    ctx.strokeStyle = 'rgba(0,0,0,0.75)';
    ctx.lineWidth = 6;
    for (let q = 0; q < so; q++) {
      const cx = x + b * (q - (so - 1) / 2) * 36;
      ctx.beginPath();
      ctx.moveTo(cx - b * 14, y - 26); ctx.lineTo(cx + b * 4, y - 26); ctx.lineTo(cx + b * 24, y); ctx.lineTo(cx + b * 4, y + 26); ctx.lineTo(cx - b * 14, y + 26); ctx.lineTo(cx + b * 6, y);
      ctx.closePath(); ctx.stroke(); ctx.fill();
    }
  }

  private chieu(c: Cam, w: number, h: number, x: number, y: number, z: number): { x: number; y: number; z: number } | null {
    const { r, u, f } = trucCam(c), dx = x - c.x, dy = y - c.y, dz = z - c.z, zf = dx * f[0] + dy * f[1] + dz * f[2];
    if (zf < 40) return null;
    return { x: w / 2 + ((dx * r[0] + dy * r[1] + dz * r[2]) / zf / c.tx) * (w / 2), y: h / 2 - ((dx * u[0] + dy * u[1] + dz * u[2]) / zf / c.ty) * (h / 2), z: zf };
  }

  // ─── Bản đồ nhỏ ───

  /** Bản đồ quanh ngựa, hướng chạy ở trên: đường chính vàng, ngã rẽ xanh lơ; ngã rẽ chưa đi qua chỉ hiện cái miệng */
  private veQuanh(ctx: Ctx, d: DuaNgua, r: TayDua, cx: number, cy: number, R: number, t: number): void {
    const p = d.duong, k = R / 5200, cg = Math.cos(-r.troi - Math.PI / 2), sg = Math.sin(-r.troi - Math.PI / 2), X = (x: number, y: number) => ((x - r.x) * cg - (y - r.y) * sg) * k, Y = (x: number, y: number) => ((x - r.x) * sg + (y - r.y) * cg) * k;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#0d1420';
    ctx.fillRect(-R - 4, -R - 4, 2 * R + 8, 2 * R + 8);
    ctx.beginPath();
    ctx.rect(-R, -R, 2 * R, 2 * R);
    ctx.clip();
    ctx.fillStyle = '#232b3c';
    ctx.fillRect(-R, -R, 2 * R, 2 * R);
    ctx.lineCap = ctx.lineJoin = 'round';
    for (let j = p.doan.length - 1; j >= 0; j--) {
      const g = p.doan[j]!;
      ctx.beginPath();
      let ve = false;
      for (let i = g.a; i < g.b; i += 2) {
        const x = p.x[i]!, y = p.y[i]!;
        if (Math.abs(x - r.x) > 8000 || Math.abs(y - r.y) > 8000 || (j && !p.mieng[i] && !d.biet[i])) { ve = false; continue; }
        if (ve) ctx.lineTo(X(x, y), Y(x, y)); else ctx.moveTo(X(x, y), Y(x, y));
        ve = true;
      }
      ctx.lineWidth = j ? 7 : 11;
      ctx.strokeStyle = j ? '#7fd6ff' : '#ffd23f';
      ctx.stroke();
    }
    for (const o of d.dua) if (o !== r) {
      const x = X(o.x, o.y), y = Y(o.x, o.y);
      ctx.fillStyle = '#000'; ctx.fillRect(x - 5, y - 5, 10, 10);
      ctx.fillStyle = o.nguoi >= 0 ? MAU_NGUOI[o.nguoi]! : o.dl.mau; ctx.fillRect(x - 3.5, y - 3.5, 7, 7);
    }
    const s = 9 + Math.sin(t * 6);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 0.75, s * 0.8); ctx.lineTo(0, s * 0.35); ctx.lineTo(-s * 0.75, s * 0.8); ctx.closePath(); ctx.stroke(); ctx.fill();
    ctx.restore();
  }

  /** Tuyến đường thật thu nhỏ (kéo giãn bề ngang cho rõ khúc cua), dựng một lần */
  private layBanDo(d: DuaNgua, cao: number): { cv: HTMLCanvasElement; k: number; cao: number; w: number } {
    if (this.banDo?.cao === cao) return this.banDo;
    const p = d.duong, tl = 2, cv = document.createElement('canvas'), minX = Math.min(...p.x), maxX = Math.max(...p.x), minY = Math.min(...p.y), k = cao / (Math.max(...p.y) - minY), w = GIUA_W - 60;
    cv.width = GIUA_W * tl; cv.height = (cao + 20) * tl;
    const g = cv.getContext('2d')!;
    g.scale(tl, tl);
    g.translate(30, 10);
    g.lineJoin = g.lineCap = 'round';
    const X = (i: number) => ((p.x[i]! - minX) / (maxX - minX)) * w, Y = (i: number) => (p.y[i]! - minY) * k;
    for (const lop of [0, 1]) for (let c = 0; c < CHANG.length; c++) {
      g.beginPath();
      for (let i = Math.round(p.s0[c]! / BUOC); i <= Math.min(p.nc - 1, Math.round((p.s0[c + 1] ?? p.nc * BUOC) / BUOC)); i += 2) g.lineTo(X(i), Y(i));
      g.lineWidth = lop ? 5 : 9;
      g.strokeStyle = lop ? MAU_CHANG[c]! : '#0a0c12';
      g.stroke();
    }
    return (this.banDo = { cv, k, cao, w });
  }

  private veBanDo(ctx: Ctx, d: DuaNgua, x0: number, H: number, t: number, hai: boolean, h: HinhDua): void {
    const p = d.duong, tren = hai ? 122 : 60, cao = H - tren - 36, b = this.layBanDo(d, cao);
    ctx.fillStyle = hai ? '#14161d' : 'rgba(12,14,22,0.62)';
    ctx.fillRect(x0, 0, GIUA_W, H);
    ctx.drawImage(b.cv, x0, tren - 10, GIUA_W, cao + 20);
    this.minX ??= [Math.min(...p.x), Math.max(...p.x), Math.min(...p.y)];
    const [a, e, f] = this.minX, vt = (x: number, y: number): [number, number] => [x0 + 30 + ((x - a) / (e - a)) * b.w, tren + (y - f) * b.k];
    // Ngã rẽ đã đi qua
    ctx.fillStyle = '#7fd6ff';
    for (let i = p.nc; i < p.n; i += 2) if (d.biet[i]) { const [x, y] = vt(p.x[i]!, p.y[i]!); ctx.fillRect(x - 1.5, y - 1.5, 3, 3); }
    // Biểu tượng từng chặng ở mép trống phía đối diện
    CHANG.forEach((c, i) => {
      const m = Math.round((p.s0[i]! + (p.s0[i + 1] ?? p.dich)) / 2 / BUOC), [vx, vy] = vt(p.x[m]!, p.y[m]!);
      ctx.font = `19px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(c.icon, vx > x0 + GIUA_W / 2 ? x0 + 15 : x0 + GIUA_W - 15, vy);
    });
    const dich = p.diem(p.dich, 0), [dx, dy] = vt(dich.x, dich.y);
    h.ngoc(ctx, dx, dy - 4, 0.12);
    for (const r of [...d.dua].sort((q, o) => q.nguoi - o.nguoi)) {
      const [x, y] = vt(r.x, r.y), n = r.nguoi >= 0, s = n ? 8 + 1.5 * Math.sin(t * 6) : 4.5;
      ctx.fillStyle = '#000';
      ctx.fillRect(x - s - 2, y - s - 2, 2 * s + 4, 2 * s + 4);
      ctx.fillStyle = n ? '#fff' : r.dl.mau;
      ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
      if (n) { ctx.fillStyle = MAU_NGUOI[r.nguoi]!; ctx.fillRect(x - s + 3, y - s + 3, 2 * s - 6, 2 * s - 6); }
    }
  }
  private minX: [number, number, number] | null = null;

  // ─── Bảng hướng dẫn trước khi đua ───

  /** Mỗi người một bảng đè lên vạch xuất phát; san[p] = người p đã bấm A */
  veHuongDan(ctx: Ctx, d: DuaNgua, W: number, H: number, t: number, san: boolean[]): void {
    const xem = nguaTheoBen(d), hai = xem.length > 1, w = hai ? (W - GIUA_W) / 2 : W - GIUA_W;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(0, 0, W, H);
    xem.forEach((r, i) => {
      const x0 = i ? W - w : 0, bw = Math.min(620, w - 30), bx = x0 + (w - bw) / 2, bh = Math.min(H - 24, 590), by = (H - bh) / 2 + 8, dl = r.dl, tx = bx + 24, rong = bw - 48, cx = bx + bw / 2;
      ctx.fillStyle = 'rgba(14,18,32,0.94)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.lineWidth = 5;
      ctx.strokeStyle = dl.mau;
      ctx.strokeRect(bx, by, bw, bh);
      let y = by + 36;
      this.chuVua(ctx, `🐎 ${dl.ten} · ${dl.loai}`, cx, y, 38, dl.mau2, rong);
      y += 32;
      this.chuVua(ctx, dl.mo, cx, y, 22, '#ffffff', rong);
      y += 34;
      // 4 chỉ số, mỗi chỉ số 5 ô
      ([['Tốc độ', dl.toc], ['Tăng tốc', dl.tang], ['Sức bền', dl.ben], ['Khéo', dl.kheo]] as const).forEach(([ten, n], q) => {
        const qx = tx + (q % 2) * (rong / 2), qy = y + Math.floor(q / 2) * 28;
        this.chu(ctx, ten, qx, qy, 21, '#c9d3ea', 'left');
        for (let j = 0; j < 5; j++) { ctx.fillStyle = j < n ? dl.mau : '#39415a'; ctx.fillRect(qx + rong * 0.18 + j * rong * 0.052, qy - 9, rong * 0.042, 18); }
      });
      y += 72;
      const dong = (nut: string, mau: string, text: string) => {
        ctx.fillStyle = mau;
        ctx.fillRect(tx, y - 16, 48, 32);
        this.chu(ctx, nut, tx + 24, y + 1, 23, '#ffffff');
        this.chuVua(ctx, text, tx + 62, y, 23, '#ffffff', rong - 62, 'left');
        y += 40;
      };
      dong('◀ ▶', '#4a5370', 'Lái ngựa tự do khắp mặt đường');
      dong('▲ ▼', '#4a5370', 'Phi nhanh · ghì cương chậm lại');
      dong('A', '#3f9a4a', 'Giữ: nước rút (tốn sức bền)');
      dong('X', '#2f78c4', 'Nhảy qua rào, thân cây, khe băng');
      dong('B', '#c23a3a', 'Giữ: ôm cua gấp');
      this.chuVua(ctx, '🧭 Cổng gỗ: có thể là đường tắt, đường vòng hoặc đường cụt', cx, y - 4, 21, '#7fd6ff', rong);
      y += 24;
      DS_VP.forEach((l, q) => this.chuVua(ctx, `${VP[l].icon} ${VP[l].ten}: ${VP[l].mo}`, tx, y + q * 25, 20, VP[l].mau, rong, 'left'));
      const yA = by + bh - 30;
      if (san[r.nguoi]) this.chuVua(ctx, hai ? '✔ SẴN SÀNG · CHỜ ĐỒNG ĐỘI' : '✔ SẴN SÀNG', cx, yA, 28, '#7dff7d', rong);
      else this.chuVua(ctx, 'Nhấn A để bắt đầu đua', cx, yA, 30 + 2 * Math.sin(t * 5), '#ffffff', rong);
    });
  }

  // ─── Thanh đen bên ───

  /** Chân dung con ngựa đang cưỡi (gốc = chân ngựa), đúng màu lông và yên như trong cảnh 3D */
  veChanDung(ctx: Ctx, r: TayDua): void {
    const [long, bom] = NGUA_LONG[r.ki]!;
    veHop(ctx, truc(0.45), hopNgua(long, bom, r.dl.mau, r.pha, r.nga > 0 ? 0 : Math.min(1, r.v / 700), r.nhay > 0), 0.72, null, false);
  }

  /** Hạng và 3 nút A / X / B (nút đang có tác dụng thì sáng), từ dưới lên */
  veThanhBen(ctx: Ctx, r: TayDua, xt: number, H: number, rr: number, nutTrai: boolean): void {
    const nut = [
      { icon: '💨', chu: 'A', mau: '#3f9a4a', on: r.rut, mo: r.met || r.suc <= 0 }, { icon: '🐎', chu: 'X', mau: '#2f78c4', on: r.nhay > 0, mo: r.nhayHoi > 0 && r.nhay <= 0 }, { icon: '↪️', chu: 'B', mau: '#c23a3a', on: r.ghi, mo: false },
    ];
    nut.forEach((n, i) => {
      const y = H - 50 - i * 70;
      ctx.save();
      ctx.globalAlpha = n.mo ? 0.35 : 1;
      ctx.fillStyle = n.on ? '#ffffff' : n.mau;
      ctx.fillRect(xt - rr - 3, y - rr - 3, 2 * rr + 6, 2 * rr + 6);
      ctx.fillStyle = n.on ? n.mau : '#0d1420';
      ctx.fillRect(xt - rr, y - rr, 2 * rr, 2 * rr);
      ctx.font = `${Math.round(rr * 1.1)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      if (n.chu === 'X') {
        // Nhảy: ngựa trên cung nhảy qua rào
        ctx.fillText(n.icon, xt, y - 5);
        ctx.fillRect(xt - rr * 0.6, y + rr * 0.55, rr * 1.2, 4);
        ctx.fillRect(xt - rr * 0.45, y + rr * 0.55, 4, rr * 0.35);
        ctx.fillRect(xt + rr * 0.4, y + rr * 0.55, 4, rr * 0.35);
      } else ctx.fillText(n.icon, xt, y + 2);
      this.chu(ctx, n.chu, xt + (nutTrai ? -1 : 1) * rr * 0.9, y - rr * 0.85, 17, '#ffffff');
      ctx.restore();
    });
    this.chu(ctx, `${r.hang}/6`, xt, H - 50 - 3 * 70 + 6, 30, r.hang === 1 ? '#ffd23f' : '#ffffff');
  }
}

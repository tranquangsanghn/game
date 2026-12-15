// Vẽ Đảo Sinh Tồn (Canvas 2D): chơi 2 người thì màn hình chia đôi dọc (Mabu trái, Zinbu phải), mỗi nửa một camera bám người đó;
// chơi 1 người thì cả màn hình. Chỉ đọc dữ liệu của SinhTon, không đổi trạng thái. Chỉ vẽ vật nằm trong khung nhìn của từng nửa.
// Gọi từ VeCanvas.ve() thay cho thế giới khi đang ở Đảo Sinh Tồn (xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md).
import { hyp } from './toan';
import {
  SUNG, MAU_HIEM, ST_TG, ST_HP, VIEN_DAO, KHU, CUU_T, YTE_T, DU_T, THINH_T, banDoSt, nhaChua, trenDaoSt, trongBui,
  type SinhTon, type Linh, type LoaiBot, type DoSt, type LoaiSung,
} from './sinh-ton';

const TAU = Math.PI * 2;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** Khe đen giữa hai nửa màn hình */
const GIUA_W = 10;
/** Màu người chơi: P1 xanh, P2 đỏ */
const MAU_NGUOI = ['#4da3ff', '#ff5a5a'];
/** Bản đồ nhỏ góc trên phải mỗi nửa (px màn hình) */
const BD_CO = 190;
/** Chân nhân vật: hình nâng lên ngang ngực để vẽ súng / đạn */
const NGUC = 50;

/** Vẽ hình người chơi p (sprite của bộ vẽ chính), chân ở gốc toạ độ, cao ~ CAO_NV đơn vị */
export type VeNvSt = (ctx: CanvasRenderingContext2D, p: number, dang: 'dung' | 'chay' | 'nam' | 'roi', t: number, lat: boolean) => void;
/** Vẽ hình bot theo loại, chân ở gốc toạ độ */
export type VeBotSt = (ctx: CanvasRenderingContext2D, loai: LoaiBot, dang: 'dung' | 'chay' | 'nam', t: number, lat: boolean) => void;
/** Vẽ máy bay (tâm ở gốc; sprite quay phải, lat = bay sang trái) */
export type VeMbSt = (ctx: CanvasRenderingContext2D, lat: boolean) => void;

export class VeSinhTon {
  // Khung nhìn của nửa đang vẽ (toạ độ thế giới)
  private vx0 = 0; private vy0 = 0; private vx1 = 0; private vy1 = 0;
  private banDoAnh: HTMLCanvasElement | null = null;
  private dao: Path2D | null = null;
  private co: Path2D | null = null;

  private trong(x: number, y: number, le: number): boolean {
    return x > this.vx0 - le && x < this.vx1 + le && y > this.vy0 - le && y < this.vy1 + le;
  }

  /** Người (Linh) camera của nửa p đang bám: chính người đó, chết rồi thì đồng đội còn sống */
  private nguoiXem(st: SinhTon, p: number): Linh | undefined {
    const l = st.nv(p);
    if (l && l.trang !== 'chet') return l;
    return st.linh.find((o) => o.p >= 0 && o.trang !== 'chet') ?? l;
  }

  ve(ctx: CanvasRenderingContext2D, st: SinhTon, W: number, H: number, t: number, veNv: VeNvSt, veBot: VeBotSt, veMb: VeMbSt): void {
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
      this.veNua(ctx, st, p, w, H, t, veNv, veBot, veMb, hai ? i : -1);
      ctx.restore();
    });
    if (hai) {
      ctx.fillStyle = '#000';
      ctx.fillRect(w, 0, GIUA_W, H);
    }
  }

  /** ben: nửa trái 0 / phải 1, chơi 1 người -1 (để chữ góc trên không bị nửa vòng tròn avatar giữa thanh đen che) */
  private veNua(ctx: CanvasRenderingContext2D, st: SinhTon, p: number, w: number, H: number, t: number, veNv: VeNvSt, veBot: VeBotSt, veMb: VeMbSt, ben: number): void {
    const xem = this.nguoiXem(st, p);
    const toi = st.nv(p);
    if (!xem || !toi) return;
    // Trên máy bay / đang rơi dù thì lùi camera xa để chọn chỗ đáp
    let k = Math.max(0.36, Math.min(0.6, w / 1500));
    if (xem.trang === 'may') k *= 0.42;
    else if (xem.trang === 'du') k *= 0.5 + 0.5 * (1 - xem.duT / DU_T);
    const cx = xem.x, cy = xem.y - NGUC;
    this.vx0 = cx - w / 2 / k; this.vx1 = cx + w / 2 / k;
    this.vy0 = cy - H / 2 / k; this.vy1 = cy + H / 2 / k;
    ctx.save();
    ctx.translate(w / 2, H / 2);
    ctx.scale(k, k);
    ctx.translate(-cx, -cy);
    this.veNen(ctx, t);
    this.veVat(ctx, st, toi, xem, t, veNv, veBot);
    this.veBo(ctx, st);
    if (!st.mb.xong) {
      const mx = st.mb.x1 + (st.mb.x2 - st.mb.x1) * st.mb.k, my = st.mb.y1 + (st.mb.y2 - st.mb.y1) * st.mb.k;
      ctx.save();
      ctx.translate(mx, my - 300);
      ctx.scale(2.2, 2.2);
      veMb(ctx, st.mb.x2 < st.mb.x1);
      ctx.restore();
    }
    // Số sát thương / đồ vừa nhặt (chỉ người đó thấy)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (const s of st.so) {
      if (s.xem !== p || !this.trong(s.x, s.y, 200)) continue;
      ctx.globalAlpha = Math.min(1, 2 * (0.9 - s.t));
      ctx.font = `900 ${Math.round(44 / Math.max(0.6, k * 1.6))}px ${FONT}`;
      ctx.lineWidth = 8;
      ctx.strokeStyle = 'rgba(0,0,0,0.8)';
      ctx.strokeText(s.text, s.x, s.y);
      ctx.fillStyle = s.mau;
      ctx.fillText(s.text, s.x, s.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    this.veHudNua(ctx, st, p, toi, xem, w, H, t, ben);
  }

  // ─── Nền: biển, đảo, cỏ, đường ───

  private veNen(ctx: CanvasRenderingContext2D, t: number): void {
    const bd = banDoSt();
    ctx.fillStyle = '#1f6f9e';
    ctx.fillRect(this.vx0, this.vy0, this.vx1 - this.vx0, this.vy1 - this.vy0);
    // Sóng nhẹ (lưới cố định trong khung nhìn)
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 10;
    const O = 420;
    for (let j = Math.floor(this.vy0 / O); j <= Math.floor(this.vy1 / O); j++) {
      for (let i = Math.floor(this.vx0 / O); i <= Math.floor(this.vx1 / O); i++) {
        const x = i * O + ((j * 97) % 200), y = j * O + Math.sin(t * 1.2 + i + j) * 20;
        if (trenDaoSt(x, y, -200)) continue;
        ctx.beginPath();
        ctx.arc(x, y, 60, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    }
    if (!this.dao) {
      this.dao = new Path2D();
      this.co = new Path2D();
      VIEN_DAO.forEach((d, i) => {
        const ox = d.x - ST_TG / 2, oy = d.y - ST_TG / 2, r = hyp(ox, oy);
        const kk = (r - 230) / r;
        if (i) { this.dao!.lineTo(d.x, d.y); this.co!.lineTo(ST_TG / 2 + ox * kk, ST_TG / 2 + oy * kk); }
        else { this.dao!.moveTo(d.x, d.y); this.co!.moveTo(ST_TG / 2 + ox * kk, ST_TG / 2 + oy * kk); }
      });
      this.dao.closePath();
      this.co!.closePath();
    }
    ctx.fillStyle = '#9fd2df';
    ctx.lineWidth = 60;
    ctx.strokeStyle = 'rgba(190,235,245,0.55)';
    ctx.stroke(this.dao);
    ctx.fillStyle = '#e3cb8e';
    ctx.fill(this.dao);
    ctx.fillStyle = '#6aa84f';
    ctx.fill(this.co!);
    // Đốm cỏ (lưới cố định)
    const G = 260;
    ctx.fillStyle = '#5c9a44';
    for (let j = Math.floor(this.vy0 / G); j <= Math.floor(this.vy1 / G); j++) {
      for (let i = Math.floor(this.vx0 / G); i <= Math.floor(this.vx1 / G); i++) {
        const h = ((i * 73856093) ^ (j * 19349663)) >>> 0;
        const x = i * G + (h % G), y = j * G + ((h >>> 8) % G);
        if (!trenDaoSt(x, y, 280)) continue;
        ctx.beginPath();
        ctx.ellipse(x, y, 34, 14, 0, 0, TAU);
        ctx.fill();
      }
    }
    for (const s of bd.san) {
      if (!this.trongHop(s.x, s.y, s.w, s.h)) continue;
      ctx.fillStyle = s.mau;
      ctx.fillRect(s.x, s.y, s.w, s.h);
    }
    ctx.lineCap = 'round';
    for (const d of bd.duong) {
      ctx.strokeStyle = '#c9b07c';
      ctx.lineWidth = d.rong;
      ctx.beginPath();
      ctx.moveTo(d.x1, d.y1);
      ctx.lineTo(d.x2, d.y2);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    // Đường băng sân bay: vạch trắng
    const sb = KHU[0]!;
    if (this.trong(sb.x, sb.y + 500, 1600)) {
      ctx.fillStyle = '#f2f2f2';
      for (let x = sb.x - 1300; x < sb.x + 1300; x += 260) ctx.fillRect(x, sb.y + 505, 150, 20);
    }
  }

  private trongHop(x: number, y: number, w: number, h: number): boolean {
    return x < this.vx1 && x + w > this.vx0 && y < this.vy1 && y + h > this.vy0;
  }

  // ─── Vật, người, đạn ───

  private veVat(ctx: CanvasRenderingContext2D, st: SinhTon, toi: Linh, xem: Linh, t: number, veNv: VeNvSt, veBot: VeBotSt): void {
    const bd = banDoSt();
    const nhaXem = xem.trang === 'dat' || xem.trang === 'guc' ? nhaChua(xem.x, xem.y) : -1;
    // Sàn nhà
    for (const n of bd.nha) {
      if (!this.trongHop(n.x, n.y, n.w, n.h)) continue;
      ctx.fillStyle = '#a98258';
      ctx.fillRect(n.x, n.y, n.w, n.h);
      ctx.strokeStyle = 'rgba(80,50,25,0.35)';
      ctx.lineWidth = 4;
      for (let y = n.y + 40; y < n.y + n.h; y += 40) { ctx.beginPath(); ctx.moveTo(n.x, y); ctx.lineTo(n.x + n.w, y); ctx.stroke(); }
    }
    // Đồ trên đất
    for (const d of st.do) if (this.trong(d.x, d.y, 80)) this.veDo(ctx, d, t);
    // Hòm tiếp tế: khói đỏ đánh dấu chỗ rơi
    for (const h of st.thinh) {
      if (h.mo || !this.trong(h.x, h.y, 400)) continue;
      ctx.fillStyle = `rgba(255,60,60,${0.25 + 0.15 * Math.sin(t * 5)})`;
      ctx.beginPath();
      ctx.arc(h.x, h.y, 120, 0, TAU);
      ctx.fill();
    }
    // Tường, thùng
    for (const h of bd.tuong) {
      if (!this.trongHop(h.x, h.y, h.w, h.h)) continue;
      const thung = h.w === 90 && h.h === 90;
      ctx.fillStyle = thung ? '#9a6a35' : '#5b4a3d';
      ctx.fillRect(h.x, h.y, h.w, h.h);
      ctx.strokeStyle = thung ? '#6b4520' : '#3a2e25';
      ctx.lineWidth = 6;
      ctx.strokeRect(h.x + 3, h.y + 3, h.w - 6, h.h - 6);
      if (thung) { ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + h.w, h.y + h.h); ctx.moveTo(h.x + h.w, h.y); ctx.lineTo(h.x, h.y + h.h); ctx.stroke(); }
    }
    // Đá, thân cây, tháp radar
    for (const o of bd.tron) {
      if (!this.trong(o.x, o.y, o.r + 40)) continue;
      if (o.loai === 'da') {
        ctx.fillStyle = '#8b8d90';
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, TAU); ctx.fill();
        ctx.fillStyle = '#a9abaf';
        ctx.beginPath(); ctx.arc(o.x - o.r * 0.25, o.y - o.r * 0.25, o.r * 0.6, 0, TAU); ctx.fill();
      } else if (o.loai === 'thap') {
        ctx.fillStyle = '#6b6f75';
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#d0d4d8'; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x, o.y - 420); ctx.stroke();
        ctx.save();
        ctx.translate(o.x, o.y - 420);
        ctx.rotate(t * 1.5);
        ctx.fillStyle = '#e0e4e8';
        ctx.fillRect(-120, -14, 240, 28);
        ctx.restore();
      } else {
        ctx.fillStyle = '#6b4a2b';
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, TAU); ctx.fill();
      }
    }
    // Người (xếp theo y)
    const nguoi = st.linh.filter((l) => l.trang !== 'chet' && l.trang !== 'may' && this.trong(l.x, l.y, 400));
    nguoi.sort((a, b) => a.y - b.y);
    for (const l of nguoi) this.veLinh(ctx, st, l, toi, t, veNv, veBot);
    // Xác (mờ dần)
    for (const h of st.hu) if (this.trong(h.x, h.y, 200)) this.veHieuUng(ctx, h.x, h.y, h.t, h.loai);
    // Đạn: vệt sáng
    ctx.lineCap = 'round';
    for (const d of st.dan) {
      if (!this.trong(d.x, d.y, 300)) continue;
      const v = hyp(d.vx, d.vy) || 1;
      ctx.strokeStyle = d.mau;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(d.x - (d.vx / v) * d.dai * 4, d.y - NGUC - (d.vy / v) * d.dai * 4);
      ctx.lineTo(d.x, d.y - NGUC);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    // Bụi rậm (che người núp bên trong)
    for (const b of bd.bui) {
      if (!this.trong(b.x, b.y, b.r + 40)) continue;
      const trongDo = hyp(xem.x - b.x, xem.y - b.y) < b.r;
      ctx.globalAlpha = trongDo ? 0.55 : 0.95;
      ctx.fillStyle = '#3f7d34';
      ctx.beginPath(); ctx.arc(b.x, b.y - 20, b.r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#4f9440';
      ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - 40, b.r * 0.55, 0, TAU); ctx.arc(b.x + b.r * 0.35, b.y - 30, b.r * 0.5, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Tán cây (đứng dưới thì mờ đi)
    for (const o of bd.tron) {
      if (o.loai !== 'cay' || !this.trong(o.x, o.y - 120, 200)) continue;
      ctx.globalAlpha = hyp(xem.x - o.x, xem.y - o.y) < 170 ? 0.4 : 0.95;
      ctx.fillStyle = '#2f6b2a';
      ctx.beginPath(); ctx.arc(o.x, o.y - 110, 130, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3d8635';
      ctx.beginPath(); ctx.arc(o.x - 30, o.y - 140, 80, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Mái nhà (người xem đang ở trong nhà nào thì mái nhà đó trong suốt)
    bd.nha.forEach((n, i) => {
      if (!this.trongHop(n.x, n.y - 60, n.w, n.h + 60)) return;
      ctx.globalAlpha = i === nhaXem ? 0.12 : 1;
      ctx.fillStyle = n.mai;
      ctx.fillRect(n.x - 20, n.y - 50, n.w + 40, n.h + 40);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(n.x - 20, n.y - 50 + (n.h + 40) / 2, n.w + 40, (n.h + 40) / 2);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 6;
      ctx.strokeRect(n.x - 20, n.y - 50, n.w + 40, n.h + 40);
    });
    ctx.globalAlpha = 1;
    // Tên khu (chữ to trên đất)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 120px ${FONT}`;
    ctx.lineJoin = 'round';
    for (const k of KHU) {
      if (!this.trong(k.x, k.y, 900)) continue;
      ctx.lineWidth = 16;
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.strokeText(k.ten, k.x, k.y - 1300);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText(k.ten, k.x, k.y - 1300);
    }
    // Hòm tiếp tế đang rơi
    for (const h of st.thinh) {
      if (h.mo || !this.trong(h.x, h.y, 1200)) continue;
      const z = (h.t / THINH_T) * 1100;
      ctx.save();
      ctx.translate(h.x, h.y - z);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(0, -240, 170, 90, 0, Math.PI, TAU); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-160, -240); ctx.lineTo(-40, -60); ctx.moveTo(160, -240); ctx.lineTo(40, -60); ctx.stroke();
      ctx.fillStyle = '#d33';
      ctx.fillRect(-60, -60, 120, 110);
      ctx.fillStyle = '#ffd23f';
      ctx.fillRect(-60, -15, 120, 18);
      ctx.restore();
    }
  }

  private veDo(ctx: CanvasRenderingContext2D, d: DoSt, t: number): void {
    const nho = Math.sin(t * 3 + d.id) * 8;
    ctx.save();
    ctx.translate(d.x, d.y - 20 + nho);
    if (d.loai === 'sung') {
      const s = SUNG[d.sung!];
      ctx.fillStyle = MAU_HIEM[s.hiem]!;
      ctx.globalAlpha = 0.35;
      ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
      this.veHinhSung(ctx, d.sung!, 1.3);
    } else if (d.loai === 'giap') {
      ctx.fillStyle = 'rgba(90,170,255,0.35)';
      ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
      this.veAo(ctx, d.cap ?? 1);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(0, 0, 55, 0, TAU); ctx.fill();
      this.veYte(ctx);
    }
    ctx.restore();
  }

  /** Hình súng nằm ngang (quay phải), gốc ở báng */
  private veHinhSung(ctx: CanvasRenderingContext2D, loai: LoaiSung, k: number): void {
    const s = SUNG[loai];
    const dai = s.dai * k;
    ctx.save();
    ctx.translate(-dai / 2, 0);
    ctx.fillStyle = '#2a2d31';
    ctx.fillRect(0, -10 * k, dai, 16 * k);
    ctx.fillRect(dai * 0.15, 4 * k, 14 * k, 22 * k);
    if (loai !== 'luc') ctx.fillRect(dai * 0.45, 4 * k, 12 * k, 18 * k);
    if (loai === 'tia') { ctx.fillStyle = '#111'; ctx.fillRect(dai * 0.35, -24 * k, dai * 0.3, 12 * k); }
    ctx.fillStyle = MAU_HIEM[s.hiem]!;
    ctx.fillRect(dai * 0.05, -6 * k, dai * 0.35, 6 * k);
    ctx.restore();
  }
  private veAo(ctx: CanvasRenderingContext2D, cap: number): void {
    ctx.fillStyle = ['#888', '#9fb5c8', '#4d8fd6', '#b06cf2'][cap] ?? '#888';
    ctx.beginPath();
    ctx.moveTo(-34, -30); ctx.lineTo(-14, -36); ctx.lineTo(0, -24); ctx.lineTo(14, -36); ctx.lineTo(34, -30); ctx.lineTo(30, 34); ctx.lineTo(-30, 34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1b2a3a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `900 30px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${cap}`, 0, 6);
  }
  private veYte(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#fafafa';
    ctx.fillRect(-32, -26, 64, 52);
    ctx.strokeStyle = '#888'; ctx.lineWidth = 3; ctx.strokeRect(-32, -26, 64, 52);
    ctx.fillStyle = '#e53935';
    ctx.fillRect(-7, -18, 14, 36);
    ctx.fillRect(-18, -7, 36, 14);
  }

  private veLinh(ctx: CanvasRenderingContext2D, st: SinhTon, l: Linh, toi: Linh, t: number, veNv: VeNvSt, veBot: VeBotSt): void {
    const khuat = l.p < 0 && trongBui(l.x, l.y) && hyp(l.x - toi.x, l.y - toi.y) > 380;
    ctx.save();
    ctx.translate(l.x, l.y);
    if (khuat) ctx.globalAlpha = 0.3;
    if (l.trang === 'du') {
      // Đang rơi dù: bóng dưới đất, người ở trên cao to dần
      const z = (l.duT / DU_T) * 900;
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath(); ctx.ellipse(0, 0, 60, 24, 0, 0, TAU); ctx.fill();
      ctx.translate(0, -z);
      ctx.scale(1.4, 1.4);
      const mau = l.p >= 0 ? MAU_NGUOI[l.p]! : '#e8e8e8';
      ctx.fillStyle = mau;
      ctx.beginPath(); ctx.ellipse(0, -210, 130, 70, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.beginPath(); ctx.ellipse(-60, -215, 30, 50, 0, Math.PI, TAU); ctx.ellipse(60, -215, 30, 50, 0, Math.PI, TAU); ctx.fill();
      ctx.strokeStyle = '#eee'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-125, -210); ctx.lineTo(-10, -90); ctx.moveTo(125, -210); ctx.lineTo(10, -90); ctx.stroke();
      if (l.p >= 0) veNv(ctx, l.p, 'roi', t, l.lat); else veBot(ctx, l.loai as LoaiBot, 'dung', t, l.lat);
      ctx.restore();
      return;
    }
    if (l.trang === 'guc') {
      // Gục: nằm, vòng đỡ dậy
      veNv(ctx, l.p, 'nam', t, l.lat);
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(0, -40, 95, 0, TAU); ctx.stroke();
      ctx.strokeStyle = l.cuu > 0 ? '#5be36b' : '#ff4d4d';
      ctx.beginPath(); ctx.arc(0, -40, 95, -Math.PI / 2, -Math.PI / 2 + TAU * (l.cuu > 0 ? l.cuu : l.gucHp / 100)); ctx.stroke();
      ctx.restore();
      return;
    }
    // Bóng
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 0, 48, 18, 0, 0, TAU); ctx.fill();
    const s = st.sungDang(l);
    const sau = Math.sin(l.huong) < -0.2;
    if (sau && s) this.veSungTay(ctx, l, s.dai);
    const dang = l.di ? 'chay' : 'dung';
    if (l.p >= 0) veNv(ctx, l.p, dang, l.ph, l.lat); else veBot(ctx, l.loai as LoaiBot, dang, l.ph, l.lat);
    if (l.nhay > 0) {
      ctx.globalAlpha = (khuat ? 0.3 : 1) * 0.5;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(0, -55, 40, 55, 0, 0, TAU); ctx.fill();
      ctx.globalAlpha = khuat ? 0.3 : 1;
    }
    if (!sau && s) this.veSungTay(ctx, l, s.dai);
    // Hồi máu: vòng xanh
    if (l.dungYte > 0) {
      ctx.strokeStyle = '#5be36b';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(0, -55, 85, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - l.dungYte / YTE_T)); ctx.stroke();
    }
    // Thanh máu + tên: người chơi luôn hiện, bot chỉ khi vừa bị bắn
    if (l.p >= 0 || l.biBanT < 3) {
      const y = -150;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(-60, y, 120, 16);
      ctx.fillStyle = l.p >= 0 ? '#5be36b' : '#ff5a5a';
      ctx.fillRect(-58, y + 2, 116 * Math.max(0, l.hp / ST_HP), 12);
      if (l.giap > 0) { ctx.fillStyle = '#4da3ff'; ctx.fillRect(-58, y + 16, 116 * (l.giap / 3), 6); }
      ctx.font = `800 28px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.strokeText(l.ten, 0, y - 4);
      ctx.fillStyle = l.p >= 0 ? MAU_NGUOI[l.p]! : '#ffd0d0';
      ctx.fillText(l.ten, 0, y - 4);
    }
    ctx.restore();
  }

  /** Súng trên tay theo hướng ngắm, chớp lửa đầu nòng khi vừa bắn */
  private veSungTay(ctx: CanvasRenderingContext2D, l: Linh, dai: number): void {
    const sc = l.sung[l.cam] ?? l.sung[1 - l.cam];
    if (!sc) return;
    ctx.save();
    ctx.translate(0, -NGUC);
    ctx.rotate(l.huong);
    if (Math.cos(l.huong) < 0) ctx.scale(1, -1);
    ctx.translate(dai / 2 + 10, 0);
    this.veHinhSung(ctx, sc.loai, 1);
    if (l.chop > 0 && sc.dan >= 0) {
      ctx.fillStyle = '#ffe27a';
      ctx.beginPath();
      ctx.moveTo(dai / 2, -12); ctx.lineTo(dai / 2 + 46, 0); ctx.lineTo(dai / 2, 12);
      ctx.fill();
    }
    ctx.restore();
  }

  private veHieuUng(ctx: CanvasRenderingContext2D, x: number, y: number, t: number, loai: 'toe' | 'chet' | 'dat' | 'mau'): void {
    if (loai === 'toe') {
      ctx.fillStyle = `rgba(255,230,150,${1 - t / 0.35})`;
      ctx.beginPath(); ctx.arc(x, y - NGUC, 14 + t * 60, 0, TAU); ctx.fill();
    } else if (loai === 'mau') {
      ctx.fillStyle = `rgba(220,30,30,${1 - t / 0.5})`;
      for (let i = 0; i < 5; i++) {
        const g = i * 1.3;
        ctx.beginPath(); ctx.arc(x + Math.cos(g) * t * 140, y - NGUC + Math.sin(g) * t * 140, 9, 0, TAU); ctx.fill();
      }
    } else if (loai === 'chet') {
      ctx.fillStyle = `rgba(200,200,200,${0.7 * (1 - t / 0.9)})`;
      for (let i = 0; i < 7; i++) {
        const g = i * 0.9;
        ctx.beginPath(); ctx.arc(x + Math.cos(g) * t * 180, y - 60 + Math.sin(g) * t * 120, 40 + t * 40, 0, TAU); ctx.fill();
      }
    } else {
      ctx.strokeStyle = `rgba(230,210,160,${1 - t / 0.35})`;
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.ellipse(x, y, 60 + t * 300, 24 + t * 120, 0, 0, TAU); ctx.stroke();
    }
  }

  // ─── Vòng bo ───

  private veBo(ctx: CanvasRenderingContext2D, st: SinhTon): void {
    const b = st.bo;
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.vx0 - 10, this.vy0 - 10, this.vx1 - this.vx0 + 20, this.vy1 - this.vy0 + 20);
    ctx.arc(b.x, b.y, Math.max(1, b.r), 0, TAU, true);
    ctx.fillStyle = 'rgba(140,40,220,0.3)';
    ctx.fill('evenodd');
    ctx.strokeStyle = '#d58bff';
    ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(1, b.r), 0, TAU); ctx.stroke();
    if (!b.xong) {
      ctx.setLineDash([60, 45]);
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.arc(b.x1, b.y1, Math.max(1, b.r1), 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // ─── HUD mỗi nửa (toạ độ màn hình của nửa đó) ───

  private chu(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, co: number, mau: string, canh: CanvasTextAlign = 'center'): void {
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

  private veHudNua(ctx: CanvasRenderingContext2D, st: SinhTon, p: number, toi: Linh, xem: Linh, w: number, H: number, t: number, ben: number): void {
    // Nửa trái: bản đồ nhỏ góc trên trái, chữ bên phải nó; nửa phải / 1 người: bản đồ góc trên phải, chữ bên trái (nửa phải lùi khỏi avatar)
    const bdX = ben === 0 ? 12 : w - BD_CO - 12;
    const L = ben === 0 ? BD_CO + 28 : ben === 1 ? 110 : 16;
    this.veBanDo(ctx, st, p, bdX, 12, t);
    // Góc trên trái: số người còn sống, số hạ, đồng hồ bo
    const bc = st.boCon();
    const mm = (g: number) => `${Math.floor(Math.max(0, g) / 60)}:${String(Math.floor(Math.max(0, g) % 60)).padStart(2, '0')}`;
    this.chu(ctx, `👥 Còn ${st.conSong}   ☠ ${toi.ha}`, L, 26, 24, '#fff', 'left');
    if (!st.bo.xong) this.chu(ctx, bc.co ? `⚠ BO ĐANG CO ${mm(bc.giay)}` : `⏱ Bo co sau ${mm(bc.giay)}`, L, 58, 20, bc.co ? '#ff9de2' : '#d9b3ff', 'left');
    // Tin hạ gục
    st.tin.forEach((x, i) => {
      ctx.globalAlpha = Math.min(1, (6 - x.t) / 1);
      this.chu(ctx, x.text, L, 92 + i * 24, 16, x.ta ? '#ffe27a' : '#e8e8e8', 'left');
    });
    ctx.globalAlpha = 1;
    // Ngoài bo
    if ((toi.trang === 'dat' || toi.trang === 'guc') && st.ngoaiBo(toi.x, toi.y)) {
      ctx.fillStyle = `rgba(150,40,220,${0.18 + 0.1 * Math.sin(t * 6)})`;
      ctx.fillRect(0, 0, w, H);
      this.chu(ctx, '⚠ NGOÀI BO! CHẠY VÀO VÒNG TRẮNG', w / 2, 150, 28, '#ff9de2');
    }
    // Bị bắn: viền đỏ + vạch chỉ hướng kẻ bắn
    if (toi.biBanT < 1 && toi.trang !== 'chet') {
      const a = toi.biBanTu;
      ctx.save();
      ctx.translate(w / 2, H / 2);
      ctx.strokeStyle = `rgba(255,40,40,${0.8 * (1 - toi.biBanT)})`;
      ctx.lineWidth = 16;
      ctx.beginPath(); ctx.arc(0, 0, Math.min(w, H) * 0.32, a - 0.35, a + 0.35); ctx.stroke();
      ctx.restore();
    }
    if (toi.biBanT < 0.25) {
      ctx.strokeStyle = `rgba(255,0,0,${0.5 * (1 - toi.biBanT / 0.25)})`;
      ctx.lineWidth = 30;
      ctx.strokeRect(0, 0, w, H);
    }
    // Giữa dưới: súng đang cầm + đạn; hồi máu; nạp đạn
    if (toi.trang === 'dat') {
      const sc = toi.sung[toi.cam] ?? toi.sung[1 - toi.cam];
      if (sc) {
        const dl = SUNG[sc.loai];
        this.chu(ctx, `${dl.ten}   ${toi.nap > 0 ? 'đang nạp…' : `${sc.dan} / ${dl.bang}`}`, w / 2, H - 34, 24, MAU_HIEM[dl.hiem]!);
        if (toi.nap > 0) {
          ctx.fillStyle = 'rgba(0,0,0,0.6)';
          ctx.fillRect(w / 2 - 100, H - 70, 200, 10);
          ctx.fillStyle = '#ffe27a';
          ctx.fillRect(w / 2 - 100, H - 70, 200 * (1 - toi.nap / dl.nap), 10);
        }
      } else this.chu(ctx, '👊 Tay không: đi qua súng để nhặt', w / 2, H - 34, 22, '#fff');
      if (toi.dungYte > 0) this.chu(ctx, `➕ Đang hồi máu ${Math.ceil(toi.dungYte * 10) / 10}s`, w / 2, H - 90, 22, '#5be36b');
      // Đang đỡ đồng đội
      const g = st.linh.find((o) => o.p >= 0 && o.trang === 'guc' && o.cuu > 0 && hyp(o.x - toi.x, o.y - toi.y) < 200);
      if (g) this.chu(ctx, `🤝 Đang đỡ ${g.ten} dậy ${Math.round(g.cuu * 100)}%  (${Math.ceil((1 - g.cuu) * CUU_T)}s)`, w / 2, H / 2 + 140, 24, '#5be36b');
    }
    // Trạng thái lớn giữa màn hình
    if (toi.trang === 'may') {
      this.chu(ctx, '✈ BẤM A ĐỂ NHẢY DÙ', w / 2, H / 2 + 160, 40, '#ffe27a');
      this.chu(ctx, `Máy bay đã bay ${Math.round(st.mb.k * 100)}%`, w / 2, H / 2 + 205, 20, '#fff');
    } else if (toi.trang === 'guc') {
      this.chu(ctx, `🆘 BẠN BỊ GỤC: ĐỢI ĐỒNG ĐỘI ĐỠ DẬY (${Math.ceil(toi.gucHp)})`, w / 2, H / 2 + 150, 26, '#ff6b6b');
    } else if (toi.trang === 'chet') {
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(0, H / 2 + 110, w, 90);
      this.chu(ctx, `☠ BẠN ĐÃ BỊ HẠ · HẠNG #${toi.hang}`, w / 2, H / 2 + 140, 32, '#ff6b6b');
      if (xem !== toi) this.chu(ctx, `Đang xem ${xem.ten} chiến đấu`, w / 2, H / 2 + 178, 20, '#fff');
    }
    const bao = st.bao[p];
    if (bao && bao.t > 0) {
      ctx.globalAlpha = Math.min(1, bao.t);
      this.chu(ctx, bao.text, w / 2, 140, Math.min(30, w / 26), '#ffe27a');
      ctx.globalAlpha = 1;
    }
    // Kết quả trận
    if (st.ketQua !== 'chua') {
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(0, H / 2 - 110, w, 220);
      if (st.ketQua === 'thang') {
        this.chu(ctx, '🏆 SỐNG SÓT CUỐI CÙNG!', w / 2, H / 2 - 40, Math.min(56, w / 14), '#ffd23f');
        this.chu(ctx, `Hạng #1 · Hạ ${toi.ha} · Nhận ngọc rồng 7 sao!`, w / 2, H / 2 + 30, 26, '#fff');
      } else {
        this.chu(ctx, `HẠNG #${st.hangDoi}`, w / 2, H / 2 - 40, Math.min(60, w / 12), '#ff8a65');
        this.chu(ctx, `Hạ ${toi.ha} · Thua rồi, lần sau cố lên!`, w / 2, H / 2 + 30, 26, '#fff');
      }
    }
  }

  /** Bản đồ nhỏ: đảo (dựng sẵn thành ảnh), bo hiện tại / kế tiếp, đường máy bay, hòm tiếp tế, đồng đội */
  private veBanDo(ctx: CanvasRenderingContext2D, st: SinhTon, p: number, x: number, y: number, t: number): void {
    const S = BD_CO, f = S / ST_TG;
    if (!this.banDoAnh) {
      const c = document.createElement('canvas');
      c.width = S * 2; c.height = S * 2;
      const g = c.getContext('2d')!;
      g.scale(2 * f, 2 * f);
      g.fillStyle = '#1f6f9e';
      g.fillRect(0, 0, ST_TG, ST_TG);
      g.beginPath();
      VIEN_DAO.forEach((d, i) => (i ? g.lineTo(d.x, d.y) : g.moveTo(d.x, d.y)));
      g.closePath();
      g.fillStyle = '#6aa84f';
      g.fill();
      g.strokeStyle = '#e3cb8e';
      g.lineWidth = 200;
      g.stroke();
      g.strokeStyle = '#c9b07c';
      g.lineWidth = 120;
      for (const d of banDoSt().duong) { g.beginPath(); g.moveTo(d.x1, d.y1); g.lineTo(d.x2, d.y2); g.stroke(); }
      g.fillStyle = '#7a5a3a';
      for (const n of banDoSt().nha) g.fillRect(n.x, n.y, n.w, n.h);
      this.banDoAnh = c;
    }
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.drawImage(this.banDoAnh, x, y, S, S);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, S, S);
    ctx.beginPath();
    ctx.rect(x, y, S, S);
    ctx.clip();
    const b = st.bo;
    ctx.strokeStyle = '#d58bff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + b.x * f, y + b.y * f, Math.max(0.5, b.r * f), 0, TAU); ctx.stroke();
    if (!b.xong) {
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#fff';
      ctx.beginPath(); ctx.arc(x + b.x1 * f, y + b.y1 * f, Math.max(0.5, b.r1 * f), 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (!st.mb.xong) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x + st.mb.x1 * f, y + st.mb.y1 * f); ctx.lineTo(x + st.mb.x2 * f, y + st.mb.y2 * f); ctx.stroke();
      ctx.setLineDash([]);
      this.chu(ctx, '✈', x + (st.mb.x1 + (st.mb.x2 - st.mb.x1) * st.mb.k) * f, y + (st.mb.y1 + (st.mb.y2 - st.mb.y1) * st.mb.k) * f, 16, '#fff');
    }
    for (const h of st.thinh) {
      if (h.mo) continue;
      ctx.fillStyle = Math.floor(t * 4) % 2 ? '#ff3b3b' : '#ffd23f';
      ctx.fillRect(x + h.x * f - 4, y + h.y * f - 4, 8, 8);
    }
    for (const l of st.linh) {
      if (l.p < 0 || l.trang === 'chet') continue;
      ctx.fillStyle = MAU_NGUOI[l.p]!;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x + l.x * f, y + l.y * f, l.p === p ? 5 : 4, 0, TAU); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // ─── Thanh đen bên: máu, giáp, súng, hộp y tế (thay nút chiêu của Mabu / Zinbu) ───

  veThanhBen(ctx: CanvasRenderingContext2D, st: SinhTon, p: number, xt: number, H: number, r: number): void {
    const l = st.nv(p);
    if (!l) return;
    const mo = l.trang === 'chet' ? 0.35 : 1;
    ctx.save();
    ctx.globalAlpha = mo;
    // Nút từ dưới lên: A bắn (súng đang cầm) · Y súng thứ hai · X nạp đạn · B hộp y tế
    const nut = (i: number) => ({ x: xt, y: H - 50 - i * 72 });
    const tron = (x: number, y: number, sang: boolean, chu: string, mau: string) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
      ctx.fillStyle = '#0d1b12'; ctx.fill();
      ctx.strokeStyle = sang ? mau : '#555'; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = `900 14px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = mau;
      ctx.fillText(chu, x + r * 0.62, y - r * 0.62);
    };
    for (let i = 0; i < 2; i++) {
      const sc = l.sung[i === 0 ? l.cam : 1 - l.cam];
      const o = nut(i);
      tron(o.x, o.y, i === 0 && !!sc, i === 0 ? 'A' : 'Y', i === 0 ? '#5be36b' : '#ffd23f');
      ctx.save();
      ctx.translate(o.x, o.y - 4);
      if (sc) {
        ctx.globalAlpha = mo * (i === 0 ? 1 : 0.55);
        this.veHinhSung(ctx, sc.loai, (r * 1.5) / SUNG[sc.loai].dai);
        ctx.font = `800 12px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = MAU_HIEM[SUNG[sc.loai].hiem]!;
        ctx.fillText(`${sc.dan}/${SUNG[sc.loai].bang}`, 0, r * 0.55);
      } else if (i === 0) {
        ctx.font = `24px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👊', 0, 0);
      }
      ctx.restore();
    }
    const o2 = nut(2);
    tron(o2.x, o2.y, l.nap > 0, 'X', '#4da3ff');
    ctx.font = `22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText(l.nap > 0 ? '⏳' : '🔄', o2.x, o2.y);
    const o3 = nut(3);
    tron(o3.x, o3.y, l.dungYte > 0, 'B', '#ff5a5a');
    ctx.save();
    ctx.translate(o3.x, o3.y - 4);
    ctx.scale(0.5, 0.5);
    ctx.globalAlpha = mo * (l.yte > 0 ? 1 : 0.3);
    this.veYte(ctx);
    ctx.restore();
    ctx.font = `800 13px ${FONT}`;
    ctx.fillStyle = '#fff';
    ctx.fillText(`×${l.yte}`, o3.x, o3.y + r * 0.6);
    // Máu (bình), giáp, số hạ
    const ym = nut(4).y;
    const hp = l.trang === 'guc' ? l.gucHp : l.hp;
    ctx.beginPath(); ctx.arc(xt, ym, r * 0.95, 0, TAU);
    ctx.fillStyle = '#1a0d0d'; ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = l.trang === 'guc' ? '#ff8a3b' : '#ff3b3b';
    const cao = r * 1.9 * Math.max(0, Math.min(1, hp / ST_HP));
    ctx.fillRect(xt - r, ym + r * 0.95 - cao, r * 2, cao);
    ctx.restore();
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(xt, ym, r * 0.95, 0, TAU); ctx.stroke();
    this.chu(ctx, `${Math.ceil(hp)}`, xt, ym, 16, '#fff');
    this.chu(ctx, `🛡 ${l.giap}`, xt, ym - r - 16, 15, '#9fd4ff');
    this.chu(ctx, `☠ ${l.ha}`, xt, ym - r - 38, 15, '#ffe27a');
    ctx.restore();
  }
}

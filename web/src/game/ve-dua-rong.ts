// Vẽ map đua rồng (Canvas 2D): màn hình chia đôi dọc, mỗi nửa một camera bám rồng của một người chơi (P1 trái, P2 phải),
// giữa là thanh tiến trình hình con rồng. Chỉ đọc dữ liệu của DuaRong, không đổi trạng thái. Chỉ vẽ những gì nằm trong khung nhìn
// của từng nửa (lọc theo s). Gọi từ VeCanvas.ve() thay cho thế giới khi đang đua (xem mục "Nguyên tắc đua rồng" trong CLAUDE.md).
import {
  CHANG, DUONG_DAI, LW, SO_LUONG, TIM_MAX, HOI_SINH_LAN, VP_ICON, VP_TEN, VP_MO, TOC_CHET, VAY_MOI, DEM_NGUOC, BEN_BAO, BEN_DANH, LUA_BAO, LUA_PHUN,
  vungCua, viTriBanDo, nhipBen, nhipLua, tamDuong, xLuong, type ChuongNgai, type DuaRong, type Rong, type LoaiVp,
} from './dua-rong';
import { BAN_DO_W, BAN_DO_H } from './dua-rong-duong';
import type { KhungSprite } from './sprite';

const TAU = Math.PI * 2;
/** Rồng người chơi theo thứ tự tượng từ trái sang phải (ki = chỉ số tượng): tượng bên trái điều khiển nửa màn hình / thanh đen bên trái */
export const rongTheoBen = (d: DuaRong): Rong[] => d.rong.filter((r) => r.nguoi >= 0).sort((a, b) => a.ki - b.ki);
/**
 * Atlas rồng (tools/tao-atlas-rong.py từ ảnh người dùng gửi): 7 hàng = 6 rồng theo thứ tự RONG + đá xám (RONG_HANG_DA),
 * 15 khung nhìn từ trên xuống, đầu hướng lên, neo ở tâm thân: RONG_KHUNG.
 */
export const SP_RONG: KhungSprite = { atlas: 'assets/game/rong_atlas.webp', atlasW: 4800, atlasH: 1470, w: 320, h: 210, cot: 15, neoX: 160, neoY: 72 };
export const RONG_HANG_DA = 6;
/** Khung: bay thẳng (nhìn ngực, dùng cho tượng) · vỗ cánh bay lên · rẽ trái · rẽ phải */
export const RONG_KHUNG = { thang: [0, 1], vo: [2, 4, 3, 4], trai: [5, 6, 7, 8, 9], phai: [10, 11, 12, 13, 14] };
/** Vẽ một khung atlas rồng tại gốc toạ độ hiện tại (sprite của bộ vẽ chính) */
export type VeAnhRong = (ctx: CanvasRenderingContext2D, hang: number, khung: number) => void;
/** Vẽ một khung atlas của mê cung bom tại gốc toạ độ: 'quai' = SP_QUAI (chân ở gốc, quay mặt phải; lat = quay trái) · 'bom' = SP_BOM (tâm ở gốc) */
export type VeAnhMc = (ctx: CanvasRenderingContext2D, loai: 'quai' | 'bom', khung: number, lat: boolean) => void;
/** Bom giữa đường: khung quả bom nước (xanh, khác màu mặt đường tối) và các khung vụ nổ nước trong SP_BOM, độ phóng */
const BOM_KHUNG = 1;
const BOM_NO = [10, 11, 12, 13];
const BOM_TO = 1.05;
/** Rồng canh đích: sprite rồng đá phóng DAU_TO, tâm thân cách vạch đích DAU_Y về phía trước */
const DAU_TO = 7;
const DAU_Y = 600;
const BOM_NO_TO = 2.2;
/** Quái hai bên loại 'ran' vẽ bằng Khỉ đột của mê cung bom: khung atlas SP_QUAI (hàng 1) và độ phóng */
const KHI_KHUNG = { di: [10, 11], dam: 12, nap: 16 };
const KHI_TO = 0.85;
/** Bề rộng dải đen giữa hai nửa (bản đồ nhỏ) */
const GIUA_W = 220;
/** Bề rộng (điểm ảnh màn hình) mỗi cột mây của nền biển mây: mỗi cột một cụm mỗi hàng */
const MAY_COT = 250;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
/** Màu người chơi: P1 xanh, P2 đỏ */
export const MAU_NGUOI = ['#4da3ff', '#ff5a5a'];
/** Màu thân rồng theo vùng (Đuôi · Bụng · Lưng Vảy · Cổ · Đầu, mỗi vùng 2 chặng) và màu vảy */
const MAU_THAN = ['#2b3038', '#2d3039', '#2a3036', '#2f2c37', '#332a2e'];
const MAU_VAY = ['#343a44', '#363a45', '#333a42', '#393544', '#3e3337'];
/** Ảnh bản đồ rồng (tools/tao-anh-dua-rong.py) */
const ANH_BAN_DO = 'assets/game/dua_rong/ban_do.webp';
/** Biển mây trắng mờ ngoài thân rồng: ô lưới mây (đơn vị đường đua) và hệ số thị sai của 2 lớp mây */
const MAY_O = 360;
const MAY_LOP = [0.45, 0.8];
/** Bản đồ nhỏ trong dải đen giữa: lề hai bên, mép trên (dưới nửa vòng tròn avatar) và mép dưới (px màn hình) */
const BD_LE = 10;
const BD_TREN = 95;
const BD_DUOI = 20;
/** Bản đồ nhỏ kéo dài theo chiều dọc gấp chừng này (dài thêm 1/3, chỉ để nhìn đẹp) */
const BD_KEO = 4 / 3;
/** Nạp ảnh (bộ nạp của VeCanvas): null khi chưa nạp xong */
export type LayAnh = (url: string) => HTMLImageElement | null;
/** Vẽ nhân vật của người chơi p (Mabu / Zinbu…) đứng, chân ở gốc toạ độ, cao khoảng NV_CAO đơn vị (bộ vẽ chính cung cấp) */
export type VeNguoi = (ctx: CanvasRenderingContext2D, p: number) => void;
/** Chiều cao gần đúng của hình nhân vật do VeNguoi vẽ (để thu vừa vòng tròn trên bản đồ nhỏ) */
const NV_CAO = 64;
/** Bán kính vòng tròn hình nhân vật của người chơi trên bản đồ nhỏ (chấm rồng máy lái: 7) */
const BD_NV_R = 14;
/** Nút tay cầm của 3 skill và màu viền */
const NUT_SKILL = ['X', 'Y', 'B'];
const MAU_NUT = ['#4da3ff', '#ffd23f', '#ff5a5a'];
const MAU_VP: Record<LoaiVp, string> = { khien: '#6fd3ff', longKhi: '#7dffb0', hoaCau: '#ff7a2f', tim: '#ff4d6d', thienLoi: '#c38bff' };

/** Hash số nguyên → 0..1 (vị trí mây cố định theo ô) */
const bam = (n: number): number => {
  let x = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d);
  x ^= x >>> 15;
  return ((x >>> 0) % 10000) / 10000;
};

export class VeDuaRong {
  // Khung nhìn của nửa đang vẽ (đặt trong veNua)
  private camS = 0;
  private camX = 0;
  private k = 1;
  private sMin = 0;
  private sMax = 0;
  private veAnh: VeAnhRong = () => {};
  private veMc: VeAnhMc = () => {};
  private layAnh: LayAnh = () => null;
  private veNguoi: VeNguoi = () => {};

  /**
   * Vẽ cả màn đua vào khung 0..W × 0..H. veNgoc(ctx, x, y, k) vẽ viên ngọc 6 sao (sprite của bộ vẽ chính) tại toạ độ hiện tại.
   */
  ve(ctx: CanvasRenderingContext2D, d: DuaRong, W: number, H: number, t: number, veNgoc: (ctx: CanvasRenderingContext2D, x: number, y: number, k: number) => void, veAnh: VeAnhRong, layAnh: LayAnh, veNguoi: VeNguoi, veMc: VeAnhMc): void {
    this.veAnh = veAnh;
    this.veMc = veMc;
    this.layAnh = layAnh;
    this.veNguoi = veNguoi;
    const xem = rongTheoBen(d);
    if (!xem.length) xem.push(d.rong[0]!);
    // Hai người: nửa trái / phải, giữa là dải đen GIUA_W chứa bản đồ nhỏ; một người: cả khung, bản đồ nhỏ sát mép phải
    const khung = xem.length > 1 ? [[0, W / 2 - GIUA_W / 2], [W / 2 + GIUA_W / 2, W / 2 - GIUA_W / 2]] : [[0, W - GIUA_W]];
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    xem.forEach((r, i) => {
      const [x0, w] = khung[i]!;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0!, 0, w!, H);
      ctx.clip();
      this.veNua(ctx, d, r, x0!, w!, H, t, veNgoc);
      ctx.restore();
    });
    // Dải giữa (bản đồ nhỏ) cũng là biển mây trắng như nền hai nửa
    const xg = xem.length > 1 ? W / 2 : W - GIUA_W / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(xg - GIUA_W / 2, 0, GIUA_W, H);
    ctx.clip();
    this.veTroi(ctx, xg - GIUA_W / 2, GIUA_W, H, H * 0.78);
    ctx.restore();
    this.veBanDo(ctx, d, xg, H);
  }

  /**
   * Màn hướng dẫn trước khi đua (Game.dua.pha = 'huongDan'): mỗi nửa màn hình một bảng nút bấm + 3 chưởng của con rồng người đó đã chọn,
   * vẽ đè lên map đua đang đứng yên; san[p] = người p đã bấm A (sẵn sàng)
   */
  veHuongDan(ctx: CanvasRenderingContext2D, d: DuaRong, W: number, H: number, t: number, san: boolean[]): void {
    const xem = rongTheoBen(d);
    if (!xem.length) return;
    const khung = xem.length > 1 ? [[0, W / 2 - GIUA_W / 2], [W / 2 + GIUA_W / 2, W / 2 - GIUA_W / 2]] : [[0, W - GIUA_W]];
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, W, H);
    xem.forEach((r, i) => {
      const [x0, w] = khung[i] as [number, number];
      const dl = r.dl;
      const le = Math.max(18, w * 0.05);
      const bx = x0 + le, bw = w - 2 * le, by = 40, bh = H - 80;
      // Khung bảng: nền tối, viền màu con rồng
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 26);
      ctx.fillStyle = 'rgba(14,18,32,0.94)';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = dl.mau;
      ctx.stroke();
      ctx.restore();
      const cx = bx + bw / 2, tx = bx + 28, rong = bw - 56;
      let y = by + 50;
      this.chuVua(ctx, `🐉 ${dl.ten} · ${dl.loai}`, cx, y, 44, dl.mau2, rong);
      y += 42;
      this.chuVua(ctx, `${r.ten} cưỡi rồng · ❤️ ${r.tim} tim`, cx, y, 24, '#dfe6ff', rong);
      y += 44;
      const dong = (text: string, co: number, mau: string, cach: number) => {
        ctx.font = `bold ${co}px ${FONT}`;
        const wt = ctx.measureText(text).width;
        this.chu(ctx, text, tx, y, wt > rong ? Math.max(13, Math.floor((co * rong) / wt)) : co, mau, 'left');
        y += cach;
      };
      dong('🎮 ĐIỀU KHIỂN', 28, '#ffd23f', 36);
      dong('⬆ Cần trái / chữ thập lên: tăng tốc (đẩy càng mạnh càng nhanh)', 22, '#ffffff', 28);
      dong('⬇ Xuống: giảm tốc · thả tay: bay đều 30%', 22, '#ffffff', 28);
      dong('⬅ ➡ Trái / phải: đổi luồng (giữ thì đổi liên tục)', 22, '#ffffff', 28);
      dong('🅰 A: dùng vật phẩm đang giữ', 22, '#ffffff', 38);
      dong('✨ CHƯỞNG CỦA RỒNG', 28, '#ffd23f', 38);
      const nut = ['X', 'Y', 'B'];
      const mauNut = ['#4aa8ff', '#ffd23f', '#ff5a5a'];
      dl.skill.forEach((sk, k) => {
        // Nút tròn màu như tay cầm Xbox
        ctx.beginPath();
        ctx.arc(tx + 20, y + 4, 20, 0, TAU);
        ctx.fillStyle = mauNut[k]!;
        ctx.fill();
        this.chu(ctx, nut[k]!, tx + 20, y + 5, 24, '#101010');
        const tx2 = tx + 52, rong2 = rong - 52;
        const ten = `${sk.icon} ${sk.ten} (hồi ${sk.hoi}s)`;
        ctx.font = `bold 25px ${FONT}`;
        const w1 = ctx.measureText(ten).width;
        this.chu(ctx, ten, tx2, y, w1 > rong2 ? Math.max(13, Math.floor((25 * rong2) / w1)) : 25, dl.mau2, 'left');
        ctx.font = `bold 20px ${FONT}`;
        const w2 = ctx.measureText(sk.mo).width;
        this.chu(ctx, sk.mo, tx2, y + 30, w2 > rong2 ? Math.max(12, Math.floor((20 * rong2) / w2)) : 20, '#c9d3ea', 'left');
        y += 64;
      });
      y += 2;
      dong('🎁 VẬT PHẨM (nhặt ở hàng ô trên đường, bấm A để dùng)', 22, '#ffd23f', 28);
      const vps: LoaiVp[] = ['khien', 'longKhi', 'hoaCau', 'tim', 'thienLoi'];
      for (const vp of vps) dong(`${VP_ICON[vp]} ${VP_TEN[vp]}: ${VP_MO[vp]}`, 19, '#c9d3ea', 24);
      y += 4;
      dong(`⚠ Đâm vật chắn khi bay nhanh hơn ${Math.round(TOC_CHET * 100)}% tốc độ là chết, đâm bom mất 1 tim`, 19, '#ff9a7a', 28);
      dong(`🔁 Hồi sinh được ${HOI_SINH_LAN} lần, chết lần thứ ${HOI_SINH_LAN + 1} là bị loại`, 19, '#9fe8ff', 28);
      dong('🏆 Về đích đầu tiên nhận ngọc rồng 6 sao', 19, '#7dff7d', 28);
      // Chân bảng: bấm A để bắt đầu / đã sẵn sàng chờ đồng đội
      const yA = by + bh - 44;
      if (san[r.nguoi]) this.chuVua(ctx, xem.length > 1 ? '✔ ĐÃ SẴN SÀNG · CHỜ ĐỒNG ĐỘI' : '✔ ĐÃ SẴN SÀNG', cx, yA, 30, '#7dff7d', rong);
      else this.chuVua(ctx, '🅰 Nhấn A để bắt đầu đua', cx, yA, 32 + 3 * Math.sin(t * 5), '#ffffff', rong);
    });
  }

  // ─── Một nửa màn hình ───

  private veNua(ctx: CanvasRenderingContext2D, d: DuaRong, r: Rong, x0: number, w: number, H: number, t: number, veNgoc: (ctx: CanvasRenderingContext2D, x: number, y: number, k: number) => void): void {
    const yP = H * 0.78;
    this.k = Math.min(0.62, w / 1450);
    this.camS = r.s;
    this.camX = tamDuong(r.s);
    this.sMin = this.camS - (H - yP) / this.k - 300;
    this.sMax = this.camS + yP / this.k + 300;
    this.veTroi(ctx, x0, w, H, yP);
    ctx.save();
    ctx.translate(x0 + w / 2, yP);
    ctx.scale(this.k, this.k);
    this.veThan(ctx, d, t);
    this.veVatPham(ctx, d, t);
    this.veChuongNgai(ctx, d, t);
    this.veRet(ctx, d, t);
    this.veDau(ctx, t, veNgoc);
    for (const o of d.rong) if (o !== r) this.veRong(ctx, o, t, false);
    this.veRong(ctx, r, t, true);
    this.veDan(ctx, d, t);
    this.veHieuUng(ctx, d, r);
    this.veChu(ctx, d, r);
    ctx.restore();
    this.veHud(ctx, d, r, x0, w, H, t);
  }

  /** Toạ độ trong nhóm camera của điểm (s, u) */
  private px(s: number, u: number): number {
    return xLuong(s, u) - this.camX;
  }
  private py(s: number): number {
    return this.camS - s;
  }

  /** Nền ngoài thân rồng: trời trắng mờ như biển mây, 2 lớp cụm mây trắng trôi theo thị sai (vẽ trên lớp nền sương) */
  private veTroi(ctx: CanvasRenderingContext2D, x0: number, w: number, H: number, yP: number): void {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#dfe6ef');
    g.addColorStop(0.5, '#eef2f7');
    g.addColorStop(1, '#d9e1ea');
    ctx.fillStyle = g;
    ctx.fillRect(x0, 0, w, H);
    MAY_LOP.forEach((ts, l) => {
      const sp = this.camS * ts, o = MAY_O * (l ? 1.4 : 1);
      const j0 = Math.floor((sp - (H - yP) / this.k) / o) - 2, j1 = Math.ceil((sp + yP / this.k) / o) + 2;
      for (let j = j0; j <= j1; j++) {
        // Mây rải theo cột cố định trên màn hình (cùng mật độ ở mọi bề rộng: dải giữa hẹp cũng cùng tông với hai nửa)
        for (let q = Math.floor(x0 / MAY_COT); q * MAY_COT < x0 + w; q++) {
          const n = j * 7 + q * 131 + l * 977;
          const x = (q + bam(n)) * MAY_COT;
          const y = yP - (j * o + q * (o / 3) - sp) * this.k;
          const rx = (140 + bam(n * 13 + 5) * 200) * this.k * (l ? 2.2 : 1.6);
          // Cụm mây = vài bầu dục chồng nhau: bóng xám nhạt phía dưới, thân trắng mờ
          for (let b = 0; b < 3; b++) {
            const dx = (b - 1) * rx * 0.6, dy = b === 1 ? -rx * 0.18 : 0, r = rx * (b === 1 ? 0.75 : 0.55);
            ctx.fillStyle = 'rgba(170,182,200,0.18)';
            ctx.beginPath();
            ctx.ellipse(x + dx, y + dy + r * 0.18, r, r * 0.5, 0, 0, TAU);
            ctx.fill();
            ctx.fillStyle = l ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.55)';
            ctx.beginPath();
            ctx.ellipse(x + dx, y + dy, r, r * 0.5, 0, 0, TAU);
            ctx.fill();
          }
        }
      }
    });
  }

  /** Ảnh bản đồ nhỏ nhuộm nét sẫm (ảnh gốc nét màu kem, nằm trên nền mây trắng thì không thấy), nhuộm một lần rồi giữ */
  private banDoToiAnh: HTMLCanvasElement | null = null;
  private banDoToi(): HTMLCanvasElement | null {
    if (this.banDoToiAnh) return this.banDoToiAnh;
    const anh = this.layAnh(ANH_BAN_DO);
    if (!anh) return null;
    const c = document.createElement('canvas');
    c.width = BAN_DO_W;
    c.height = BAN_DO_H;
    const g = c.getContext('2d')!;
    g.drawImage(anh, 0, 0, BAN_DO_W, BAN_DO_H);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#3a3226';
    g.fillRect(0, 0, BAN_DO_W, BAN_DO_H);
    this.banDoToiAnh = c;
    return c;
  }

  /** Bản đồ nhỏ duy nhất giữa hai nửa (ảnh rồng nét vẽ người dùng gửi): 6 chấm màu của 6 con rồng chạy theo thân rồng */
  private veBanDo(ctx: CanvasRenderingContext2D, d: DuaRong, xg: number, H: number): void {
    const anh = this.banDoToi();
    if (!anh) return;
    // Kéo dài theo chiều dọc BD_KEO lần (chỉ hình vẽ, đường đua thật không đổi), không quá chiều cao dải giữa
    const k = Math.min((GIUA_W - 2 * BD_LE) / BAN_DO_W, (H - BD_TREN - BD_DUOI) / BAN_DO_H);
    const ky = Math.max(k, Math.min(k * BD_KEO, (H - BD_TREN - BD_DUOI) / BAN_DO_H));
    const bw = BAN_DO_W * k, bh = BAN_DO_H * ky;
    const x = xg - bw / 2, y = BD_TREN + (H - BD_TREN - BD_DUOI - bh) / 2;
    ctx.drawImage(anh, x, y, bw, bh);
    // Rồng máy lái: chấm màu của con rồng; rồng người chơi: hình Mabu / Zinbu trong vòng tròn to hơn (viền màu người chơi), vẽ sau cùng cho nằm trên
    for (const o of [...d.rong].sort((a, b) => (a.nguoi >= 0 ? 1 : 0) - (b.nguoi >= 0 ? 1 : 0))) {
      const p = viTriBanDo(o.s);
      const cx = x + p.x * k, cy = y + p.y * ky;
      if (o.nguoi < 0) {
        ctx.fillStyle = o.dl.mau;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, TAU);
        ctx.fill();
        ctx.stroke();
        continue;
      }
      const R = BD_NV_R;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.fillStyle = 'rgba(10,10,20,0.85)';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.translate(cx, cy + R * 0.92);
      const tl = (R * 2.1) / NV_CAO;
      ctx.scale(tl, tl);
      this.veNguoi(ctx, o.nguoi);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.lineWidth = 3;
      ctx.strokeStyle = MAU_NGUOI[o.nguoi] ?? '#ffffff';
      ctx.stroke();
      ctx.restore();
    }
  }

  // ─── Thân Cổ Long, luồng bay ───

  private veThan(ctx: CanvasRenderingContext2D, d: DuaRong, t: number): void {
    const s0 = Math.max(-1600, this.sMin), s1 = Math.min(DUONG_DAI + 200, this.sMax);
    if (s1 <= s0) return;
    const buoc = 100;
    const nua = (s: number) => {
      // Chóp đuôi thon lại phía sau vạch xuất phát
      const full = (SO_LUONG / 2) * LW + 80;
      return s < 0 ? full * Math.max(0.05, (s + 1600) / 1600) : full;
    };
    // Tô thân theo từng chặng
    for (let c = 0; c < CHANG.length; c++) {
      const a = Math.max(s0, c === 0 ? -1600 : CHANG[c]!.s0), b = Math.min(s1, CHANG[c]!.s1);
      if (b <= a) continue;
      ctx.beginPath();
      for (let s = a; ; s = Math.min(b, s + buoc)) {
        const xt = tamDuong(s) - this.camX;
        ctx.lineTo(xt - nua(s), this.py(s));
        if (s >= b) break;
      }
      for (let s = b; ; s = Math.max(a, s - buoc)) {
        const xt = tamDuong(s) - this.camX;
        ctx.lineTo(xt + nua(s), this.py(s));
        if (s <= a) break;
      }
      ctx.closePath();
      ctx.fillStyle = MAU_THAN[c >> 1]!;
      ctx.fill();
    }
    // Vảy: hàng cung so le mỗi 150
    ctx.lineWidth = 7;
    for (let s = Math.ceil(Math.max(0, s0) / 150) * 150; s < Math.min(DUONG_DAI, s1); s += 150) {
      ctx.strokeStyle = MAU_VAY[vungCua(s)]!;
      const lech = (s / 150) % 2 ? 0.5 : 0;
      ctx.beginPath();
      for (let l = -0.5 + lech; l <= SO_LUONG - 0.5; l += 1) {
        const x = this.px(s, l), y = this.py(s);
        ctx.moveTo(x + 58, y);
        ctx.arc(x, y, 58, 0, Math.PI);
      }
      ctx.stroke();
    }
    // Biên hai bên: vách = mép vảy, hở = mép vực tối
    for (const b of d.bien) {
      const a = Math.max(b.s0, s0, 0), e = Math.min(b.s1, s1, DUONG_DAI);
      if (e <= a) continue;
      for (const ben of [-1, 1]) {
        const loai = ben < 0 ? b.trai : b.phai;
        const u = ben < 0 ? -0.5 : SO_LUONG - 0.5;
        ctx.beginPath();
        for (let s = a; ; s = Math.min(e, s + buoc)) {
          ctx.lineTo(this.px(s, u) + ben * 50, this.py(s));
          if (s >= e) break;
        }
        if (loai === 'vach') {
          // Mép thân vảy xám + viền lửa đỏ cam (không gai)
          ctx.strokeStyle = '#8d8f96';
          ctx.lineWidth = 34;
          ctx.stroke();
          ctx.strokeStyle = '#ff7a3a';
          ctx.lineWidth = 5;
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(10,10,25,0.55)';
          ctx.lineWidth = 22;
          ctx.stroke();
          ctx.strokeStyle = '#ff5a5a';
          ctx.lineWidth = 5;
          ctx.setLineDash([30, 26]);
          ctx.beginPath();
          for (let s = a; ; s = Math.min(e, s + buoc)) {
            ctx.lineTo(this.px(s, u) + ben * 38, this.py(s));
            if (s >= e) break;
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }
    // Vạch phân luồng neon như tranh: giữa đường vàng liền, các luồng xanh lơ nét đứt, hai mép vàng mảnh
    const la = Math.max(0, s0), lb = Math.min(DUONG_DAI, s1);
    if (lb > la) {
      const sang = 0.75 + 0.15 * Math.sin(t * 3);
      for (let l = -0.5; l <= SO_LUONG - 0.5; l++) {
        const giua = l === (SO_LUONG - 1) / 2, mep = l < 0 || l > SO_LUONG - 1;
        ctx.lineWidth = giua ? 7 : mep ? 4 : 6;
        ctx.strokeStyle = giua || mep ? `rgba(255,226,90,${sang})` : `rgba(95,240,255,${sang})`;
        ctx.setLineDash(giua || mep ? [] : [50, 34]);
        ctx.beginPath();
        for (let s = la; ; s = Math.min(lb, s + buoc)) {
          ctx.lineTo(this.px(s, l), this.py(s));
          if (s >= lb) break;
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    // Vách giữa đoạn tách nhánh + biển chỉ đường
    for (const n of d.nhanh) {
      const a = Math.max(n.s0, s0), e = Math.min(n.s1, s1);
      if (e > a) {
        ctx.beginPath();
        for (let s = a; ; s = Math.min(e, s + buoc)) {
          ctx.lineTo(this.px(s, 2.5), this.py(s));
          if (s >= e) break;
        }
        ctx.strokeStyle = '#5b5044';
        ctx.lineWidth = 40;
        ctx.stroke();
        ctx.strokeStyle = '#8c7d6b';
        ctx.lineWidth = 14;
        ctx.stroke();
      }
      const sb = n.s0 - 350;
      if (sb > s0 && sb < s1) {
        this.chu(ctx, '⬅ AN TOÀN', this.px(sb, 1), this.py(sb), 46, '#bfffbf');
        this.chu(ctx, 'NHANH, NHIỀU QUÁI ➡', this.px(sb, 4), this.py(sb), 46, '#ffd27a');
      }
    }
    // Điểm hồi sinh và vạch xuất phát
    for (const m of d.moc) {
      if (m < s0 || m > s1) continue;
      ctx.strokeStyle = m === 0 ? '#ffffff' : 'rgba(255,215,90,0.55)';
      ctx.lineWidth = m === 0 ? 16 : 8;
      if (m === 0) ctx.setLineDash([40, 40]);
      ctx.beginPath();
      ctx.moveTo(this.px(m, -0.5), this.py(m));
      ctx.lineTo(this.px(m, SO_LUONG - 0.5), this.py(m));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  /** Đầu Cổ Long ở cuối đường: hai sừng, mắt đỏ, miệng há giữ viên ngọc 6 sao (đích) */
  private veDau(ctx: CanvasRenderingContext2D, t: number, veNgoc: (ctx: CanvasRenderingContext2D, x: number, y: number, k: number) => void): void {
    const L = DUONG_DAI;
    if (this.sMax < L - 600 || this.sMin > L + DAU_Y + 900) return;
    const xc = tamDuong(L) - this.camX, y = this.py(L);
    // Hào quang vàng sau rồng canh đích
    const hq = ctx.createRadialGradient(xc, y - DAU_Y, 100, xc, y - DAU_Y, 1500);
    hq.addColorStop(0, 'rgba(255,214,90,0.75)');
    hq.addColorStop(0.55, 'rgba(255,190,60,0.3)');
    hq.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = hq;
    ctx.beginPath();
    ctx.arc(xc, y - DAU_Y, 1500, 0, TAU);
    ctx.fill();
    // Rồng đá Long Mạch khổng lồ dang cánh canh viên ngọc (sprite rồng, hàng đá), vỗ cánh chậm
    ctx.save();
    ctx.translate(xc, y - DAU_Y);
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 40 * ctx.getTransform().a;
    ctx.shadowOffsetY = 30 * ctx.getTransform().a;
    ctx.scale(DAU_TO, DAU_TO);
    const vo = RONG_KHUNG.vo;
    this.veAnh(ctx, RONG_HANG_DA, vo[Math.floor(t * 3) % vo.length]!);
    ctx.restore();
    // Vạch đích + viên ngọc 6 sao phát sáng
    ctx.strokeStyle = '#ffd23f';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(this.px(L, -0.5), y);
    ctx.lineTo(this.px(L, SO_LUONG - 0.5), y);
    ctx.stroke();
    ctx.save();
    ctx.translate(xc, y - 40);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 300);
    g.addColorStop(0, `rgba(255,200,80,${0.7 + 0.2 * Math.sin(t * 4)})`);
    g.addColorStop(1, 'rgba(255,160,40,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 300, 0, TAU);
    ctx.fill();
    veNgoc(ctx, 0, 0, 1.1);
    ctx.restore();
  }

  // ─── Vật phẩm, vảy vàng ───

  private veVatPham(ctx: CanvasRenderingContext2D, d: DuaRong, t: number): void {
    // Vảy vàng: hình thoi vàng sẫm viền, lõi sáng
    for (const v of d.vay) {
      if (v.an || v.s < this.sMin) continue;
      if (v.s > this.sMax) break;
      const x = this.px(v.s, v.l), y = this.py(v.s);
      const thoi = (a: number, b: number) => {
        ctx.beginPath();
        ctx.moveTo(x, y - a);
        ctx.lineTo(x + b, y);
        ctx.lineTo(x, y + a);
        ctx.lineTo(x - b, y);
        ctx.closePath();
      };
      ctx.fillStyle = '#c98a12';
      thoi(24, 17);
      ctx.fill();
      ctx.fillStyle = '#ffd23f';
      thoi(17, 11);
      ctx.fill();
      ctx.fillStyle = '#fff6c8';
      thoi(7, 4);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const h of d.hang) {
      if (h.s < this.sMin || h.s > this.sMax) continue;
      const y = this.py(h.s);
      for (let l = 0; l < SO_LUONG; l++) {
        const vp = h.o[l];
        const x = this.px(h.s, l);
        if (!vp) {
          // Hộp đã vỡ: vài mảnh vụn mờ
          ctx.fillStyle = 'rgba(150,160,175,0.45)';
          for (const [dx, dy, a] of [[-26, -18, 0.4], [20, -22, -0.6], [-18, 20, 1.1], [24, 16, 0.2]] as const) {
            ctx.save();
            ctx.translate(x + dx, y + dy);
            ctx.rotate(a);
            ctx.fillRect(-10, -6, 20, 12);
            ctx.restore();
          }
          continue;
        }
        const mau = MAU_VP[vp];
        const nhay = 1 + 0.08 * Math.sin(t * 5 + l);
        const yb = y + 6 * Math.sin(t * 3 + l);
        // Quầng sáng màu vật phẩm
        const g = ctx.createRadialGradient(x, yb, 10, x, yb, 78 * nhay);
        g.addColorStop(0, mau);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, yb, 78 * nhay, 0, TAU);
        ctx.fill();
        // Hộp pha lê bo góc: sáng trên trái, viền trắng
        const a = 42;
        const gh = ctx.createLinearGradient(x - a, yb - a, x + a, yb + a);
        gh.addColorStop(0, '#ffffff');
        gh.addColorStop(0.35, mau);
        gh.addColorStop(1, '#141a26');
        ctx.fillStyle = gh;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x - a + 14, yb - a);
        ctx.arcTo(x + a, yb - a, x + a, yb + a, 14);
        ctx.arcTo(x + a, yb + a, x - a, yb + a, 14);
        ctx.arcTo(x - a, yb + a, x - a, yb - a, 14);
        ctx.arcTo(x - a, yb - a, x + a, yb - a, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Vệt sáng lướt chéo
        const lu = ((t * 0.7 + l * 0.37) % 1) * 2 - 1;
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.moveTo(x + lu * 90 - 20, yb - a);
        ctx.lineTo(x + lu * 90 + 4, yb - a);
        ctx.lineTo(x + lu * 90 - 40, yb + a);
        ctx.lineTo(x + lu * 90 - 64, yb + a);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.font = `46px ${FONT}`;
        ctx.fillStyle = '#000';
        ctx.fillText(VP_ICON[vp], x, yb + 3);
      }
    }
  }

  // ─── Chướng ngại vật & quái ───

  private veChuongNgai(ctx: CanvasRenderingContext2D, d: DuaRong, t: number): void {
    for (const c of d.cn) {
      if (!c.song || c.s + c.dai < this.sMin - 200 || c.s > this.sMax) continue;
      const u = c.l + (c.w - 1) / 2;
      const sm = c.s + c.dai / 2;
      const x = this.px(sm, u), y = this.py(sm);
      switch (c.loai) {
        case 'da': this.veDa(ctx, x, y, 38, '#8d857a', c.id); break;
        case 'bom': {
          // Quả bom mê cung bom nằm giữa luồng, nhấp nhô nhẹ, ngòi cháy
          ctx.save();
          ctx.translate(x, y);
          const nhun = 1 + 0.06 * Math.sin(t * 9 + c.id);
          ctx.scale(BOM_TO * nhun, BOM_TO * nhun);
          this.veMc(ctx, 'bom', BOM_KHUNG, false);
          ctx.restore();
          break;
        }
        case 'thach':
          ctx.save();
          ctx.shadowColor = '#ff7a1f';
          ctx.shadowBlur = 30;
          this.veDa(ctx, x, y, 100, '#5d4b42', c.id);
          ctx.restore();
          break;
        case 'chan': this.veChan(ctx, c, x, y, vungCua(c.s) === 1); break;
        case 'vach': {
          const ya = this.py(c.s), yb = this.py(c.s + c.dai);
          const xa = this.px(c.s, c.l), xb = this.px(c.s + c.dai, c.l);
          ctx.strokeStyle = '#6b5a48';
          ctx.lineWidth = LW * 0.95;
          ctx.beginPath();
          for (let s = Math.max(c.s, this.sMin); s <= Math.min(c.s + c.dai, this.sMax); s += 100) ctx.lineTo(this.px(s, c.l), this.py(s));
          ctx.stroke();
          ctx.strokeStyle = '#3e3228';
          ctx.lineWidth = 8;
          ctx.stroke();
          this.veDa(ctx, xa, ya, 56, '#6b5a48', c.id);
          this.veDa(ctx, xb, yb, 56, '#6b5a48', c.id + 1);
          break;
        }
        case 'lua': this.veLua(ctx, c, x, y, t); break;
        case 'ran': case 'gai': this.veBen(ctx, c, t); break;
        case 'xuctu':
          ctx.strokeStyle = '#a35bd6';
          ctx.lineWidth = 16;
          ctx.lineCap = 'round';
          for (let i = 0; i < 4; i++) {
            const a = (i / 4) * TAU + Math.sin(t * 3 + i) * 0.4;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo(x + Math.cos(a) * 60, y + Math.sin(a) * 30, x + Math.cos(a + 0.6) * 70, y + Math.sin(a + 0.6) * 60);
            ctx.stroke();
          }
          ctx.lineCap = 'butt';
          ctx.fillStyle = '#7b3fa8';
          ctx.beginPath();
          ctx.arc(x, y, 30, 0, TAU);
          ctx.fill();
          break;
        case 'doi':
          for (let i = 0; i < 3; i++) this.veDoi(ctx, x + (i - 1) * 34, y + (i % 2) * 30, t + i);
          break;
        case 'ung': this.veUng(ctx, c, x, y, t); break;
        case 'ma': this.veMa(ctx, x, y, t); break;
        case 'trung': {
          const p = 1 + 0.08 * Math.sin(t * 10);
          ctx.fillStyle = '#e8412c';
          ctx.beginPath();
          ctx.ellipse(x, y, 30 * p, 40 * p, 0, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#ffd23f';
          for (const [dx, dy] of [[-10, -12], [12, 4], [-6, 16]] as const) { ctx.beginPath(); ctx.arc(x + dx, y + dy, 7, 0, TAU); ctx.fill(); }
          break;
        }
        case 'loc':
          ctx.strokeStyle = 'rgba(230,255,250,0.85)';
          ctx.lineWidth = 9;
          for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.ellipse(x + Math.sin(t * 6 + i) * 10, y - i * 22, 60 - i * 10, 18, 0, t * 8 + i, t * 8 + i + 4.5);
            ctx.stroke();
          }
          break;
        case 'tuongBang': {
          ctx.fillStyle = 'rgba(190,240,255,0.9)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 6;
          const wv = c.w * LW - 10;
          ctx.fillRect(x - wv / 2, y - 26, wv, 52);
          ctx.strokeRect(x - wv / 2, y - 26, wv, 52);
          break;
        }
      }
    }
  }

  /** Tảng đá: bóng đổ, thân đổ bóng theo khối (sáng trên trái, tối dưới phải), viền sẫm, vài vết nứt */
  private veDa(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, mau: string, hat: number): void {
    const hinh = () => {
      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU;
        const rr = r * (0.8 + 0.28 * bam(hat * 9 + i));
        ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8);
      }
      ctx.closePath();
    };
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.15, y + r * 0.55, r * 0.95, r * 0.4, 0, 0, TAU);
    ctx.fill();
    const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.12, mau);
    g.addColorStop(1, '#1c1a18');
    ctx.fillStyle = mau;
    hinh();
    ctx.fill();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = g;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(20,16,12,0.85)';
    ctx.lineWidth = Math.max(3, r * 0.08);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(20,16,12,0.5)';
    ctx.lineWidth = Math.max(2, r * 0.05);
    ctx.beginPath();
    ctx.moveTo(x - r * 0.1, y - r * 0.5);
    ctx.lineTo(x + r * 0.05, y - r * 0.1);
    ctx.lineTo(x + r * 0.35, y + r * 0.05);
    ctx.stroke();
  }

  /** Vật chắn luồng: nhũ đá (Bụng) / gai xương (chỗ khác): khối nổi có bóng đổ, 3 mũi nhọn đổ bóng hai mặt chĩa về phía rồng bay tới */
  private veChan(ctx: CanvasRenderingContext2D, c: ChuongNgai, x: number, y: number, nhu: boolean): void {
    const w = LW * 0.95, h = c.dai;
    const [sang, giua, toi, vien] = nhu ? ['#c9d6ee', '#7f94b8', '#3f4c68', '#26304a'] : ['#fffaf0', '#e3d5b4', '#9b8763', '#4a3d28'];
    const x0 = x - w / 2, y0 = y - h / 2, day = y + h / 2;
    // Bóng đổ
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(x + 12, day + 40, w * 0.55, 40, 0, 0, TAU);
    ctx.fill();
    // Khối đế bo góc, sáng phía trên
    const g = ctx.createLinearGradient(0, y0, 0, day);
    g.addColorStop(0, sang);
    g.addColorStop(0.45, giua);
    g.addColorStop(1, toi);
    ctx.fillStyle = g;
    ctx.strokeStyle = vien;
    ctx.lineWidth = 6;
    const bo = Math.min(22, h / 3);
    ctx.beginPath();
    ctx.moveTo(x0 + bo, y0);
    ctx.lineTo(x0 + w - bo, y0);
    ctx.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + bo);
    ctx.lineTo(x0 + w, day);
    ctx.lineTo(x0, day);
    ctx.lineTo(x0, y0 + bo);
    ctx.quadraticCurveTo(x0, y0, x0 + bo, y0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gờ / đốt xương ngang
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 4;
    for (const f of [0.35, 0.7]) {
      ctx.beginPath();
      ctx.moveTo(x0 + 10, y0 + h * f);
      ctx.lineTo(x0 + w - 10, y0 + h * f);
      ctx.stroke();
    }
    // Mũi nhọn: nửa trái sáng, nửa phải tối
    const dai = 70;
    for (let i = 0; i < 3; i++) {
      const xi = x0 + (w / 3) * (i + 0.5), nua = w / 6 - 4;
      ctx.fillStyle = giua;
      ctx.beginPath();
      ctx.moveTo(xi - nua, day - 2);
      ctx.lineTo(xi, day + dai);
      ctx.lineTo(xi, day - 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = toi;
      ctx.beginPath();
      ctx.moveTo(xi + nua, day - 2);
      ctx.lineTo(xi, day + dai);
      ctx.lineTo(xi, day - 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = vien;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(xi - nua, day - 2);
      ctx.lineTo(xi, day + dai);
      ctx.lineTo(xi + nua, day - 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.arc(xi - 3, day + dai - 16, 4, 0, TAU);
      ctx.fill();
    }
  }

  private veLua(ctx: CanvasRenderingContext2D, c: ChuongNgai, x: number, y: number, t: number): void {
    const k = nhipLua(c, t);
    const bao = k >= LUA_BAO - 0.8 && k < LUA_BAO;
    const phun = k >= LUA_BAO && k < LUA_PHUN;
    ctx.fillStyle = bao ? '#ff6a2a' : '#5a1f14';
    ctx.beginPath();
    ctx.ellipse(x, y, 46, 30, 0, 0, TAU);
    ctx.fill();
    if (bao) {
      ctx.strokeStyle = `rgba(255,80,40,${0.5 + 0.5 * Math.sin(t * 30)})`;
      ctx.lineWidth = 6;
      ctx.strokeRect(x - LW / 2, y - 70, LW, 140);
    }
    if (phun) {
      const f = 1 + 0.15 * Math.sin(t * 40);
      const g = ctx.createRadialGradient(x, y, 5, x, y, 95 * f);
      g.addColorStop(0, '#fff6b0');
      g.addColorStop(0.4, '#ffb02e');
      g.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 95 * f, 0, TAU);
      ctx.fill();
    }
  }

  /** Quái hai bên: khỉ đột (quái mê cung bom) / cây gai thò ra từ mép thân rồng, báo hiệu đỏ trên 2 luồng rồi quất ngang */
  private veBen(ctx: CanvasRenderingContext2D, c: ChuongNgai, t: number): void {
    const k = nhipBen(c, t);
    const sm = c.s + c.dai / 2;
    const y = this.py(sm);
    const uMep = c.ben < 0 ? -0.5 : SO_LUONG - 0.5;
    const xMep = this.px(sm, uMep) + c.ben * 60;
    if (k >= BEN_BAO && k < BEN_DANH) {
      ctx.fillStyle = `rgba(255,40,40,${0.18 + 0.15 * Math.sin(t * 25)})`;
      const xa = this.px(sm, c.l - 0.5), xb = this.px(sm, c.l + c.w - 0.5);
      ctx.fillRect(Math.min(xa, xb), y - c.dai / 2, Math.abs(xb - xa), c.dai);
    }
    const vuon = k >= BEN_DANH ? Math.min(1, (k - BEN_DANH) / 0.15) : k >= BEN_BAO ? 0.15 : 0.05;
    const xDau = xMep - c.ben * (60 + vuon * (c.w * LW + 40));
    ctx.lineCap = 'round';
    if (c.loai === 'ran') {
      // Khỉ đột (quái mê cung bom, sprite SP_QUAI) nấp ở mép thân rồng: báo hiệu thì gồng rung, tới nhịp đánh thì phi ngang ra 2 luồng mép
      const khung = k >= BEN_DANH ? KHI_KHUNG.dam : k >= BEN_BAO ? KHI_KHUNG.nap : KHI_KHUNG.di[Math.floor(t * 3) % KHI_KHUNG.di.length]!;
      const rung = k >= BEN_BAO && k < BEN_DANH ? Math.sin(t * 60) * 6 : 0;
      ctx.save();
      ctx.translate(xDau + rung, y + KHI_TO * 90);
      ctx.scale(KHI_TO, KHI_TO);
      this.veMc(ctx, 'quai', khung, c.ben > 0);
      ctx.restore();
    } else {
      ctx.strokeStyle = '#4e7a2a';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(xMep, y);
      ctx.lineTo(xDau, y + 10 * Math.sin(t * 12));
      ctx.stroke();
      ctx.fillStyle = '#c7f07a';
      for (let i = 1; i < 6; i++) {
        const xi = xMep + (xDau - xMep) * (i / 6);
        ctx.beginPath();
        ctx.moveTo(xi, y - 10);
        ctx.lineTo(xi - c.ben * 8, y - 36);
        ctx.lineTo(xi + c.ben * 8, y - 10);
        ctx.fill();
      }
    }
    ctx.lineCap = 'butt';
  }

  private veDoi(ctx: CanvasRenderingContext2D, x: number, y: number, t: number): void {
    const v = Math.sin(t * 18) * 0.6 + 0.4;
    ctx.fillStyle = '#3a0d0d';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 34, y - 14 * v);
    ctx.lineTo(x - 20, y + 6);
    ctx.lineTo(x, y + 12);
    ctx.lineTo(x + 20, y + 6);
    ctx.lineTo(x + 34, y - 14 * v);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff5a1f';
    ctx.beginPath();
    ctx.arc(x, y + 2, 9, 0, TAU);
    ctx.fill();
  }

  private veUng(ctx: CanvasRenderingContext2D, c: ChuongNgai, x: number, y: number, t: number): void {
    if (c.kich && c.tg > 0) {
      // Báo hiệu: vệt đỏ dọc luồng sắp bị lao xuống
      ctx.fillStyle = `rgba(255,30,30,${0.2 + 0.15 * Math.sin(t * 30)})`;
      ctx.fillRect(x - LW / 2, y, LW, 1600);
    }
    const v = Math.sin(t * 10);
    ctx.fillStyle = '#8f8a86';
    ctx.beginPath();
    ctx.moveTo(x, y + 40);
    ctx.lineTo(x - 80, y - 10 + v * 12);
    ctx.lineTo(x - 20, y - 10);
    ctx.lineTo(x, y - 40);
    ctx.lineTo(x + 20, y - 10);
    ctx.lineTo(x + 80, y - 10 + v * 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffb02e';
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 38);
    ctx.lineTo(x + 8, y + 38);
    ctx.lineTo(x, y + 56);
    ctx.fill();
  }

  private veMa(ctx: CanvasRenderingContext2D, x: number, y: number, t: number): void {
    ctx.save();
    ctx.globalAlpha = 0.75 + 0.2 * Math.sin(t * 5);
    ctx.shadowColor = '#b06bff';
    ctx.shadowBlur = 30;
    ctx.fillStyle = '#5b2a8a';
    ctx.beginPath();
    ctx.ellipse(x, y, 60, 48, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#e2c6ff';
    ctx.beginPath();
    ctx.arc(x - 22, y + 8, 9, 0, TAU);
    ctx.arc(x + 22, y + 8, 9, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /** Rết Đá khổng lồ bò theo sau ở chặng Cổ: thân đốt chắn ngang cả 6 luồng */
  /**
   * Rết Đá bò theo sau: đầu to có hàm kìm + mắt đỏ phát sáng, thân là các đốt giáp đá thon dần về đuôi, mỗi đốt 2 cặp chân
   * co duỗi. Đốt thân hẹp hơn mặt đường, cách nhau và hơi trong để vẫn thấy vật chắn / vảy bên dưới.
   */
  private veRet(ctx: CanvasRenderingContext2D, d: DuaRong, t: number): void {
    const re = d.ret;
    if (!re.chay || re.xong || re.s < this.sMin - 2200 || re.s - 2200 > this.sMax) return;
    const SO = 14, CACH = 140;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = SO; i >= 1; i--) {
      const s = re.s - i * CACH;
      if (s < this.sMin - 200 || s > this.sMax + 200) continue;
      const x = tamDuong(s) - this.camX, y = this.py(s);
      const rx = 300 - (i / SO) * 140, ry = 44;
      // Chân: 2 cặp mỗi bên, gập khớp, co duỗi so le
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = '#2b1d12';
      ctx.lineWidth = 11;
      for (const b of [-1, 1]) for (const k of [-0.5, 0.5]) {
        const pha = Math.sin(t * 13 + i * 0.9 + k * 3 + (b > 0 ? 1.5 : 0));
        const x1 = x + b * rx * 0.9, y1 = y + k * ry;
        const x2 = x1 + b * 70, y2 = y1 - 40 + pha * 18;
        const x3 = x2 + b * 30, y3 = y2 + 60 + pha * 22;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.stroke();
      }
      // Đốt giáp: vỏ đá nâu, sống lưng sáng ở giữa
      ctx.globalAlpha = 0.82;
      const g = ctx.createLinearGradient(x - rx, 0, x + rx, 0);
      g.addColorStop(0, '#3b2614');
      g.addColorStop(0.5, i % 2 ? '#9a6a3c' : '#8a5c33');
      g.addColorStop(1, '#3b2614');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#1e140b';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,225,180,0.35)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(x, y - ry * 0.25, rx * 0.6, ry * 0.45, 0, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
    // Đầu
    const s = re.s;
    if (s >= this.sMin - 300 && s <= this.sMax + 300) {
      const x = tamDuong(s) - this.camX, y = this.py(s);
      ctx.globalAlpha = 1;
      // Hàm kìm khép mở
      const mo = 0.25 + 0.2 * Math.sin(t * 7);
      for (const b of [-1, 1]) {
        ctx.save();
        ctx.translate(x + b * 150, y - 70);
        ctx.rotate(b * mo);
        ctx.fillStyle = '#e9dcc0';
        ctx.strokeStyle = '#3a2a18';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-b * 30, 0);
        ctx.quadraticCurveTo(b * 110, -120, -b * 40, -250);
        ctx.quadraticCurveTo(b * 40, -130, b * 40, 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Râu
      ctx.strokeStyle = '#2b1d12';
      ctx.lineWidth = 8;
      for (const b of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + b * 90, y - 90);
        ctx.quadraticCurveTo(x + b * 260, y - 260 + 20 * Math.sin(t * 5 + b), x + b * 420, y - 300);
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(x, y - 30, 20, x, y, 360);
      g.addColorStop(0, '#a8763f');
      g.addColorStop(0.7, '#5b3a1f');
      g.addColorStop(1, '#2e1d0f');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#1e140b';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.ellipse(x, y, 340, 105, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      // Mắt đỏ phát sáng
      for (const b of [-1, 1]) {
        const gm = ctx.createRadialGradient(x + b * 120, y - 35, 4, x + b * 120, y - 35, 60);
        gm.addColorStop(0, '#fff2a8');
        gm.addColorStop(0.35, '#ff3b1f');
        gm.addColorStop(1, 'rgba(255,40,20,0)');
        ctx.fillStyle = gm;
        ctx.beginPath();
        ctx.arc(x + b * 120, y - 35, 60, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // ─── Rồng ───

  private veRong(ctx: CanvasRenderingContext2D, r: Rong, t: number, chinh: boolean): void {
    if (r.chet > 0 || r.s < this.sMin || r.s > this.sMax) return;
    const x = this.px(r.s, r.u), y = this.py(r.s);
    ctx.save();
    ctx.translate(x, y);
    if (r.roi >= 0) {
      const k = Math.max(0.05, 1 - r.roi / 0.8);
      ctx.globalAlpha = k;
      ctx.scale(k, k);
      ctx.rotate(r.roi * 6);
    }
    // Vòng người chơi dưới chân
    if (r.nguoi >= 0) {
      ctx.strokeStyle = MAU_NGUOI[r.nguoi]!;
      ctx.lineWidth = chinh ? 10 : 7;
      ctx.beginPath();
      ctx.ellipse(0, 0, 78, 60, 0, 0, TAU);
      ctx.stroke();
    }
    // Hiệu ứng sau lưng
    if (r.longKhi > 0) {
      ctx.fillStyle = `rgba(255,170,40,${0.6 + 0.3 * Math.sin(t * 30)})`;
      ctx.beginPath();
      ctx.moveTo(-26, 50);
      ctx.lineTo(0, 170 + 30 * Math.sin(t * 25));
      ctx.lineTo(26, 50);
      ctx.fill();
    }
    if (r.cuoiGio > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 5;
      for (let i = -1; i <= 1; i++) {
        const o = ((t * 600 + i * 50) % 160);
        ctx.beginPath();
        ctx.moveTo(i * 50, 40 + o);
        ctx.lineTo(i * 50, 90 + o);
        ctx.stroke();
      }
    }
    if (r.hoaThan > 0) {
      const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 120);
      g.addColorStop(0, 'rgba(255,200,60,0.7)');
      g.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 120, 0, TAU);
      ctx.fill();
    }
    this.veThanRong(ctx, r, t);
    if (r.trung > 0 && Math.sin(t * 40) > 0) {
      ctx.fillStyle = 'rgba(255,40,40,0.45)';
      ctx.beginPath();
      ctx.arc(0, 0, 60, 0, TAU);
      ctx.fill();
    }
    // Trạng thái
    if (r.khien > 0) this.vong(ctx, 82, 'rgba(110,210,255,0.85)', 'rgba(110,210,255,0.18)');
    if (r.giap > 0) this.vong(ctx, 78, '#c9a36b', 'rgba(150,110,60,0.35)');
    if (r.bong > 0) this.vong(ctx, 88 + 6 * Math.sin(t * 6), 'rgba(160,230,255,0.9)', 'rgba(160,230,255,0.3)');
    if (r.dongBang > 0) {
      ctx.fillStyle = 'rgba(200,240,255,0.65)';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.fillRect(-70, -80, 140, 160);
      ctx.strokeRect(-70, -80, 140, 160);
    }
    if (r.quan > 0) {
      ctx.strokeStyle = '#a35bd6';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.ellipse(0, 0, 60, 30, Math.sin(t * 4), 0, TAU);
      ctx.stroke();
    }
    if (r.namCham > 0) {
      ctx.strokeStyle = '#fff27a';
      ctx.lineWidth = 5;
      ctx.setLineDash([16, 14]);
      ctx.lineDashOffset = -t * 120;
      ctx.beginPath();
      ctx.arc(0, 0, 150, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    }
    ctx.restore();
    // Tên trên đầu (người chơi)
  }

  private vong(ctx: CanvasRenderingContext2D, rr: number, vien: string, nen: string): void {
    ctx.fillStyle = nen;
    ctx.strokeStyle = vien;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, rr, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  /** Rồng nhìn từ trên xuống, đầu hướng lên (về phía trước): vỗ cánh khi bay thẳng, nghiêng người khi đổi luồng (sprite SP_RONG) */
  private veThanRong(ctx: CanvasRenderingContext2D, r: Rong, t: number): void {
    const lech = r.luong - r.u;
    const ds = Math.abs(lech) > 0.05 ? (lech > 0 ? RONG_KHUNG.phai : RONG_KHUNG.trai) : RONG_KHUNG.vo;
    const k = ds[Math.floor(t * (ds === RONG_KHUNG.vo ? 8 : 10) + r.id * 1.7) % ds.length]!;
    ctx.save();
    // Bóng đổ tối cho rồng nổi trên nền thân rồng / trời
    ctx.shadowColor = 'rgba(0,0,0,0.7)';
    ctx.shadowBlur = 14 * ctx.getTransform().a;
    ctx.shadowOffsetY = 10 * ctx.getTransform().a;
    ctx.scale(0.75, 0.75);
    this.veAnh(ctx, r.ki, k);
    ctx.restore();
  }

  // ─── Đạn, hiệu ứng, chữ ───

  private veDan(ctx: CanvasRenderingContext2D, d: DuaRong, t: number): void {
    for (const dn of d.dan) {
      if (dn.s < this.sMin || dn.s > this.sMax) continue;
      const x = this.px(dn.s, dn.u), y = this.py(dn.s);
      ctx.save();
      ctx.translate(x, y);
      switch (dn.loai) {
        case 'bangTien':
          ctx.fillStyle = '#d8f4ff';
          ctx.beginPath();
          ctx.moveTo(0, -46); ctx.lineTo(14, -10); ctx.lineTo(5, -10); ctx.lineTo(5, 40); ctx.lineTo(-5, 40); ctx.lineTo(-5, -10); ctx.lineTo(-14, -10);
          ctx.closePath();
          ctx.fill();
          break;
        default: {
          const mau = dn.loai === 'hoaCau' ? ['#fff3a0', '#ff6a1f'] : dn.loai === 'loiCau' ? ['#fff27a', '#9b5cff'] : dn.loai === 'botNuoc' ? ['#ffffff', '#4fb3ff'] : ['#e2c6ff', '#4a1a7a'];
          const rr = dn.loai === 'loiCau' ? 36 : 28;
          const g = ctx.createRadialGradient(0, 0, 3, 0, 0, rr);
          g.addColorStop(0, mau[0]!);
          g.addColorStop(1, mau[1]!);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, rr * (1 + 0.1 * Math.sin(t * 30)), 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  private veHieuUng(ctx: CanvasRenderingContext2D, d: DuaRong, r: Rong): void {
    for (const h of d.hieu) {
      if (h.s < this.sMin - 400 || h.s > this.sMax + 400) continue;
      const k = h.t / h.dai;
      const x = this.px(h.s, h.u), y = this.py(h.s);
      ctx.save();
      ctx.globalAlpha = 1 - k;
      switch (h.loai) {
        case 'bomNo':
          ctx.globalAlpha = 1;
          ctx.translate(x, y);
          ctx.scale(BOM_NO_TO, BOM_NO_TO);
          this.veMc(ctx, 'bom', BOM_NO[Math.min(BOM_NO.length - 1, Math.floor(k * BOM_NO.length))]!, false);
          break;
        case 'no': case 'khien': case 'hoiSinh':
          ctx.strokeStyle = h.loai === 'khien' ? (h.mau ?? '#9fe8ff') : h.mau ?? '#ffb347';
          ctx.fillStyle = h.loai === 'no' ? h.mau ?? '#ffb347' : 'rgba(0,0,0,0)';
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.arc(x, y, 40 + k * 120, 0, TAU);
          if (h.loai === 'no') { ctx.globalAlpha = (1 - k) * 0.6; ctx.fill(); }
          else ctx.stroke();
          break;
        case 'set': {
          ctx.strokeStyle = '#fff27a';
          ctx.lineWidth = 10;
          ctx.beginPath();
          let yy = y - 900;
          ctx.moveTo(x, yy);
          for (let i = 0; i < 8; i++) { yy += 112; ctx.lineTo(x + (i % 2 ? 40 : -40), yy); }
          ctx.lineTo(x, y);
          ctx.stroke();
          break;
        }
        case 'phun': {
          const g = ctx.createLinearGradient(x, y, x, y - 340);
          g.addColorStop(0, 'rgba(255,240,150,0.95)');
          g.addColorStop(1, 'rgba(255,80,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(x - 20, y);
          ctx.lineTo(x - LW * 1.5, y - 340);
          ctx.lineTo(x + LW * 1.5, y - 340);
          ctx.lineTo(x + 20, y);
          ctx.fill();
          break;
        }
        case 'bang': case 'chop': case 'luot': {
          const x2 = h.loai === 'luot' ? this.px(h.s, h.u2 ?? h.u) : this.px(h.s2 ?? h.s, h.u2 ?? h.u);
          const y2 = this.py(h.s2 ?? h.s);
          ctx.strokeStyle = h.loai === 'bang' ? '#bfefff' : h.mau ?? '#ffffff';
          ctx.lineWidth = h.loai === 'chop' ? 26 : 14;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          break;
        }
        case 'tim':
          this.chu(ctx, '❤️', x, y - 80 - k * 120, 60, '#ff4d6d');
          break;
        case 'vay':
          ctx.strokeStyle = '#ffd23f';
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.arc(x, y, 30 + k * 70, 0, TAU);
          ctx.stroke();
          break;
        case 'roi':
          break;
      }
      ctx.restore();
    }
    // Rồng đang chết: dấu chỗ rơi
    if (r.chet > 0) this.chu(ctx, '💀', this.px(r.s, Math.max(-0.5, Math.min(SO_LUONG - 0.5, r.u))), this.py(r.s), 80, '#ffffff');
  }

  /** Chữ bay của người đang xem nửa này */
  private veChu(ctx: CanvasRenderingContext2D, d: DuaRong, r: Rong): void {
    for (const c of d.chu) {
      if (c.p !== r.nguoi) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, 2 * (1.4 - c.t));
      this.chu(ctx, c.text, this.px(c.s, c.u), this.py(c.s) - c.t * 120, 44, c.mau);
      ctx.restore();
    }
  }

  /** Chữ có viền đen, thu nhỏ cho vừa bề rộng tối đa */
  private chuVua(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, co: number, mau: string, rong: number): void {
    ctx.font = `bold ${co}px ${FONT}`;
    const w = ctx.measureText(text).width;
    this.chu(ctx, text, x, y, w > rong ? Math.max(14, Math.floor((co * rong) / w)) : co, mau);
  }

  /** Chữ có viền đen cho dễ đọc */
  private chu(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, co: number, mau: string, canh: CanvasTextAlign = 'center'): void {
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

  // ─── HUD mỗi nửa ───

  private veHud(ctx: CanvasRenderingContext2D, d: DuaRong, r: Rong, x0: number, w: number, H: number, t: number): void {
    // Bom Mây: màn hình mờ trắng
    if (r.mu > 0) {
      ctx.fillStyle = `rgba(245,248,255,${0.82 * Math.min(1, r.mu)})`;
      ctx.fillRect(x0, 0, w, H);
    }
    // Vảy (hạng và tim nằm ở thanh đen bên, veHangTim())
    const phan = Math.min(10, Math.floor(r.vay / VAY_MOI));
    this.chu(ctx, `✦ ${r.vay}${phan ? ` (+${phan}%)` : ''}`, x0 + 18, 40, 24, '#ffd23f', 'left');
    // Trạng thái đang có
    const tt: string[] = [];
    if (r.khien > 0) tt.push(`🛡️${Math.ceil(r.khien)}`);
    if (r.longKhi > 0) tt.push(`💨${Math.ceil(r.longKhi)}`);
    if (r.giap > 0) tt.push(`🪨${Math.ceil(r.giap)}`);
    if (r.cuoiGio > 0) tt.push(`🍃${Math.ceil(r.cuoiGio)}`);
    if (r.hoaThan > 0) tt.push(`☄️${Math.ceil(r.hoaThan)}`);
    if (r.namCham > 0) tt.push(`🧲${Math.ceil(r.namCham)}`);
    if (r.dongBang > 0) tt.push(`❄️${Math.ceil(r.dongBang)}`);
    if (r.bong > 0) tt.push(`🫧${Math.ceil(r.bong)}`);
    if (r.cham > 0) tt.push(`🐢${Math.ceil(r.cham)}`);
    if (tt.length) this.chu(ctx, tt.join(' '), x0 + 18, 74, 22, '#ffffff', 'left');
    // Cảnh báo Rết Đá sau lưng, gió
    const re = d.ret;
    if (re.chay && !re.xong && r.s > re.s - 200 && r.s - re.s < 1600 && !re.daDop.has(r.id) && Math.sin(t * 12) > -0.3)
      this.chu(ctx, '⚠ RẾT ĐÁ ĐUỔI SAU LƯNG!', x0 + w / 2, H - 70, 30, '#ff5a3a');
    if (d.dem <= 0 && d.gio !== 1) this.chu(ctx, d.gio > 1 ? '🌬 GIÓ XUÔI' : '🌬 GIÓ NGƯỢC', x0 + w / 2, H * 0.2, 24, d.gio > 1 ? '#bfffbf' : '#ffbfbf');
    // Chết: đếm ngược hồi sinh
    if (r.chet > 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x0, 0, w, H);
      if (r.loai) this.chu(ctx, '💀 HẾT LƯỢT HỒI SINH: BỊ LOẠI', x0 + w / 2, H * 0.46, 44, '#ff6b6b');
      else {
        this.chu(ctx, 'HỒI SINH', x0 + w / 2, H * 0.4, 44, '#ffffff');
        this.chu(ctx, String(Math.ceil(r.chet)), x0 + w / 2, H * 0.52, 130, '#ffd23f');
      }
      if (r.chetVi) this.chuVua(ctx, `💀 ${r.chetVi}`, x0 + w / 2, H * 0.66, 30, '#ff9a8a', w - 40);
    }
    // Đếm ngược xuất phát
    if (d.dem > 0) this.chu(ctx, String(Math.ceil(d.dem)), x0 + w / 2, H * 0.45, 160, '#ffd23f');
    else if (d.t - DEM_NGUOC < 0.8) this.chu(ctx, 'BAY!', x0 + w / 2, H * 0.45, 130, '#7dff7d');
  }

  /** 3 nút skill của rồng r (X · Y · B) xếp dọc từ dưới lên trên thanh đen bên, tâm các nút ở ds (vòng hồi chiêu + số giây) */
  veNutSkill(ctx: CanvasRenderingContext2D, r: Rong, ds: { x: number; y: number }[], rr: number, nutTrai: boolean): void {
    for (let k = 0; k < 3 && k < ds.length; k++) {
      const { x: cx, y: cy } = ds[k]!;
      const sk = r.dl.skill[k]!;
      const hoi = r.hoi[k]!;
      ctx.save();
      if (hoi <= 0) { ctx.shadowColor = MAU_NUT[k]!; ctx.shadowBlur = 12; }
      ctx.fillStyle = '#0d1420';
      ctx.strokeStyle = MAU_NUT[k]!;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.font = `${Math.round(rr * 1.05)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(sk.icon, cx, cy + 2);
      if (hoi > 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.62)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, hoi / sk.hoi));
        ctx.closePath();
        ctx.fill();
        this.chu(ctx, String(Math.ceil(hoi)), cx, cy, Math.round(rr * 0.8), '#ffffff');
      }
      this.chu(ctx, NUT_SKILL[k]!, cx + (nutTrai ? -1 : 1) * rr * 0.85, cy - rr * 0.8, 15, MAU_NUT[k]!);
    }
  }

  /** Nút vật phẩm đang giữ (A) trên thanh đen bên, ngay trên 3 nút skill; trống thì mờ */
  veNutVp(ctx: CanvasRenderingContext2D, r: Rong, cx: number, cy: number, rr: number, nutTrai: boolean): void {
    const mauP = MAU_NGUOI[r.nguoi] ?? '#ffffff';
    ctx.save();
    if (r.vp) { ctx.shadowColor = mauP; ctx.shadowBlur = 12; }
    ctx.globalAlpha = r.vp ? 1 : 0.45;
    ctx.fillStyle = '#0d1420';
    ctx.strokeStyle = mauP;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (r.vp) {
      ctx.font = `${Math.round(rr * 1.05)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(VP_ICON[r.vp], cx, cy + 2);
    }
    this.chu(ctx, 'A', cx + (nutTrai ? -1 : 1) * rr * 0.85, cy - rr * 0.8, 15, '#7dff7d');
  }

  /** Hạng (n/6) và tim trên thanh đen bên, xếp dọc từ yDuoi trở lên: tim dưới, hạng trên cùng */
  veHangTim(ctx: CanvasRenderingContext2D, d: DuaRong, r: Rong, x: number, yDuoi: number): void {
    for (let i = 0; i < TIM_MAX; i++) {
      ctx.save();
      ctx.translate(x, yDuoi - i * 34);
      ctx.scale(0.75, 0.75);
      this.veTim(ctx, 0, 0, i < r.tim);
      ctx.restore();
    }
    // Lượt hồi sinh còn lại, trên tim
    const con = Math.max(0, HOI_SINH_LAN - r.lanChet);
    this.chu(ctx, `🔁 ${con}`, x, yDuoi - TIM_MAX * 34 - 8, 24, con > 0 ? '#9fe8ff' : '#ff6b6b');
    // Chưa xuất phát thì chưa có hạng
    if (d.dem <= 0) this.chu(ctx, `${r.hang}/${d.rong.length}`, x, yDuoi - TIM_MAX * 34 - 44, 28, r.hang === 1 ? '#ffd23f' : '#ffffff');
  }

  private veTim(ctx: CanvasRenderingContext2D, x: number, y: number, day: boolean): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-24, -4, -14, -22, 0, -10);
    ctx.bezierCurveTo(14, -22, 24, -4, 0, 12);
    ctx.fillStyle = day ? '#ff3b5c' : 'rgba(0,0,0,0.5)';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

}

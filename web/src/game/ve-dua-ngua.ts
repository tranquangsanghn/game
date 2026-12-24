// Vẽ map đua ngựa Mông Cổ (Canvas 2D): màn hình chia đôi dọc, mỗi nửa một camera bám một người chơi, giữa là bản đồ nhỏ.
// Chỉ đọc dữ liệu của DuaNgua, không đổi trạng thái. Chỉ vẽ những gì nằm trong khung nhìn của từng nửa (lọc theo s).
// Gọi từ VeCanvas.ve() thay cho thế giới khi đang đua (xem mục "Nguyên tắc đua ngựa" trong CLAUDE.md).
import {
  CHANG, DUONG_DAI, LW, SO_LUONG, LUOT, NGUA_GAP, VP_ICON, VP_TEN, VP_MO, TOC_CHET, XU_MOI, DEM_NGUOC, HOI_SINH, SOI_BAO, SOI_LAO, LUA_BAO, LUA_PHUN,
  NHAY_T, TAT_DAI, TAT_CUA, TAT_HO, TAT_HO_RONG,
  changCua, nhipSoi, nhipLua, tamDuong, tamLon, xLuong, type ChuongNgai, type DuaNgua, type TayDua, type LoaiVp,
} from './dua-ngua';
import { HINH_KHOI, type TenHinh } from './khoi-hinh';
import type { KhungSprite } from './sprite';

type Ctx = CanvasRenderingContext2D;
const TAU = Math.PI * 2;

/** Người chơi theo thứ tự tượng từ trái sang phải (ki = chỉ số tượng): tượng bên trái điều khiển nửa màn hình / thanh đen bên trái */
export const nguaTheoBen = (d: DuaNgua): TayDua[] => {
  const ds = d.dua.filter((r) => r.nguoi >= 0).sort((a, b) => a.ki - b.ki);
  // Người hết lượt đổi ngựa (bị loại hẳn) thì bỏ nửa màn hình của họ: màn chuyển sang chế độ 1 người cho người còn lại
  const con = ds.filter((r) => !r.loai);
  return con.length ? con : ds;
};

/** Atlas khối vuông (tools/tao-atlas-ngua.py): hàng 0–5 sáu con ngựa theo NGUA · 6 ngựa đá · 7 kỵ sĩ cưỡi · 8 kỵ sĩ chạy bộ · 9 thú và lính */
export const SP_NGUA: KhungSprite = { atlas: 'assets/game/ngua_atlas.webp', atlasW: 3000, atlasH: 2300, w: 200, h: 230, cot: 15, neoX: 100, neoY: 165 };
export const NGUA_HANG_DA = 6;
export const NGUA_KHUNG = { dung: 0, phi: [1, 2, 3, 4, 5, 6], trai: [7, 8, 9, 10], phai: [11, 12, 13, 14] };
const K_CUOI = 7 * 15, K_BO = 8 * 15, K_THU = 9 * 15;
const CUU = K_THU, SOI = K_THU + 2, HOANG = K_THU + 5, UNG = K_THU + 9, LINH = K_THU + 11;
/** Chỗ ngồi trên lưng ngựa so với điểm neo */
const YEN_Y = -46;
/** Độ phóng ngựa / người chạy bộ trên đường đua */
const NGUA_TO = 1.4;

/** Các hình do bộ vẽ chính (VeCanvas) cung cấp, đều vẽ tại gốc toạ độ hiện tại */
export interface HinhDua {
  /** Viên ngọc rồng 6 sao */
  ngoc: (ctx: Ctx, x: number, y: number, k: number) => void;
  /** Một khung atlas SP_NGUA */
  ngua: (ctx: Ctx, khung: number, lat?: boolean) => void;
  /** Nhân vật của người chơi p: 'dung' nhìn ngang (bản đồ nhỏ), 'lung' nhìn từ sau (di = đang chạy) */
  nguoi: (ctx: Ctx, p: number, kieu: 'dung' | 'lung', di: boolean) => void;
  /** Cảnh vật khối vuông của thế giới mở (chân ở gốc) */
  canh: (ctx: Ctx, hinh: TenHinh) => void;
}

/** Bề rộng dải giữa hai nửa (bản đồ nhỏ) */
const GIUA_W = 220;
const FONT = 'Khoi, system-ui, sans-serif';
/** Màu người chơi: P1 xanh, P2 đỏ */
export const MAU_NGUOI = ['#4da3ff', '#ff5a5a'];
/** Bản đồ nhỏ: mép trên (dưới nửa vòng tròn avatar) và mép dưới (px màn hình), cỡ hình nhân vật người chơi */
const BD_TREN = 88;
const BD_DUOI = 26;
const NV_CAO = 64;
const BD_NV_R = 14;
/** Biên giới Mông Cổ (kinh, vĩ độ) */
const MONG_CO: [number, number][] = [
  [87.8, 49.2], [89.7, 49.8], [92.3, 50.8], [94.3, 50.5], [97.3, 49.8], [98.3, 50.5], [98.9, 52.1], [102.2, 51.4], [102.3, 50.6], [106, 50.3], [108.5, 49.4], [113, 49.6], [116.7, 49.8], [115.6, 47.9],
  [119.7, 47.1], [119.9, 46.7], [116, 46.3], [113.6, 44.8], [111.9, 45], [111.8, 43.7], [109.5, 42.4], [105, 41.6], [101.5, 42.5], [96.4, 42.8], [95.3, 44.3], [91, 45.2], [90.9, 46.8], [88, 48.6],
];
const MAU_NUT = ['#4da3ff', '#ffd23f', '#ff5a5a'];
const MAU_VP: Record<LoaiVp, string> = { khien: '#6fd3ff', coThan: '#6fe06a', tenLua: '#ff7a2f', tim: '#ff4d6d', thienLoi: '#c38bff' };

/** Phong cảnh từng chặng: nền đất (2 tông), mặt đường (2 tông), vách mép đường, vực, cảnh vật hai bên, biểu tượng trên bản đồ nhỏ */
interface Canh { dat: string; dat2: string; duong: string; duong2: string; vach: string; vuc: string; vat: TenHinh[]; icon: string }
const CANH: Canh[] = [
  { dat: '#e0b766', dat2: '#d2a552', duong: '#caa05a', duong2: '#c0954f', vach: '#b98a45', vuc: '#7a5526', vat: ['coKho', 'coKho', 'daCuoi', 'xuongRong', 'leuCo'], icon: '🏜️' },
  { dat: '#9fb0b8', dat2: '#8d9fa9', duong: '#c3d6df', duong2: '#b4cad5', vach: '#6e7f8a', vuc: '#2c4a5e', vat: ['tangBang', 'daCuoi', 'luongTuyet', 'thongTuyet'], icon: '🧊' },
  { dat: '#c4693a', dat2: '#b45b30', duong: '#b0764a', duong2: '#a46b41', vach: '#8a3f22', vuc: '#4a1f12', vat: ['daDoTo', 'daDoVua', 'mesa', 'daDoNho', 'coKho'], icon: '⛰️' },
  { dat: '#86b04a', dat2: '#7aa440', duong: '#a99a5c', duong2: '#9e8f53', vach: '#7d6a3c', vuc: '#3d5a24', vat: ['leuCo', 'coXanh', 'hoa', 'leuCo', 'rom', 'coXanh'], icon: '🐎' },
  { dat: '#6fa353', dat2: '#639748', duong: '#9a9468', duong2: '#8f895f', vach: '#6b6b64', vuc: '#2b6f9e', vat: ['thong', 'daCuoi', 'soi', 'coXanh'], icon: '🌊' },
  { dat: '#a5a35c', dat2: '#989650', duong: '#b8a888', duong2: '#ac9c7d', vach: '#8d6a50', vuc: '#54432f', vat: ['truongThanh', 'chuaThap', 'leuCo', 'tru', 'coKho'], icon: '🏯' },
  { dat: '#5b5250', dat2: '#4f4745', duong: '#7a6a62', duong2: '#6f6059', vach: '#3b3230', vuc: '#d9531e', vat: ['daDoVua', 'daCuoi', 'daDoNho', 'thong'], icon: '🌋' },
  { dat: '#4f8a45', dat2: '#457d3c', duong: '#8f7f56', duong2: '#84754e', vach: '#5a4630', vuc: '#234a24', vat: ['thong', 'thong', 'thong', 'bui', 'namDo'], icon: '🌲' },
  { dat: '#e3edf3', dat2: '#d3e2eb', duong: '#a9d8ee', duong2: '#9bcfe8', vach: '#8fb2c6', vuc: '#1f5f8a', vat: ['thongTuyet', 'luongTuyet', 'tangBang', 'nguoiTuyet'], icon: '❄️' },
  { dat: '#7fb64a', dat2: '#73aa40', duong: '#b9a468', duong2: '#ad985e', vach: '#c23230', vuc: '#3d5a24', vat: ['leuCo', 'leuCo', 'hoa', 'rom', 'hangRao'], icon: '🏆' },
];

/** Hash số nguyên → 0..1 (cảnh vật cố định theo ô) */
const bam = (n: number): number => {
  let x = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d);
  x ^= x >>> 15;
  x = Math.imul(x, 0x2c1b3c6d);
  return (((x ^ (x >>> 12)) >>> 0) % 10000) / 10000;
};
/** Pha màu hex với trắng (k > 0) / đen (k < 0), nhớ lại kết quả */
const mauNho = new Map<string, string>();
const sang = (m: string, k: number): string => {
  const kh = m + k;
  let r = mauNho.get(kh);
  if (!r) {
    const g = m[0] === '#' ? [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16)) : m.match(/\d+/g)!.map(Number);
    const v = g.map((c) => Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k)));
    mauNho.set(kh, (r = `rgb(${v.join(',')})`));
  }
  return r;
};

export class VeDuaNgua {
  // Khung nhìn của nửa đang vẽ (đặt trong veNua)
  private camS = 0;
  private camX = 0;
  private k = 1;
  private sMin = 0;
  private sMax = 0;
  /** Nửa bề rộng khung nhìn (đơn vị đường đua) */
  private nua = 0;
  private h!: HinhDua;

  private khung(so: number, W: number): [number, number][] {
    return so > 1 ? [[0, W / 2 - GIUA_W / 2], [W / 2 + GIUA_W / 2, W / 2 - GIUA_W / 2]] : [[0, W - GIUA_W]];
  }

  /** Vẽ cả màn đua vào khung 0..W × 0..H */
  ve(ctx: Ctx, d: DuaNgua, W: number, H: number, t: number, h: HinhDua): void {
    this.h = h;
    const xem = nguaTheoBen(d);
    if (!xem.length) xem.push(d.dua[0]!);
    const khung = this.khung(xem.length, W);
    xem.forEach((r, i) => {
      const [x0, w] = khung[i]!;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, 0, w, H);
      ctx.clip();
      this.veNua(ctx, d, r, x0, w, H, t);
      ctx.restore();
    });
    this.veBanDo(ctx, d, xem.length > 1 ? W / 2 : W - GIUA_W / 2, H);
  }

  /** Màn hướng dẫn trước khi đua: mỗi nửa màn hình một bảng cho người đó, đè lên đường đua đứng yên; san[p] = người p đã bấm A */
  veHuongDan(ctx: Ctx, d: DuaNgua, W: number, H: number, t: number, san: boolean[]): void {
    const xem = nguaTheoBen(d);
    const khung = this.khung(xem.length, W);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, W, H);
    xem.forEach((r, i) => {
      const [x0, w] = khung[i]!;
      const dl = r.dl, le = Math.max(18, w * 0.05);
      const bx = x0 + le, bw = w - 2 * le, by = 70, bh = H - 96;
      ctx.fillStyle = 'rgba(14,18,32,0.95)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.lineWidth = 5;
      ctx.strokeStyle = dl.mau;
      ctx.strokeRect(bx, by, bw, bh);
      const cx = bx + bw / 2, tx = bx + 28, rong = bw - 56;
      let y = by + 38;
      this.chuVua(ctx, `🐎 ${r.ten} cưỡi ${dl.ten}`, cx, y, 42, dl.mau2, rong);
      y += 42;
      const dong = (text: string, co: number, mau: string, cach: number) => {
        ctx.font = `bold ${co}px ${FONT}`;
        const wt = ctx.measureText(text).width;
        this.chu(ctx, text, tx, y, wt > rong ? Math.max(13, Math.floor((co * rong) / wt)) : co, mau, 'left');
        y += cach;
      };
      dong('🏆 Về đích đầu tiên nhận ngọc rồng 6 sao', 23, '#7dff7d', 30);
      dong('⬆ chạy nhanh · ⬇ chậm lại · ⬅ ➡ đổi luồng · A dùng vật phẩm', 23, '#ffffff', 40);
      dong('🐎 CƯỠI NGỰA', 28, '#ffd23f', 34);
      dl.skill.forEach((sk, k) => {
        this.nutNho(ctx, tx + 16, y, k);
        this.chuTrai(ctx, `${sk.icon} ${sk.ten}: ${sk.mo}`, tx + 42, y, 21, '#ffffff', rong - 42);
        y += 36;
      });
      this.nutNho(ctx, tx + 16, y, 2);
      this.chuTrai(ctx, 'Xuống ngựa chạy bộ', tx + 42, y, 21, '#ffffff', rong - 42);
      y += 42;
      dong(`🏃 CHẠY BỘ (chậm hơn ngựa ${NGUA_GAP} lần, nhưng lách rất nhanh)`, 28, '#ffd23f', 34);
      ['Nhảy qua hàng rào, hố', 'Đấm người cưỡi ngựa bên cạnh để cướp ngựa', 'Lên lại ngựa của mình'].forEach((s, k) => {
        this.nutNho(ctx, tx + 16, y, k);
        this.chuTrai(ctx, s, tx + 42, y, 21, '#ffffff', rong - 42);
        y += 36;
      });
      y += 4;
      dong('🕳 Biển ĐƯỜNG TẮT: xuống ngựa rồi rẽ vào hang, ngựa không chui lọt', 21, '#7dffb0', 34);
      dong('🎁 VẬT PHẨM (chạy qua ô để nhặt, bấm A để dùng)', 24, '#ffd23f', 30);
      for (const vp of ['khien', 'coThan', 'tenLua', 'tim', 'thienLoi'] as LoaiVp[]) dong(`${VP_ICON[vp]} ${VP_TEN[vp]}: ${VP_MO[vp]}`, 20, '#c9d3ea', 25);
      y += 4;
      dong(`⚠ Phi nhanh hơn ${Math.round(TOC_CHET * 100)}% mà đâm vật chắn, hoặc dính đòn: mất ngựa`, 20, '#ff9a7a', 27);
      dong(`🏕 Mất ngựa thì chạy bộ tới trạm lấy ngựa mới (${LUOT} lượt, hết lượt là bị loại)`, 20, '#9fe8ff', 27);
      const yA = by + bh - 34;
      if (san[r.nguoi]) this.chuVua(ctx, xem.length > 1 ? '✔ ĐÃ SẴN SÀNG · CHỜ ĐỒNG ĐỘI' : '✔ ĐÃ SẴN SÀNG', cx, yA, 30, '#7dff7d', rong);
      else this.chuVua(ctx, 'Nhấn A để bắt đầu đua', cx, yA, 32 + 2 * Math.sin(t * 5), '#ffffff', rong);
    });
  }

  private nutNho(ctx: Ctx, x: number, y: number, k: number): void {
    ctx.fillStyle = MAU_NUT[k]!;
    ctx.fillRect(x - 15, y - 15, 30, 30);
    this.chu(ctx, 'XYB'[k]!, x, y + 1, 23, '#ffffff');
  }

  // ─── Một nửa màn hình ───

  private veNua(ctx: Ctx, d: DuaNgua, r: TayDua, x0: number, w: number, H: number, t: number): void {
    if (r.tat) {
      this.veTat(ctx, d, r, x0, w, H, t);
      this.veHud(ctx, d, r, x0, w, H, t);
      return;
    }
    const yP = H * 0.76;
    this.k = Math.min(0.62, w / 1420);
    this.camS = r.s;
    this.camX = tamDuong(r.s);
    this.sMin = this.camS - (H - yP) / this.k - 300;
    this.sMax = this.camS + yP / this.k + 350;
    this.nua = w / 2 / this.k;
    ctx.save();
    ctx.translate(x0 + w / 2, yP);
    ctx.scale(this.k, this.k);
    this.veNen(ctx, d, t);
    this.veCanh(ctx, d);
    this.veDich(ctx, t);
    this.veVatPham(ctx, d, t);
    // Vật trên đường và người vẽ từ xa tới gần (vật ở gần che vật ở xa)
    const xep: { s: number; ve: () => void }[] = [];
    for (const c of d.cn) if (c.song && c.s + c.dai >= this.sMin && c.s <= this.sMax) xep.push({ s: c.loai === 'vach' ? c.s + c.dai : c.s, ve: () => this.veChuongNgai(ctx, d, c, t) });
    for (const o of d.dua) if (o.s >= this.sMin && o.s <= this.sMax && !o.tat && o.chet <= 0 && !o.loai) xep.push({ s: o.s, ve: () => this.veTay(ctx, o, t, o === r) });
    xep.sort((a, b) => b.s - a.s);
    for (const x of xep) x.ve();
    this.veBao(ctx, d, t);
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

  /** Vẽ đường gấp khúc theo luồng u (cộng lệch dx) từ s = a tới b */
  private vachDoc(ctx: Ctx, a: number, b: number, u: number, dx = 0): void {
    ctx.beginPath();
    for (let s = a; ; s = Math.min(b, s + 100)) {
      ctx.lineTo(this.px(s, u) + dx, this.py(s));
      if (s >= b) break;
    }
  }

  /** Khối hộp nhìn chếch: (x, y) = giữa cạnh đáy trước, rộng w, sâu dd, cao c */
  private hop(ctx: Ctx, x: number, y: number, w: number, dd: number, c: number, mau: string): void {
    ctx.fillStyle = sang(mau, -0.7);
    ctx.fillRect(x - w / 2 - 3, y - c - dd - 3, w + 6, c + dd + 6);
    ctx.fillStyle = sang(mau, 0.18);
    ctx.fillRect(x - w / 2, y - c - dd, w, dd);
    ctx.fillStyle = sang(mau, -0.18);
    ctx.fillRect(x - w / 2, y - c, w, c);
  }

  // ─── Đất, đường, cảnh hai bên ───

  private veNen(ctx: Ctx, d: DuaNgua, t: number): void {
    const X = this.nua + 20, s0 = this.sMin, s1 = this.sMax;
    const O = 160;
    for (let c = 0; c < CHANG.length; c++) {
      const a = c === 0 ? s0 : Math.max(s0, CHANG[c]!.s0), b = c === CHANG.length - 1 ? s1 : Math.min(s1, CHANG[c]!.s1);
      if (b <= a) continue;
      ctx.fillStyle = CANH[c]!.dat;
      ctx.fillRect(-X, this.py(b), 2 * X, b - a + 1);
      // Mặt đường
      const nr = (SO_LUONG / 2) * LW + 20;
      ctx.fillStyle = CANH[c]!.duong;
      ctx.beginPath();
      for (let s = a; ; s = Math.min(b, s + 100)) { ctx.lineTo(tamDuong(s) - this.camX - nr, this.py(s)); if (s >= b) break; }
      for (let s = b; ; s = Math.max(a, s - 100)) { ctx.lineTo(tamDuong(s) - this.camX + nr, this.py(s)); if (s <= a) break; }
      ctx.fill();
    }
    // Mảng vuông đậm nhạt trên đất và mặt đường (hash theo ô cố định trên thế giới)
    for (let j = Math.floor(s0 / O); j * O < s1; j++) {
      const c = CANH[changCua(j * O)]!;
      for (let i = Math.floor((this.camX - X) / O); i * O < this.camX + X; i++) {
        const h = bam(j * 7919 + i * 131);
        if (h > 0.3) continue;
        const x = i * O - this.camX, tr = Math.abs(x + O / 2 + this.camX - tamDuong(j * O)) < (SO_LUONG / 2) * LW - 60;
        ctx.fillStyle = tr ? c.duong2 : c.dat2;
        const q = h < 0.12 ? O : O / 2;
        ctx.fillRect(x + (h < 0.2 ? 0 : O / 2), this.py(j * O) - q, q, q);
      }
    }
    // Vực hở / vách đá ở hai mép
    for (const b of d.bien) {
      const a = Math.max(b.s0, s0, 0), e = Math.min(b.s1, s1, DUONG_DAI);
      if (e <= a) continue;
      const c = CANH[changCua((b.s0 + b.s1) / 2)]!;
      for (const ben of [-1, 1] as const) {
        const u = ben < 0 ? -0.5 : SO_LUONG - 0.5;
        ctx.lineCap = 'butt';
        if ((ben < 0 ? b.trai : b.phai) === 'ho') {
          for (const [lech, rong, m] of [[165, 290, c.vuc], [190, 240, sang(c.vuc, -0.35)], [215, 190, sang(c.vuc, -0.6)]] as const) {
            this.vachDoc(ctx, a, e, u, ben * lech);
            ctx.strokeStyle = m;
            ctx.lineWidth = rong;
            ctx.stroke();
          }
          this.vachDoc(ctx, a, e, u, ben * 14);
          ctx.strokeStyle = '#ff4a3a';
          ctx.lineWidth = 12;
          ctx.setLineDash([46, 40]);
          ctx.lineDashOffset = this.py(a) % 86;
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          this.vachDoc(ctx, a, e, u, ben * 34);
          ctx.strokeStyle = sang(c.vach, -0.55);
          ctx.lineWidth = 62;
          ctx.stroke();
          ctx.strokeStyle = c.vach;
          ctx.lineWidth = 50;
          ctx.stroke();
          // Khe giữa các khối đá
          ctx.fillStyle = sang(c.vach, -0.4);
          for (let s = Math.ceil(a / 70) * 70; s < e; s += 70) ctx.fillRect(this.px(s, u) + ben * 34 - 25, this.py(s), 50, 6);
          ctx.fillStyle = sang(c.vach, 0.25);
          for (let s = Math.ceil(a / 70) * 70; s < e; s += 70) if (bam(s * 3 + ben) < 0.5) ctx.fillRect(this.px(s, u) + ben * 34 - 20, this.py(s) - 60, 26, 26);
        }
      }
    }
    // Vạch chia luồng
    const la = Math.max(0, s0), lb = Math.min(DUONG_DAI, s1);
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 7;
    ctx.setLineDash([60, 60]);
    if (lb > la) for (let l = 0.5; l < SO_LUONG - 1; l++) {
      this.vachDoc(ctx, la, lb, l);
      ctx.lineDashOffset = this.py(la) % 120;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;
    // Đoạn tách nhánh: vách giữa hai nhánh, nhánh phải có gió đẩy
    for (const n of d.nhanh) {
      if (n.s1 < s0 || n.s0 > s1) continue;
      for (let s = Math.min(n.s1, Math.ceil(s1 / 90) * 90); s >= Math.max(n.s0, s0 - 90); s -= 90) this.hop(ctx, this.px(s, 2.5), this.py(s), 38, 60, 34, CANH[changCua(s)]!.vach);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 6;
      for (let k = 0; k < 9; k++) {
        const s = Math.floor(s0 / 400) * 400 + k * 400 + ((t * 900 + k * 137) % 400);
        if (s > n.s0 && s < n.s1 - 160) { this.vachDoc(ctx, s, s + 150, 3 + bam(k + 5) * 2); ctx.stroke(); }
      }
    }
    // Vạch xuất phát và trạm ngựa
    if (s0 < 60) this.caro(ctx, 40, 2);
    for (const m of d.tram) {
      if (m <= 0 || m < s0 || m > s1) continue;
      ctx.fillStyle = 'rgba(255,214,90,0.4)';
      ctx.fillRect(this.px(m, -0.5), this.py(m) - 28, SO_LUONG * LW, 56);
      ctx.fillStyle = '#c23230';
      for (let i = 0; i < 12; i++) ctx.fillRect(this.px(m, -0.5) + i * LW * 0.5 + 12, this.py(m) - 8, LW * 0.5 - 24, 16);
    }
  }

  private caro(ctx: Ctx, s: number, hang: number): void {
    const o = 45, x0 = this.px(s, -0.5);
    for (let j = 0; j < hang; j++) for (let i = 0; i < (SO_LUONG * LW) / o; i++) {
      ctx.fillStyle = (i + j) % 2 ? '#1a1a1a' : '#ffffff';
      ctx.fillRect(x0 + i * o, this.py(s) - (j + 1) * o, o, o);
    }
  }

  /** Cảnh vật hai bên đường: rải cố định theo hash, từ xa tới gần; trạm ngựa có lều và ngựa đứng chờ; cửa đường tắt */
  private veCanh(ctx: Ctx, d: DuaNgua): void {
    const O = 330, mep = (SO_LUONG / 2) * LW;
    for (let j = Math.ceil(this.sMax / O); j * O > this.sMin; j--) {
      const s = j * O;
      for (const ben of [-1, 1] as const) {
        const b = d.bienTai(Math.max(0, s));
        const ho = s > 0 && s < DUONG_DAI && (ben < 0 ? b.trai : b.phai) === 'ho';
        // Gần cửa đường tắt thì để trống cho dễ thấy
        if (d.tat.some((g) => g.ben === ben && ((s > g.s0 - 1100 && s < g.s0 + TAT_CUA + 300) || Math.abs(s - g.s1) < 350))) continue;
        const tram = d.tram.find((m) => m > 0 && m >= s && m < s + O);
        if (tram !== undefined) { this.veTram(ctx, tram, ben, ho ? 330 : 90); continue; }
        for (let q = 0; q < 2; q++) {
          const h = bam(j * 977 + ben * 31 + q * 5555);
          if (h > 0.62) continue;
          const c = CANH[changCua(s)]!, hinh = c.vat[Math.floor(bam(j * 53 + ben * 7 + q * 91) * c.vat.length)]!;
          const [tr, ph] = HINH_KHOI[hinh].than as [number, number];
          const cach = (ho ? 330 : 90) + h * 420 + q * 520, tam = tamDuong(s) - this.camX;
          const x = ben < 0 ? tam - mep - cach - ph : tam + mep + cach + tr;
          if (Math.abs(x) > this.nua + 450) continue;
          ctx.save();
          ctx.translate(x, this.py(s + h * 200));
          this.h.canh(ctx, hinh);
          ctx.restore();
        }
      }
    }
    for (const g of d.tat) this.veCuaTat(ctx, g.s0, g.s1, g.ben);
  }

  private veTram(ctx: Ctx, m: number, ben: number, cach: number): void {
    const x = tamDuong(m) - this.camX + ben * ((SO_LUONG / 2) * LW + cach + 60), y = this.py(m);
    ctx.save();
    ctx.translate(x + ben * 280, y - 40);
    this.h.canh(ctx, 'leuCo');
    ctx.restore();
    // Cờ trạm và ngựa đứng chờ
    this.hop(ctx, x, y, 14, 10, 190, '#8a5a2c');
    ctx.fillStyle = '#2f6fd8';
    ctx.fillRect(x + 7, y - 196, 92, 54);
    ctx.fillStyle = '#c23230';
    ctx.fillRect(x + 7, y - 196, 30, 54);
    ctx.fillRect(x + 69, y - 196, 30, 54);
    ctx.save();
    ctx.translate(x + ben * 80, y + 60);
    ctx.scale(NGUA_TO, NGUA_TO);
    this.h.ngua(ctx, (Math.floor(m / 4275) % 6) * SP_NGUA.cot);
    ctx.restore();
  }

  /** Cửa đường tắt: vách núi có hang tối ở mép đường, biển báo trước; đầu ra là một hang nhỏ */
  private veCuaTat(ctx: Ctx, s0: number, s1: number, ben: number): void {
    const u = ben < 0 ? -0.5 : SO_LUONG - 0.5;
    if (s0 + TAT_CUA + 300 > this.sMin && s0 - 1300 < this.sMax) {
      const da = CANH[changCua(s0)]!.vach;
      for (let s = s0 + TAT_CUA; s >= s0; s -= 100) {
        const x = this.px(s, u) + ben * 250, y = this.py(s);
        this.hop(ctx, x + ben * 90, y, 520, 100, 60 + 40 * bam(s | 0), da);
      }
      // Lòng hang tối dọc cả cửa vào
      this.vachDoc(ctx, s0 + 40, s0 + TAT_CUA - 40, u, ben * 62);
      ctx.strokeStyle = '#0d0a08';
      ctx.lineWidth = 116;
      ctx.stroke();
      ctx.strokeStyle = '#7dffb0';
      ctx.lineWidth = 8;
      this.vachDoc(ctx, s0 + 40, s0 + TAT_CUA - 40, u, ben * 4);
      ctx.stroke();
      for (let s = s0 + 160; s < s0 + TAT_CUA - 80; s += 200) this.muiTen(ctx, this.px(s, u) + ben * 62, this.py(s), ben, '#7dffb0');
      // Biển báo: ngay trước cửa và báo trước 1100
      for (const s of [s0 - 1100, s0 - 60]) this.bienTat(ctx, this.px(s, u) + ben * 230, this.py(s), ben, s < s0 - 500);
    }
    if (s1 > this.sMin - 100 && s1 < this.sMax) {
      const x = this.px(s1, u) + ben * 170, y = this.py(s1);
      this.hop(ctx, x, y, 260, 120, 130, CANH[changCua(s1)]!.vach);
      ctx.fillStyle = '#0d0a08';
      ctx.fillRect(x - 60, y - 105, 120, 105);
    }
  }

  private bienTat(ctx: Ctx, x: number, y: number, ben: number, truoc: boolean): void {
    this.hop(ctx, x, y, 18, 12, 90, '#8a5a2c');
    this.hop(ctx, x, y - 90, 330, 14, 120, '#2c7a4a');
    this.chu(ctx, truoc ? '🏃 ĐƯỜNG TẮT' : '🏃 XUỐNG NGỰA', x, y - 172, 44, '#ffffff');
    this.chu(ctx, truoc ? '⬆ 110m' : ben < 0 ? '⬅ RẼ VÀO' : 'RẼ VÀO ➡', x, y - 122, 42, '#7dffb0');
  }

  private muiTen(ctx: Ctx, x: number, y: number, ben: number, mau: string): void {
    ctx.fillStyle = mau;
    ctx.beginPath();
    ctx.moveTo(x - ben * 26, y - 34);
    ctx.lineTo(x + ben * 28, y);
    ctx.lineTo(x - ben * 26, y + 34);
    ctx.fill();
  }

  /** Đích: cổng lễ hội Naadam, viên ngọc 6 sao phía sau cổng */
  private veDich(ctx: Ctx, t: number): void {
    if (this.sMax < DUONG_DAI - 100) return;
    this.caro(ctx, DUONG_DAI, 3);
    const y = this.py(DUONG_DAI + 160), x = this.px(DUONG_DAI, 2.5), nr = (SO_LUONG / 2) * LW + 60;
    ctx.save();
    ctx.translate(x, y - 440);
    const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 260);
    g.addColorStop(0, 'rgba(255,225,120,0.9)');
    g.addColorStop(1, 'rgba(255,200,60,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-260, -260, 520, 520);
    this.h.ngoc(ctx, 0, 60, 1 + 0.05 * Math.sin(t * 3));
    ctx.restore();
    for (const b of [-1, 1]) this.hop(ctx, x + b * nr, y, 70, 50, 300, '#c23230');
    this.hop(ctx, x, y - 250, nr * 2 + 120, 40, 74, '#2f6fd8');
    this.chu(ctx, '🏆 LỄ HỘI NAADAM', x, y - 286, 60, '#ffd23f');
    const mau = ['#ffd23f', '#ff5a5a', '#6fe06a', '#6fd3ff', '#ffffff'];
    for (let i = 0; i < 12; i++) {
      const xc = x - nr + 60 + (i * (nr * 2 - 120)) / 11;
      ctx.fillStyle = mau[i % 5]!;
      ctx.beginPath();
      ctx.moveTo(xc - 26, y - 250);
      ctx.lineTo(xc + 26, y - 250);
      ctx.lineTo(xc + 8 * Math.sin(t * 4 + i), y - 196);
      ctx.fill();
    }
  }

  // ─── Vật phẩm, đồng vàng ───

  private veVatPham(ctx: Ctx, d: DuaNgua, t: number): void {
    for (const v of d.xu) {
      if (v.s < this.sMin) continue;
      if (v.s > this.sMax) break;
      if (v.an) continue;
      const x = this.px(v.s, v.l), y = this.py(v.s) - 14, w = 12 + 16 * Math.abs(Math.cos(t * 3 + v.s));
      ctx.fillStyle = '#8a5a10';
      ctx.fillRect(x - w - 4, y - 28, 2 * w + 8, 56);
      ctx.fillStyle = '#ffd23f';
      ctx.fillRect(x - w, y - 24, 2 * w, 48);
      ctx.fillStyle = '#fff2a8';
      ctx.fillRect(x - w * 0.5, y - 14, w * 0.5, 28);
    }
    for (const h of d.hang) {
      if (h.s < this.sMin || h.s > this.sMax) continue;
      for (let l = 0; l < SO_LUONG; l++) {
        const vp = h.o[l], x = this.px(h.s, l), y = this.py(h.s);
        if (!vp) {
          ctx.fillStyle = 'rgba(60,40,20,0.35)';
          for (const [a, b] of [[-34, -10], [12, -26], [-8, 14], [30, 10]] as const) ctx.fillRect(x + a, y + b, 16, 16);
          continue;
        }
        const nho = 6 * Math.sin(t * 3 + l);
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.fillRect(x - 46, y - 8, 92, 26);
        this.hop(ctx, x, y - 8 + nho, 88, 34, 78, MAU_VP[vp]);
        this.chu(ctx, VP_ICON[vp], x, y - 46 + nho, 54, '#ffffff');
      }
    }
  }

  // ─── Chướng ngại ───

  private veChuongNgai(ctx: Ctx, d: DuaNgua, c: ChuongNgai, t: number): void {
    const x = this.px(c.s, c.l + (c.w - 1) / 2), y = this.py(c.s);
    const anh = (khung: number, xx: number, yy: number, k: number, lat = false) => {
      ctx.save();
      ctx.translate(xx, yy);
      ctx.scale(k, k);
      this.h.ngua(ctx, khung, lat);
      ctx.restore();
    };
    switch (c.loai) {
      case 'chan': this.veChan(ctx, c, x, y); break;
      case 'vach':
        for (let s = Math.min(c.s + c.dai - 100, this.sMax); s >= Math.max(c.s, this.sMin - 100); s -= 100) this.hop(ctx, this.px(s, c.l), this.py(s), LW * 0.94, 100, 60 + 26 * bam(s | 0), CANH[changCua(s)]!.vach);
        break;
      case 'tuongBang':
        for (const b of [-0.5, 0.5]) this.hop(ctx, x + b * LW * 0.96, y, LW * 0.9, 40, 80, '#9fdcf5');
        break;
      case 'hoSau': {
        const bang = changCua(c.s) === 1 || changCua(c.s) === 8;
        const w = LW * 0.94;
        ctx.fillStyle = bang ? '#f2fbff' : sang(CANH[changCua(c.s)]!.duong, -0.35);
        ctx.fillRect(x - w / 2 - 6, y - c.dai - 6, w + 12, c.dai + 12);
        ctx.fillStyle = bang ? '#1f6fa3' : '#1d120a';
        ctx.fillRect(x - w / 2 + 6, y - c.dai + 14, w - 12, c.dai - 20);
        ctx.fillStyle = bang ? '#134b73' : '#0b0603';
        ctx.fillRect(x - w / 2 + 20, y - c.dai + 34, w - 40, c.dai - 48);
        break;
      }
      case 'bun': {
        const m = changCua(c.s) === 0 ? '#a87a35' : '#5e4526';
        for (const [k, mm] of [[1, sang(m, -0.2)], [0.72, m], [0.42, sang(m, -0.35)]] as const) {
          ctx.fillStyle = mm;
          const w = LW * 0.94 * k, h = c.dai * k;
          ctx.fillRect(x - w / 2, y - c.dai / 2 - h / 2 + 5 * Math.sin(t * 2 + k * 5), w, h);
        }
        break;
      }
      case 'da': {
        // Đá lăn: khối tròn bậc thang, vệt sáng chạy dọc cho thấy đang lăn
        const R = LW * 0.86, yy = y - 80;
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(x - R, y - 20, 2 * R, 60);
        for (const [m, th] of [['#3a332c', 12], ['#8d8378', 0]] as const) {
          ctx.fillStyle = m;
          for (const [a, b] of [[1, 0.42], [0.86, 0.68], [0.62, 0.9], [0.38, 1]] as const) ctx.fillRect(x - R * a - th, yy - R * b * 0.8 - th, 2 * (R * a + th), 2 * (R * b * 0.8 + th));
        }
        for (let i = 0; i < 9; i++) {
          const g = ((i * 0.7 + t * 5) % TAU) - Math.PI / 2;
          if (Math.cos(g) < 0.1) continue;
          const q = 34 * Math.cos(g);
          ctx.fillStyle = i % 2 ? '#a89d90' : '#6e655b';
          ctx.fillRect(x + (bam(i + 3) - 0.5) * R * 1.2 - 20, yy + Math.sin(g) * R * 0.72 - q / 2, 40, q);
        }
        break;
      }
      case 'cuu': {
        const trai = Math.cos(t * 0.55 + c.pha) < 0;
        for (const [dx, dy, i] of [[-70, -120, 0], [60, -130, 1], [-120, -60, 2], [0, -55, 3], [115, -40, 4], [-50, 5, 5], [70, 10, 6]] as const) anh(CUU + (Math.floor(t * 5 + i * 0.7) % 2), x + dx, y + dy, 1.25, trai);
        break;
      }
      case 'lua': {
        const k = nhipLua(c, d.t), phun = k >= LUA_BAO && k < LUA_PHUN, bao = k >= LUA_BAO - 0.7 && !phun && k < LUA_BAO;
        this.hop(ctx, x, y, LW * 0.7, 70, 14, '#4a3a34');
        ctx.fillStyle = bao && Math.sin(t * 30) > 0 ? '#ffe27a' : '#ff6a1f';
        ctx.fillRect(x - 40, y - 70, 80, 44);
        if (phun) for (let i = 0; i < 7; i++) {
          const h = 60 + i * 44, w = 104 - i * 12 + 16 * Math.sin(t * 26 + i * 2);
          ctx.fillStyle = i < 2 ? '#fff2a8' : i % 2 ? '#ff8a2a' : '#ff5a1a';
          ctx.fillRect(x - w / 2 + 10 * Math.sin(t * 18 + i), y - h - 30, w, 46);
        }
        break;
      }
      case 'soi': {
        const k = nhipSoi(c, d.t), lao = k >= SOI_LAO, trai = c.ben < 0;
        const mep = this.px(c.s, trai ? -0.5 : SO_LUONG - 0.5), xa = trai ? 1 : -1;
        const q = lao ? Math.sin(((k - SOI_LAO) / (2.6 - SOI_LAO)) * Math.PI) : 0;
        if (k >= SOI_BAO && !lao) {
          ctx.fillStyle = `rgba(255,50,40,${0.25 + 0.2 * Math.sin(t * 20)})`;
          ctx.fillRect(trai ? mep : mep - 2 * LW, y - c.dai, 2 * LW, c.dai);
        }
        anh(SOI + (Math.floor(t * (lao ? 14 : 4)) % 3), mep + xa * (q * 1.5 * LW - 20) + (k >= SOI_BAO && !lao ? 6 * Math.sin(t * 50) : 0), y - 20, 1.7, !trai);
        break;
      }
      case 'hoang': anh(HOANG + (Math.floor(t * 12 + c.id) % 4), x, y, NGUA_TO); break;
      case 'linh': anh(LINH + (c.kich && c.tg < 0.5 ? 1 : 0), x, y, 1.9); break;
      case 'ung':
        if (c.kich && c.tg > 0) {
          ctx.fillStyle = `rgba(255,50,40,${0.2 + 0.15 * Math.sin(t * 25)})`;
          this.vachDoc(ctx, c.s - 1500, c.s, c.l);
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = LW * 0.8;
          ctx.stroke();
        }
        anh(UNG + (Math.floor(t * 7 + c.id) % 2), x, y, 1.7);
        break;
    }
  }

  /** Vật chắn luồng theo chặng: hàng rào gỗ · tảng băng · tảng đá · tường gạch · thân cây đổ */
  private veChan(ctx: Ctx, c: ChuongNgai, x: number, y: number): void {
    const ch = changCua(c.s), w = LW * 0.94;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(x - w / 2, y - 4, w, 22);
    if (ch === 1 || ch === 8) {
      this.hop(ctx, x, y, w, 50, 78, '#8fd0ec');
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillRect(x - w / 2 + 14, y - 66, 16, 40);
      ctx.fillRect(x - w / 2 + 38, y - 66, 10, 22);
    } else if (ch === 2 || ch === 6) {
      const m = ch === 2 ? '#a34a28' : '#4a4240';
      this.hop(ctx, x - w * 0.2, y - 8, w * 0.6, 44, 96, m);
      this.hop(ctx, x + w * 0.24, y, w * 0.5, 40, 58, sang(m, 0.12));
    } else if (ch === 5) {
      this.hop(ctx, x, y, w, 40, 84, '#a86a4a');
      ctx.fillStyle = '#6e4230';
      for (let j = 0; j < 3; j++) { ctx.fillRect(x - w / 2, y - 28 * (j + 1), w, 4); for (let i = 0; i < 4; i++) ctx.fillRect(x - w / 2 + ((i + (j % 2) / 2) * w) / 4, y - 28 * (j + 1), 4, 28); }
    } else if (ch === 7) {
      this.hop(ctx, x, y, w, 40, 46, '#6e4a2a');
      for (const b of [-1, 1]) { ctx.fillStyle = '#d9b27c'; ctx.fillRect(x + b * (w / 2 - 11) - 11, y - 44, 22, 42); ctx.fillStyle = '#a87c48'; ctx.fillRect(x + b * (w / 2 - 11) - 5, y - 32, 10, 18); }
    } else {
      for (const h of [66, 30]) this.hop(ctx, x, y - h + 12, w, 10, 18, '#b8864a');
      for (const b of [-0.44, 0, 0.44]) this.hop(ctx, x + b * w, y, 20, 14, 84, '#8a5a2c');
    }
  }

  /** Bão cát đuổi phía sau: bức tường cát cuộn phủ kín bề ngang */
  private veBao(ctx: Ctx, d: DuaNgua, t: number): void {
    const b = d.bao;
    if (!b.chay || b.xong || b.s < this.sMin - 500) return;
    const y = this.py(b.s), X = this.nua + 60;
    ctx.fillStyle = 'rgba(190,140,70,0.55)';
    ctx.fillRect(-X, y + 40, 2 * X, 1600);
    for (let j = 0; j < 4; j++) for (let i = -1; i <= X / 65; i++) {
      const h = bam(i * 17 + j * 331), q = 110 + h * 90;
      ctx.fillStyle = ['rgba(236,200,130,0.75)', 'rgba(205,156,84,0.7)', 'rgba(170,122,62,0.65)'][(i + j + 3) % 3]!;
      const xx = ((i * 130 + t * (180 + j * 60)) % (2 * X + 260)) - X - 130;
      ctx.fillRect(xx, y - 30 + j * 90 + 26 * Math.sin(t * 5 + i + j), q, q * 0.8);
    }
  }

  // ─── Tay đua ───

  private veTay(ctx: Ctx, r: TayDua, t: number, chinh: boolean): void {
    ctx.save();
    ctx.translate(this.px(r.s, r.u), this.py(r.s));
    if (r.roi >= 0) {
      const k = Math.max(0.05, 1 - r.roi / 0.8);
      ctx.globalAlpha = k;
      ctx.scale(k, k);
      ctx.rotate(r.roi * r.roiHuong * 3);
    }
    // Vòng người chơi dưới chân
    if (r.nguoi >= 0) {
      ctx.strokeStyle = MAU_NGUOI[r.nguoi]!;
      ctx.lineWidth = chinh ? 10 : 7;
      ctx.beginPath();
      ctx.ellipse(0, 0, r.cuoi ? 82 : 58, r.cuoi ? 60 : 36, 0, 0, TAU);
      ctx.stroke();
    }
    if (r.mien > 0 && r.nga <= 0 && Math.sin(t * 30) > 0.2) ctx.globalAlpha *= 0.45;
    const chay = r.toc > 0.02 && r.xong < 0;
    // Hiệu ứng sau lưng
    if (r.coThan > 0 || r.huc > 0) {
      for (let i = 0; i < 5; i++) {
        const o = (t * 420 + i * 40) % 190;
        ctx.fillStyle = ['rgba(125,255,150,0.75)', 'rgba(255,240,140,0.75)'][i % 2]!;
        ctx.fillRect((i - 2) * 24 - 9, 30 + o, 18, 34);
      }
    }
    if (r.cuoiGio > 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = -1; i <= 1; i++) ctx.fillRect(i * 56 - 4, 20 + ((t * 700 + i * 60 + 60) % 170), 8, 70);
    }
    if (r.hoaThan > 0) for (let i = 0; i < 10; i++) {
      const g = (i / 10) * TAU + t * 5, q = 34 + 14 * Math.sin(t * 20 + i);
      ctx.fillStyle = i % 2 ? 'rgba(255,190,50,0.75)' : 'rgba(255,80,20,0.75)';
      ctx.fillRect(Math.cos(g) * 84 - q / 2, Math.sin(g) * 74 - 40 - q / 2, q, q);
    }
    if (r.cuoi) {
      ctx.save();
      ctx.scale(NGUA_TO, NGUA_TO);
      this.nguaCuoi(ctx, r, t, chay);
      ctx.restore();
    } else {
      // Ngựa của mình chạy theo sau
      if (r.coNgua) {
        ctx.save();
        ctx.translate(this.px(r.s - 190, r.u) - this.px(r.s, r.u) + 40, 190);
        ctx.scale(NGUA_TO, NGUA_TO);
        this.h.ngua(ctx, r.kn * SP_NGUA.cot + (chay ? NGUA_KHUNG.phi[Math.floor(t * 9) % 6]! : 0));
        ctx.restore();
      }
      const cao = r.nhay > 0 ? 110 * Math.sin((r.nhay / NHAY_T) * Math.PI) : 0;
      if (cao > 0) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-32, -12, 64, 26); }
      ctx.translate(0, -cao);
      if (r.nga > 0) { ctx.translate(0, -16); ctx.rotate(1.45); ctx.translate(0, 40); }
      this.nguoiBo(ctx, r, t, chay && r.nga <= 0);
      if (r.nga > 0) this.chu(ctx, '💫', 0, -110, 44, '#ffffff');
    }
    if (r.trung > 0 && Math.sin(t * 40) > 0) {
      ctx.fillStyle = 'rgba(255,40,40,0.4)';
      ctx.fillRect(-55, -130, 110, 150);
    }
    if (r.khien > 0) this.vong(ctx, 'rgba(110,210,255,0.9)', 'rgba(110,210,255,0.18)');
    if (r.giap > 0) this.vong(ctx, '#c9a36b', 'rgba(150,110,60,0.35)');
    if (r.bong > 0) this.vong(ctx, 'rgba(200,240,255,0.95)', 'rgba(160,230,255,0.35)');
    if (r.quan > 0) {
      ctx.fillStyle = 'rgba(94,69,38,0.85)';
      ctx.fillRect(-60, -18, 120, 40);
    }
    ctx.restore();
  }

  /** Ngựa + người cưỡi, gốc toạ độ = mặt đất giữa thân ngựa (cũng dùng cho thanh đen bên) */
  nguaCuoi(ctx: Ctx, r: TayDua, t: number, chay: boolean, h: HinhDua = this.h): void {
    const lech = r.luong - r.u;
    const ds = !chay ? [0] : Math.abs(lech) > 0.05 ? (lech > 0 ? NGUA_KHUNG.phai : NGUA_KHUNG.trai) : NGUA_KHUNG.phi;
    const i = Math.floor(t * (6 + 8 * Math.min(1.3, r.toc)) + r.id * 1.7) % ds.length;
    h.ngua(ctx, r.kn * SP_NGUA.cot + ds[i]!);
    ctx.save();
    ctx.translate(0, chay ? -4 * Math.abs(Math.sin((i / ds.length) * TAU)) : 0);
    if (r.nguoi >= 0) {
      ctx.translate(0, YEN_Y + 8);
      ctx.scale(0.95, 0.95);
      h.nguoi(ctx, r.nguoi, 'lung', false);
    } else h.ngua(ctx, K_CUOI + r.ki);
    ctx.restore();
  }

  private nguoiBo(ctx: Ctx, r: TayDua, t: number, chay: boolean): void {
    ctx.save();
    if (r.nguoi >= 0) {
      ctx.scale(1.55, 1.55);
      if (r.dam > 0) ctx.translate(0, -16);
      this.h.nguoi(ctx, r.nguoi, 'lung', chay);
    } else {
      ctx.scale(1.7, 1.7);
      this.h.ngua(ctx, K_BO + r.ki * 2 + (chay ? Math.floor(t * 9) % 2 : 0));
    }
    ctx.restore();
  }

  private vong(ctx: Ctx, vien: string, nen: string): void {
    ctx.fillStyle = nen;
    ctx.strokeStyle = vien;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, -55, 92, 112, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  // ─── Trong đường tắt: khe núi hẹp, nhảy qua hố ───

  private veTat(ctx: Ctx, d: DuaNgua, r: TayDua, x0: number, w: number, H: number, t: number): void {
    const q = r.tat!.q, k = Math.min(1, w / 760), yP = H * 0.72, da = CANH[changCua(d.tat[r.tat!.i]!.s0)]!.vach;
    const RO = 170;
    ctx.fillStyle = sang(da, -0.62);
    ctx.fillRect(x0, 0, w, H);
    ctx.save();
    ctx.translate(x0 + w / 2, yP);
    ctx.scale(k, k);
    const y = (qq: number) => q - qq;
    const xa = yP / k + 200, gan = (H - yP) / k + 100, nr = w / 2 / k + 60;
    ctx.fillStyle = '#8b7757';
    ctx.fillRect(-RO, -xa, 2 * RO, xa + gan);
    ctx.fillStyle = '#7d6a4c';
    for (let j = Math.floor((q - gan) / 80); j * 80 < q + xa; j++) if (bam(j * 5) < 0.6) ctx.fillRect((bam(j * 3) - 0.5) * RO * 1.6 - 30, y(j * 80), 60, 40);
    // Cửa ra sáng ở cuối khe
    if (TAT_DAI < q + xa) {
      ctx.fillStyle = '#fff3c4';
      ctx.fillRect(-RO, y(TAT_DAI) - 700, 2 * RO, 700);
    }
    // Hố
    for (const h of TAT_HO) {
      ctx.fillStyle = '#d8c090';
      ctx.fillRect(-RO, y(h + TAT_HO_RONG) - 8, 2 * RO, TAT_HO_RONG + 16);
      ctx.fillStyle = '#070504';
      ctx.fillRect(-RO, y(h + TAT_HO_RONG), 2 * RO, TAT_HO_RONG);
    }
    // Vách đá hai bên
    for (let j = Math.ceil((q + xa) / 110); j * 110 > q - gan - 110; j--) for (const b of [-1, 1]) {
      const cao = 40 + 50 * bam(j * 13 + b);
      this.hop(ctx, b * (RO + nr / 2 + 20 * bam(j * 7 + b)), y(j * 110), nr, 110, cao, bam(j * 11 + b) < 0.5 ? da : sang(da, 0.12));
    }
    const cao = r.nhay > 0 ? 120 * Math.sin((r.nhay / NHAY_T) * Math.PI) : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(-30, -10, 60, 22);
    ctx.save();
    if (r.nga > 0) {
      // Trượt chân: đang trèo lên mép hố
      ctx.translate(0, 26 + 8 * Math.sin(t * 14));
    } else ctx.translate(0, -cao);
    this.nguoiBo(ctx, r, t, r.nga <= 0 && cao === 0);
    ctx.restore();
    ctx.restore();
    const toi = TAT_HO.find((h) => h > q - 10);
    if (r.nga > 0) this.chuVua(ctx, '💦 TRƯỢT CHÂN! ĐANG TRÈO LÊN', x0 + w / 2, H * 0.3, 40, '#ff9a7a', w - 40);
    else if (toi !== undefined && toi - q < 190 && r.nhay <= 0) this.chuVua(ctx, 'X  NHẢY!', x0 + w / 2, H * 0.3, 74 + 6 * Math.sin(t * 20), '#7dffb0', w - 40);
  }

  // ─── Đạn, hiệu ứng, chữ ───

  private veDan(ctx: Ctx, d: DuaNgua, t: number): void {
    for (const dn of d.dan) {
      if (dn.s < this.sMin || dn.s > this.sMax) continue;
      ctx.save();
      ctx.translate(this.px(dn.s, dn.u), this.py(dn.s) - 40);
      if (dn.loai === 'loiCau' || dn.loai === 'botNuoc') {
        const [a, b] = dn.loai === 'loiCau' ? ['#fff27a', '#9b5cff'] : ['#ffffff', '#4fb3ff'];
        const rr = dn.loai === 'loiCau' ? 44 : 32;
        ctx.rotate(t * 6);
        ctx.fillStyle = b!;
        ctx.fillRect(-rr, -rr, 2 * rr, 2 * rr);
        ctx.rotate(0.8);
        ctx.fillStyle = a!;
        ctx.fillRect(-rr * 0.6, -rr * 0.6, rr * 1.2, rr * 1.2);
      } else {
        // Mũi tên: tên của lính bay xuống, tên lửa / băng bay lên
        if (dn.v < 0) ctx.rotate(Math.PI);
        ctx.fillStyle = dn.loai === 'bangTien' ? '#d8f4ff' : '#8a5a2c';
        ctx.fillRect(-5, -30, 10, 80);
        ctx.fillStyle = dn.loai === 'bangTien' ? '#7fd0ff' : dn.loai === 'tenLua' ? '#ff5a1a' : '#d8d8d8';
        ctx.beginPath();
        ctx.moveTo(-20, -26);
        ctx.lineTo(0, -68);
        ctx.lineTo(20, -26);
        ctx.fill();
        if (dn.loai === 'tenLua') for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#ffd23f' : '#ff7a1f'; ctx.fillRect(-14 + 8 * Math.sin(t * 30 + i * 2), 40 + i * 22, 28 - i * 5, 24); }
      }
      ctx.restore();
    }
  }

  private veHieuUng(ctx: Ctx, d: DuaNgua, r: TayDua): void {
    for (const h of d.hieu) {
      if (h.s < this.sMin - 400 || h.s > this.sMax + 400) continue;
      const k = h.t / h.dai, x = this.px(h.s, h.u), y = this.py(h.s);
      ctx.save();
      ctx.globalAlpha = 1 - k;
      switch (h.loai) {
        case 'no': case 'dam':
          // Khối vuông văng ra
          for (let i = 0; i < 10; i++) {
            const g = (i / 10) * TAU + bam(i) * 0.5, q = (h.loai === 'dam' ? 22 : 38) * (1 - k * 0.6), xa = (h.loai === 'dam' ? 40 : 30) + k * (h.loai === 'dam' ? 60 : 150);
            ctx.fillStyle = i % 3 ? h.mau ?? '#ffffff' : '#ffffff';
            ctx.fillRect(x + Math.cos(g) * xa - q / 2, y - 40 + Math.sin(g) * xa * 0.8 - q / 2, q, q);
          }
          break;
        case 'khien': case 'hoiSinh': case 'xu':
          ctx.strokeStyle = h.mau ?? '#9fe8ff';
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.arc(x, y - 30, 40 + k * 120, 0, TAU);
          ctx.stroke();
          break;
        case 'set': {
          ctx.strokeStyle = '#fff27a';
          ctx.lineWidth = 14;
          ctx.beginPath();
          for (let i = 0; i < 9; i++) ctx.lineTo(x + (i === 8 ? 0 : i % 2 ? 44 : -44), y - 900 + i * 112);
          ctx.stroke();
          break;
        }
        case 'phun':
          for (let i = 0; i < 16; i++) {
            const xa = 30 + ((i * 47 + k * 400) % 330), q = 24 + xa * 0.13;
            ctx.fillStyle = i % 3 === 0 ? '#fff2a8' : i % 3 === 1 ? '#ff9a2a' : '#ff5a1a';
            ctx.fillRect(x + (bam(i * 7) - 0.5) * 2 * (20 + (xa / 330) * LW * 1.4) - q / 2, y - 30 - xa - q / 2, q, q);
          }
          break;
        case 'chop': case 'luot':
          ctx.strokeStyle = h.mau ?? '#ffffff';
          ctx.lineWidth = h.loai === 'chop' ? 30 : 16;
          ctx.beginPath();
          ctx.moveTo(x, y - 30);
          ctx.lineTo(this.px(h.s2 ?? h.s, h.u2 ?? h.u), this.py(h.s2 ?? h.s) - 30);
          ctx.stroke();
          break;
        case 'tim':
          this.chu(ctx, '❤️', x, y - 120 - k * 120, 60, '#ff4d6d');
          break;
      }
      ctx.restore();
    }
    // Rơi vực: dấu chỗ rơi
    if (r.chet > 0) this.chu(ctx, '💀', this.px(r.s, Math.max(-0.5, Math.min(SO_LUONG - 0.5, r.u))), this.py(r.s), 80, '#ffffff');
  }

  /** Chữ bay của người đang xem nửa này */
  private veChu(ctx: Ctx, d: DuaNgua, r: TayDua): void {
    for (const c of d.chu) {
      if (c.p !== r.nguoi) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, 2 * (1.4 - c.t));
      this.chu(ctx, c.text, this.px(r.s, 2.5), this.py(r.s) - 330 - c.t * 90, 50, c.mau);
      ctx.restore();
    }
  }

  /** Chữ có viền đen, thu nhỏ cho vừa bề rộng tối đa */
  private chuVua(ctx: Ctx, text: string, x: number, y: number, co: number, mau: string, rong: number, canh: CanvasTextAlign = 'center'): void {
    ctx.font = `bold ${co}px ${FONT}`;
    const w = ctx.measureText(text).width;
    this.chu(ctx, text, x, y, w > rong ? Math.max(13, Math.floor((co * rong) / w)) : co, mau, canh);
  }
  private chuTrai(ctx: Ctx, text: string, x: number, y: number, co: number, mau: string, rong: number): void {
    this.chuVua(ctx, text, x, y, co, mau, rong, 'left');
  }

  /** Chữ có viền đen cho dễ đọc */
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

  // ─── Bản đồ nhỏ, HUD ───

  /** Dải giữa: hình nước Mông Cổ với 10 chặng ở đúng chỗ thật, bên dưới là đường đua dài uốn như thật với 6 tay đua */
  private veBanDo(ctx: Ctx, d: DuaNgua, xg: number, H: number): void {
    const x0 = xg - GIUA_W / 2;
    ctx.fillStyle = '#e9d8ae';
    ctx.fillRect(x0, 0, GIUA_W, H);
    ctx.fillStyle = '#6b4a26';
    ctx.fillRect(x0, 0, 5, H);
    ctx.fillRect(x0 + GIUA_W - 5, 0, 5, H);
    // Nước Mông Cổ
    const mx = (lon: number) => xg + (lon - 103.9) * 6, my = (lat: number) => BD_TREN + 46 - (lat - 46.8) * 8.8;
    ctx.beginPath();
    for (const [lo, la] of MONG_CO) ctx.lineTo(mx(lo), my(la));
    ctx.closePath();
    ctx.fillStyle = '#8fb45a';
    ctx.fill();
    ctx.strokeStyle = '#6b4a26';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    for (const c of CHANG) ctx.lineTo(mx(c.lon), my(c.lat));
    ctx.strokeStyle = '#c23230';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (const r of d.dua) {
      if (r.nguoi < 0) continue;
      const f = Math.min(CHANG.length - 1.001, (r.s / DUONG_DAI) * CHANG.length), i = Math.floor(f), a = CHANG[i]!, b = CHANG[i + 1] ?? a, q = f - i;
      ctx.fillStyle = MAU_NGUOI[r.nguoi]!;
      ctx.fillRect(mx(a.lon + (b.lon - a.lon) * q) - 5, my(a.lat + (b.lat - a.lat) * q) - 5, 10, 10);
    }
    // Đường đua
    const y0 = H - BD_DUOI, y1 = BD_TREN + 124;
    const X = (s: number) => xg + tamLon(s) * 0.1, Y = (s: number) => y0 + ((y1 - y0) * s) / DUONG_DAI;
    ctx.lineCap = 'round';
    for (let c = 0; c < CHANG.length; c++) {
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const s = CHANG[c]!.s0 + ((CHANG[c]!.s1 - CHANG[c]!.s0) * i) / 12; ctx.lineTo(X(s), Y(s)); }
      ctx.strokeStyle = '#6b4a26';
      ctx.lineWidth = 19;
      ctx.stroke();
      ctx.strokeStyle = CANH[c]!.dat;
      ctx.lineWidth = 13;
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    CHANG.forEach((c, i) => {
      const s = (c.s0 + c.s1) / 2, ben = tamLon(s) > 0 ? -1 : 1;
      ctx.font = `28px ${FONT}`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(CANH[i]!.icon, X(s) + ben * 44, Y(s));
    });
    // Máy: ô vuông màu con ngựa; người chơi: hình Mabu / Zinbu trong vòng tròn, vẽ sau cùng
    for (const o of [...d.dua].sort((a, b) => (a.nguoi >= 0 ? 1 : 0) - (b.nguoi >= 0 ? 1 : 0))) {
      const cx = X(o.s), cy = Y(o.s);
      if (o.nguoi < 0) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(cx - 8, cy - 8, 16, 16);
        ctx.fillStyle = o.dl.mau;
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
        continue;
      }
      const R = BD_NV_R;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.fillStyle = 'rgba(10,10,20,0.9)';
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.translate(cx, cy + R * 0.92);
      ctx.scale((R * 2.1) / NV_CAO, (R * 2.1) / NV_CAO);
      this.h.nguoi(ctx, o.nguoi, 'dung', false);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.lineWidth = 3;
      ctx.strokeStyle = MAU_NGUOI[o.nguoi] ?? '#ffffff';
      ctx.stroke();
    }
  }

  private veHud(ctx: Ctx, d: DuaNgua, r: TayDua, x0: number, w: number, H: number, t: number): void {
    const phan = Math.min(10, Math.floor(r.xu / XU_MOI)), xg = x0 + w / 2;
    this.chu(ctx, `🪙 ${r.xu}${phan ? ` (+${phan}%)` : ''}`, x0 + 18, 40, 26, '#ffd23f', 'left');
    const tt: string[] = [];
    for (const [gio, icon] of [[r.khien, '🛡️'], [r.coThan, '🌿'], [r.giap, '🪨'], [r.cuoiGio, '🍃'], [r.hoaThan, '☄️'], [r.bong, '🫧'], [r.cham, '🐢']] as const) if (gio > 0) tt.push(`${icon}${Math.ceil(gio)}`);
    if (tt.length) this.chu(ctx, tt.join(' '), x0 + 18, 76, 24, '#ffffff', 'left');
    if (r.loai) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x0, 0, w, H);
      this.chuVua(ctx, '💀 HẾT LƯỢT ĐỔI NGỰA: BỊ LOẠI', xg, H * 0.46, 44, '#ff6b6b', w - 40);
      if (r.chetVi) this.chuVua(ctx, r.chetVi, xg, H * 0.56, 30, '#ff9a8a', w - 40);
      return;
    }
    if (r.chet > 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x0, 0, w, H);
      this.chu(ctx, 'HỒI SINH', xg, H * 0.4, 44, '#ffffff');
      this.chu(ctx, String(Math.min(HOI_SINH, Math.ceil(r.chet))), xg, H * 0.52, 130, '#ffd23f');
      this.chuVua(ctx, `💀 ${r.chetVi}`, xg, H * 0.66, 30, '#ff9a8a', w - 40);
      return;
    }
    if (d.dem > 0) this.chu(ctx, String(Math.ceil(d.dem)), xg, H * 0.42, 160, '#ffd23f');
    else if (d.t - DEM_NGUOC < 0.8) this.chu(ctx, 'CHẠY!', xg, H * 0.42, 130, '#7dff7d');
    if (r.tat) return;
    // Mất ngựa: còn bao xa tới trạm lấy ngựa mới
    if (!r.cuoi && !r.coNgua) this.chuVua(ctx, `🏕 Trạm ngựa còn ${Math.ceil((d.tramToi(r.s) - r.s) / 10)}m`, xg, H * 0.13, 38, '#ffd23f', w - 40);
    const b = d.bao;
    if (b.chay && !b.xong && r.s > b.s - 200 && r.s - b.s < 1600 && !b.daCuon.has(r.id) && Math.sin(t * 12) > -0.3) this.chuVua(ctx, '⚠ BÃO CÁT ĐUỔI SAU LƯNG!', xg, H - 60, 32, '#ff5a3a', w - 40);
  }

  /** 3 nút X · Y · B xếp dọc từ dưới lên trên thanh đen bên: cưỡi ngựa = 2 chiêu + xuống ngựa; chạy bộ = nhảy, đấm, lên ngựa */
  veNutSkill(ctx: Ctx, r: TayDua, ds: { x: number; y: number }[], rr: number, nutTrai: boolean): void {
    const [a, b] = r.dl.skill;
    const nut: { icon: string; hoi: number; dai: number; mo?: boolean }[] = r.cuoi
      ? [{ icon: a.icon, hoi: r.hoi[0], dai: a.hoi }, { icon: b.icon, hoi: r.hoi[1], dai: b.hoi }, { icon: '🏃', hoi: 0, dai: 1 }]
      : [{ icon: '🦘', hoi: 0, dai: 1 }, { icon: '👊', hoi: 0, dai: 1, mo: !!r.tat }, { icon: '🐎', hoi: 0, dai: 1, mo: !r.coNgua || !!r.tat }];
    nut.forEach((n, k) => {
      const { x, y } = ds[k]!;
      ctx.save();
      if (n.mo) ctx.globalAlpha = 0.35;
      ctx.fillStyle = MAU_NUT[k]!;
      ctx.fillRect(x - rr - 3, y - rr - 3, 2 * rr + 6, 2 * rr + 6);
      ctx.fillStyle = '#0d1420';
      ctx.fillRect(x - rr, y - rr, 2 * rr, 2 * rr);
      ctx.font = `${Math.round(rr * 1.1)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(n.icon, x, y + 2);
      if (n.hoi > 0) {
        // Đang hồi: phần tối tụt dần xuống
        ctx.fillStyle = 'rgba(0,0,0,0.68)';
        const h = 2 * rr * Math.min(1, n.hoi / n.dai);
        ctx.fillRect(x - rr, y + rr - h, 2 * rr, h);
        this.chu(ctx, String(Math.ceil(n.hoi)), x, y, Math.round(rr * 0.9), '#ffffff');
      }
      this.chu(ctx, 'XYB'[k]!, x + (nutTrai ? -1 : 1) * rr * 0.9, y - rr * 0.85, 17, MAU_NUT[k]!);
      ctx.restore();
    });
  }

  /** Ô vật phẩm đang giữ (A) trên thanh đen bên, ngay trên 3 nút; trống thì mờ */
  veNutVp(ctx: Ctx, r: TayDua, cx: number, cy: number, rr: number, nutTrai: boolean): void {
    ctx.save();
    ctx.globalAlpha = r.vp ? 1 : 0.4;
    ctx.fillStyle = r.vp ? MAU_VP[r.vp] : '#7dff7d';
    ctx.fillRect(cx - rr - 3, cy - rr - 3, 2 * rr + 6, 2 * rr + 6);
    ctx.fillStyle = '#0d1420';
    ctx.fillRect(cx - rr, cy - rr, 2 * rr, 2 * rr);
    if (r.vp) {
      ctx.font = `${Math.round(rr * 1.1)}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(VP_ICON[r.vp], cx, cy + 2);
    }
    this.chu(ctx, 'A', cx + (nutTrai ? -1 : 1) * rr * 0.9, cy - rr * 0.85, 17, '#7dff7d');
    ctx.restore();
  }

  /** Hạng (n/6) và số lượt đổi ngựa còn lại trên thanh đen bên, xếp dọc từ yDuoi trở lên */
  veHangTim(ctx: Ctx, d: DuaNgua, r: TayDua, x: number, yDuoi: number): void {
    const con = Math.max(0, LUOT - r.lanChet);
    this.chu(ctx, `🐎${con}`, x, yDuoi - 4, 28, con > 0 ? '#9fe8ff' : '#ff6b6b');
    // Chưa xuất phát thì chưa có hạng
    if (d.dem <= 0) this.chu(ctx, `${r.hang}/${d.dua.length}`, x, yDuoi - 44, 28, r.hang === 1 ? '#ffd23f' : '#ffffff');
  }
}

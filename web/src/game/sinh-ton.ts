// Đảo Sinh Tồn: chế độ bắn súng sinh tồn (kiểu game sinh tồn trên điện thoại, đơn giản hơn): 20 người nhảy dù xuống một hòn đảo,
// nhặt súng / giáp / hộp y tế, vòng an toàn (bo) co dần, người (đội) sống cuối cùng thắng. Mabu / Zinbu là một đội, 18–19 bot còn lại.
// Chỉ logic, không đụng canvas (vẽ ở ve-sinh-ton.ts). Xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md.
import { hyp } from './toan';

// ─── Hằng số ───

/** Thế giới đảo: hình vuông ST_TG, tâm đảo ở giữa, bán kính đảo gốc DAO_R (bờ lượn sóng, banKinhDao()) */
export const ST_TG = 13000;
export const ST_TAM = ST_TG / 2;
const DAO_R = 5300;
/** Tổng số người trong trận (người chơi + bot) */
export const ST_SO = 20;
/** Máu tối đa, bán kính va chạm, tốc độ chạy (đơn vị / giây) */
export const ST_HP = 200;
export const ST_BK = 38;
const TOC = 440;
/** Hồi máu bằng hộp y tế: +YTE_MAU trong YTE_T giây (đi chậm lại), mang tối đa YTE_MAX hộp */
const YTE_MAU = 80;
export const YTE_T = 2.5;
const YTE_MAX = 6;
/** Giáp cấp 1 / 2 / 3: giảm phần trăm sát thương súng nhận */
export const GIAP_GIAM = [0, 0.2, 0.35, 0.5];
/** Đấm tay không (chưa nhặt súng) */
const DAM_SAT = 22;
const DAM_TAM = 150;
const DAM_HOI = 0.45;
/** Bot bắn người chơi chỉ gây chừng này phần sát thương (game cho trẻ em); bot bắn bot thì đủ */
const BOT_SAT_NV = 0.55;
/** Bot bắn bot cũng nhẹ tay hơn (đầu trận khỏi chết quá nhanh, đảo còn đông) */
const BOT_SAT_BOT = 0.6;
/** Gục (chơi 2 người): máu gục chảy dần GUC_HP trong GUC_T giây, đồng đội đứng gần CUU_BK đủ CUU_T giây thì đỡ dậy với CUU_MAU máu */
const GUC_HP = 100;
const GUC_T = 25;
export const CUU_BK = 170;
export const CUU_T = 4;
const CUU_MAU = 70;
/** Máy bay: tốc độ, quãng thêm ngoài đảo mỗi đầu; dù: thời gian rơi, tốc độ lượn */
const MB_TOC = 700;
const MB_NGOAI = 1400;
export const DU_T = 6;
const DU_TOC = 420;
/** Hòm tiếp tế rơi chừng này giây */
export const THINH_T = 7;

export type LoaiSung = 'luc' | 'tieuLien' | 'san' | 'truong' | 'lienThanh' | 'tia';
export interface SungDl {
  ten: string; sat: number; hoi: number; lech: number; tam: number; bang: number; nap: number; toc: number;
  /** số viên mỗi phát (súng săn bắn chùm) */ chum: number;
  /** độ hiếm (màu khung): 0 trắng · 1 xanh lá · 2 xanh dương · 3 tím · 4 cam */ hiem: number;
  /** độ dài nòng khi vẽ */ dai: number;
}
export const SUNG: Record<LoaiSung, SungDl> = {
  luc: { ten: 'Súng lục', sat: 24, hoi: 0.32, lech: 0.04, tam: 1100, bang: 12, nap: 1.2, toc: 2800, chum: 1, hiem: 0, dai: 50 },
  tieuLien: { ten: 'Tiểu liên', sat: 15, hoi: 0.085, lech: 0.12, tam: 1000, bang: 30, nap: 1.7, toc: 2800, chum: 1, hiem: 1, dai: 72 },
  san: { ten: 'Súng săn', sat: 13, hoi: 0.85, lech: 0.32, tam: 650, bang: 6, nap: 2.3, toc: 2400, chum: 8, hiem: 1, dai: 86 },
  truong: { ten: 'Súng trường', sat: 23, hoi: 0.13, lech: 0.06, tam: 1600, bang: 30, nap: 2.1, toc: 3400, chum: 1, hiem: 2, dai: 96 },
  lienThanh: { ten: 'Liên thanh', sat: 19, hoi: 0.095, lech: 0.1, tam: 1400, bang: 60, nap: 3.2, toc: 3200, chum: 1, hiem: 3, dai: 108 },
  tia: { ten: 'Bắn tỉa', sat: 115, hoi: 1.4, lech: 0.006, tam: 2600, bang: 5, nap: 2.6, toc: 5200, chum: 1, hiem: 4, dai: 128 },
};
export const MAU_HIEM = ['#e8e8e8', '#5be36b', '#4da3ff', '#c27bff', '#ffb02e'];
/** Tỉ lệ súng rơi trên đất (độ hiếm cao thì ít) */
const SUNG_RAI: [LoaiSung, number][] = [['luc', 30], ['tieuLien', 22], ['san', 18], ['truong', 18], ['lienThanh', 7], ['tia', 5]];

/** Vòng bo: mỗi giai đoạn chờ / co (giây), bán kính vòng mới, sát thương / giây ngoài bo */
const BO_CHO = [70, 45, 40, 32, 25, 20];
const BO_CO = [40, 35, 30, 25, 20, 20];
const BO_R = [3700, 2300, 1350, 750, 320, 0];
const BO_SAT = [3, 5, 8, 13, 20, 30];
const BO_R0 = 7800;
/** Giai đoạn có hòm tiếp tế (rơi lúc bắt đầu chờ, trong vòng kế tiếp) */
const BO_THINH = [1, 3];

/** Bot: loại hình (atlas có sẵn trong game), tầm nhìn, sai số ngắm */
export type LoaiBot = 'cell0' | 'cell1' | 'cell2' | 'cell3' | 'so19' | 'frieza';
const LOAI_BOT: LoaiBot[] = ['cell0', 'cell1', 'cell2', 'cell3', 'so19', 'frieza'];
const TEN_BOT: Record<LoaiBot, string> = { cell0: 'Cell nhí', cell1: 'Cell xanh', cell2: 'Cell gai', cell3: 'Cell vàng', so19: 'Số 19', frieza: 'Frieza giả' };
const BOT_NHIN = 1450;
const BOT_LECH = 0.13;
const BOT_PHAN_UNG = 0.45;

// ─── Hạt giống ngẫu nhiên ───

const rngTao = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ─── Hòn đảo (cố định, giống nhau mọi trận để người chơi nhớ đường) ───

/** Bán kính bờ đảo theo góc (bờ lượn sóng) */
export function banKinhDao(a: number): number {
  return DAO_R * (1 + 0.07 * Math.sin(3 * a + 1.1) + 0.045 * Math.sin(5 * a + 2.3) + 0.025 * Math.sin(9 * a + 0.4));
}
/** (x, y) nằm trên đảo, cách bờ ít nhất le */
export function trenDaoSt(x: number, y: number, le = 0): boolean {
  const dx = x - ST_TAM, dy = y - ST_TAM;
  const r = banKinhDao(Math.atan2(dy, dx)) - le;
  return dx * dx + dy * dy < r * r;
}
/** Kéo (x, y) về trên đảo (cách bờ le) nếu đang ở ngoài */
function veDaoSt(o: { x: number; y: number }, le: number): void {
  const dx = o.x - ST_TAM, dy = o.y - ST_TAM;
  const a = Math.atan2(dy, dx);
  const r = banKinhDao(a) - le;
  if (dx * dx + dy * dy <= r * r) return;
  o.x = ST_TAM + Math.cos(a) * r;
  o.y = ST_TAM + Math.sin(a) * r;
}
/** Đường bờ (đa giác) để vẽ */
export const VIEN_DAO: { x: number; y: number }[] = Array.from({ length: 240 }, (_, i) => {
  const a = (i / 240) * Math.PI * 2;
  const r = banKinhDao(a);
  return { x: ST_TAM + Math.cos(a) * r, y: ST_TAM + Math.sin(a) * r };
});

export interface KhuSt { ten: string; x: number; y: number; kieu: 'lang' | 'nhaMay' | 'sanBay' | 'radar' | 'cho' | 'truong' | 'cang' | 'trai' }
/** Các khu có tên (bản đồ tự nghĩ ra, không theo map của game nào) */
export const KHU: KhuSt[] = [
  { ten: 'Sân Bay Hoang', x: ST_TAM - 2700, y: ST_TAM - 2550, kieu: 'sanBay' },
  { ten: 'Đồi Radar', x: ST_TAM + 300, y: ST_TAM - 3000, kieu: 'radar' },
  { ten: 'Nhà Máy Cũ', x: ST_TAM + 3000, y: ST_TAM - 1200, kieu: 'nhaMay' },
  { ten: 'Chợ Phiên', x: ST_TAM, y: ST_TAM, kieu: 'cho' },
  { ten: 'Trường Học', x: ST_TAM - 3200, y: ST_TAM + 250, kieu: 'truong' },
  { ten: 'Kho Cảng', x: ST_TAM + 2650, y: ST_TAM + 2500, kieu: 'cang' },
  { ten: 'Làng Chài', x: ST_TAM - 150, y: ST_TAM + 3550, kieu: 'lang' },
  { ten: 'Trang Trại', x: ST_TAM - 2750, y: ST_TAM + 2700, kieu: 'trai' },
];
const MAU_MAI: Record<KhuSt['kieu'], string[]> = {
  sanBay: ['#7d8791', '#6a747e'], radar: ['#8a8f6a', '#767a58'], nhaMay: ['#6f6f78', '#5d5d66'], cho: ['#c0573d', '#d6893a', '#3f8fa6'],
  truong: ['#c9a227', '#b5523b'], cang: ['#3e7cb1', '#b5523b', '#4b8a4f'], lang: ['#2f8f9d', '#c46a3c', '#d4b04a'], trai: ['#a8432f', '#7b5a3a'],
};

export interface NhaSt { x: number; y: number; w: number; h: number; mai: string; khu: number; to: boolean }
export interface HopSt { x: number; y: number; w: number; h: number }
export interface TronSt { x: number; y: number; r: number; loai: 'cay' | 'da' | 'thap' }
export interface DuongSt { x1: number; y1: number; x2: number; y2: number; rong: number }

const TUONG_DAY = 34;
const CUA_RONG = 150;

/** Dựng bản đồ một lần (hạt giống cố định) */
function dungBanDo() {
  const r = rngTao(20261215);
  const nha: NhaSt[] = [];
  const tuong: HopSt[] = [];
  const thung: HopSt[] = [];
  const tron: TronSt[] = [];
  const bui: { x: number; y: number; r: number }[] = [];
  const duong: DuongSt[] = [];
  const san: { x: number; y: number; w: number; h: number; mau: string }[] = [];
  const cham = (x: number, y: number, w: number, h: number, le: number) =>
    nha.some((n) => x < n.x + n.w + le && x + w + le > n.x && y < n.y + n.h + le && y + h + le > n.y);
  const themNha = (x: number, y: number, w: number, h: number, khu: number, to = false) => {
    const k = KHU[khu]!;
    const ds = MAU_MAI[k.kieu];
    nha.push({ x, y, w, h, mai: ds[Math.floor(r() * ds.length)]!, khu, to });
    // 4 bức tường, mỗi nhà 1–2 cửa (khe hở) ở cạnh ngẫu nhiên
    const cua = new Set<number>([Math.floor(r() * 4)]);
    if (r() < 0.6 || to) cua.add((([...cua][0]! + 2) % 4));
    const T = TUONG_DAY;
    const ngang = (yy: number, coCua: boolean) => {
      if (!coCua) { tuong.push({ x, y: yy, w, h: T }); return; }
      const c = x + w * (0.3 + r() * 0.4) - CUA_RONG / 2;
      tuong.push({ x, y: yy, w: c - x, h: T });
      tuong.push({ x: c + CUA_RONG, y: yy, w: x + w - c - CUA_RONG, h: T });
    };
    const doc = (xx: number, coCua: boolean) => {
      if (!coCua) { tuong.push({ x: xx, y, w: T, h }); return; }
      const c = y + h * (0.3 + r() * 0.4) - CUA_RONG / 2;
      tuong.push({ x: xx, y, w: T, h: c - y });
      tuong.push({ x: xx, y: c + CUA_RONG, w: T, h: y + h - c - CUA_RONG });
    };
    ngang(y, cua.has(0));
    ngang(y + h - T, cua.has(2));
    doc(x, cua.has(3));
    doc(x + w - T, cua.has(1));
  };
  KHU.forEach((k, i) => {
    if (k.kieu === 'sanBay') {
      san.push({ x: k.x - 1400, y: k.y + 350, w: 2800, h: 330, mau: '#5d5f63' });
      themNha(k.x - 900, k.y - 650, 820, 560, i, true);
      themNha(k.x + 100, k.y - 650, 820, 560, i, true);
    } else if (k.kieu === 'nhaMay') {
      san.push({ x: k.x - 950, y: k.y - 850, w: 1900, h: 1700, mau: '#8a8a82' });
      themNha(k.x - 800, k.y - 700, 900, 650, i, true);
      themNha(k.x + 200, k.y + 50, 600, 600, i);
    } else if (k.kieu === 'radar') {
      tron.push({ x: k.x, y: k.y - 100, r: 85, loai: 'thap' });
    } else if (k.kieu === 'cho') {
      san.push({ x: k.x - 650, y: k.y - 650, w: 1300, h: 1300, mau: '#b8a98a' });
    } else if (k.kieu === 'cang') {
      san.push({ x: k.x - 700, y: k.y + 350, w: 1600, h: 500, mau: '#7b6a55' });
    }
    // Nhà thường quanh tâm khu
    const so = k.kieu === 'radar' ? 2 : k.kieu === 'sanBay' || k.kieu === 'nhaMay' ? 2 : k.kieu === 'cho' ? 6 : 4;
    let dat = 0;
    for (let thu = 0; thu < 120 && dat < so; thu++) {
      const w = 340 + r() * 260, h = 300 + r() * 220;
      const a = r() * Math.PI * 2, d = 250 + r() * 900;
      const x = k.x + Math.cos(a) * d - w / 2, y = k.y + Math.sin(a) * d - h / 2;
      if (cham(x, y, w, h, 230)) continue;
      if (!trenDaoSt(x, y, 300) || !trenDaoSt(x + w, y + h, 300) || !trenDaoSt(x + w, y, 300) || !trenDaoSt(x, y + h, 300)) continue;
      themNha(x, y, w, h, i);
      dat++;
    }
  });
  // Đường đất nối các khu (Chợ Phiên ở giữa nối ra mọi khu, các khu cạnh nhau nối thành vòng)
  const giua = 3;
  const vong = [0, 1, 2, 5, 6, 7, 4];
  for (const i of vong) duong.push({ x1: KHU[giua]!.x, y1: KHU[giua]!.y, x2: KHU[i]!.x, y2: KHU[i]!.y, rong: 150 });
  for (let i = 0; i < vong.length; i++) {
    const a = KHU[vong[i]!]!, b = KHU[vong[(i + 1) % vong.length]!]!;
    duong.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, rong: 120 });
  }
  const trongNha = (x: number, y: number, le: number) => nha.some((n) => x > n.x - le && x < n.x + n.w + le && y > n.y - le && y < n.y + n.h + le);
  const ganDuong = (x: number, y: number, le: number) => duong.some((d) => {
    const vx = d.x2 - d.x1, vy = d.y2 - d.y1;
    const t = Math.max(0, Math.min(1, ((x - d.x1) * vx + (y - d.y1) * vy) / (vx * vx + vy * vy)));
    return hyp(x - d.x1 - vx * t, y - d.y1 - vy * t) < d.rong / 2 + le;
  });
  const trongSan = (x: number, y: number, le: number) => san.some((s) => x > s.x - le && x < s.x + s.w + le && y > s.y - le && y < s.y + s.h + le);
  const diemTrong = (le: number) => {
    for (let thu = 0; thu < 60; thu++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * DAO_R;
      const x = ST_TAM + Math.cos(a) * d, y = ST_TAM + Math.sin(a) * d;
      if (!trenDaoSt(x, y, 250) || trongNha(x, y, le) || ganDuong(x, y, le * 0.5) || trongSan(x, y, le * 0.5)) continue;
      if (tron.some((t) => hyp(t.x - x, t.y - y) < t.r + le)) continue;
      return { x, y };
    }
    return null;
  };
  // Cây (thân cản đạn, tán che), đá, bụi rậm (núp vào thì khó bị thấy), thùng gỗ quanh khu
  for (let i = 0; i < 300; i++) { const p = diemTrong(140); if (p) tron.push({ x: p.x, y: p.y, r: 30 + r() * 10, loai: 'cay' }); }
  for (let i = 0; i < 110; i++) { const p = diemTrong(160); if (p) tron.push({ x: p.x, y: p.y, r: 50 + r() * 55, loai: 'da' }); }
  for (let i = 0; i < 170; i++) { const p = diemTrong(60); if (p) bui.push({ x: p.x, y: p.y, r: 75 + r() * 25 }); }
  KHU.forEach((k) => {
    for (let n = 0, thu = 0; n < 7 && thu < 80; thu++) {
      const a = r() * Math.PI * 2, d = 300 + r() * 1100;
      const x = k.x + Math.cos(a) * d, y = k.y + Math.sin(a) * d;
      if (!trenDaoSt(x, y, 300) || trongNha(x, y, 120) || tron.some((t) => hyp(t.x - x, t.y - y) < t.r + 120)) continue;
      if (thung.some((t) => hyp(t.x - x, t.y - y) < 260)) continue;
      thung.push({ x: x - 45, y: y - 45, w: 90, h: 90 });
      n++;
    }
  });
  return { nha, tuong: [...tuong, ...thung], thung, tron, bui, duong, san };
}

let BD: ReturnType<typeof dungBanDo> | null = null;
/** Bản đồ đảo (dựng lần đầu dùng) */
export function banDoSt() {
  if (!BD) { BD = dungBanDo(); dungLuoi(); }
  return BD;
}

// ─── Lưới va chạm (ô LUOI_O): mỗi ô giữ chỉ số hộp (tường, thùng) và vật tròn (cây, đá) chạm ô ───

const LUOI_O = 400;
const LUOI_N = Math.ceil(ST_TG / LUOI_O);
const luoiHop: number[][] = [];
const luoiTron: number[][] = [];
function dungLuoi(): void {
  const bd = BD!;
  for (let i = 0; i < LUOI_N * LUOI_N; i++) { luoiHop.push([]); luoiTron.push([]); }
  const them = (ds: number[][], k: number, x0: number, y0: number, x1: number, y1: number) => {
    for (let j = Math.max(0, Math.floor(y0 / LUOI_O)); j <= Math.min(LUOI_N - 1, Math.floor(y1 / LUOI_O)); j++)
      for (let i = Math.max(0, Math.floor(x0 / LUOI_O)); i <= Math.min(LUOI_N - 1, Math.floor(x1 / LUOI_O)); i++) ds[j * LUOI_N + i]!.push(k);
  };
  bd.tuong.forEach((h, k) => them(luoiHop, k, h.x, h.y, h.x + h.w, h.y + h.h));
  bd.tron.forEach((t, k) => them(luoiTron, k, t.x - t.r, t.y - t.r, t.x + t.r, t.y + t.r));
}

/** Đẩy vật tròn (x, y, bk) ra khỏi tường / thùng / cây / đá */
function dayRa(o: { x: number; y: number }, bk: number): void {
  const bd = BD!;
  for (let lap = 0; lap < 2; lap++) {
    const i0 = Math.max(0, Math.floor((o.x - bk) / LUOI_O)), i1 = Math.min(LUOI_N - 1, Math.floor((o.x + bk) / LUOI_O));
    const j0 = Math.max(0, Math.floor((o.y - bk) / LUOI_O)), j1 = Math.min(LUOI_N - 1, Math.floor((o.y + bk) / LUOI_O));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      for (const k of luoiHop[j * LUOI_N + i]!) {
        const h = bd.tuong[k]!;
        const cx = Math.max(h.x, Math.min(o.x, h.x + h.w)), cy = Math.max(h.y, Math.min(o.y, h.y + h.h));
        const dx = o.x - cx, dy = o.y - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 >= bk * bk) continue;
        if (d2 > 0.01) {
          const d = Math.sqrt(d2);
          o.x = cx + (dx / d) * bk;
          o.y = cy + (dy / d) * bk;
        } else {
          // Tâm nằm trong hộp: đẩy ra cạnh gần nhất
          const tr = o.x - h.x, ph = h.x + h.w - o.x, tn = o.y - h.y, du = h.y + h.h - o.y;
          const m = Math.min(tr, ph, tn, du);
          if (m === tr) o.x = h.x - bk; else if (m === ph) o.x = h.x + h.w + bk; else if (m === tn) o.y = h.y - bk; else o.y = h.y + h.h + bk;
        }
      }
      for (const k of luoiTron[j * LUOI_N + i]!) {
        const t = bd.tron[k]!;
        const dx = o.x - t.x, dy = o.y - t.y;
        const rr = t.r + bk;
        const d2 = dx * dx + dy * dy;
        if (d2 >= rr * rr) continue;
        const d = Math.sqrt(d2) || 1;
        o.x = t.x + (dx / d) * rr;
        o.y = t.y + (dy / d) * rr;
      }
    }
  }
}

let danhDau = 0;
const daXet = new Uint32Array(LUOI_N * LUOI_N);
/** Đoạn thẳng (x1, y1) → (x2, y2) chạm vật cản đầu tiên ở tỉ lệ t (0..1), không chạm thì 2 */
function catVatCan(x1: number, y1: number, x2: number, y2: number): number {
  const bd = BD!;
  danhDau++;
  let tMin = 2;
  const dx = x2 - x1, dy = y2 - y1;
  const i0 = Math.max(0, Math.floor(Math.min(x1, x2) / LUOI_O)), i1 = Math.min(LUOI_N - 1, Math.floor(Math.max(x1, x2) / LUOI_O));
  const j0 = Math.max(0, Math.floor(Math.min(y1, y2) / LUOI_O)), j1 = Math.min(LUOI_N - 1, Math.floor(Math.max(y1, y2) / LUOI_O));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const o = j * LUOI_N + i;
    if (daXet[o] === danhDau) continue;
    daXet[o] = danhDau;
    for (const k of luoiHop[o]!) {
      const h = bd.tuong[k]!;
      // Cắt đoạn với hộp (slab)
      let ta = 0, tb = 1;
      if (Math.abs(dx) < 1e-9) { if (x1 < h.x || x1 > h.x + h.w) continue; } else {
        let a = (h.x - x1) / dx, b = (h.x + h.w - x1) / dx;
        if (a > b) [a, b] = [b, a];
        ta = Math.max(ta, a); tb = Math.min(tb, b);
      }
      if (Math.abs(dy) < 1e-9) { if (y1 < h.y || y1 > h.y + h.h) continue; } else {
        let a = (h.y - y1) / dy, b = (h.y + h.h - y1) / dy;
        if (a > b) [a, b] = [b, a];
        ta = Math.max(ta, a); tb = Math.min(tb, b);
      }
      if (ta <= tb && ta < tMin) tMin = ta;
    }
    for (const k of luoiTron[o]!) {
      const t = bd.tron[k]!;
      const fx = x1 - t.x, fy = y1 - t.y;
      const a = dx * dx + dy * dy;
      const b = 2 * (fx * dx + fy * dy);
      const c = fx * fx + fy * fy - t.r * t.r;
      const del = b * b - 4 * a * c;
      if (del < 0 || a < 1e-9) continue;
      const tt = (-b - Math.sqrt(del)) / (2 * a);
      if (tt >= 0 && tt <= 1 && tt < tMin) tMin = tt;
      else if (c < 0) tMin = Math.min(tMin, 0);
    }
  }
  return tMin;
}
/** Hai điểm nhìn thấy nhau (không vật cản ở giữa) */
export function thayNhau(x1: number, y1: number, x2: number, y2: number): boolean {
  return catVatCan(x1, y1, x2, y2) > 1;
}
/** Điểm đang ở trong bụi rậm */
export function trongBui(x: number, y: number): boolean {
  for (const b of BD!.bui) if ((x - b.x) * (x - b.x) + (y - b.y) * (y - b.y) < b.r * b.r * 0.8) return true;
  return false;
}
/** Nhà chứa điểm (để giở mái), -1 nếu không */
export function nhaChua(x: number, y: number): number {
  const ds = BD!.nha;
  for (let i = 0; i < ds.length; i++) {
    const n = ds[i]!;
    if (x > n.x && x < n.x + n.w && y > n.y && y < n.y + n.h) return i;
  }
  return -1;
}

// ─── Trận đấu ───

export interface SungCam { loai: LoaiSung; dan: number }
export type TrangLinh = 'may' | 'du' | 'dat' | 'guc' | 'chet';
export interface AiSt {
  muc: number; thayT: number; phan: number; lech: number; lechT: number;
  dich: { x: number; y: number } | null; dichT: number; neT: number; neHuong: number; keT: number; keX: number; keY: number;
  cuX: number; cuY: number; cuT: number; nhayLuc: number; duX: number; duY: number;
}
export interface Linh {
  id: number;
  /** người chơi p (0 / 1), bot = -1 */ p: number;
  ten: string; loai: LoaiBot | 'nv';
  x: number; y: number; huong: number; lat: boolean; di: boolean; ph: number;
  hp: number; giap: number; sung: (SungCam | null)[]; cam: number; yte: number;
  /** giây còn lại của lần hồi máu đang dùng (0 = không dùng) */ dungYte: number;
  hoiBan: number; nap: number; chop: number; nhay: number;
  trang: TrangLinh;
  /** dù: giây còn rơi */ duT: number;
  /** gục: máu gục còn lại, tiến độ được đỡ dậy (0..1) */ gucHp: number; cuu: number;
  ha: number; hang: number;
  /** giây kể từ lần bị trúng đạn gần nhất */ biBanT: number;
  /** góc bị bắn tới (để hiện vạch đỏ chỉ hướng) */ biBanTu: number;
  ai?: AiSt;
}
export interface DoSt { id: number; x: number; y: number; loai: 'sung' | 'giap' | 'yte'; sung?: LoaiSung; cap?: number; z?: number }
export interface DanSt { x: number; y: number; vx: number; vy: number; con: number; sat: number; chu: number; dai: number; mau: string }
export interface HieuUng { x: number; y: number; t: number; loai: 'toe' | 'chet' | 'dat' | 'mau'; mau?: string }
export interface SoBay { x: number; y: number; t: number; text: string; mau: string; xem: number }
export interface ThinhSt { x: number; y: number; t: number; mo: boolean }
export interface BoSt { x: number; y: number; r: number; x0: number; y0: number; r0: number; x1: number; y1: number; r1: number; pha: number; t: number; co: boolean; xong: boolean }
/** Điều khiển của một người chơi trong một khung (đọc từ tay cầm) */
export interface NhapSt { x: number; y: number; ax: number; ay: number; ban: boolean; a: boolean; nap: boolean; doi: boolean; yte: boolean }
export type KetQuaSt = 'chua' | 'thang' | 'thua';
/** Âm thanh cần phát trong khung (game.ts phát) */
export interface AmSt { loai: LoaiSung | 'dam' | 'chet'; to: number }

export class SinhTon {
  linh: Linh[] = [];
  do: DoSt[] = [];
  dan: DanSt[] = [];
  hu: HieuUng[] = [];
  so: SoBay[] = [];
  thinh: ThinhSt[] = [];
  /** dòng thông báo hạ gục (mới nhất cuối) */ tin: { text: string; t: number; ta: boolean }[] = [];
  bo: BoSt;
  /** máy bay: điểm đầu / cuối, quãng đã bay (0..1) */
  mb: { x1: number; y1: number; x2: number; y2: number; k: number; xong: boolean };
  t = 0;
  ketQua: KetQuaSt = 'chua';
  /** hạng của đội người chơi (lúc bị loại hoặc 1 khi thắng) */ hangDoi = 0;
  /** người chơi về sau cùng còn sống (nhận ngọc) */ nguoiThang = -1;
  rung: { p: number; ms: number; manh: boolean }[] = [];
  am: AmSt[] = [];
  /** chữ báo lớn giữa nửa màn hình của từng người chơi */ bao: { text: string; t: number }[] = [{ text: '', t: 0 }, { text: '', t: 0 }];
  private id = 1;
  private rnd = Math.random;
  readonly soNguoi: number;

  /** nguoi: danh sách ô người chơi đang có mặt (0 / 1) kèm tên nhân vật */
  constructor(nguoi: { p: number; ten: string }[]) {
    banDoSt();
    this.soNguoi = nguoi.length;
    // Máy bay bay ngang qua đảo theo hướng ngẫu nhiên, lệch tâm một chút
    const a = this.rnd() * Math.PI * 2;
    const lech = (this.rnd() - 0.5) * 2600;
    const R = DAO_R + MB_NGOAI;
    const cx = ST_TAM + Math.cos(a + Math.PI / 2) * lech, cy = ST_TAM + Math.sin(a + Math.PI / 2) * lech;
    this.mb = { x1: cx - Math.cos(a) * R, y1: cy - Math.sin(a) * R, x2: cx + Math.cos(a) * R, y2: cy + Math.sin(a) * R, k: 0, xong: false };
    for (const n of nguoi) this.linh.push(this.taoLinh(n.p, n.ten, 'nv'));
    for (let i = this.linh.length; i < ST_SO; i++) {
      const loai = LOAI_BOT[Math.floor(this.rnd() * LOAI_BOT.length)]!;
      const b = this.taoLinh(-1, `${TEN_BOT[loai]} #${i}`, loai);
      b.ai = {
        muc: -1, thayT: this.rnd() * 0.3, phan: BOT_PHAN_UNG, lech: 0, lechT: 0, dich: null, dichT: 0, neT: 0, neHuong: 1, keT: 0, keX: 0, keY: 0,
        cuX: 0, cuY: 0, cuT: 0, nhayLuc: 0.07 + this.rnd() * 0.8, duX: 0, duY: 0,
      };
      this.linh.push(b);
    }
    this.bo = { x: ST_TAM, y: ST_TAM, r: BO_R0, x0: ST_TAM, y0: ST_TAM, r0: BO_R0, x1: ST_TAM, y1: ST_TAM, r1: BO_R0, pha: -1, t: 0, co: false, xong: false };
    this.batDauPha(0);
    this.raiDo();
  }

  private taoLinh(p: number, ten: string, loai: LoaiBot | 'nv'): Linh {
    return {
      id: this.id++, p, ten, loai, x: this.mb.x1, y: this.mb.y1, huong: 0, lat: false, di: false, ph: this.rnd() * 10,
      hp: ST_HP, giap: 0, sung: [null, null], cam: 0, yte: 0, dungYte: 0, hoiBan: 0, nap: 0, chop: 0, nhay: 0,
      trang: 'may', duT: 0, gucHp: 0, cuu: 0, ha: 0, hang: 0, biBanT: 99, biBanTu: 0,
    };
  }

  // ─── Đồ rơi ───

  private sungNgauNhien(): LoaiSung {
    const tong = SUNG_RAI.reduce((s, [, w]) => s + w, 0);
    let x = this.rnd() * tong;
    for (const [l, w] of SUNG_RAI) { x -= w; if (x < 0) return l; }
    return 'luc';
  }
  private themDo(x: number, y: number, loai: DoSt['loai'], cap?: number, sung?: LoaiSung): void {
    const o = { x, y };
    veDaoSt(o, 120);
    dayRa(o, 30);
    this.do.push({ id: this.id++, x: o.x, y: o.y, loai, cap, sung });
  }
  private doNgauNhien(x: number, y: number): void {
    const k = this.rnd();
    if (k < 0.45) this.themDo(x, y, 'sung', undefined, this.sungNgauNhien());
    else if (k < 0.65) { const c = this.rnd(); this.themDo(x, y, 'giap', c < 0.55 ? 1 : c < 0.88 ? 2 : 3); }
    else this.themDo(x, y, 'yte');
  }
  /** Rải đồ khắp đảo: trong mỗi nhà 2–4 món, quanh khu và rải rác ngoài đồng */
  private raiDo(): void {
    const bd = banDoSt();
    for (const n of bd.nha) {
      const so = (n.to ? 4 : 2) + Math.floor(this.rnd() * 2);
      for (let i = 0; i < so; i++) this.doNgauNhien(n.x + 80 + this.rnd() * (n.w - 160), n.y + 80 + this.rnd() * (n.h - 160));
    }
    for (const k of KHU) for (let i = 0; i < 6; i++) {
      const a = this.rnd() * Math.PI * 2, d = 200 + this.rnd() * 1000;
      this.doNgauNhien(k.x + Math.cos(a) * d, k.y + Math.sin(a) * d);
    }
    for (let i = 0; i < 70; i++) {
      const a = this.rnd() * Math.PI * 2, d = Math.sqrt(this.rnd()) * DAO_R;
      const x = ST_TAM + Math.cos(a) * d, y = ST_TAM + Math.sin(a) * d;
      if (trenDaoSt(x, y, 200)) this.doNgauNhien(x, y);
    }
  }

  // ─── Vòng bo ───

  private batDauPha(k: number): void {
    const b = this.bo;
    b.pha = k;
    b.t = 0;
    b.co = false;
    b.x0 = b.x; b.y0 = b.y; b.r0 = b.r;
    b.r1 = BO_R[k]!;
    // Tâm vòng mới nằm trong vòng cũ, trên đảo
    let x = b.x, y = b.y;
    for (let thu = 0; thu < 40; thu++) {
      const a = this.rnd() * Math.PI * 2, d = Math.sqrt(this.rnd()) * Math.max(0, b.r - b.r1) * 0.75;
      x = b.x + Math.cos(a) * d; y = b.y + Math.sin(a) * d;
      if (trenDaoSt(x, y, Math.min(b.r1, 900) + 200)) break;
    }
    b.x1 = x; b.y1 = y;
    if (BO_THINH.includes(k)) {
      const a = this.rnd() * Math.PI * 2, d = this.rnd() * b.r1 * 0.6;
      const o = { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d };
      veDaoSt(o, 300);
      dayRa(o, 60);
      this.thinh.push({ x: o.x, y: o.y, t: THINH_T, mo: false });
      for (const l of this.linh) if (l.p >= 0) this.baoChu(l.p, '📦 HÒM TIẾP TẾ ĐANG RƠI! XEM BẢN ĐỒ NHỎ');
    }
  }
  /** Giây còn lại tới khi bo co (âm khi đang co), để hiện đếm ngược */
  boCon(): { co: boolean; giay: number } {
    const b = this.bo;
    if (b.xong) return { co: false, giay: 0 };
    return b.co ? { co: true, giay: BO_CO[b.pha]! - b.t } : { co: false, giay: BO_CHO[b.pha]! - b.t };
  }
  private capNhatBo(dt: number): void {
    const b = this.bo;
    if (b.xong) return;
    b.t += dt;
    if (!b.co) {
      if (b.t >= BO_CHO[b.pha]!) { b.co = true; b.t = 0; for (const l of this.linh) if (l.p >= 0) this.baoChu(l.p, '⚠ BO ĐANG CO LẠI!'); }
      return;
    }
    const k = Math.min(1, b.t / BO_CO[b.pha]!);
    b.x = b.x0 + (b.x1 - b.x0) * k; b.y = b.y0 + (b.y1 - b.y0) * k; b.r = b.r0 + (b.r1 - b.r0) * k;
    if (k >= 1) {
      if (b.pha + 1 < BO_CHO.length) this.batDauPha(b.pha + 1);
      else b.xong = true;
    }
  }
  ngoaiBo(x: number, y: number): boolean {
    const b = this.bo;
    return (x - b.x) * (x - b.x) + (y - b.y) * (y - b.y) > b.r * b.r;
  }
  private satBo(): number {
    return BO_SAT[Math.max(0, this.bo.pha)]!;
  }

  // ─── Cập nhật ───

  get conSong(): number {
    let n = 0;
    for (const l of this.linh) if (l.trang !== 'chet') n++;
    return n;
  }
  /** Người chơi p (Linh của người đó) */
  nv(p: number): Linh | undefined {
    return this.linh.find((l) => l.p === p);
  }
  private baoChu(p: number, text: string): void {
    this.bao[p] = { text, t: 2.6 };
  }

  capNhat(dt: number, nhap: (NhapSt | null)[]): void {
    if (this.ketQua !== 'chua') return;
    this.t += dt;
    for (const b of this.bao) b.t = Math.max(0, b.t - dt);
    // Máy bay
    const mb = this.mb;
    if (!mb.xong) {
      mb.k += (MB_TOC * dt) / hyp(mb.x2 - mb.x1, mb.y2 - mb.y1);
      if (mb.k >= 1) { mb.k = 1; mb.xong = true; }
    }
    const mx = mb.x1 + (mb.x2 - mb.x1) * mb.k, my = mb.y1 + (mb.y2 - mb.y1) * mb.k;
    this.capNhatBo(dt);
    for (const l of this.linh) {
      if (l.trang === 'chet') continue;
      l.ph += dt;
      l.chop = Math.max(0, l.chop - dt);
      l.nhay = Math.max(0, l.nhay - dt);
      l.biBanT += dt;
      if (l.trang === 'may') {
        l.x = mx; l.y = my;
        const n = l.p >= 0 ? nhap[l.p] : null;
        // Nhảy: người chơi bấm A (máy bay sắp ra khỏi đảo thì tự nhảy), bot nhảy ở chỗ đã chọn
        const tuNhay = mb.k > 0.9;
        if ((l.p >= 0 && (n?.a || tuNhay || (n === null && mb.k > 0.25 + 0.1 * l.p))) || (l.ai && mb.k >= l.ai.nhayLuc) || mb.xong) this.nhayDu(l);
        continue;
      }
      if (l.trang === 'du') { this.capNhatDu(l, dt, l.p >= 0 ? nhap[l.p] ?? null : null); continue; }
      // Ngoài bo mất máu
      if (this.ngoaiBo(l.x, l.y)) this.matMau(l, this.satBo() * dt, -1, true);
      if ((l.trang as TrangLinh) === 'chet') continue;
      if (l.trang === 'guc') { this.capNhatGuc(l, dt, l.p >= 0 ? nhap[l.p] ?? null : null); continue; }
      if (l.p >= 0) this.dieuKhienNguoi(l, dt, nhap[l.p] ?? null);
      else this.dieuKhienBot(l, dt);
      this.capNhatSung(l, dt);
      this.nhatDo(l);
    }
    this.capNhatCuu(dt);
    this.capNhatDan(dt);
    this.capNhatThinh(dt);
    for (const h of this.hu) h.t += dt;
    this.hu = this.hu.filter((h) => h.t < (h.loai === 'chet' ? 0.9 : h.loai === 'mau' ? 0.5 : 0.35));
    for (const s of this.so) { s.t += dt; s.y -= 90 * dt; }
    this.so = this.so.filter((s) => s.t < 0.9);
    for (const x of this.tin) x.t += dt;
    this.tin = this.tin.filter((x) => x.t < 6).slice(-5);
    this.kiemTraKet();
  }

  private nhayDu(l: Linh): void {
    l.trang = 'du';
    l.duT = DU_T;
    if (l.ai) {
      // Bot lượn tới chỗ gần nhất có đồ / khu có tên trên đảo
      const k = KHU.reduce((a, b) => (hyp(b.x - l.x, b.y - l.y) < hyp(a.x - l.x, a.y - l.y) ? b : a));
      const a = this.rnd() * Math.PI * 2, d = 300 + this.rnd() * 1200;
      l.ai.duX = (this.rnd() < 0.6 ? k.x : l.x) + Math.cos(a) * d;
      l.ai.duY = (this.rnd() < 0.6 ? k.y : l.y) + Math.sin(a) * d;
    }
    if (l.p >= 0) this.baoChu(l.p, '🪂 ĐANG NHẢY DÙ: LÁI CẦN ĐỂ CHỌN CHỖ ĐÁP');
  }
  private capNhatDu(l: Linh, dt: number, n: NhapSt | null): void {
    let vx = 0, vy = 0;
    if (l.ai) {
      const dx = l.ai.duX - l.x, dy = l.ai.duY - l.y, d = hyp(dx, dy);
      if (d > 40) { vx = dx / d; vy = dy / d; }
    } else if (n) { vx = n.x; vy = n.y; }
    l.x += vx * DU_TOC * dt;
    l.y += vy * DU_TOC * dt;
    l.x = Math.max(200, Math.min(ST_TG - 200, l.x));
    l.y = Math.max(200, Math.min(ST_TG - 200, l.y));
    if (vx) l.lat = vx < 0;
    l.di = !!(vx || vy);
    l.duT -= dt;
    if (l.duT <= 0) {
      l.trang = 'dat';
      veDaoSt(l, 150);
      dayRa(l, ST_BK);
      this.hu.push({ x: l.x, y: l.y, t: 0, loai: 'dat' });
      if (l.p >= 0) this.baoChu(l.p, '🔫 NHẶT SÚNG ĐI! ĐI QUA LÀ TỰ NHẶT');
    }
  }

  private diChuyen(l: Linh, vx: number, vy: number, toc: number, dt: number): void {
    l.x += vx * toc * dt;
    l.y += vy * toc * dt;
    dayRa(l, ST_BK);
    veDaoSt(l, 60);
    l.di = Math.abs(vx) + Math.abs(vy) > 0.05;
  }

  private sungCam(l: Linh): SungCam | null {
    return l.sung[l.cam] ?? l.sung[1 - l.cam] ?? null;
  }
  /** Súng đang cầm (dữ liệu) */
  sungDang(l: Linh): SungDl | null {
    const s = this.sungCam(l);
    return s ? SUNG[s.loai] : null;
  }

  private dieuKhienNguoi(l: Linh, dt: number, n: NhapSt | null): void {
    if (!n) { l.di = false; return; }
    const m = hyp(n.x, n.y);
    const toc = TOC * (l.dungYte > 0 ? 0.45 : 1);
    if (m > 0.15) this.diChuyen(l, n.x / Math.max(1, m), n.y / Math.max(1, m), toc, dt);
    else l.di = false;
    // Ngắm: cần phải; không gạt thì tự ngắm kẻ địch gần nhất nhìn thấy được (hỗ trợ ngắm kiểu game điện thoại), không có thì hướng đang đi
    const s = this.sungDang(l);
    const tam = s ? s.tam : DAM_TAM * 6;
    const muc = this.ganNhatThay(l, Math.min(tam, 1700));
    const am = hyp(n.ax, n.ay);
    if (am > 0.4) {
      let g = Math.atan2(n.ay, n.ax);
      // Hút nhẹ vào kẻ địch lệch dưới 12°
      if (muc) {
        const gm = Math.atan2(muc.y - l.y, muc.x - l.x);
        if (Math.abs(gocLech(gm, g)) < 0.21) g = gm;
      }
      l.huong = g;
    } else if (muc) l.huong = Math.atan2(muc.y - l.y, muc.x - l.x);
    else if (m > 0.15) l.huong = Math.atan2(n.y, n.x);
    l.lat = Math.cos(l.huong) < 0;
    if (n.doi && l.sung[1 - l.cam]) { l.cam = 1 - l.cam; l.nap = 0; }
    if (n.nap) this.batDauNap(l);
    if (n.yte) this.batDauYte(l);
    if (n.ban) this.ban(l);
  }

  private batDauNap(l: Linh): void {
    const s = this.sungCam(l);
    if (!s || l.nap > 0 || s.dan >= SUNG[s.loai].bang) return;
    l.nap = SUNG[s.loai].nap;
  }
  private batDauYte(l: Linh): void {
    if (l.yte <= 0 || l.dungYte > 0 || l.hp >= ST_HP) return;
    l.yte--;
    l.dungYte = YTE_T;
  }
  private capNhatSung(l: Linh, dt: number): void {
    l.hoiBan = Math.max(0, l.hoiBan - dt);
    if (l.nap > 0) {
      l.nap -= dt;
      if (l.nap <= 0) { l.nap = 0; const s = this.sungCam(l); if (s) s.dan = SUNG[s.loai].bang; }
    }
    if (l.dungYte > 0) {
      const k = Math.min(dt, l.dungYte);
      l.dungYte -= dt;
      l.hp = Math.min(ST_HP, l.hp + (YTE_MAU / YTE_T) * k);
      if (l.dungYte <= 0) l.dungYte = 0;
    }
  }

  /** Bắn (hoặc đấm khi chưa có súng) theo hướng đang ngắm */
  private ban(l: Linh): void {
    if (l.hoiBan > 0 || l.nap > 0) return;
    // Bắn thì thôi hồi máu
    l.dungYte = 0;
    const s = this.sungCam(l);
    if (l.sung[l.cam] === null && s) l.cam = 1 - l.cam;
    if (!s) {
      l.hoiBan = DAM_HOI;
      l.chop = 0.15;
      this.am.push({ loai: 'dam', to: this.doTo(l) });
      for (const o of this.linh) {
        if (o === l || (o.trang !== 'dat' && o.trang !== 'guc') || this.cungDoi(l, o)) continue;
        const d = hyp(o.x - l.x, o.y - l.y);
        if (d > DAM_TAM + ST_BK) continue;
        if (Math.abs(gocLech(Math.atan2(o.y - l.y, o.x - l.x), l.huong)) > 0.9) continue;
        this.trung(o, DAM_SAT, l);
        break;
      }
      return;
    }
    if (s.dan <= 0) { this.batDauNap(l); return; }
    const dl = SUNG[s.loai];
    s.dan--;
    l.hoiBan = dl.hoi;
    l.chop = 0.06;
    // Đạn tính trên mặt đất (toạ độ chân), bay từ tâm người bắn; vẽ thì nâng lên ngang ngực
    for (let i = 0; i < dl.chum; i++) {
      const g = l.huong + (this.rnd() - 0.5) * 2 * dl.lech * (l.di ? 1.3 : 1);
      this.dan.push({ x: l.x, y: l.y, vx: Math.cos(g) * dl.toc, vy: Math.sin(g) * dl.toc, con: dl.tam, sat: dl.sat, chu: l.id, dai: dl.toc * 0.025, mau: dl.hiem >= 4 ? '#ffd27a' : '#fff6c8' });
    }
    this.am.push({ loai: s.loai, to: this.doTo(l) });
    if (l.p >= 0) this.rung.push({ p: l.p, ms: dl.sat > 60 ? 120 : 40, manh: dl.sat > 60 });
    if (s.dan <= 0) this.batDauNap(l);
  }
  /** Độ to tiếng súng theo khoảng cách tới người chơi gần nhất (0..1) */
  private doTo(l: Linh): number {
    let d = 1e9;
    for (const o of this.linh) if (o.p >= 0 && o.trang !== 'chet') d = Math.min(d, hyp(o.x - l.x, o.y - l.y));
    return Math.max(0, 1 - d / 2200);
  }
  private cungDoi(a: Linh, b: Linh): boolean {
    return a.p >= 0 && b.p >= 0;
  }

  private capNhatDan(dt: number): void {
    const ds = this.dan;
    let j = 0;
    for (const d of ds) {
      const bx = d.vx * dt, by = d.vy * dt;
      const dai = hyp(bx, by);
      const buoc = Math.min(1, d.con / Math.max(1, dai));
      const x2 = d.x + bx * buoc, y2 = d.y + by * buoc;
      // Trúng người: chọn người gần đầu đoạn nhất (toạ độ chân trên mặt đất)
      let tMin = catVatCan(d.x, d.y, x2, y2);
      let trung: Linh | null = null;
      const vx = x2 - d.x, vy = y2 - d.y, v2 = vx * vx + vy * vy;
      for (const o of this.linh) {
        if (o.id === d.chu || (o.trang !== 'dat' && o.trang !== 'guc')) continue;
        const cx = o.x, cy = o.y;
        const t = Math.max(0, Math.min(1, ((cx - d.x) * vx + (cy - d.y) * vy) / Math.max(1e-6, v2)));
        const qx = d.x + vx * t - cx, qy = d.y + vy * t - cy;
        if (qx * qx + qy * qy < (ST_BK + 14) * (ST_BK + 14) && t < tMin) {
          const chu = this.linh.find((x) => x.id === d.chu);
          if (chu && this.cungDoi(chu, o)) continue;
          tMin = t; trung = o;
        }
      }
      if (tMin <= 1) {
        const hx = d.x + vx * tMin, hy = d.y + vy * tMin;
        if (trung) {
          const chu = this.linh.find((x) => x.id === d.chu) ?? null;
          this.trung(trung, d.sat, chu);
          this.hu.push({ x: hx, y: hy, t: 0, loai: 'mau' });
        } else this.hu.push({ x: hx, y: hy, t: 0, loai: 'toe' });
        continue;
      }
      d.x = x2; d.y = y2;
      d.con -= dai * buoc;
      if (d.con > 1) ds[j++] = d;
    }
    ds.length = j;
  }

  /** Đạn / đấm trúng o, kẻ bắn ke (null = bo) */
  private trung(o: Linh, sat: number, ke: Linh | null): void {
    let s = sat;
    if (ke && ke.p < 0) s *= o.p >= 0 ? BOT_SAT_NV : BOT_SAT_BOT;
    if (o.trang === 'dat') s *= 1 - GIAP_GIAM[o.giap]!;
    o.nhay = 0.12;
    o.biBanT = 0;
    if (ke) o.biBanTu = Math.atan2(ke.y - o.y, ke.x - o.x);
    if (o.p >= 0) this.rung.push({ p: o.p, ms: 120, manh: false });
    // Số sát thương chỉ hiện cho người chơi bắn trúng (xem = người chơi đó)
    if (ke && ke.p >= 0) this.so.push({ x: o.x + (this.rnd() - 0.5) * 50, y: o.y - 150, t: 0, text: `${Math.round(s)}`, mau: o.giap > 0 && o.trang === 'dat' ? '#9fd4ff' : '#ffe14d', xem: ke.p });
    this.matMau(o, s, ke ? ke.id : -1, false);
  }

  private matMau(o: Linh, s: number, keId: number, bo: boolean): void {
    if (o.trang === 'guc') {
      o.gucHp -= s;
      if (o.gucHp <= 0) this.chet(o, keId, bo);
      return;
    }
    o.hp -= s;
    if (o.hp > 0) return;
    o.hp = 0;
    // Người chơi còn đồng đội sống thì gục (đồng đội đỡ dậy được), không thì chết hẳn
    if (o.p >= 0 && this.linh.some((x) => x.p >= 0 && x !== o && x.trang === 'dat')) {
      o.trang = 'guc';
      o.gucHp = GUC_HP;
      o.cuu = 0;
      o.dungYte = 0;
      o.nap = 0;
      this.baoChu(o.p, '🆘 BẠN BỊ GỤC! ĐỒNG ĐỘI ĐỨNG CẠNH ĐỂ ĐỠ DẬY');
      const ke = this.linh.find((x) => x.id === keId);
      this.tin.push({ text: `${ke ? ke.ten : 'Bo độc'} 🔻 hạ gục ${o.ten}`, t: 0, ta: true });
      return;
    }
    this.chet(o, keId, bo);
  }

  private chet(o: Linh, keId: number, bo: boolean): void {
    o.trang = 'chet';
    o.hang = this.conSong + 1;
    this.hu.push({ x: o.x, y: o.y, t: 0, loai: 'chet' });
    this.am.push({ loai: 'chet', to: this.doTo(o) });
    const ke = this.linh.find((x) => x.id === keId);
    if (ke && ke !== o) ke.ha++;
    this.tin.push({ text: `${ke ? ke.ten : bo ? 'Bo độc' : '?'} ☠ ${o.ten}`, t: 0, ta: o.p >= 0 || (ke?.p ?? -1) >= 0 });
    if (ke && ke.p >= 0) this.baoChu(ke.p, `☠ HẠ ${o.ten.toUpperCase()}! CÒN ${this.conSong} NGƯỜI`);
    // Rơi đồ: súng, giáp, hộp y tế
    for (const s of o.sung) if (s) this.themDo(o.x + (this.rnd() - 0.5) * 160, o.y + (this.rnd() - 0.5) * 160, 'sung', undefined, s.loai);
    if (o.giap > 0) this.themDo(o.x + (this.rnd() - 0.5) * 160, o.y + (this.rnd() - 0.5) * 160, 'giap', o.giap);
    for (let i = 0; i < Math.min(2, o.yte); i++) this.themDo(o.x + (this.rnd() - 0.5) * 160, o.y + (this.rnd() - 0.5) * 160, 'yte');
    o.sung = [null, null];
    o.giap = 0;
    o.yte = 0;
    if (o.p >= 0) this.rung.push({ p: o.p, ms: 700, manh: true });
  }

  private capNhatGuc(l: Linh, dt: number, n: NhapSt | null): void {
    l.gucHp -= (GUC_HP / GUC_T) * dt;
    if (l.gucHp <= 0) { this.chet(l, -1, false); return; }
    // Bò chậm
    if (n && hyp(n.x, n.y) > 0.15) { const m = Math.max(1, hyp(n.x, n.y)); this.diChuyen(l, n.x / m, n.y / m, 110, dt); } else l.di = false;
  }
  /** Đồng đội đứng gần người gục (không bắn) đủ CUU_T giây thì đỡ dậy */
  private capNhatCuu(dt: number): void {
    for (const g of this.linh) {
      if (g.trang !== 'guc') continue;
      const cuu = this.linh.some((o) => o !== g && o.p >= 0 && o.trang === 'dat' && hyp(o.x - g.x, o.y - g.y) < CUU_BK && o.chop <= 0);
      g.cuu = cuu ? g.cuu + dt / CUU_T : Math.max(0, g.cuu - dt / CUU_T);
      if (g.cuu >= 1) {
        g.trang = 'dat';
        g.hp = CUU_MAU;
        g.cuu = 0;
        this.baoChu(g.p, '💪 ĐỒNG ĐỘI ĐÃ ĐỠ BẠN DẬY!');
        this.tin.push({ text: `🤝 ${g.ten} được đỡ dậy`, t: 0, ta: true });
      }
    }
  }

  /** Tự nhặt đồ khi đi qua: súng (còn ô trống, hoặc tốt hơn súng đang cầm), giáp cấp cao hơn, hộp y tế (tới YTE_MAX) */
  private nhatDo(l: Linh): void {
    for (let i = this.do.length - 1; i >= 0; i--) {
      const d = this.do[i]!;
      if (Math.abs(d.x - l.x) > 90 || Math.abs(d.y - l.y) > 90) continue;
      let lay = false;
      if (d.loai === 'yte') { if (l.yte < YTE_MAX) { l.yte++; lay = true; } }
      else if (d.loai === 'giap') {
        if ((d.cap ?? 1) > l.giap) {
          if (l.giap > 0) this.do.push({ id: this.id++, x: d.x, y: d.y + 60, loai: 'giap', cap: l.giap });
          l.giap = d.cap ?? 1;
          lay = true;
        }
      } else if (d.sung) {
        const loai = d.sung;
        if (l.sung.some((s) => s?.loai === loai)) continue;
        const trong = l.sung.findIndex((s) => !s);
        if (trong >= 0) { l.sung[trong] = { loai, dan: SUNG[loai].bang }; if (!l.sung[l.cam]) l.cam = trong; lay = true; }
        else {
          // Đủ 2 súng: đổi súng đang cầm nếu súng mới hiếm hơn, bỏ súng cũ xuống đất
          const cu = l.sung[l.cam]!;
          if (SUNG[loai].hiem > SUNG[cu.loai].hiem) {
            this.do.push({ id: this.id++, x: d.x, y: d.y + 60, loai: 'sung', sung: cu.loai });
            l.sung[l.cam] = { loai, dan: SUNG[loai].bang };
            l.nap = 0;
            lay = true;
          }
        }
      }
      if (!lay) continue;
      this.do.splice(i, 1);
      if (l.p >= 0) {
        const ten = d.loai === 'yte' ? '➕ Hộp y tế' : d.loai === 'giap' ? `🛡 Giáp cấp ${d.cap}` : `🔫 ${SUNG[d.sung!].ten}`;
        this.so.push({ x: l.x, y: l.y - 190, t: 0, text: ten, mau: d.sung ? MAU_HIEM[SUNG[d.sung].hiem]! : '#9fe8ff', xem: l.p });
      }
    }
  }

  private capNhatThinh(dt: number): void {
    for (const h of this.thinh) {
      if (h.mo) continue;
      h.t -= dt;
      if (h.t > 0) continue;
      h.mo = true;
      // Hòm tiếp tế chạm đất: đồ xịn
      const xin: LoaiSung[] = ['truong', 'lienThanh', 'tia'];
      this.themDo(h.x - 80, h.y, 'sung', undefined, xin[Math.floor(this.rnd() * xin.length)]);
      this.themDo(h.x + 80, h.y, 'giap', 3);
      for (let i = 0; i < 3; i++) this.themDo(h.x - 80 + i * 80, h.y + 90, 'yte');
      this.hu.push({ x: h.x, y: h.y, t: 0, loai: 'dat' });
    }
  }

  /** Kẻ địch gần nhất trong tầm, nhìn thấy được (không bị vật cản, không núp bụi ở xa) */
  private ganNhatThay(l: Linh, tam: number): Linh | null {
    let tot: Linh | null = null;
    let dMin = tam;
    for (const o of this.linh) {
      if (o === l || (o.trang !== 'dat' && o.trang !== 'guc') || this.cungDoi(l, o)) continue;
      const d = hyp(o.x - l.x, o.y - l.y);
      if (d >= dMin) continue;
      if (d > 380 && trongBui(o.x, o.y)) continue;
      if (!thayNhau(l.x, l.y, o.x, o.y)) continue;
      dMin = d;
      tot = o;
    }
    return tot;
  }

  // ─── Bot ───

  private dieuKhienBot(l: Linh, dt: number): void {
    const ai = l.ai!;
    ai.thayT -= dt;
    ai.lechT -= dt;
    ai.neT -= dt;
    ai.keT -= dt;
    ai.dichT -= dt;
    const s = this.sungDang(l);
    // Tìm mục tiêu mỗi 0,35s
    if (ai.thayT <= 0) {
      ai.thayT = 0.3 + this.rnd() * 0.1;
      const m = this.ganNhatThay(l, s ? Math.min(BOT_NHIN, s.tam * 1.15) : 600);
      const cu = ai.muc;
      ai.muc = m ? m.id : -1;
      // Thấy mục tiêu mới thì phản ứng chậm một nhịp (thấy người chơi thì chậm hơn nữa, cho kịp chạy / bắn trả)
      if (m && m.id !== cu) ai.phan = BOT_PHAN_UNG + this.rnd() * 0.4 + (m.p >= 0 ? 0.35 : 0);
    }
    if (ai.lechT <= 0) { ai.lechT = 0.4 + this.rnd() * 0.4; ai.lech = (this.rnd() - 0.5) * 2 * BOT_LECH; }
    const muc = ai.muc >= 0 ? this.linh.find((x) => x.id === ai.muc && (x.trang === 'dat' || x.trang === 'guc')) : undefined;
    let vx = 0, vy = 0, toc = TOC * 0.92;
    const bo = this.bo;
    const ngoai = this.ngoaiBo(l.x, l.y);
    const ngoaiSau = hyp(l.x - bo.x1, l.y - bo.y1) > bo.r1 * 0.85;
    const veBo = ngoai || (ngoaiSau && (bo.co || BO_CHO[bo.pha]! - bo.t < 25));
    if (muc && !(ngoai && l.hp < 80)) {
      ai.phan -= dt;
      const dx = muc.x - l.x, dy = muc.y - l.y, d = hyp(dx, dy);
      l.huong = Math.atan2(dy, dx) + ai.lech * (d < 300 ? 0.4 : 1);
      l.lat = Math.cos(l.huong) < 0;
      // Tầm lý tưởng theo súng; né ngang qua lại
      const ly = s ? (s.tam > 2000 ? 1400 : s.tam < 800 ? 260 : 600) : 90;
      if (ai.neT <= 0) { ai.neT = 0.7 + this.rnd() * 1.0; ai.neHuong = this.rnd() < 0.5 ? -1 : 1; }
      const tx = dx / Math.max(1, d), ty = dy / Math.max(1, d);
      const toi = d > ly * 1.2 ? 1 : d < ly * 0.6 ? -0.7 : 0;
      vx = tx * toi - ty * ai.neHuong * 0.8;
      vy = ty * toi + tx * ai.neHuong * 0.8;
      if (veBo) { const bx = bo.x1 - l.x, by = bo.y1 - l.y, bd = hyp(bx, by) || 1; vx = vx * 0.4 + (bx / bd); vy = vy * 0.4 + (by / bd); }
      if (ai.phan <= 0 && (s ? d < s.tam * 0.95 : d < DAM_TAM + ST_BK)) this.ban(l);
    } else {
      l.di = false;
      // Hồi máu khi an toàn
      if (l.hp < 150 && l.yte > 0 && l.biBanT > 2.5 && l.dungYte <= 0) this.batDauYte(l);
      if (veBo) {
        if (!ai.dich || ai.dichT <= 0 || hyp(ai.dich.x - bo.x1, ai.dich.y - bo.y1) > bo.r1 * 0.7) {
          const a = this.rnd() * Math.PI * 2, r = this.rnd() * bo.r1 * 0.55;
          ai.dich = { x: bo.x1 + Math.cos(a) * r, y: bo.y1 + Math.sin(a) * r };
          ai.dichT = 6;
        }
      } else if (ai.dichT <= 0 || !ai.dich) {
        // Đi nhặt đồ có ích gần nhất, không thì đi dạo trong bo
        const doTot = this.doCanNhat(l);
        if (doTot) ai.dich = { x: doTot.x, y: doTot.y };
        else {
          const a = this.rnd() * Math.PI * 2, r = this.rnd() * Math.min(bo.r, 2500);
          ai.dich = { x: bo.x + Math.cos(a) * r * 0.7, y: bo.y + Math.sin(a) * r * 0.7 };
        }
        ai.dichT = 3 + this.rnd() * 3;
      }
      if (ai.dich) {
        const dx = ai.dich.x - l.x, dy = ai.dich.y - l.y, d = hyp(dx, dy);
        if (d > 50) { vx = dx / d; vy = dy / d; l.huong = Math.atan2(dy, dx); l.lat = vx < 0; }
        else ai.dichT = 0;
      }
      if (!s && l.dungYte <= 0) toc = TOC;
    }
    // Kẹt: đi vòng sang ngang một lúc
    if (ai.keT > 0) { vx = ai.keX; vy = ai.keY; }
    const m = hyp(vx, vy);
    if (m > 0.05) this.diChuyen(l, vx / m, vy / m, toc * (l.dungYte > 0 ? 0.45 : 1), dt);
    ai.cuT += dt;
    if (ai.cuT > 0.6) {
      if (m > 0.05 && hyp(l.x - ai.cuX, l.y - ai.cuY) < toc * ai.cuT * 0.25 && ai.keT <= 0) {
        const g = Math.atan2(vy, vx) + (this.rnd() < 0.5 ? 1 : -1) * (Math.PI / 2 + (this.rnd() - 0.5) * 0.8);
        ai.keX = Math.cos(g); ai.keY = Math.sin(g); ai.keT = 0.7;
        ai.dichT = Math.min(ai.dichT, 1.2);
      }
      ai.cuX = l.x; ai.cuY = l.y; ai.cuT = 0;
    }
    // Hết đạn thì nạp; có súng thứ hai tốt hơn ở tầm này thì đổi
    const sc = this.sungCam(l);
    if (sc && sc.dan <= 0) this.batDauNap(l);
  }
  /** Món đồ gần nhất có ích cho bot (trong 2200, trong bo) */
  private doCanNhat(l: Linh): DoSt | null {
    let tot: DoSt | null = null;
    let dMin = 2200;
    const hiem = Math.max(-1, ...l.sung.map((s) => (s ? SUNG[s.loai].hiem : -1)));
    const coTrong = l.sung.some((s) => !s);
    for (const d of this.do) {
      const ich = d.loai === 'sung' ? coTrong || SUNG[d.sung!].hiem > hiem : d.loai === 'giap' ? (d.cap ?? 1) > l.giap : l.yte < 3;
      if (!ich || this.ngoaiBo(d.x, d.y)) continue;
      const k = hyp(d.x - l.x, d.y - l.y);
      if (k < dMin) { dMin = k; tot = d; }
    }
    return tot;
  }

  private kiemTraKet(): void {
    const ng = this.linh.filter((l) => l.p >= 0);
    const ngSong = ng.filter((l) => l.trang === 'dat');
    if (!ngSong.length && ng.every((l) => l.trang === 'chet' || l.trang === 'guc')) {
      // Cả đội bị loại (người gục còn lại cũng chết)
      for (const l of ng) if (l.trang === 'guc') this.chet(l, -1, false);
      this.hangDoi = this.conSong + 1;
      this.ketQua = 'thua';
      return;
    }
    const botSong = this.linh.some((l) => l.p < 0 && l.trang !== 'chet');
    if (!botSong) {
      this.ketQua = 'thang';
      this.hangDoi = 1;
      this.nguoiThang = ngSong.reduce((a, b) => (b.ha > a.ha ? b : a), ngSong[0]!).p;
    }
  }
}

/** Độ lệch có dấu giữa 2 góc (-π..π) */
export function gocLech(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

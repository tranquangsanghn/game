// Đảo Sinh Tồn: chế độ bắn súng sinh tồn (kiểu game sinh tồn trên điện thoại, đơn giản hơn): ST_QUAI quái + người chơi nhảy dù xuống một hòn đảo,
// nhặt súng / búa / lựu đạn / hộp y tế, vòng an toàn (bo) co dần, người (đội) sống cuối cùng thắng. Mabu / Zinbu là một đội (mỗi người ST_MANG mạng), ST_QUAI bot là một phe quái, không đánh nhau.
// Người chơi nhìn góc thứ nhất: `huong` là hướng nhìn = hướng bắn, đi lại tính theo hướng nhìn.
// Chỉ logic, không đụng canvas (vẽ ở ve-sinh-ton.ts). Xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md.
import { hyp } from './toan';

// ─── Hằng số ───

/** Một khối vuông = O_ST đơn vị (người cao 2 khối); mọi thứ xếp theo lưới khối này. Thế giới đảo: hình vuông ST_TG, tâm đảo ở giữa, bán kính đảo gốc DAO_R (bờ lượn sóng, banKinhDao()) */
export const O_ST = 60;
/** Đảo rộng gấp HE lần bản đầu (mỗi chiều): vị trí khu, vùng đất, bo, máy bay, dù đều nhân theo; nhà / người / súng giữ nguyên cỡ */
const HE = 1.5;
export const ST_TG = 216 * HE * O_ST;
export const ST_TAM = ST_TG / 2;
const DAO_R = 5300 * HE;
/** Số quái (bot) trong trận, chơi 1 hay 2 người đều vậy */
const ST_QUAI = 15;
/** Máu tối đa, bán kính va chạm, tốc độ chạy (đơn vị / giây) */
export const ST_HP = 200;
export const ST_BK = 38;
const TOC = 440;
/** Góc nhìn thứ nhất: tốc độ xoay người bằng cần phải / chữ thập (rad / giây), ngước / cúi (rad / giây, tối đa NHIN_MAX) */
const XOAY_TOC = 2.9;
const NHIN_TOC = 1.7;
const NHIN_MAX = 0.9;
/** Giữ A: địch lệch hướng nhìn dưới NGAM_GOC thì tự xoay về phía địch với tốc độ NGAM_TOC (đang gạt cần phải: NGAM_TOC_TAY) */
const NGAM_GOC = 1.05;
const NGAM_TOC = 5;
const NGAM_TOC_TAY = 0.9;
/** Xe do người chơi lái: tốc độ bẻ lái, tốc độ lùi tối đa */
const XE_LAI = 1.9;
const XE_LUI = 320;
/** Hồi máu bằng hộp y tế: +YTE_MAU trong YTE_T giây (đi chậm lại), mang tối đa YTE_MAX hộp */
const YTE_MAU = 80;
export const YTE_T = 2.5;
const YTE_MAX = 6;
/** Đấm tay không (chưa nhặt súng) */
const DAM_SAT = 22;
const DAM_TAM = 150;
const DAM_HOI = 0.45;
/** Quái (bot) là một phe: không bắn / không làm đau nhau, chỉ đánh người chơi; bắn người chơi chỉ gây chừng này phần sát thương [chơi 1 người, 2 người] */
const BOT_SAT_NV = [0.22, 0.32];
/** Mỗi người chơi chỉ bị tối đa chừng này quái đánh cùng lúc [chơi 1 người, 2 người] (quái vừa bị bắn thì luôn được đánh trả) */
const BOT_VAY = [2, 3];
/** Mỗi người chơi có ST_MANG mạng trong trận: hết máu mà còn mạng thì nhảy dù xuống lại (rơi HOI_DU_T giây, giữ súng / đồ), bất tử tới BAT_TU_T giây sau khi chạm đất */
export const ST_MANG = 4;
const HOI_DU_T = 3.5;
const BAT_TU_T = 3;
/** Gục (chơi 2 người): máu gục chảy dần GUC_HP trong GUC_T giây, đồng đội đứng gần CUU_BK đủ CUU_T giây thì đỡ dậy với CUU_MAU máu */
const GUC_HP = 100;
const GUC_T = 25;
export const CUU_BK = 170;
export const CUU_T = 4;
const CUU_MAU = 70;
/** Máy bay: tốc độ, quãng thêm ngoài đảo mỗi đầu; dù: thời gian rơi, tốc độ lượn */
const MB_TOC = 700 * HE;
const MB_NGOAI = 1400 * HE;
export const DU_T = 6;
const DU_TOC = 420 * HE;
/** Hệ số sát thương khi bị bắn trúng đầu (tỉ lệ DAU_TI_LE mỗi viên trúng) */
const DAU_HE = 2;
const DAU_TI_LE = 0.12;
/** Búa: mỗi cây dựng một bức tường gỗ ngay trước mặt (cách TUONG_BUA_CACH, dài TUONG_BUA_DAI, dày TUONG_BUA_DAY), chắn đạn, tan sau TUONG_BUA_T giây hoặc hết máu */
const TUONG_BUA_HP = 320;
export const TUONG_BUA_T = 22;
const TUONG_BUA_CACH = 135;
const TUONG_BUA_DAI = 240;
const TUONG_BUA_DAY = 60;
const TUONG_BUA_MAX = 5;
/** Lựu đạn: giữ Y quá LUU_GIU giây rồi thả thì ném, xa tối đa LUU_XA, bay LUU_BAY giây rồi nằm LUU_NGOI giây mới nổ */
const LUU_GIU = 0.28;
const LUU_XA = 760;
const LUU_BAY = 0.7;
const LUU_NGOI = 0.6;
const LUU_BK = 270;
const LUU_SAT = 125;
const LUU_MAX = 4;
/** Thùng phuy đỏ: bắn vài viên là nổ (nổ dây chuyền, phá tường gỗ, hại cả người đứng gần) */
const PHUY_HP = 45;
const PHUY_BK = 260;
const PHUY_SAT = 110;
/** Xe jeep: 2 chỗ (người lên trước lái), đâm vào địch thì gây sát thương, hết máu thì nổ */
export const XE_HP = 600;
const XE_TOC = 1050;
const XE_BK = 78;
const XE_LEN = 175;
const XE_DAM = 150;
/** Bot lái xe: tối đa BOT_XE_TOI_DA bot lái cùng lúc (chừa xe cho người chơi), chỉ lên xe khi đích xa hơn BOT_XE_DICH và xe trong BOT_XE_GAN, không lấy xe
 *  có người chơi đứng trong BOT_XE_NHUONG; gặp địch thì húc tối đa BOT_XE_HUC giây (húc trúng một phát là thôi) rồi xuống bắn; xuống xe nghỉ BOT_XE_NGHI giây */
const BOT_XE_TOI_DA = 3;
const BOT_XE_DICH = 1100;
const BOT_XE_GAN = 1000;
const BOT_XE_NHUONG = 600;
const BOT_XE_HUC = 3.5;
const BOT_XE_NGHI = 12;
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

/** Vòng bo: mỗi giai đoạn chờ / co (giây), bán kính vòng mới, sát thương / giây ngoài bo.
 *  Bo chậm hơn bản đầu BO_CHAM lần: chờ lâu gấp BO_CHAM, mép bo chạy chậm đi BO_CHAM lần (quãng co dài gấp HE nên giây co × HE × BO_CHAM) */
const BO_CHAM = 1.5;
const BO_CHO = [70, 45, 40, 32, 25, 20].map((t) => t * BO_CHAM);
const BO_CO = [40, 35, 30, 25, 20, 20].map((t) => t * HE * BO_CHAM);
/** Vòng cuối không khép kín: quái không tự diệt nhau nên phải còn chỗ đánh tới cùng, không thắng bằng cách chờ bo giết hết quái */
const BO_R = [3700, 2600, 1800, 1250, 850, 600].map((v) => v * HE);
const BO_SAT = [3, 5, 8, 13, 20, 30];
const BO_R0 = 7800 * HE;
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
export interface KhuSt { ten: string; x: number; y: number; kieu: 'lang' | 'nhaMay' | 'sanBay' | 'radar' | 'cho' | 'truong' | 'cang' | 'trai' }
/** Các khu có tên (bản đồ tự nghĩ ra, không theo map của game nào) */
export const KHU: KhuSt[] = [
  { ten: 'Sân Bay Hoang', x: ST_TAM - 2700 * HE, y: ST_TAM - 2550 * HE, kieu: 'sanBay' },
  { ten: 'Đồi Radar', x: ST_TAM + 300 * HE, y: ST_TAM - 3000 * HE, kieu: 'radar' },
  { ten: 'Nhà Máy Cũ', x: ST_TAM + 3000 * HE, y: ST_TAM - 1200 * HE, kieu: 'nhaMay' },
  { ten: 'Chợ Phiên', x: ST_TAM, y: ST_TAM, kieu: 'cho' },
  { ten: 'Trường Học', x: ST_TAM - 3200 * HE, y: ST_TAM + 250 * HE, kieu: 'truong' },
  { ten: 'Kho Cảng', x: ST_TAM + 2650 * HE, y: ST_TAM + 2500 * HE, kieu: 'cang' },
  { ten: 'Làng Chài', x: ST_TAM - 150 * HE, y: ST_TAM + 3550 * HE, kieu: 'lang' },
  { ten: 'Trang Trại', x: ST_TAM - 2750 * HE, y: ST_TAM + 2700 * HE, kieu: 'trai' },
];
const MAU_MAI: Record<KhuSt['kieu'], string[]> = {
  sanBay: ['#7d8791', '#6a747e'], radar: ['#8a8f6a', '#767a58'], nhaMay: ['#6f6f78', '#5d5d66'], cho: ['#c0573d', '#d6893a', '#3f8fa6'],
  truong: ['#c9a227', '#b5523b'], cang: ['#3e7cb1', '#b5523b', '#4b8a4f'], lang: ['#2f8f9d', '#c46a3c', '#d4b04a'], trai: ['#a8432f', '#7b5a3a'],
};

/** Vùng khí hậu của đảo (chỉ đổi hình đất / cây): cỏ, tuyết quanh Đồi Radar, đồng khô phía tây, rừng rậm phía đông nam */
export type VungDat = 'co' | 'tuyet' | 'kho' | 'rung';
export function vungDat(x: number, y: number): VungDat {
  // Quy về toạ độ bản đầu (chưa phóng HE) rồi mới so
  const u = (x - ST_TAM) / HE, v = (y - ST_TAM) / HE;
  const g = Math.sin(u * 0.0021 + 2.3) * 190 + Math.sin(v * 0.0027 + 5.4) * 190 + Math.sin((u + v) * 0.0061 + 3.7) * 70;
  if (hyp(u - 300, v + 3300) + g < 1750) return 'tuyet';
  if (hyp(u + 3500, v - 100) + g < 1700) return 'kho';
  if (hyp(u - 2100, v - 1500) + g < 1500) return 'rung';
  return 'co';
}

/** canh: 0 bắc · 1 đông · 2 nam · 3 tây; tu = toạ độ đầu cửa (x với cạnh bắc / nam, y với cạnh đông / tây) */
export interface CuaSt { canh: number; tu: number }
export interface NhaSt { x: number; y: number; w: number; h: number; mai: string; khu: number; to: boolean; cua: CuaSt[] }
/** Vật núp đặt cố định: thùng gỗ, công-ten-nơ, đống rơm, bao cát, quầy chợ (z = chiều cao khi vẽ; phải cao hơn tầm mắt vì vật nào cũng chắn hết đạn) */
export interface VatSt extends HopSt { z: number; loai: 'thung' | 'cont' | 'rom' | 'cat' | 'quay'; mau: string }
export interface HopSt { x: number; y: number; w: number; h: number }
export interface TronSt { x: number; y: number; r: number; loai: 'cay' | 'da' | 'thap' }
/** Vật cản bị phá được: tường gỗ, thùng phuy (hw / hh = nửa bề rộng / nửa bề sâu) */
export interface ChanSt { id: number; loai: 'bua' | 'phuy'; x: number; y: number; hw: number; hh: number; hp: number; t: number; nhay: number }
export interface DuongSt { x1: number; y1: number; x2: number; y2: number; rong: number }

export const TUONG_DAY = 30;
export const CUA_RONG = 180;
const tron60 = (v: number) => Math.round(v / O_ST) * O_ST;

/** Dựng bản đồ một lần (hạt giống cố định) */
function dungBanDo() {
  const r = rngTao(20261215);
  const nha: NhaSt[] = [];
  const tuong: HopSt[] = [];
  const vat: VatSt[] = [];
  const phuy: { x: number; y: number }[] = [];
  const choXe: { x: number; y: number; huong: number }[] = [];
  const tron: TronSt[] = [];
  const bui: { x: number; y: number; r: number }[] = [];
  const duong: DuongSt[] = [];
  const san: { x: number; y: number; w: number; h: number; mau: string }[] = [];
  const cham = (x: number, y: number, w: number, h: number, le: number) =>
    nha.some((n) => x < n.x + n.w + le && x + w + le > n.x && y < n.y + n.h + le && y + h + le > n.y);
  const themNha = (x: number, y: number, w: number, h: number, khu: number, to = false) => {
    const k = KHU[khu]!;
    const ds = MAU_MAI[k.kieu];
    x = tron60(x); y = tron60(y); w = tron60(w); h = tron60(h);
    // 4 bức tường, mỗi nhà 1–2 cửa (khe hở) ở cạnh ngẫu nhiên
    const canh = new Set<number>([Math.floor(r() * 4)]);
    if (r() < 0.6 || to) canh.add(([...canh][0]! + 2) % 4);
    const cua: CuaSt[] = [];
    nha.push({ x, y, w, h, mai: ds[Math.floor(r() * ds.length)]!, khu, to, cua });
    const T = TUONG_DAY;
    const viTriCua = (tu: number, dai: number) => Math.max(tu + O_ST, Math.min(tu + dai - O_ST - CUA_RONG, tron60(tu + dai * (0.3 + r() * 0.4) - CUA_RONG / 2)));
    const ngang = (yy: number, c0: number) => {
      if (!canh.has(c0)) { tuong.push({ x, y: yy, w, h: T }); return; }
      const c = viTriCua(x, w);
      cua.push({ canh: c0, tu: c });
      tuong.push({ x, y: yy, w: c - x, h: T });
      tuong.push({ x: c + CUA_RONG, y: yy, w: x + w - c - CUA_RONG, h: T });
    };
    const doc = (xx: number, c0: number) => {
      if (!canh.has(c0)) { tuong.push({ x: xx, y, w: T, h }); return; }
      const c = viTriCua(y, h);
      cua.push({ canh: c0, tu: c });
      tuong.push({ x: xx, y, w: T, h: c - y });
      tuong.push({ x: xx, y: c + CUA_RONG, w: T, h: y + h - c - CUA_RONG });
    };
    ngang(y, 0);
    ngang(y + h - T, 2);
    doc(x, 3);
    doc(x + w - T, 1);
  };
  // Đường đất nối các khu (Chợ Phiên ở giữa nối ra mọi khu, các khu cạnh nhau nối thành vòng); tính trước để nhà không đè lên đường
  const giua = 3;
  const vong = [0, 1, 2, 5, 6, 7, 4];
  for (const i of vong) duong.push({ x1: KHU[giua]!.x, y1: KHU[giua]!.y, x2: KHU[i]!.x, y2: KHU[i]!.y, rong: 200 });
  for (let i = 0; i < vong.length; i++) {
    const a = KHU[vong[i]!]!, b = KHU[vong[(i + 1) % vong.length]!]!;
    duong.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, rong: 170 });
  }
  const ganDuong = (x: number, y: number, le: number) => duong.some((d) => cachDuong(d, x, y) < d.rong / 2 + le);
  /** Hộp (x, y, w, h) chạm đường (dò điểm lưới 60) */
  const hopChamDuong = (x: number, y: number, w: number, h: number, le: number) => {
    for (let yy = y; yy <= y + h; yy += 60) for (let xx = x; xx <= x + w; xx += 60) if (ganDuong(xx, yy, le)) return true;
    return false;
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
    const so = k.kieu === 'radar' || k.kieu === 'sanBay' || k.kieu === 'nhaMay' ? 2 : k.kieu === 'cho' ? 4 : 3;
    let dat = 0;
    for (let thu = 0; thu < 500 && dat < so; thu++) {
      const w = 360 + r() * 260, h = 330 + r() * 200;
      const a = r() * Math.PI * 2, d = 250 + r() * 1300;
      const x = k.x + Math.cos(a) * d - w / 2, y = k.y + Math.sin(a) * d - h / 2;
      if (cham(x, y, w, h, 420) || hopChamDuong(x, y, w, h, 60) || tron.some((t) => t.x > x - 150 && t.x < x + w + 150 && t.y > y - 150 && t.y < y + h + 150)) continue;
      if (!trenDaoSt(x, y, 300) || !trenDaoSt(x + w, y + h, 300) || !trenDaoSt(x + w, y, 300) || !trenDaoSt(x, y + h, 300)) continue;
      themNha(x, y, w, h, i);
      dat++;
    }
  });
  const trongNha = (x: number, y: number, le: number) => nha.some((n) => x > n.x - le && x < n.x + n.w + le && y > n.y - le && y < n.y + n.h + le);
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
  // Cây (thân cản đạn, tán che), đá, bụi rậm (núp vào thì khó bị thấy): để thưa, cách xa nhau cho đỡ rối mắt
  for (let i = 0; i < 100; i++) { const p = diemTrong(480); if (p) tron.push({ x: p.x, y: p.y, r: 30 + r() * 10, loai: 'cay' }); }
  for (let i = 0; i < 36; i++) { const p = diemTrong(480); if (p) tron.push({ x: p.x, y: p.y, r: 50 + r() * 55, loai: 'da' }); }
  for (let i = 0; i < 45; i++) { const p = diemTrong(360); if (p) bui.push({ x: p.x, y: p.y, r: 75 + r() * 25 }); }
  // Vật núp quanh khu: thùng gỗ, công-ten-nơ, rơm, bao cát, quầy chợ; thùng phuy nổ; xe jeep đậu cạnh đường
  const trongVat = (x: number, y: number, w: number, h: number, le: number) =>
    vat.some((v) => x < v.x + v.w + le && x + w + le > v.x && y < v.y + v.h + le && y + h + le > v.y) ||
    phuy.some((p) => p.x > x - le - 30 && p.x < x + w + le + 30 && p.y > y - le - 30 && p.y < y + h + le + 30);
  const dat = (k: KhuSt, so: number, w: number, h: number, z: number, loai: VatSt['loai'], mau: string[], xa = 1700) => {
    for (let n = 0, thu = 0; n < so && thu < 200; thu++) {
      const a = r() * Math.PI * 2, d = 250 + r() * (xa - 250);
      const x = tron60(k.x + Math.cos(a) * d - w / 2), y = tron60(k.y + Math.sin(a) * d - h / 2);
      const cx = x + w / 2, cy = y + h / 2, R = Math.max(w, h) / 2;
      if (!trenDaoSt(cx, cy, 300) || cham(x, y, w, h, 110) || trongVat(x, y, w, h, 260) || hopChamDuong(x, y, w, h, 20)) continue;
      if (tron.some((t) => hyp(t.x - cx, t.y - cy) < t.r + R + 90)) continue;
      vat.push({ x, y, w, h, z, loai, mau: mau[Math.floor(r() * mau.length)]! });
      n++;
    }
  };
  const SON = ['#b5453a', '#2f6fb0', '#3f8f4c', '#d08a2e'];
  KHU.forEach((k) => {
    dat(k, 2, 90, 90, 135, 'thung', ['#a87b45']);
    dat(k, 2, 180, 60, 130, 'cat', ['#c9b483'], 1500);
    if (k.kieu === 'cang') dat(k, 2, 300, 120, 170, 'cont', SON);
    if (k.kieu === 'nhaMay' || k.kieu === 'sanBay') dat(k, 1, 300, 120, 170, 'cont', SON, 1700);
    if (k.kieu === 'trai') dat(k, 2, 120, 90, 135, 'rom', ['#d9b23c'], 1600);
    if (k.kieu === 'cho') dat(k, 2, 180, 90, 80, 'quay', ['#c0392b', '#2f6fb0', '#e2a52e', '#3f8f4c'], 900);
    for (let n = 0, thu = 0; n < (k.kieu === 'nhaMay' || k.kieu === 'cang' ? 2 : 1) && thu < 120; thu++) {
      const a = r() * Math.PI * 2, d = 250 + r() * 1050;
      const x = k.x + Math.cos(a) * d, y = k.y + Math.sin(a) * d;
      if (!trenDaoSt(x, y, 300) || trongNha(x, y, 60) || ganDuong(x, y, 40) || trongVat(x - 30, y - 30, 60, 60, 60) || tron.some((t) => hyp(t.x - x, t.y - y) < t.r + 90)) continue;
      phuy.push({ x, y });
      n++;
    }
  });
  // Mỗi khu (trừ Chợ Phiên ở giữa) một chiếc xe đậu trên đường ra giữa đảo
  for (let i = 0; i < vong.length; i++) {
    const d = duong[i]!;
    const L = hyp(d.x2 - d.x1, d.y2 - d.y1);
    for (let q = 1300; q < L * 0.7; q += 60) {
      const x = d.x2 + ((d.x1 - d.x2) / L) * q, y = d.y2 + ((d.y1 - d.y2) / L) * q;
      if (trongNha(x, y, 160) || trongVat(x - 60, y - 60, 120, 120, 80) || tron.some((t) => hyp(t.x - x, t.y - y) < t.r + 130)) continue;
      choXe.push({ x, y, huong: Math.atan2(d.y1 - d.y2, d.x1 - d.x2) });
      break;
    }
  }
  return { nha, tuong: [...tuong, ...vat], vat, phuy, choXe, tron, bui, duong, san };
}
/** Khoảng cách từ (x, y) tới tim đường */
export function cachDuong(d: DuongSt, x: number, y: number): number {
  const vx = d.x2 - d.x1, vy = d.y2 - d.y1;
  const t = Math.max(0, Math.min(1, ((x - d.x1) * vx + (y - d.y1) * vy) / (vx * vx + vy * vy)));
  return hyp(x - d.x1 - vx * t, y - d.y1 - vy * t);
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

/** Vật cản phá được của trận đang chạy (tường gỗ, thùng phuy); SinhTon gán lúc tạo, ít phần tử nên lặp thẳng */
let CHAN: ChanSt[] = [];
/** Vật phá được mà catVatCan() vừa chạm (null = tường / cây / đá / không chạm) */
let chamChan: ChanSt | null = null;

function dayKhoiHop(o: { x: number; y: number }, bk: number, x: number, y: number, w: number, h: number): boolean {
  const cx = Math.max(x, Math.min(o.x, x + w)), cy = Math.max(y, Math.min(o.y, y + h));
  const dx = o.x - cx, dy = o.y - cy;
  const d2 = dx * dx + dy * dy;
  if (d2 >= bk * bk) return false;
  if (d2 > 0.01) {
    const d = Math.sqrt(d2);
    o.x = cx + (dx / d) * bk;
    o.y = cy + (dy / d) * bk;
  } else {
    // Tâm nằm trong hộp: đẩy ra cạnh gần nhất
    const tr = o.x - x, ph = x + w - o.x, tn = o.y - y, du = y + h - o.y;
    const m = Math.min(tr, ph, tn, du);
    if (m === tr) o.x = x - bk; else if (m === ph) o.x = x + w + bk; else if (m === tn) o.y = y - bk; else o.y = y + h + bk;
  }
  return true;
}
/** Cắt đoạn (x1, y1) + t·(dx, dy) với hộp: trả về t (0..1), không cắt thì 2 */
function catHop(x1: number, y1: number, dx: number, dy: number, x: number, y: number, w: number, h: number): number {
  let ta = 0, tb = 1;
  if (Math.abs(dx) < 1e-9) { if (x1 < x || x1 > x + w) return 2; } else {
    let a = (x - x1) / dx, b = (x + w - x1) / dx;
    if (a > b) [a, b] = [b, a];
    ta = Math.max(ta, a); tb = Math.min(tb, b);
  }
  if (Math.abs(dy) < 1e-9) { if (y1 < y || y1 > y + h) return 2; } else {
    let a = (y - y1) / dy, b = (y + h - y1) / dy;
    if (a > b) [a, b] = [b, a];
    ta = Math.max(ta, a); tb = Math.min(tb, b);
  }
  return ta <= tb ? ta : 2;
}

/** Đẩy vật tròn (x, y, bk) ra khỏi tường / thùng / cây / đá / tường gỗ / phuy */
function dayRa(o: { x: number; y: number }, bk: number): void {
  const bd = BD!;
  for (let lap = 0; lap < 2; lap++) {
    const i0 = Math.max(0, Math.floor((o.x - bk) / LUOI_O)), i1 = Math.min(LUOI_N - 1, Math.floor((o.x + bk) / LUOI_O));
    const j0 = Math.max(0, Math.floor((o.y - bk) / LUOI_O)), j1 = Math.min(LUOI_N - 1, Math.floor((o.y + bk) / LUOI_O));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      for (const k of luoiHop[j * LUOI_N + i]!) {
        const h = bd.tuong[k]!;
        dayKhoiHop(o, bk, h.x, h.y, h.w, h.h);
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
    for (const c of CHAN) dayKhoiHop(o, bk, c.x - c.hw, c.y - c.hh, c.hw * 2, c.hh * 2);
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
      const ta = catHop(x1, y1, dx, dy, h.x, h.y, h.w, h.h);
      if (ta < tMin) tMin = ta;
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
  chamChan = null;
  for (const c of CHAN) {
    const t = catHop(x1, y1, dx, dy, c.x - c.hw, c.y - c.hh, c.hw * 2, c.hh * 2);
    if (t < tMin) { tMin = t; chamChan = c; }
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
  /** chờ đổi súng tiếp / chờ lên xe tiếp (giây) */ doiT: number; xeNghi: number;
  /** đang lái xe: hướng đẩy cần (null = phanh), giây tới lần dò đường kế, giây còn được húc, giây đã lái, giây bị kẹt, đang phanh để xuống */
  xe: { lai: { x: number; y: number } | null; doT: number; huc: number; t: number; ket: number; xuong: boolean } | null;
}
export interface Linh {
  id: number;
  /** người chơi p (0 / 1), bot = -1 */ p: number;
  ten: string; loai: LoaiBot | 'nv';
  x: number; y: number; huong: number; /** người chơi: ngước (+) / cúi (−), tốc độ đang xoay */ nhin: number; quay: number; di: boolean; ph: number;
  hp: number; /** búa (mỗi cây dựng một bức tường) / lựu đạn đang mang */ bua: number; luu: number; sung: (SungCam | null)[]; cam: number; yte: number;
  /** giây còn lại của lần hồi máu đang dùng (0 = không dùng) */ dungYte: number;
  hoiBan: number; nap: number; chop: number; nhay: number;
  trang: TrangLinh;
  /** số mạng còn lại kể cả mạng đang chơi (bot = 1); giây còn bất tử sau khi nhảy dù lại */ mang: number; batTu: number;
  /** dù: giây còn rơi */ duT: number;
  /** gục: máu gục còn lại, tiến độ được đỡ dậy (0..1), id kẻ hạ gục (-1 = bo độc / tự nổ) */ gucHp: number; cuu: number; gucBoi: number; /** gục vì bo độc */ gucBo: boolean;
  ha: number; hang: number;
  /** giây kể từ lần bị trúng đạn gần nhất */ biBanT: number;
  /** góc bị bắn tới (để hiện vạch đỏ chỉ hướng) */ biBanTu: number;
  /** nhân vật của người chơi (NHAN_VAT), bot = -1 */ ki: number;
  /** xe đang ngồi (null = đi bộ); giây còn miễn bị xe đâm tiếp */ xe: XeSt | null; xeDung: number;
  /** giây đã giữ nút Y (đổi súng / ném lựu đạn); giây không thấy địch (tự nạp đạn) */ yGiu: number; yenT: number;
  /** hồi dùng búa */ hoiBua: number;
  /** thống kê: sát thương đã gây, giây sống sót */ satGay: number; songT: number;
  /** khu đang đứng (báo tên khi vào khu mới) */ khu: number;
  ai?: AiSt;
}
export interface DoSt { id: number; x: number; y: number; loai: 'sung' | 'yte' | 'bua' | 'luu'; sung?: LoaiSung }
export interface LuuSt { x0: number; y0: number; x1: number; y1: number; t: number; chu: number }
export interface XeSt { id: number; x: number; y: number; huong: number; v: number; hp: number; /** id người ngồi, [0] = lái */ nguoi: number[]; mau: number; nhay: number }
/** Xác vừa ngã (vẽ thân ngã xuống rồi mờ dần XAC_T giây) */
export interface XacSt { x: number; y: number; huong: number; t: number; loai: LoaiBot | 'nv'; ki: number }
export const XAC_T = 1.6;
export interface DanSt { x: number; y: number; vx: number; vy: number; con: number; sat: number; chu: number; dai: number; mau: string; /** quãng đã bay */ di: number; /** bay ra từ xe này (không tự trúng xe mình) */ xe: number }
export interface HieuUng { x: number; y: number; t: number; loai: 'toe' | 'dat' | 'mau' | 'no' | 'bua' }
/** Thời gian sống của từng loại hiệu ứng */
export const HU_T: Record<HieuUng['loai'], number> = { toe: 0.35, dat: 0.5, mau: 0.5, no: 0.9, bua: 0.6 };
/** Chữ bay: số sát thương ở (x, y, cao z); nhat = tên món vừa nhặt (hiện ở HUD của người đó) */
export interface SoBay { x: number; y: number; z: number; nhat: boolean; t: number; text: string; mau: string; xem: number }
export interface ThinhSt { x: number; y: number; t: number; mo: boolean }
export interface BoSt { x: number; y: number; r: number; x0: number; y0: number; r0: number; x1: number; y1: number; r1: number; pha: number; t: number; co: boolean; xong: boolean }
/** Điều khiển của một người chơi trong một khung (đọc từ tay cầm), tính theo hướng đang nhìn: x = bước ngang (+ phải), y = tiến (−) / lùi (+), quay = xoay người (+ phải), nguoc = ngước (+) / cúi (−) */
export interface NhapSt { x: number; y: number; quay: number; nguoc: number; /** A đang giữ / vừa bấm */ ban: boolean; a: boolean; /** X vừa bấm: dùng búa dựng tường */ bua: boolean; /** Y đang giữ */ y2: boolean; /** B vừa bấm: lên / xuống xe, không thì dùng hộp y tế */ b: boolean }
export type KetQuaSt = 'chua' | 'thang' | 'thua';
/** Âm thanh cần phát trong khung (game.ts phát) */
export interface AmSt { loai: LoaiSung | 'dam' | 'chet' | 'no' | 'bua' | 'nhat' | 'nap'; to: number }

export class SinhTon {
  linh: Linh[] = [];
  do: DoSt[] = [];
  dan: DanSt[] = [];
  hu: HieuUng[] = [];
  so: SoBay[] = [];
  thinh: ThinhSt[] = [];
  chan: ChanSt[] = [];
  luu: LuuSt[] = [];
  xe: XeSt[] = [];
  xac: XacSt[] = [];
  /** rung màn hình từng người chơi (giây còn lại) */ lac = [0, 0];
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
  constructor(nguoi: { p: number; ten: string; ki: number }[]) {
    const bd = banDoSt();
    CHAN = this.chan;
    for (const p of bd.phuy) this.chan.push({ id: this.id++, loai: 'phuy', x: p.x, y: p.y, hw: 27, hh: 27, hp: PHUY_HP, t: 0, nhay: 0 });
    bd.choXe.forEach((c, i) => this.xe.push({ id: this.id++, x: c.x, y: c.y, huong: c.huong, v: 0, hp: XE_HP, nguoi: [], mau: i, nhay: 0 }));
    this.soNguoi = nguoi.length;
    // Máy bay bay ngang qua đảo theo hướng ngẫu nhiên, lệch tâm một chút
    const a = this.rnd() * Math.PI * 2;
    const lech = (this.rnd() - 0.5) * 2600 * HE;
    const R = DAO_R + MB_NGOAI;
    const cx = ST_TAM + Math.cos(a + Math.PI / 2) * lech, cy = ST_TAM + Math.sin(a + Math.PI / 2) * lech;
    this.mb = { x1: cx - Math.cos(a) * R, y1: cy - Math.sin(a) * R, x2: cx + Math.cos(a) * R, y2: cy + Math.sin(a) * R, k: 0, xong: false };
    for (const n of nguoi) { const l = this.taoLinh(n.p, n.ten, 'nv'); l.ki = n.ki; l.bua = 1; l.huong = a; l.ai = this.taoAi(); this.linh.push(l); }
    for (let i = 1; i <= ST_QUAI; i++) {
      const loai = LOAI_BOT[Math.floor(this.rnd() * LOAI_BOT.length)]!;
      const b = this.taoLinh(-1, `${TEN_BOT[loai]} #${i}`, loai);
      b.ai = this.taoAi();
      b.bua = this.rnd() < 0.5 ? 1 : 0;
      this.linh.push(b);
    }
    this.bo = { x: ST_TAM, y: ST_TAM, r: BO_R0, x0: ST_TAM, y0: ST_TAM, r0: BO_R0, x1: ST_TAM, y1: ST_TAM, r1: BO_R0, pha: -1, t: 0, co: false, xong: false };
    this.batDauPha(0);
    this.raiDo();
  }

  private taoAi(): AiSt {
    return {
      muc: -1, thayT: this.rnd() * 0.3, phan: BOT_PHAN_UNG, lech: 0, lechT: 0, dich: null, dichT: 0, neT: 0, neHuong: 1, keT: 0, keX: 0, keY: 0,
      cuX: 0, cuY: 0, cuT: 0, nhayLuc: 0.07 + this.rnd() * 0.8, duX: 0, duY: 0, doiT: 0, xeNghi: 0, xe: null,
    };
  }
  private taoLinh(p: number, ten: string, loai: LoaiBot | 'nv'): Linh {
    return {
      id: this.id++, p, ten, loai, x: this.mb.x1, y: this.mb.y1, huong: 0, nhin: 0, quay: 0, di: false, ph: this.rnd() * 10,
      hp: ST_HP, bua: 0, luu: 0, sung: [null, null], cam: 0, yte: 0, dungYte: 0, hoiBan: 0, nap: 0, chop: 0, nhay: 0,
      trang: 'may', mang: p >= 0 ? ST_MANG : 1, batTu: 0, duT: 0, gucHp: 0, cuu: 0, gucBoi: -1, gucBo: false, ha: 0, hang: 0, biBanT: 99, biBanTu: 0,
      ki: -1, xe: null, xeDung: 0, yGiu: 0, yenT: 0, hoiBua: 0, satGay: 0, songT: 0, khu: -1,
    };
  }

  // ─── Đồ rơi ───

  private sungNgauNhien(): LoaiSung {
    const tong = SUNG_RAI.reduce((s, [, w]) => s + w, 0);
    let x = this.rnd() * tong;
    for (const [l, w] of SUNG_RAI) { x -= w; if (x < 0) return l; }
    return 'luc';
  }
  private themDo(x: number, y: number, loai: DoSt['loai'], sung?: LoaiSung): void {
    const o = { x, y };
    veDaoSt(o, 120);
    dayRa(o, 30);
    this.do.push({ id: this.id++, x: o.x, y: o.y, loai, sung });
  }
  private doNgauNhien(x: number, y: number, sung = false): void {
    const k = sung ? 0 : this.rnd();
    if (k < 0.5) this.themDo(x, y, 'sung', this.sungNgauNhien());
    else if (k < 0.68) this.themDo(x, y, 'bua');
    else if (k < 0.78) this.themDo(x, y, 'luu');
    else this.themDo(x, y, 'yte');
  }
  /** Rải đồ khắp đảo, để thưa cho đỡ rối: mỗi nhà 2 món (nhà to 3), luôn có 1 súng; quanh khu 2 món (1 súng); rải rác ngoài đồng */
  private raiDo(): void {
    const bd = banDoSt();
    for (const n of bd.nha) {
      for (let i = 0; i < (n.to ? 3 : 2); i++) this.doNgauNhien(n.x + 80 + this.rnd() * (n.w - 160), n.y + 80 + this.rnd() * (n.h - 160), i === 0);
    }
    for (const k of KHU) for (let i = 0; i < 2; i++) {
      const a = this.rnd() * Math.PI * 2, d = 200 + this.rnd() * 1000;
      this.doNgauNhien(k.x + Math.cos(a) * d, k.y + Math.sin(a) * d, i === 0);
    }
    for (let i = 0; i < 22; i++) {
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
      if (trenDaoSt(x, y, Math.min(b.r1, 900 * HE) + 200)) break;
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
      l.songT = this.t;
      l.xeDung = Math.max(0, l.xeDung - dt);
      l.hoiBua = Math.max(0, l.hoiBua - dt);
      l.batTu = Math.max(0, l.batTu - dt);
      const nhin = l.p >= 0 ? nhap[l.p] : null;
      if (nhin) this.xoayNhin(l, dt, nhin);
      if (l.trang === 'may') {
        l.x = mx; l.y = my;
        const n = l.p >= 0 ? nhap[l.p] : null;
        // Nhảy: người chơi bấm A, bot nhảy ở chỗ đã chọn; máy bay sắp ra khỏi đảo thì tự nhảy hết
        // Người chơi không có tay cầm: máy đánh thay, nhảy theo đồng đội
        const banNhay = l.p >= 0 && !n && this.linh.some((o) => o !== l && o.p >= 0 && o.trang !== 'may');
        if (mb.k > 0.9 || (n ? n.a : l.p >= 0 ? banNhay || mb.k > 0.6 : mb.k >= l.ai!.nhayLuc)) this.nhayDu(l);
        continue;
      }
      if (l.trang === 'du') { this.capNhatDu(l, dt, l.p >= 0 ? nhap[l.p] ?? null : null); continue; }
      // Ngoài bo mất máu
      if (this.ngoaiBo(l.x, l.y)) this.matMau(l, this.satBo() * dt, -1, true);
      if ((l.trang as TrangLinh) === 'chet') continue;
      if (l.trang === 'guc') { this.capNhatGuc(l, dt, l.p >= 0 ? nhap[l.p] ?? null : null); continue; }
      const n = l.p >= 0 ? nhap[l.p] : null;
      if (n) this.dieuKhienNguoi(l, dt, n);
      else this.dieuKhienBot(l, dt);
      this.capNhatSung(l, dt);
      if (!l.xe) this.nhatDo(l);
      if (l.p >= 0) this.baoKhu(l);
    }
    this.capNhatCuu(dt);
    this.capNhatXe(dt, nhap);
    this.capNhatDan(dt);
    this.capNhatLuu(dt);
    this.capNhatChan(dt);
    this.capNhatThinh(dt);
    for (const x of this.xac) x.t += dt;
    this.xac = this.xac.filter((x) => x.t < XAC_T);
    this.lac = this.lac.map((v) => Math.max(0, v - dt));
    for (const h of this.hu) h.t += dt;
    this.hu = this.hu.filter((h) => h.t < HU_T[h.loai]);
    for (const s of this.so) { s.t += dt; s.z += 90 * dt; }
    this.so = this.so.filter((s) => s.t < 0.9);
    for (const x of this.tin) x.t += dt;
    this.tin = this.tin.filter((x) => x.t < 6).slice(-5);
    this.kiemTraKet();
  }

  /** Người chơi xoay người / ngước cúi; thả cần thì tầm nhìn tự về ngang (đang bắn thì về ngay) */
  private xoayNhin(l: Linh, dt: number, n: NhapSt): void {
    const q = Math.max(-1, Math.min(1, n.quay));
    l.quay += (Math.sign(q) * Math.pow(Math.abs(q), 1.5) * XOAY_TOC - l.quay) * Math.min(1, dt * 11);
    // Lái xe thì cần xoay là bẻ lái (capNhatXe)
    if (!l.xe || l.xe.nguoi[0] !== l.id) l.huong = gocLech(l.huong + l.quay * dt, 0);
    if (n.nguoc && !n.ban) l.nhin = Math.max(-NHIN_MAX, Math.min(NHIN_MAX, l.nhin + n.nguoc * NHIN_TOC * dt));
    else l.nhin *= Math.exp(-dt * (n.ban ? 9 : 1.3));
  }
  /** Hướng đi trên bản đồ (độ dài ≤ 1) từ cần gạt tính theo hướng nhìn */
  private huongDi(l: Linh, n: NhapSt): { x: number; y: number } {
    const m = Math.max(1, hyp(n.x, n.y)), c = Math.cos(l.huong), s = Math.sin(l.huong);
    return { x: (-n.y * c - n.x * s) / m, y: (-n.y * s + n.x * c) / m };
  }

  private nhayDu(l: Linh): void {
    l.trang = 'du';
    l.duT = DU_T;
    if (l.ai) {
      // Bot (và người chơi không có tay cầm) lượn tới một khu bất kỳ còn với tới được, ít người đã chọn nhất, cho cả đảo tản đều
      const toi = KHU.filter((q) => hyp(q.x - l.x, q.y - l.y) < DU_TOC * DU_T + 900);
      const dong = (q: { x: number; y: number }) => this.linh.filter((o) => o !== l && o.trang !== 'may' && hyp((o.ai?.duX ?? o.x) - q.x, (o.ai?.duY ?? o.y) - q.y) < 1500).length;
      const k = toi.length ? toi.reduce((x, y) => (dong(y) < dong(x) ? y : x)) : l;
      const a = this.rnd() * Math.PI * 2, d = 300 + this.rnd() * 1200;
      const ban = l.p >= 0 ? this.linh.find((o) => o !== l && o.p >= 0 && o.trang !== 'may' && o.trang !== 'chet') : undefined;
      l.ai.duX = k.x + Math.cos(a) * d;
      l.ai.duY = k.y + Math.sin(a) * d;
      if (ban) { l.ai.duX = ban.x + Math.cos(a) * 200; l.ai.duY = ban.y + Math.sin(a) * 200; }
    }
    if (l.p >= 0) this.baoChu(l.p, '🪂 ĐANG NHẢY DÙ: LÁI CẦN ĐỂ CHỌN CHỖ ĐÁP');
  }
  private capNhatDu(l: Linh, dt: number, n: NhapSt | null): void {
    let vx = 0, vy = 0;
    if (n) ({ x: vx, y: vy } = this.huongDi(l, n));
    else if (l.ai) {
      const dx = l.ai.duX - l.x, dy = l.ai.duY - l.y, d = hyp(dx, dy);
      if (d > 40) { vx = dx / d; vy = dy / d; }
    }
    if (!n && (vx || vy)) l.huong = Math.atan2(vy, vx);
    l.x += vx * DU_TOC * dt;
    l.y += vy * DU_TOC * dt;
    l.x = Math.max(200, Math.min(ST_TG - 200, l.x));
    l.y = Math.max(200, Math.min(ST_TG - 200, l.y));
    l.di = !!(vx || vy);
    l.duT -= dt;
    if (l.duT <= 0) {
      l.trang = 'dat';
      veDaoSt(l, 150);
      dayRa(l, ST_BK);
      this.hu.push({ x: l.x, y: l.y, t: 0, loai: 'dat' });
      if (l.p >= 0 && !this.sungCam(l)) this.baoChu(l.p, '🔫 NHẶT SÚNG ĐI! ĐI QUA LÀ TỰ NHẶT');
    }
  }

  private diChuyen(l: Linh, vx: number, vy: number, toc: number, dt: number): void {
    l.x += vx * toc * dt;
    l.y += vy * toc * dt;
    dayRa(l, ST_BK);
    for (const x of this.xe) {
      const dx = l.x - x.x, dy = l.y - x.y, d = hyp(dx, dy), R = XE_BK + ST_BK - 14;
      if (d < R && d > 0.1) { l.x = x.x + (dx / d) * R; l.y = x.y + (dy / d) * R; }
    }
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

  private dieuKhienNguoi(l: Linh, dt: number, n: NhapSt): void {
    // Y: bấm nhanh = đổi súng; giữ rồi thả = ném lựu đạn
    if (n.y2) l.yGiu += dt;
    else if (l.yGiu > 0) {
      if (l.yGiu >= LUU_GIU && l.luu > 0 && this.laiXe(l) !== l) this.nemLuu(l, this.tamNem(l));
      else if (l.sung[1 - l.cam]) { l.cam = 1 - l.cam; l.nap = 0; }
      l.yGiu = 0;
    }
    if (n.b) {
      if (l.xe) this.xuongXe(l);
      else { const x = this.xeGan(l); if (x) this.lenXe(l, x); else this.batDauYte(l); }
    }
    // Đang lái xe: chỉ lái (capNhatXe), không bắn
    if (l.xe && l.xe.nguoi[0] === l.id) { l.huong = l.xe.huong; l.di = false; return; }
    const v = this.huongDi(l, n);
    if (hyp(v.x, v.y) > 0.15 && !l.xe) this.diChuyen(l, v.x, v.y, TOC * (l.dungYte > 0 ? 0.45 : 1), dt);
    else l.di = false;
    // Giữ A thì tự xoay về phía kẻ địch gần nhất đang ở trước mặt (hỗ trợ ngắm kiểu game điện thoại); đang gạt cần phải thì chỉ hút nhẹ
    const s = this.sungDang(l);
    const tam = Math.min(s ? s.tam : DAM_TAM * 6, 1700);
    const muc = this.ganNhatThay(l, tam);
    const ngam = n.ban ? this.ganNhatThay(l, tam, NGAM_GOC) : null;
    if (ngam) {
      const k = (Math.abs(n.quay) > 0.3 ? NGAM_TOC_TAY : NGAM_TOC) * dt;
      l.huong += Math.max(-k, Math.min(k, gocLech(Math.atan2(ngam.y - l.y, ngam.x - l.x), l.huong)));
    }
    // Yên tĩnh một lúc mà băng đạn vơi thì tự nạp
    l.yenT = muc || n.ban ? 0 : l.yenT + dt;
    const sc = this.sungCam(l);
    if (sc && l.yenT > 1.2 && sc.dan < SUNG[sc.loai].bang * 0.6) this.batDauNap(l);
    if (n.bua && !l.xe) this.dungTuong(l, l.huong);
    if (n.ban && l.yGiu < LUU_GIU) this.ban(l);
  }

  // ─── Búa, lựu đạn, thùng phuy, xe ───

  private dungTuong(l: Linh, huong: number): void {
    if (l.bua <= 0 || l.hoiBua > 0) return;
    l.bua--;
    l.hoiBua = 0.5;
    l.dungYte = 0;
    const cx = Math.cos(huong), cy = Math.sin(huong);
    const doc = Math.abs(cx) > Math.abs(cy);
    const c: ChanSt = {
      id: this.id++, loai: 'bua', x: l.x + cx * TUONG_BUA_CACH, y: l.y + cy * TUONG_BUA_CACH, hw: (doc ? TUONG_BUA_DAY : TUONG_BUA_DAI) / 2, hh: (doc ? TUONG_BUA_DAI : TUONG_BUA_DAY) / 2,
      hp: TUONG_BUA_HP, t: 0, nhay: 0,
    };
    this.chan.push(c);
    for (const o of this.linh) if (o.trang === 'dat' && !o.xe) dayRa(o, ST_BK);
    this.hu.push({ x: c.x, y: c.y, t: 0, loai: 'bua' });
    this.am.push({ loai: 'bua', to: this.doTo(l) });
  }
  private capNhatChan(dt: number): void {
    for (let i = this.chan.length - 1; i >= 0; i--) {
      const c = this.chan[i]!;
      c.t += dt;
      c.nhay = Math.max(0, c.nhay - dt);
      if (c.hp > 0 && (c.loai !== 'bua' || c.t < TUONG_BUA_T)) continue;
      this.chan.splice(i, 1);
      if (c.loai === 'bua') this.hu.push({ x: c.x, y: c.y, t: 0, loai: 'bua' });
    }
  }
  private trungChan(c: ChanSt, sat: number, chu: Linh | null): void {
    if (c.hp <= 0) return;
    c.hp -= sat;
    c.nhay = 0.1;
    if (c.hp <= 0 && c.loai === 'phuy') this.noTung(c.x, c.y, PHUY_BK, PHUY_SAT, chu, true);
  }
  /** Nổ: người đứng trong bán kính mất máu giảm dần theo khoảng cách (có tường chắn thì đỡ được); hai = hại cả người gây nổ và đồng đội */
  private noTung(x: number, y: number, bk: number, sat: number, chu: Linh | null, hai: boolean): void {
    this.hu.push({ x, y, t: 0, loai: 'no' });
    let gan = 0;
    for (const o of this.linh) {
      if (o.trang === 'may' || o.trang === 'du' || o.trang === 'chet') continue;
      const d = hyp(o.x - x, o.y - y);
      if (o.p >= 0 && d < 1500) { this.lac[o.p] = Math.max(this.lac[o.p]!, 0.45 * (1 - d / 1500)); gan = Math.max(gan, 1 - d / 2600); }
      if (d > bk + ST_BK || o.xe) continue;
      if (!hai && chu && (o === chu || this.cungDoi(chu, o))) continue;
      if (!thayNhau(x, y, o.x, o.y) && !(chamChan && chamChan.hp <= 0)) continue;
      this.trung(o, sat * (1 - 0.6 * (d / (bk + ST_BK))), chu === o ? null : chu);
    }
    this.am.push({ loai: 'no', to: gan });
    for (const c of this.chan) if (c.hp > 0 && hyp(c.x - x, c.y - y) < bk + 40) this.trungChan(c, sat * 1.6, chu);
    for (const c of this.xe) if (c.hp > 0 && hyp(c.x - x, c.y - y) < bk + XE_BK) this.trungXe(c, sat * 1.5, chu);
  }

  /** Lượng nạp ném lựu đạn 0..1 theo thời gian giữ Y (0 = chưa vào thế ném) */
  mucNem(l: Linh): number {
    return l.luu > 0 && l.yGiu >= LUU_GIU ? Math.min(1, 0.35 + (l.yGiu - LUU_GIU) * 0.9) : 0;
  }
  /** Điểm rơi lựu đạn: thấy địch thì nhắm luôn địch, không thì giữ càng lâu càng xa; tường chắn thì rơi trước tường */
  tamNem(l: Linh): { x: number; y: number } {
    const muc = this.ganNhatThay(l, LUU_XA);
    const d = muc && Math.abs(gocLech(Math.atan2(muc.y - l.y, muc.x - l.x), l.huong)) < 0.3 ? hyp(muc.x - l.x, muc.y - l.y) : LUU_XA * Math.max(0.35, this.mucNem(l));
    const x = l.x + Math.cos(l.huong) * d, y = l.y + Math.sin(l.huong) * d;
    const t = Math.min(1, Math.max(0, catVatCan(l.x, l.y, x, y) - 40 / d));
    return { x: l.x + (x - l.x) * t, y: l.y + (y - l.y) * t };
  }
  private nemLuu(l: Linh, d: { x: number; y: number }): void {
    if (l.luu <= 0) return;
    l.luu--;
    l.dungYte = 0;
    this.luu.push({ x0: l.x, y0: l.y, x1: d.x, y1: d.y, t: 0, chu: l.id });
    this.am.push({ loai: 'dam', to: this.doTo(l) });
  }
  private capNhatLuu(dt: number): void {
    for (let i = this.luu.length - 1; i >= 0; i--) {
      const q = this.luu[i]!;
      q.t += dt;
      if (q.t < LUU_BAY + LUU_NGOI) continue;
      this.luu.splice(i, 1);
      this.noTung(q.x1, q.y1, LUU_BK, LUU_SAT, this.linh.find((o) => o.id === q.chu) ?? null, false);
    }
  }
  /** Chỗ quả lựu đạn đang ở (z = độ cao) để vẽ */
  viTriLuu(q: LuuSt): { x: number; y: number; z: number } {
    const k = Math.min(1, q.t / LUU_BAY);
    return { x: q.x0 + (q.x1 - q.x0) * k, y: q.y0 + (q.y1 - q.y0) * k, z: 60 * (1 - k) + Math.sin(k * Math.PI) * 220 };
  }

  /** Người lái chiếc xe l đang ngồi */
  private laiXe(l: Linh): Linh | null {
    return l.xe ? this.linh.find((o) => o.id === l.xe!.nguoi[0]) ?? null : null;
  }
  /** Xe còn chỗ ở sát l (để hiện gợi ý "B: lên xe") */
  xeGan(l: Linh): XeSt | null {
    if (l.xe || l.trang !== 'dat') return null;
    // Xe đang có địch ngồi thì không lên chung được
    return this.xe.find((x) => x.nguoi.length < 2 && this.linh.every((o) => o.xe !== x || this.cungDoi(o, l)) && hyp(x.x - l.x, x.y - l.y) < XE_LEN) ?? null;
  }
  private lenXe(l: Linh, x: XeSt): void {
    x.nguoi.push(l.id);
    l.xe = x;
    l.dungYte = 0;
    l.di = false;
    if (l.p >= 0) this.baoChu(l.p, x.nguoi.length === 1 ? '🚙 BẠN LÁI XE: ĐẨY CẦN ĐỂ CHẠY, B ĐỂ XUỐNG' : '🚙 BẠN NGỒI SAU: GIỮ A ĐỂ BẮN, B ĐỂ XUỐNG');
  }
  private xuongXe(l: Linh): void {
    const x = l.xe;
    if (!x) return;
    l.xe = null;
    if (l.ai) l.ai.xe = null;
    x.nguoi = x.nguoi.filter((i) => i !== l.id);
    // Bước ra bên hông xe, bên nào bị chắn thì bên kia
    for (const g of [Math.PI / 2, -Math.PI / 2, Math.PI, 0]) {
      l.x = x.x + Math.cos(x.huong + g) * (XE_BK + ST_BK);
      l.y = x.y + Math.sin(x.huong + g) * (XE_BK + ST_BK);
      if (thayNhau(x.x, x.y, l.x, l.y)) break;
    }
    dayRa(l, ST_BK);
    veDaoSt(l, 60);
  }
  private trungXe(x: XeSt, sat: number, chu: Linh | null): void {
    // Không làm hỏng xe đang chở phe mình
    if (x.hp <= 0 || (chu && this.linh.some((o) => o.xe === x && this.cungDoi(o, chu)))) return;
    x.hp -= sat;
    x.nhay = 0.1;
    if (x.hp > 0) return;
    // Xe nổ: người ngồi trên văng ra và bị thương
    const ng = this.linh.filter((o) => o.xe === x);
    for (const o of ng) { this.xuongXe(o); this.trung(o, 90, chu); }
    this.noTung(x.x, x.y, PHUY_BK, PHUY_SAT * 0.7, chu, true);
  }
  private capNhatXe(dt: number, nhap: (NhapSt | null)[]): void {
    for (let i = this.xe.length - 1; i >= 0; i--) {
      const x = this.xe[i]!;
      if (x.hp <= 0) { this.xe.splice(i, 1); continue; }
      x.nhay = Math.max(0, x.nhay - dt);
      const lai = x.nguoi.length ? this.linh.find((o) => o.id === x.nguoi[0]) : undefined;
      const nv = lai && lai.p >= 0 ? nhap[lai.p] : null;
      const n = lai && !nv ? lai.ai?.xe?.lai : null;
      const m = n ? Math.min(1, hyp(n.x, n.y)) : 0;
      const huongCu = x.huong;
      if (nv) {
        // Người chơi lái từ trong xe: tiến / lùi theo cần, gạt ngang là bẻ lái (lùi thì ngược lại, xe đứng yên vẫn xoay chậm được cho khỏi kẹt)
        const ga = Math.max(-1, Math.min(1, -nv.y)), lai1 = Math.max(-1, Math.min(1, nv.x + nv.quay));
        const dich = ga > 0.2 ? XE_TOC * ga : ga < -0.2 ? XE_LUI * ga : 0;
        x.v += Math.max(-1500 * dt, Math.min((dich > x.v && x.v < 0 ? 1500 : 800) * dt, dich - x.v));
        x.huong += lai1 * XE_LAI * dt * (x.v < -20 ? -1 : 1) * Math.max(0.35, Math.min(1, Math.abs(x.v) / 300));
      } else if (n && m > 0.2) {
        const g = gocLech(Math.atan2(n.y, n.x), x.huong);
        x.huong += Math.max(-3.4 * dt, Math.min(3.4 * dt, g));
        // Đang quay gắt thì chạy chậm lại
        const dich = XE_TOC * m * (Math.abs(g) > 1.2 ? 0.35 : 1);
        x.v += Math.max(-1500 * dt, Math.min(800 * dt, dich - x.v));
      } else x.v = Math.max(0, Math.abs(x.v) - (n ? 1100 : 1600) * dt) * Math.sign(x.v);
      // Người ngồi sau quay theo xe
      for (const o of this.linh) if (o.xe === x && o.p >= 0 && o !== lai) o.huong += x.huong - huongCu;
      if (Math.abs(x.v) > 1) {
        const cx = Math.cos(x.huong), cy = Math.sin(x.huong);
        const muX = x.x + cx * x.v * dt, muY = x.y + cy * x.v * dt;
        // Húc thùng phuy là nổ, húc tường gỗ thì tường vỡ dần
        if (x.v > 380) for (const c of this.chan) if (Math.abs(c.x - muX) < c.hw + XE_BK && Math.abs(c.y - muY) < c.hh + XE_BK) this.trungChan(c, c.loai === 'phuy' ? 999 : 160, lai ?? null);
        x.x = muX; x.y = muY;
        dayRa(x, XE_BK);
        for (const o of this.xe) {
          const dx = x.x - o.x, dy = x.y - o.y, d = hyp(dx, dy);
          if (o !== x && d < XE_BK * 2 && d > 0.1) { x.x = o.x + (dx / d) * XE_BK * 2; x.y = o.y + (dy / d) * XE_BK * 2; }
        }
        veDaoSt(x, 130);
        const lech = hyp(x.x - muX, x.y - muY);
        if (lech > Math.abs(x.v) * dt * 0.35) x.v *= 0.86;
        // Đâm người
        if (lai && x.v > 330) for (const o of this.linh) {
          if (o.xe || o.xeDung > 0 || (o.trang !== 'dat' && o.trang !== 'guc') || o === lai || this.cungDoi(o, lai)) continue;
          if (hyp(o.x - x.x, o.y - x.y) > XE_BK + ST_BK) continue;
          o.xeDung = 0.7;
          if (lai.ai?.xe) lai.ai.xe.huc = 0;
          this.trung(o, (XE_DAM * x.v) / XE_TOC, lai);
          o.x += cx * 120; o.y += cy * 120;
          dayRa(o, ST_BK);
          x.v *= 0.75;
        }
      }
      for (const o of this.linh) if (o.xe === x) { o.x = x.x; o.y = x.y; }
    }
  }
  /** Vào khu mới thì báo tên khu */
  private baoKhu(l: Linh): void {
    const k = KHU.findIndex((q) => hyp(q.x - l.x, q.y - l.y) < 1150);
    if (k === l.khu) return;
    l.khu = k;
    if (k >= 0 && this.bao[l.p]!.t <= 0) this.baoChu(l.p, `📍 ${KHU[k]!.ten.toUpperCase()}`);
  }

  private batDauNap(l: Linh): void {
    const s = this.sungCam(l);
    if (!s || l.nap > 0 || s.dan >= SUNG[s.loai].bang) return;
    l.nap = SUNG[s.loai].nap;
    if (l.p >= 0) this.am.push({ loai: 'nap', to: 1 });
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
        if (o === l || o.xe || (o.trang !== 'dat' && o.trang !== 'guc') || this.cungDoi(l, o)) continue;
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
      this.dan.push({ x: l.x, y: l.y, vx: Math.cos(g) * dl.toc, vy: Math.sin(g) * dl.toc, con: dl.tam, sat: dl.sat, chu: l.id, dai: dl.toc * 0.025, mau: dl.hiem >= 4 ? '#ffd27a' : '#fff6c8', di: 0, xe: l.xe ? l.xe.id : -1 });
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
  /** Mabu / Zinbu là một đội, mọi quái là một phe */
  private cungDoi(a: Linh, b: Linh): boolean {
    return a.p >= 0 === b.p >= 0;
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
      const chan = chamChan;
      let trung: Linh | null = null;
      let xe: XeSt | null = null;
      const vx = x2 - d.x, vy = y2 - d.y, v2 = vx * vx + vy * vy;
      for (const o of this.linh) {
        if (o.id === d.chu || o.xe || (o.trang !== 'dat' && o.trang !== 'guc')) continue;
        const cx = o.x, cy = o.y;
        const t = Math.max(0, Math.min(1, ((cx - d.x) * vx + (cy - d.y) * vy) / Math.max(1e-6, v2)));
        const qx = d.x + vx * t - cx, qy = d.y + vy * t - cy;
        if (qx * qx + qy * qy < (ST_BK + 14) * (ST_BK + 14) && t < tMin) {
          const chu = this.linh.find((x) => x.id === d.chu);
          if (chu && this.cungDoi(chu, o)) continue;
          tMin = t; trung = o;
        }
      }
      for (const o of this.xe) {
        if (o.id === d.xe) continue;
        const t = Math.max(0, Math.min(1, ((o.x - d.x) * vx + (o.y - d.y) * vy) / Math.max(1e-6, v2)));
        const qx = d.x + vx * t - o.x, qy = d.y + vy * t - o.y;
        if (qx * qx + qy * qy < XE_BK * XE_BK && t < tMin) { tMin = t; trung = null; xe = o; }
      }
      if (tMin <= 1) {
        const hx = d.x + vx * tMin, hy = d.y + vy * tMin;
        const chu = this.linh.find((x) => x.id === d.chu) ?? null;
        if (xe) {
          this.trungXe(xe, d.sat * (chu && chu.p < 0 ? this.botSat : 1), chu);
          this.hu.push({ x: hx, y: hy, t: 0, loai: 'toe' });
        } else if (trung) {
          const dau = this.rnd() < DAU_TI_LE;
          this.trung(trung, d.sat * (dau ? DAU_HE : 1), chu, dau);
          this.hu.push({ x: hx, y: hy, t: 0, loai: 'mau' });
        } else {
          if (chan) this.trungChan(chan, d.sat, chu);
          this.hu.push({ x: hx, y: hy, t: 0, loai: 'toe' });
        }
        continue;
      }
      d.x = x2; d.y = y2;
      d.con -= dai * buoc;
      d.di += dai * buoc;
      if (d.con > 1) ds[j++] = d;
    }
    ds.length = j;
  }

  /** Đạn / đấm trúng o, kẻ bắn ke (null = bo) */
  private trung(o: Linh, sat: number, ke: Linh | null, dau = false): void {
    if (o.trang === 'chet' || o.batTu > 0 || (ke && ke.p < 0 && o.p < 0)) return;
    const s = ke && ke.p < 0 ? sat * this.botSat : sat;
    o.nhay = 0.12;
    o.biBanT = 0;
    if (ke) o.biBanTu = Math.atan2(ke.y - o.y, ke.x - o.x);
    if (o.p >= 0) this.rung.push({ p: o.p, ms: 120, manh: false });
    // Số sát thương chỉ hiện cho người chơi bắn trúng (xem = người chơi đó)
    if (ke && ke.p >= 0) this.so.push({ x: o.x + (this.rnd() - 0.5) * 50, y: o.y, z: 150, nhat: false, t: 0, text: dau ? `🎯 ${Math.round(s)}` : `${Math.round(s)}`, mau: dau ? '#ff6a3b' : '#ffe14d', xem: ke.p });
    if (ke) ke.satGay += Math.min(s, o.trang === 'guc' ? o.gucHp : o.hp);
    this.matMau(o, s, ke ? ke.id : -1, false);
  }

  private matMau(o: Linh, s: number, keId: number, bo: boolean): void {
    if (o.batTu > 0) return;
    if (o.trang === 'guc') {
      o.gucHp -= s;
      if (o.gucHp <= 0) this.chet(o, keId, bo);
      return;
    }
    o.hp -= s;
    if (o.hp > 0) return;
    o.hp = 0;
    // Người chơi còn mạng thì nhảy dù xuống lại; mạng cuối mà đồng đội còn sống thì gục (đồng đội đỡ dậy được), không thì chết hẳn
    if (o.mang > 1) { this.matMang(o, keId, bo); return; }
    if (o.p >= 0 && this.linh.some((x) => x.p >= 0 && x !== o && x.trang !== 'chet' && x.trang !== 'guc')) {
      if (o.xe) this.xuongXe(o);
      o.trang = 'guc';
      o.gucHp = GUC_HP;
      o.cuu = 0;
      o.gucBoi = keId;
      o.gucBo = bo;
      o.dungYte = 0;
      o.nap = 0;
      this.baoChu(o.p, '🆘 BẠN BỊ GỤC! ĐỒNG ĐỘI ĐỨNG CẠNH ĐỂ ĐỠ DẬY');
      const ke = this.linh.find((x) => x.id === keId);
      this.tin.push({ text: `${ke ? ke.ten : bo ? 'Bo độc' : 'Vụ nổ'} 🔻 hạ gục ${o.ten}`, t: 0, ta: true });
      return;
    }
    this.chet(o, keId, bo);
  }

  /** Mất một mạng: để lại xác, nhảy dù xuống lại cạnh đồng đội (hoặc trong vòng bo kế), chỗ xa quái nhất; giữ súng (đạn đầy) và đồ, có ít nhất 1 hộp y tế, 1 búa */
  private matMang(o: Linh, keId: number, bo: boolean): void {
    if (o.xe) this.xuongXe(o);
    o.mang--;
    this.xac.push({ x: o.x, y: o.y, huong: o.huong, t: 0, loai: o.loai, ki: o.ki });
    this.am.push({ loai: 'chet', to: 1 });
    this.rung.push({ p: o.p, ms: 500, manh: true });
    const ke = this.linh.find((x) => x.id === keId);
    this.tin.push({ text: `${ke ? ke.ten : bo ? 'Bo độc' : 'Vụ nổ'} 💔 ${o.ten} (còn ${o.mang} mạng)`, t: 0, ta: true });
    const b = this.bo;
    const ban = this.linh.find((x) => x !== o && x.p >= 0 && (x.trang === 'dat' || x.trang === 'guc') && !this.ngoaiBo(x.x, x.y));
    let tot = -1, tx = b.x1, ty = b.y1;
    for (let thu = 0; thu < 40; thu++) {
      const a = this.rnd() * Math.PI * 2, d = ban ? 250 + this.rnd() * 500 : Math.sqrt(this.rnd()) * b.r1 * 0.8;
      const x = (ban ? ban.x : b.x1) + Math.cos(a) * d, y = (ban ? ban.y : b.y1) + Math.sin(a) * d;
      if (!trenDaoSt(x, y, 250) || this.ngoaiBo(x, y)) continue;
      let gan = 1e9;
      for (const q of this.linh) if (q.p < 0 && q.trang === 'dat') gan = Math.min(gan, hyp(q.x - x, q.y - y));
      if (gan > tot) { tot = gan; tx = x; ty = y; }
    }
    o.x = tx; o.y = ty;
    o.trang = 'du';
    o.duT = HOI_DU_T;
    o.batTu = HOI_DU_T + BAT_TU_T;
    o.hp = ST_HP;
    o.dungYte = 0;
    o.nap = 0;
    o.yGiu = 0;
    o.biBanT = 99;
    o.yte = Math.max(1, o.yte);
    o.bua = Math.max(1, o.bua);
    for (const s of o.sung) if (s) s.dan = SUNG[s.loai].bang;
    if (o.ai) { o.ai.duX = tx; o.ai.duY = ty; o.ai.muc = -1; o.ai.dich = null; }
    this.baoChu(o.p, `💔 MẤT 1 MẠNG! CÒN ${o.mang} MẠNG: LÁI DÙ CHỌN CHỖ ĐÁP`);
  }

  private chet(o: Linh, keId: number, bo: boolean): void {
    if (o.xe) this.xuongXe(o);
    o.trang = 'chet';
    o.mang = 0;
    o.hang = this.conSong + 1;
    this.xac.push({ x: o.x, y: o.y, huong: o.huong, t: 0, loai: o.loai, ki: o.ki });
    this.am.push({ loai: 'chet', to: this.doTo(o) });
    const ke = this.linh.find((x) => x.id === keId);
    if (ke && ke !== o) ke.ha++;
    this.tin.push({ text: `${ke ? ke.ten : bo ? 'Bo độc' : 'Vụ nổ'} ☠ ${o.ten}`, t: 0, ta: o.p >= 0 || (ke?.p ?? -1) >= 0 });
    if (ke && ke.p >= 0) this.baoChu(ke.p, `☠ HẠ ${o.ten.toUpperCase()}! CÒN ${this.conSong} NGƯỜI`);
    // Rơi đồ, tối đa 2 món cho đỡ rối: súng xịn nhất, 1 hộp y tế
    const roi = (loai: DoSt['loai'], sung?: LoaiSung) => this.themDo(o.x + (this.rnd() - 0.5) * 160, o.y + (this.rnd() - 0.5) * 160, loai, sung);
    const xin = o.sung.reduce((a, s) => (s && (!a || SUNG[s.loai].hiem > SUNG[a.loai].hiem) ? s : a), null);
    if (xin) roi('sung', xin.loai);
    if (o.yte > 0) roi('yte');
    o.sung = [null, null];
    o.yte = 0;
    o.bua = 0;
    o.luu = 0;
    if (o.p >= 0) {
      this.rung.push({ p: o.p, ms: 700, manh: true });
      const ban = this.linh.find((x) => x.p >= 0 && x !== o && x.trang !== 'chet' && x.trang !== 'guc');
      if (ban) this.baoChu(ban.p, `☠ ${o.ten.toUpperCase()} ĐÃ CHẾT HẲN: BẠN CHIẾN ĐẤU MỘT MÌNH!`);
    }
  }

  private capNhatGuc(l: Linh, dt: number, n: NhapSt | null): void {
    l.gucHp -= (GUC_HP / GUC_T) * dt;
    if (l.gucHp <= 0) { this.chet(l, l.gucBoi, l.gucBo); return; }
    // Bò chậm
    if (n && hyp(n.x, n.y) > 0.15) { const v = this.huongDi(l, n); this.diChuyen(l, v.x, v.y, 110, dt); } else l.di = false;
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

  /** Tự nhặt đồ khi đi qua: súng (còn ô trống, hoặc tốt hơn súng đang cầm), búa, lựu đạn, hộp y tế (tới mức mang tối đa) */
  private nhatDo(l: Linh): void {
    for (let i = this.do.length - 1; i >= 0; i--) {
      const d = this.do[i]!;
      if (Math.abs(d.x - l.x) > 90 || Math.abs(d.y - l.y) > 90) continue;
      let lay = false;
      if (d.loai === 'yte') { if (l.yte < YTE_MAX) { l.yte++; lay = true; } }
      else if (d.loai === 'bua') { if (l.bua < TUONG_BUA_MAX) { l.bua++; lay = true; } }
      else if (d.loai === 'luu') { if (l.luu < LUU_MAX) { l.luu++; lay = true; } }
      else if (d.sung) {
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
        this.am.push({ loai: 'nhat', to: 1 });
        const ten = d.loai === 'yte' ? '➕ Hộp y tế' : d.loai === 'bua' ? '🔨 Búa' : d.loai === 'luu' ? '💣 Lựu đạn' : `🔫 ${SUNG[d.sung!].ten}`;
        this.so.push({ x: l.x, y: l.y, z: 0, nhat: true, t: 0, text: ten, mau: d.sung ? MAU_HIEM[SUNG[d.sung].hiem]! : '#9fe8ff', xem: l.p });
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
      this.themDo(h.x - 80, h.y, 'sung', xin[Math.floor(this.rnd() * xin.length)]);
      this.themDo(h.x - 80, h.y - 80, 'bua');
      this.themDo(h.x + 80, h.y - 80, 'luu');
      this.themDo(h.x, h.y + 90, 'yte');
      this.hu.push({ x: h.x, y: h.y, t: 0, loai: 'dat' });
    }
  }

  /** Kẻ địch gần nhất trong tầm, nhìn thấy được (không bị vật cản, không núp bụi ở xa), lệch hướng nhìn không quá goc */
  private ganNhatThay(l: Linh, tam: number, goc = Infinity): Linh | null {
    let tot: Linh | null = null;
    let dMin = tam;
    for (const o of this.linh) {
      if (o === l || (o.trang !== 'dat' && o.trang !== 'guc') || this.cungDoi(l, o)) continue;
      const d = hyp(o.x - l.x, o.y - l.y);
      if (d >= dMin || Math.abs(gocLech(Math.atan2(o.y - l.y, o.x - l.x), l.huong)) > goc) continue;
      // Đã đủ quái đánh người này: quái khác chờ lượt, trừ khi vừa bị bắn
      if (l.p < 0 && l.biBanT > 3 && this.soVay(o, l) >= BOT_VAY[this.soNguoi - 1]!) continue;
      if (d > 380 && trongBui(o.x, o.y)) continue;
      if (!thayNhau(l.x, l.y, o.x, o.y)) continue;
      dMin = d;
      tot = o;
    }
    return tot;
  }

  /** Phần sát thương quái gây lên người chơi (chơi 1 người thì nhẹ hơn) */
  private get botSat(): number {
    return BOT_SAT_NV[this.soNguoi - 1]!;
  }
  /** Số quái (trừ l) đang đánh người chơi o */
  private soVay(o: Linh, l: Linh): number {
    let n = 0;
    for (const q of this.linh) if (q !== l && q.p < 0 && q.trang === 'dat' && q.ai!.muc === o.id) n++;
    return n;
  }

  // ─── Bot ───

  private dieuKhienBot(l: Linh, dt: number): void {
    const ai = l.ai!;
    ai.thayT -= dt;
    ai.lechT -= dt;
    ai.neT -= dt;
    ai.keT -= dt;
    ai.dichT -= dt;
    ai.doiT -= dt;
    ai.xeNghi -= dt;
    let s = this.sungDang(l);
    // Tìm mục tiêu mỗi 0,35s
    if (ai.thayT <= 0) {
      ai.thayT = 0.3 + this.rnd() * 0.1;
      const m = this.ganNhatThay(l, s ? Math.min(BOT_NHIN, this.tamXaNhat(l) * 1.15) : 600);
      const cu = ai.muc;
      ai.muc = m ? m.id : -1;
      // Thấy mục tiêu mới thì phản ứng chậm một nhịp (cho người chơi kịp chạy / bắn trả)
      if (m && m.id !== cu) ai.phan = BOT_PHAN_UNG + this.rnd() * 0.4 + (m.p >= 0 ? 0.35 : 0);
    }
    if (ai.lechT <= 0) { ai.lechT = 0.4 + this.rnd() * 0.4; ai.lech = (this.rnd() - 0.5) * 2 * BOT_LECH; }
    const muc = ai.muc >= 0 ? this.linh.find((x) => x.id === ai.muc && (x.trang === 'dat' || x.trang === 'guc')) : undefined;
    if (l.xe) {
      // Bot lái xe; người chơi mất tay cầm giữa chừng thì xuống xe để máy đánh hộ
      if (ai.xe) this.laiXeBot(l, ai.xe, dt, muc);
      else this.xuongXe(l);
      return;
    }
    this.chonSung(l, muc ? hyp(muc.x - l.x, muc.y - l.y) : -1);
    s = this.sungDang(l);
    let vx = 0, vy = 0, toc = TOC * 0.92;
    const bo = this.bo;
    const ngoai = this.ngoaiBo(l.x, l.y);
    const ngoaiSau = hyp(l.x - bo.x1, l.y - bo.y1) > bo.r1 * 0.85;
    const veBo = ngoai || (ngoaiSau && (bo.co || BO_CHO[bo.pha]! - bo.t < 25));
    if (muc && !(ngoai && l.hp < 80)) {
      ai.phan -= dt;
      const dx = muc.x - l.x, dy = muc.y - l.y, d = hyp(dx, dy);
      l.huong = Math.atan2(dy, dx) + ai.lech * (d < 300 ? 0.4 : 1);
      // Tầm lý tưởng theo súng; né ngang qua lại
      const ly = s ? (s.tam > 2000 ? 1400 : s.tam < 800 ? 260 : 600) : 90;
      if (ai.neT <= 0) { ai.neT = 0.7 + this.rnd() * 1.0; ai.neHuong = this.rnd() < 0.5 ? -1 : 1; }
      const tx = dx / Math.max(1, d), ty = dy / Math.max(1, d);
      const toi = d > ly * 1.2 ? 1 : d < ly * 0.6 ? -0.7 : 0;
      vx = tx * toi - ty * ai.neHuong * 0.8;
      vy = ty * toi + tx * ai.neHuong * 0.8;
      if (veBo) { const bx = bo.x1 - l.x, by = bo.y1 - l.y, bd = hyp(bx, by) || 1; vx = vx * 0.4 + (bx / bd); vy = vy * 0.4 + (by / bd); }
      // Bị bắn rát thì dùng búa dựng tường chắn; địch ở tầm vừa thì thỉnh thoảng ném lựu đạn
      if (l.bua > 0 && l.biBanT < 0.15 && l.hp < 120 && this.rnd() < 0.12) this.dungTuong(l, l.biBanTu);
      if (l.luu > 0 && ai.phan <= 0 && d > 320 && d < LUU_XA && this.rnd() < dt * 0.25) this.nemLuu(l, { x: muc.x, y: muc.y });
      if (ai.phan <= 0 && (s ? d < s.tam * 0.95 : d < DAM_TAM + ST_BK)) this.ban(l);
    } else {
      l.di = false;
      // Hồi máu khi an toàn
      if (l.hp < 150 && l.yte > 0 && l.biBanT > 2.5 && l.dungYte <= 0) this.batDauYte(l);
      // Máy đánh thay người chơi: đỡ đồng đội bị gục trước, xa đồng đội thì chạy theo
      const ban = l.p >= 0 ? this.linh.find((o) => o !== l && o.p >= 0 && (o.trang === 'guc' || o.trang === 'dat')) : undefined;
      const xaBan = ban ? hyp(ban.x - l.x, ban.y - l.y) : 0;
      if (ban && (ban.trang === 'guc' || xaBan > 650)) {
        ai.dich = { x: ban.x + (l.x < ban.x ? -90 : 90), y: ban.y };
        ai.dichT = 0.5;
      } else if (veBo) {
        if (!ai.dich || ai.dichT <= 0 || hyp(ai.dich.x - bo.x1, ai.dich.y - bo.y1) > bo.r1 * 0.7) {
          const a = this.rnd() * Math.PI * 2, r = this.rnd() * bo.r1 * 0.55;
          ai.dich = { x: bo.x1 + Math.cos(a) * r, y: bo.y1 + Math.sin(a) * r };
          ai.dichT = 6;
        }
      } else if (bo.xong && ai.dichT <= 0) {
        // Bo cuối đã co xong: hai phe đi tìm nhau để trận không kéo dài mãi
        let o: Linh | null = null, dMin = 1e9;
        for (const q of this.linh) {
          const k = hyp(q.x - l.x, q.y - l.y);
          if (q.trang === 'dat' && !this.cungDoi(q, l) && k < dMin) { dMin = k; o = q; }
        }
        ai.dich = o ? { x: o.x, y: o.y } : { x: bo.x, y: bo.y };
        ai.dichT = 2;
      } else if (ai.dichT <= 0 || !ai.dich) {
        // Đi nhặt đồ có ích gần nhất, không thì đi dạo trong bo
        const doTot = this.doCanNhat(l);
        if (doTot) ai.dich = { x: doTot.x, y: doTot.y };
        else {
          const a = this.rnd() * Math.PI * 2, r = this.rnd() * Math.min(bo.r, 2500 * HE);
          ai.dich = { x: bo.x + Math.cos(a) * r * 0.7, y: bo.y + Math.sin(a) * r * 0.7 };
        }
        ai.dichT = 3 + this.rnd() * 3;
      }
      if (ai.dich) {
        // Đích ở xa mà gần đó có xe trống thì ra lấy xe đi
        const xe = this.xeChoBot(l);
        if (xe && hyp(xe.x - l.x, xe.y - l.y) < XE_LEN) {
          this.lenXe(l, xe);
          ai.xe = { lai: null, doT: 0, huc: BOT_XE_HUC, t: 0, ket: 0, xuong: false };
          return;
        }
        const toi = xe ?? ai.dich;
        const dx = toi.x - l.x, dy = toi.y - l.y, d = hyp(dx, dy);
        if (d > 50) { vx = dx / d; vy = dy / d; l.huong = Math.atan2(dy, dx); }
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
    // Hết đạn thì nạp; yên tĩnh mà băng đạn vơi nửa thì cũng nạp
    const sc = this.sungCam(l);
    if (sc && (sc.dan <= 0 || (!muc && l.biBanT > 2 && sc.dan < SUNG[sc.loai].bang * 0.5))) this.batDauNap(l);
  }
  /** Tầm xa nhất trong các súng đang mang */
  private tamXaNhat(l: Linh): number {
    let t = 0;
    for (const q of l.sung) if (q) t = Math.max(t, SUNG[q.loai].tam);
    return t;
  }
  /** Bot đổi súng cho hợp khoảng cách d tới địch (súng săn sát người, bắn tỉa ở xa), súng đang cầm hết đạn thì rút khẩu kia; d < 0 = không có địch: rút khẩu gần hết đạn ra nạp */
  private chonSung(l: Linh, d: number): void {
    const a = l.sung[l.cam], b = l.sung[1 - l.cam], ai = l.ai!;
    if (!a || !b || ai.doiT > 0) return;
    const voi = (q: SungCam) => q.dan < SUNG[q.loai].bang * 0.5;
    let doi: boolean;
    if (d < 0) doi = l.nap <= 0 && l.biBanT > 2 && voi(b) && !voi(a);
    else {
      const diem = (q: SungCam) => {
        const g = SUNG[q.loai];
        if (d > g.tam * 0.95) return 0;
        const trung = Math.min(1, (ST_BK * 1.4) / Math.max(1, d * g.lech));
        const hop = q.loai === 'san' && d < 280 ? 1.8 : q.loai === 'tia' ? (d > 900 ? 1.8 : 0.6) : 1;
        return ((g.sat * g.chum) / g.hoi) * trung * hop * (q.dan > 0 ? 1 : 0.1);
      };
      doi = diem(b) > diem(a) * 1.25;
    }
    if (!doi) return;
    l.cam = 1 - l.cam;
    l.nap = 0;
    ai.doiT = 1.2;
  }
  /** Xe trống mà bot nên lấy để đi tới ai.dich (null = đi bộ) */
  private xeChoBot(l: Linh): XeSt | null {
    const ai = l.ai!;
    if (l.p >= 0 || ai.xeNghi > 0 || l.hp < 80 || l.dungYte > 0 || !this.sungCam(l) || hyp(ai.dich!.x - l.x, ai.dich!.y - l.y) < BOT_XE_DICH) return null;
    let dangLai = 0;
    for (const o of this.linh) if (o.ai?.xe) dangLai++;
    if (dangLai >= BOT_XE_TOI_DA) return null;
    let tot: XeSt | null = null, dMin = BOT_XE_GAN;
    for (const x of this.xe) {
      const d = hyp(x.x - l.x, x.y - l.y);
      if (d >= dMin || x.nguoi.length || x.hp < XE_HP * 0.4 || this.ngoaiBo(x.x, x.y)) continue;
      if (this.linh.some((o) => o.p >= 0 && !o.xe && (o.trang === 'dat' || o.trang === 'guc') && hyp(o.x - x.x, o.y - x.y) < BOT_XE_NHUONG)) continue;
      dMin = d;
      tot = x;
    }
    return tot;
  }
  /** Bot lái xe: tới ai.dich, tự lách vật cản; gặp địch đi bộ thì húc một phát rồi xuống bắn; tới nơi / kẹt / xe sắp nổ thì xuống */
  private laiXeBot(l: Linh, lx: NonNullable<AiSt['xe']>, dt: number, muc: Linh | undefined): void {
    const x = l.xe!, ai = l.ai!, bo = this.bo;
    l.huong = x.huong;
    l.di = false;
    lx.t += dt;
    lx.doT -= dt;
    lx.ket = x.v < 110 ? lx.ket + dt : 0;
    // Bo dời thì đổi đích vào vòng kế
    if (!ai.dich || hyp(ai.dich.x - bo.x1, ai.dich.y - bo.y1) > bo.r1 * 0.9) {
      const a = this.rnd() * Math.PI * 2, q = this.rnd() * bo.r1 * 0.5;
      ai.dich = { x: bo.x1 + Math.cos(a) * q, y: bo.y1 + Math.sin(a) * q };
    }
    const dMuc = muc ? hyp(muc.x - x.x, muc.y - x.y) : Infinity;
    const huc = !!muc && !muc.xe && lx.huc > 0 && dMuc < 1000;
    if (huc) lx.huc -= dt;
    if ((!huc && dMuc < 800) || (!huc && hyp(ai.dich.x - x.x, ai.dich.y - x.y) < 320) || x.hp < XE_HP * 0.3 || lx.ket > 1.5 || lx.t > 20) lx.xuong = true;
    if (lx.xuong) {
      lx.lai = null;
      if (x.v < 320) { this.xuongXe(l); ai.xeNghi = BOT_XE_NGHI; ai.dichT = 0; }
      return;
    }
    if (lx.doT > 0) return;
    lx.doT = 0.12;
    const toi = huc ? muc! : ai.dich;
    const g0 = Math.atan2(toi.y - x.y, toi.x - x.x);
    const xa = Math.min(huc ? dMuc : 460, 460);
    // Dò hướng thông thoáng gần hướng đích nhất (hai tia ở hai hông xe), ưu tiên phía đang quay đầu
    const phia = gocLech(x.huong, g0) >= 0 ? 1 : -1;
    let g = g0;
    for (const lech of [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.5, -1.5, 2.1, -2.1]) {
      const a = g0 + lech * phia, cx = Math.cos(a), cy = Math.sin(a), nx = -cy * XE_BK, ny = cx * XE_BK;
      if (!trenDaoSt(x.x + cx * xa, x.y + cy * xa, 150)) continue;
      if (!thayNhau(x.x + nx, x.y + ny, x.x + nx + cx * xa, x.y + ny + cy * xa) || !thayNhau(x.x - nx, x.y - ny, x.x - nx + cx * xa, x.y - ny + cy * xa)) continue;
      g = a;
      break;
    }
    lx.lai = { x: Math.cos(g), y: Math.sin(g) };
  }
  /** Món đồ gần nhất có ích cho bot (trong 2200, trong bo) */
  private doCanNhat(l: Linh): DoSt | null {
    let tot: DoSt | null = null;
    let dMin = 2200;
    const hiem = Math.max(-1, ...l.sung.map((s) => (s ? SUNG[s.loai].hiem : -1)));
    const coTrong = l.sung.some((s) => !s);
    for (const d of this.do) {
      const ich = d.loai === 'sung' ? coTrong || SUNG[d.sung!].hiem > hiem : d.loai === 'yte' ? l.yte < 3 : l[d.loai] < 2;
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
      for (const l of ng) if (l.trang === 'guc') this.chet(l, l.gucBoi, l.gucBo);
      this.hangDoi = this.conSong + 1;
      this.ketQua = 'thua';
      return;
    }
    const botSong = this.linh.some((l) => l.p < 0 && l.trang !== 'chet');
    if (!botSong) {
      this.ketQua = 'thang';
      this.hangDoi = 1;
      this.nguoiThang = (ngSong.length ? ngSong : ng.filter((l) => l.trang !== 'chet')).reduce((a, b) => (b.ha > a.ha ? b : a)).p;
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

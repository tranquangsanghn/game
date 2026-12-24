// Map đua ngựa Mông Cổ: 6 ngựa chạy từ sa mạc Gobi (nam) lên hồ băng Khövsgöl và lễ hội Naadam (bắc), 6 luồng song song như đường chạy điền kinh.
// Chỉ có logic (không vẽ): Game tạo DuaNgua khi cả đội đã nhập vào tượng ngựa ở Mông Cổ, mỗi khung gọi capNhat(dt, nhap),
// bộ vẽ ve-dua-ngua.ts đọc dữ liệu ra vẽ. Toạ độ đường đua: s = quãng đã chạy dọc đường (0 = vạch xuất phát, DUONG_DAI = đích),
// u = vị trí ngang tính theo luồng (0..5, số thực khi đang đổi luồng). Xem mục "Nguyên tắc đua ngựa" trong CLAUDE.md.

/** Số luồng */
export const SO_LUONG = 6;
/** Bề rộng một luồng (đơn vị đường đua) */
export const LW = 180;
/** Tốc độ tối đa của ngựa chỉ số Tốc độ 3 (đơn vị / giây) */
export const V_CHUAN = 950;
/** Ngựa chạy nhanh gấp chừng này lần chạy bộ (mọi con ngựa, mọi người) */
export const NGUA_GAP = 3;
/** Chiều dài đường đua: ngựa tốc độ 3 phi tối đa suốt trận mất 180 giây (chạy bộ cả đường: 540 giây) */
export const DUONG_DAI = V_CHUAN * 180;
/** Nửa thân ngựa dọc theo đường đua (va chạm) */
export const R_NGUA = 45;
/** Đếm ngược trước khi chạy (giây) */
export const DEM_NGUOC = 3;
/** Rơi xuống vực: thời gian chờ hồi sinh (giây). Mất ngựa thì không chờ: chạy bộ luôn */
export const HOI_SINH = 5;
/** Người chơi còn được đổi ngựa / hồi sinh chừng này lần; mất lần kế tiếp thì bị loại */
export const LUOT = 7;
/** Tim tối đa (chỉ ngựa máy có tim) */
export const TIM_MAX = 3;
/** Ngựa máy chạy đều 86–94% tốc độ tối đa */
const AI_TOC = 0.86;
const AI_TOC_LECH = 0.08;
/** Tốc độ khi thả cần (phần của tốc độ tối đa) */
const TOC_THA = 0.3;
/** Tốc độ chậm nhất khi đẩy ngược */
const TOC_MIN = 0.15;
/** Cưỡi ngựa trên mức này mà đâm vật chắn luồng thì mất ngựa ngay, dưới thì mất 1 tim và khựng */
export const TOC_CHET = 0.5;
/** Cỏ Thần: vượt tốc độ tối đa thêm 30% trong 10 giây */
const CO_THAN_T = 10;
const CO_THAN_HE = 1.3;
const KHIEN_T = 8;
/** Mỗi XU_MOI đồng vàng cộng 1% tốc độ tối đa, tối đa XU_TRAN lần */
export const XU_MOI = 10;
const XU_TRAN = 10;
/** Hạ quái chạy ngược: thưởng đồng vàng, giảm hồi chiêu */
const THUONG_XU = 5;
const THUONG_HOI = 3;
/** Chạy bộ: thời gian bay người của cú nhảy (X), hồi nhảy, tầm và hồi cú đấm cướp ngựa (Y), số luồng đổi mỗi giây */
export const NHAY_T = 0.75;
const NHAY_HOI = 1.05;
const DAM_TAM = 190;
const DAM_HOI = 0.8;
const BO_DOI_LUONG = 10;
/** Ngã: nằm đất NGA_T giây, bất tử MIEN_T giây kể từ lúc ngã */
const NGA_T = 0.9;
const MIEN_T = 2.4;
/** Mỗi chặng chừng này trạm ngựa: chạy bộ tới trạm là có ngựa mới; cũng là điểm hồi sinh khi rơi vực */
const TRAM_MOI_CHANG = 4;
/** Đường tắt qua khe núi (chỉ chạy bộ mới vào): dài thật TAT_DAI (đơn vị, chạy ~3,2s), cửa vào rộng TAT_CUA dọc mép đường,
 *  bỏ qua khoảng TAT_BO đơn vị đường đua (ngựa phi ~9s); trong khe có hố ở TAT_HO, trượt chân mất TAT_NGA giây */
export const TAT_DAI = 1000;
export const TAT_CUA = 1100;
const TAT_BO = 8550;
export const TAT_HO = [280, 540, 800];
export const TAT_HO_RONG = 90;
const TAT_NGA = 1.8;

/** 10 chặng từ nam lên bắc Mông Cổ (mỗi chặng 18 giây phi tối đa tốc độ chuẩn), kinh / vĩ độ thật để chấm trên bản đồ nhỏ */
export const CHANG: { ten: string; lon: number; lat: number; s0: number; s1: number }[] = ([
  ['Cồn cát Khongor', 102.3, 43.8], ['Hẻm băng Yol', 104, 43.5], ['Vách đá lửa Bayanzag', 103.7, 44.1], ['Thảo nguyên ngựa hoang', 103.5, 45.5], ['Thác Orkhon', 101.96, 46.8],
  ['Cố đô Karakorum', 102.8, 47.2], ['Núi lửa Khorgo', 99.85, 48.2], ['Rừng thông', 100.2, 49.6], ['Hồ băng Khövsgöl', 100.5, 50.6], ['Lễ hội Naadam', 100.8, 51.4],
] as [string, number, number][]).map(([ten, lon, lat], i) => ({ ten, lon, lat, s0: (i / 10) * DUONG_DAI, s1: ((i + 1) / 10) * DUONG_DAI }));

export const changCua = (s: number): number => Math.max(0, Math.min(CHANG.length - 1, Math.floor((s / DUONG_DAI) * CHANG.length)));

/** Đường tâm lớn (cũng là hình đường chạy trên bản đồ nhỏ) và đường tâm thật = đường lớn + gợn nhỏ */
export const tamLon = (s: number): number => 400 * Math.sin(s / 10500 + 0.4) + 230 * Math.sin(s / 4300 + 1.1);
export const tamDuong = (s: number): number => tamLon(s) + 90 * Math.sin(s / 1270 + 1.3);
/** Toạ độ ngang của vị trí u (luồng) tại s */
export const xLuong = (s: number, u: number): number => tamDuong(s) + (u - (SO_LUONG - 1) / 2) * LW;

// ─── Dữ liệu 6 con ngựa ───

/** mo = mô tả ngắn hiện ở màn hướng dẫn trước khi đua */
export interface SkillDl { ten: string; icon: string; hoi: number; mo: string }
export interface NguaDl {
  ten: string; loai: string; mau: string; mau2: string;
  /** Chỉ số 1–5: tốc độ tối đa · tăng tốc · phanh · điều khiển (đổi luồng) */
  toc: number; tang: number; phanh: number; dk: number;
  tim: number;
  skill: [SkillDl, SkillDl];
}

export const NGUA: NguaDl[] = [
  { ten: 'Hỏa Vân', loai: 'Ngựa Lửa', mau: '#e8412c', mau2: '#ffb347', toc: 3, tang: 3, phanh: 3, dk: 3, tim: 2,
    skill: [{ ten: 'Phun Lửa', icon: '🔥', hoi: 3, mo: 'Phun lửa phía trước: ngựa ở gần dính đòn, đốt cả quái' }, { ten: 'Hỏa Thân', icon: '☄️', hoi: 10, mo: 'Hoá cầu lửa 3s: húc ngựa khác, chạy xuyên hố và đá lăn' }] },
  { ten: 'Thanh Phong', loai: 'Ngựa Gió', mau: '#22c3a0', mau2: '#c8fff0', toc: 5, tang: 4, phanh: 1, dk: 2, tim: 2,
    skill: [{ ten: 'Lướt Gió', icon: '💨', hoi: 2.5, mo: 'Lướt ngang ngay 2 luồng theo hướng đang gạt' }, { ten: 'Cưỡi Gió', icon: '🍃', hoi: 9, mo: 'Cưỡi gió 4s: phi nhanh hơn 20%' }] },
  { ten: 'Bạch Tuyết', loai: 'Ngựa Tuyết', mau: '#a8e4ff', mau2: '#ffffff', toc: 3, tang: 2, phanh: 4, dk: 4, tim: 2,
    skill: [{ ten: 'Băng Tiễn', icon: '❄️', hoi: 3.5, mo: 'Bắn mũi tên băng: trúng thì chậm 40% trong 5s' }, { ten: 'Tường Băng', icon: '🧊', hoi: 10, mo: 'Dựng tường băng 2 luồng phía sau' }] },
  { ten: 'Tử Lôi', loai: 'Ngựa Sét', mau: '#9b5cff', mau2: '#fff27a', toc: 4, tang: 5, phanh: 3, dk: 3, tim: 2,
    skill: [{ ten: 'Chớp Giật', icon: '⚡', hoi: 4, mo: 'Dịch chuyển tới trước 500 (phía trước có vật chắn thì không được)' }, { ten: 'Lôi Cầu', icon: '🔮', hoi: 7.5, mo: 'Bắn cầu sét: trúng là dính đòn' }] },
  { ten: 'Thạch Mã', loai: 'Ngựa Đá', mau: '#a0703f', mau2: '#e0c090', toc: 2, tang: 2, phanh: 4, dk: 2, tim: 3,
    skill: [{ ten: 'Húc Đá', icon: '🐏', hoi: 3, mo: 'Lao húc thật nhanh: ngựa phía trước dính đòn' }, { ten: 'Giáp Đá', icon: '🛡️', hoi: 7.5, mo: 'Giáp đá 3s: đỡ mọi đòn và va chạm' }] },
  { ten: 'Lam Giang', loai: 'Ngựa Nước', mau: '#2b7bff', mau2: '#9fe8ff', toc: 3, tang: 3, phanh: 4, dk: 5, tim: 2,
    skill: [{ ten: 'Bọt Nước', icon: '🫧', hoi: 4, mo: 'Bắn bọt nước: trúng thì bị nhốt, chậm 80% trong 5s' }, { ten: 'Hồi Thủy', icon: '💧', hoi: 12.5, mo: '+1 lượt đổi ngựa' }] },
];

/** Tốc độ phi tối đa (đơn vị / giây) theo chỉ số */
export const vMax = (d: NguaDl): number => 800 + 50 * d.toc;
/** Tăng tốc / phanh: phần tốc độ tối đa mỗi giây */
const tangToc = (d: NguaDl): number => 0.18 + 0.1 * d.tang;
const phanhToc = (d: NguaDl): number => 0.15 + 0.2 * d.phanh;
/** Đổi luồng: số luồng mỗi giây */
const doiLuongToc = (d: NguaDl): number => 2.5 + d.dk;

// ─── Vật phẩm ───

export type LoaiVp = 'khien' | 'coThan' | 'tenLua' | 'tim' | 'thienLoi';
export const VP_TEN: Record<LoaiVp, string> = { khien: 'Khiên Gỗ', coThan: 'Cỏ Thần', tenLua: 'Tên Lửa', tim: 'Tim Ngựa', thienLoi: 'Thiên Lôi' };
/** Mô tả vật phẩm (màn hướng dẫn trước khi đua) */
export const VP_MO: Record<LoaiVp, string> = {
  khien: 'đỡ 1 đòn / 1 va chạm trong 8s', coThan: 'nhanh hơn 30% trong 10s', tenLua: 'bắn đuổi người phía trước: dính đòn',
  tim: '+1 lượt đổi ngựa', thienLoi: 'sét đánh mọi đối thủ',
};
export const VP_ICON: Record<LoaiVp, string> = { khien: '🛡️', coThan: '🌿', tenLua: '🏹', tim: '❤️', thienLoi: '⚡' };
/** Hàng 6 ô vật phẩm ngang đường, mỗi luồng một ô; null = ô đã bị lấy (vỡ) */
export interface HangVp { s: number; o: (LoaiVp | null)[] }

// ─── Chướng ngại vật ───

export type LoaiCn =
  | 'chan' // vật chắn luồng (hàng rào / tảng băng / tường gạch / thân cây tuỳ chặng): cưỡi nhanh mà đâm thì mất ngựa, chậm thì khựng; chạy bộ chỉ khựng, nhảy qua được
  | 'vach' // vách đá dài chắn luồng mép (Khorgo, Rừng thông)
  | 'hoSau' // hố cát / băng nứt / khe đá: mất 1 tim
  | 'bun' // cát lún / bùn: sa lầy 2 giây, gạt qua lại để thoát
  | 'da' // đá lăn ngược về phía người chạy (2 luồng): mất 1 tim
  | 'cuu' // đàn cừu băng ngang đường: chậm lại
  | 'lua' // cột lửa phun theo nhịp
  | 'soi' // sói nấp hai bên, lao ra 2 luồng mép theo nhịp
  | 'hoang' | 'ung' | 'linh' // chạy ngược: ngựa hoang / đại bàng / lính cung bắn tên
  | 'tuongBang'; // do Tường Băng tạo ra

export interface ChuongNgai {
  id: number; loai: LoaiCn;
  /** Mép sau (phía xuất phát) theo s, chiều dài dọc đường */
  s: number; dai: number;
  /** Luồng đầu (số thực với đàn cừu) và số luồng chiếm */
  l: number; w: number;
  /** Lệch pha nhịp (cột lửa, sói, cừu), giây */
  pha: number;
  /** Sói: -1 trái, 1 phải */
  ben: number;
  song: boolean;
  /** Vật chạy ngược: đã thức dậy, tốc độ dọc s (âm = về phía xuất phát), đếm giờ báo hiệu / bắn */
  kich: boolean; vs: number; tg: number;
  /** Người tạo ra (skill) và giờ hết hạn (theo đồng hồ trận), -1 = không */
  chu: number; het: number;
}

export type LoaiDan = 'tenLua' | 'bangTien' | 'loiCau' | 'botNuoc' | 'tenTo';
export interface Dan { id: number; loai: LoaiDan; s: number; u: number; v: number; chu: number; muc: number; con: number }

export type LoaiHieu = 'no' | 'set' | 'phun' | 'luot' | 'chop' | 'khien' | 'hoiSinh' | 'tim' | 'xu' | 'dam';
export interface HieuUng { loai: LoaiHieu; s: number; u: number; t: number; dai: number; mau?: string; u2?: number; s2?: number }
export interface ChuBay { s: number; u: number; text: string; mau: string; t: number; p: number }

/** Một tay đua */
export interface TayDua {
  id: number;
  /** Con ngựa đã chọn lúc đầu (chỉ số NGUA, cũng là tượng đã nhập); con đang có (cướp được thì khác) và dữ liệu của nó */
  ki: number; kn: number; dl: NguaDl;
  /** Người điều khiển: 0 / 1 = người chơi (tay cầm), -1 = máy */
  nguoi: number;
  ten: string;
  /** Đang cưỡi ngựa (không thì chạy bộ); có ngựa chạy theo sau (xuống ngựa bằng nút B, lên lại lúc nào cũng được) */
  cuoi: boolean; coNgua: boolean;
  /** Chạy bộ: còn đang bay người (nhảy), hồi nhảy, hồi đấm, đang vung tay đấm */
  nhay: number; nhayHoi: number; damHoi: number; dam: number;
  /** Đang nằm ngã, đang bất tử sau khi ngã */
  nga: number; mien: number;
  /** Đang trong đường tắt i: q = quãng đã chạy trong khe */
  tat: { i: number; q: number } | null;
  s: number; u: number; luong: number;
  /** Tốc độ hiện tại (phần của tốc độ tối đa, Cỏ Thần vượt 1) */
  toc: number;
  tim: number; vp: LoaiVp | null; xu: number;
  hoi: [number, number];
  /** Đếm ngược hồi sinh khi rơi vực (> 0), đang rơi (giây đã rơi, -1 = không) */
  chet: number; roi: number; roiHuong: number;
  /** Vì sao mất ngựa / rơi lần gần nhất */
  chetVi: string;
  /** Người chơi hết lượt đổi ngựa: bị loại hẳn */
  loai: boolean;
  /** Số lượt đã mất (người chơi) */
  lanChet: number;
  /** Giờ về đích (giây của trận), -1 = chưa */
  xong: number;
  /** Chậm: còn bao lâu, trần tốc độ */
  cham: number; chamHe: number;
  bong: number; quan: number;
  khien: number; giap: number; coThan: number; cuoiGio: number; hoaThan: number; huc: number;
  /** Khoá va chạm lặp, id → giờ hết khoá */
  va: Map<number, number>;
  /** Hàng vật phẩm đã đi qua (chỉ số hàng) */
  daQua: number;
  /** Đổi luồng bằng tay cầm: hướng đang giữ và giờ được lặp lại */
  ctlCu: number; ctlLap: number; huongCuoi: number;
  /** Vừa trúng đòn (nháy đỏ) */
  trung: number;
  /** Máy: tốc độ ưa thích, giờ quyết định kế tiếp, giờ dùng vật phẩm / skill */
  aiToc: number; aiNghi: number; aiVp: number; aiSkill: number;
  hang: number;
}

/** Điều khiển của một người chơi trong khung này (Game đọc tay cầm rồi đưa vào) */
export interface NhapDua {
  /** Cần trái (đã trừ vùng chết) */
  x: number; y: number;
  /** Chữ thập: -1 / 0 / 1 */
  dx: number; dy: number;
  /** Nút vừa bấm ở khung này: A vật phẩm · X / Y chiêu của ngựa (chạy bộ: nhảy / đấm cướp ngựa) · B lên / xuống ngựa */
  a: boolean; xBam: boolean; yBam: boolean; b: boolean;
}

/** Mép hai bên đường: 'vach' = có vách (gạt ra ngoài thì sượt, chậm) · 'ho' = hở (gạt ra ngoài là rơi xuống vực) */
export interface DoanBien { s0: number; s1: number; trai: 'vach' | 'ho'; phai: 'vach' | 'ho' }
/** Đoạn tách nhánh: luồng 0–2 (an toàn) và 3–5 (nhanh hơn nhưng nhiều chướng ngại) bị ngăn bởi vách giữa */
export interface DoanNhanh { s0: number; s1: number }
/** Đường tắt: cửa vào ở mép `ben` từ s0 tới s0 + TAT_CUA, ra ở s1 (đúng trạm ngựa) */
export interface DuongTat { s0: number; s1: number; ben: -1 | 1 }

// Số ngẫu nhiên có hạt giống (mỗi trận một đường đua)
const taoNgauNhien = (hat: number) => () => {
  hat |= 0; hat = (hat + 0x6d2b79f5) | 0;
  let t = Math.imul(hat ^ (hat >>> 15), 1 | hat);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Chướng ngại cứng (đâm vào là khựng / mất ngựa) */
const cung = (c: ChuongNgai) => c.loai === 'chan' || c.loai === 'vach' || c.loai === 'tuongBang';
/** Quái chạy ngược (hạ được bằng chiêu / tên) */
export const quaiNguoc = (c: ChuongNgai) => c.loai === 'hoang' || c.loai === 'ung' || c.loai === 'linh';

/** Nhịp sói hai bên (giây): nghỉ · báo hiệu · lao ra */
export const SOI_CHU_KY = 2.6;
export const SOI_BAO = 0.9;
export const SOI_LAO = 1.6;
/** Nhịp cột lửa: báo hiệu · phun */
export const LUA_CHU_KY = 3.2;
export const LUA_BAO = 1.4;
export const LUA_PHUN = 2.3;
/** Đại bàng báo hiệu trước khi lao (giây) */
export const UNG_BAO = 1;

export const nhipSoi = (c: ChuongNgai, t: number): number => (((t + c.pha) % SOI_CHU_KY) + SOI_CHU_KY) % SOI_CHU_KY;
export const nhipLua = (c: ChuongNgai, t: number): number => (((t + c.pha) % LUA_CHU_KY) + LUA_CHU_KY) % LUA_CHU_KY;

/** Bão cát đuổi theo sau ở 2 chặng BAO_CHANG: cuốn ai chậm (dính đòn, mỗi người một lần) */
const BAO_CHANG = [2, 3];
export interface BaoCat { s: number; chay: boolean; xong: boolean; daCuon: Set<number> }

export class DuaNgua {
  /** Đồng hồ trận (giây, tính cả đếm ngược) */
  t = 0;
  /** Giây đếm ngược còn lại trước khi chạy */
  dem = DEM_NGUOC;
  dua: TayDua[] = [];
  cn: ChuongNgai[] = [];
  dan: Dan[] = [];
  hang: HangVp[] = [];
  xu: { s: number; l: number; an: boolean }[] = [];
  /** Trạm ngựa (s tăng dần, đầu tiên là vạch xuất phát) */
  tram: number[] = [];
  bien: DoanBien[] = [];
  nhanh: DoanNhanh[] = [];
  tat: DuongTat[] = [];
  hieu: HieuUng[] = [];
  chu: ChuBay[] = [];
  bao: BaoCat = { s: CHANG[BAO_CHANG[0]!]!.s0 - 1500, chay: false, xong: false, daCuon: new Set() };
  /** Gió thảo nguyên: hệ số tốc độ hiện tại (1 = lặng) */
  gio = 1;
  /** Người chơi về đích đầu tiên (0 / 1), -1 = chưa ai / máy về trước */
  nguoiVe = -1;
  /** Kết quả cuộc đua: 'chua' = đang đua · 'thang' = người chơi về đích đầu tiên · 'thua' = máy về đích đầu tiên
   *  (không có ngọc, được đua lại) · 'chet' = mọi người chơi đều hết lượt đổi ngựa (thua cả ván) */
  ketQua: 'chua' | 'thang' | 'thua' | 'chet' = 'chua';
  /** Rung tay cầm cần phát (Game lấy ra rồi xoá): người chơi, thời gian ms, độ mạnh */
  rung: { p: number; ms: number; manh: number }[] = [];
  private id = 1;
  private rnd: () => number;

  /** chon[p] = ngựa người chơi p chọn (chỉ số NGUA), -1 = không chơi; ten[p] = tên nhân vật */
  constructor(chon: number[], ten: string[], hat = Date.now()) {
    this.rnd = taoNgauNhien(hat);
    this.taoDuong();
    const nguoi = chon.map((ki, p) => ({ ki, p })).filter((x) => x.ki >= 0);
    const may = NGUA.map((_, ki) => ki).filter((ki) => !nguoi.some((x) => x.ki === ki));
    const ds = [...nguoi, ...may.map((ki) => ({ ki, p: -1 }))];
    // Xếp luồng xuất phát ngẫu nhiên
    const luong = [0, 1, 2, 3, 4, 5];
    for (let i = luong.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [luong[i], luong[j]] = [luong[j]!, luong[i]!]; }
    ds.forEach((x, i) => {
      const dl = NGUA[x.ki]!;
      const l = luong[i]!;
      this.dua.push({
        id: this.id++, dl, ki: x.ki, kn: x.ki, nguoi: x.p, ten: x.p >= 0 ? ten[x.p] ?? dl.ten : dl.ten,
        cuoi: true, coNgua: true, nhay: 0, nhayHoi: 0, damHoi: 0, dam: 0, nga: 0, mien: 0, tat: null,
        s: 0, u: l, luong: l, toc: 0, tim: x.p >= 0 ? 1 : dl.tim, vp: null, xu: 0, hoi: [DEM_NGUOC, DEM_NGUOC],
        chet: 0, chetVi: '', loai: false, lanChet: 0, roi: -1, roiHuong: 0, xong: -1, cham: 0, chamHe: 1,
        bong: 0, quan: 0, khien: 0, giap: 0, coThan: 0, cuoiGio: 0, hoaThan: 0, huc: 0,
        va: new Map(), daQua: 0, ctlCu: 0, ctlLap: 0, huongCuoi: l < 3 ? 1 : -1, trung: 0,
        aiToc: AI_TOC + this.rnd() * AI_TOC_LECH, aiNghi: 0, aiVp: 0, aiSkill: this.rnd(), hang: i + 1,
      });
    });
  }

  // ─── Dựng đường đua ───

  private taoDuong(): void {
    const L = DUONG_DAI, r = this.rnd;
    // Hàng vật phẩm: 1 hàng mỗi chặng
    for (const [i, c] of CHANG.entries()) this.hang.push({ s: Math.round(c.s0 + (c.s1 - c.s0) * (i % 2 ? 0.5 : 0.6)), o: this.taoHang() });
    const cachTram = L / (CHANG.length * TRAM_MOI_CHANG);
    for (let i = 0; i < CHANG.length * TRAM_MOI_CHANG; i++) this.tram.push(i * cachTram);
    // Đường tắt: cửa vào ngay sau một trạm, ra đúng trạm thứ hai kế đó
    for (const [c, ben] of [[1, 1], [3, -1], [5, 1], [7, -1]] as const) {
      const s = CHANG[c]!.s0 + cachTram;
      this.tat.push({ s0: s + 600, s1: s + TAT_BO, ben });
    }
    // Mép hai bên: đoạn dài 2500–5000, có vách hoặc hở; chỗ cửa đường tắt luôn có vách
    const tiLeHo = [0.1, 0.5, 0.5, 0.3, 0.5, 0.3, 0.6, 0.4, 0.5, 0.2];
    for (let s = 0; s < L + 3000;) {
      const dai = 2500 + r() * 2500, h = tiLeHo[changCua(s)]!;
      const kin = (ben: number) => s < 2500 || this.tat.some((t) => t.ben === ben && ((s < t.s0 + TAT_CUA + 200 && s + dai > t.s0 - 200) || (s < t.s1 + 400 && s + dai > t.s1 - 200)));
      this.bien.push({ s0: s, s1: s + dai, trai: kin(-1) || r() > h ? 'vach' : 'ho', phai: kin(1) || r() > h ? 'vach' : 'ho' });
      s += dai;
    }
    // Tách nhánh ở Thác Orkhon và Hồ băng Khövsgöl
    this.nhanh.push({ s0: CHANG[4]!.s0 + 6000, s1: CHANG[4]!.s0 + 11000 }, { s0: CHANG[8]!.s0 + 6500, s1: CHANG[8]!.s0 + 11000 });
    // Núi lửa Khorgo và Rừng thông: vách đá dài chắn luồng mép
    for (const s0 of [CHANG[6]!.s0 + 5000, CHANG[7]!.s0 + 700]) {
      this.themCn('vach', s0, 3200, 0, 1);
      this.themCn('vach', s0 + 400, 2800, 5, 1);
    }
    const tranh = (s: number): boolean =>
      this.hang.some((h) => Math.abs(h.s - s) < 550) ||
      this.tram.some((m) => s > m - 250 && s < m + 650) ||
      this.nhanh.some((n) => Math.abs(n.s0 - s) < 450) || s > L - 1800;
    const khoangCach = [[1300, 1900], [900, 1400], [800, 1200], [850, 1300], [800, 1150]];
    const loaiChang: [LoaiCn, number][][] = [
      [['bun', 35], ['hoSau', 20], ['hoang', 15], ['cuu', 10], ['da', 10], ['soi', 10]],
      [['chan', 35], ['hoSau', 30], ['da', 20], ['ung', 15]],
      [['chan', 30], ['da', 25], ['lua', 20], ['ung', 15], ['hoSau', 10]],
      [['hoang', 35], ['cuu', 25], ['soi', 20], ['chan', 20]],
      [['chan', 25], ['bun', 25], ['hoSau', 20], ['da', 15], ['cuu', 15]],
      [['chan', 40], ['linh', 30], ['ung', 20], ['lua', 10]],
      [['lua', 40], ['da', 25], ['hoSau', 20], ['chan', 15]],
      [['chan', 40], ['soi', 30], ['ung', 15], ['bun', 15]],
      [['hoSau', 40], ['chan', 30], ['soi', 15], ['ung', 15]],
      [['chan', 25], ['linh', 20], ['hoang', 20], ['cuu', 15], ['ung', 10], ['da', 10]],
    ];
    const chonLoai = (ds: [LoaiCn, number][]): LoaiCn => {
      let x = r() * ds.reduce((a, b) => a + b[1], 0);
      for (const [l, w] of ds) { x -= w; if (x < 0) return l; }
      return ds[0]![0];
    };
    for (let s = 2600; s < L - 1500;) {
      const c = changCua(s);
      const [a, b] = khoangCach[c >> 1]!;
      s += a! + r() * (b! - a!);
      if (tranh(s)) continue;
      // Luồng bị vách dài chắn sẵn thì không đặt thêm ở đó
      const mo = [0, 1, 2, 3, 4, 5].filter((l) => !this.cn.some((x) => x.loai === 'vach' && x.l === l && s > x.s - 300 && s < x.s + x.dai + 300));
      const nh = this.nhanh.find((n) => s >= n.s0 - 200 && s <= n.s1);
      // Trong đoạn tách nhánh: bên trái (an toàn) chỉ đôi khi có, bên phải dày hơn
      const chonLuong = (): number => {
        let ds = mo;
        if (nh) ds = r() < 0.75 ? mo.filter((l) => l >= 3) : mo.filter((l) => l < 3);
        return ds[Math.floor(r() * ds.length)] ?? 2;
      };
      let loai = chonLoai(loaiChang[c]!);
      if (nh && loai === 'cuu') loai = 'hoSau'; // đàn cừu không băng qua vách giữa
      if (loai === 'chan') {
        // 1–2 luồng ở cùng hàng, luôn chừa ít nhất 3 luồng
        const so = r() < 0.35 ? 2 : 1, da: number[] = [];
        for (let k = 0; k < so; k++) {
          const l = chonLuong();
          if (!da.includes(l)) { da.push(l); this.themCn('chan', s + k * 40, 70, l, 1); }
        }
      } else if (loai === 'da') this.themCn('da', s, 160, Math.min(4, chonLuong()), 2);
      else if (loai === 'cuu') this.themCn('cuu', s, 170, 2, 2).pha = r() * 20;
      else if (loai === 'soi') {
        const ben = r() < 0.5 ? -1 : 1, cn = this.themCn('soi', s, 140, ben < 0 ? 0 : 4, 2);
        cn.ben = ben;
        cn.pha = r() * SOI_CHU_KY;
      } else {
        this.themCn(loai, s, loai === 'hoSau' ? 90 : loai === 'bun' ? 130 : 100, chonLuong(), 1).pha = r() * LUA_CHU_KY;
        if (loai === 'hoSau' && r() < 0.5) this.themCn('hoSau', s + 160 + r() * 200, 90, chonLuong(), 1);
      }
    }
    // Đồng vàng: hàng 6 đồng dọc một luồng, rải đều
    for (let s = 1800; s < L - 1500; s += 1600 + r() * 1400) {
      const l = Math.floor(r() * SO_LUONG);
      for (let k = 0; k < 6; k++) this.xu.push({ s: s + k * 90, l, an: false });
    }
  }

  /** Một hàng 6 ô: 1 Khiên, 1 Cỏ Thần, 2 Tên Lửa, 1 Tim Ngựa, 1 ô đặc biệt (Thiên Lôi ở ~1/3 số hàng), xáo trộn */
  private taoHang(): (LoaiVp | null)[] {
    const r = this.rnd;
    const o: LoaiVp[] = ['khien', 'coThan', 'tenLua', 'tenLua', 'tim', r() < 0.34 ? 'thienLoi' : r() < 0.5 ? 'khien' : 'tenLua'];
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j]!, o[i]!]; }
    return o;
  }

  private themCn(loai: LoaiCn, s: number, dai: number, l: number, w: number, chu = -1, song = -1): ChuongNgai {
    const c: ChuongNgai = { id: this.id++, loai, s, dai, l, w, pha: 0, ben: 0, song: true, kich: false, vs: 0, tg: 0, chu, het: song < 0 ? -1 : this.t + song };
    this.cn.push(c);
    return c;
  }

  // ─── Tra cứu ───

  bienTai(s: number): DoanBien {
    for (const b of this.bien) if (s >= b.s0 && s < b.s1) return b;
    return this.bien[this.bien.length - 1]!;
  }

  private nhanhTai(s: number): DoanNhanh | null {
    for (const n of this.nhanh) if (s >= n.s0 && s <= n.s1) return n;
    return null;
  }

  /** Chỉ số đường tắt có cửa ngay tại s ở mép ben, -1 = không */
  cuaTat(s: number, ben: number): number {
    return this.tat.findIndex((t) => t.ben === ben && s >= t.s0 && s <= t.s0 + TAT_CUA);
  }

  private trongCn(r: TayDua, c: ChuongNgai): boolean {
    for (let l = c.l; l < c.l + c.w; l++) if (Math.abs(r.u - l) < 0.62) return true;
    return false;
  }

  /** Tốc độ tối đa của r (đơn vị / giây, tính đồng vàng); chạy bộ = 1 / NGUA_GAP tốc độ phi */
  vToiDa(r: TayDua): number {
    return (vMax(r.dl) * (1 + Math.min(XU_TRAN, Math.floor(r.xu / XU_MOI)) / 100)) / (r.cuoi ? 1 : NGUA_GAP);
  }

  /** Đang ở trên đường đua (không rơi / về đích / trong đường tắt / bị loại) */
  dangChay(r: TayDua): boolean {
    return r.chet <= 0 && !r.loai && r.roi < 0 && r.xong < 0 && !r.tat;
  }

  /** Trạm ngựa kế tiếp phía trước s */
  tramToi(s: number): number {
    for (const m of this.tram) if (m > s) return m;
    return DUONG_DAI;
  }

  private hangToi(s: number): HangVp | null {
    for (const h of this.hang) if (h.s > s) return h;
    return null;
  }

  // ─── Cập nhật ───

  capNhat(dt: number, nhap: (NhapDua | null)[]): void {
    this.t += dt;
    for (const h of this.hieu) h.t += dt;
    this.hieu = this.hieu.filter((h) => h.t < h.dai);
    for (const c of this.chu) c.t += dt;
    this.chu = this.chu.filter((c) => c.t < 1.4);
    if (this.dem > 0) {
      this.dem -= dt;
      return;
    }
    // Gió thảo nguyên: lúc xuôi lúc ngược (nhịp 10 giây)
    const nhip = (this.t - DEM_NGUOC) % 10;
    this.gio = nhip < 3 ? 1.1 : nhip >= 6.5 && nhip < 9 ? 0.9 : 1;
    // Chướng ngại do skill hết hạn
    this.cn = this.cn.filter((c) => c.song && (c.het < 0 || this.t < c.het));
    for (const r of this.dua) this.capNhatTay(r, dt, r.nguoi >= 0 ? nhap[r.nguoi] ?? null : null);
    this.capNhatVatDong(dt);
    this.capNhatDan(dt);
    this.capNhatBao(dt);
    this.xepHang();
    // Thua cả ván chỉ khi mọi người chơi đều hết lượt đổi ngựa
    if (this.ketQua === 'chua') {
      const ng = this.dua.filter((r) => r.nguoi >= 0);
      if (ng.length && ng.every((r) => r.loai)) this.ketQua = 'chet';
    }
  }

  private xepHang(): void {
    const ds = [...this.dua].sort((a, b) => {
      if (a.xong >= 0 || b.xong >= 0) return (a.xong < 0 ? Infinity : a.xong) - (b.xong < 0 ? Infinity : b.xong);
      return b.s - a.s;
    });
    ds.forEach((r, i) => (r.hang = i + 1));
  }

  private capNhatTay(r: TayDua, dt: number, n: NhapDua | null): void {
    const giam = (x: number) => Math.max(0, x - dt);
    r.trung = giam(r.trung);
    if (r.loai) return;
    if (r.xong >= 0) {
      r.toc = giam(r.toc);
      return;
    }
    if (r.chet > 0) {
      r.chet -= dt;
      if (r.chet <= 0) this.hoiSinh(r);
      return;
    }
    if (r.roi >= 0) {
      r.roi += dt;
      r.u += r.roiHuong * dt * 1.2;
      if (r.roi > 0.8) this.roiVuc(r);
      return;
    }
    for (const k of [0, 1] as const) r.hoi[k] = giam(r.hoi[k]);
    r.cham = giam(r.cham); r.bong = giam(r.bong); r.quan = giam(r.quan); r.khien = giam(r.khien); r.giap = giam(r.giap);
    r.coThan = giam(r.coThan); r.cuoiGio = giam(r.cuoiGio); r.hoaThan = giam(r.hoaThan); r.huc = giam(r.huc);
    r.nhay = giam(r.nhay); r.nhayHoi = giam(r.nhayHoi); r.dam = giam(r.dam); r.damHoi = giam(r.damHoi); r.nga = giam(r.nga); r.mien = giam(r.mien);
    if (r.tat) { this.chayTat(r, dt, n); return; }
    const biGiu = r.bong > 0 || r.quan > 0 || r.nga > 0;

    // Điều khiển: người chơi theo tay cầm, máy tự lái
    let muon = TOC_THA;
    if (n) {
      const len = Math.max(n.dy < 0 ? 1 : 0, n.y < -0.15 ? Math.min(1, (-n.y - 0.15) / 0.75) : 0);
      const lui = Math.max(n.dy > 0 ? 1 : 0, n.y > 0.15 ? Math.min(1, (n.y - 0.15) / 0.75) : 0);
      muon = len > 0 ? TOC_THA + (1 - TOC_THA) * len : lui > 0 ? TOC_THA - (TOC_THA - TOC_MIN) * lui : TOC_THA;
      const gx = n.dx || (Math.abs(n.x) > 0.5 ? Math.sign(n.x) : 0);
      if (gx && (gx !== r.ctlCu || this.t >= r.ctlLap)) {
        this.doiLuong(r, gx);
        r.ctlLap = this.t + (gx !== r.ctlCu ? 0.34 : 0.2);
      }
      r.ctlCu = gx;
      if (gx) r.huongCuoi = gx;
      if (r.tat || r.roi >= 0) return;
      if (n.b) this.lenXuong(r);
      if (n.xBam) { if (r.cuoi) this.dungSkill(r, 0, n); else this.nhay(r); }
      if (n.yBam) { if (r.cuoi) this.dungSkill(r, 1, n); else this.damNguoi(r); }
      if (n.a) this.dungVp(r);
    } else muon = this.aiLai(r);

    // Tốc độ: tiến tới tốc độ muốn với tốc tăng / phanh của ngựa (chạy bộ thì đổi tốc gần như ngay); bị chậm thì cắt xuống trần
    let tran = r.coThan > 0 ? CO_THAN_HE : 1;
    if (r.coThan > 0) muon = CO_THAN_HE;
    if (r.cham > 0) tran = Math.min(tran, r.chamHe);
    if (r.quan > 0) tran = Math.min(tran, 0.3);
    if (r.bong > 0) tran = Math.min(tran, 0.2);
    if (r.nga > 0) tran = 0;
    muon = Math.min(Math.max(muon, biGiu ? 0 : TOC_MIN), tran);
    if (r.toc > tran) r.toc = tran;
    if (r.toc < muon) r.toc = Math.min(muon, r.toc + (r.cuoi ? tangToc(r.dl) * (r.coThan > 0 ? 2 : 1) : 4) * dt);
    else r.toc = Math.max(muon, r.toc - (biGiu ? 1.5 : r.cuoi ? phanhToc(r.dl) : 4) * dt);

    // Đổi luồng: trượt ngang tới luồng muốn (chạy bộ lách rất nhanh)
    const dl = r.luong - r.u;
    const buoc = (r.cuoi ? doiLuongToc(r.dl) : BO_DOI_LUONG) * dt;
    r.u = Math.abs(dl) <= buoc ? r.luong : r.u + Math.sign(dl) * buoc;

    // Quãng chạy khung này
    let he = this.gio;
    if (r.cuoiGio > 0) he = Math.max(1, he) * 1.2;
    if (this.nhanhTai(r.s) && r.u > 2.5) he *= 1.15;
    if (r.huc > 0) he *= 1.7;
    let ds = r.toc * this.vToiDa(r) * he * dt;
    // Đâm vật chắn luồng (chạy bộ đang nhảy thì bay qua, trừ vách dài)
    for (const c of this.cn) {
      if (!cung(c) || (r.nhay > 0 && c.loai !== 'vach') || !this.trongCn(r, c)) continue;
      if (r.s + R_NGUA <= c.s && r.s + ds + R_NGUA > c.s) {
        ds = Math.max(0, c.s - R_NGUA - 1 - r.s);
        this.dam(r, c);
        if (r.nga > 0 || r.loai) return;
      }
    }
    const sCu = r.s;
    r.s += ds;

    // Va chạm mềm (một lần mỗi chướng ngại)
    if (r.nhay <= 0) for (const c of this.cn) {
      if (cung(c) || !c.song || r.s + R_NGUA < c.s || r.s - R_NGUA > c.s + c.dai || !this.trongCn(r, c)) continue;
      this.chamCn(r, c);
      if (r.nga > 0 || r.loai) return;
    }
    // Hỏa Thân đốt / Húc Đá đẩy người khác
    if (r.hoaThan > 0 || r.huc > 0) {
      const huc = r.huc > 0;
      for (const o of this.dua) {
        if (o === r || !this.dangChay(o) || Math.abs(o.s - r.s) > (huc ? 120 : 140) || Math.abs(o.u - r.u) > (huc ? 0.6 : 1.4)) continue;
        if (huc && o.s < r.s) continue;
        if (this.khoa(r, o.id + 100000, 1.5)) continue;
        if (huc) {
          const sang = o.luong <= 0 ? 1 : o.luong >= SO_LUONG - 1 ? -1 : o.u >= r.u ? 1 : -1;
          o.luong = Math.max(0, Math.min(SO_LUONG - 1, o.luong + sang));
          this.hieu.push({ loai: 'no', s: o.s, u: o.u, t: 0, dai: 0.4, mau: '#c9a36b' });
        }
        this.truTim(o, huc ? 'Húc Đá' : 'Hỏa Thân');
      }
    }
    this.nhatXu(r);
    this.quaHang(r);
    // Chạy bộ không còn ngựa mà tới trạm: có ngựa mới
    if (!r.cuoi && !r.coNgua && this.tram.some((m) => m > sCu && m <= r.s)) this.layNguaMoi(r);
    if (r.s >= DUONG_DAI) {
      r.s = DUONG_DAI;
      r.xong = this.t;
      this.hieu.push({ loai: 'no', s: r.s, u: r.u, t: 0, dai: 0.8, mau: '#ffd23f' });
      if (this.ketQua === 'chua') {
        this.ketQua = r.nguoi >= 0 ? 'thang' : 'thua';
        if (r.nguoi >= 0) this.nguoiVe = r.nguoi;
      }
    }
  }

  // ─── Lên / xuống ngựa, chạy bộ ───

  /** Nút B: đang cưỡi thì xuống chạy bộ (ngựa chạy theo sau), có ngựa theo sau thì lên lại */
  private lenXuong(r: TayDua): void {
    if (r.nga > 0 || r.bong > 0 || r.quan > 0) return;
    if (r.cuoi) {
      r.cuoi = false;
      r.hoaThan = r.giap = r.cuoiGio = r.huc = 0;
    } else if (r.coNgua) {
      r.cuoi = true;
      r.nhay = 0;
      r.toc = Math.min(r.toc, 0.5);
    } else this.noiChu(r, `🐎 TRẠM NGỰA CÒN ${Math.ceil((this.tramToi(r.s) - r.s) / 100)}m`, '#ffd23f');
  }

  /** Lên con ngựa kn (ngựa mới ở trạm / ngựa cướp được) */
  private lenNgua(r: TayDua, kn: number): void {
    r.kn = kn;
    r.dl = NGUA[kn]!;
    r.cuoi = r.coNgua = true;
    r.tim = r.nguoi >= 0 ? 1 : r.dl.tim;
    r.nhay = r.dam = 0;
    r.toc = 0.5;
  }

  private layNguaMoi(r: TayDua): void {
    this.lenNgua(r, r.ki);
    this.hieu.push({ loai: 'hoiSinh', s: r.s, u: r.u, t: 0, dai: 0.8, mau: r.dl.mau });
    this.noiChu(r, '🐎 NGỰA MỚI!', '#7dff7d');
  }

  private nhay(r: TayDua): void {
    if (r.nhayHoi > 0 || r.nga > 0 || r.bong > 0 || r.quan > 0) return;
    r.nhay = NHAY_T;
    r.nhayHoi = NHAY_HOI;
  }

  /** Chạy bộ đấm người gần nhất trong tầm: đang cưỡi ngựa thì bị kéo xuống, mình cướp luôn con ngựa đó; đang chạy bộ thì ngã */
  private damNguoi(r: TayDua): void {
    if (r.damHoi > 0 || r.nga > 0 || r.bong > 0) return;
    r.damHoi = DAM_HOI;
    r.dam = 0.25;
    this.hieu.push({ loai: 'dam', s: r.s, u: r.u, t: 0, dai: 0.25 });
    let muc: TayDua | null = null;
    for (const o of this.dua) {
      if (o === r || !this.dangChay(o) || o.mien > 0 || Math.abs(o.s - r.s) > DAM_TAM || Math.abs(o.u - r.u) > 1.3) continue;
      if (!muc || Math.abs(o.s - r.s) < Math.abs(muc.s - r.s)) muc = o;
    }
    if (!muc) return;
    if (muc.giap > 0 || muc.khien > 0) { this.truKhien(muc); return; }
    if (!muc.cuoi) { this.ngaXuong(muc); return; }
    const kn = muc.kn;
    this.matNgua(muc, 'Bị cướp ngựa', false);
    this.lenNgua(r, kn);
    this.noiChu(r, `👊 CƯỚP ĐƯỢC ${r.dl.ten.toUpperCase()}!`, '#7dff7d');
  }

  /** Chạy trong đường tắt: tự chạy hết sức, X nhảy qua hố; trượt chân thì mất TAT_NGA giây; ra tới nơi có ngựa chờ sẵn */
  private chayTat(r: TayDua, dt: number, n: NhapDua | null): void {
    const t = r.tat!;
    if (n?.xBam || (!n && TAT_HO.some((h) => h - t.q > 0 && h - t.q < 60))) this.nhay(r);
    if (r.nga > 0) return;
    r.toc = 1;
    const truoc = t.q;
    t.q += this.vToiDa(r) * (r.coThan > 0 ? CO_THAN_HE : 1) * dt;
    const g = this.tat[t.i]!;
    r.s = g.s0 + (g.s1 - g.s0) * Math.min(1, t.q / TAT_DAI);
    for (const h of TAT_HO) {
      // Rơi xuống hố khi chân chạm đất ở giữa hố; trèo lên ở mép bên kia
      const tam = h + TAT_HO_RONG * 0.35;
      if (truoc < tam && t.q >= tam && r.nhay <= 0) {
        t.q = h + TAT_HO_RONG;
        r.nga = TAT_NGA;
        if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 300, manh: 0.7 });
        return;
      }
    }
    if (t.q < TAT_DAI) return;
    r.tat = null;
    r.s = g.s1;
    r.luong = r.u = g.ben < 0 ? 0 : SO_LUONG - 1;
    while (r.daQua < this.hang.length && this.hang[r.daQua]!.s <= r.s) r.daQua++;
    this.lenNgua(r, r.coNgua ? r.kn : r.ki);
    r.mien = 1;
    this.hieu.push({ loai: 'hoiSinh', s: r.s, u: r.u, t: 0, dai: 0.8, mau: r.dl.mau });
  }

  /** Khoá va chạm lặp: lần đầu trả false và khoá trong `giay` giây */
  private khoa(r: TayDua, id: number, giay: number): boolean {
    const h = r.va.get(id);
    if (h !== undefined && this.t < h) return true;
    r.va.set(id, this.t + giay);
    return false;
  }

  private doiLuong(r: TayDua, d: number): void {
    if (r.quan > 0) {
      // Bị sa lầy: gạt qua lại để thoát nhanh
      r.quan = Math.max(0, r.quan - 0.4);
      return;
    }
    if (r.bong > 0 || r.nga > 0) return;
    const toi = r.luong + d;
    if (this.nhanhTai(r.s + R_NGUA) && ((r.luong === 2 && d > 0) || (r.luong === 3 && d < 0))) {
      this.suot(r);
      return;
    }
    if (toi < 0 || toi >= SO_LUONG) {
      const i = this.cuaTat(r.s, d);
      if (i >= 0) {
        // Cửa đường tắt: chỉ người chạy bộ chui vào được
        if (!r.cuoi) { r.tat = { i, q: 0 }; r.nhay = 0; r.nhayHoi = 0; return; }
        if (!this.khoa(r, -2, 1.5)) this.noiChu(r, '🅱 XUỐNG NGỰA MỚI VÀO ĐƯỢC!', '#ffd23f');
      }
      const b = this.bienTai(r.s);
      if ((toi < 0 ? b.trai : b.phai) === 'ho') {
        r.roi = 0;
        r.roiHuong = d;
        r.luong = toi;
        if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 400, manh: 0.8 });
      } else this.suot(r);
      return;
    }
    r.luong = toi;
  }

  /** Sượt vách: chậm một chút */
  private suot(r: TayDua): void {
    this.lamCham(r, 0.6, 0.7);
    if (!this.khoa(r, -1, 0.6)) {
      this.hieu.push({ loai: 'no', s: r.s, u: r.u, t: 0, dai: 0.3, mau: '#c9b79c' });
      if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 120, manh: 0.3 });
    }
  }

  private lamCham(r: TayDua, giay: number, he: number): void {
    if (r.cham > 0 && r.chamHe <= he) r.cham = Math.max(r.cham, giay);
    else { r.cham = giay; r.chamHe = he; }
  }

  /** Đâm vật chắn luồng: chạy bộ chỉ đứng khựng (lách hoặc nhảy qua); cưỡi ngựa nhanh hơn TOC_CHET thì mất ngựa (khiên / Giáp Đá đỡ),
   *  chậm thì mất 1 tim và khựng lại; tường băng chỉ khựng */
  private dam(r: TayDua, c: ChuongNgai): void {
    const moi = !this.khoa(r, c.id, 0.8);
    if (!r.cuoi) {
      r.toc = 0;
      if (moi && r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 120, manh: 0.3 });
      return;
    }
    const ten = c.loai === 'vach' ? 'vách đá' : ['hàng rào', 'tảng băng', 'tảng đá', 'hàng rào', 'hàng rào', 'tường gạch', 'tảng đá', 'thân cây', 'tảng băng', 'hàng rào'][changCua(c.s)]!;
    const nhanh = r.toc > TOC_CHET && c.loai !== 'tuongBang' && r.mien <= 0;
    if (nhanh && r.giap <= 0 && r.khien <= 0) {
      this.matNgua(r, `Đâm ${ten} khi phi quá nhanh`, true);
      return;
    }
    if (nhanh && r.giap <= 0) {
      r.khien = 0;
      this.hieu.push({ loai: 'khien', s: r.s, u: r.u, t: 0, dai: 0.5 });
    }
    // Chạy chậm mà đâm vật chắn thật (không phải tường băng) thì mất 1 tim, mỗi vật chắn một lần
    if (moi && !nhanh && c.loai !== 'tuongBang') {
      this.truTim(r, `Đâm ${ten}`);
      if (!r.cuoi) return;
    }
    r.toc = Math.min(r.toc, 0.3);
    this.lamCham(r, 2, 0.5);
    if (moi) {
      this.hieu.push({ loai: 'no', s: r.s + R_NGUA, u: r.u, t: 0, dai: 0.35, mau: '#d8d0c0' });
      if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 200, manh: 0.5 });
    }
  }

  /** Chạm chướng ngại mềm / quái */
  private chamCn(r: TayDua, c: ChuongNgai): void {
    const xuyen = r.hoaThan > 0 || r.huc > 0;
    switch (c.loai) {
      case 'hoSau': case 'da':
        if (xuyen || this.khoa(r, c.id, 3)) return;
        this.truTim(r, c.loai === 'da' ? 'Đá lăn' : 'Sụp hố');
        return;
      case 'cuu':
        if (this.khoa(r, c.id, 3)) return;
        this.lamCham(r, 1.5, 0.45);
        this.hieu.push({ loai: 'no', s: r.s + 40, u: r.u, t: 0, dai: 0.3, mau: '#ffffff' });
        return;
      case 'lua': {
        const k = nhipLua(c, this.t);
        if (k < LUA_BAO || k >= LUA_PHUN || this.khoa(r, c.id, 1)) return;
        this.truTim(r, 'Cột lửa');
        return;
      }
      case 'soi':
        if (nhipSoi(c, this.t) < SOI_LAO || this.khoa(r, c.id, 1)) return;
        this.truTim(r, 'Sói cắn');
        return;
      case 'bun':
        if (this.khoa(r, c.id, 4)) return;
        r.quan = 2;
        this.noiChu(r, '⬅➡ SA LẦY! GẠT QUA LẠI!', '#ffd9a0');
        return;
      case 'hoang': case 'ung': case 'linh':
        if (xuyen) { this.ha(c, r); return; }
        if (c.loai === 'ung' && c.tg > 0) return; // đại bàng còn đang báo hiệu (chưa lao)
        if (this.khoa(r, c.id, 2)) return;
        this.truTim(r, c.loai === 'hoang' ? 'Ngựa hoang húc' : c.loai === 'ung' ? 'Đại bàng' : 'Lính cung');
        return;
      default:
    }
  }

  /** Hạ quái chạy ngược: thưởng đồng vàng và giảm hồi chiêu */
  private ha(c: ChuongNgai, r: TayDua | null): void {
    if (!c.song) return;
    c.song = false;
    this.hieu.push({ loai: 'no', s: c.s, u: c.l, t: 0, dai: 0.5, mau: '#ffb347' });
    if (!r) return;
    r.xu += THUONG_XU;
    for (const k of [0, 1] as const) r.hoi[k] = Math.max(0, r.hoi[k] - THUONG_HOI);
    this.noiChu(r, `🪙 +${THUONG_XU}`, '#ffd23f');
  }

  /** Dính đòn: khiên đỡ một đòn, Giáp Đá miễn hết; chạy bộ thì chỉ ngã; cưỡi ngựa mất 1 tim, hết tim thì mất ngựa */
  truTim(r: TayDua, nguon: string): void {
    if (!this.dangChay(r) || r.mien > 0) return;
    if (r.giap > 0 || r.khien > 0) { this.truKhien(r); return; }
    if (!r.cuoi) { this.ngaXuong(r); return; }
    r.tim--;
    r.trung = 0.5;
    if (r.tim <= 0) this.matNgua(r, nguon, true);
    else if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 250, manh: 0.7 });
  }

  /** Đang chạy bộ mà dính đòn: ngã nằm đất rồi đứng dậy, không mất lượt */
  private ngaXuong(r: TayDua): void {
    r.nga = NGA_T;
    r.mien = MIEN_T;
    r.toc = 0;
    r.trung = 0.4;
    r.nhay = r.quan = 0;
    if (r.nguoi >= 0) this.rung.push({ p: r.nguoi, ms: 250, manh: 0.6 });
  }

  /** Mất ngựa (đâm / dính đòn / bị cướp): ngã xuống tại chỗ rồi chạy bộ tới trạm ngựa kế tiếp; matLuot = trừ một lượt đổi ngựa (người chơi) */
  private matNgua(r: TayDua, vi: string, matLuot: boolean): void {
    r.cuoi = r.coNgua = false;
    this.hieu.push({ loai: 'no', s: r.s, u: r.u, t: 0, dai: 0.6, mau: '#ff8a3d' });
    this.matHieuUng(r);
    this.ngaXuong(r);
    r.xu = Math.floor(r.xu / 2);
    r.chetVi = vi;
    if (matLuot) this.truLuot(r);
    if (!r.loai) this.noiChu(r, `💥 ${vi.toUpperCase()}: MẤT NGỰA!`, '#ff6b6b');
  }

  private matHieuUng(r: TayDua): void {
    r.cham = r.bong = r.quan = r.khien = r.giap = r.coThan = r.cuoiGio = r.hoaThan = r.huc = 0;
  }

  /** Người chơi mất một lượt đổi ngựa; quá LUOT thì bị loại hẳn (máy không giới hạn) */
  private truLuot(r: TayDua): void {
    if (r.nguoi < 0) return;
    r.lanChet++;
    if (r.lanChet > LUOT) r.loai = true;
    this.rung.push({ p: r.nguoi, ms: 500, manh: 1 });
  }

  /** Tim Ngựa / Hồi Thủy: +1 lượt đổi ngựa (tối đa LUOT) */
  private themLuot(r: TayDua): void {
    if (r.lanChet > 0) r.lanChet--;
    this.noiChu(r, `🐎 +1 LƯỢT NGỰA (còn ${LUOT - r.lanChet})`, '#9fe8ff');
  }

  private roiVuc(r: TayDua): void {
    r.chet = HOI_SINH;
    r.chetVi = 'Rơi xuống vực (mép đường không có vách)';
    r.roi = -1;
    r.vp = null;
    r.xu = Math.floor(r.xu / 2);
    r.toc = 0;
    this.matHieuUng(r);
    this.truLuot(r);
  }

  /** Hồi sinh sau khi rơi vực: ở trạm ngựa gần nhất phía sau, luồng trống, có ngựa mới */
  private hoiSinh(r: TayDua): void {
    let moc = 0;
    for (const m of this.tram) if (m <= r.s) moc = m;
    let tot = 2, diem = -Infinity;
    for (let l = 0; l < SO_LUONG; l++) {
      let d = -Math.abs(l - 2.5) * 0.5 + this.rnd() * 0.3;
      for (const c of this.cn) if (c.l <= l && l < c.l + c.w && c.s + c.dai > moc - 100 && c.s < moc + 900) d -= 10;
      for (const o of this.dua) if (o !== r && this.dangChay(o) && Math.abs(o.s - moc) < 200 && Math.abs(o.u - l) < 0.6) d -= 3;
      if (d > diem) { diem = d; tot = l; }
    }
    r.s = moc;
    r.luong = r.u = tot;
    r.chet = 0;
    r.va.clear();
    this.lenNgua(r, r.ki);
    this.hieu.push({ loai: 'hoiSinh', s: r.s, u: r.u, t: 0, dai: 0.8, mau: r.dl.mau });
  }

  private nhatXu(r: TayDua): void {
    for (const v of this.xu) {
      if (v.an || v.s < r.s - 60) continue;
      if (v.s > r.s + 60) break;
      if (Math.abs(v.l - r.u) > 0.6) continue;
      v.an = true;
      r.xu++;
    }
  }

  /** Đi qua hàng vật phẩm: nhận ô ở luồng mình (mỗi hàng tối đa 1 ô; ô đã vỡ thì không nhận gì; hạng 1–2 không nhận Thiên Lôi) */
  private quaHang(r: TayDua): void {
    while (r.daQua < this.hang.length && this.hang[r.daQua]!.s <= r.s) {
      const h = this.hang[r.daQua]!, l = Math.round(r.u), vp = h.o[l];
      r.daQua++;
      if (!vp || (vp === 'thienLoi' && r.hang <= 2)) continue;
      h.o[l] = null;
      r.vp = vp;
      r.aiVp = this.t + 0.5 + this.rnd() * 1.5;
      this.hieu.push({ loai: 'xu', s: h.s, u: l, t: 0, dai: 0.5, mau: '#ffd23f' });
      this.noiChu(r, `${VP_ICON[vp]} ${VP_TEN[vp]}`, '#ffffff');
    }
  }

  private noiChu(r: TayDua, text: string, mau: string): void {
    if (r.nguoi >= 0) this.chu.push({ s: r.s + 190, u: r.u, text, mau, t: 0, p: r.nguoi });
  }

  // ─── Vật phẩm & chiêu ───

  /** Người gần nhất phía trước trong tầm (luong >= 0: chỉ luồng đó ± sai) */
  private truocMat(r: TayDua, tam: number, luong = -1, sai = 0.5): TayDua | null {
    let kq: TayDua | null = null;
    for (const o of this.dua) {
      if (o === r || !this.dangChay(o) || o.s <= r.s || o.s - r.s > tam) continue;
      if (luong >= 0 && Math.abs(o.u - luong) > sai) continue;
      if (!kq || o.s < kq.s) kq = o;
    }
    return kq;
  }

  private dungVp(r: TayDua): void {
    if (!r.vp || !this.dangChay(r) || r.nga > 0) return;
    const vp = r.vp;
    r.vp = null;
    switch (vp) {
      case 'khien': r.khien = KHIEN_T; break;
      case 'coThan': r.coThan = CO_THAN_T; break;
      case 'tim':
        if (r.nguoi >= 0) this.themLuot(r);
        else r.tim = Math.min(TIM_MAX, r.tim + 1);
        this.hieu.push({ loai: 'tim', s: r.s, u: r.u, t: 0, dai: 0.8 });
        break;
      case 'tenLua':
        this.dan.push({ id: this.id++, loai: 'tenLua', s: r.s + 60, u: r.u, v: 0, chu: r.id, muc: this.truocMat(r, 6000)?.id ?? -1, con: 6000 });
        break;
      case 'thienLoi':
        for (const o of this.dua) {
          if (o === r || !this.dangChay(o)) continue;
          this.hieu.push({ loai: 'set', s: o.s, u: o.u, t: 0, dai: 0.6 });
          this.truTim(o, 'Thiên Lôi');
        }
        break;
    }
  }

  /** Dùng chiêu k (0 / 1) của con ngựa đang cưỡi; không dùng được thì không tính hồi chiêu */
  private dungSkill(r: TayDua, k: 0 | 1, n: NhapDua | null): void {
    if (!r.cuoi || r.hoi[k] > 0 || !this.dangChay(r) || r.bong > 0 || r.nga > 0) return;
    const l = Math.round(Math.max(0, Math.min(SO_LUONG - 1, r.u)));
    const v = r.toc * this.vToiDa(r);
    const ban = (loai: LoaiDan, them: number, con: number) => this.dan.push({ id: this.id++, loai, s: r.s + 60, u: l, v: v + them, chu: r.id, muc: -1, con });
    let duoc = true;
    switch (r.kn * 2 + k) {
      // Hỏa Vân: Phun Lửa · Hỏa Thân
      case 0:
        this.hieu.push({ loai: 'phun', s: r.s + 40, u: r.u, t: 0, dai: 0.45 });
        for (const o of this.dua) if (o !== r && this.dangChay(o) && o.s >= r.s - 20 && o.s - r.s <= 330 && Math.abs(o.u - r.u) <= 1.5) this.truTim(o, 'Phun Lửa');
        for (const c of this.cn) if (quaiNguoc(c) && c.song && c.s >= r.s - 20 && c.s - r.s <= 360 && Math.abs(c.l - r.u) <= 1.5) this.ha(c, r);
        break;
      case 1: r.hoaThan = 3; break;
      // Thanh Phong: Lướt Gió · Cưỡi Gió
      case 2: {
        let h = (n && (n.dx || (Math.abs(n.x) > 0.3 ? Math.sign(n.x) : 0))) || r.huongCuoi || 1;
        if (r.luong + 2 * h < 0 || r.luong + 2 * h >= SO_LUONG) h = -h;
        let toi = Math.max(0, Math.min(SO_LUONG - 1, r.luong + 2 * h));
        if (this.nhanhTai(r.s + R_NGUA)) toi = r.luong < 3 ? Math.min(toi, 2) : Math.max(toi, 3);
        if (toi === r.luong) { duoc = false; break; }
        this.hieu.push({ loai: 'luot', s: r.s, u: r.u, u2: toi, t: 0, dai: 0.4, mau: '#c8fff0' });
        r.luong = r.u = toi;
        r.quan = 0;
        break;
      }
      case 3: r.cuoiGio = 4; break;
      // Bạch Tuyết: Băng Tiễn · Tường Băng
      case 4: ban('bangTien', 900, 2500); break;
      case 5: this.themCn('tuongBang', r.s - 240, 40, l < 3 ? l : l - 1, 2, r.id, 6); break;
      // Tử Lôi: Chớp Giật · Lôi Cầu
      case 6: {
        const toi = Math.min(DUONG_DAI - 10, r.s + 500);
        if (this.cn.some((c) => cung(c) && this.trongCn(r, c) && c.s + c.dai > r.s && c.s < toi + R_NGUA + 20)) { duoc = false; this.noiChu(r, 'CÓ VẬT CHẮN!', '#99aaaa'); break; }
        this.hieu.push({ loai: 'chop', s: r.s, s2: toi, u: r.u, t: 0, dai: 0.4, mau: '#fff27a' });
        r.s = toi;
        break;
      }
      case 7: ban('loiCau', 350, 3000); break;
      // Thạch Mã: Húc Đá · Giáp Đá
      case 8: r.huc = 0.35; break;
      case 9: r.giap = 3; break;
      // Lam Giang: Bọt Nước · Hồi Thủy
      case 10: ban('botNuoc', 800, 2500); break;
      case 11:
        if (r.nguoi >= 0) {
          if (r.lanChet <= 0) { duoc = false; this.noiChu(r, 'ĐỦ LƯỢT NGỰA RỒI', '#99aaaa'); break; }
          this.themLuot(r);
        } else {
          if (r.tim >= TIM_MAX) { duoc = false; break; }
          r.tim++;
        }
        this.hieu.push({ loai: 'tim', s: r.s, u: r.u, t: 0, dai: 0.8 });
        break;
      default:
    }
    if (duoc) r.hoi[k] = r.dl.skill[k].hoi;
  }

  // ─── Vật chạy trên đường, đạn, bão cát ───

  private capNhatVatDong(dt: number): void {
    for (const c of this.cn) {
      if (!c.song) continue;
      if (c.loai === 'cuu') { c.l = 2 + 2 * Math.sin(this.t * 0.55 + c.pha); continue; }
      if (c.loai !== 'da' && !quaiNguoc(c)) continue;
      // Thức dậy khi có người tới gần từ phía sau
      let gan: TayDua | null = null;
      for (const r of this.dua) if (this.dangChay(r) && r.s < c.s && (!gan || r.s > gan.s)) gan = r;
      if (!c.kich) {
        if (!gan || c.s - gan.s > (c.loai === 'linh' ? 1700 : 2300)) continue;
        c.kich = true;
        if (c.loai === 'da') c.vs = -260;
        if (c.loai === 'hoang') c.vs = -420;
        if (c.loai === 'ung') { c.tg = UNG_BAO; c.l = Math.round(Math.max(0, Math.min(SO_LUONG - 1, gan.u))); }
        if (c.loai === 'linh') c.tg = 1;
      }
      if (c.loai === 'ung' && c.tg > 0) {
        c.tg -= dt;
        if (c.tg <= 0) c.vs = -950;
      }
      if (c.loai === 'linh') {
        c.tg -= dt;
        if (c.tg <= 0 && gan && c.s - gan.s < 1800) {
          c.tg = 2.2;
          this.dan.push({ id: this.id++, loai: 'tenTo', s: c.s - 40, u: c.l, v: -650, chu: -1, muc: -1, con: 2600 });
        }
      }
      c.s += c.vs * dt;
      if (c.s < 0 || c.s < this.cuoiCung() - 3000) c.song = false;
    }
  }

  /** s của người đang chạy cuối cùng */
  private cuoiCung(): number {
    let m = DUONG_DAI;
    for (const r of this.dua) if (r.xong < 0 && !r.loai) m = Math.min(m, r.s);
    return m;
  }

  private capNhatDan(dt: number): void {
    for (const d of this.dan) {
      if (d.con <= 0) continue;
      const chu = this.dua.find((r) => r.id === d.chu);
      if (d.loai === 'tenLua') {
        const muc = this.dua.find((r) => r.id === d.muc && this.dangChay(r));
        d.v = Math.max(chu ? chu.toc * this.vToiDa(chu) : 0, muc ? muc.toc * this.vToiDa(muc) : 0) + 900;
        if (muc) d.u += Math.sign(muc.u - d.u) * Math.min(Math.abs(muc.u - d.u), 4 * dt);
      }
      const buoc = d.v * dt;
      d.s += buoc;
      d.con -= Math.abs(buoc);
      for (const r of this.dua) {
        if (r.id === d.chu || !this.dangChay(r)) continue;
        if (d.loai === 'tenLua' && d.muc >= 0 && r.id !== d.muc) continue;
        if (Math.abs(r.s - d.s) > 70 || Math.abs(r.u - d.u) > (d.loai === 'loiCau' ? 1.4 : 0.55)) continue;
        this.danTrung(d, r);
        break;
      }
      if (d.con <= 0 || d.loai === 'tenTo') continue;
      for (const c of this.cn) {
        if (!c.song || !quaiNguoc(c) || Math.abs(c.s - d.s) > 70 || Math.abs(c.l - d.u) > 0.6) continue;
        this.ha(c, chu ?? null);
        if (d.loai !== 'loiCau') d.con = 0;
        break;
      }
    }
    this.dan = this.dan.filter((d) => d.con > 0 && d.s > -500 && d.s < DUONG_DAI + 500);
  }

  private danTrung(d: Dan, r: TayDua): void {
    d.con = 0;
    switch (d.loai) {
      case 'tenLua': case 'tenTo':
        this.hieu.push({ loai: 'no', s: r.s, u: r.u, t: 0, dai: 0.5, mau: d.loai === 'tenLua' ? '#ff7a1f' : '#d8c7a0' });
        this.truTim(r, d.loai === 'tenLua' ? 'Tên Lửa' : 'Trúng tên');
        break;
      case 'bangTien':
        if (r.giap > 0 || r.khien > 0) { this.truKhien(r); break; }
        this.lamCham(r, 5, 0.6);
        break;
      case 'botNuoc':
        if (r.giap > 0 || r.khien > 0) { this.truKhien(r); break; }
        r.bong = 5;
        break;
      case 'loiCau':
        this.hieu.push({ loai: 'set', s: d.s, u: d.u, t: 0, dai: 0.5 });
        for (const o of this.dua) if (o.id !== d.chu && this.dangChay(o) && Math.abs(o.s - d.s) <= 160 && Math.abs(o.u - d.u) <= 1.4) this.truTim(o, 'Lôi Cầu');
        break;
    }
  }

  /** Đòn trúng người có khiên / Giáp Đá: khiên mất, Giáp Đá miễn */
  private truKhien(r: TayDua): void {
    if (r.giap <= 0) r.khien = 0;
    this.hieu.push({ loai: 'khien', s: r.s, u: r.u, t: 0, dai: 0.5 });
  }

  private capNhatBao(dt: number): void {
    const b = this.bao;
    if (b.xong) return;
    if (!b.chay) {
      if (this.dua.some((r) => r.s > CHANG[BAO_CHANG[0]!]!.s0 + 800)) b.chay = true;
      return;
    }
    b.s += V_CHUAN * 0.8 * dt;
    if (b.s > CHANG[BAO_CHANG[1]!]!.s1) { b.xong = true; return; }
    for (const r of this.dua) {
      if (!this.dangChay(r) || b.daCuon.has(r.id) || r.s > b.s + 60 || r.s < b.s - 400) continue;
      b.daCuon.add(r.id);
      this.truTim(r, 'Bão cát cuốn');
    }
  }

  // ─── Máy tự lái ───

  /** Máy chọn luồng, tốc độ, chiêu, vật phẩm; trả tốc độ muốn */
  private aiLai(r: TayDua): number {
    const v = Math.max(300, r.toc * this.vToiDa(r));
    const xa = Math.max(900, v * 1.7);
    const cur = Math.round(r.u);
    // Chấm điểm từng luồng (càng thấp càng tốt)
    if (this.t >= r.aiNghi) {
      r.aiNghi = this.t + 0.12 + this.rnd() * 0.18;
      const nh = this.nhanhTai(r.s + R_NGUA);
      let tot = cur, diem = Infinity;
      for (let l = 0; l < SO_LUONG; l++) {
        let d = Math.abs(l - cur) * 40 + Math.abs(l - 2.5) * 5;
        if (nh && (l < 3) !== (cur < 3)) d += 99999;
        for (const c of this.cn) {
          if (!c.song || c.s + c.dai < r.s || c.s > r.s + xa) continue;
          if (l < c.l - 0.5 || l > c.l + c.w - 0.5) continue;
          const gan = 1 - Math.max(0, c.s - r.s) / xa;
          if (cung(c)) d += 1000 * gan + 600;
          else if (c.loai === 'hoSau' || c.loai === 'da') d += 600 * gan + 250;
          else if (c.chu !== r.id) d += 300 * gan + 120;
        }
        const h = this.hangToi(r.s);
        if (h && h.s - r.s < xa) {
          const vp = h.o[l];
          if (vp && !(vp === 'thienLoi' && r.hang <= 2)) d -= r.vp ? 40 : vp === 'thienLoi' || vp === 'tenLua' ? 200 : vp === 'tim' && r.tim < TIM_MAX ? 180 : 130;
        }
        for (const x of this.xu) {
          if (x.s < r.s) continue;
          if (x.s > r.s + xa) break;
          if (!x.an && x.l === l) d -= 10;
        }
        if (d < diem) { diem = d; tot = l; }
      }
      if (tot !== r.luong && Math.abs(r.u - r.luong) < 0.1) this.doiLuongAi(r, Math.sign(tot - r.luong));
    }
    const chanTruoc = (tam: number) => this.cn.some((c) => cung(c) && this.trongCn(r, c) && c.s > r.s && c.s - r.s < tam);
    // Vật phẩm: dùng sau một chút
    if (r.vp && this.t >= r.aiVp) {
      const vp = r.vp;
      if (vp === 'tenLua' ? !!this.truocMat(r, 3500) : vp === 'tim' ? r.tim < TIM_MAX : vp === 'coThan' ? !chanTruoc(2500) : true) this.dungVp(r);
      else r.aiVp = this.t + 0.5;
    }
    // Chạy bộ (vừa mất ngựa): chạy hết sức tới trạm, gặp vật chắn thì nhảy
    if (!r.cuoi) {
      if (chanTruoc(140)) this.nhay(r);
      return 1;
    }
    if (this.t >= r.aiSkill) {
      r.aiSkill = this.t + 0.4 + this.rnd() * 0.4;
      this.aiSkill(r, chanTruoc(380));
    }
    // Vật chắn ngay trước mặt mà chưa né kịp thì phanh xuống dưới mức mất ngựa
    return chanTruoc((v * Math.max(0, r.toc - 0.45)) / phanhToc(r.dl) + 160) ? 0.16 : r.aiToc;
  }

  private doiLuongAi(r: TayDua, d: number): void {
    const toi = r.luong + d;
    if (toi < 0 || toi >= SO_LUONG) return;
    // Không lao vào vật chắn ở luồng bên cạnh ngay sát
    if (this.cn.some((c) => cung(c) && c.l <= toi && toi < c.l + c.w && c.s - r.s < 140 && c.s + c.dai > r.s - R_NGUA)) return;
    this.doiLuong(r, d);
  }

  private aiSkill(r: TayDua, chanGan: boolean): void {
    const truoc = (tam: number, sai: number) => !!this.truocMat(r, tam, Math.round(r.u), sai);
    const sau = (tam: number) => this.dua.some((o) => o !== r && this.dangChay(o) && o.s < r.s && r.s - o.s < tam);
    const nhanh = chanGan && r.toc > TOC_CHET;
    const dk: [boolean, boolean][] = [
      [truoc(320, 1.5), truoc(140, 1.4)], [nhanh, !chanGan && this.rnd() < 0.15], [truoc(1800, 0.5), sau(900)],
      [!chanGan && this.rnd() < 0.3, truoc(2000, 1.4)], [truoc(300, 0.5), nhanh], [truoc(1800, 0.5), r.tim < 2],
    ];
    const [a, b] = dk[r.kn]!;
    if (a) this.dungSkill(r, 0, null);
    if (b) this.dungSkill(r, 1, null);
  }
}

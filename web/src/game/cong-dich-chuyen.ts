// Cổng dịch chuyển giữa các lục địa: mỗi map đi bộ được (8 lục địa / vùng + thần điện) có đúng 1 cổng ở giữa map, máy bay gốc của lục địa đậu cạnh cổng,
// cứ CONG_DC_DOI giây lại đổi nơi đến sang một lục địa ngẫu nhiên khác.
// Chỉ dữ liệu + chỗ đặt (không đụng canvas); bước vào / đổi nơi đến xử lý ở Game.capNhatCongDc().
import { DAO, NUI, THAN, THAN_CONG, THAN_VAT_TG, TUONG_NGUA, CONG_THAN, doSau, sauVuon, trongThan, trongVuon, VUON } from './ban-do';
import { AC, KIM_TU_CUA, LUC_DIA, UC, sauVung, tamVung } from './trai-dat';
import { hyp } from './toan';

/** Mã map: 0..4 lục địa Cell · UC châu Úc · AC Ai Cập (chỉ số LUC_DIA), Lục địa Gà và thần điện là số âm (trùng NOI_CAU.dao) */
export const M_GA = -1, M_THAN = -2;
/** Các lục địa cổng có thể dẫn tới. Thần điện, mê cung bom, đua ngựa, Đảo Sinh Tồn chỉ vào bằng lối riêng */
export const MAP_CONG: { ma: number; ten: string; mau: [number, number, number] }[] = [
  { ma: 0, ten: 'Châu Á', mau: [255, 92, 60] },
  { ma: 1, ten: 'Châu Phi', mau: [255, 170, 40] },
  { ma: 2, ten: 'Nam Mỹ', mau: [60, 200, 90] },
  { ma: 3, ten: 'Bắc Mỹ', mau: [230, 120, 60] },
  { ma: 4, ten: 'Châu Âu', mau: [80, 140, 255] },
  { ma: UC, ten: 'Châu Úc', mau: [40, 210, 220] },
  { ma: AC, ten: 'Ai Cập', mau: [240, 205, 80] },
  { ma: M_GA, ten: 'Lục địa Gà', mau: [150, 220, 60] },
];
/** Các map có đặt cổng (đi bộ tự do được): mọi lục địa + thần điện */
const MAP_DAT = [...MAP_CONG.map((m) => m.ma), M_THAN];
export interface CongDc { x: number; y: number; /** map đang đứng */ o: number; /** lục địa đến lúc này */ den: number; /** chỗ máy bay gốc của lục địa đậu, cạnh cổng (thần điện không có) */ mb?: { x: number; y: number } }

/** Đứng trong bán kính này quanh chân cổng, đủ CONG_DC_T giây là dịch chuyển (chạy ngang qua thì không) */
export const CONG_DC_BK = 130;
export const CONG_DC_T = 1;
/** Cứ bấy nhiêu giây mọi cổng đổi sang một lục địa ngẫu nhiên khác */
export const CONG_DC_DOI = 30;
/** Ra đứng cách chân cổng bấy nhiêu về phía trước */
export const CONG_DC_RA = 260;

/** Một lục địa ngẫu nhiên cho cổng đặt ở map `o`: khác map đang đứng và khác nơi đến hiện tại */
export function denNgauNhien(o: number, cu?: number): number {
  const ds = MAP_CONG.filter((m) => m.ma !== o && m.ma !== cu);
  return ds[Math.floor(Math.random() * ds.length)]!.ma;
}

/** Độ sâu trong đất của map `ma` tại (x, y), âm = ngoài map đó */
function sauMap(ma: number, x: number, y: number): number {
  if (ma === M_GA) return sauVuon(x, y);
  const s = doSau(x, y);
  if (ma === M_THAN || s <= 0) return s;
  // Ai Cập nằm trong châu Phi: cổng của châu Phi không đặt ở Ai Cập
  if (ma === 1 && sauVung(LUC_DIA[AC]!, x, y) > -200) return -1;
  // Ranh giới trên đất liền với châu khác thì không cần cách xa như bờ biển
  return Math.min(s, sauVung(LUC_DIA[ma]!, x, y) + 170);
}

/** Chỗ đặc biệt phải chừa: giữa đảo Cell đỏ, cửa mê cung, đồi Acropolis, cổng Propylaia, tượng ngựa */
function canCho(x: number, y: number): boolean {
  const gan = (o: { x: number; y: number }, r: number) => hyp(x - o.x, y - o.y) < r;
  return gan(DAO[0]!, 700) || gan(NUI, 500) || gan(KIM_TU_CUA, 360) || gan({ x: KIM_TU_CUA.x, y: KIM_TU_CUA.y - CONG_DC_RA }, 400) || gan(CONG_THAN, 900) || gan(THAN_CONG, 800) ||
    TUONG_NGUA.some((t) => Math.abs(x - t.x) < 500 && Math.abs(y - t.y - 200) < 900);
}
/** Trong hoặc khuất sau công trình thần điện */
const vuongThan = (x: number, y: number) => trongThan(x, y) && THAN_VAT_TG.some((v) => x > v.x0 - 160 && x < v.x1 + 160 && y > v.y0 - 40 && y < v.cuoi + 220);

/** Máy bay gốc của lục địa đậu ngang cổng, cách bấy nhiêu; thân rộng nên chừa trống thêm hai bên */
const MB_CACH = 560;
const MB_RONG = 200;
/** Bước lưới dò chỗ trống quanh tâm lục địa */
const O_DO = 60;

/** Đặt cổng ở chỗ trống gần giữa mỗi map nhất, máy bay gốc của lục địa đậu ngay cạnh (thần điện không có máy bay);
 *  `vuong` = chỗ đã có vật của ván (nhà, cây đậu thần, quả cầu, bến phi thuyền…) */
export function taoCongDc(vuong: (x: number, y: number) => boolean): CongDc[] {
  return MAP_DAT.map((o) => {
    const t = o === M_GA ? { x: VUON / 2, y: VUON / 2, r: VUON / 2 } : o === M_THAN ? { x: (THAN.x0 + THAN.x1) / 2, y: (THAN.y0 + THAN.y1) / 2, r: THAN.w / 2 } : tamVung(LUC_DIA[o]!);
    const duoc = (x: number, y: number) => !(o >= 0 && trongVuon(x, y)) && sauMap(o, x, y) >= 180 && !canCho(x, y) && !vuongThan(x, y) && !vuong(x, y);
    const n = Math.ceil(t.r / O_DO), o0: { x: number; y: number; d: number }[] = [];
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) o0.push({ x: t.x + i * O_DO, y: t.y + j * O_DO, d: i * i + j * j });
    o0.sort((a, b) => a.d - b.d);
    const den = denNgauNhien(o);
    for (const { x, y } of o0) {
      if (!duoc(x, y) || sauMap(o, x, y + CONG_DC_RA) < 180) continue;
      if (o === M_THAN) return { x, y, o, den };
      for (const mx of [x + MB_CACH, x - MB_CACH]) if (duoc(mx, y) && duoc(mx - MB_RONG, y) && duoc(mx + MB_RONG, y)) return { x, y, o, den, mb: { x: mx, y } };
    }
    // Không xảy ra với bản đồ hiện tại: giữa map
    return { x: t.x, y: t.y, o, den, mb: o === M_THAN ? undefined : { x: t.x + MB_CACH, y: t.y } };
  });
}

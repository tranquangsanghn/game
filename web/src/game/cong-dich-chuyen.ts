// Cổng dịch chuyển giữa các map: mỗi map đi bộ được (8 lục địa / vùng + thần điện) có đủ cổng tới mọi map khác, chỗ đặt ngẫu nhiên mỗi ván.
// Chỉ dữ liệu + chỗ đặt (không đụng canvas); bước vào / đóng mở xử lý ở Game.capNhatCongDc() / congDcDong().
import { DAO, NUI, THAN, THAN_CONG, THAN_VAT_TG, TUONG_NGUA, CONG_THAN, doSau, sauVuon, trongThan, trongVuon, VUON } from './ban-do';
import { AC, KIM_TU_CUA, LUC_DIA, UC, sauVung, tamVung } from './trai-dat';
import { hyp } from './toan';

/** Mã map: 0..4 lục địa Cell · UC châu Úc · AC Ai Cập (chỉ số LUC_DIA), các map còn lại là số âm (-1..-3 trùng NOI_CAU.dao) */
export const M_GA = -1, M_THAN = -2, M_ST = -3, M_MC = -4, M_NGUA = -5;
export const MAP_CONG: { ma: number; ten: string; mau: [number, number, number] }[] = [
  { ma: 0, ten: 'Châu Á', mau: [255, 92, 60] },
  { ma: 1, ten: 'Châu Phi', mau: [255, 170, 40] },
  { ma: 2, ten: 'Nam Mỹ', mau: [60, 200, 90] },
  { ma: 3, ten: 'Bắc Mỹ', mau: [230, 120, 60] },
  { ma: 4, ten: 'Châu Âu', mau: [80, 140, 255] },
  { ma: UC, ten: 'Châu Úc', mau: [40, 210, 220] },
  { ma: AC, ten: 'Ai Cập', mau: [240, 205, 80] },
  { ma: M_GA, ten: 'Lục địa Gà', mau: [150, 220, 60] },
  { ma: M_THAN, ten: 'Thần điện', mau: [165, 95, 255] },
  { ma: M_MC, ten: 'Mê cung bom', mau: [255, 80, 150] },
  { ma: M_NGUA, ten: 'Đua ngựa', mau: [215, 160, 110] },
  { ma: M_ST, ten: 'Đảo Sinh Tồn', mau: [235, 50, 50] },
];
/** Các map có đặt cổng (đi bộ tự do được). Mê cung bom / đua ngựa / Đảo Sinh Tồn có luật ra riêng nên chỉ là nơi đến */
const MAP_DAT = MAP_CONG.map((m) => m.ma).filter((m) => m >= M_THAN);
/** Map đến mà lối vào có sẵn ngay trong map đi (đồi Acropolis, cửa kim tự tháp, tượng ngựa Mông Cổ; cổng Propylaia về châu Âu) thì không đặt thêm */
const CO_SAN: [number, number][] = [[4, M_THAN], [M_THAN, 4], [AC, M_MC], [0, M_NGUA]];

export interface CongDc { x: number; y: number; /** map đang đứng */ o: number; /** map đến */ den: number }

/** Đứng trong bán kính này quanh chân cổng, đủ CONG_DC_T giây là dịch chuyển (chạy ngang qua thì không) */
export const CONG_DC_BK = 130;
export const CONG_DC_T = 1;
/** Ra đứng cách chân cổng bấy nhiêu về phía trước */
export const CONG_DC_RA = 260;

/** Hai cổng không bao giờ gần nhau hơn chừng này (biển tên không đè nhau) */
const CACH_SAN = 350;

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
  return gan(DAO[0]!, 1000) || gan(NUI, 500) || gan(KIM_TU_CUA, 360) || gan({ x: KIM_TU_CUA.x, y: KIM_TU_CUA.y - CONG_DC_RA }, 400) || gan(CONG_THAN, 900) || gan(THAN_CONG, 800) ||
    TUONG_NGUA.some((t) => Math.abs(x - t.x) < 500 && Math.abs(y - t.y - 200) < 900);
}
/** Trong hoặc khuất sau công trình thần điện */
const vuongThan = (x: number, y: number) => trongThan(x, y) && THAN_VAT_TG.some((v) => x > v.x0 - 160 && x < v.x1 + 160 && y > v.y0 - 40 && y < v.cuoi + 220);

/** Đặt ngẫu nhiên mọi cổng của ván; `vuong` = chỗ đã có vật của ván (nhà, cây đậu thần, bánh, quả cầu, bến…). Các cổng trong map rải đều, xa nhau hết mức đặt được */
export function taoCongDc(vuong: (x: number, y: number) => boolean): CongDc[] {
  const kq: CongDc[] = [];
  for (const o of MAP_DAT) {
    const den = MAP_CONG.map((m) => m.ma).filter((m) => m !== o && !CO_SAN.some(([a, b]) => a === o && b === m));
    for (let i = den.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [den[i], den[j]] = [den[j]!, den[i]!]; }
    const k = o === M_GA ? { x0: 0, y0: 0, x1: VUON, y1: VUON, r: VUON / 2 } : o === M_THAN ? { ...THAN, r: THAN.h / 2 } : { ...LUC_DIA[o]!, r: tamVung(LUC_DIA[o]!).r };
    // Thử đặt cả bộ với khoảng cách rộng; có cổng không tìm được chỗ thì đặt lại cả bộ, xích gần hơn một chút
    let cua: CongDc[] = [];
    for (let cach = k.r * 0.6; cua.length < den.length; cach *= 0.93) {
      // Chật quá (không xảy ra với bản đồ hiện tại): bỏ qua vật có sẵn, chỉ cần nằm trên đất
      const ep = cach < CACH_SAN;
      cua = [];
      for (let thu = 0; thu < 200 && cua.length < den.length; thu++) {
        const x = k.x0 + Math.random() * (k.x1 - k.x0), y = k.y0 + Math.random() * (k.y1 - k.y0);
        // Cùng cột thì cách xa hơn để chỗ ra trước cổng này không nằm trong cổng kia
        if (cua.some((c) => hyp(c.x - x, c.y - y) < Math.max(cach, CACH_SAN) || Math.abs(c.x - x) < 280 && Math.abs(c.y - y) < 480) || o >= 0 && trongVuon(x, y)) continue;
        if (sauMap(o, x, y) < 180 || sauMap(o, x, y + CONG_DC_RA) < 180 || !ep && (canCho(x, y) || vuongThan(x, y) || vuong(x, y))) continue;
        cua.push({ x, y, o, den: den[cua.length]! });
        thu = 0;
      }
    }
    kq.push(...cua);
  }
  return kq;
}

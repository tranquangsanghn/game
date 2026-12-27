// Bản đồ thế giới mở hình Trái Đất: Lục địa Gà (vườn gà, nằm trong khung 0..VUON) là châu lục riêng giữa Nam Đại Tây Dương; quanh nó là các lục địa
// (đa giác ở trai-dat.ts): Á (0), Phi (1), Nam Mỹ (2), Bắc Mỹ (3), Âu (4), Úc (NUI). Chỉ nối nhau ở Ural, Kavkaz, Sinai, Panama như thật; sang khối khác đi máy bay / phi thuyền.
// Toạ độ ở đây là MẶT ĐẤT (độ rộng vừa chơi); quả địa cầu lúc bay dùng bộ toạ độ riêng đúng diện tích thật (xem trai-dat.ts).
// Chỉ có dữ liệu / logic (không đụng canvas): `doSau()` = khoảng cách có dấu tới bờ (dương = đất, âm = biển, đơn vị thế giới; Lục địa Gà tính riêng bằng `sauVuon()`),
// lưới đi được để đẩy vật đang đứng dưới nước lên bờ gần nhất (`veDat()`). Phần vẽ nằm trong ve-canvas.ts.

import { hyp } from './toan';
import { THAN_CAO, THAN_CONG_O, THAN_DAT, THAN_HINH, THAN_RONG, THAN_VIEN, type ThanHinh } from './than-dien-dl';
import type { Dat } from './khoi-hinh';
import { AC, CAU, CAU_DIA, datLl, datTai, DOI_ACRO, DUONG_CAU, DUONG_NOI, LUC_DIA, sauVung, ST_DAT, tamVung, UC, type VungDat } from './trai-dat';

/** Khung vuông chứa Lục địa Gà, đặt ở 0..VUON */
export const VUON = 6400;

/** 5 "đảo" Cell = 5 lục địa đầu của LUC_DIA: tâm (điểm trong đất xa bờ), bán kính tương đương √(diện tích / π) */
export const DAO: { x: number; y: number; r: number }[] = LUC_DIA.slice(0, 5).map(tamVung);
export const SO_DAO = DAO.length;
/** Nửa bề rộng đường đất nối các lục địa */
const NUA_RONG_NOI = 340;

/** Châu Úc ("núi đá" trong code: map của bóng ma Goku): tâm và nửa bề rộng / cao dùng để đặt vật */
export const NUI = (() => {
  const v = LUC_DIA[UC]!, t = tamVung(v);
  return { x: t.x, y: t.y, rx: (v.x1 - v.x0) / 2, ry: (v.y1 - v.y0) / 2 };
})();
/** Ai Cập (góc đông bắc châu Phi, có kim tự tháp mê cung bom): tâm, và điểm nằm trong đó (nới thêm `le`) */
export const AI_CAP = tamVung(LUC_DIA[AC]!);
export const trongAiCap = (x: number, y: number, le = 0) => sauVung(LUC_DIA[AC]!, x, y, -le - 1) >= -le;
/** Khung bao châu Úc (để rải đá) */
export const NUI_KHUNG = { x0: LUC_DIA[UC]!.x0, y0: LUC_DIA[UC]!.y0, x1: LUC_DIA[UC]!.x1, y1: LUC_DIA[UC]!.y1 };
/** Điểm nằm trong châu Úc (nới thêm `le`) */
export function trongNui(x: number, y: number, le = 0): boolean {
  const v = LUC_DIA[UC]!, r = Math.max(0, le);
  if (x < v.x0 - r || x > v.x1 + r || y < v.y0 - r || y > v.y1 + r) return false;
  return sauVung(v, x, y) >= -le;
}

/** Đường đất nối các lục địa: lấy mẫu cong mượt (Catmull–Rom) rồi gom thành cụm kèm khung bao (nới DUONG_LE) để chỉ tính cụm ở gần */
const DUONG_LE = 2500;
const DUONG_CUM = 8;
interface CumDuong { p: [number, number][]; x0: number; y0: number; x1: number; y1: number }
const gomCum = (duong: [number, number][][]): CumDuong[] => duong.flatMap((d) => {
  const pts: [number, number][] = [];
  for (let i = 0; i + 1 < d.length; i++) {
    const p0 = d[Math.max(0, i - 1)]!, p1 = d[i]!, p2 = d[i + 1]!, p3 = d[Math.min(d.length - 1, i + 2)]!;
    const n = Math.max(2, Math.ceil(hyp(p2[0] - p1[0], p2[1] - p1[1]) / 150));
    const f = (t: number, k: 0 | 1) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t);
    for (let q = 0; q < n; q++) pts.push([f(q / n, 0), f(q / n, 1)]);
  }
  pts.push(d[d.length - 1]!);
  const kq: CumDuong[] = [];
  for (let i = 0; i < pts.length - 1; i += DUONG_CUM) {
    const p = pts.slice(i, i + DUONG_CUM + 1), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    kq.push({ p, x0: Math.min(...xs) - DUONG_LE, x1: Math.max(...xs) + DUONG_LE, y0: Math.min(...ys) - DUONG_LE, y1: Math.max(...ys) + DUONG_LE });
  }
  return kq;
});
const CUM_DUONG = gomCum(DUONG_NOI);
/** Khoảng cách từ (x, y) tới giữa đường nối gần nhất (xa mọi cụm thì trả số lớn) */
function kcDuong(x: number, y: number, cum: CumDuong[]): number {
  let m = 1e9;
  for (const c of cum) {
    if (x < c.x0 || x > c.x1 || y < c.y0 || y > c.y1) continue;
    for (let k = 1; k < c.p.length; k++) {
      const [ax, ay] = c.p[k - 1]!, [bx, by] = c.p[k]!;
      const vx = bx - ax, vy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)));
      m = Math.min(m, hyp(x - ax - vx * t, y - ay - vy * t));
    }
  }
  return m;
}

/** Đảo Sinh Tồn trên bản đồ thế giới: giữa Ấn Độ Dương (giữa Madagascar và châu Úc).
 *  Chỉ là hình trên biển (không phải đất đi bộ được), chỉ tới bằng máy bay. `canh` = cạnh ảnh cả đảo, `vao` = bay vào trong bán kính này là nhảy dù,
 *  `cam` = bán kính vùng an toàn (máy bay không bị bắn, quái không vào được; không chạm đất liền nên không chắn đường đi bộ),
 *  `chan` = đảo đã đóng (đã thắng) thì máy bay không vào gần hơn bán kính này */
export const DAO_ST = { ...ST_DAT, canh: 6400, vao: 1500, cam: 3750, chan: 3300 };
/** (x, y) nằm trong vùng an toàn quanh Đảo Sinh Tồn */
export const trongVungSt = (x: number, y: number) => hyp(x - DAO_ST.x, y - DAO_ST.y) < DAO_ST.cam;

/** Khung bao mọi lục địa (chưa cộng biển), chưa tính thần điện */
const LE_BIEN = 1400;
const KHUNG_DAT = {
  x0: Math.min(...LUC_DIA.map((v) => v.x0)), x1: Math.max(...LUC_DIA.map((v) => v.x1)),
  y0: Math.min(...LUC_DIA.map((v) => v.y0)), y1: Math.max(...LUC_DIA.map((v) => v.y1)),
};

/** Thần điện = đỉnh đồi Acropolis (Athens, Hy Lạp), dựng khối vuông bằng tools/tao-acropolis.cjs. Sân đấu là khối đất riêng cất ở phía bắc bản đồ
 *  (không ai nhìn thấy từ ngoài, máy bay không tới được); ra vào qua cổng Propylaia của ngọn đồi đứng đúng chỗ ở Hy Lạp (`CONG_THAN`).
 *  Bờ là đa giác bậc thang THAN_VIEN (đất = trong đa giác). Đền, tượng, cột, cây là vật riêng THAN_VAT_TG: có nền chặn chân, trúng chưởng thì vỡ (thanVo). */
const THAN_CACH = 2600;
export const THAN = (() => {
  const w = THAN_RONG, h = THAN_CAO;
  const x0 = Math.round(VUON / 2 - w / 2), y0 = Math.round(KHUNG_DAT.y0 - THAN_CACH - h);
  return { x0, y0, x1: x0 + w, y1: y0 + h, w, h };
})();
const THAN_DA: [number, number][] = THAN_VIEN.map(([x, y]) => [THAN.x0 + x, THAN.y0 + y]);
/** Công trình ngang từ chừng này trở lên thì cắt thành dải dọc rộng THAN_DAI để xếp trước / sau người theo đúng mép chân xéo của nó */
const THAN_CAT = 300;
const THAN_DAI = 64;
export interface ThanVat {
  h: ThanHinh;
  /** điểm chân; khung vẽ */
  x: number; y: number; x0: number; y0: number; x1: number; y1: number;
  /** 4 góc nền trên mặt đất, theo chiều kim đồng hồ */
  nen: [number, number][];
  /** phần thân chặn chưởng: x0..x1, cao `cao` tính từ mép sau nền */
  t0: number; t1: number; cao: number;
  /** dải vẽ: x0..x1 và y xếp lớp */
  dai: { x0: number; x1: number; y: number }[];
  /** y của dải nằm trên cùng */
  cuoi: number;
}
/** Mép sau / mép trước của nền tại cột x (ngoài nền thì lấy góc gần nhất) */
export function mepNen(nen: [number, number][], x: number): { sau: number; truoc: number } {
  const xs = nen.map((p) => p[0]), q = Math.max(Math.min(...xs), Math.min(Math.max(...xs), x));
  let sau = Infinity, truoc = -Infinity;
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = nen[i]!, [bx, by] = nen[(i + 1) % 4]!;
    if (q < Math.min(ax, bx) || q > Math.max(ax, bx) || ax === bx) continue;
    const y = ay + ((by - ay) * (q - ax)) / (bx - ax);
    sau = Math.min(sau, y);
    truoc = Math.max(truoc, y);
  }
  return { sau, truoc };
}
/** Công trình / cây trên thần điện theo toạ độ thế giới */
export const THAN_VAT_TG: ThanVat[] = THAN_DAT.map(([ten, dx, dy]) => {
  const h: ThanHinh = THAN_HINH[ten], x = THAN.x0 + dx, y = THAN.y0 + dy;
  const x0 = x - h.ax * h.k, y0 = y - h.ay * h.k, x1 = x0 + h.w * h.k, y1 = y0 + h.h * h.k;
  const nen = h.chan.map(([a, b]): [number, number] => [x + a, y + b]);
  const n0 = Math.min(...nen.map((p) => p[0])), n1 = Math.max(...nen.map((p) => p[0])), sau = Math.min(...nen.map((p) => p[1])), truoc = Math.max(...nen.map((p) => p[1]));
  const dai: ThanVat['dai'] = [];
  if (n1 - n0 < THAN_CAT) dai.push({ x0, x1, y: truoc });
  else {
    const l = x0 + Math.floor((n0 - x0) / h.k) * h.k;
    if (l > x0) dai.push({ x0, x1: l, y: sau });
    for (let a = l; a < n1; a += THAN_DAI) dai.push({ x0: a, x1: Math.min(x1, a + THAN_DAI), y: mepNen(nen, a + THAN_DAI / 2).truoc });
    // Phải nền chỉ còn bóng đổ trên mặt đất: nằm dưới mọi thứ
    const r = dai[dai.length - 1]!.x1;
    if (r < x1) dai.push({ x0: r, x1, y: sau });
  }
  return { h, x, y, x0, y0, x1, y1, nen, t0: Math.min(n0, x - h.than[0]! * h.k * 0.75), t1: Math.max(n1, x + h.than[1]! * h.k * 0.75), cao: h.than[2]! * h.k + (sau - y), dai, cuoi: Math.max(...dai.map((d) => d.y)) };
});
/** Vật thần điện đã bị chưởng phá (theo chỉ số THAN_VAT_TG): Game đặt lại khi tạo ván mới */
export const thanVo: boolean[] = THAN_VAT_TG.map(() => false);
/** Chân cổng Propylaia trên thần điện (mép nam) */
export const THAN_CONG = { x: THAN.x0 + THAN_CONG_O[0], y: THAN.y0 + THAN_CONG_O[1] };
/** Chân cổng ngọn đồi Acropolis ở Hy Lạp (châu Âu): lối vào thần điện */
export const CONG_THAN = { x: DOI_ACRO.x, y: DOI_ACRO.y };
/** 6 tượng ngựa ở Mông Cổ (châu Á, đảo 0; một hàng ngang quanh 104°Đ, 46,5°B), chỉ hiện sau khi lấy ngọc 2 sao;
 *  cách nhau 540 để hai người đứng ở hai tượng xa nhất vẫn trong tầm dây buộc. Đứng vào tượng nào là chọn con ngựa đó (thứ tự theo NGUA trong dua-ngua.ts) */
export const MONG_CO = datLl('Châu Á', 104, 46.5);
export const TUONG_NGUA = [0, 1, 2, 3, 4, 5].map((i) => ({ x: MONG_CO.x + (i - 2.5) * 540, y: MONG_CO.y }));
/** Điểm nằm trong khung thần điện (nới thêm `le`) */
export const trongThan = (x: number, y: number, le = 0) => x >= THAN.x0 - le && x <= THAN.x1 + le && y >= THAN.y0 - le && y <= THAN.y1 + le;
/** Khoảng cách có dấu tới bờ thần điện (dương = trên nền đá); xa khung thì trả khoảng cách tới khung (không quá xa thật) */
function doSauThan(x: number, y: number): number {
  const dx = Math.max(THAN.x0 - x, 0, x - THAN.x1), dy = Math.max(THAN.y0 - y, 0, y - THAN.y1);
  if (dx > 400 || dy > 400) return -hyp(dx, dy);
  let m = Infinity, vao = false;
  for (let i = 0, j = THAN_DA.length - 1; i < THAN_DA.length; j = i++) {
    const [ax, ay] = THAN_DA[j]!, [bx, by] = THAN_DA[i]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) vao = !vao;
    const vx = bx - ax, vy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)));
    m = Math.min(m, hyp(x - ax - vx * t, y - ay - vy * t));
  }
  return vao ? m : -m;
}
/** Đẩy điểm chân (x, y) ra khỏi nền công trình thần điện (nới `le`): vuông góc với cạnh gần nhất nên đi men theo tường xéo được. Trả cờ bị đẩy theo từng trục */
export function raKhoiChanThan(o: { x: number; y: number }, le = 30): { cx: boolean; cy: boolean } {
  const r = { cx: false, cy: false };
  if (!trongThan(o.x, o.y)) return r;
  for (let k = 0; k < THAN_VAT_TG.length; k++) {
    const v = THAN_VAT_TG[k]!;
    if (thanVo[k] || o.x < v.x0 - le || o.x > v.x1 + le || o.y < v.y0 - le || o.y > v.y1 + le) continue;
    let gan = -Infinity, nx = 0, ny = 0;
    for (let i = 0; i < 4; i++) {
      const [ax, ay] = v.nen[i]!, [bx, by] = v.nen[(i + 1) % 4]!, l = hyp(bx - ax, by - ay);
      const px = (by - ay) / l, py = (ax - bx) / l, s = (o.x - ax) * px + (o.y - ay) * py - le;
      if (s > gan) { gan = s; nx = px; ny = py; }
    }
    if (gan >= 0) continue;
    o.x -= nx * gan;
    o.y -= ny * gan;
    if (Math.abs(nx) > 0.5) r.cx = true;
    if (Math.abs(ny) > 0.5) r.cy = true;
  }
  return r;
}

/** Mê cung bom: lăng mộ trong lòng kim tự tháp ở Ai Cập (KIM_TU_CUA), lưới MC_COT × MC_HANG ô vuông cạnh MC_O.
 *  Trên thế giới nó nằm riêng phía bắc bản đồ (cạnh thần điện), chỉ người ở trong mới thấy; ra vào bằng cách dịch chuyển qua cửa kim tự tháp.
 *  Bố cục: hành lang rộng một ô giữa các bức tường dài, đối xứng qua tâm, giữa là đại sảnh cột (MC_SANH) có quan tài.
 *  Ký hiệu ô: '#' tường / cột đá (không phá được, che bom nổ) · 'w' chum gốm (bom phá được) · '?' rương vàng bí ẩn (bom phá được, rơi vật phẩm / bẫy)
 *  · 'H' quan tài (quái chui ra) · 'S' chỗ vào (góc trên phải) · 'E' lối ra (góc dưới trái, dịch chuyển ra trước kim tự tháp) · 'D' ngọc rồng 4 sao · 'K' kim châm · 'X' bình nước · '.' nền trống. */
export const MC_O = 360;
/** Khung cố định: chỉ các ô đặc biệt, đều nằm ở cột chẵn + hàng chẵn (ô hành lang) trừ quan tài giữa sảnh; '.' là ô sinh mỗi lần vào (datLaiMeCung) */
export const MC_BO = [
  '..................S',
  '...................',
  '....H.........H....',
  '...................',
  '......K............',
  '...................',
  'D........H.........',
  '...................',
  '............X......',
  '...................',
  '....H.........H....',
  '...................',
  'E..................',
];
export const MC_COT = MC_BO[0]!.length;
export const MC_HANG = MC_BO.length;
export const MC = (() => {
  const w = MC_COT * MC_O, h = MC_HANG * MC_O;
  const x0 = THAN.x1 + 2600, y0 = THAN.y0;
  return { x0, y0, x1: x0 + w, y1: y0 + h, w, h };
})();
/** Ô hiện tại của mê cung (thùng / ô ? bị bom phá thành '.'); Game đặt lại khi tạo ván / nạp ván */
export const mcO: string[][] = MC_BO.map((r) => [...r]);
/** Đại sảnh cột giữa lăng mộ (ô i0..i1 × j0..j1) */
const MC_SANH = { i0: 6, i1: 12, j0: 4, j1: 8 };
export const oSanhMc = (i: number, j: number) => i >= MC_SANH.i0 && i <= MC_SANH.i1 && j >= MC_SANH.j0 && j <= MC_SANH.j1;
/** Tỉ lệ chum gốm · rương bí ẩn trên ô hành lang và trong đại sảnh (còn lại là nền trống) */
const MC_TI_LE = { duong: [0.4, 0.17], sanh: [0.14, 0.08] } as const;
/** Tỉ lệ bức tường còn lại được đục thêm lối thông (để ít ngõ cụt) */
const MC_TI_LE_THONG = 0.2;
/** Ô cửa vào ('S') */
export const MC_VAO = (() => { for (let j = 0; j < MC_HANG; j++) { const i = MC_BO[j]!.indexOf('S'); if (i >= 0) return { i, j }; } return { i: MC_COT - 1, j: 0 }; })();
/** Ô luôn để trống ở góc cửa vào: khối 4 × 4 ô, chỗ đứng ném bom đầu tiên */
const MC_TRONG_VAO: [number, number][] = [0, 1, 2, 3].flatMap((b) => [0, -1, -2, -3].map((a): [number, number] => [a, b]));
/** Ô (i, j) thuộc khối trống quanh cửa vào: quái không chui ra / đi vào đây */
export const oTrongVao = (i: number, j: number) => {
  const v = MC_VAO;
  return MC_TRONG_VAO.some(([a, b]) => v.i + a === i && v.j + b === j);
};
/** Sinh mê cung mới: ô cột chẵn + hàng chẵn là chỗ đứng, ô xen giữa là tường hoặc lối thông, ô cột lẻ + hàng lẻ luôn là cột / góc tường.
 *  Đục tường ngẫu nhiên theo cặp đối xứng qua tâm cho tới khi mọi chỗ nối liền nhau, rồi đục thêm vài lối; sau đó rải chum gốm / rương bí ẩn.
 *  Quan tài ('H') chắn đường nên không tính là lối đi, mỗi quan tài ngoài sảnh mở ra 2 phía và có ít nhất một ô trống cạnh bên cho quái chui ra. */
export function datLaiMeCung(rnd: () => number = Math.random): void {
  const vao = new Set(MC_TRONG_VAO.map(([a, b]) => `${MC_VAO.i + a},${MC_VAO.j + b}`));
  const doi = (i: number, j: number): [number, number] => [MC_COT - 1 - i, MC_HANG - 1 - j];
  const laVao = (i: number, j: number) => vao.has(`${i},${j}`);
  // Khoảng sân trống ở cửa vào và chỗ đối xứng với nó ở lối ra
  const laSan = (i: number, j: number) => laVao(i, j) || laVao(...doi(i, j));
  const hang = (i: number, j: number) => MC_BO[j]?.[i] === 'H';
  const tron = <T,>(ds: T[]): T[] => { for (let k = ds.length - 1; k > 0; k--) { const q = Math.floor(rnd() * (k + 1)); [ds[k], ds[q]] = [ds[q]!, ds[k]!]; } return ds; };
  for (let j = 0; j < MC_HANG; j++) {
    mcO[j] = [...MC_BO[j]!];
    for (let i = 0; i < MC_COT; i++) if (mcO[j]![i] === '.' && !laSan(i, j) && (i % 2 && j % 2 || (i + j) % 2 && !oSanhMc(i, j))) mcO[j]![i] = '#';
  }
  // Nhóm các chỗ đứng đã nối liền
  const cha = new Map<number, number>();
  const goc = (k: number): number => { let q = k; while ((cha.get(q) ?? q) !== q) q = cha.get(q)!; return q; };
  /** Hai chỗ đứng ở hai đầu ô xen giữa (i, j) */
  const dau = (i: number, j: number): [number, number][] => (i % 2 ? [[i - 1, j], [i + 1, j]] : [[i, j - 1], [i, j + 1]]);
  const noi = (i: number, j: number): boolean => {
    const [a, b] = dau(i, j).map(([x, y]) => goc(y * MC_COT + x)) as [number, number];
    if (a === b) return false;
    cha.set(a, b);
    return true;
  };
  const tuong: [number, number][] = [];
  for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
    if ((i + j) % 2 === 0 || hang(i, j) || dau(i, j).some(([x, y]) => hang(x, y))) continue;
    if (mcO[j]![i] === '#') tuong.push([i, j]);
    else noi(i, j);
  }
  const duc = (i: number, j: number) => {
    const [di, dj] = doi(i, j);
    mcO[j]![i] = mcO[dj]![di] = '.';
    noi(i, j);
    noi(di, dj);
  };
  for (const [i, j] of tron(tuong)) {
    const [a, b] = dau(i, j).map(([x, y]) => goc(y * MC_COT + x));
    if (mcO[j]![i] === '#' && a !== b) duc(i, j);
  }
  for (const [i, j] of tuong) if (mcO[j]![i] === '#' && rnd() < MC_TI_LE_THONG) duc(i, j);
  const ke = (i: number, j: number): [number, number][] => ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).map(([a, b]): [number, number] => [i + a, j + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < MC_COT && y < MC_HANG);
  const cuaHang: [number, number][] = [];
  for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
    if (!hang(i, j)) continue;
    const ds = tron(ke(i, j));
    if (!oSanhMc(i, j)) for (const [x, y] of ds.slice(0, 2)) mcO[y]![x] = '.';
    cuaHang.push(ds.find(([x, y]) => mcO[y]![x] === '.')!);
  }
  for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
    if (mcO[j]![i] !== '.' || laVao(i, j) || cuaHang.some(([x, y]) => x === i && y === j)) continue;
    const [chum, ruong] = MC_TI_LE[oSanhMc(i, j) ? 'sanh' : 'duong'], r = rnd();
    if (r < chum + ruong) mcO[j]![i] = r < chum ? 'w' : '?';
  }
}
/** Điểm nằm trong khung mê cung (nới `le`) */
export const trongMeCung = (x: number, y: number, le = 0) => x >= MC.x0 - le && x <= MC.x1 + le && y >= MC.y0 - le && y <= MC.y1 + le;
/** Ô (cột i, hàng j) chứa điểm (x, y); ngoài lưới thì trả chỉ số ngoài khoảng */
export const oCua = (x: number, y: number) => ({ i: Math.floor((x - MC.x0) / MC_O), j: Math.floor((y - MC.y0) / MC_O) });
export const tamO = (i: number, j: number) => ({ x: MC.x0 + (i + 0.5) * MC_O, y: MC.y0 + (j + 0.5) * MC_O });
/** Ký hiệu ô (i, j); ngoài lưới coi như gạch */
export const oMc = (i: number, j: number) => (i < 0 || j < 0 || i >= MC_COT || j >= MC_HANG ? '#' : mcO[j]![i]!);
/** Ô chắn đường đi (gạch, thùng, ô bí ẩn, hang) */
export const oCung = (c: string) => c === '#' || c === 'w' || c === '?' || c === 'H';
/** Tường thật của mê cung (gạch, hang): bom không nằm lên được; thùng gỗ / ô bí ẩn thì bom đáp lên được */
export const oTuongMc = (c: string) => c === '#' || c === 'H';
function doSauMeCung(x: number, y: number): number {
  const dx = Math.max(MC.x0 - x, 0, x - MC.x1), dy = Math.max(MC.y0 - y, 0, y - MC.y1);
  if (dx > 0 || dy > 0) return -hyp(dx, dy);
  return Math.min(x - MC.x0, MC.x1 - x, y - MC.y0, MC.y1 - y);
}
/** Đẩy điểm chân (x, y) ra khỏi các ô chắn của mê cung (nới `le`): ra mép gần nhất. Trả cờ bị đẩy theo từng trục */
export function raKhoiMeCung(o: { x: number; y: number }, le = 90): { cx: boolean; cy: boolean } {
  const r = { cx: false, cy: false };
  if (!trongMeCung(o.x, o.y, le)) return r;
  const { i: oi, j: oj } = oCua(o.x, o.y);
  for (let j = oj - 1; j <= oj + 1; j++) for (let i = oi - 1; i <= oi + 1; i++) {
    if (i < 0 || j < 0 || i >= MC_COT || j >= MC_HANG || !oCung(mcO[j]![i]!)) continue;
    const x0 = MC.x0 + i * MC_O - le, x1 = x0 + MC_O + 2 * le, y0 = MC.y0 + j * MC_O - le, y1 = y0 + MC_O + 2 * le;
    if (o.x <= x0 || o.x >= x1 || o.y <= y0 || o.y >= y1) continue;
    const t = o.x - x0, p = x1 - o.x, tr = o.y - y0, d = y1 - o.y;
    const m = Math.min(t, p, tr, d);
    if (m === t) { o.x = x0; r.cx = true; }
    else if (m === p) { o.x = x1; r.cx = true; }
    else if (m === tr) { o.y = y0; r.cy = true; }
    else { o.y = y1; r.cy = true; }
  }
  return r;
}

/** Giới hạn thế giới (mặt đất): mọi lục địa + thần điện + một dải biển (bội của 400) */
export const TG = {
  x0: Math.floor((KHUNG_DAT.x0 - LE_BIEN) / 400) * 400, y0: Math.floor((THAN.y0 - LE_BIEN) / 400) * 400,
  x1: Math.ceil((KHUNG_DAT.x1 + LE_BIEN) / 400) * 400, y1: Math.ceil((KHUNG_DAT.y1 + LE_BIEN) / 400) * 400,
};

// Nhiễu giá trị (value noise) có hạt giống cố định: bờ đảo lượn sóng tự nhiên, mỗi ván như nhau
const bam = (x: number, y: number) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const muot = (t: number) => t * t * (3 - 2 * t);
export function nhieu(x: number, y: number): number {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = muot(x - ix), fy = muot(y - iy);
  const a = bam(ix, iy), b = bam(ix + 1, iy), c = bam(ix, iy + 1), d = bam(ix + 1, iy + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}

// Hợp mềm hai vùng (max mềm) để chỗ dải cát nối vào đảo loe ra tự nhiên
const maxMem = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + (h * h * k) / 4;
};

/** Khoảng cách có dấu tới bờ: lục địa (nhiễu to cho bờ lượn) và đường nối (nhiễu nhỏ để không bị đứt) hợp mềm với nhau */
function doSauBo(x: number, y: number, vung: VungDat[], cum: CumDuong[]): number {
  let s = -1e9;
  for (const v of vung) s = Math.max(s, sauVung(v, x, y, s));
  if (s > -2000) s += (nhieu(x / 1100, y / 1100) - 0.5) * 360 + (nhieu(x / 380 + 20, y / 380) - 0.5) * 160;
  let noi = NUA_RONG_NOI - kcDuong(x, y, cum);
  if (noi > -2000) noi += (nhieu(x / 500 + 7, y / 500) - 0.5) * 90;
  return maxMem(s, noi, 380);
}
const doSauGoc = (x: number, y: number) => Math.max(doSauBo(x, y, LUC_DIA, CUM_DUONG), doSauThan(x, y), doSauMeCung(x, y));
/** Như doSau() nhưng trên bản đồ quả cầu (diện tích thật), chỉ để vẽ da cầu: tính thẳng, không có lưới */
const CUM_CAU = gomCum(DUONG_CAU);
export const doSauCau = (x: number, y: number) => doSauBo(x, y, CAU_DIA, CUM_CAU);

/** Lục địa Gà: bờ hình sao lượn sóng quanh tâm khung, bán kính theo hướng (cố định mỗi ván) */
const VUON_TAM = VUON / 2;
const rVuon = (g: number) => 2720 + 190 * Math.sin(2 * g + 0.7) + 170 * Math.sin(3 * g + 2.1) + 100 * Math.sin(5 * g + 4) + 45 * Math.sin(9 * g + 1);
/** Khoảng cách (gần đúng, theo hướng tâm) từ (x, y) tới bờ Lục địa Gà: dương = trên đất */
export function sauVuon(x: number, y: number): number {
  const dx = x - VUON_TAM, dy = y - VUON_TAM, d = hyp(dx, dy);
  return d < 2000 ? 2720 - d : d > 4600 ? 3200 - d : rVuon(Math.atan2(dy, dx)) - d;
}
/** Điểm nằm trên Lục địa Gà (vườn gà) */
export const trongVuon = (x: number, y: number) => sauVuon(x, y) >= 0;
/** Kéo vật vào trong Lục địa Gà, cách bờ ít nhất `le` (kéo về phía tâm); trả cờ bị kéo theo từng trục */
export function giuVuon(o: { x: number; y: number }, le: number): { cx: boolean; cy: boolean } {
  const s = sauVuon(o.x, o.y);
  if (s >= le) return { cx: false, cy: false };
  const dx = o.x - VUON_TAM, dy = o.y - VUON_TAM, d = hyp(dx, dy) || 1, k = Math.max(0, d + s - le) / d;
  o.x = VUON_TAM + dx * k;
  o.y = VUON_TAM + dy * k;
  return { cx: Math.abs(dx) >= Math.abs(dy) * 0.5, cy: Math.abs(dy) >= Math.abs(dx) * 0.5 };
}
/** Điểm ngẫu nhiên trên Lục địa Gà, cách bờ ít nhất `le` */
export function diemVuon(le: number): { x: number; y: number } {
  const g = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * (rVuon(g) - le);
  return { x: VUON_TAM + Math.cos(g) * r, y: VUON_TAM + Math.sin(g) * r };
}

// Lưới khoảng cách (nội suy song tuyến) dùng chung cho vẽ và cho lưới đi được
const O_SAU = 40;
const NX_SAU = (TG.x1 - TG.x0) / O_SAU + 1;
const NY_SAU = (TG.y1 - TG.y0) / O_SAU + 1;
let luoiSau: Float32Array | null = null;
// Vực xa: ô cách mọi bờ quá VUC_XA chỉ ghi -VUC_XA (không ai cần số thật ở đó, mọi chỗ dùng doSau chỉ xét dấu / ngưỡng nhỏ).
// Dò thô theo khối VUC_KHOI × VUC_KHOI ô: tính doSauGoc ở tâm khối, độ dốc của doSauGoc ≤ VUC_DOC (khoảng cách 1 + các lớp nhiễu)
// cộng VUC_NHAY (nhiễu bờ đảo bật / tắt ở -2000) nên tâm khối sâu hơn ngưỡng thì cả khối chắc chắn sâu hơn VUC_XA: bỏ qua cả khối.
// Phần lớn thế giới (vực quanh vòng đảo, quanh đường lên núi) là vực xa nên lưới nhanh hơn hẳn.
const VUC_XA = 1000;
const VUC_KHOI = 8;
const VUC_DOC = 3;
const VUC_NHAY = 420;
function layLuoiSau(): Float32Array {
  if (luoiSau) return luoiSau;
  const L = (luoiSau = new Float32Array(NX_SAU * NY_SAU));
  const nuaCheo = (VUC_KHOI * O_SAU * Math.SQRT2) / 2;
  const nguong = -(VUC_XA + VUC_DOC * nuaCheo + VUC_NHAY);
  for (let bj = 0; bj < NY_SAU; bj += VUC_KHOI) {
    for (let bi = 0; bi < NX_SAU; bi += VUC_KHOI) {
      const i1 = Math.min(NX_SAU, bi + VUC_KHOI), j1 = Math.min(NY_SAU, bj + VUC_KHOI);
      const xa = doSauGoc(TG.x0 + (bi + VUC_KHOI / 2) * O_SAU, TG.y0 + (bj + VUC_KHOI / 2) * O_SAU) < nguong;
      for (let j = bj; j < j1; j++) {
        for (let i = bi; i < i1; i++) {
          if (xa) { L[j * NX_SAU + i] = -VUC_XA; continue; }
          const x = TG.x0 + i * O_SAU, y = TG.y0 + j * O_SAU;
          // Cộng thêm nhiễu nhỏ (khấc bờ)
          L[j * NX_SAU + i] = Math.max(-VUC_XA, doSauGoc(x, y) + (trongThan(x, y, 400) || trongMeCung(x, y, 400) ? 0 : (nhieu(x / 130 + 50, y / 130) - 0.5) * 40));
        }
      }
    }
  }
  return L;
}

/** Khoảng cách có dấu tới bờ đảo / núi đá tại (x, y): dương = trên cát / đá, âm = dưới biển (vườn gà tính là biển) */
export function doSau(x: number, y: number): number {
  const L = layLuoiSau();
  const fx = Math.max(0, Math.min(NX_SAU - 1.001, (x - TG.x0) / O_SAU)), fy = Math.max(0, Math.min(NY_SAU - 1.001, (y - TG.y0) / O_SAU));
  const i = Math.floor(fx), j = Math.floor(fy);
  const tx = fx - i, ty = fy - j;
  const k = j * NX_SAU + i;
  const a = L[k]!, b = L[k + 1]!, c = L[k + NX_SAU]!, d = L[k + NX_SAU + 1]!;
  return (a + (b - a) * tx) * (1 - ty) + (c + (d - c) * tx) * ty;
}

// Lưới đi được: ô O_DI, đứng được khi chân cách mép nước ít nhất BIEN_DI; ô dưới nước nhớ ô đi được gần nhất
const O_DI = 40;
const NX_DI = (TG.x1 - TG.x0) / O_DI;
const NY_DI = (TG.y1 - TG.y0) / O_DI;
const BIEN_DI = 36;
let diDuoc: Uint8Array | null = null;
let ganNhat: Int32Array | null = null;
function layLuoiDi(): { di: Uint8Array; gan: Int32Array } {
  if (diDuoc && ganNhat) return { di: diDuoc, gan: ganNhat };
  const N = NX_DI * NY_DI;
  const di = new Uint8Array(N);
  const gan = new Int32Array(N).fill(-1);
  const hang = new Int32Array(N);
  let cuoi = 0;
  for (let j = 0; j < NY_DI; j++) {
    for (let i = 0; i < NX_DI; i++) {
      const k = j * NX_DI + i;
      if (doSau(TG.x0 + (i + 0.5) * O_DI, TG.y0 + (j + 0.5) * O_DI) > BIEN_DI) {
        di[k] = 1;
        gan[k] = k;
        hang[cuoi++] = k;
      }
    }
  }
  // Loang từ mọi ô đi được, mỗi ô giữ nguồn gần nhất theo khoảng cách thật (xấp xỉ biến đổi khoảng cách)
  const kc2 = (a: number, b: number) => {
    const dx = (a % NX_DI) - (b % NX_DI), dy = ((a / NX_DI) | 0) - ((b / NX_DI) | 0);
    return dx * dx + dy * dy;
  };
  for (let h = 0; h < cuoi; h++) {
    const k = hang[h]!;
    const s = gan[k]!;
    const i = k % NX_DI, j = (k / NX_DI) | 0;
    for (let dj = -1; dj <= 1; dj++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ni = i + dx, nj = j + dj;
        if ((!dx && !dj) || ni < 0 || nj < 0 || ni >= NX_DI || nj >= NY_DI) continue;
        const n = nj * NX_DI + ni;
        if (gan[n] === -1) {
          gan[n] = s;
          hang[cuoi++] = n;
        } else if (!di[n] && kc2(n, s) < kc2(n, gan[n]!)) gan[n] = s;
      }
    }
  }
  diDuoc = di;
  ganNhat = gan;
  return { di, gan };
}

/** Vật đang đứng dưới biển (hoặc trong vườn gà) thì đẩy lên ô cát gần nhất (trượt dọc bờ); trả về cờ bị đẩy theo từng trục */
export function veDat(o: { x: number; y: number }): { cx: boolean; cy: boolean } {
  const { di, gan } = layLuoiDi();
  const i = Math.max(0, Math.min(NX_DI - 1, Math.floor((o.x - TG.x0) / O_DI)));
  const j = Math.max(0, Math.min(NY_DI - 1, Math.floor((o.y - TG.y0) / O_DI)));
  const k = j * NX_DI + i;
  if (di[k]) return { cx: false, cy: false };
  const t = gan[k]!;
  if (t < 0) return { cx: false, cy: false };
  const x0 = TG.x0 + (t % NX_DI) * O_DI, y0 = TG.y0 + ((t / NX_DI) | 0) * O_DI;
  const x = Math.max(x0 + 1, Math.min(x0 + O_DI - 1, o.x));
  const y = Math.max(y0 + 1, Math.min(y0 + O_DI - 1, o.y));
  const r = { cx: x !== o.x, cy: y !== o.y };
  o.x = x;
  o.y = y;
  return r;
}

/** Lục địa Cell (0..4) gần điểm (x, y) nhất, tính theo bờ; điểm trên đường nối thuộc lục địa gần hơn */
export function daoCua(x: number, y: number): number {
  let k = 0, gan = -Infinity;
  for (let i = 0; i < SO_DAO; i++) {
    const v = sauVung(LUC_DIA[i]!, x, y, gan);
    if (v > gan) { gan = v; k = i; if (v > 0) break; }
  }
  return k;
}

/** Tính trước lưới (nặng, chỉ một lần): gọi sớm để vào ván không bị khựng */
export function chuanBiSaMac(): void {
  layLuoiDi();
}

/** Điểm ngẫu nhiên trên cát của đảo `i`, cách bờ ít nhất `cachBo` (thử nhiều lần; không được thì lấy tâm đảo) */
export function diemTrenDao(i: number, cachBo = 300): { x: number; y: number } {
  const d = DAO[i]!;
  for (let k = 0; k < 200; k++) {
    const g = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * d.r * 0.75;
    const x = d.x + Math.cos(g) * r, y = d.y + Math.sin(g) * r;
    if (doSau(x, y) > cachBo && daoCua(x, y) === i && trongVongDao(x, y, i)) return { x, y };
  }
  return { x: d.x, y: d.y };
}

/** Điểm nằm trong lục địa i (nới thêm `them`; Ai Cập không tính là vùng của Cell châu Phi): Cell không ra khỏi đây, chỉ đuổi nhân vật ở đây. VONG_LE bù phần bờ bị nhiễu đẩy ra ngoài đa giác */
const VONG_LE = 200;
const PHI = 1;
export function trongVongDao(x: number, y: number, i: number, them = 0): boolean {
  const v = LUC_DIA[i];
  return !!v && i < SO_DAO && sauVung(v, x, y, -them - VONG_LE) >= -them - VONG_LE && !(i === PHI && trongAiCap(x, y, -them));
}

// Tìm đường đi bộ trong một lục địa (vịnh, biển kín, bán đảo): lưới thô O_DUONG, loang từ ô đích, nhớ theo ô đích
const O_DUONG = 160;
const NX_DG = Math.ceil((TG.x1 - TG.x0) / O_DUONG), NY_DG = Math.ceil((TG.y1 - TG.y0) / O_DUONG);
const oDuongCua = (x: number, y: number) =>
  Math.max(0, Math.min(NY_DG - 1, Math.floor((y - TG.y0) / O_DUONG))) * NX_DG + Math.max(0, Math.min(NX_DG - 1, Math.floor((x - TG.x0) / O_DUONG)));
const tamDuongO = (k: number): [number, number] => [TG.x0 + ((k % NX_DG) + 0.5) * O_DUONG, TG.y0 + (((k / NX_DG) | 0) + 0.5) * O_DUONG];
const KE_8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const;
/** Trường khoảng cách đã loang, mới dùng nhất ở cuối (tối đa TRUONG_MAX) */
const truong: { dao: number; dich: number; kc: Map<number, number> }[] = [];
const TRUONG_MAX = 16;
function layTruong(dao: number, dich: number): Map<number, number> {
  const i = truong.findIndex((t) => t.dao === dao && t.dich === dich);
  if (i >= 0) {
    const t = truong[i]!;
    if (i < truong.length - 1) { truong.splice(i, 1); truong.push(t); }
    return t.kc;
  }
  const kc = new Map<number, number>([[dich, 0]]);
  const v = LUC_DIA[dao]!;
  // Loang theo lớp với hàng đợi theo xô (cạnh 2, chéo 3): đủ gần khoảng cách thật
  const xo: number[][] = [[dich]];
  for (let d = 0; d < xo.length; d++) {
    for (const k of xo[d] ?? []) {
      if (kc.get(k) !== d) continue;
      const kx = k % NX_DG, ky = (k / NX_DG) | 0;
      for (const [a, b] of KE_8) {
        const nx = kx + a, ny = ky + b;
        if (nx < 0 || ny < 0 || nx >= NX_DG || ny >= NY_DG) continue;
        const n = ny * NX_DG + nx, dn = d + (a && b ? 3 : 2);
        if ((kc.get(n) ?? Infinity) <= dn) continue;
        const [x, y] = tamDuongO(n);
        if (x < v.x0 - 400 || x > v.x1 + 400 || y < v.y0 - 400 || y > v.y1 + 400 || doSau(x, y) < 70) continue;
        kc.set(n, dn);
        (xo[dn] ??= []).push(n);
      }
    }
  }
  if (truong.length >= TRUONG_MAX) truong.shift();
  truong.push({ dao, dich, kc });
  return kc;
}
/** Điểm nên đi tới tiếp theo để đi bộ từ (x, y) tới (tx, ty) trong lục địa `dao`: đường thẳng toàn đất thì chính là đích, không thì vòng theo bờ */
export function buocToi(x: number, y: number, tx: number, ty: number, dao: number): { x: number; y: number } {
  const dx = tx - x, dy = ty - y, n = Math.ceil(hyp(dx, dy) / 120);
  let thang = true;
  for (let i = 1; i < n && thang; i++) if (doSau(x + (dx * i) / n, y + (dy * i) / n) < 40) thang = false;
  if (thang) return { x: tx, y: ty };
  const kc = layTruong(dao, oDuongCua(tx, ty));
  const k = oDuongCua(x, y), kx = k % NX_DG, ky = (k / NX_DG) | 0;
  let tot = kc.get(k) ?? Infinity, chon = -1;
  for (const [a, b] of KE_8) {
    const nx = kx + a, ny = ky + b;
    if (nx < 0 || ny < 0 || nx >= NX_DG || ny >= NY_DG) continue;
    const m = ny * NX_DG + nx, v = kc.get(m);
    if (v !== undefined && v < tot) { tot = v; chon = m; }
  }
  if (chon < 0) return { x: tx, y: ty };
  const [cx, cy] = tamDuongO(chon);
  return { x: cx, y: cy };
}

// ─── Loại đất từng khối vuông (chỉ để vẽ và rải cây) ───
const O_LOAI = 200;
/** Bộ tra loại đất của khối tâm (x, y) cho một bản đồ (các vùng `vung`, độ sâu `sauBo`, khung `g`; người gọi đã có độ sâu thì truyền vào `sau`): ranh giới các vùng lấm tấm khối vuông,
 *  sát bờ là bãi cát (xứ lạnh thì băng ra tận bờ) */
function taoLoaiDat(vung: VungDat[], sauBo: (x: number, y: number) => number, g: { x0: number; y0: number; x1: number }): (x: number, y: number, sau?: number) => Dat {
  const nx = Math.ceil((g.x1 - g.x0) / O_LOAI) + 1, o = new Map<number, Dat>();
  /** Theo vùng khí hậu của khối đất gần nhất (nhớ theo ô O_LOAI) */
  const loaiVung = (x: number, y: number): Dat => {
    const i = Math.round((x - g.x0) / O_LOAI), j = Math.round((y - g.y0) / O_LOAI), k = j * nx + i;
    let v = o.get(k);
    if (!v) {
      const cx = g.x0 + i * O_LOAI, cy = g.y0 + j * O_LOAI;
      let gan = -Infinity, d = vung[0]!;
      for (const u of vung) { const s = sauVung(u, cx, cy, gan); if (s > gan) { gan = s; d = u; } }
      o.set(k, (v = datTai(d, cx, cy)));
    }
    return v;
  };
  return (x, y, sauSan) => {
    const vuon = sauVuon(x, y);
    const lech = (nhieu(x / 190, y / 190) - 0.5) * 420, lech2 = (nhieu(x / 190 + 40, y / 190 + 9) - 0.5) * 420;
    const v = vuon >= 0 ? 'vuon' : loaiVung(x + lech, y + lech2);
    const sau = vuon >= 0 ? vuon : sauSan ?? sauBo(x, y);
    return !LANH[v] && sau < 90 + nhieu(x / 260 + 3, y / 260) * 130 ? 'bien' : v;
  };
}
const LANH: Partial<Record<Dat, true>> = { tuyet: true, bang: true };
/** Loại đất trên mặt đất, và trên bản đồ quả cầu */
export const loaiDat = taoLoaiDat(LUC_DIA, doSau, TG);
export const loaiDatCau = taoLoaiDat(CAU_DIA, doSauCau, CAU);

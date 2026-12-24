// Bản đồ thế giới mở hình Trái Đất: vườn gà (map đồng cỏ, 0..VUON, có tường gạch) là đảo giữa Đại Tây Dương; quanh nó là các lục địa
// (đa giác ở trai-dat.ts) nối nhau bằng eo đất / đường đảo: Á (0) → Phi (1) → Nam Mỹ (2) → Bắc Mỹ (3) → Âu (4) → Á, châu Úc (NUI) nối từ Đông Nam Á.
// Vườn gà không nối với đâu. Chỉ có dữ liệu / logic (không đụng canvas): `doSau()` = khoảng cách có dấu tới bờ (dương = đất, âm = biển, đơn vị thế giới),
// lưới đi được để đẩy vật đang đứng dưới nước lên bờ gần nhất (`veDat()`). Phần vẽ nằm trong ve-canvas.ts.

import { hyp } from './toan';
import { THAN_ANH_H, THAN_ANH_W, THAN_VIEN } from './than-dien-vien';
import { THAN_VAT } from './than-dien-vat';
import { DUONG_NOI, LUC_DIA, sauVung, tamVung, UC } from './trai-dat';

export type LoaiBanDo = 'co' | 'sa';

/** Cỡ vườn gà (= map đồng cỏ), đặt ở 0..VUON */
const VUON = 6400;

/** 5 "đảo" Cell = 5 lục địa đầu của LUC_DIA: tâm (điểm trong đất xa bờ), bán kính tương đương √(diện tích / π) */
export const DAO: { x: number; y: number; r: number }[] = LUC_DIA.slice(0, 5).map(tamVung);
export const SO_DAO = DAO.length;
/** Nửa bề rộng đường đất nối các lục địa */
const NUA_RONG_NOI = 260;

/** Châu Úc ("núi đá" trong code: map của bóng ma Goku): tâm và nửa bề rộng / cao dùng để đặt vật */
export const NUI = (() => {
  const v = LUC_DIA[UC]!, t = tamVung(v);
  return { x: t.x, y: t.y, rx: (v.x1 - v.x0) / 2, ry: (v.y1 - v.y0) / 2 };
})();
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
const CUM_DUONG: CumDuong[] = DUONG_NOI.flatMap((d) => {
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
/** Khoảng cách từ (x, y) tới giữa đường nối gần nhất (xa mọi cụm thì trả số lớn) */
function kcDuong(x: number, y: number): number {
  let m = 1e9;
  for (const c of CUM_DUONG) {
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
export const DAO_ST = { x: 20500, y: 13300, canh: 6400, vao: 1500, cam: 4200, chan: 3300 };
/** (x, y) nằm trong vùng an toàn quanh Đảo Sinh Tồn */
export const trongVungSt = (x: number, y: number) => hyp(x - DAO_ST.x, y - DAO_ST.y) < DAO_ST.cam;

/** Khung bao mọi lục địa (chưa cộng biển), chưa tính thần điện */
const LE_BIEN = 1400;
const KHUNG_DAT = {
  x0: Math.min(...LUC_DIA.map((v) => v.x0)), y0: Math.min(...LUC_DIA.map((v) => v.y0)),
  x1: Math.max(...LUC_DIA.map((v) => v.x1)), y1: Math.max(...LUC_DIA.map((v) => v.y1)),
};

/** Thần điện: khối đất nổi ở Bắc Cực (phía bắc Greenland) (ảnh than_dien.png cắt từ ảnh người dùng gửi, tools/tao-than-dien.py),
 *  mỗi điểm ảnh = THAN_TL đơn vị thế giới (9: khung 6480 × 4320 ≈ 0,68 diện tích vườn gà). Không nối với đâu: vào bằng cổng dịch chuyển giữa châu Âu (hoặc máy bay).
 *  Bờ là đa giác bậc thang THAN_VIEN (đất = trong đa giác). Cây cối / vật dụng là vật riêng THAN_VAT (tools/tao-vat-than-dien.py):
 *  mỗi vật có vật cản riêng, trúng chưởng thì biến mất (thanVo), chỉ còn nền gạch. */
export const THAN_TL = 9;
const THAN_CACH = 2600;
export const THAN = (() => {
  const w = THAN_ANH_W * THAN_TL, h = THAN_ANH_H * THAN_TL;
  const x0 = Math.round(VUON / 2 - w / 2), y0 = Math.round(KHUNG_DAT.y0 - THAN_CACH - h);
  return { x0, y0, x1: x0 + w, y1: y0 + h, w, h };
})();
const THAN_DA: [number, number][] = THAN_VIEN.map(([x, y]) => [THAN.x0 + x * THAN_TL, THAN.y0 + y * THAN_TL]);
/** Cây cối / vật dụng thần điện theo toạ độ thế giới: khung vẽ (cũng là hộp trúng chưởng) và vật cản */
export const THAN_VAT_TG = THAN_VAT.map((v) => ({
  ...v,
  x0: THAN.x0 + v.x * THAN_TL, y0: THAN.y0 + v.y * THAN_TL, x1: THAN.x0 + (v.x + v.w) * THAN_TL, y1: THAN.y0 + (v.y + v.h) * THAN_TL,
  chanTg: v.chan.map(([x0, y0, x1, y1]) => ({ x0: THAN.x0 + x0 * THAN_TL, y0: THAN.y0 + y0 * THAN_TL, x1: THAN.x0 + x1 * THAN_TL, y1: THAN.y0 + y1 * THAN_TL })),
}));
/** Vật thần điện đã bị chưởng phá (theo chỉ số THAN_VAT): Game đặt lại khi tạo ván mới / nạp ván lưu */
export const thanVo: boolean[] = THAN_VAT.map(() => false);
/** Cổng dịch chuyển trên thần điện: sân dưới, giữa hai hàng cọ gần mép nam (điểm ảnh 360, 420), xa bậc thềm điện thờ */
export const THAN_CONG = { x: THAN.x0 + 360 * THAN_TL, y: THAN.y0 + 420 * THAN_TL };
/** 6 tượng rồng trên đảo 0 (đảo Cell đỏ giữ ngọc 2 sao): một hàng ngang phía nam chỗ Cell ngồi (0,4 bán kính đảo, cát sâu ≥ 2000),
 *  cách nhau 540 để hai người đứng ở hai tượng xa nhất vẫn trong tầm dây buộc; chỉ hiện sau khi lấy ngọc 2 sao.
 * Đứng vào tượng nào là nhập vào rồng đó (thứ tự theo RONG trong dua-rong.ts) */
export const TUONG_RONG = [0, 1, 2, 3, 4, 5].map((i) => ({ x: DAO[0]!.x + (i - 2.5) * 540, y: DAO[0]!.y + DAO[0]!.r * 0.4 }));
/** Đường viền thần điện (toạ độ thế giới) để bộ vẽ dựng vách đá */
export const THAN_DA_GIAC = THAN_DA;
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
/** Đẩy điểm chân (x, y) ra khỏi vật cản thần điện (nới `le`): ra mép gần nhất. Trả cờ bị đẩy theo từng trục */
export function raKhoiChanThan(o: { x: number; y: number }, le = 30): { cx: boolean; cy: boolean } {
  const r = { cx: false, cy: false };
  if (!trongThan(o.x, o.y)) return r;
  for (let k = 0; k < THAN_VAT_TG.length; k++) for (const c of thanVo[k] ? [] : THAN_VAT_TG[k]!.chanTg) {
    if (o.x <= c.x0 - le || o.x >= c.x1 + le || o.y <= c.y0 - le || o.y >= c.y1 + le) continue;
    const t = o.x - (c.x0 - le), p = c.x1 + le - o.x, tr = o.y - (c.y0 - le), d = c.y1 + le - o.y;
    const m = Math.min(t, p, tr, d);
    if (m === t) { o.x = c.x0 - le; r.cx = true; }
    else if (m === p) { o.x = c.x1 + le; r.cx = true; }
    else if (m === tr) { o.y = c.y0 - le; r.cy = true; }
    else { o.y = c.y1 + le; r.cy = true; }
  }
  return r;
}

/** Mê cung bom: khối đất nổi giữa Nam Đại Tây Dương, phía tây châu Phi (đảo 1, 3 Cell), lưới MC_COT × MC_HANG ô vuông cạnh MC_O.
 *  Nối với đảo 1 bằng một đường hầm đi bộ thẳng (MC_HAM, nửa bề rộng MC_HAM_RONG) cắm vào ô vào mê cung (hàng MC_VAO_HANG, mép đông).
 *  Ký hiệu ô (MC_BO): '#' gạch (không phá được, che bom nổ) · 'w' thùng gỗ (bom phá được) · '?' ô bí ẩn (bom phá được, rơi vật phẩm / bẫy)
 *  · 'H' hang quái · 'S' chỗ vào (cửa đường hầm, góc trên phải) · 'E' lối ra (góc dưới trái, dịch chuyển về đảo 1) · 'D' ngọc rồng 4 sao (cuối mê cung) · 'K' kiếm · 'X' xô nước · '.' nền trống. */
export const MC_O = 360;
/** Khung cố định: chỉ các ô đặc biệt (cửa vào, ngọc, kiếm, xô nước, 5 hang); '.' là ô sinh ngẫu nhiên mỗi ván (datLaiMeCung) */
export const MC_BO = [
  '..................S',
  '...................',
  '....H.........H....',
  '...................',
  '......K............',
  '...................',
  'D.........H........',
  '............X......',
  '...................',
  '...................',
  '......H.....H......',
  '...................',
  'E..................',
];
export const MC_COT = MC_BO[0]!.length;
export const MC_HANG = MC_BO.length;
/** Hàng có cửa vào (mép đông, hàng trên cùng) */
const MC_VAO_HANG = 0;
const MC_HAM_RONG = 210;
/** Đường hầm: y cố định (bờ tây nam châu Phi, x bờ ≈ 12200), cửa hầm nằm trong đất MC_HAM_X1, mê cung cách bờ ~2400 biển */
const MC_HAM_Y = 11150;
const MC_HAM_X1 = 13400;
export const MC = (() => {
  const w = MC_COT * MC_O, h = MC_HANG * MC_O;
  const x1 = 9800, y0 = Math.round(MC_HAM_Y - (MC_VAO_HANG + 0.5) * MC_O);
  return { x0: x1 - w, y0, x1, y1: y0 + h, w, h };
})();
/** Đường hầm: đoạn thẳng ngang từ trong châu Phi (x1) tới mép đông mê cung (x0), giữa hàng cửa vào */
export const MC_HAM = { x0: MC.x1 - 20, x1: MC_HAM_X1, y: MC_HAM_Y, r: MC_HAM_RONG };
/** Ô hiện tại của mê cung (thùng / ô ? bị bom phá thành '.'); Game đặt lại khi tạo ván / nạp ván (không lưu ván) */
export const mcO: string[][] = MC_BO.map((r) => [...r]);
/** Tỉ lệ ô ngẫu nhiên: gạch · thùng gỗ · ô bí ẩn (còn lại là nền trống) */
const MC_TI_LE_GACH = 0.3;
const MC_TI_LE_THUNG = 0.32;
const MC_TI_LE_BI_AN = 0.09;
/** Ô luôn để trống ở góc cửa vào: khối 4 × 4 ô (cửa vào ở góc trên phải), chỗ đứng ném bom đầu tiên */
/** Ô cửa vào ('S') */
const MC_VAO = (() => { for (let j = 0; j < MC_HANG; j++) { const i = MC_BO[j]!.indexOf('S'); if (i >= 0) return { i, j }; } return { i: MC_COT - 1, j: 0 }; })();
const MC_TRONG_VAO: [number, number][] = [0, 1, 2, 3].flatMap((b) => [0, -1, -2, -3].map((a): [number, number] => [a, b]));
/** Ô (i, j) thuộc khối trống quanh cửa vào: quái không chui ra / đi vào đây */
export const oTrongVao = (i: number, j: number) => {
  const v = MC_VAO;
  return MC_TRONG_VAO.some(([a, b]) => v.i + a === i && v.j + b === j);
};
/** Sinh mê cung mới (mỗi ván): ô '.' của MC_BO rải ngẫu nhiên gạch / thùng gỗ / ô bí ẩn / nền trống, không có khối gạch 2 × 2;
 *  rồi đập bớt gạch (thành thùng gỗ) cho tới khi mọi ô không phải gạch đều tới được từ cửa vào (thùng / ô bí ẩn phá được bằng bom),
 *  mỗi hang có ít nhất một ô trống cạnh bên cho quái chui ra. */
export function datLaiMeCung(rnd: () => number = Math.random): void {
  const vao = MC_VAO;
  const trongVao = new Set(MC_TRONG_VAO.map(([a, b]) => `${vao.i + a},${vao.j + b}`));
  const gach = (i: number, j: number) => i >= 0 && j >= 0 && i < MC_COT && j < MC_HANG && mcO[j]![i] === '#';
  for (let j = 0; j < MC_HANG; j++) {
    mcO[j] = [...MC_BO[j]!];
    for (let i = 0; i < MC_COT; i++) {
      if (MC_BO[j]![i] !== '.' || trongVao.has(`${i},${j}`)) continue;
      const r = rnd();
      let c = r < MC_TI_LE_GACH ? '#' : r < MC_TI_LE_GACH + MC_TI_LE_THUNG ? 'w' : r < MC_TI_LE_GACH + MC_TI_LE_THUNG + MC_TI_LE_BI_AN ? '?' : '.';
      // Không để khối gạch 2 × 2 (ô (i, j) là góc dưới phải của khối)
      if (c === '#' && gach(i - 1, j) && gach(i, j - 1) && gach(i - 1, j - 1)) c = 'w';
      mcO[j]![i] = c;
    }
  }
  const KE = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
  const ke = (i: number, j: number) => KE.map(([a, b]) => ({ i: i + a, j: j + b })).filter((o) => o.i >= 0 && o.j >= 0 && o.i < MC_COT && o.j < MC_HANG);
  // Hang: ít nhất một ô trống cạnh bên
  for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
    if (mcO[j]![i] !== 'H') continue;
    const ds = ke(i, j);
    if (ds.some((o) => mcO[o.j]![o.i] === '.')) continue;
    const cho = ds.filter((q) => MC_BO[q.j]![q.i] === '.');
    const o = cho[Math.floor(rnd() * cho.length)];
    if (o) mcO[o.j]![o.i] = '.';
  }
  // Nối liền: loang từ cửa vào qua mọi ô không phải gạch / hang; còn ô chưa tới thì đập một viên gạch giáp vùng đã tới
  const diQua = (c: string) => c !== '#' && c !== 'H';
  for (let lan = 0; lan < MC_COT * MC_HANG; lan++) {
    const toi = new Set<string>([`${vao.i},${vao.j}`]);
    const hang = [vao];
    while (hang.length) {
      const o = hang.pop()!;
      for (const q of ke(o.i, o.j)) {
        const k = `${q.i},${q.j}`;
        if (toi.has(k) || !diQua(mcO[q.j]![q.i]!)) continue;
        toi.add(k);
        hang.push(q);
      }
    }
    const chua: { i: number; j: number }[] = [];
    for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) if (diQua(mcO[j]![i]!) && !toi.has(`${i},${j}`)) chua.push({ i, j });
    // Hang cũng phải giáp vùng đã tới
    for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) if (mcO[j]![i] === 'H' && !ke(i, j).some((q) => toi.has(`${q.i},${q.j}`))) chua.push({ i, j });
    if (!chua.length) return;
    const chuaSet = new Set(chua.map((o) => `${o.i},${o.j}`));
    const giap: { i: number; j: number }[] = [];
    const giapCa: { i: number; j: number }[] = [];
    for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
      if (mcO[j]![i] !== '#') continue;
      const ds = ke(i, j);
      if (!ds.some((q) => toi.has(`${q.i},${q.j}`))) continue;
      giap.push({ i, j });
      if (ds.some((q) => chuaSet.has(`${q.i},${q.j}`))) giapCa.push({ i, j });
    }
    const ds = giapCa.length ? giapCa : giap;
    if (!ds.length) return;
    const o = ds[Math.floor(rnd() * ds.length)]!;
    mcO[o.j]![o.i] = 'w';
  }
}
/** Điểm nằm trong khung mê cung (nới `le`) */
export const trongMeCung = (x: number, y: number, le = 0) => x >= MC.x0 - le && x <= MC.x1 + le && y >= MC.y0 - le && y <= MC.y1 + le;
/** Điểm nằm trên đường hầm (phần nối từ đảo 1 tới mê cung, nới `le`) */
export const trongHam = (x: number, y: number, le = 0) => x >= MC_HAM.x0 - le && x <= MC_HAM.x1 + le && Math.abs(y - MC_HAM.y) <= MC_HAM.r + le;
let hamBoCache: number | null = null;
/** x nơi đường hầm ra khỏi đảo 1 (bờ thật: dò doSau ngay ngoài hai mép hầm từ cửa hầm về phía tây); cần lưới `chuanBiSaMac()` đã tính */
export function hamBo(): number {
  if (hamBoCache !== null) return hamBoCache;
  const H = MC_HAM, dy = H.r + 120;
  let x = H.x1;
  while (x > MC.x1 && (doSau(x, H.y - dy) > 0 || doSau(x, H.y + dy) > 0)) x -= 20;
  return (hamBoCache = x);
}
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
function doSauHam(x: number, y: number): number {
  const cx = Math.max(MC_HAM.x0, Math.min(MC_HAM.x1, x));
  return MC_HAM.r - hyp(x - cx, y - MC_HAM.y);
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

/** Giới hạn thế giới: mọi lục địa + thần điện + một dải biển (bội của 400) */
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
function doSauGoc(x: number, y: number): number {
  let s = -1e9;
  for (const v of LUC_DIA) s = Math.max(s, sauVung(v, x, y, s));
  if (s > -2000) s += (nhieu(x / 1100, y / 1100) - 0.5) * 360 + (nhieu(x / 380 + 20, y / 380) - 0.5) * 160;
  let noi = NUA_RONG_NOI - kcDuong(x, y);
  if (noi > -2000) noi += (nhieu(x / 500 + 7, y / 500) - 0.5) * 90;
  return Math.max(maxMem(s, noi, 380), doSauThan(x, y), doSauMeCung(x, y), doSauHam(x, y));
}

/** Điểm nằm trong vườn gà (kể cả tường) */
export const trongVuon = (x: number, y: number) => x >= 0 && y >= 0 && x <= VUON && y <= VUON;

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
    if (doSau(x, y) > cachBo && daoCua(x, y) === i) return { x, y };
  }
  return { x: d.x, y: d.y };
}

/** Đường bờ đảo (mức doSau = 0) dạng các vòng khép kín [x0, y0, x1, y1, …], tính một lần bằng marching squares trên lưới
 *  khoảng cách rồi lược bớt điểm (sai lệch ≤ LUOC). Bộ vẽ dựng Path2D một lần từ đây rồi chỉ fill / stroke: rẻ hơn hẳn dựng ảnh mảnh. */
const LUOC = 6;
let duongBoCache: number[][] | null = null;
export function duongBo(): number[][] {
  if (duongBoCache) return duongBoCache;
  const L = layLuoiSau();
  const NX = NX_SAU, NY = NY_SAU;
  // Điểm cắt trên cạnh: cạnh ngang (i,j)-(i+1,j) khoá 2·k, cạnh dọc (i,j)-(i,j+1) khoá 2·k+1
  const diem = new Map<number, [number, number]>();
  const cat = (khoa: number): number => {
    if (!diem.has(khoa)) {
      const k = khoa >> 1, i = k % NX, j = (k - i) / NX;
      const a = L[k]!, b = (khoa & 1) ? L[k + NX]! : L[k + 1]!;
      const t = a / (a - b);
      diem.set(khoa, (khoa & 1) ? [TG.x0 + i * O_SAU, TG.y0 + (j + t) * O_SAU] : [TG.x0 + (i + t) * O_SAU, TG.y0 + j * O_SAU]);
    }
    return khoa;
  };
  // Mỗi đoạn đi từ điểm vào tới điểm ra, đất bên tay trái (hướng nhất quán nên các vòng tự nối)
  const tiep = new Map<number, number>();
  for (let j = 0; j < NY - 1; j++) {
    for (let i = 0; i < NX - 1; i++) {
      const k = j * NX + i;
      const a = L[k]! >= 0, b = L[k + 1]! >= 0, c = L[k + NX + 1]! >= 0, d = L[k + NX]! >= 0;
      const ma = (a ? 1 : 0) | (b ? 2 : 0) | (c ? 4 : 0) | (d ? 8 : 0);
      if (ma === 0 || ma === 15) continue;
      const T = 2 * k, R = 2 * (k + 1) + 1, B = 2 * (k + NX), Lf = 2 * k + 1;
      const noi = (u: number, v: number) => tiep.set(cat(u), cat(v));
      switch (ma) {
        case 1: noi(Lf, T); break;
        case 2: noi(T, R); break;
        case 3: noi(Lf, R); break;
        case 4: noi(R, B); break;
        case 5: noi(Lf, T); noi(R, B); break;
        case 6: noi(T, B); break;
        case 7: noi(Lf, B); break;
        case 8: noi(B, Lf); break;
        case 9: noi(B, T); break;
        case 10: noi(T, R); noi(B, Lf); break;
        case 11: noi(B, R); break;
        case 12: noi(R, Lf); break;
        case 13: noi(R, T); break;
        case 14: noi(T, Lf); break;
      }
    }
  }
  const vong: number[][] = [];
  const daDi = new Set<number>();
  for (const dau of tiep.keys()) {
    if (daDi.has(dau)) continue;
    const pts: [number, number][] = [];
    let k: number | undefined = dau;
    while (k !== undefined && !daDi.has(k)) {
      daDi.add(k);
      pts.push(diem.get(k)!);
      k = tiep.get(k);
    }
    if (pts.length < 8) continue;
    vong.push(luocDiem(pts));
  }
  duongBoCache = vong;
  return vong;
}

/** Lược điểm thừa (Douglas–Peucker) của một vòng khép kín */
function luocDiem(p: [number, number][]): number[] {
  const giu = new Uint8Array(p.length);
  const xet = (a: number, b: number) => {
    const st: [number, number][] = [[a, b]];
    while (st.length) {
      const [u, v] = st.pop()!;
      const [ax, ay] = p[u]!, [bx, by] = p[v]!;
      const dx = bx - ax, dy = by - ay, l = hyp(dx, dy) || 1;
      let xa = -1, xk = LUOC;
      for (let i = u + 1; i < v; i++) {
        const e = Math.abs((p[i]![0] - ax) * dy - (p[i]![1] - ay) * dx) / l;
        if (e > xk) { xk = e; xa = i; }
      }
      if (xa >= 0) { giu[xa] = 1; st.push([u, xa], [xa, v]); }
    }
  };
  const giua = p.length >> 1;
  giu[0] = giu[giua] = 1;
  xet(0, giua);
  // Nửa sau: nối về điểm đầu
  p.push(p[0]!);
  xet(giua, p.length - 1);
  p.pop();
  const kq: number[] = [];
  p.forEach((q, i) => { if (giu[i]) kq.push(q[0], q[1]); });
  return kq;
}

/** Điểm nằm trong lục địa i (nới thêm `them`): Cell không ra khỏi đây, chỉ đuổi nhân vật ở đây. VONG_LE bù phần bờ bị nhiễu đẩy ra ngoài đa giác */
const VONG_LE = 200;
export function trongVongDao(x: number, y: number, i: number, them = 0): boolean {
  const v = LUC_DIA[i];
  return !!v && i < SO_DAO && sauVung(v, x, y, -them - VONG_LE) >= -them - VONG_LE;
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

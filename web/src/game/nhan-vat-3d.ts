// Nhân vật 3D riêng của game (Cua Giáp 3 màu, Cú Thần, Ma Gương, Vua Gà): lưới dựng sẵn bằng tools/tao-nhan-vat-3d.cjs, mỗi con gồm thân + tay + chân bên trái
// (bên phải là hình soi gương), 2 mức chi tiết. File này đọc lưới và tính chỗ đặt từng phần theo dáng (DangNguoi); May3D (ve-3d.ts) nạp lên GPU và vẽ.
// Dùng cho quái Đảo Sinh Tồn và kỵ sĩ máy ở map đua ngựa (Mabu / Zinbu vẫn là người khối vuông trong ve-khoi.ts).
import type { DangNguoi, Truc, V3 } from './ve-khoi';

export type TenNv3 = 'cuaDo' | 'cuaXanh' | 'cuaTim' | 'cuThan' | 'maGuong' | 'vuaGa';
interface DlNv { luoi: string; /** đơn vị thế giới mỗi đơn vị lưới */ k: number; /** màu mai (chỉ Cua Giáp) */ vo?: V3; /** vai, hông: [ra bên, cao, ra trước] */ vai: V3; hong: V3; /** tay phải nhỏ hơn tay trái (càng cua) */ tayPhai: number; /** dáng tay lúc buông */ xoe: number; /** quãng từ vai tới chỗ cầm súng */ tam: number }
const CUA: DlNv = { luoi: 'cua', k: 59, vai: [0.66, 1.08, 0.05], hong: [0.24, 0.58, 0], tayPhai: 0.74, xoe: 0.12, tam: 0.6 };
const DL: Record<TenNv3, DlNv> = {
  cuaDo: CUA,
  cuaXanh: { ...CUA, vo: [0.16, 0.55, 0.95] },
  cuaTim: { ...CUA, vo: [0.62, 0.32, 0.9] },
  cuThan: { luoi: 'cu', k: 53, vai: [0.47, 1.3, -0.03], hong: [0.22, 0.5, 0], tayPhai: 1, xoe: 0.1, tam: 0.62 },
  maGuong: { luoi: 'guong', k: 53, vai: [0.3, 1.2, 0], hong: [0, 0.6, 0], tayPhai: 1, xoe: 0.18, tam: 0.62 },
  vuaGa: { luoi: 'ga', k: 53, vai: [0.52, 1.12, 0.06], hong: [0.25, 0.42, 0], tayPhai: 1, xoe: 0.08, tam: 0.5 },
};
export const laNv3 = (ten: string): ten is TenNv3 => ten in DL;

/** Lưới một phần: chỗ đỉnh (16 byte mỗi đỉnh) và chỉ số [byte đầu, số chỉ số] của mức gần / xa trong tệp */
export interface PhanLuoi { v: number; sv: number; i: [number, number][] }
let tep: { byte: ArrayBuffer; goc: number; phan: Map<string, PhanLuoi> } | null = null;
let dangTai = false;
/** Tệp lưới; chưa tải xong thì null (gọi lần đầu là bắt đầu tải) */
export function tepNv3(): typeof tep {
  if (!tep && !dangTai) {
    dangTai = true;
    fetch('assets/game/nhan-vat-3d.bin').then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); }).then((byte) => {
      const n = new DataView(byte).getUint32(0, true), ds = JSON.parse(new TextDecoder().decode(new Uint8Array(byte, 4, n))) as (PhanLuoi & { ten: string; phan: number })[];
      tep = { byte, goc: 4 + n, phan: new Map(ds.map((p) => [p.ten + p.phan, p])) };
    }).catch((e) => { console.error('Không tải được nhân vật 3D', e); setTimeout(() => { dangTai = false; }, 3000); });
  }
  return tep;
}

/** Một phần chờ vẽ: m = 3 cột (trục x, y, z của lưới trong thế giới, đã nhân tỉ lệ), o = gốc */
export interface VeNv { luoi: string; m: number[]; o: V3; vo: V3 | null; nhay: boolean }

/** Đặt một nhân vật: chân ở (x, y, z) theo trục tr; cuoi = đang cưỡi ngựa (gốc là mặt yên, tay cầm cương, chân kẹp hai bên) */
export function datNv3(ra: VeNv[], ten: TenNv3, d: DangNguoi, tr: Truc, x: number, y: number, z: number, tl = 1, cuoi = false): void {
  const dl = DL[ten], K = dl.k * tl, { f, r, u } = tr, nhip = d.chay ? Math.sin(d.t * 11) : 0, ma = ten === 'maGuong';
  const ngoi = d.tu === 'ngoi', nay = cuoi ? -dl.hong[1] * K + 4 : (d.chay ? Math.abs(Math.cos(d.t * 11)) * 4.5 : Math.sin(d.t * 2.4)) + (ngoi ? -30 : 0) + (ma && !ngoi ? 7 + 4 * Math.sin(d.t * 3) : 0);
  // Phần có khớp ở (a trước, b phải, c cao), gập tới v quanh khớp, xoe = dang ra ngoài, vao = xoay vào giữa; ben = 1 phải (soi gương), -1 trái
  const dat = (so: number, khop: V3, ben: number, v: number, xoe: number, vao: number, co: number, len: number): void => {
    const cv = Math.cos(v), sv = Math.sin(v), cx = Math.cos(xoe), sx = Math.sin(xoe), cn = Math.cos(vao), sn = Math.sin(vao);
    // Véc-tơ lưới (ngoài, cao, trước) → (trước, ngoài, cao): dang quanh trục trước, gập quanh trục ngang, xoay vào quanh trục đứng
    const q = (n: number, h: number, t: number): V3 => {
      const n1 = n * cx - h * sx, h1 = h * cx + n * sx, a = t * cv - h1 * sv, c = t * sv + h1 * cv;
      return [a * cn + n1 * sn, n1 * cn - a * sn, c];
    };
    const tg = (p: V3): V3 => [f[0] * p[0] + r[0] * p[1] * ben + u[0] * p[2], f[1] * p[0] + r[1] * p[1] * ben + u[1] * p[2], f[2] * p[0] + r[2] * p[1] * ben + u[2] * p[2]];
    const e = K * co, X = tg(q(e, 0, 0)), Y = tg(q(0, e, 0)), Z = tg(q(0, 0, e)), g = tg([khop[2] * K, khop[0] * K, khop[1] * K + len]);
    ra.push({
      luoi: dl.luoi + so, m: [...X, ...Y, ...Z], vo: dl.vo ?? null, nhay: d.nhay,
      o: [x + g[0] - X[0] * khop[0] - Y[0] * khop[1] - Z[0] * khop[2], y + g[1] - X[1] * khop[0] - Y[1] * khop[1] - Z[1] * khop[2], z + g[2] - X[2] * khop[0] - Y[2] * khop[1] - Z[2] * khop[2]],
    });
  };
  dat(0, [0, 0, 0], -1, 0, 0, 0, 1, nay);
  const sung = !!d.sung && d.tu !== 'du';
  for (const b of [1, -1]) {
    let v = -nhip * b * 0.7 + 0.06, xoe = dl.xoe, vao = 0;
    if (d.tu === 'du') { v = 2.75; xoe = 0.25; }
    else if (d.nem && b > 0) v = 2.5;
    else if (sung) { v = 1.45; xoe = 0; vao = 0.62; }
    else if (d.dam > 0 && b > 0) { v = 1.6; vao = 0.3; }
    else if (cuoi) { v = 0.95 + 0.12 * Math.sin(d.t * 11); vao = 0.4; }
    dat(1, dl.vai, b, v, xoe, vao, b > 0 ? dl.tayPhai : 1, nay);
    // Ngồi xe thì chân khuất trong thùng xe
    if (!ma && !ngoi) dat(2, dl.hong, b, cuoi ? 0.45 : d.tu === 'du' ? 0.35 * b : nhip * b * 0.75, cuoi ? 0.75 : 0, 0, 1, cuoi ? nay : 0);
  }
}
/** Chỗ tay cầm súng [trước, phải, cao] của nhân vật (đơn vị thế giới) */
export function taySung3(ten: TenNv3, d: DangNguoi): V3 {
  const dl = DL[ten];
  return [dl.tam * dl.k, 6, dl.vai[1] * dl.k + 5 + (d.tu === 'ngoi' ? -30 : 0)];
}

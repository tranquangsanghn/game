// Mô hình khối vuông (kiểu voxel) cho Đảo Sinh Tồn: gạch lát 16 điểm ảnh / khối tự sinh bằng code (không có file ảnh), nhân vật / súng / xe /
// máy bay / dù là danh sách hộp 3D xoay được (hop*()). Bộ vẽ 3D góc nhìn thứ nhất (ve-the-gioi-st.ts) dùng danh sách hộp + gạch này;
// các hàm ve*() ở đây vẽ cùng mô hình bằng Canvas 2D (phép chiếu song song) cho HUD: chân dung, biểu tượng đồ, máy bay trên bản đồ nhỏ.
// Không biết gì về trận đấu. Xem mục "Nguyên tắc Đảo Sinh Tồn" trong CLAUDE.md.
import type { LoaiBot, LoaiSung } from './sinh-ton';

type Ctx = CanvasRenderingContext2D;
/** Số điểm ảnh mỗi khối (khối = 60 đơn vị thế giới) và số đơn vị thế giới mỗi điểm ảnh */
export const PX = 16;
export const DV = 60 / PX;

const canvas = (w: number, h: number): [HTMLCanvasElement, Ctx] => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  const g = c.getContext('2d')!;
  g.imageSmoothingEnabled = false;
  return [c, g];
};
/** Số giả ngẫu nhiên 0..1 cố định theo (a, b, c) */
export const bam = (a: number, b: number, c = 0): number => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// ─── Màu ───

const nhoMau = new Map<string, string>();
/** Màu hex nhân độ sáng k (có nhớ lại) */
export function sangMau(m: string, k: number): string {
  const khoa = m + k.toFixed(2);
  let r = nhoMau.get(khoa);
  if (!r) {
    const n = parseInt(m.slice(1), 16);
    const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
    r = `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
    nhoMau.set(khoa, r);
  }
  return r;
}

// ─── Gạch lát 16 × 16 ───

export type Gach = 'phuTuyet' | 'co' | 'coKho' | 'coRung' | 'tuyet' | 'cat' | 'dat' | 'duong' | 'nhua' | 'betong' | 'gachda' | 'cuoi' | 'van' | 'ruong' | 'nuoc' | 'nuocSau' | 'da'
  | 'gach' | 'go' | 'goTrang' | 'la' | 'laSang' | 'laThong' | 'laRung' | 'laDua' | 'rom' | 'thung' | 'cat2' | 'thach';
/** Màu 4 hạt của mỗi gạch; nền rộng (cỏ, tuyết, cát) để các hạt gần như cùng màu cho đỡ rối mắt */
const LAT: Partial<Record<Gach, string[]>> = {
  co: ['#6fae4b', '#6cab49', '#72b14e', '#6aa847'], coKho: ['#b9a955', '#b6a652', '#bcac58', '#b3a350'], coRung: ['#4c983c', '#49953a', '#4f9b3f', '#479237'],
  phuTuyet: ['#d9e6f3', '#cfdeee', '#e4eef8', '#c5d6e9'],
  tuyet: ['#eff5fa', '#ecf3f8', '#f2f7fb', '#eaf1f7'], cat: ['#e6d59a', '#e3d196', '#e9d99f', '#e0ce92'], dat: ['#8a6242', '#7f593b', '#95694a', '#745034'],
  duong: ['#b59860', '#b1935d', '#ba9c65', '#ad8f59'], nhua: ['#55575c', '#4f5156', '#5b5d63', '#4a4c51'], betong: ['#a3a59f', '#9b9d97', '#abada7', '#94968f'],
  nuoc: ['#3f8fd0', '#3b89ca', '#4596d6', '#3f8fd0'], nuocSau: ['#2c6db0', '#2968a9', '#3073b7', '#2c6db0'], da: ['#8b8d90', '#828487', '#949699', '#797b7e'],
  la: ['#3f8a34', '#367c2c', '#48983c', '#2c6a24'], laSang: ['#79b548', '#6da73e', '#86c253', '#5d9434'], laThong: ['#2f6b4a', '#285f41', '#377855', '#204e35'],
  laRung: ['#2f8a3a', '#267a30', '#3a9a45', '#1d6426'], laDua: ['#58a83a', '#4c9930', '#66b746', '#3f8427'], rom: ['#dcb63f', '#d0a932', '#e6c350', '#bd9727'],
  thach: ['#d8dadd', '#ced0d4', '#e2e4e7', '#c6c8cc'], cat2: ['#cbb887', '#c0ad7b', '#d5c394', '#b09d6b'],
};
const gachLat = new Map<string, HTMLCanvasElement>();
/** Gạch lát (dựng một lần); bien = biến thể 0..3 cho đỡ lặp */
export function lat(ten: Gach, bien = 0): HTMLCanvasElement {
  const khoa = `${ten}${bien}`;
  const co = gachLat.get(khoa);
  if (co) return co;
  const [c, g] = canvas(PX, PX);
  const hat = ten.length * 31 + ten.charCodeAt(0) * 7 + bien * 977;
  const nhieu = (ds: string[]) => {
    for (let y = 0; y < PX; y++) for (let x = 0; x < PX; x++) { g.fillStyle = ds[Math.floor(bam(x, y, hat) * ds.length)]!; g.fillRect(x, y, 1, 1); }
  };
  const vien = (mau: string, ds: [number, number, number, number][]) => { g.fillStyle = mau; for (const [x, y, w, h] of ds) g.fillRect(x, y, w, h); };
  if (ten === 'van') {
    nhieu(['#b48a54', '#ab814c', '#bc925c', '#a97e49']);
    vien('#7d5b32', [[0, 3, 16, 1], [0, 7, 16, 1], [0, 11, 16, 1], [0, 15, 16, 1], [4, 0, 1, 3], [12, 4, 1, 3], [6, 8, 1, 3], [14, 12, 1, 3]]);
  } else if (ten === 'gach') {
    nhieu(['#a8523f', '#9d4a38', '#b25b47']);
    vien('#cbb9a8', [[0, 3, 16, 1], [0, 7, 16, 1], [0, 11, 16, 1], [0, 15, 16, 1], [3, 0, 1, 3], [11, 0, 1, 3], [7, 4, 1, 3], [15, 4, 1, 3], [3, 8, 1, 3], [11, 8, 1, 3], [7, 12, 1, 3], [15, 12, 1, 3]]);
  } else if (ten === 'gachda') {
    nhieu(['#9b9a94', '#93928c', '#a3a29c']);
    vien('#8b8a84', [[0, 7, 16, 1], [0, 15, 16, 1], [7, 0, 1, 7], [15, 8, 1, 7]]);
    vien('#a3a29b', [[0, 0, 7, 1], [8, 0, 8, 1], [0, 8, 15, 1]]);
  } else if (ten === 'cuoi') {
    nhieu(['#7c7c7c', '#747474', '#848484']);
    vien('#565656', [[0, 4, 5, 1], [5, 0, 1, 5], [6, 6, 6, 1], [11, 1, 1, 6], [12, 9, 4, 1], [3, 5, 1, 6], [0, 11, 8, 1], [8, 7, 1, 9], [13, 10, 1, 6]]);
    vien('#a5a5a5', [[1, 1, 3, 1], [7, 2, 3, 1], [13, 3, 2, 1], [5, 8, 2, 1], [10, 11, 2, 1], [2, 13, 3, 1]]);
  } else if (ten === 'ruong') {
    nhieu(['#7a5230', '#70492a', '#835a36']);
    vien('#573820', [[0, 3, 16, 1], [0, 7, 16, 1], [0, 11, 16, 1], [0, 15, 16, 1]]);
    for (let i = 0; i < 26; i++) { const x = Math.floor(bam(i, 1, hat) * 16), y = Math.floor(bam(i, 2, hat) * 4) * 4; vien(bam(i, 3, hat) < 0.5 ? '#e0bb45' : '#8fb040', [[x, y, 1, 3]]); }
  } else if (ten === 'go' || ten === 'goTrang') {
    nhieu(ten === 'go' ? ['#6d4c2a', '#634424'] : ['#e4e2d8', '#d8d6cc']);
    for (let i = 0; i < 9; i++) vien(ten === 'go' ? '#4c3318' : '#3a3a36', [[Math.floor(bam(i, 5, hat) * 15), Math.floor(bam(i, 6, hat) * 14), ten === 'go' ? 1 : 3, ten === 'go' ? 5 : 1]]);
  } else if (ten === 'thung') {
    nhieu(['#b0803f', '#a77838', '#b98946']);
    vien('#6f4a1f', [[0, 0, 16, 2], [0, 14, 16, 2], [0, 0, 2, 16], [14, 0, 2, 16]]);
    for (let i = 2; i < 14; i++) vien('#7d5526', [[i, i, 2, 1], [15 - i, i, 2, 1]]);
  } else nhieu(LAT[ten]!);
  if (ten === 'nuoc' || ten === 'nuocSau') for (let i = 0; i < 3; i++) vien(ten === 'nuoc' ? '#66acdf' : '#3b7dbf', [[Math.floor(bam(i, bien, 3) * 11), Math.floor(bam(i, bien, 4) * 16), 4, 1]]);
  if (ten === 'rom') vien('#8f6a1e', [[0, 4, 16, 1], [0, 11, 16, 1]]);
  if (ten === 'cat2') vien('#8f7d50', [[0, 5, 16, 1], [0, 11, 16, 1], [0, 15, 16, 1], [6, 0, 1, 5], [13, 6, 1, 5], [4, 12, 1, 3]]);
  gachLat.set(khoa, c);
  return c;
}

/** Kiểu nhà theo thứ tự KHU: sân bay, radar, nhà máy, chợ, trường, cảng, làng, trang trại (bang = mái bằng) */
export const KHUNG_NHA: { tuong: Gach; bang: boolean }[] = [
  { tuong: 'betong', bang: true }, { tuong: 'gachda', bang: false }, { tuong: 'gach', bang: true }, { tuong: 'thach', bang: false },
  { tuong: 'gach', bang: false }, { tuong: 'betong', bang: true }, { tuong: 'van', bang: false }, { tuong: 'van', bang: false },
];

// ─── Hộp 3D xoay ───

export type V3 = [number, number, number];
/** Hệ trục của mô hình: f = phía trước, r = bên phải, u = lên; dk = độ bẹp của mặt đất (1 = nhìn thẳng từ trên) */
export interface Truc { f: V3; r: V3; u: V3; dk: number }
/** Trục xoay theo góc nhìn; nga = ngả về sau (rad, π/2 = nằm ngửa) */
export function truc(goc: number, dk = 0.72, nga = 0): Truc {
  const c = Math.cos(goc), s = Math.sin(goc), cn = Math.cos(nga), sn = Math.sin(nga);
  return { f: [c * cn, s * cn, sn], r: [-s, c, 0], u: [-c * sn, -s * sn, cn], dk };
}
/** Mặt của một bộ phận trong atlas da: [x, y, w, h]; thứ tự trước, sau, phải, trái, trên, dưới */
export interface Phan { w: number; d: number; h: number; mat: [number, number, number, number][] }
export interface Da { c: HTMLCanvasElement; cao: number; phan: Record<string, Phan> }

/** Một hộp chờ vẽ: gốc quay (theo trục f, r, u), kích thước quanh gốc, góc vung tay chân, bộ phận da hoặc màu đặc */
export interface HopVe { a: number; b: number; z: number; a0: number; a1: number; b0: number; b1: number; z0: number; z1: number; vung: number; phan?: Phan; mau?: string; sau: number; /** độ trong (kính xe), chỉ bộ vẽ 3D dùng */ mo?: number }
const MAT_SANG = [1, 0.86, 0.7];

/** Vẽ các hộp (đã xếp xa → gần). hang: 3 = nháy trắng */
export function veHop(ctx: Ctx, t: Truc, ds: HopVe[], tl: number, da: Da | null, nhay: boolean): void {
  const D = [0, 1, t.dk] as const;
  const tron = (h: HopVe) => {
    const c = Math.cos(h.vung), s = Math.sin(h.vung);
    // f' = f·cos + u·sin, u' = u·cos − f·sin (vung về trước)
    const f: V3 = [t.f[0] * c + t.u[0] * s, t.f[1] * c + t.u[1] * s, t.f[2] * c + t.u[2] * s];
    const u: V3 = [t.u[0] * c - t.f[0] * s, t.u[1] * c - t.f[1] * s, t.u[2] * c - t.f[2] * s];
    return { f, u };
  };
  const o = (h: HopVe, i: 0 | 1 | 2) => t.f[i] * h.a + t.r[i] * h.b + t.u[i] * h.z;
  for (const h of ds) {
    const { f, u } = tron(h);
    const ca = (h.a0 + h.a1) / 2, cb = (h.b0 + h.b1) / 2, cz = (h.z0 + h.z1) / 2;
    h.sau += (o(h, 1) + f[1] * ca + t.r[1] * cb + u[1] * cz) * D[1] + (o(h, 2) + f[2] * ca + t.r[2] * cb + u[2] * cz) * D[2];
  }
  ds.sort((x, y) => x.sau - y.sau);
  for (const h of ds) {
    const { f, u } = tron(h), r = t.r;
    const O: V3 = [o(h, 0), o(h, 1), o(h, 2)];
    const px = (a: number, b: number, z: number) => (O[0] + f[0] * a + r[0] * b + u[0] * z) * tl;
    const py = (a: number, b: number, z: number) => ((O[1] + f[1] * a + r[1] * b + u[1] * z) * t.dk - (O[2] + f[2] * a + r[2] * b + u[2] * z)) * tl;
    const { a0, a1, b0, b1, z0, z1 } = h;
    // [pháp tuyến, góc gốc, góc cuối cạnh ngang, góc cuối cạnh dọc]
    const mat: [V3, number, V3, V3, V3][] = [
      [f, 1, [a1, b1, z1], [a1, b0, z1], [a1, b1, z0]], [f, -1, [a0, b0, z1], [a0, b1, z1], [a0, b0, z0]],
      [r, 1, [a0, b1, z1], [a1, b1, z1], [a0, b1, z0]], [r, -1, [a1, b0, z1], [a0, b0, z1], [a1, b0, z0]],
      [u, 1, [a0, b0, z1], [a0, b1, z1], [a1, b0, z1]], [u, -1, [a1, b0, z0], [a1, b1, z0], [a0, b0, z0]],
    ];
    for (let i = 0; i < 6; i++) {
      const [n, dau, g, x, y] = mat[i]!;
      if ((n[1] * D[1] + n[2] * D[2]) * dau <= 0.001) continue;
      const nx = n[0] * dau, nz = n[2] * dau;
      const sang = nz > 0.6 ? 0 : nx > 0.35 ? 2 : nx < -0.5 ? 0 : 1;
      const gx = px(...g), gy = py(...g), ux = px(...x) - gx, uy = py(...x) - gy, vx = px(...y) - gx, vy = py(...y) - gy;
      if (h.phan && da) {
        const m = h.phan.mat[i]!;
        ctx.save();
        ctx.transform(ux / m[2], uy / m[2], vx / m[3], vy / m[3], gx, gy);
        ctx.drawImage(da.c, m[0], m[1] + (nhay ? 3 : sang) * da.cao, m[2], m[3], 0, 0, m[2] + 0.12, m[3] + 0.12);
        ctx.restore();
      } else {
        ctx.fillStyle = nhay ? '#ffffff' : sangMau(h.mau!, MAT_SANG[sang]!);
        ctx.beginPath();
        ctx.moveTo(gx, gy); ctx.lineTo(gx + ux, gy + uy); ctx.lineTo(gx + ux + vx, gy + uy + vy); ctx.lineTo(gx + vx, gy + vy);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
}
/** Hộp màu đặc trong toạ độ mô hình */
export const mauHop = (a0: number, a1: number, b0: number, b1: number, z0: number, z1: number, mau: string, sau = 0): HopVe => ({ a: 0, b: 0, z: 0, a0, a1, b0, b1, z0, z1, vung: 0, mau, sau });

// ─── Da nhân vật (vẽ bằng code, mỗi mặt là lưới điểm ảnh như skin Minecraft) ───

export type TenDa = 'mabu' | 'zinbu' | 'vegeta' | LoaiBot;
interface DaMo { than: [number, number]; chan: number; tay: number; to: (cham: (x: number, y: number, w: number, h: number, m: string) => void, phan: string, mat: number, w: number, h: number) => void; them: { ten: string; w: number; d: number; h: number }[] }

/** Mặt 8 × 8 từ 8 dòng ký tự */
const matChu = (cham: (x: number, y: number, w: number, h: number, m: string) => void, dong: string[], mau: Record<string, string>) =>
  dong.forEach((d, y) => [...d].forEach((k, x) => { if (mau[k]) cham(x, y, 1, 1, mau[k]!); }));

function moDa(ten: TenDa): DaMo {
  if (ten === 'mabu') return {
    than: [11, 8], chan: 5, tay: 4, them: [{ ten: 'rau', w: 2, d: 2, h: 5 }, { ten: 'ao', w: 12, d: 1, h: 17 }],
    to: (c, p, m, w, h) => {
      const hong = '#f2a3bd', vang = '#e8b93a', tim = '#6d3fb0';
      c(0, 0, w, h, p === 'ao' ? tim : hong);
      if (p === 'dau' && m === 0) matChu(c, ['........', '........', '.dd..dd.', 'd..dd..d', '........', 'h.d..d.h', '..dddd..', '........'], { d: '#5a2338', h: '#ff7f9f' });
      if (p === 'dau' && m > 1 && m < 4) { c(3, 3, 1, 1, '#c96f8c'); c(3, 5, 1, 1, '#c96f8c'); }
      if (p === 'than') {
        if (m !== 4 && m !== 5) { c(0, 0, w, 6, '#23232b'); c(0, 6, w, 1, vang); c(0, h - 2, w, 2, '#23232b'); }
        if (m === 0) { c(3, 0, 5, 7, hong); c(2, 0, 1, 7, vang); c(8, 0, 1, 7, vang); c(5, 7, 1, 1, '#b8637f'); c(4, h - 2, 3, 2, vang); }
        if (m === 1) c(0, 0, w, h - 2, tim);
        if (m === 4) c(0, 0, w, h, tim);
      }
      if (p === 'tay') { c(0, h - 5, w, 5, vang); c(0, h - 5, w, 1, '#b98a1e'); c(0, 0, w, 2, tim); if (m === 5) c(0, 0, w, h, vang); }
      if (p === 'chan') { c(0, 0, w, h, '#f4f2ee'); for (let x = 1; x < w; x += 2) c(x, 1, 1, h - 4, '#dcd8d2'); c(0, h - 3, w, 3, vang); }
      if (p === 'ao') for (let x = 1; x < w; x += 3) c(x, 0, 1, h, '#5a3196');
      if (p === 'rau') c(0, 0, w, 1, '#ffc3d4');
    },
  };
  if (ten === 'zinbu') return {
    than: [8, 4], chan: 4, tay: 3, them: [{ ten: 'rau', w: 3, d: 3, h: 4 }, { ten: 'rau2', w: 2, d: 5, h: 2 }],
    to: (c, p, m, w, h) => {
      const hong = '#ee74b2', dam = '#c24c8a', den = '#1f1a22', vang = '#e8b93a';
      c(0, 0, w, h, hong);
      if (p === 'dau' && m === 0) matChu(c, ['........', '.d....d.', '.kk..kk.', '.kr..rk.', '........', 'k......k', '.kwwwwk.', '..kkkk..'], { d: dam, k: den, r: '#ff2e2e', w: '#ffffff' });
      if (p === 'dau' && m > 1 && m < 4) { c(3, 2, 2, 1, dam); c(3, 4, 2, 1, dam); }
      if (p === 'than' && m === 0) { c(3, 1, 2, 7, dam); c(1, 3, 6, 1, dam); c(2, 6, 4, 1, dam); }
      if (p === 'than' && m === 1) c(3, 1, 2, 8, dam);
      if (p === 'than' && m < 4) { c(0, h - 2, w, 2, den); if (m === 0) c(3, h - 2, 2, 2, vang); }
      if (p === 'tay' && m < 4) { c(0, h - 5, w, 2, den); c(0, h - 4, w, 1, vang); }
      if (p === 'chan') { c(0, 0, w, h, '#f1efea'); c(1, 1, 1, h - 4, '#d6d2ca'); c(0, h - 4, w, 1, vang); c(0, h - 3, w, 3, den); if (m === 0) c(0, h - 1, w, 1, vang); }
    },
  };
  if (ten === 'vegeta') return {
    than: [8, 4], chan: 4, tay: 4, them: [{ ten: 'rau', w: 6, d: 6, h: 5 }],
    to: (c, p, m, w, h) => {
      const xanh = '#26479c', da = '#f0c39a';
      c(0, 0, w, h, p === 'dau' ? da : p === 'rau' ? '#17171c' : xanh);
      if (p === 'dau' && m === 0) matChu(c, ['kkkkkkkk', 'kk.kk.kk', '.kk..kk.', '.wk..kw.', '........', '........', '..rrr...', '........'], { k: '#17171c', w: '#ffffff', r: '#a5544a' });
      else if (p === 'dau' && m !== 5) c(0, 0, w, m === 1 ? h : 4, '#17171c');
      if (p === 'than') { c(0, 0, w, 7, '#f3f1ea'); c(0, 7, w, 2, '#e0a92e'); }
      if (p === 'tay') c(0, h - 4, w, 4, '#f3f1ea');
      if (p === 'chan') { c(0, h - 5, w, 5, '#f3f1ea'); c(0, h - 1, w, 1, '#e0a92e'); }
    },
  };
  if (ten === 'so19') return {
    than: [10, 7], chan: 5, tay: 4, them: [{ ten: 'mu', w: 7, d: 7, h: 6 }, { ten: 'vanh', w: 10, d: 10, h: 2 }],
    to: (c, p, m, w, h) => {
      const cam = '#ee7a1f', vang = '#f0c33a', den = '#20181a', trang = '#f7f2ec';
      c(0, 0, w, h, p === 'dau' ? trang : p === 'mu' || p === 'vanh' ? cam : p === 'than' ? vang : p === 'tay' ? trang : cam);
      if (p === 'dau' && m === 0) matChu(c, ['........', '.kk..kk.', '.bk..kb.', '........', 'rr....rr', 'rr.kk.rr', '..kkkk..', '........'], { k: den, b: '#4db4ff', r: '#ff6b6b' });
      if (p === 'dau' && m === 1) c(2, 1, 4, 7, den);
      if (p === 'dau' && (m === 2 || m === 3)) { c(3, 2, 2, 6, den); c(3, 5, 2, 1, cam); }
      if (p === 'mu' && m < 4) { c(0, h - 2, w, 1, den); if (m === 0) { c(3, 1, 1, 3, '#d8332a'); c(2, 2, 3, 1, '#d8332a'); } }
      if (p === 'than' && m < 4) { c(0, 0, w, 3, den); c(0, 8, w, 2, den); if (m === 0) c(4, 3, 2, 5, '#f7e08a'); }
      if (p === 'tay') { c(0, 0, w, 4, vang); c(0, 4, w, 1, den); }
      if (p === 'chan') { for (let x = 0; x < w; x += 2) c(x, 0, 1, h - 3, '#c95c10'); c(0, h - 3, w, 3, den); }
    },
  };
  if (ten === 'frieza') return {
    than: [8, 4], chan: 3, tay: 3, them: [{ ten: 'duoi', w: 2, d: 14, h: 2 }],
    to: (c, p, m, w, h) => {
      const trang = '#f3eff6', bong = '#d5cbe0', tim = '#7a2fae';
      c(0, 0, w, h, trang);
      if (p === 'dau') {
        if (m === 4) c(1, 1, 6, 6, tim);
        if (m === 0) matChu(c, ['.pppppp.', '..pppp..', '........', '.kk..kk.', '.rw..wr.', '...bb...', '..kkkk..', '........'], { p: tim, k: '#2a1836', r: '#d5203a', w: '#ffffff', b: bong });
        if (m > 0 && m < 4) { c(1, 0, 6, 2, tim); c(3, 4, 2, 2, bong); }
      }
      if (p === 'than') { if (m === 0) { c(2, 1, 4, 4, tim); c(3, 2, 2, 1, '#a85bdc'); c(1, 7, 6, 1, bong); } if (m === 1) c(2, 1, 4, 3, bong); }
      if (p === 'tay' && m < 4) { c(0, 0, w, 3, tim); c(0, 7, w, 1, bong); }
      if (p === 'chan' && m < 4) c(0, 5, w, 4, tim);
      if (p === 'duoi') for (let x = 0; x < w; x += 3) c(x, 0, 1, h, bong);
    },
  };
  // 4 đời Cell: xanh dương (nhí) · xanh lá mỏ cam · xanh cam · hoàn hảo mặt trắng
  const doi = Number(ten.slice(4));
  const [chinh, dom, phu, mat] = [['#2f8fe0', '#174f8c', '#f4f4f4', '#dff0ff'], ['#45b03c', '#1d6a22', '#e89a2e', '#45b03c'], ['#7cae34', '#3b5e14', '#e07f22', '#93c44a'], ['#5cc23f', '#23701f', '#25222b', '#f6ece2']][doi]!;
  return {
    than: [8, 4], chan: 4, tay: 4,
    them: [{ ten: 'sung1', w: 2, d: 3, h: 6 }, ...(doi >= 1 ? [{ ten: 'canh', w: 4, d: 1, h: 13 }] : []), ...(doi === 1 || doi === 2 ? [{ ten: 'duoi', w: 2, d: 12, h: 2 }] : [])],
    to: (c, p, m, w, h) => {
      const den = '#25222b';
      c(0, 0, w, h, chinh!);
      for (let i = 0; i < (w * h) / 9; i++) c(Math.floor(bam(i, m, p.length) * w), Math.floor(bam(i, m, p.length + 50) * h), 1, 1, dom!);
      if (p === 'dau' && m === 0) {
        c(1, 2, 6, 6, mat!);
        matChu(c, ['........', '........', '.kk..kk.', '.wv..vw.', '...nn...', doi === 1 ? '..oooo..' : 't......t', doi === 1 ? '...oo...' : '..kkkk..', '........'], { k: den, w: '#ffffff', v: doi === 3 ? '#a02fd0' : '#e02f4f', n: sangHex(mat!), o: phu!, t: doi === 3 ? '#8a3fc0' : phu! });
      }
      if (p === 'than' && m < 4) { c(0, 0, w, 4, den); c(0, h - 2, w, 2, den); if (m === 0) { c(1, 4, 6, 6, phu!); c(1, 6, 6, 1, den); c(1, 8, 6, 1, den); } }
      if (p === 'tay' && m < 4) { c(0, 0, w, 2, den); c(0, h - 3, w, 3, doi === 3 ? '#f6ece2' : phu!); }
      if (p === 'chan') c(0, h - 3, w, 3, doi === 3 ? '#e8b93a' : phu!);
      if (p === 'sung1' || p === 'canh') { c(0, 0, w, h, den); c(0, 0, 1, h, '#3f3b49'); }
      if (p === 'duoi') { c(0, 0, w, h, phu!); for (let x = 0; x < w; x += 3) c(x, 0, 1, h, den); }
    },
  };
}
const sangHex = (m: string) => { const n = parseInt(m.slice(1), 16); const f = (v: number) => Math.round(v * 0.82).toString(16).padStart(2, '0'); return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`; };

const daNho = new Map<TenDa, { da: Da; mo: DaMo }>();
export function layDa(ten: TenDa): { da: Da; mo: DaMo } {
  const co = daNho.get(ten);
  if (co) return co;
  const mo = moDa(ten);
  const bo = [
    { ten: 'dau', w: 8, d: 8, h: 8 }, { ten: 'than', w: mo.than[0], d: mo.than[1], h: 12 }, { ten: 'tay', w: mo.tay, d: 4, h: 12 }, { ten: 'chan', w: mo.chan, d: Math.max(4, mo.chan), h: 12 }, ...mo.them,
  ];
  let y = 0;
  const phan: Record<string, Phan> = {};
  for (const b of bo) {
    const co2: [number, number][] = [[b.w, b.h], [b.w, b.h], [b.d, b.h], [b.d, b.h], [b.w, b.d], [b.w, b.d]];
    let x = 0;
    phan[b.ten] = { w: b.w, d: b.d, h: b.h, mat: co2.map(([w, h]) => { const m: [number, number, number, number] = [x, y, w, h]; x += w + 1; return m; }) };
    y += Math.max(b.h, b.d) + 1;
  }
  const [c, g] = canvas(80, y * 4);
  for (const b of bo) phan[b.ten]!.mat.forEach((m, i) => {
    mo.to((px, py, w, h, mau) => {
      const x0 = Math.max(0, px), y0 = Math.max(0, py), x1 = Math.min(m[2], px + w), y1 = Math.min(m[3], py + h);
      if (x1 <= x0 || y1 <= y0) return;
      g.fillStyle = mau;
      g.fillRect(m[0] + x0, m[1] + y0, x1 - x0, y1 - y0);
    }, b.ten, i, m[2], m[3]);
    // Nhiễu nhẹ cho ra chất vải / da
    for (let yy = 0; yy < m[3]; yy++) for (let xx = 0; xx < m[2]; xx++) {
      const k = bam(xx + m[0], yy + m[1], 7);
      if (k < 0.3) { g.fillStyle = k < 0.15 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.09)'; g.fillRect(m[0] + xx, m[1] + yy, 1, 1); }
    }
  });
  // Hàng 1, 2: hai mức tối; hàng 3: nháy trắng khi trúng đòn
  for (let k = 1; k < 4; k++) {
    const [t, tg] = canvas(80, y);
    tg.drawImage(c, 0, 0, 80, y, 0, 0, 80, y);
    tg.globalCompositeOperation = 'source-atop';
    tg.fillStyle = k === 3 ? 'rgba(255,255,255,0.75)' : `rgba(12,10,45,${k === 1 ? 0.14 : 0.32})`;
    tg.fillRect(0, 0, 80, y);
    g.drawImage(t, 0, y * k);
  }
  const kq = { da: { c, cao: y, phan }, mo };
  daNho.set(ten, kq);
  return kq;
}

export interface DangNguoi {
  goc: number; /** pha hoạt ảnh (giây) */ t: number; chay: boolean; nhay: boolean;
  tu: 'dung' | 'du' | 'nam' | 'ngoi'; /** ngả người (0 đứng .. π/2 nằm) */ nga: number;
  sung: LoaiSung | null; /** đang đấm (0..1) */ dam: number; /** giơ tay ném lựu đạn */ nem: boolean;
}
/** Các hộp của người (chân ở gốc, đơn vị = điểm ảnh da; cao 32 điểm ảnh × DV = 120 đơn vị thế giới) */
export function hopNguoi(ten: string, d: DangNguoi): HopVe[] {
  const { da, mo } = layDa(ten as TenDa);
  const p = da.phan;
  const ds: HopVe[] = [];
  const nhip = d.chay ? Math.sin(d.t * 11) : 0;
  const ngoi = d.tu === 'ngoi';
  const nay = (d.chay ? Math.abs(Math.cos(d.t * 11)) * 1.2 : Math.sin(d.t * 2.4) * 0.25) + (ngoi ? -9 : 0);
  const them = (q: Phan, a: number, b: number, z: number, vung: number, tamA = 0, treo = false, sau = 0) =>
    ds.push({ a, b, z, a0: tamA - q.d / 2, a1: tamA + q.d / 2, b0: -q.w / 2, b1: q.w / 2, z0: treo ? -q.h : 0, z1: treo ? 0 : q.h, vung, phan: q, sau });
  const W = mo.than[0], cw = mo.chan;
  if (!ngoi) for (const s of [-1, 1]) them(p['chan']!, 0, s * Math.min(W / 2 - cw / 2, cw / 2 + 0.1), 12, d.tu === 'du' ? 0.35 * s : nhip * s * 0.75, 0, true);
  them(p['than']!, 0, 0, 12 + nay, 0);
  them(p['dau']!, 0.4, 0, 24 + nay, 0);
  // Tay: cầm súng thì đưa cả hai tay ra trước, rơi dù thì giơ lên, đấm thì vung tay phải
  const w2 = W / 2 + mo.tay / 2;
  const tay = (s: 1 | -1) => {
    if (d.tu === 'du') return 2.7;
    if (d.nem && s > 0) return 2.5;
    if (d.sung) return 1.5;
    if (d.dam > 0 && s > 0) return 1.6;
    return -nhip * s * 0.7 + 0.06;
  };
  const co = d.sung && d.tu !== 'du' ? 1.6 : 0;
  them(p['tay']!, co, w2 - co, 23.5 + nay, tay(1), 0, true);
  them(p['tay']!, co, -(w2 - co), 23.5 + nay, tay(-1) + (d.sung ? -0.1 : 0), 0, true);
  // Phụ kiện từng nhân vật
  if (ten === 'mabu') { them(p['rau']!, -1.5, 0, 32 + nay, -0.35); them(p['ao']!, -mo.than[1] / 2 - 0.7, 0, 24 + nay, -0.12 - (d.chay ? 0.3 + nhip * 0.08 : 0), 0, true, -0.5); }
  if (ten === 'zinbu') { them(p['rau']!, -1, 0, 32 + nay, -0.4); them(p['rau2']!, -4.5, 0, 34.5 + nay, 0.3 * nhip); }
  if (ten === 'vegeta') them(p['rau']!, -0.6, 0, 32 + nay, -0.1);
  if (ten === 'so19') { them(p['vanh']!, 0.4, 0, 31 + nay, 0, 0, false, 1); them(p['mu']!, 0.4, 0, 33 + nay, 0, 0, false, 2); }
  if (p['sung1']) for (const s of [-1, 1]) them(p['sung1'], -1, s * 3, 31 + nay, -0.35);
  if (p['canh']) for (const s of [-1, 1]) them(p['canh'], -mo.than[1] / 2 - 0.6, s * 3, 24 + nay, -0.2 - (d.chay ? 0.25 : 0), 0, true, -0.5);
  if (p['duoi']) them(p['duoi'], -8, 0, 12 + nay, 0.25 + Math.sin(d.t * 3) * 0.12);
  if (d.sung && d.tu !== 'du') for (const h of hopSung(d.sung, 9.5, 2.2, 21.2 + nay, 1 / DV)) ds.push(h);
  return ds;
}
/** Vẽ người bằng khối (Canvas 2D), chân ở gốc toạ độ */
export function veNguoi(ctx: Ctx, ten: string, d: DangNguoi): void {
  veHop(ctx, truc(d.goc, 0.72, d.nga), hopNguoi(ten, d), DV, layDa(ten as TenDa).da, d.nhay);
}

// ─── Súng, đồ nhặt, xe, máy bay ───

const THEP = '#3a3e45', THEP2 = '#23262b', GO = '#8a5a2c';
/** Các hộp của súng (đơn vị thế giới × k), tay cầm ở (a, b, z), nòng hướng trước */
export function hopSung(loai: LoaiSung, a: number, b: number, z: number, k: number): HopVe[] {
  const DL: Record<LoaiSung, [number, number, number, number, number, string][]> = {
    // [dọc từ, dọc tới, nửa bề ngang, thấp, cao, màu]
    luc: [[-8, 30, 4, 0, 10, THEP], [-6, 4, 4, -14, 0, GO], [22, 30, 5, 2, 8, THEP2]],
    tieuLien: [[-22, 28, 5, -2, 11, THEP], [28, 46, 3, 2, 8, THEP2], [4, 13, 4, -24, -2, '#5be36b'], [-34, -22, 4, -6, 6, THEP2]],
    san: [[-10, 62, 4, 4, 11, THEP], [14, 40, 6, -4, 4, GO], [-36, -10, 5, -8, 8, GO]],
    truong: [[-14, 40, 5, -2, 11, THEP], [40, 68, 3, 3, 9, THEP2], [8, 18, 4, -24, -2, THEP2], [-38, -14, 4, -8, 8, '#4da3ff'], [2, 20, 3, 11, 17, THEP2]],
    lienThanh: [[-16, 42, 7, -4, 13, THEP], [42, 74, 4, 2, 10, THEP2], [4, 26, 9, -22, -4, '#8a49d8'], [-38, -16, 5, -8, 8, THEP2], [52, 58, 8, -12, 2, THEP2]],
    tia: [[-16, 40, 5, -2, 10, '#5d6b3a'], [40, 92, 3, 3, 8, THEP2], [-42, -16, 5, -10, 8, '#5d6b3a'], [2, 28, 5, 14, 24, THEP2], [28, 31, 5, 14, 24, '#ffb02e'], [10, 18, 4, -18, -2, THEP2]],
  };
  return DL[loai].map(([a0, a1, bn, z0, z1, mau]) => mauHop(a + a0 * k, a + a1 * k, b - bn * k, b + bn * k, z + z0 * k, z + z1 * k, mau, 3));
}
export type HinhDo = LoaiSung | 'yte' | 'bua' | 'luu';
export function hopDo(h: HinhDo): HopVe[] {
  if (h === 'yte') return [mauHop(-20, 20, -26, 26, -16, 16, '#f7f7f4'), mauHop(20, 21, -5, 5, -11, 11, '#e2322e', 9), mauHop(20, 21, -13, 13, -4, 4, '#e2322e', 9), mauHop(-21, -20, -5, 5, -11, 11, '#e2322e'), mauHop(-21, -20, -13, 13, -4, 4, '#e2322e'),
    mauHop(-5, 5, -17, 17, 16, 17, '#e2322e', 20), mauHop(-14, 14, -5, 5, 16, 17, '#e2322e', 20)];
  // Búa: cán gỗ dựng đứng, đầu thép nằm ngang
  if (h === 'bua') return [mauHop(-5, 5, -5, 5, -34, 14, GO), mauHop(-6, 6, -6, 6, -34, -22, '#c0392b', 1), mauHop(-11, 11, -26, 20, 12, 32, '#8b9097', 6), mauHop(-13, 13, 20, 28, 10, 34, '#c9ccd1', 9)];
  if (h === 'luu') return [mauHop(-14, 14, -14, 14, -18, 14, '#4c6b33'), mauHop(-7, 7, -7, 7, 14, 24, '#8b9097', 9), mauHop(-3, 16, -3, 3, 22, 26, '#c9ccd1', 14)];
  return hopSung(h as LoaiSung, -14, 0, 0, 1.15);
}
const XOAY = 16;
const doNho = new Map<string, HTMLCanvasElement>();
/** Đồ nhặt xoay tròn: ảnh dựng sẵn 16 góc (128 × 128, 1 điểm ảnh = 1,4 đơn vị) */
function anhDo(h: HinhDo, goc: number): HTMLCanvasElement {
  const k = ((Math.round((goc / (Math.PI * 2)) * XOAY) % XOAY) + XOAY) % XOAY;
  const khoa = h + k;
  let c = doNho.get(khoa);
  if (!c) {
    const [cv, g] = canvas(128, 128);
    g.translate(64, 64);
    veHop(g, truc((k / XOAY) * Math.PI * 2, 0.6), hopDo(h), 1 / 1.4, null, false);
    doNho.set(khoa, cv);
    c = cv;
  }
  return c;
}
/** Vẽ đồ nhặt / biểu tượng, tâm ở (x, y), k = phóng so với cỡ trong thế giới */
export function veDo3(ctx: Ctx, h: HinhDo, x: number, y: number, goc: number, k = 1): void {
  const s = 128 * 1.4 * k;
  ctx.drawImage(anhDo(h, goc), x - s / 2, y - s / 2, s, s);
}

export const MAU_XE = ['#d2452f', '#2f78c4', '#e0a52c', '#4b9a4a', '#8550b8', '#e0e0dc', '#3b8f96'];
/** Các hộp của xe jeep (tâm đáy ở gốc) */
export function hopXe(mau: number, t: number, dangChay: boolean): HopVe[] {
  const m = MAU_XE[mau % MAU_XE.length]!;
  const r = dangChay ? Math.sin(t * 40) * 1.2 : 0;
  const ds: HopVe[] = [];
  for (const [a, b] of [[62, 50], [62, -50], [-62, 50], [-62, -50]] as const) { ds.push(mauHop(a - 21, a + 21, b - 10, b + 10, 0, 40, '#1f2024', -30)); ds.push(mauHop(a - 9, a + 9, b + (b > 0 ? 10 : -12), b + (b > 0 ? 12 : -10), 11, 29, '#b9bdc4', -20)); }
  ds.push(mauHop(-96, 96, -46, 46, 18 + r, 46 + r, m));
  ds.push(mauHop(32, 92, -42, 42, 46 + r, 60 + r, m, 12));
  ds.push(mauHop(92, 100, -40, 40, 16 + r, 28 + r, '#2b2d32', 8));
  ds.push(mauHop(96, 98, 22, 38, 34 + r, 46 + r, '#fff3b0', 12), mauHop(96, 98, -38, -22, 34 + r, 46 + r, '#fff3b0', 12));
  ds.push(mauHop(-98, -96, 26, 40, 32 + r, 42 + r, '#ff4b3b', 4), mauHop(-98, -96, -40, -26, 32 + r, 42 + r, '#ff4b3b', 4));
  ds.push(mauHop(-80, 28, -38, 38, 46 + r, 49 + r, '#2b2d32', 10));
  ds.push(mauHop(-28, -18, -34, 34, 49 + r, 74 + r, '#5a3d24', 12), mauHop(-88, -78, -34, 34, 49 + r, 74 + r, '#5a3d24', 6));
  ds.push({ ...mauHop(26, 31, -40, 40, 58 + r, 84 + r, '#9fd8f0', 24), mo: 0.35 });
  ds.push(mauHop(-104, -96, -16, 16, 26 + r, 58 + r, '#1f2024', -4));
  return ds;
}
/** Các hộp của máy bay chở quân (tâm ở gốc) */
export function hopMayBay(t: number): HopVe[] {
  const than = '#6f7f58', nhat = '#8b9c70', den = '#2c3036';
  const ds: HopVe[] = [
    mauHop(-190, 170, -34, 34, -30, 34, than), mauHop(170, 206, -26, 26, -24, 20, nhat, 4), mauHop(140, 176, -27, 27, 14, 36, '#9fd8f0', 40),
    mauHop(-20, 60, -290, -34, 24, 34, nhat, 20), mauHop(-20, 60, 34, 290, 24, 34, nhat, 60),
    mauHop(-190, -140, -110, 110, 24, 32, nhat, 10), mauHop(-196, -140, -5, 5, 32, 100, than, 50),
  ];
  for (const b of [-190, -100, 100, 190]) {
    ds.push(mauHop(30, 84, b - 13, b + 13, 6, 30, den, 40));
    const q = Math.sin(t * 50 + b) * 32;
    ds.push(mauHop(84, 88, b - Math.abs(q), b + Math.abs(q), 14, 20, '#c9ccd1', 60));
  }
  ds.push(mauHop(-60, 100, 34, 35, -6, 8, '#ffd23f', 30));
  return ds;
}
/** Máy bay trên bản đồ nhỏ (Canvas 2D) */
export function veMayBay(ctx: Ctx, goc: number, t: number): void {
  veHop(ctx, truc(goc, 0.9), hopMayBay(t), 1, null, false);
}
/** Dù vải: 5 khối cong nằm ngang (theo trục b), màu m xen trắng */
export function hopDu(m: string): HopVe[] {
  return [-2, -1, 0, 1, 2].map((i) => mauHop(-60, 60, i * 52 - 26, i * 52 + 26, 225 - i * i * 11, 255 - i * i * 11, i % 2 ? '#f4f1e8' : m));
}
/** Hòm tiếp tế */
export function hopHom(): HopVe[] {
  return [mauHop(-45, 45, -45, 45, 0, 80, '#c8352b'), mauHop(-46, 46, -46, 46, 34, 46, '#f2d13b', 1), mauHop(-46, 46, -8, 8, -0.5, 81, '#f2d13b', 2)];
}
/** Chảo radar trên đỉnh tháp */
export function hopChao(): HopVe[] {
  return [mauHop(-8, 8, -8, 8, 0, 30, '#8b9097'), mauHop(6, 16, -80, 80, 20, 90, '#eef1f4', 4), mauHop(16, 40, -5, 5, 50, 60, '#cf3a30', 8)];
}

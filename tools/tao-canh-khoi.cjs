// Dựng cảnh vật các lục địa bằng KHỐI VUÔNG 3D kiểu Minecraft (cây, nhà, kỳ quan, vật nhỏ) + mẫu khối đất, bằng canvas trong Chromium (Playwright).
// Chạy: node tools/tao-canh-khoi.cjs [thu-muc-xem-thu]
//   → web/public/assets/game/khoi/{canh.webp, dat.webp} + web/src/game/khoi-hinh.ts (không sửa tay file sinh ra)
// Mọi hình tự vẽ bằng code (mô hình khối ở tao-canh-khoi-mau.js), không dùng ảnh nào của Minecraft.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..', 'web');

function may(MAU) {
  // ─── Gạch 16 × 16 ───
  let hat = 1;
  const r = () => ((hat = (hat * 16807) % 2147483647) / 2147483647);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const gach = new Map();
  /** kiểu: [mẫu, màu 1, màu 2, màu 3] → 2 biến thể ảnh 16 × 16 */
  const VE = {
    nhieu: (p, a, b, c) => p((x, y) => (r() < 0.2 ? b : r() < 0.12 ? c : a)),
    min: (p, a, b) => p(() => (r() < 0.14 ? b : a)),
    da: (p, a, b, c) => { const o = []; for (let i = 0; i < 9; i++) o.push([r() * 16, r() * 16]); p((x, y) => { const d = o.map(([u, v]) => { const dx = Math.min(Math.abs(x - u), 16 - Math.abs(x - u)), dy = Math.min(Math.abs(y - v), 16 - Math.abs(y - v)); return dx * dx + dy * dy * 1.6; }).sort((m, n) => m - n); return d[1] - d[0] < 5 ? c : d[0] < 5 ? b : a; }); },
    gach: (p, a, b, c) => p((x, y) => (y % 4 === 3 || (x + (y >> 2) % 2 * 4) % 8 === 7 ? c : r() < 0.25 ? b : a)),
    khoiLon: (p, a, b, c) => p((x, y) => (y % 8 === 7 || (x + (y >> 3) * 8) % 16 === 15 ? c : y % 8 === 0 ? b : r() < 0.12 ? b : a)),
    lop: (p, a, b, c) => p((x, y) => (y === 0 || y === 15 ? c : y === 5 || y === 11 ? b : r() < 0.13 ? b : a)),
    van: (p, a, b, c) => p((x, y) => (y % 4 === 3 ? c : x === ((y >> 2) * 7 + 3) % 16 ? c : r() < 0.25 ? b : a)),
    vo: (p, a, b, c) => { const k = [...Array(16)].map(() => r()); p((x) => (k[x] < 0.28 ? c : r() < 0.3 ? b : a)); },
    khoanh: (p, a, b, c) => p((x, y) => { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d > 6.6 ? c : (d | 0) % 2 ? b : a; }),
    la: (p, a, b, c) => p((x, y) => { const q = r(); return q < 0.1 ? null : q < 0.34 ? c : q < 0.62 ? b : a; }),
    ngoi: (p, a, b, c) => p((x, y) => (y % 5 === 4 ? c : x % 4 === 3 ? c : x % 4 === 0 ? b : a)),
    tranh: (p, a, b, c) => { const k = [...Array(16)].map(() => r()); p((x, y) => (k[(x + (y >> 2) * 5) % 16] < 0.3 ? c : r() < 0.35 ? b : a)); },
    gian: (p, a, b, c) => p((x, y) => (x < 2 || x > 13 || y < 2 || y > 13 ? a : Math.abs(x - y) < 2 || Math.abs(15 - x - y) < 2 ? b : c === '-' ? null : c)),
    cuaSo: (p, a, b, c) => p((x, y) => (x > 2 && x < 13 && y > 2 && y < 13 ? (x === 7 || x === 8 || y === 7 ? b : (x + y) % 9 < 2 ? '#dff4ff' : c) : r() < 0.15 ? b : a)),
    toaNha: (p, a, b, c) => p((x, y) => (x % 5 < 3 && y % 5 < 3 && x < 14 && y < 14 ? (r() < 0.05 ? '#ffe9a0' : c) : a)),
    kinh: (p, a, b) => p((x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? b : (x + y) % 11 < 2 ? '#ffffff' : a)),
    vachDoc: (p, a, b, c) => p((x) => (x % 4 === 3 ? c : x % 4 === 2 ? b : a)), // rãnh cột Hy Lạp
    vachNgang: (p, a, b) => p((x, y) => ((y >> 2) % 2 ? a : b)),
    phu: (p, a, b, c) => { const k = [...Array(16)].map(() => 3 + (r() * 4 | 0)); p((x, y) => (y < k[x] ? a : r() < 0.2 ? c : b)); }, // cỏ / tuyết phủ mép trên
    kemChay: (p, a, b, c) => { const k = [...Array(8)].map(() => 3 + (r() * 9 | 0)); p((x, y) => (y < k[x >> 1] ? a : y === k[x >> 1] ? c : r() < 0.22 ? c : b)); }, // kem chảy giọt từ mép trên xuống cốt bánh
    com: (p, a, b) => p((x, y) => (r() < 0.11 ? ['#ff5d8f', '#ffd23f', '#57c7f2', '#7ed957', '#b469e0'][(r() * 5) | 0] : r() < 0.15 ? b : a)), // cốm màu rắc trên mặt kem
    soc: (p, a, b) => p((x, y) => (((x + y) >> 2) % 2 ? a : b)), // sọc chéo (nến)
    dau: (p, a, b) => { const S = ['.XXXXXX.', 'X......X', 'X.X..X.X', 'X......X', 'X.XXXX.X', 'X......X']; p((x, y) => (S[y >> 1 > 5 ? 5 : y >> 1][x >> 1] === 'X' ? b : a)); },
  };
  /** Khối: [mặt bên, mặt trên] theo bảng GACH của file mẫu */
  const layGach = (ten, mat) => {
    const khoa = ten + mat;
    if (gach.has(khoa)) return gach.get(khoa);
    const g = MAU.GACH[ten];
    if (!g) throw new Error('Thiếu gạch ' + ten);
    const [k, ...m] = mat === 't' && g.t ? g.t : g.b;
    hat = [...khoa].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) % 2147483000, 7) + 1;
    const kq = [0, 1, 2].map(() => {
      const c = cv(16, 16), x = c.getContext('2d'), d = x.createImageData(16, 16);
      VE[k]((f) => { for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const h = f(i, j); if (!h) continue; const [a, b, e] = hex(h), v = 1 + (r() - 0.5) * 0.07, o = (j * 16 + i) * 4; d.data[o] = a * v; d.data[o + 1] = b * v; d.data[o + 2] = e * v; d.data[o + 3] = 255; } }, ...m);
      x.putImageData(d, 0, 0);
      return c;
    });
    gach.set(khoa, kq);
    return kq;
  };

  // ─── Mô hình khối ───
  class Khoi {
    constructor() { this.m = new Map(); }
    k(x, y, z) { return x + 200 + (y + 200) * 512 + (z + 20) * 262144; }
    P(x, y, z, t, hinh) { x = Math.round(x); y = Math.round(y); z = Math.round(z); if (t) this.m.set(this.k(x, y, z), { x, y, z, t, hinh }); else this.m.delete(this.k(x, y, z)); return this; }
    lay(x, y, z) { return this.m.get(this.k(x, y, z)); }
    B(x, y, z, w, d, h, t) { for (let c = 0; c < h; c++) for (let b = 0; b < d; b++) for (let a = 0; a < w; a++) this.P(x + a, y + b, z + c, typeof t === 'function' ? t(a, b, c) : t); return this; }
    /** Tường rỗng (không mái, không nền) */
    T(x, y, z, w, d, h, t) { for (let c = 0; c < h; c++) for (let b = 0; b < d; b++) for (let a = 0; a < w; a++) if (!a || !b || a === w - 1 || b === d - 1) this.P(x + a, y + b, z + c, typeof t === 'function' ? t(a, b, c) : t); return this; }
    S(cx, cy, cz, rx, ry, rz, t) { for (let z = Math.ceil(cz - rz); z <= cz + rz; z++) for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2; if (d <= 1.02) this.P(x, y, z, typeof t === 'function' ? t(x, y, z, d) : t); } return this; }
    C(cx, cy, z0, rr, h, t) { for (let z = 0; z < h; z++) { const q = typeof rr === 'function' ? rr(z) : rr; for (let y = Math.ceil(cy - q); y <= cy + q; y++) for (let x = Math.ceil(cx - q); x <= cx + q; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= q * q + 0.3) this.P(x, y, z0 + z, typeof t === 'function' ? t(x, y, z) : t); } return this; }
  }

  const TH = (33 * Math.PI) / 180, PH = (31 * Math.PI) / 180;
  const NANG = [-0.55, 0.42, 0.85];
  function dung(ten, md) {
    const K = new Khoi();
    hat = 77 + ten.length * 131;
    md.f(K, r);
    const vs = [...K.m.values()].sort((a, b) => a.x - b.x || a.y - b.y || a.z - b.z);
    const xs = vs.map((v) => v.x), ys = vs.map((v) => v.y), zs = vs.map((v) => v.z);
    const bx = [Math.min(...xs), Math.max(...xs) + 1], by = [Math.min(...ys), Math.max(...ys) + 1], bz = Math.max(...zs) + 1;
    // Công trình lớn: khối nhỏ lại (46 đơn vị thế giới thay 64) cho vừa map và nhẹ atlas
    const lon = Math.max(bx[1] - bx[0], by[1] - by[0], bz) > 13;
    const pp = md.pp ?? (lon ? 23 : 32), S = pp * 2; // vẽ gấp đôi rồi thu nhỏ cho mép mịn
    const ex = [Math.cos(TH) * S, Math.sin(TH) * Math.sin(PH) * S], ey = [-Math.sin(TH) * S, Math.cos(TH) * Math.sin(PH) * S], ez = [0, -Math.cos(PH) * S];
    const chieu = (x, y, z) => [x * ex[0] + y * ey[0], x * ex[1] + y * ey[1] + z * ez[1]];
    const LE = md.bien ? 0 : Math.min(9, bz * 0.75) + 1;
    const goc = []; for (const x of [bx[0], bx[1] + LE]) for (const y of [by[0] - LE, by[1]]) for (const z of [Math.min(0, ...zs), bz]) goc.push(chieu(x, y, z));
    const x0 = Math.min(...goc.map((p) => p[0])) - 8, y0 = Math.min(...goc.map((p) => p[1])) - 8, x1 = Math.max(...goc.map((p) => p[0])) + 8, y1 = Math.max(...goc.map((p) => p[1])) + 8;
    const c = cv(Math.ceil(x1 - x0), Math.ceil(y1 - y0)), g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const dac = (x, y, z) => { const v = K.lay(Math.floor(x), Math.floor(y), Math.floor(z)); return !!v && !v.hinh && !MAU.GACH[v.t].trong; };
    const bong = (x, y, z) => { for (let i = 1; i < 60; i++) { const s = i * 0.45, c2 = z + NANG[2] * s; if (c2 > bz) return false; if (dac(x + NANG[0] * s, y + NANG[1] * s, c2)) return true; } return false; };
    const mat = (o, u, v) => g.setTransform(u[0], u[1], v[0], v[1], o[0] - x0, o[1] - y0);
    // Bóng đổ trên đất
    if (!md.bien) for (let x = bx[0] - 1; x < bx[1] + LE; x += 0.5) for (let y = by[0] - LE; y < by[1] + 1; y += 0.5) if (!dac(x + 0.25, y + 0.25, 0.1) && bong(x + 0.25, y + 0.25, 0.02)) { mat(chieu(x, y, 0), ex, ey); g.fillStyle = 'rgba(16,20,34,0.3)'; g.fillRect(0, 0, 0.5, 0.5); }
    const ney = [-ey[0], -ey[1]], nez = [0, -ez[1]];
    const am = [];
    const ve = (v) => {
      const G = MAU.GACH[v.t];
      if (G.cay) { // cây nhỏ: hai tấm chéo như hoa / cỏ
        const an = layCay(v.t, G);
        for (const [a, b] of [[[0.12, 0.88], [0.88, 0.12]], [[0.12, 0.12], [0.88, 0.88]]]) {
          const o = chieu(v.x + a[0], v.y + a[1], v.z + 1), e = chieu(v.x + b[0], v.y + b[1], v.z + 1);
          mat(o, [e[0] - o[0], e[1] - o[1]], nez); g.drawImage(an, 0, 0, 1, 1);
        }
        return;
      }
      const [a0, b0, c0, a1, b1, c1] = v.hinh ?? [0, 0, 0, 1, 1, 1];
      const X = v.x, Y = v.y, Z = v.z, day = !v.hinh;
      const bt = (Math.abs(Math.imul(X * 73856093 ^ Y * 19349663 ^ Z * 83492791, 2654435761)) >>> 5) % 3;
      const che = (x, y, z) => { const n = K.lay(x, y, z); return !!n && !n.hinh && (!MAU.GACH[n.t].trong || n.t === v.t); };
      const phang = (loai, o, u, w, du, dv, sx, sy, toi, bongO, ao) => {
        mat(o, u, w);
        g.globalAlpha = G.mo ?? 1;
        const an = layGach(v.t, loai)[bt];
        g.drawImage(an, sx * 16, sy * 16, Math.max(1, du * 16), Math.max(1, dv * 16), -0.012, -0.012, du + 0.024, dv + 0.024);
        g.globalAlpha = 1;
        if (G.sang) return;
        if (toi) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(18,16,44,${toi})`; g.fillRect(-0.012, -0.012, du + 0.024, dv + 0.024); }
        g.globalCompositeOperation = 'source-atop';
        if (bongO) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const q = bongO(i * 0.5 + 0.25, j * 0.5 + 0.25); if (bong(...q)) { g.fillStyle = 'rgba(14,16,46,0.3)'; g.fillRect(i * 0.5 * du - 0.006, j * 0.5 * dv - 0.006, 0.5 * du + 0.012, 0.5 * dv + 0.012); } }
        for (const [co, gx0, gy0, gx1, gy1] of ao || []) if (co) { const gr = g.createLinearGradient(gx0, gy0, gx1, gy1); gr.addColorStop(0, 'rgba(10,8,30,0.34)'); gr.addColorStop(1, 'rgba(10,8,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1, 1); }
        g.globalCompositeOperation = 'source-over';
      };
      const e = 0.03;
      if (!(day && che(X + 1, Y, Z))) phang('b', chieu(X + a1, Y + b1, Z + c1), ney, nez, b1 - b0, c1 - c0, 0, 1 - c1, 0.4, null, day && [[dac(X + 1.5, Y + 0.5, Z - 0.5) || Z === 0, 0, 1, 0, 0.55]]);
      if (!(day && che(X, Y + 1, Z))) phang('b', chieu(X + a0, Y + b1, Z + c1), ex, nez, a1 - a0, c1 - c0, a0, 1 - c1, 0.1, (u, w) => [X + a0 + u * (a1 - a0), Y + b1 + e, Z + c1 - w * (c1 - c0)], day && [[dac(X + 0.5, Y + 1.5, Z - 0.5) || Z === 0, 0, 1, 0, 0.55]]);
      if (!(day && che(X, Y, Z + 1))) phang('t', chieu(X + a0, Y + b0, Z + c1), ex, ey, a1 - a0, b1 - b0, a0, b0, 0, (u, w) => [X + a0 + u * (a1 - a0), Y + b0 + w * (b1 - b0), Z + c1 + e], day && [[dac(X - 0.5, Y + 0.5, Z + 1.5), 0, 0, 0.5, 0], [dac(X + 0.5, Y - 0.5, Z + 1.5), 0, 0, 0, 0.5], [dac(X + 1.5, Y + 0.5, Z + 1.5), 1, 0, 0.5, 0]]);
      am.push(v.t);
    };
    const layCay = (t, G) => { if (!gach.has(t)) { const a = cv(16, 16), x = a.getContext('2d'); G.cay.forEach((d, j) => [...d].forEach((ch, i) => { const m = G.mau[ch]; if (m) { x.fillStyle = m; x.fillRect(i, 16 - G.cay.length + j, 1, 1); } })); gach.set(t, a); } return gach.get(t); };
    vs.forEach(ve);
    g.setTransform(1, 0, 0, 1, 0, 0);
    // Thu nhỏ một nửa, cắt sát hình
    const n = cv(Math.ceil(c.width / 2), Math.ceil(c.height / 2)), nx = n.getContext('2d', { willReadFrequently: true });
    nx.imageSmoothingQuality = 'high'; nx.drawImage(c, 0, 0, n.width, n.height);
    const D = nx.getImageData(0, 0, n.width, n.height).data;
    let l = 1e9, t = 1e9, p = 0, d = 0;
    for (let j = 0; j < n.height; j++) for (let i = 0; i < n.width; i++) if (D[(j * n.width + i) * 4 + 3] > 6) { l = Math.min(l, i); p = Math.max(p, i); t = Math.min(t, j); d = Math.max(d, j); }
    const ny = md.neo === 'truoc' ? by[1] - 1 : (by[0] + by[1]) / 2, nn = chieu((bx[0] + bx[1]) / 2, md.neoY ?? ny, 0);
    // Khung thân thật (không kể bóng đổ) tính từ chân, theo điểm ảnh: trái, phải, cao, xuống
    const than = [0, 0, 0, 0];
    for (const X of bx) for (const Y of by) for (const Z of [0, bz]) { const q = chieu(X, Y, Z), dx = (q[0] - nn[0]) / 2, dy = (q[1] - nn[1]) / 2; than[0] = Math.max(than[0], -dx); than[1] = Math.max(than[1], dx); than[2] = Math.max(than[2], -dy); than[3] = Math.max(than[3], dy); }
    // Màu mảnh vỡ: ba khối hay gặp nhất
    const dem = {}; for (const q of am) dem[q] = (dem[q] ?? 0) + 1;
    const mau = Object.entries(dem).filter(([q]) => MAU.GACH[q].b).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([q]) => MAU.GACH[q].b[1]);
    return { ten, cv: n, l, t, w: p - l + 1, h: d - t + 1, ax: Math.round((nn[0] - x0) / 2) - l, ay: Math.round((nn[1] - y0) / 2) - t, k: +((md.u ?? (lon ? 46 : 64)) / pp).toFixed(4), than: than.map(Math.round), mau,
      // Nền chân công trình (`nen` = [x0, y0, x1, y1] theo khối): 4 góc hình bình hành trên mặt đất, tính từ chân, theo điểm ảnh (tools/tao-acropolis.cjs)
      nen: md.nen && [[0, 1], [2, 1], [2, 3], [0, 3]].map(([i, j]) => { const q = chieu(md.nen[i], md.nen[j], 0); return [(q[0] - nn[0]) / 2, (q[1] - nn[1]) / 2]; }) };
  }

  const ds = Object.entries(MAU.HINH).map(([t, m]) => dung(t, m)).sort((a, b) => b.h - a.h);
  const AW = 4096; let x = 0, y = 0, cao = 0;
  for (const d of ds) { if (x + d.w + 4 > AW) { x = 0; y += cao; cao = 0; } d.x = x + 2; d.y = y + 2; x += d.w + 4; cao = Math.max(cao, d.h + 4); }
  const A = cv(AW, y + cao), ax = A.getContext('2d'), meta = {};
  for (const d of ds) { ax.drawImage(d.cv, d.l, d.t, d.w, d.h, d.x, d.y, d.w, d.h); meta[d.ten] = { sx: d.x, sy: d.y, w: d.w, h: d.h, ax: d.ax, ay: d.ay, k: d.k, than: d.than, mau: d.mau }; }

  // ─── Khối đất: mỗi loại một hàng, 8 biến thể mặt trên (2 cái cuối có hoa / cỏ / sỏi) + 2 mặt đứng (lớp mặt, lớp sâu) ───
  const loai = Object.keys(MAU.DAT), T = cv(160, loai.length * 16), tx = T.getContext('2d');
  loai.forEach((t, j) => {
    const m = MAU.DAT[t];
    hat = 991 + j * 77;
    for (let i = 0; i < 8; i++) {
      const sang = 1 + ((i % 4) - 1.5) * 0.014;
      for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) {
        const q = r();
        let c = hex(q < 0.13 ? m.m[1] : q < 0.22 ? m.m[2] : m.m[0]);
        if (m.soc && (v % 8) === 7) c = hex(m.soc);
        const s = sang * (1 + (r() - 0.5) * 0.02);
        tx.fillStyle = `rgb(${c.map((z) => Math.min(255, z * s) | 0)})`; tx.fillRect(i * 16 + u, j * 16 + v, 1, 1);
      }
      if (i >= 6) for (const [px, py, h] of m.deco?.[i - 6] ?? []) { tx.fillStyle = h; tx.fillRect(i * 16 + px, j * 16 + py, 2, 2); }
    }
    m.vach.forEach((g, i) => { hat = 5 + j; const [k, ...mm] = g; VE[k]((f) => { for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) { tx.fillStyle = f(u, v) ?? '#000'; tx.fillRect((8 + i) * 16 + u, j * 16 + v, 1, 1); } }, ...mm); });
  });
  return { meta, h: A.height, png: A.toDataURL(), canh: A.toDataURL('image/webp', 0.86), dat: T.toDataURL('image/png'), loai, nen: Object.fromEntries(ds.map((d) => [d.ten, d.nen])) };
}

if (require.main !== module) module.exports = { may };
else (async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', (e) => console.log('LỖI', e.message));
  const mau = fs.readFileSync(path.join(__dirname, 'tao-canh-khoi-mau.js'), 'utf8');
  const kq = await p.evaluate(`(() => { ${mau}\n return (${may.toString()})({ GACH, HINH, DAT }); })()`); await b.close();
  const ra = path.join(GOC, 'public/assets/game/khoi'); fs.mkdirSync(ra, { recursive: true });
  const ghi = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  ghi(path.join(ra, 'canh.webp'), kq.canh);
  ghi(path.join(ra, 'dat.png'), kq.dat);
  if (process.argv[2]) ghi(path.join(process.argv[2], 'canh.png'), kq.png);
  const dong = Object.entries(kq.meta).map(([t, m]) => `  ${t}: ${JSON.stringify(m).replace(/"(\w+)":/g, '$1: ').replace(/"/g, "'").replace(/,(?=\S)/g, ', ')},`).join('\n');
  fs.writeFileSync(path.join(GOC, 'src/game/khoi-hinh.ts'), `// Sinh bởi tools/tao-canh-khoi.cjs (không sửa tay): khung từng cảnh vật khối vuông trong khoi/canh.webp; (ax, ay) = điểm chân trong khung,\n// k = đơn vị thế giới mỗi điểm ảnh, than = thân thật tính từ chân (trái, phải, cao, xuống; điểm ảnh), mau = màu mảnh vỡ khi bị chưởng phá\nexport interface KhungHinh { sx: number; sy: number; w: number; h: number; ax: number; ay: number; k: number; than: number[]; mau: string[] }\nexport const HINH_KHOI = {\n${dong}\n} satisfies Record<string, KhungHinh>;\nexport type TenHinh = keyof typeof HINH_KHOI;\n/** Hàng của từng loại đất trong khoi/dat.png (8 biến thể mặt trên + 2 mặt đứng, mỗi ô 16 × 16) */\nexport const HANG_DAT = ${JSON.stringify(Object.fromEntries(kq.loai.map((t, i) => [t, i]))).replace(/"/g, '').replace(/([:,])/g, '$1 ').replace(/[{}]/g, (c) => (c === '{' ? '{ ' : ' }'))} as const;\nexport type Dat = keyof typeof HANG_DAT;\n`);
  console.log(Object.keys(kq.meta).length, 'hình, cao', kq.h);
})();

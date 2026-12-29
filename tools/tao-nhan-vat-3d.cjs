// Dựng lưới 3D các nhân vật riêng của game (Cua Giáp, Cú Thần, Ma Gương, Vua Gà) cho Đảo Sinh Tồn và map đua ngựa.
// Hình khai báo bằng hàm khoảng cách (SDF) trong tools/nhan-vat-3d/*.glsl (tự thiết kế, không ảnh ngoài); script lấy mẫu trên lưới bằng WebGL2,
// bọc mặt (surface nets), tô màu + bóng khuất theo đỉnh, rút gọn thành 2 mức chi tiết rồi ghi web/public/assets/game/nhan-vat-3d.bin.
// Chạy: npm i --no-save meshoptimizer@1 (ở thư mục nào cũng được, trỏ NODE_PATH tới node_modules đó) rồi node tools/tao-nhan-vat-3d.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const G = path.join(__dirname, 'nhan-vat-3d'), RA = path.join(__dirname, '../web/public/assets/game/nhan-vat-3d.bin');
const doc = (n) => fs.readFileSync(path.join(G, n + '.glsl'), 'utf8');
const TEN = ['cua', 'cu', 'guong', 'ga'];
/** [số tam giác gần, xa] từng phần: thân, tay, chân */
const DICH = [[6000, 1300], [900, 220], [500, 140]];
const O = 0.0135;

/** Chạy trong trình duyệt: trả về { p, n, c } (n.w = độ bóng) và chỉ số tam giác */
async function luoi({ src, buoc }) {
  const cv = document.createElement('canvas'), g = cv.getContext('webgl2');
  if (!g.getExtension('EXT_color_buffer_float')) throw new Error('thiếu EXT_color_buffer_float');
  const ct = (fs) => {
    const P = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, fs]]) {
      const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h);
      if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h));
      g.attachShader(P, h);
    }
    g.linkProgram(P); return P;
  };
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const ve = (P, w, h, dat) => {
    const t = g.createTexture(), f = g.createFramebuffer();
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA32F, w, h);
    g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0);
    g.viewport(0, 0, w, h); g.useProgram(P); dat(P);
    g.drawArrays(g.TRIANGLES, 0, 3);
    const o = new Float32Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.FLOAT, o);
    g.deleteTexture(t); g.deleteFramebuffer(f); return o;
  };
  const LAT = ct(src + '\nuniform vec3 o0;uniform float h;uniform int W,nx;void main(){ivec2 q=ivec2(gl_FragCoord.xy);O=vec4(map(o0+h*vec3(float(q.x%nx),float(q.y),float(q.x/nx))).d);}');
  // Lấy mẫu cả hộp: xếp nhiều lát z cạnh nhau trong một ảnh
  const mau = (o0, n, h) => {
    const [nx, ny, nz] = n, d = new Float32Array(nx * ny * nz), kz = Math.max(1, Math.floor(2048 / nx));
    for (let z = 0; z < nz; z += kz) {
      const r = ve(LAT, nx * kz, ny, (P) => { g.uniform3f(g.getUniformLocation(P, 'o0'), o0[0], o0[1], o0[2] + z * h); g.uniform1f(g.getUniformLocation(P, 'h'), h); g.uniform1i(g.getUniformLocation(P, 'nx'), nx); });
      for (let k = 0; k < kz && z + k < nz; k++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) d[x + nx * (y + ny * (z + k))] = r[(y * nx * kz + k * nx + x) * 4];
    }
    return d;
  };
  // Dò thô tìm hộp bao
  const H = 0.05, o0 = [-1.6, -0.15, -1.6], n0 = [65, 64, 65], t = mau(o0, n0, H), lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let z = 0, i = 0; z < n0[2]; z++) for (let y = 0; y < n0[1]; y++) for (let x = 0; x < n0[0]; x++, i++) if (t[i] < H) [x, y, z].forEach((v, k) => { const w = o0[k] + v * H; lo[k] = Math.min(lo[k], w); hi[k] = Math.max(hi[k], w); });
  if (lo[0] > hi[0]) return null;
  const o = lo.map((v) => v - 0.04), n = o.map((v, k) => Math.ceil((hi[k] + 0.04 - v) / buoc) + 1), d = mau(o, n, buoc), [nx, ny, nz] = n;
  // Surface nets
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], idx = (x, y, z) => x + nx * (y + ny * z);
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const v = []; let am = 0;
    for (let k = 0; k < 8; k++) { const q = d[idx(x + (k & 1), y + ((k >> 1) & 1), z + (k >> 2))]; v.push(q); if (q < 0) am++; }
    if (!am || am === 8) continue;
    let sx = 0, sy = 0, sz = 0, s = 0;
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const u = v[a], w = v[a | b]; if (u < 0 === w < 0) continue; const e = u / (u - w); sx += (a & 1) + (b === 1 ? e : 0); sy += ((a >> 1) & 1) + (b === 2 ? e : 0); sz += (a >> 2) + (b === 4 ? e : 0); s++; }
    id[idx(x, y, z)] = P.length / 3;
    P.push(o[0] + (x + sx / s) * buoc, o[1] + (y + sy / s) * buoc, o[2] + (z + sz / s) * buoc);
  }
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const a = d[idx(x, y, z)] < 0;
    for (const [X, Y, Z, q] of [[1, 0, 0, [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]]], [0, 1, 0, [[0, 0, 0], [0, 0, -1], [-1, 0, -1], [-1, 0, 0]]], [0, 0, 1, [[0, 0, 0], [-1, 0, 0], [-1, -1, 0], [0, -1, 0]]]]) {
      if (a === d[idx(x + X, y + Y, z + Z)] < 0) continue;
      const c = q.map(([i, j, k]) => id[idx(x + i, y + j, z + k)]);
      if (a) I.push(c[0], c[1], c[2], c[0], c[2], c[3]); else I.push(c[0], c[2], c[1], c[0], c[3], c[2]);
    }
  }
  // Kéo đỉnh về đúng mặt, lấy pháp tuyến, màu, bóng khuất
  const sn = P.length / 3, w = 1024, h = Math.ceil(sn / w), vt = new Float32Array(w * h * 4);
  for (let i = 0; i < sn; i++) vt.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], i * 4);
  g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, w, h, 0, g.RGBA, g.FLOAT, vt);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST);
  const DINH = ct(src + `
uniform sampler2D T;uniform int kieu;
vec3 nor(vec3 p){vec2 e=vec2(1,-1)*.003;return normalize(e.xyy*map(p+e.xyy).d+e.yyx*map(p+e.yyx).d+e.yxy*map(p+e.yxy).d+e.xxx*map(p+e.xxx).d+1e-9);}
void main(){vec3 p=texelFetch(T,ivec2(gl_FragCoord.xy),0).xyz;vec3 n=nor(p);
 for(int i=0;i<3;i++)p-=n*clamp(map(p).d,-.006,.006);n=nor(p);M m=map(p);
 if(kieu==0){O=vec4(p,1);return;}if(kieu==1){O=vec4(n,m.g);return;}
 float o=0.,s=1.;for(int i=1;i<=5;i++){float h=.05*float(i);o+=(h-map(p+n*h).d)*s;s*=.75;}o=clamp(1.-1.3*o,0.,1.);
 O=vec4(clamp(m.c,0.,1.)*mix(vec3(.5,.45,.58),vec3(1.),m.g>1.?1.:o),1);}`);
  const lay = (k) => { const r = ve(DINH, w, h, (Q) => { g.uniform1i(g.getUniformLocation(Q, 'T'), 0); g.uniform1i(g.getUniformLocation(Q, 'kieu'), k); }); return Array.from(r.subarray(0, sn * 4)); };
  return { p: lay(0), n: lay(1), c: lay(2), i: I };
}

(async () => {
  const { MeshoptSimplifier: S } = require('meshoptimizer');
  await S.ready;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const phan = [], khoi = [];
  let dai = 0;
  const them = (u) => { const a = dai, bf = Buffer.from(u.buffer, u.byteOffset, u.byteLength); khoi.push(bf); dai += bf.length; const du = (4 - (dai % 4)) % 4; khoi.push(Buffer.alloc(du)); dai += du; return a; };
  const kq = await Promise.all(TEN.map(async (ten) => {
    const pg = await b.newPage(), ds = [];
    for (let k = 0; k < 3; k++) ds.push(await pg.evaluate(luoi, { src: doc('lib').replace('#version 300 es\n', `#version 300 es\n#define PHAN ${k}\n`) + doc(ten), buoc: O }));
    return ds;
  }));
  await b.close();
  kq.forEach((ds, q) => ds.forEach((m, k) => {
    if (!m) return;
    const n = m.p.length / 4, P = new Float32Array(n * 3), A = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { P[i * 3 + j] = m.p[i * 4 + j]; A[i * 6 + j] = m.n[i * 4 + j]; A[i * 6 + 3 + j] = m.c[i * 4 + j]; }
    let I = new Uint32Array(m.i);
    const goc = I.length / 3, muc = DICH[k].map((d, l) => (I = S.simplifyWithAttributes(I, P, 3, A, 6, l ? [0.15, 0.15, 0.15, 0.5, 0.5, 0.5] : [0.25, 0.25, 0.25, 1.2, 1.2, 1.2], null, d * 3, 1, l ? ['Prune'] : [])[0]));
    // Chỉ giữ đỉnh còn dùng; mức xa dùng chung đỉnh với mức gần
    const moi = new Map(), id = (v) => { let r = moi.get(v); if (r === undefined) moi.set(v, (r = moi.size)); return r; };
    const chi = muc.map((x) => Uint16Array.from(x, id)), V = Buffer.alloc(moi.size * 16);
    if (moi.size > 65535) throw new Error('quá nhiều đỉnh');
    for (const [v, i] of moi) {
      for (let j = 0; j < 3; j++) { V.writeInt16LE(Math.round(m.p[v * 4 + j] * 10000), i * 16 + j * 2); V.writeInt8(Math.round(m.n[v * 4 + j] * 127), i * 16 + 8 + j); V.writeUInt8(Math.round(m.c[v * 4 + j] * 255), i * 16 + 12 + j); }
      V.writeUInt8(Math.round(Math.min(1.25, m.n[v * 4 + 3]) * 100), i * 16 + 11);
    }
    phan.push({ ten: TEN[q], phan: k, v: them(V), sv: moi.size, i: chi.map((c) => [them(c), c.length]) });
    console.log(TEN[q], k, 'gốc', goc, '→', muc.map((x) => x.length / 3).join(' / '), 'đỉnh', moi.size);
  }));
  let dau = JSON.stringify(phan);
  dau = dau.padEnd(Math.ceil(Buffer.byteLength(dau) / 4) * 4);
  const l = Buffer.alloc(4); l.writeUInt32LE(dau.length);
  fs.writeFileSync(RA, Buffer.concat([l, Buffer.from(dau), ...khoi]));
  console.log(RA, fs.statSync(RA).size);
})();

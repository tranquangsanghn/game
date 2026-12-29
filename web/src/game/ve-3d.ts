// Bộ vẽ WebGL2 nhỏ cho Đảo Sinh Tồn (góc nhìn thứ nhất) và đua ngựa: gom mặt chữ nhật vào lưới (Luoi), một chương trình tô gạch + sương mù, một chương trình
// tô mặt đất (tra lưới ô), một chương trình vẽ trời. Không biết gì về trận đấu; ve-the-gioi-st.ts và canh-dua.ts gọi.
// Toạ độ thế giới: x đông, y nam, z lên (đơn vị như bản đồ). Hướng nhìn = (cos, sin) như `huong` trong sinh-ton.ts.
import type { Da, HopVe, Truc, V3 } from './ve-khoi';
import { tepNv3, type VeNv } from './nhan-vat-3d';

export type Mau = readonly [number, number, number, number];
const nhoMau = new Map<string, Mau>();
/** Màu hex → [r, g, b, 255] (có nhớ lại) */
export function rgb(m: string): Mau {
  let r = nhoMau.get(m);
  if (!r) {
    const n = parseInt(m.slice(1), 16);
    r = [n >> 16, (n >> 8) & 255, n & 255, 255];
    nhoMau.set(m, r);
  }
  return r;
}
/** Độ sáng của mặt có pháp tuyến n (nắng từ phía tây, trên cao) */
const sang = (nx: number, ny: number, nz: number) => 0.79 - 0.11 * nx + 0.05 * ny + 0.21 * nz;

/** 7 số mỗi đỉnh: vị trí, uv, lớp ảnh, màu (4 byte) */
const SO_DINH = 7;
/** Lưới mặt chữ nhật (4 đỉnh mỗi mặt), tự nới khi đầy */
export class Luoi {
  f: Float32Array;
  private c: Uint8Array;
  /** số mặt đã thêm */ n = 0;
  constructor(cho = 64) {
    this.f = new Float32Array(cho * 4 * SO_DINH);
    this.c = new Uint8Array(this.f.buffer);
  }
  xoa(): void { this.n = 0; }
  private noi(): void {
    const f = new Float32Array(this.f.length * 2);
    f.set(this.f);
    this.f = f;
    this.c = new Uint8Array(f.buffer);
  }
  /** Mặt chữ nhật: góc g, cạnh ngang u (trái → phải khi nhìn vào mặt), cạnh dọc v (trên → dưới); uv từ (u0, v0) tới (u1, v1) */
  mat(gx: number, gy: number, gz: number, ux: number, uy: number, uz: number, vx: number, vy: number, vz: number,
    u0: number, v0: number, u1: number, v1: number, lop: number, r: number, g: number, b: number, a: number): void {
    if ((this.n + 1) * 4 * SO_DINH > this.f.length) this.noi();
    const f = this.f, c = this.c;
    let i = this.n * 4 * SO_DINH;
    for (let k = 0; k < 4; k++) {
      const p = k === 1 || k === 2 ? 1 : 0, q = k > 1 ? 1 : 0;
      f[i] = gx + ux * p + vx * q; f[i + 1] = gy + uy * p + vy * q; f[i + 2] = gz + uz * p + vz * q;
      f[i + 3] = p ? u1 : u0; f[i + 4] = q ? v1 : v0; f[i + 5] = lop;
      const j = (i + 6) * 4;
      c[j] = r; c[j + 1] = g; c[j + 2] = b; c[j + 3] = a;
      i += SO_DINH;
    }
    this.n++;
  }
  /** Mặt 4 góc tự do (đất dốc): góc theo chiều kim đồng hồ khi nhìn vào mặt, bắt đầu từ trên trái; uv từ (u0, v0) tới (u1, v1) */
  goc4(p: readonly [number, number, number, number, number, number, number, number, number, number, number, number], u0: number, v0: number, u1: number, v1: number, lop: number, r: number, g: number, b: number, a = 255): void {
    if ((this.n + 1) * 4 * SO_DINH > this.f.length) this.noi();
    const f = this.f, c = this.c;
    let i = this.n * 4 * SO_DINH;
    for (let k = 0; k < 4; k++) {
      f[i] = p[k * 3]!; f[i + 1] = p[k * 3 + 1]!; f[i + 2] = p[k * 3 + 2]!;
      f[i + 3] = k === 1 || k === 2 ? u1 : u0; f[i + 4] = k > 1 ? v1 : v0; f[i + 5] = lop;
      const j = (i + 6) * 4;
      c[j] = Math.min(255, r); c[j + 1] = Math.min(255, g); c[j + 2] = Math.min(255, b); c[j + 3] = a;
      i += SO_DINH;
    }
    this.n++;
  }
  get duLieu(): Float32Array { return this.f.subarray(0, this.n * 4 * SO_DINH); }

  /** Hộp thẳng trục đứng yên. lop = [bên, trên, dưới]; vua = kéo giãn đúng 1 ảnh mỗi mặt, không thì lát theo toạ độ thế giới (60 đơn vị một gạch) */
  hop(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, lop: readonly [number, number, number], mau: Mau, vua = false, duoi = true): void {
    const [r, g, b, a] = mau, w = x1 - x0, d = y1 - y0, h = z1 - z0;
    if (w <= 0 || d <= 0 || h <= 0) return;
    const o = (k: number, gx: number, gy: number, gz: number, ux: number, uy: number, vx: number, vy: number, vz: number, u0: number, u1: number, v0: number, v1: number, l: number) =>
      this.mat(gx, gy, gz, ux, uy, 0, vx, vy, vz, vua ? 0 : u0 / 60, vua ? 0 : v0 / 60, vua ? 1 : u1 / 60, vua ? 1 : v1 / 60, l, r * k, g * k, b * k, a);
    o(sang(0, 1, 0), x0, y1, z1, w, 0, 0, 0, -h, x0, x1, -z1, -z0, lop[0]);
    o(sang(0, -1, 0), x1, y0, z1, -w, 0, 0, 0, -h, -x1, -x0, -z1, -z0, lop[0]);
    o(sang(1, 0, 0), x1, y1, z1, 0, -d, 0, 0, -h, -y1, -y0, -z1, -z0, lop[0]);
    o(sang(-1, 0, 0), x0, y0, z1, 0, d, 0, 0, -h, y0, y1, -z1, -z0, lop[0]);
    o(1, x0, y0, z1, w, 0, 0, d, 0, x0, x1, y0, y1, lop[1]);
    if (duoi) o(sang(0, 0, -1), x0, y1, z0, w, 0, 0, -d, 0, x0, x1, -y1, -y0, lop[2]);
  }

  /** Các hộp của một mô hình (ve-khoi.ts) đặt ở (x, y, z), phóng tl. da = dán ảnh da ở lớp `lop` (toạ độ ảnh chia cho `co`), không thì tô màu đặc ở lớp `lop` */
  moHinh(ds: HopVe[], t: Truc, x: number, y: number, z: number, tl: number, lop: number, da: Da | null = null, co = 1, sangThem = 1): void {
    for (const h of ds) {
      const c = Math.cos(h.vung), s = Math.sin(h.vung), r = t.r;
      const f: V3 = [t.f[0] * c + t.u[0] * s, t.f[1] * c + t.u[1] * s, t.f[2] * c + t.u[2] * s];
      const u: V3 = [t.u[0] * c - t.f[0] * s, t.u[1] * c - t.f[1] * s, t.u[2] * c - t.f[2] * s];
      const ox = x + (t.f[0] * h.a + r[0] * h.b + t.u[0] * h.z) * tl, oy = y + (t.f[1] * h.a + r[1] * h.b + t.u[1] * h.z) * tl, oz = z + (t.f[2] * h.a + r[2] * h.b + t.u[2] * h.z) * tl;
      const A = (h.a1 - h.a0) * tl, B = (h.b1 - h.b0) * tl, Z = (h.z1 - h.z0) * tl;
      const m = h.mau ? rgb(h.mau) : null, al = Math.round((h.mo ?? 1) * 255);
      // Góc của mặt i, cạnh ngang (trục e, độ dài le), cạnh dọc (trục k, độ dài lk), pháp tuyến n × dau
      const o = (i: number, a: number, b: number, zz: number, e: V3, le: number, k: V3, lk: number, n: V3, dau: number) => {
        const gx = ox + (f[0] * a + r[0] * b + u[0] * zz) * tl, gy = oy + (f[1] * a + r[1] * b + u[1] * zz) * tl, gz = oz + (f[2] * a + r[2] * b + u[2] * zz) * tl;
        const q = sang(n[0] * dau, n[1] * dau, n[2] * dau) * sangThem;
        let u0 = 0, v0 = 0, u1 = 1, v1 = 1;
        if (da && h.phan) { const p = h.phan.mat[i]!, le2 = 0.02; u0 = (p[0] + le2) / co; v0 = (p[1] + le2) / co; u1 = (p[0] + p[2] - le2) / co; v1 = (p[1] + p[3] - le2) / co; }
        const [R, G, B2] = m ?? [255, 255, 255];
        this.mat(gx, gy, gz, e[0] * le, e[1] * le, e[2] * le, k[0] * lk, k[1] * lk, k[2] * lk, u0, v0, u1, v1, lop, Math.min(255, R * q), Math.min(255, G * q), Math.min(255, B2 * q), al);
      };
      o(0, h.a1, h.b1, h.z1, r, -B, u, -Z, f, 1);
      o(1, h.a0, h.b0, h.z1, r, B, u, -Z, f, -1);
      o(2, h.a0, h.b1, h.z1, f, A, u, -Z, r, 1);
      o(3, h.a1, h.b0, h.z1, f, -A, u, -Z, r, -1);
      o(4, h.a1, h.b0, h.z1, r, B, f, -A, u, 1);
      o(5, h.a0, h.b0, h.z0, r, B, f, A, u, -1);
    }
  }
}

/** Camera của một nửa màn hình: vị trí, hướng nhìn ngang / dọc, nghiêng đầu, tan nửa góc nhìn */
export interface Cam { x: number; y: number; z: number; goc: number; doc: number; nghieng: number; tx: number; ty: number }
export interface TrucCam { r: V3; u: V3; f: V3 }
export function trucCam(c: Cam): TrucCam {
  const cg = Math.cos(c.goc), sg = Math.sin(c.goc), cd = Math.cos(c.doc), sd = Math.sin(c.doc), cn = Math.cos(c.nghieng), sn = Math.sin(c.nghieng);
  const r: V3 = [-sg, cg, 0], u: V3 = [-cg * sd, -sg * sd, cd];
  return {
    f: [cg * cd, sg * cd, sd],
    r: [r[0] * cn + u[0] * sn, r[1] * cn + u[1] * sn, r[2] * cn + u[2] * sn],
    u: [u[0] * cn - r[0] * sn, u[1] * cn - r[1] * sn, u[2] * cn - r[2] * sn],
  };
}

/** Trần hệ số điểm ảnh của canvas 3D (Đảo Sinh Tồn, đua ngựa) cho nhẹ máy */
export const DPR_3D = 1.5;

/** Quả cầu tâm (x, y, z) bán kính r có chạm vào khung nhìn của camera không (cả ngang lẫn dọc); t = trucCam(c) */
export function trongNhin(c: Cam, t: TrucCam, x: number, y: number, z: number, r: number): boolean {
  const dx = x - c.x, dy = y - c.y, dz = z - c.z, q = Math.max(0, dx * t.f[0] + dy * t.f[1] + dz * t.f[2]);
  if (dx * t.f[0] + dy * t.f[1] + dz * t.f[2] < -r) return false;
  return Math.abs(dx * t.r[0] + dy * t.r[1] + dz * t.r[2]) < q * c.tx + r * Math.sqrt(1 + c.tx * c.tx)
    && Math.abs(dx * t.u[0] + dy * t.u[1] + dz * t.u[2]) < q * c.ty + r * Math.sqrt(1 + c.ty * c.ty);
}

const GAN = 5;
const XA = 60000;
/** Nhân vật 3D xa hơn mức này thì vẽ lưới ít chi tiết */
const NV_XA = 1100;

const VS_CHUNG = `#version 300 es
precision highp float;
uniform vec3 uCam, uR, uU, uF; uniform vec2 uT;
vec4 chieu(vec3 p) {
  vec3 d = p - uCam; float z = dot(d, uF);
  return vec4(dot(d, uR) / uT.x, dot(d, uU) / uT.y, z * ${((XA + GAN) / (XA - GAN)).toFixed(8)} - ${((2 * XA * GAN) / (XA - GAN)).toFixed(6)}, z);
}`;
const FS_CHUNG = `#version 300 es
precision highp float; precision highp sampler2DArray;
out vec4 ra;
uniform vec2 uSuong; uniform vec3 uMauSuong;
vec3 suong(vec3 c, float d) { float k = clamp((d - uSuong.x) / (uSuong.y - uSuong.x), 0., 1.); return mix(c, uMauSuong, k * k); }
uniform sampler2DArray uAnh;
// Vân khối nét như Minecraft: nhìn gần thì toạ độ ảnh nhảy theo từng điểm ảnh gạch (viền mềm đúng 1 điểm ảnh màn hình), nhìn xa thì mip như thường
// (texture() thường là đủ: gần thì toạ độ gần như đứng yên = mức ảnh nét nhất, xa thì r = 1 nên toạ độ không đổi; textureGrad chậm hơn hẳn trên card đồ hoạ tích hợp)
vec4 gach(vec3 u) {
  vec2 co = vec2(textureSize(uAnh, 0).xy), p = u.xy * co, r = clamp(fwidth(p), 1e-4, 1.), q = floor(p + .5);
  return texture(uAnh, vec3((q + clamp((p - q) / r, -.5, .5)) / co, u.z));
}`;

const VS_KHOI = `${VS_CHUNG}
layout(location=0) in vec3 aP; layout(location=1) in vec3 aU; layout(location=2) in vec4 aC;
out vec3 vU; out vec4 vC; out float vD;
void main() { gl_Position = chieu(aP); vU = aU; vC = aC; vD = distance(aP, uCam); }`;
const FS_KHOI = `${FS_CHUNG}
in vec3 vU; in vec4 vC; in float vD; uniform bool uDuc;
void main() { vec4 t = gach(vU); if (uDuc && t.a < .5) discard; ra = vec4(suong(t.rgb * vC.rgb, vD), uDuc ? 1. : t.a * vC.a); }`;
// Nhân vật 3D trơn (nhan-vat-3d.ts): màu theo đỉnh, nắng như các khối (tây, trên cao), thêm viền sáng và ánh bóng theo độ bóng của từng chỗ
const VS_NV = `${VS_CHUNG}
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec4 aC;
uniform mat3 uM; uniform vec3 uO, uVo; uniform bool uDoi;
out vec3 vN, vC, vW; out float vB;
void main() {
  vec3 p = uM * (aP * 3.2767) + uO, c = aC.rgb;
  if (uDoi) c = mix(c, uVo * min(1.15, c.r * 1.08), smoothstep(0., .12, c.r - 1.75 * c.g));
  gl_Position = chieu(p); vW = p - uCam; vN = uM * aN.xyz; vC = c; vB = aN.w;
}`;
const FS_NV = `${FS_CHUNG}
in vec3 vN, vC, vW; in float vB; uniform float uNhay;
void main() {
  vec3 n = normalize(vN), v = -normalize(vW), l = normalize(vec3(-.55, .25, .8));
  float bong = min(vB * 1.275, 1.), nl = dot(n, l), rim = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 c = vC * (.6 + .5 * max(nl * .75 + .25, 0.) + .06 * n.z);
  c += bong * .5 * pow(max(dot(n, normalize(l + v)), 0.), mix(10., 60., bong)) * step(0., nl) + rim * .13 * (.5 + .5 * n.z);
  if (vB > .81) c = vC * 1.1;
  ra = vec4(suong(mix(min(c, 1.), vec3(1.), uNhay), length(vW)), 1.);
}`;
// Mặt đất: tra loại gạch của ô trong uO, nhân bóng đổ, tô vòng bo kế tiếp (trắng đứt), ngoài bo (tím), vòng nổ lựu đạn (đỏ)
const VS_DAT = `${VS_CHUNG}
layout(location=0) in vec2 aP; out vec2 vP;
void main() { vec2 p = uCam.xy + aP * ${(XA * 0.7).toFixed(1)}; vP = p; gl_Position = chieu(vec3(p, 0.)); }`;
const FS_DAT = `${FS_CHUNG}
in vec2 vP; uniform sampler2D uO, uBong; uniform vec3 uCam, uBo, uBo1, uNem; uniform float uSoO, uGio;
void main() {
  vec2 o = floor(vP / 60.); float lop = 0.;
  bool trong = o.x >= 0. && o.y >= 0. && o.x < uSoO && o.y < uSoO;
  if (trong) lop = floor(texelFetch(uO, ivec2(o), 0).r * 255. + .5);
  vec2 uv = vP / 60.;
  if (lop < 8.) uv += vec2(uGio * .12, sin(uGio * .7) * .2);
  vec3 c = gach(vec3(uv, lop)).rgb;
  if (trong) c *= 1. - texture(uBong, vP / (uSoO * 60.)).a;
  float d = distance(vec3(vP, 0.), uCam), net = 6. + d * .003;
  float b = distance(vP, uBo.xy); if (b > uBo.z) c = mix(c, vec3(.45, .16, .85), .38);
  if (uBo1.z > 0.) { vec2 q = vP - uBo1.xy; float e = abs(length(q) - uBo1.z); if (e < net && fract(atan(q.y, q.x) * uBo1.z / 180. + uGio * .5) < .62) c = mix(c, vec3(1.), .9); }
  if (uNem.z > 0.) { float e = distance(vP, uNem.xy); if (e < uNem.z) c = mix(c, vec3(1., .3, .12), e > uNem.z - 12. ? .95 : .3); }
  ra = vec4(suong(c, d), 1.);
}`;
const VS_TROI = `${VS_CHUNG}
layout(location=0) in vec2 aP; out vec3 vH;
void main() { vH = uF + uR * aP.x * uT.x + uU * aP.y * uT.y; gl_Position = vec4(aP, 1., 1.); }`;
const FS_TROI = `${FS_CHUNG}
in vec3 vH; uniform vec3 uTroi;
void main() {
  // Trời trơn (không mặt trời, không mây) cho dễ nhìn: chân trời cùng màu sương xa, lên cao ngả sang uTroi (Đảo Sinh Tồn: hơi xanh xám rất nhẹ)
  vec3 c = mix(uMauSuong, uTroi, clamp(normalize(vH).z * 1.6, 0., 1.));
  ra = vec4(c, 1.);
}`;

type Ct = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
interface Bo { vao: WebGLVertexArrayObject; vbo: WebGLBuffer }

/** Ảnh nguồn của bộ vẽ: gạch (mảng lớp 16 × 16), da nhân vật (mảng lớp coDa × coDa), lưới ô mặt đất (soO × soO byte = số lớp gạch), ảnh bóng đổ */
export interface NguonAnh { gach: HTMLCanvasElement[]; da: HTMLCanvasElement[]; coDa: number; o: Uint8Array; soO: number; bong: HTMLCanvasElement; tinh: Float32Array }

/** Phần đổi theo khung của mặt đất / sương */
export interface CanhVe { suong: [number, number]; mauSuong: [number, number, number]; bo: [number, number, number]; bo1: [number, number, number]; nem: [number, number, number]; gio: number;
  /** Màu trời trên cao (thiếu = trắng xám nhạt); khongDat = không vẽ mặt đất phẳng (đua ngựa có mặt đất riêng trong lưới tĩnh) */
  troi?: [number, number, number]; khongDat?: boolean }

/** Sắp các mảnh cảnh từ gần tới xa camera (sửa ngay trong mảng, khung sau gần như đã đúng thứ tự nên rất rẻ) */
export function xepGan<T extends { x: number; y: number }>(ds: T[], cam: { x: number; y: number }): T[] {
  const xa = (m: T) => (m.x - cam.x) ** 2 + (m.y - cam.y) ** 2;
  return ds.sort((a, b) => xa(a) - xa(b));
}

export class May3D {
  private gl: WebGL2RenderingContext;
  private khoi: Ct; private dat: Ct; private troi: Ct;
  private ibo: WebGLBuffer;
  private iboN = 0;
  private tinh: Bo; private dong: Bo; private phang: Bo;
  private anhGach: WebGLTexture; private anhDa: WebGLTexture; private anhO: WebGLTexture; private anhBong: WebGLTexture;
  private soO: number;
  private nv: Ct;
  /** Lưới nhân vật 3D đã nạp lên GPU (tệp tải xong mới có) */
  private nvLuoi: Map<string, { vao: WebGLVertexArrayObject; i: [number, number][] }> | null = null;
  /** Bị mất ngữ cảnh (máy ngủ, đổi card đồ hoạ…): phải tạo May3D mới */
  get mat(): boolean { return this.gl.isContextLost(); }

  constructor(readonly cv: HTMLCanvasElement, ng: NguonAnh) {
    const gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('không có WebGL2');
    this.gl = gl;
    this.khoi = this.taoCt(VS_KHOI, FS_KHOI);
    this.dat = this.taoCt(VS_DAT, FS_DAT);
    this.troi = this.taoCt(VS_TROI, FS_TROI);
    this.nv = this.taoCt(VS_NV, FS_NV);
    tepNv3();
    this.ibo = gl.createBuffer()!;
    this.tinh = this.taoBo();
    this.dong = this.taoBo();
    this.phang = { vao: gl.createVertexArray()!, vbo: gl.createBuffer()! };
    gl.bindVertexArray(this.phang.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.phang.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.tinh.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, ng.tinh, gl.STATIC_DRAW);
    this.duMat(ng.tinh.length / 4 / SO_DINH);
    this.anhGach = this.taoMang(ng.gach, 16, true);
    this.anhDa = this.taoMang(ng.da, ng.coDa, false);
    this.soO = ng.soO;
    this.anhO = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.anhO);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ng.soO, ng.soO, 0, gl.RED, gl.UNSIGNED_BYTE, ng.o);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    this.anhBong = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.anhBong);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ng.bong);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.frontFace(gl.CW);
    gl.depthFunc(gl.LEQUAL);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  private taoCt(vs: string, fs: string): Ct {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [loai, ma] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(loai)!;
      gl.shaderSource(s, ma);
      gl.compileShader(s);
      gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'lỗi shader');
    }
    gl.linkProgram(p);
    const u: Ct['u'] = {};
    const n = (gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number | null) ?? 0;
    for (let i = 0; i < n; i++) { const t = gl.getActiveUniform(p, i)!; u[t.name] = gl.getUniformLocation(p, t.name); }
    return { p, u };
  }
  private taoBo(): Bo {
    const gl = this.gl, vao = gl.createVertexArray()!, vbo = gl.createBuffer()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
    for (const [i, so, loai, chuan, o] of [[0, 3, gl.FLOAT, false, 0], [1, 3, gl.FLOAT, false, 12], [2, 4, gl.UNSIGNED_BYTE, true, 24]] as const) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, so, loai, chuan, SO_DINH * 4, o);
    }
    gl.bindVertexArray(null);
    return { vao, vbo };
  }
  /** Bộ chỉ số tam giác dùng chung cho mọi lưới mặt chữ nhật, đủ cho n mặt */
  private duMat(n: number): void {
    if (n <= this.iboN) return;
    const gl = this.gl;
    this.iboN = Math.max(4096, Math.ceil(n * 1.5));
    const c = new Uint32Array(this.iboN * 6);
    for (let i = 0; i < this.iboN; i++) c.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, c, gl.STATIC_DRAW);
  }
  private taoMang(ds: HTMLCanvasElement[], co: number, lap: boolean): WebGLTexture {
    const gl = this.gl, T = gl.TEXTURE_2D_ARRAY, t = gl.createTexture()!;
    gl.bindTexture(T, t);
    gl.texStorage3D(T, lap ? 5 : 1, gl.RGBA8, co, co, ds.length);
    ds.forEach((c, i) => gl.texSubImage3D(T, 0, 0, 0, i, c.width, c.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, c));
    gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, lap ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, lap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(T, k, lap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    if (lap) {
      gl.generateMipmap(T);
      const e = gl.getExtension('EXT_texture_filter_anisotropic');
      if (e) gl.texParameterf(T, e.TEXTURE_MAX_ANISOTROPY_EXT, 2);
    }
    return t;
  }

  private dung(c: Ct, cam: Cam | null, t: TrucCam, tx: number, ty: number, v: CanhVe): void {
    const gl = this.gl;
    gl.useProgram(c.p);
    gl.uniform3f(c.u['uCam'] ?? null, cam?.x ?? 0, cam?.y ?? 0, cam?.z ?? 0);
    gl.uniform3fv(c.u['uR'] ?? null, t.r);
    gl.uniform3fv(c.u['uU'] ?? null, t.u);
    gl.uniform3fv(c.u['uF'] ?? null, t.f);
    gl.uniform2f(c.u['uT'] ?? null, tx, ty);
    gl.uniform2f(c.u['uSuong'] ?? null, v.suong[0], v.suong[1]);
    gl.uniform3fv(c.u['uMauSuong'] ?? null, v.mauSuong);
  }
  private mang(t: WebGLTexture): void {
    this.gl.activeTexture(this.gl.TEXTURE0);
    this.gl.bindTexture(this.gl.TEXTURE_2D_ARRAY, t);
  }
  /** Nạp lưới động rồi vẽ */
  private veDong(l: Luoi): void {
    if (!l.n) return;
    const gl = this.gl;
    this.duMat(l.n);
    gl.bindVertexArray(this.dong.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.dong.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, l.duLieu, gl.DYNAMIC_DRAW);
    gl.drawElements(gl.TRIANGLES, l.n * 6, gl.UNSIGNED_INT, 0);
  }

  /** Nạp lưới nhân vật 3D lên GPU (một lần) */
  private napNv(): typeof this.nvLuoi {
    const t = tepNv3();
    if (this.nvLuoi || !t) return this.nvLuoi;
    const gl = this.gl, vb = gl.createBuffer()!, ib = gl.createBuffer()!, byte = new Uint8Array(t.byte, t.goc);
    this.nvLuoi = new Map();
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, byte, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, byte, gl.STATIC_DRAW);
    for (const [ten, p] of t.phan) {
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      // Vị trí int16 (× 10000), pháp tuyến int8 kèm độ bóng, màu
      for (const [i, so, loai, o] of [[0, 3, gl.SHORT, 0], [1, 4, gl.BYTE, 8], [2, 4, gl.UNSIGNED_BYTE, 12]] as const) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, so, loai, true, 16, p.v + o); }
      this.nvLuoi.set(ten, { vao, i: p.i });
    }
    gl.bindVertexArray(null);
    return this.nvLuoi;
  }
  private veNv(ds: VeNv[], cam: Cam, t: TrucCam, v: CanhVe): void {
    const l = ds.length ? this.napNv() : null;
    if (!l) return;
    const gl = this.gl, u = this.nv.u;
    this.dung(this.nv, cam, t, cam.tx, cam.ty, v);
    for (const q of ds) {
      const k = l.get(q.luoi);
      if (!k) continue;
      const dx = q.o[0] - cam.x, dy = q.o[1] - cam.y, dz = q.o[2] - cam.z, [a, n] = k.i[dx * dx + dy * dy + dz * dz > NV_XA * NV_XA ? 1 : 0]!;
      gl.uniformMatrix3fv(u['uM']!, false, q.m);
      gl.uniform3fv(u['uO']!, q.o);
      gl.uniform1i(u['uDoi']!, q.vo ? 1 : 0);
      if (q.vo) gl.uniform3fv(u['uVo']!, q.vo);
      gl.uniform1f(u['uNhay']!, q.nhay ? 0.85 : 0);
      gl.bindVertexArray(k.vao);
      gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, a);
    }
  }

  /** Mặt đất phẳng z = 0 tra theo lưới ô */
  private veDat(cam: Cam, t: TrucCam, v: CanhVe): void {
    const gl = this.gl;
    const d = this.dat;
    this.dung(d, cam, t, cam.tx, cam.ty, v);
    this.mang(this.anhGach);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.anhO);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.anhBong);
    gl.uniform1i(d.u['uAnh']!, 0);
    gl.uniform1i(d.u['uO']!, 1);
    gl.uniform1i(d.u['uBong']!, 2);
    gl.uniform1f(d.u['uSoO']!, this.soO);
    gl.uniform1f(d.u['uGio']!, v.gio % 600);
    gl.uniform3fv(d.u['uBo']!, v.bo);
    gl.uniform3fv(d.u['uBo1']!, v.bo1);
    gl.uniform3fv(d.u['uNem']!, v.nem);
    gl.bindVertexArray(this.phang.vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** Vẽ một nửa màn hình ở (x, w) điểm ảnh. manh = các đoạn [mặt đầu, số mặt] của lưới tĩnh cần vẽ; tay = đồ cầm trên tay (toạ độ camera: trước, phải, lên) */
  ve(x: number, w: number, cam: Cam, v: CanhVe, manh: [number, number][], duc: Luoi, nguoi: Luoi, trong: Luoi, tay: Luoi, tayDa: Luoi, nv: VeNv[] = []): void {
    const gl = this.gl, t = trucCam(cam), H = this.cv.height;
    gl.viewport(x, 0, w, H);
    gl.scissor(x, 0, w, H);
    gl.enable(gl.SCISSOR_TEST);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.depthRange(0.02, 1);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    // Vật đặc
    this.dung(this.khoi, cam, t, cam.tx, cam.ty, v);
    gl.uniform1i(this.khoi.u['uAnh']!, 0);
    gl.uniform1i(this.khoi.u['uDuc']!, 1);
    this.mang(this.anhGach);
    gl.bindVertexArray(this.tinh.vao);
    for (const [a, n] of manh) gl.drawElements(gl.TRIANGLES, n * 6, gl.UNSIGNED_INT, a * 24);
    this.veDong(duc);
    this.mang(this.anhDa);
    this.veDong(nguoi);
    gl.disable(gl.CULL_FACE);
    this.veNv(nv, cam, t, v);
    if (!v.khongDat) this.veDat(cam, t, v);
    // Trời (chỉ chỗ còn trống)
    this.dung(this.troi, cam, t, cam.tx, cam.ty, v);
    gl.uniform3fv(this.troi.u['uTroi'] ?? null, v.troi ?? [0.86, 0.9, 0.94]);
    gl.bindVertexArray(this.phang.vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    // Vật trong suốt
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    this.dung(this.khoi, cam, t, cam.tx, cam.ty, v);
    gl.uniform1i(this.khoi.u['uDuc']!, 0);
    this.mang(this.anhGach);
    this.veDong(trong);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    // Đồ trên tay: luôn ở trước cảnh, không chọc vào tường
    if (tay.n || tayDa.n) {
      gl.depthRange(0, 0.02);
      gl.enable(gl.CULL_FACE);
      this.dung(this.khoi, null, { f: [1, 0, 0], r: [0, 1, 0], u: [0, 0, 1] }, cam.tx, cam.ty, v);
      gl.uniform1i(this.khoi.u['uDuc']!, 1);
      this.veDong(tay);
      this.mang(this.anhDa);
      this.veDong(tayDa);
    }
    gl.bindVertexArray(null);
  }
}

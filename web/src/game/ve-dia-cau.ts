// Màn bay (máy bay / phi thuyền đã lên trời): quả địa cầu khối vuông to đùng xoay theo chỗ đang bay, thay cho cảnh mặt đất.
// Mặt cầu vẽ bằng một canvas WebGL2 riêng (không gắn vào trang) rồi dán vào canvas chính; tên lục địa, ảnh quái, xe bay do VeCanvas vẽ đè lên.
// Thế giới coi như bản đồ Mercator: cả bề ngang TG là 360 độ kinh, xích đạo ở y = XICH_DAO.

import { DAO, DAO_ST, doSau, loaiDat, VUON, NUI, sauVuon, TG, THAN, trongMeCung, trongThan, trongVuon } from './ban-do';
import { CELL_NGOI_DAO, CELL_SO_DAO } from './cell';
import type { Dat } from './khoi-hinh';
import { LUC_DIA, UC } from './trai-dat';

/** Màu trên quả địa cầu */
const MAU_DAT: Record<Dat, string> = { cat: '#ecd592', bien: '#efe0b0', xavan: '#c9a94c', rung: '#3f9f3c', co: '#6cc24a', au: '#5cb85c', thu: '#b9a040', thao: '#9ab85c', ruong: '#86cc4a', tuyet: '#f4f8fc', bang: '#cfe6fa', nuiDa: '#9a9ea3', hem: '#cf7c42', uc: '#cf5a2c', vuon: '#7ad04a' };
const MAU_BIEN = '#2a86c0';
const XICH_DAO = -2500;
/** Bán kính quả cầu (đơn vị khung nhìn, H = 900) và y tâm cầu: đỉnh cầu nằm dưới nửa vòng tròn avatar, đáy cầu tràn khỏi màn hình */
export const CAU_R = 630;
export const CAU_Y = 790;
/** Nhìn chếch từ phía nam bấy nhiêu radian: chỗ đang bay nằm phía trên tâm cầu */
const NGHIENG = 0.42;
const VI_MAX = 1.45;
/** Bề ngang da cầu (điểm ảnh), cạnh tối đa của canvas WebGL */
const DA_W = 1024;
const GL_MAX = 1408;

const S = (TG.x1 - TG.x0) / (2 * Math.PI);
const kinh = (x: number) => (x - TG.x0) / S;
const vi = (y: number) => 2 * Math.atan(Math.exp((XICH_DAO - y) / S)) - Math.PI / 2;

/** Nơi có tên trên quả cầu (nhãn châu Á dời xuống phía nam cho máy bay khỏi che); `quai` = ảnh đại diện (cap = cấp Cell), so = số con */
export interface NoiCau { ten: string; x: number; y: number; quai: 'cell' | 'gy' | 'fz' | 'vua' | 'ngoc'; cap: number; so: number; dao: number; /** quái ở đó, ghi trên bảng dưới đáy */ moTa: string }
export const NOI_CAU: NoiCau[] = [
  ...DAO.map((d, i): NoiCau => ({ ten: LUC_DIA[i]!.ten, x: d.x, y: d.y + (i === CELL_NGOI_DAO ? 1800 : 0), quai: 'cell', cap: i === CELL_NGOI_DAO ? 4 : i - 1, so: CELL_SO_DAO[i] ?? 1, dao: i, moTa: i === CELL_NGOI_DAO ? 'Cell bạo nộ' : `${CELL_SO_DAO[i]} Cell` })),
  { ten: LUC_DIA[UC]!.ten, x: NUI.x, y: NUI.y, quai: 'gy', cap: 0, so: 1, dao: UC, moTa: 'bóng ma Goku' },
  { ten: 'Lục địa Gà', x: VUON / 2, y: VUON / 2, quai: 'vua', cap: 0, so: 1, dao: -1, moTa: 'vua gà' },
  { ten: 'Thần điện', x: (THAN.x0 + THAN.x1) / 2, y: (THAN.y0 + THAN.y1) / 2, quai: 'fz', cap: 0, so: 1, dao: -2, moTa: 'Frieza' },
  { ten: 'Đảo Sinh Tồn', x: DAO_ST.x, y: DAO_ST.y, quai: 'ngoc', cap: 0, so: 1, dao: -3, moTa: '' },
];

const VS = `#version 300 es
in vec2 a; out vec2 p; void main() { p = a; gl_Position = vec4(a, 0.0, 1.0); }`;
// Mỗi điểm ảnh: hướng trên mặt cầu → kinh / vĩ → điểm trên da (lấy 4 mẫu cho đỡ răng cưa), thêm mây khối trôi chậm, nắng chếch và viền tối
const FS = `#version 300 es
precision highp float;
in vec2 p; out vec4 ra;
uniform sampler2D da; uniform float l0, f0, t, px;
uniform vec4 m; // S, xích đạo − mép bắc, cao TG, 0
float bam(vec3 q) { q = fract(q * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.x + q.y) * q.z); }
float on(vec3 q) {
  vec3 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bam(i), bam(i + vec3(1,0,0)), f.x), mix(bam(i + vec3(0,1,0)), bam(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(bam(i + vec3(0,0,1)), bam(i + vec3(1,0,1)), f.x), mix(bam(i + vec3(0,1,1)), bam(i + vec3(1,1,1)), f.x), f.y), f.z);
}
vec3 mat(vec2 q) {
  float z = sqrt(max(0.0, 1.0 - dot(q, q))), cf = cos(f0), sf = sin(f0);
  float s = clamp(q.y * cf + z * sf, -0.99999, 0.99999), l = l0 + atan(q.x, z * cf - q.y * sf);
  float v = (m.y - 0.5 * log((1.0 + s) / (1.0 - s)) * m.x) / m.z;
  return textureLod(da, vec2(l / 6.2831853, clamp(v, 0.001, 0.999)), 0.0).rgb;
}
float may(vec3 n, float cao) {
  float cf = cos(f0), sf = sin(f0), k = l0 + t * 0.03;
  float y = n.y * cf + n.z * sf, z = n.z * cf - n.y * sf;
  vec3 w = vec3(n.x * cos(k) + z * sin(k), y, z * cos(k) - n.x * sin(k));
  w = floor(w * 46.0) / 46.0 + cao;
  return step(0.67, on(w * vec3(4.0, 7.0, 4.0) + 7.0) * 0.65 + on(w * vec3(11.0, 17.0, 11.0) + 3.0) * 0.35);
}
void main() {
  float d = length(p);
  if (d > 1.0 + px) discard;
  vec2 q = p * min(1.0, 0.9995 / max(d, 0.0001));
  vec3 c = (mat(q + px * vec2(0.25, 0.1)) + mat(q + px * vec2(-0.1, 0.25)) + mat(q + px * vec2(-0.25, -0.1)) + mat(q + px * vec2(0.1, -0.25))) * 0.25;
  vec3 n = vec3(q, sqrt(max(0.0, 1.0 - dot(q, q))));
  c *= 1.0 - 0.22 * may(normalize(n + vec3(0.012, -0.018, 0.0)), 0.0);
  c = mix(c, vec3(1.0), 0.6 * may(n, 0.0));
  c *= min(1.1, 0.5 + 0.66 * max(0.0, dot(n, vec3(-0.36, 0.52, 0.775))));
  c = mix(c, vec3(0.62, 0.86, 1.0), 0.55 * pow(1.0 - n.z, 3.0));
  float a = clamp((1.0 - d) / px + 0.5, 0.0, 1.0);
  ra = vec4(c * a, a);
}`;

export class DiaCau {
  private cv = document.createElement('canvas');
  private gl: WebGL2RenderingContext | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private da: HTMLCanvasElement | null = null;
  private l0 = 0;
  private f0 = 0;

  /** Dựng sẵn da cầu + bộ vẽ WebGL (gọi lúc mới vào ván cho khỏi khựng lúc cất cánh); dao = hình Đảo Sinh Tồn nhìn từ trên */
  chuanBi(dao: () => HTMLCanvasElement): void {
    if (this.da) return;
    this.da = this.taoDa(dao());
    this.cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.gl = null; });
    this.cv.addEventListener('webglcontextrestored', () => this.dungGl());
    this.dungGl();
  }

  /** Ảnh phẳng cả Trái Đất (TG kéo vừa khít), mỗi điểm một khối lớn; bờ bắc sáng, bờ nam sẫm cho nổi khối */
  private taoDa(dao: HTMLCanvasElement): HTMLCanvasElement {
    const w = DA_W, o = (TG.x1 - TG.x0) / w, h = Math.round((TG.y1 - TG.y0) / o);
    const rgb = (m: string) => [1, 3, 5].map((k) => parseInt(m.slice(k, k + 2), 16));
    const mau = Object.fromEntries(Object.entries(MAU_DAT).map(([k, m]) => [k, rgb(m)])) as Record<Dat, number[]>;
    const than = rgb('#d9c7ff'), nong = rgb('#4fb0dc'), bien = rgb(MAU_BIEN), cuc = rgb('#f2f8fc');
    const dat = new Uint8Array(w * h), m: number[][] = [];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = TG.x0 + (i + 0.5) * o, y = TG.y0 + (j + 0.5) * o, k = j * w + i;
      let c = bien;
      if (y > TG.y1 - 1500) { c = cuc; dat[k] = 1; }
      else if (trongThan(x, y, 0)) { c = than; dat[k] = 1; }
      else if (!trongMeCung(x, y, 300)) {
        const s = doSau(x, y);
        if (s > 0 || trongVuon(x, y)) { c = mau[loaiDat(x, y)]; dat[k] = 1; }
        else if (s > -190 || sauVuon(x, y) > -190) c = nong;
      }
      m.push(c);
    }
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d')!, anh = g.createImageData(w, h), D = anh.data;
    for (let k = 0; k < w * h; k++) {
      let b = Math.imul(k ^ (k >>> 7), 0x45d9f3b);
      b = Math.imul(b ^ (b >>> 16), 0x45d9f3b);
      const nhieu = ((b ^ (b >>> 16)) & 255) / 255;
      let a = dat[k] ? 0.94 + 0.12 * nhieu : 0.985 + 0.03 * nhieu;
      if (dat[k] && k + w < w * h && !dat[k + w]) a *= 0.62;
      else if (dat[k] && k >= w && !dat[k - w]) a *= 1.15;
      for (let i = 0; i < 3; i++) D[k * 4 + i] = m[k]![i]! * a;
      D[k * 4 + 3] = 255;
    }
    g.putImageData(anh, 0, 0);
    g.drawImage(dao, (DAO_ST.x - DAO_ST.canh / 2 - TG.x0) / o, (DAO_ST.y - DAO_ST.canh / 2 - TG.y0) / o, DAO_ST.canh / o, DAO_ST.canh / o);
    return cv;
  }

  private dungGl(): void {
    const gl = this.cv.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) return;
    const pr = gl.createProgram()!;
    for (const [loai, ma] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
      const s = gl.createShader(loai)!;
      gl.shaderSource(s, ma);
      gl.compileShader(s);
      gl.attachShader(pr, s);
    }
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error('Quả địa cầu:', gl.getProgramInfoLog(pr)); return; }
    gl.useProgram(pr);
    for (const k of ['l0', 'f0', 't', 'px', 'm']) this.u[k] = gl.getUniformLocation(pr, k);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.da!);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.gl = gl;
  }

  /** Xoay quả cầu cho điểm thế giới (x, y) quay về phía người xem */
  huong(x: number, y: number): void {
    this.l0 = kinh(x);
    this.f0 = Math.max(-VI_MAX, Math.min(VI_MAX, vi(y) - NGHIENG));
  }

  /** Góc kinh đang nhìn (radian), để nền sao trôi theo */
  get goc(): number { return this.l0; }

  /** Điểm thế giới → chỗ trên khung nhìn (tâm cầu ở (gx, CAU_Y)); z ≤ 0 là mặt khuất */
  chieu(x: number, y: number, gx: number): { x: number; y: number; z: number } {
    const l = kinh(x) - this.l0, f = vi(y), cl = Math.cos(l), cp = Math.cos(f), sp = Math.sin(f), cf = Math.cos(this.f0), sf = Math.sin(this.f0);
    return { x: gx + CAU_R * cp * Math.sin(l), y: CAU_Y - CAU_R * (sp * cf - cp * cl * sf), z: sp * sf + cp * cl * cf };
  }

  /** Vẽ mặt cầu tâm (gx, CAU_Y) vào ctx, phần dưới y = `day` nằm ngoài màn hình nên không tô; máy không có WebGL2 thì chỉ có hình tròn màu biển */
  ve(ctx: CanvasRenderingContext2D, gx: number, t: number, day: number): void {
    const gl = this.gl;
    if (!gl) {
      ctx.beginPath();
      ctx.arc(gx, CAU_Y, CAU_R, 0, Math.PI * 2);
      ctx.fillStyle = MAU_BIEN;
      ctx.fill();
      return;
    }
    // Cỡ làm tròn theo bậc 128 để lúc phóng / thu không đổi cỡ canvas mỗi khung
    const mt = ctx.getTransform(), n = Math.min(GL_MAX, Math.ceil((2 * CAU_R * Math.hypot(mt.a, mt.b)) / 128) * 128);
    if (this.cv.width !== n) this.cv.width = this.cv.height = n;
    gl.viewport(0, 0, n, n);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const bo = Math.max(0, Math.min(n, Math.floor(((CAU_Y + CAU_R - day) / (2 * CAU_R)) * n) - 1));
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, bo, n, n - bo);
    gl.uniform1f(this.u['l0']!, this.l0);
    gl.uniform1f(this.u['f0']!, this.f0);
    gl.uniform1f(this.u['t']!, t);
    gl.uniform1f(this.u['px']!, 2 / n);
    gl.uniform4f(this.u['m']!, S, XICH_DAO - TG.y0, TG.y1 - TG.y0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.cv, gx - CAU_R, CAU_Y - CAU_R, 2 * CAU_R, 2 * CAU_R);
  }
}

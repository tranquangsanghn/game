// Màn bay (máy bay / phi thuyền đã lên trời): quả địa cầu khối vuông to đùng xoay theo chỗ đang bay, thay cho cảnh mặt đất.
// Mặt cầu (kèm nền trời) vẽ bằng một canvas WebGL2 riêng, đặt thẳng dưới canvas chính cho trình duyệt tự ghép: chép ảnh WebGL sang canvas 2D mỗi khung rất chậm
// (đo: gần như toàn bộ thời gian vẽ màn bay), nên chỉ chép lúc đang chuyển cảnh cất / hạ cánh. Tên lục địa, ảnh quái, xe bay do VeCanvas vẽ ở canvas chính.
// Mọi toạ độ ở đây là toạ độ quả cầu (CAU_DIA, `lenCau()` trong trai-dat.ts), khác mặt đất: hình, vị trí, diện tích các lục địa đúng như Trái Đất thật.

import { AI_CAP, CONG_THAN, DAO, DAO_ST, doSauCau, loaiDatCau, MONG_CO, VUON, NUI, sauVuon, trongVuon } from './ban-do';
import { CELL_NGOI_DAO, CELL_SO_DAO } from './cell';
import type { Dat } from './khoi-hinh';
import { ST_TG, trenDaoSt } from './sinh-ton';
import { AC, CAU, lenCau, LUC_DIA, ST_CAU, TD_K, TD_MERC, TD_R, TD_SIN, UC, XICH_DAO, yVi } from './trai-dat';

/** Màu trên quả địa cầu */
const MAU_DAT: Record<Dat, string> = { cat: '#ecd592', bien: '#efe0b0', xavan: '#c9a94c', rung: '#3f9f3c', co: '#6cc24a', au: '#5cb85c', thu: '#b9a040', thao: '#9ab85c', ruong: '#86cc4a', tuyet: '#f4f8fc', bang: '#cfe6fa', nuiDa: '#9a9ea3', hem: '#cf7c42', uc: '#cf5a2c', vuon: '#4a6138' };
const MAU_BIEN = '#2a86c0';
/** Bán kính quả cầu (đơn vị khung nhìn, H = 900) và y tâm cầu: đỉnh cầu nằm dưới nửa vòng tròn avatar, chỉ khoảng 1/4 quả cầu nằm trong màn hình */
export const CAU_R = 1200;
export const CAU_Y = 1360;
/** Nhìn chếch từ phía nam bấy nhiêu radian: chỗ đang bay nằm phía trên tâm cầu, giữa màn hình */
const NGHIENG = 0.76;
/** Bề ngang da cầu (điểm ảnh), bề ngang tối đa của canvas WebGL */
const DA_W = 1536;
const DA_LUOI = 4;
const GL_MAX = 1024;

const kinh = (x: number) => (x - CAU.x0) / TD_R;

/** Nơi có tên trên quả cầu (nhãn châu Á, châu Phi dời xuống phía nam cho máy bay khỏi che và xa nhãn Ai Cập); `quai` = ảnh đại diện (cap = cấp Cell), so = số con */
export interface NoiCau { ten: string; x: number; y: number; quai: 'cell' | 'gy' | 'fz' | 'vua' | 'ba' | 'ngua' | 'ngoc'; cap: number; so: number; dao: number; /** quái ở đó, ghi trên bảng dưới đáy */ moTa: string }
const cau = (o: { x: number; y: number }) => { const { x, y } = lenCau(o.x, o.y); return { x, y }; };
export const NOI_CAU: NoiCau[] = [
  ...DAO.map((d, i): NoiCau => ({ ten: LUC_DIA[i]!.ten, x: cau(d).x, y: cau(d).y + (i === CELL_NGOI_DAO ? 1800 : i === 1 ? 2200 : 0), quai: 'cell', cap: i === CELL_NGOI_DAO ? 4 : i - 1, so: CELL_SO_DAO[i] ?? 1, dao: i, moTa: i === CELL_NGOI_DAO ? 'Cell bạo nộ' : `${CELL_SO_DAO[i]} Cell` })),
  { ten: LUC_DIA[UC]!.ten, ...cau(NUI), quai: 'gy', cap: 0, so: 1, dao: UC, moTa: 'bóng ma Goku' },
  { ten: LUC_DIA[AC]!.ten, ...cau(AI_CAP), quai: 'ba', cap: 0, so: 1, dao: AC, moTa: 'mê cung boom' },
  { ten: 'Mông Cổ', ...cau(MONG_CO), quai: 'ngua', cap: 0, so: 1, dao: -4, moTa: 'đua ngựa' },
  { ten: 'Lục địa Gà', x: VUON / 2, y: VUON / 2, quai: 'vua', cap: 0, so: 1, dao: -1, moTa: 'vua gà' },
  { ten: 'Thần điện', ...cau(CONG_THAN), quai: 'fz', cap: 0, so: 1, dao: -2, moTa: 'Frieza' },
  { ten: 'Đảo Sinh Tồn', ...ST_CAU, quai: 'ngoc', cap: 0, so: 1, dao: -3, moTa: '' },
];

const VS = `#version 300 es
in vec2 a; out vec2 p0; void main() { p0 = a; gl_Position = vec4(a, 0.0, 1.0); }`;
// Mỗi điểm ảnh: hướng trên mặt cầu → kinh / vĩ → một mẫu da, thêm sáng tối cho ra hình cầu. Cố ý đơn giản cho máy yếu: không mây, không lấy nhiều mẫu
const FS = `#version 300 es
precision highp float;
in vec2 p0; out vec4 ra;
uniform sampler2D da; uniform float px;
uniform vec4 m; // bán kính Trái Đất, xích đạo − mép bắc, cao CAU, kinh độ giữa
uniform vec2 f; // cos, sin của vĩ độ giữa
uniform vec4 o; // khung nhìn trên mặt cầu (đơn vị bán kính): giữa x, giữa y, nửa rộng, nửa cao
void main() {
  vec2 p = o.xy + p0 * o.zw;
  float d2 = dot(p, p), a = clamp((1.0 - sqrt(d2)) / px + 0.5, 0.0, 1.0);
  vec3 nen = d2 < 1.015 ? vec3(0.184, 0.373, 0.620) : vec3(0.043, 0.078, 0.188);
  if (a <= 0.0) { ra = vec4(nen, 1.0); return; }
  float z = sqrt(max(0.0, 1.0 - d2)), s = clamp(p.y * f.x + z * f.y, -0.9999, 0.9999);
  float q = abs(s), g = q <= ${TD_SIN} ? ${TD_K} * q : ${TD_K * TD_SIN - TD_MERC} + 0.5 * log((1.0 + q) / (1.0 - q));
  vec2 v = vec2((m.w + atan(p.x, z * f.x - p.y * f.y)) / 6.2831853, (m.y - sign(s) * g * m.x) / m.z);
  ra = vec4(mix(nen, textureLod(da, v, 0.0).rgb * min(1.0, 0.62 + 0.5 * z), a), 1.0);
}`;

export class DiaCau {
  private cv = document.createElement('canvas');
  private gl: WebGL2RenderingContext | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private da: HTMLCanvasElement | null = null;
  private l0 = 0;
  private f0 = 0;

  /** Hướng + khung nhìn đang nằm sẵn trên canvas: không đổi thì để nguyên, khỏi tô */
  private cu = '';
  private css = '';

  /** Dựng sẵn da cầu + bộ vẽ WebGL (gọi lúc mới vào ván cho khỏi khựng lúc cất cánh) */
  chuanBi(): void {
    if (this.da) return;
    this.da = this.taoDa();
    this.cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.gl = null; });
    this.cv.addEventListener('webglcontextrestored', () => this.dungGl());
    this.dungGl();
  }

  /** Ảnh phẳng cả Trái Đất (khung CAU kéo vừa khít), chỉ có mảng màu trơn theo loại đất và viền nước nông quanh bờ */
  private taoDa(): HTMLCanvasElement {
    const w = DA_W, o = (CAU.x1 - CAU.x0) / w, h = Math.round((CAU.y1 - CAU.y0) / o);
    const rgb = (m: string) => [1, 3, 5].map((k) => parseInt(m.slice(k, k + 2), 16));
    const mau = Object.fromEntries(Object.entries(MAU_DAT).map(([k, m]) => [k, rgb(m)])) as Record<Dat, number[]>;
    const nong = rgb('#4fb0dc'), bien = rgb(MAU_BIEN), cuc = rgb('#f2f8fc'), st = rgb('#5fbf4a');
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d')!, anh = g.createImageData(w, h), D = anh.data;
    // Độ sâu tính ở lưới thưa mỗi DA_LUOI điểm ảnh rồi nội suy (tính thẳng từng điểm ảnh rất chậm)
    const nx = Math.ceil(w / DA_LUOI) + 2, L = new Float32Array(nx * (Math.ceil(h / DA_LUOI) + 2));
    for (let k = 0; k < L.length; k++) L[k] = doSauCau(CAU.x0 + (k % nx) * DA_LUOI * o, CAU.y0 + Math.floor(k / nx) * DA_LUOI * o);
    const sau = (i: number, j: number) => {
      const u = (i + 0.5) / DA_LUOI, v = (j + 0.5) / DA_LUOI, a = Math.floor(u), b = Math.floor(v), k = b * nx + a, p = u - a, q = v - b;
      return (L[k]! * (1 - p) + L[k + 1]! * p) * (1 - q) + (L[k + nx]! * (1 - p) + L[k + nx + 1]! * p) * q;
    };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = CAU.x0 + (i + 0.5) * o, y = CAU.y0 + (j + 0.5) * o;
      let c = bien;
      if (y > CAU.y1 - 1500) c = cuc;
      else {
        const s = sau(i, j), nua = DAO_ST.canh / 2;
        if (s > 0 || trongVuon(x, y)) c = mau[loaiDatCau(x, y, s)];
        else if (s > -190 || sauVuon(x, y) > -190) c = nong;
        else if (Math.abs(x - ST_CAU.x) < nua && Math.abs(y - ST_CAU.y) < nua) {
          const f = ST_TG / DAO_ST.canh, u = (x - ST_CAU.x + nua) * f, v = (y - ST_CAU.y + nua) * f;
          c = trenDaoSt(u, v) ? st : trenDaoSt(u, v, -500) ? nong : bien;
        }
      }
      const k = (j * w + i) * 4;
      D[k] = c[0]!; D[k + 1] = c[1]!; D[k + 2] = c[2]!; D[k + 3] = 255;
    }
    g.putImageData(anh, 0, 0);
    return cv;
  }

  private dungGl(): void {
    const gl = this.cv.getContext('webgl2', { antialias: false, depth: false, alpha: false });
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
    for (const k of ['px', 'm', 'f', 'o']) this.u[k] = gl.getUniformLocation(pr, k);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.da!);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.gl = gl;
    this.cu = '';
  }

  /** Xoay quả cầu cho điểm quả cầu (x, y) quay về phía người xem */
  huong(x: number, y: number): void {
    this.l0 = kinh(x);
    this.f0 = yVi(y) - NGHIENG;
  }

  /** Điểm quả cầu → chỗ trên khung nhìn (tâm cầu ở (gx, CAU_Y)); z ≤ 0 là mặt khuất */
  chieu(x: number, y: number, gx: number): { x: number; y: number; z: number } {
    const l = kinh(x) - this.l0, f = yVi(y), cl = Math.cos(l), cp = Math.cos(f), sp = Math.sin(f), cf = Math.cos(this.f0), sf = Math.sin(this.f0);
    return { x: gx + CAU_R * cp * Math.sin(l), y: CAU_Y - CAU_R * (sp * cf - cp * cl * sf), z: sp * sf + cp * cl * cf };
  }

  /** Rời màn bay: giấu lớp quả cầu */
  an(): void {
    if (this.css) { this.css = ''; this.cv.style.display = 'none'; }
  }

  /** Vẽ nền trời + phần mặt cầu tâm (gx, CAU_Y) nằm trong khung (x0, y0, w, h). `map` = khung map trên trang (px CSS): có thì hiện thẳng lớp quả cầu dưới canvas chính
   *  (không chép); null (đang chuyển cảnh, cần mờ) thì chép vào ctx. Máy không có WebGL2 thì vẽ hình tròn màu biển vào ctx */
  ve(ctx: CanvasRenderingContext2D, gx: number, x0: number, y0: number, w: number, h: number, map: { x: number; y: number; w: number; h: number } | null): void {
    const gl = this.gl;
    if (!gl) {
      this.an();
      ctx.fillStyle = '#0b1430';
      ctx.fillRect(x0, y0, w, h);
      ctx.beginPath();
      ctx.arc(gx, CAU_Y, CAU_R, 0, Math.PI * 2);
      ctx.fillStyle = MAU_BIEN;
      ctx.fill();
      return;
    }
    const mt = ctx.getTransform(), rong = Math.min(GL_MAX, Math.round(w * Math.hypot(mt.a, mt.b))), cao = Math.round((rong * h) / w);
    if (this.cv.width !== rong || this.cv.height !== cao) {
      this.cv.width = rong;
      this.cv.height = cao;
      this.cu = '';
    }
    const khoa = map ? `${this.l0}|${this.f0}` : '';
    if (!map || khoa !== this.cu) {
      this.cu = khoa;
      gl.viewport(0, 0, rong, cao);
      gl.uniform1f(this.u['px']!, w / rong / CAU_R);
      gl.uniform4f(this.u['o']!, (x0 + w / 2 - gx) / CAU_R, (CAU_Y - y0 - h / 2) / CAU_R, w / 2 / CAU_R, h / 2 / CAU_R);
      gl.uniform4f(this.u['m']!, TD_R, XICH_DAO - CAU.y0, CAU.y1 - CAU.y0, this.l0);
      gl.uniform2f(this.u['f']!, Math.cos(this.f0), Math.sin(this.f0));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (map) {
      const dat = `${map.x}px|${map.y}px|${map.w}px|${map.h}px`;
      if (dat === this.css) return;
      this.css = dat;
      const d = this.cv.style;
      [d.left, d.top, d.width, d.height] = dat.split('|') as [string, string, string, string];
      d.display = 'block';
      if (!this.cv.parentNode) {
        this.cv.className = 'canvas-3d';
        ctx.canvas.before(this.cv);
      }
      return;
    }
    this.an();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.cv, x0, y0, w, h);
  }
}

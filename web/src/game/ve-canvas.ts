import { duongDua } from './duong-dua';
import { hyp } from './toan';
import type { ChuongTiec } from './tiec';
import { HN } from './do-hieu-nang';
import type { ConBu } from './con-bu';
import { CAY_TO_HE_SO, MAU_LONG, MAU_LONG_TUONG, MB_CENTRO, MB_TO, VO_T, type Game, type Ga, type TrangTri, type Cuu, type CauTron, type MbHinh } from './game';
import type { KhungSprite } from './sprite';
import { cellHpMax, MUC_MB, CELL_TEN, cellK, CELL_CHET_T, CELL_KHUNG, SO_CAP, SP_CELL, type Cell } from './cell';
import { BANH_FPS, BANH_HINH, SP_CELL_TIEC, CHUONG_LOAI, TIEC_KHUNG, TIEC_CHUONG_T } from './tiec';
import type { NhanVatSprite } from './nhan-vat-sprite';
import { MABU } from './nhan-vat-du-lieu';
import { fzDo, fzVangChien, FZ_TEN_DO, FZ_DO_T, LOC_FZ_DO, SP_FRIEZA, SP_FRIEZA_VANG, FZ_TEN, FZ_TEN_VANG, FZ_TO, FZ_VANG_TO, FZ_VANG_AURA, FZ_VANG_T, FZ_KHUNG, FZ_CHET_T, FZ_DANH_T, fzNap, fzKhung, fzVang, fzKhungVang, fzHpMax, fzGap } from './frieza';
import type { ConGia } from './con-gia';
import { SP_GINYU, GY_TEN, GY_TO, GY_THANH_CAO, GY_CHET_T, GY_KHUNG, GY_LO_LUNG } from './ginyu';
import { MC, MC_O, MC_COT, MC_HANG, MC_VAO, mcO, oSanhMc, tamO } from './ban-do';
import { HANG_DAT, HINH_KHOI } from './khoi-hinh';
import { O_RA_MC, GUC_MC_T, bayBom, BOM_NO_BK, ngoiBom, LOAI_BOM, LUA_T, MC_TEN, QUAI_RA, QUAI_DL, QUAI_TIA_T, QUAI_CHET_T, QUAI_HU_LUA, QUAI_HU_TIA, SP_QUAI, SP_QUAI_HU, khungQuai, SP_BOM, NO_KHUNG, SP_BA, BA_TO, BA_NGOC_R, BA_TAY, BA_TEN, BA_CHET_T, BA_HOI_SINH, BA_BAY_CAO, type BaMc, type DoCuuMc, type LoaiVpMc, type BomMc, type LoaiBom, type QuaiMc, type TiaMc } from './me-cung';
import { THAN_VACH } from './than-dien-dl';
import { DAO_ST, doSau, loaiDat, THAN, THAN_VAT_TG, TUONG_NGUA, trongMeCung, trongThan, trongVuon } from './ban-do';
import { CONG_DC_DOI, CONG_DC_T, MAP_CONG, type CongDc } from './cong-dich-chuyen';
import { DUA_SO_VAN, NGUA } from './dua-ngua';
import { lenCau } from './trai-dat';
import { DiaCau, NOI_CAU, type NoiCau } from './ve-dia-cau';
import { VeSinhTon } from './ve-sinh-ton';
import { VeDuaNgua, MAU_NGUOI, SP_NGUA, NGUA_HANG_DA, NGUA_KHUNG, nguaTheoBen, type HinhDua } from './ve-dua-ngua';

/** Con ma của chiêu Bóng ma (Super Bư), tách nền bằng tools/tao-atlas-super-buu.py */
const SP_SB_MA: KhungSprite = { atlas: 'assets/game/super_buu_ma.png', atlasW: 161, atlasH: 256, w: 161, h: 256, cot: 1, neoX: 80, neoY: 128 };

// Bộ vẽ Canvas 2D của game: chỉ vẽ, không đổi trạng thái game. Dữ liệu lấy từ component (các mảng *View / xep đã lọc theo camera, xem CLAUDE.md).
// Toạ độ vẽ giữ nguyên như bản SVG cũ: viewBox (-SIDE, -BAR, W + 2·SIDE, H + BAR), căn giữa, giữ tỉ lệ.
// Thêm loại vật / màn / nhân vật mới: thêm hàm vẽ ở đây và gọi trong ve(); sprite cứ truyền KhungSprite vào sprite(), ảnh tự nạp và nhớ lại.

const TAU = Math.PI * 2;

// Ngựa nhìn ngang (quay phải) cho ảnh địa danh Mông Cổ, mỗi ký tự một ô vuông: n lông · s lông sẫm · b bờm / đuôi · m mắt · y yên · v viền yên · g móng
const NGUA_THAN = [
  '...............b.n....',
  '..............bbnnn...',
  '.............bbnnmnn..',
  '.............bbnnnnnn.',
  '............bbnnnnnnns',
  '............bbnnn.nnss',
  '.bb........bbnnnn.....',
  'bbbb..vyyyvbnnnnn.....',
  'bb.nnnvyyyvnnnnnn.....',
  'bb.nnnvyyyvnnnnnn.....',
  'b..nnnnvvvnnnnnns.....',
  'b..nnnnnnnnnnnnss.....',
  '...nnnsssssssnnn......',
];
/** 2 nhịp chân: chụm / duỗi */
const NGUA_CHAN = [
  ['...nns......snn.......', '...nn.s.....s.nn......', '...nn.s....s..nn......', '...nn..s...s..nn......', '...gg..g...g..gg......'],
  ['..nnns......snnn......', '.nn..ss....ss..nnn....', 'nn....ss..ss.....nn...', 'g......g..g.......gg..'],
];
const MAU_NGUA: Record<string, string> = { n: '#c4682f', s: '#8e4519', b: '#2e1a10', m: '#111', y: '#d8342c', v: '#ffd23f', g: '#1c1410' };
const MAU_NGUA_DA: Record<string, string> = { n: '#a3a3a3', s: '#7c7c7c', b: '#5e5e5e', m: '#333', y: '#8c8c8c', v: '#bdbdbd', g: '#444' };
const FONT = 'Khoi, system-ui, sans-serif';

// Path2D tạo lười để không lỗi khi chạy ở máy chủ (không có Path2D)
interface DuongVe {
  tim: Path2D; timSang: Path2D; long: Path2D; muiTen: Path2D;
  nutDa: Path2D; nutDaVach: Path2D; nutChuong: Path2D; nutChuongKhoi: Path2D;
  tuMo: Path2D; tuLao: Path2D; tuBay: Path2D; tuMoVach: Path2D; tuDo: Path2D;
}
let duongCache: DuongVe | null = null;
const duong = (): DuongVe =>
  (duongCache ??= {
    tim: new Path2D('M0,16 C-30,-6 -22,-26 -10,-26 C-4,-26 0,-20 0,-16 C0,-20 4,-26 10,-26 C22,-26 30,-6 0,16 Z'),
    timSang: new Path2D('M-12,-17 q4,-5 9,-3'),
    long: new Path2D('M0,-9 Q6,0 0,9 Q-6,0 0,-9 Z'),
    muiTen: new Path2D('M-22,-18 L26,0 L-22,18 L-12,0 Z'),
    // Biểu tượng nút chiêu của Mabu / Zinbu
    nutDa: new Path2D('M-7,-11 h8 v9 l9,4 a2,2 0 0 1 1,2.5 v3.5 h-18 z'),
    nutDaVach: new Path2D('M-7,6 h18'),
    nutChuong: new Path2D('M-1,-6 L-12,0 L-1,6 Z'),
    nutChuongKhoi: new Path2D('M-12,-8 h7 M-14,0 h5 M-12,8 h7'),
    // Biểu tượng nút chiêu của gà mẹ
    tuMo: new Path2D('M-9,-6 L9,0 L-9,6 Z'),
    tuMoVach: new Path2D('M-9,8 h18'),
    tuLao: new Path2D('M-12,-8 L-2,0 L-12,8 M-2,-8 L8,0 L-2,8'),
    tuBay: new Path2D('M-10,4 Q-6,-10 8,-8 Q2,-2 6,6 Q-2,2 -10,4 Z'),
    tuDo: new Path2D('M0,-10 Q9,-2 6,5 Q4,10 0,10 Q-6,10 -6,3 Q-6,-2 -2,-4 Q-2,-8 0,-10 Z'),
  });

const tronCD = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
};
const duongTron = (ctx: CanvasRenderingContext2D, r: number, cx = 0, cy = 0) => {
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(0, r), 0, TAU);
};
const duongElip = (ctx: CanvasRenderingContext2D, rx: number, ry: number, cx = 0, cy = 0) => {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
};
const dongHe = (a: number) => Math.max(0, Math.min(1, a));
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Bán kính quầng sáng Cell đỏ (đơn vị sprite, nhân cellK): vẽ ở canvas nền (đảo, độ phân giải thấp) thì QUANG_R;
 *  ở canvas chính (vườn gà, thần điện, mê cung) thì QUANG_NHO ôm sát thân cho bớt ~55% điểm ảnh GPU phải tô */
const QUANG_R = 32;
const QUANG_NHO = 22;
/** Thần điện Acropolis (tools/tao-acropolis.cjs): mặt đồi kèm vách đá, atlas công trình (THAN_HINH), thành phố Athens dưới chân đồi (lát liền mép) */
const THAN_ANH = 'assets/game/than/nen.webp';
const THAN_VAT_ANH = 'assets/game/than/vat.webp';
const ATHENS_ANH = 'assets/game/than/athens.webp';
/** Athens: đơn vị thế giới mỗi điểm ảnh, và phần quãng camera đi mà thành phố trôi theo (càng lớn càng thấy xa bên dưới) */
const ATHENS_K = 3.2;
const ATHENS_TROI = 0.5;
/** Chỗ các hạt đậu trên tán cây đậu thần (phần bề rộng, phần chiều cao của thân) */
const DAU_TREN_CAY = [[-0.2, -0.62], [0.04, -0.8], [0.22, -0.6], [-0.05, -0.5]] as const;
/** Cảnh vật và mặt đất khối vuông, sinh bằng tools/tao-canh-khoi.cjs: khung cảnh vật ở HINH_KHOI; dat.png mỗi hàng một loại đất (HANG_DAT):
 *  8 kiểu mặt trên rồi 2 tầng vách, mỗi ô 16 × 16 điểm ảnh */
const KHOI_CANH = 'assets/game/khoi/canh.webp';
const KHOI_DAT = 'assets/game/khoi/dat.png';
/** Một khối = KHOI đơn vị thế giới; đất cao 2 khối trên mặt biển (thấy ở bờ phía nam) */
const KHOI = 64;
const O_AP = 16;
/** Mặt đất dựng thành ô ảnh O_KHOI × O_KHOI khối (giữ tối đa O_NEN_MAX ô, mỗi khung dựng tối đa O_NEN_TAO ô mới, ô gần giữa màn hình trước) */
const O_KHOI = 16;
const O_NEN_MAX = 120;
const O_NEN_TAO = 5;
/** Quỹ giờ (ms) dựng ô nền mỗi khung: ô trong màn hình / ô vòng ngoài. Máy chậm dựng một ô mất ~8ms, dựng 5 ô một khung là khựng */
const O_NEN_MS_TRONG = 6;
const O_NEN_MS = 2;
/** Màu biển (trùng màu nền CSS của canvas.canvas-nen) và bóng sẫm dưới chân vách */
/** Khối (i, j) là đất (bỏ thần điện vì có nền riêng, và mê cung bom vì nằm trong lòng kim tự tháp) */
const khoiDat = (i: number, j: number): boolean => {
  const x = (i + 0.5) * KHOI, y = (j + 0.5) * KHOI;
  return trongVuon(x, y) || (doSau(x, y) > 0 && !trongThan(x, y, 200) && !trongMeCung(x, y, 200));
};
/** Số giả ngẫu nhiên cố định 0..1 theo hai toạ độ nguyên */
const bam = (i: number, j: number): number => {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Lề ảnh ô mê cung dựng sẵn: hai bên (nét viền) và phía trên (gạch nhô lên 40) */
/** Chữ tượng hình Ai Cập 5 × 5 điểm (ankh, mắt Horus, chim, sóng nước, bọ hung, cây sậy) để khắc lên tường mê cung bom */
const CHU_AI_CAP = [
  ['.###.', '.#.#.', '#####', '..#..', '..#..'],
  ['.###.', '#.#.#', '.###.', '..#..', '.##..'],
  ['##...', '.##..', '.####', '.###.', '.#.#.'],
  ['.....', '#.#.#', '.#.#.', '#.#.#', '.#.#.'],
  ['#.#.#', '.###.', '#####', '.###.', '#.#.#'],
  ['..#..', '.##..', '..##.', '.##..', '..#..'],
];
const O_MC_LE_X = 10;
const O_MC_LE_TREN = 50;
/** Tâm biển tên trước cửa kim tự tháp, tính từ điểm chân công trình */
const BIEN_MC = { x: 30, y: -318 };
const BIEN_THAN = { x: 0, y: -345 };
/** Thanh máu Cell đỏ: cao hơn chân bấy nhiêu đơn vị khung sprite (× độ to), ngay trên đầu */
const CELL_THANH_CAO = 56;
/** Màn bay: xe bay cao hơn chỗ dưới đất bấy nhiêu đơn vị khung nhìn, to bấy nhiêu lần sprite; quãng lệch quanh xe (chữ bay, đầu chưởng) thu lại XE_QUANH */
const XE_CAO = 300;
const XE_TO_MB = 0.29;
const XE_TO_PT = 1;
const XE_QUANH = 0.35;
/** Màu chưởng quái bắn xe trên màn bay, theo loại: xanh, vàng, tím */
const MAU_CHUONG_BAY = ['#5fd4ff', '#ffd84a', '#d06bff'];

/** Hình vật phẩm trên đất: r, y = bán kính và độ cao vầng sáng; bong = nửa bề rộng bóng; yThan = độ cao tâm thân; ve = vẽ thân (gốc ở tâm thân) */
const veTao = (mau: string) => (x: CanvasRenderingContext2D): void => {
  duongTron(x, 20);
  x.fillStyle = mau;
  x.fill();
  x.strokeStyle = '#fff';
  x.lineWidth = 3;
  x.stroke();
  // Cuống và lá
  x.strokeStyle = '#6b3f1d';
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(0, -18);
  x.lineTo(3, -28);
  x.stroke();
  duongElip(x, 9, 5, 11, -26);
  x.fillStyle = '#35d96a';
  x.fill();
  // Điểm sáng
  duongTron(x, 4.5, -8, -7);
  x.fillStyle = 'rgba(255,255,255,0.75)';
  x.fill();
};
const VAT_PHAM: Record<'do' | 'xanh' | 'socola' | 'dau', { r: number; y: number; bong: number; sang: string; yThan: number; ve: (x: CanvasRenderingContext2D) => void }> = {
  do: { r: 40, y: -30, bong: 24, sang: 'rgba(255,59,59,0.16)', yThan: -26, ve: veTao('#ff3b3b') },
  xanh: { r: 40, y: -30, bong: 24, sang: 'rgba(47,168,255,0.16)', yThan: -26, ve: veTao('#2fa8ff') },
  // Thanh socola: nền nâu, ô vuông, bóng sáng
  socola: { r: 42, y: -28, bong: 28, sang: 'rgba(201,138,75,0.16)', yThan: -30, ve: (x) => {
    x.rotate(rad(-8));
    tronCD(x, -24, -16, 48, 32, 5);
    x.fillStyle = '#6b3a1e';
    x.fill();
    x.strokeStyle = '#fff';
    x.lineWidth = 3;
    x.stroke();
    x.strokeStyle = '#4a2610';
    x.lineWidth = 2;
    x.beginPath();
    for (const i of [-8, 8]) { x.moveTo(i, -16); x.lineTo(i, 16); }
    x.moveTo(-24, 0);
    x.lineTo(24, 0);
    x.stroke();
    x.fillStyle = 'rgba(255,230,200,0.5)';
    tronCD(x, -20, -13, 10, 5, 2);
    x.fill();
  } },
  // Hạt đậu thần: to bằng nửa viên ngọc rồng (dài ~70), đường lõm giữa hạt + điểm sáng
  dau: { r: 55, y: -34, bong: 34, sang: 'rgba(123,224,74,0.18)', yThan: -34, ve: (x) => {
    x.rotate(-0.5);
    duongElip(x, 36, 21);
    x.fillStyle = '#6fcf3a';
    x.fill();
    x.strokeStyle = '#2f7d1e';
    x.lineWidth = 3;
    x.stroke();
    x.strokeStyle = 'rgba(40,110,30,0.7)';
    x.beginPath();
    x.moveTo(-24, 2);
    x.quadraticCurveTo(0, 12, 24, 2);
    x.stroke();
    duongElip(x, 12, 5, -10, -9);
    x.fillStyle = 'rgba(255,255,255,0.7)';
    x.fill();
  } },
};

/** Số khung vụ nổ / vòng sáng dựng sẵn trong atlas hiệu ứng */
const HU_CHAY = 10;
const HU_VONG = 8;
const VIEC_NHIP = 4;
/** Bán kính vòng sáng ở tiến độ k (vòng sống 0,45s) */
const rVong = (loai: 'no' | 'bui', k: number) => (loai === 'no' ? 30 + k * 90 : 8 + k * 22.5);

/** Vẽ một khung vụ nổ cỡ 1 ở tiến độ k: quầng lửa (trắng vàng → cam → đỏ sẫm), khói, 10 tia lửa hướng cố định theo `kieu` */
function khungChay(x: CanvasRenderingContext2D, k: number, kieu: number): void {
  const a = dongHe(1 - k), R = 40 + k * 190;
  const lua = x.createRadialGradient(0, 0, 0, 0, 0, R);
  lua.addColorStop(0, `rgba(255,252,210,${a})`);
  lua.addColorStop(0.3, `rgba(255,190,50,${a * 0.9})`);
  lua.addColorStop(0.65, `rgba(235,80,25,${a * 0.6})`);
  lua.addColorStop(1, 'rgba(90,25,10,0)');
  duongTron(x, R);
  x.fillStyle = lua;
  x.fill();
  duongTron(x, R * 0.7, 0, -R * 0.4 * k);
  x.fillStyle = `rgba(40,30,28,${a * 0.25})`;
  x.fill();
  x.lineCap = 'round';
  x.lineWidth = 6 * a + 1;
  for (let i = 0; i < 10; i++) {
    const g = rad(kieu * 17 + i * 36), r0 = R * (0.55 + 0.25 * ((i * 7) % 3) / 2), r1 = r0 + 30 * (1 - k * 0.5);
    x.strokeStyle = i % 2 ? `rgba(255,220,90,${a})` : `rgba(255,120,40,${a})`;
    x.beginPath();
    x.moveTo(Math.cos(g) * r0, Math.sin(g) * r0 * 0.8);
    x.lineTo(Math.cos(g) * r1, Math.sin(g) * r1 * 0.8);
    x.stroke();
  }
}

/**
 * Atlas hiệu ứng: trước đây mỗi vụ nổ tạo gradient mới + 10 nét, mỗi lông gà tô + viền một Path2D mỗi khung; đánh đông trong vườn gà
 * (~100 vụ nổ, ~500 lông) trình duyệt mất gấp ~3 lần thời gian vẽ cả cảnh. Nay mỗi vật chỉ một drawImage từ cùng một ảnh (~5MB).
 */
function dungHieuUng(): { cv: HTMLCanvasElement; o: Map<string, { x: number; y: number; c: number; nua: number }> } {
  const ds: { ten: string; nua: number; tl: number; ve: (x: CanvasRenderingContext2D) => void }[] = [];
  for (let i = 0; i < HU_CHAY; i++) for (const kieu of [0, 1]) {
    const k = i / HU_CHAY, R = 40 + k * 190;
    ds.push({ ten: `chay${kieu}|${i}`, nua: Math.max(R * 1.1, R * 0.8 + 31) + 5, tl: 0.7, ve: (x) => khungChay(x, k, kieu) });
  }
  for (let i = 0; i < HU_VONG; i++) for (const loai of ['no', 'bui'] as const) {
    const k = i / HU_VONG, r = rVong(loai, k), a = 1 - k;
    ds.push({ ten: `${loai}|${i}`, nua: r + 6, tl: 1, ve: (x) => {
      duongTron(x, r);
      if (loai === 'no') { x.fillStyle = `rgba(255,159,208,${0.35 * a * a})`; x.fill(); }
      x.strokeStyle = loai === 'no' ? `rgba(255,214,236,${a})` : `rgba(255,248,220,${a})`;
      x.lineWidth = loai === 'no' ? 8 : 4;
      x.stroke();
    } });
  }
  for (const mau of [...Object.values(MAU_LONG), ...MAU_LONG_TUONG]) ds.push({ ten: `long|${mau}`, nua: 11, tl: 2, ve: (x) => {
    x.fillStyle = mau;
    x.fill(duong().long);
    x.strokeStyle = 'rgba(0,0,0,0.19)';
    x.lineWidth = 1;
    x.stroke(duong().long);
  } });
  // Xếp hàng ngang từ hình to tới nhỏ, cách nhau 2 điểm ảnh
  ds.sort((a, b) => b.nua * b.tl - a.nua * a.tl);
  const W = 1024, o = new Map<string, { x: number; y: number; c: number; nua: number }>();
  let x = 0, y = 0, cao = 0;
  for (const d of ds) {
    const c = Math.ceil(2 * d.nua * d.tl);
    if (x + c > W) { x = 0; y += cao + 2; cao = 0; }
    o.set(d.ten, { x, y, c, nua: d.nua });
    x += c + 2;
    cao = Math.max(cao, c);
  }
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = y + cao;
  const g = cv.getContext('2d')!;
  for (const d of ds) {
    const q = o.get(d.ten)!, k = q.c / (2 * d.nua);
    g.setTransform(k, 0, 0, k, q.x + q.c / 2, q.y + q.c / 2);
    d.ve(g);
  }
  return { cv, o };
}

export class VeCanvas {
  /** Quả địa cầu to của màn bay */
  private diaCau = new DiaCau();
  /** Ô ảnh mặt đất theo khoá i·100003 + j (cv null = ô toàn biển sâu) và số khung để bỏ ô cũ */
  private oNen = new Map<number, { cv: HTMLCanvasElement | null; dung: number }>();
  private oNenKhung = 0;
  /** Canvas ô nền rảnh để dùng lại */
  private oNenKho: HTMLCanvasElement[] = [];
  /** Bộ vẽ map đua ngựa (màn chia đôi dọc) */
  private veDua = new VeDuaNgua();
  private veSt = new VeSinhTon();
  private anh = new Map<string, HTMLImageElement>();
  // Atlas đã nhuộm sẵn theo bộ lọc màu (nháy sáng, đen, vàng, đỏ…): nhuộm cả atlas MỘT lần rồi dùng lại.
  // Không dùng ctx.filter lúc vẽ từng sprite vì rất chậm (mỗi sprite vài ms).
  private nhuom = new Map<string, HTMLCanvasElement>();
  /** Bản thu nhỏ sẵn (mip) của atlas / atlas nhuộm: khoá `url|boLoc|L`, L = 2, 4, 8 lần nhỏ hơn */
  private mip = new Map<string, HTMLCanvasElement>();
  /**
   * Khung atlas cắt sẵn thành ảnh nhỏ (catAnh()), theo ảnh nguồn rồi theo vùng cắt. Chrome tính dung lượng ảnh của mỗi khung theo
   * CẢ ảnh nguồn của mỗi drawImage; quá ~32MB ảnh khác nhau trong một khung thì bị ép vẽ đồng bộ giữa khung (vườn gà 39–62MB ⇒ tụt FPS).
   */
  private cat = new WeakMap<CanvasImageSource, Map<string, HTMLCanvasElement>>();
  private soCat = 0;
  /** Hộp bao phần có hình (alpha > 0) của từng khung atlas, đơn vị logic: 4 số mỗi khung [x, y, rộng, cao], NaN = chưa đo (hopKhung) */
  private hop = new Map<string, Float32Array>();
  /** Canvas nháp để đo hộp bao (đọc điểm ảnh trên CPU) */
  private hopCv: HTMLCanvasElement | null = null;
  /** Quầng sáng đỏ cam của Cell đỏ vẽ sẵn thành ảnh (quangCellDo) */
  private quangDo: HTMLCanvasElement | null = null;
  /** Atlas hiệu ứng (vụ nổ, vòng sáng, lông gà) dựng sẵn một lần, dùng chung một ảnh nên GPU gom được các lần vẽ */
  private hu: ReturnType<typeof dungHieuUng> | null = null;
  /** Cell đỏ đã vẽ quầng sáng ở canvas nền khung này (veNenRieng), canvas chính bỏ qua */
  private quangNen = new Set<Cell>();
  /** Elip (nền + viền) vẽ sẵn đúng cỡ điểm ảnh trên màn hình: khoá `rx|ry|dày|nền|viền` (điểm ảnh thật, làm tròn 4px) */
  /** Ảnh dựng sẵn của nút chiêu trên thanh đen hai bên (anhSan), theo trạng thái + cỡ điểm ảnh */
  private san = new Map<string, HTMLCanvasElement>();
  /** Bình máu / mana trên thanh đen hai bên (binhSan): mỗi ô một canvas dùng lại */
  private binh: { khoa: string; cv: HTMLCanvasElement }[] = [];
  /** Ảnh dựng sẵn từng loại ô mê cung bom (veOMc) ở tỉ lệ oMcTl */
  private oMcAnh = new Map<string, HTMLCanvasElement>();
  /** Hình nhỏ vẽ sẵn dùng lại (sanHop): chữ bay, emoji, thanh máu gà mẹ, ngọc phát sáng */
  private hopSan = new Map<string, HTMLCanvasElement>();
  /** Bề rộng chữ đã đo (chuSan) và context dùng để đo */
  private rongChu = new Map<string, number>();
  private doChu: CanvasRenderingContext2D | null = null;
  private oMcTl = 0;
  /** Đường viền thần điện (dựng một lần) */

  /** Nạp trước các atlas để khung hình đầu tiên đã có ảnh */
  napTruoc(...atlas: string[]): void {
    atlas.forEach((a) => this.lay(a));
    [KHOI_CANH, KHOI_DAT, THAN_ANH, THAN_VAT_ANH, ATHENS_ANH].forEach((a) => this.lay(a));
  }

  /** Nhuộm sẵn atlas theo các bộ lọc ngay khi ảnh nạp xong, để lần đầu cần dùng không bị khựng */
  nhuomTruoc(atlas: string, boLoc: string[]): void {
    this.lay(atlas);
    const img = this.anh.get(atlas)!;
    const lam = () => boLoc.forEach((f) => { this.nguon(atlas, f); this.mipSau(atlas, f); });
    if (img.complete) lam();
    else img.addEventListener('load', lam, { once: true });
  }

  /** Hẹn dựng sẵn bản thu nhỏ của atlas (chỉ sprite vẽ mịn cần): không thì lần đầu gà mẹ đổi màu chiêu giữa trận phải dựng ngay, khựng một nhịp */
  mipTruoc(...atlas: string[]): void {
    for (const a of atlas) this.mipSau(a, null);
  }

  private mipSau(atlas: string, boLoc: string | null): void {
    if (boLoc && !this.atlasMuot.has(atlas)) return;
    for (const L of [2, 4]) this.viec.push(() => {
      const goc = this.nguon(atlas, boLoc);
      if (goc) this.layMip(atlas, boLoc, goc, L);
      return !!goc;
    });
  }

  /** Atlas của sprite vẽ mịn (gà): bản nhuộm cũng cần bản thu nhỏ */
  atlasMuot = new Set<string>();
  /** Việc dựng ảnh sẵn làm dần, mỗi VIEC_NHIP khung một việc (màn chọn, lúc bay chọn lục địa); trả false = ảnh chưa nạp, để sau */
  private viec: (() => boolean)[] = [() => !!(this.hu ??= dungHieuUng()), () => !!duongDua()];
  private lamViec(): void {
    if (!this.viec.length || ++this.viecKhung % VIEC_NHIP) return;
    const v = this.viec.shift()!;
    if (!v()) this.viec.push(v);
  }
  private viecKhung = 0;

  /** Ảnh nguồn để vẽ: atlas gốc, hoặc bản đã nhuộm theo boLoc (chuỗi CSS filter) */
  private nguon(url: string, boLoc: string | null): CanvasImageSource | null {
    const img = this.lay(url);
    if (!img || !boLoc) return img;
    const khoa = `${url}|${boLoc}`;
    let cv = this.nhuom.get(khoa);
    if (!cv) {
      cv = document.createElement('canvas');
      cv.width = img.naturalWidth;
      cv.height = img.naturalHeight;
      const x = cv.getContext('2d')!;
      if (boLoc === LOC_FZ_DO) {
        x.drawImage(img, 0, 0);
        this.nhuomDoFz(x, cv.width, cv.height);
      } else if (boLoc.startsWith('tint:')) {
        x.drawImage(img, 0, 0);
        this.nhuomMau(x, cv.width, cv.height, boLoc.slice(5));
      } else {
        x.filter = boLoc;
        x.drawImage(img, 0, 0);
      }
      this.nhuom.set(khoa, cv);
    }
    return cv;
  }

  /** Frieza đỏ: phần trắng / xám của thân (ít bão hoà) đổi sang đỏ theo độ sáng, giữ nét tối và phần có màu (ngọc tím, mắt) */
  private nhuomDoFz(x: CanvasRenderingContext2D, w: number, h: number): void {
    const d = x.getImageData(0, 0, w, h);
    const p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] === 0) continue;
      const r = p[i]!, g = p[i + 1]!, b = p[i + 2]!;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx < 60 || (mx - mn) / mx > 0.3) continue;
      const L = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
      p[i] = Math.min(255, 90 + 190 * L);
      p[i + 1] = Math.min(255, 255 * L * L * 0.45);
      p[i + 2] = Math.min(255, 255 * L * L * 0.35);
    }
    x.putImageData(d, 0, 0);
  }

  /** Nhuộm cả thân sang màu hex, giữ độ sáng tối của nét vẽ; chỉ giữ nguyên phần trắng (đầu) và phần vàng (mỏ, chân) */
  private nhuomMau(x: CanvasRenderingContext2D, w: number, h: number, hex: string): void {
    const m = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const d = x.getImageData(0, 0, w, h);
    const p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] === 0) continue;
      const r = p[i], g = p[i + 1], b = p[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const s = mx ? (mx - mn) / mx : 0;
      if (s < 0.28 && mx > 158) continue;
      if (r > 150 && g > 110 && b < 110 && s > 0.45) continue;
      const k = 0.35 + 0.95 * Math.pow((0.3 * r + 0.59 * g + 0.11 * b) / 255, 0.8);
      p[i] = Math.min(255, m[0] * k);
      p[i + 1] = Math.min(255, m[1] * k);
      p[i + 2] = Math.min(255, m[2] * k);
    }
    x.putImageData(d, 0, 0);
  }

  private lay(url: string): HTMLImageElement | null {
    let i = this.anh.get(url);
    if (!i) {
      i = new Image();
      i.src = url;
      this.anh.set(url, i);
    }
    return i.complete && i.naturalWidth > 0 ? i : null;
  }

  // ─── Khung hình ───

  /** Vẽ 1 khung hình. Kích thước (px) lấy từ chính canvas; dpr là hệ số điểm ảnh. Phép chiếu khung nhìn → màn hình lấy từ c.phepChieu(). */
  ve(ctx: CanvasRenderingContext2D, c: Game, dpr: number, ctxNen: CanvasRenderingContext2D | null = null, dprNen = 1): void {
    this.lamViec();
    const { W, H, BAR, SIDE } = c;
    const { s, ox, oy } = c.phepChieu();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    ctx.globalAlpha = 1;
    ctx.filter = 'none';
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'butt';
    HN.moc('ve.xoa');
    this.quangNen.clear();
    // Cảnh 3D Đảo Sinh Tồn (canvas WebGL riêng) che hết map nên khỏi vẽ nền đảo
    if (!c.stMan) this.veSt.an();
    const duaMan = !!c.dua && c.dua.pha !== 'vao';
    if (!duaMan) this.veDua.an();
    // Đang bay trên cao: quả địa cầu che kín map nên khỏi vẽ mặt đất (lúc hạ cánh thì dựng ô nền trước cho kịp)
    const roBay = c.stMan || c.dua ? 0 : this.roBay(c);
    if (roBay === 0) this.diaCau.an();
    if (ctxNen && !c.stMan && !duaMan && (roBay < 1 || c.xeBay!.ha)) this.veNenRieng(ctxNen, c, dprNen);
    HN.moc('ve.nenDao');
    // Canvas chính trong suốt trong map (nền cát / biển ở canvas riêng bên dưới); chỉ vẽ thanh đá phía trên và hai thanh bên
    this.khungDa(ctx, -SIDE, -BAR, W + 2 * SIDE, BAR, 'duoi');
    this.khungDa(ctx, -SIDE, 0, SIDE, H, 'phai');
    this.khungDa(ctx, W, 0, SIDE, H, 'trai');

    // Đua ngựa Mông Cổ: cảnh 3D (canvas WebGL riêng) thay cho thế giới; lúc bay sang / bay về thì màn hình trắng dần
    if (duaMan) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.clip();
      this.veDua.ve(ctx, c.dua!.d, W, H, c.t, this.hinhDua(c), { s, ox, oy }, dpr);
      if (c.dua!.pha === 'huongDan') this.veDua.veHuongDan(ctx, c.dua!.d, W, H, c.t, c.duaSan);
      ctx.restore();
      HN.moc('ve.duaNgua');
    } else if (c.stMan) {
      // Đảo Sinh Tồn: màn chia đôi (2 người) thay cho thế giới
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.clip();
      this.veSt.ve(ctx, c.st!.s, W, H, c.t, { s, ox, oy }, dpr);
      ctx.restore();
      HN.moc('ve.sinhTon');
    } else {
    // Một camera chung; chỉ vẽ trong map (thanh đen phía trên chứa chiêu gà mẹ)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    const cam = c.gocCamera();
    ctx.translate(cam.x, cam.y);
    ctx.scale(cam.k, cam.k);
    if (roBay < 1) this.veTheGioi(ctx, c);
    ctx.restore();
    HN.moc('ve.theGioi');
    if (roBay > 0) this.veManBay(ctx, c, c.xeBay!, roBay, cam);
    HN.moc('ve.manBay');
    }
    const trang = c.duaChuyen() || c.stChuyen();
    if (trang > 0) {
      ctx.fillStyle = `rgba(255,255,255,${c.dua?.pha === 'ra' || c.st?.pha === 'ra' ? trang : trang * trang})`;
      ctx.fillRect(0, 0, W, H);
    }

    if (!duaMan && !c.stMan && c.doHoangHon > 0) {
      ctx.globalAlpha = c.doHoangHon * 0.6;
      ctx.fillStyle = c.mauHoangHon;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    for (const p of [0, 1]) if (!c.nguoi[p].vang) this.veThanhBen(ctx, c, p);
    HN.moc('ve.thanhBen');
    // Bố cục đen ngoài map là layout chung, luôn hiện; chỉ nội dung đổi theo nhân vật
    this.veThanhTuong(ctx, c);
    HN.moc('ve.thanhTren');
    this.veNgocTrenBang(ctx, c);
    this.veDemNguoc(ctx, c);
    this.veDongHo(ctx, c);
    HN.moc('ve.ngoc');
    if ((c.man === 'play' || c.man === 'pause') && !duaMan && !c.stMan) this.veHud(ctx, c);
    HN.moc('ve.hud');
  }

  /** Cỡ các bộ nhớ đệm ảnh (cho bộ đo hiệu năng) */
  thongKe(): Record<string, number> {
    return { dmAnh: this.anh.size, dmNhuom: this.nhuom.size, dmMip: this.mip.size, dmSan: this.san.size, dmHopSan: this.hopSan.size, dmCat: this.soCat, dmONen: this.oNen.size, dmONenKho: this.oNenKho.length };
  }

  // ─── Thế giới (trong nhóm camera) ───

  /** Độ đục từng khung cảnh vật (`duc()`) */
  private ducAnh = new Map<string, Uint8Array>();

  /** Mảnh khối vuông văng ra khi một cảnh vật vỡ (đã translate tới chân; tv = giây từ lúc vỡ): mỗi mảnh là khối lập phương nhỏ 3 mặt màu của vật, bắn lên, rơi xuống đất thì nằm yên, mờ dần rồi biến mất lúc VO_T */
  private veMieng(ctx: CanvasRenderingContext2D, t: { x: number; y: number }, h: { than: number[]; mau: string[] }, k: number, tv: number): void {
    const trai = h.than[0]! * k, rong = trai + h.than[1]! * k, cao = h.than[2]! * k;
    const n = Math.min(46, 10 + Math.round((rong * cao) / 9000)), gx = Math.floor(t.x), gy = Math.floor(t.y);
    const a0 = ctx.globalAlpha;
    ctx.globalAlpha = a0 * dongHe((VO_T - tv) / 0.6);
    for (let i = 0; i < n; i++) {
      const a = bam(gx + i, gy), b = bam(gx, gy + i * 7), d = bam(gx + i * 3, gy + i);
      // Chạm đất (tDat) thì thôi trượt ngang
      const z0 = b * cao * 0.85, v = 180 + 420 * d, tDat = (v + Math.sqrt(v * v + 6000 * z0)) / 3000;
      const x = -trai + a * rong + (a - 0.5) * 520 * Math.min(tv, tDat), z = tv < tDat ? z0 + v * tv - 1500 * tv * tv : 0;
      const c = (20 + 26 * d) * Math.min(1.7, 0.7 + rong / 900), y = (d - 0.5) * 60 - z, mau = h.mau[i % h.mau.length]!;
      ctx.fillStyle = mau;
      ctx.fillRect(x - c / 2, y - c, c, c * 1.35);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(x - c / 2, y - c, c, c * 0.45);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(x + c * 0.2, y - c * 0.55, c * 0.3, c * 0.9);
    }
    ctx.globalAlpha = a0;
  }

  /** Các hình map đua ngựa mượn của bộ vẽ chính */
  private hinhDua(c: Game): HinhDua {
    return {
      ngoc: (cx, x, y, k) => this.veNgoc(cx, c.SP_NGOC, x, y, c.t, k, 6),
    };
  }

  /** Cảnh vật khối vuông (ảnh cắt sẵn từ canh.webp, đặt theo điểm chân ax / ay): vỡ thì văng khối vuông, mọc lại thì lớn dần */
  private veTrangTri(ctx: CanvasRenderingContext2D, c0: Game, t: TrangTri): void {
    const o = HINH_KHOI[t.hinh], img = this.lay(KHOI_CANH), now = c0.t;
    if (!img) return;
    ctx.save();
    ctx.translate(t.x, t.y);
    if (t.doLuc !== undefined) {
      this.veMieng(ctx, t, o, o.k * (t.to ? CAY_TO_HE_SO : 1), now - t.doLuc);
      ctx.restore();
      return;
    }
    const moc = t.moc === undefined ? 1 : dongHe((now - t.moc) / 0.45);
    const k = o.k * (t.to ? CAY_TO_HE_SO : 1) * (0.25 + 0.75 * moc * (2 - moc));
    const [tr, ph, ca] = o.than as [number, number, number];
    // Nhà vừa trúng đòn thì rung lắc
    const tuTrung = t.rungLuc === undefined ? 1 : now - t.rungLuc;
    if (tuTrung < 0.35) ctx.translate(Math.sin(tuTrung * 70) * 14 * (1 - tuTrung / 0.35), 0);
    const c = this.catAnh(img, o.sx, o.sy, o.w, o.h);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(c.cv, c.x, c.y, o.w, o.h, -o.ax * k, -o.ay * k, o.w * k, o.h * k);
    if (t.hinh === 'kimTuCua') this.veBien(ctx, 'Lối vào mê cung boom', BIEN_MC.x, BIEN_MC.y, 720, 96);
    else if (t.hinh === 'acropolis' || t.hinh === 'acropolisVo') {
      this.veQuangCong(ctx, c0, 0, 0);
      this.veBien(ctx, 'Lối vào thần điện', BIEN_THAN.x, BIEN_THAN.y, 540, 86);
      if (t.voLuc !== undefined && now - t.voLuc < VO_T) this.veMieng(ctx, t, HINH_KHOI.acropolis, HINH_KHOI.acropolis.k, now - t.voLuc);
    }
    // Nhà đã dính đòn mà chưa vỡ: vết nứt đen ở mặt trước, càng nhiều đòn càng nhiều vết
    for (let i = 0; i < (t.nut ?? 0) * 2; i++) {
      let x = (-0.45 + 0.9 * bam(i, 3)) * tr * k, y = -(0.2 + 0.2 * bam(i, 7)) * ca * k;
      ctx.fillStyle = 'rgba(20,16,14,0.85)';
      for (let j = 0; j < 6; j++) {
        ctx.fillRect(x, y, 14, 20);
        x += bam(i, j + 11) > 0.5 ? 12 : -12;
        y += 18;
      }
    }
    // Cây đậu thần: hạt đậu xanh sáng trên tán để phân biệt với cây cảnh
    if (t.loai === 0 && t.sa) {
      const s = 15 * (t.to ? CAY_TO_HE_SO : 1);
      for (const [bx, by] of DAU_TREN_CAY) {
        const x = ((ph - tr) / 2 + bx * (tr + ph)) * k, y = by * ca * k;
        ctx.fillStyle = '#1f5a10';
        ctx.fillRect(x - s - 4, y - s - 4, 2 * s + 8, 2 * s + 8);
        ctx.fillStyle = '#a8ff2e';
        ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
        ctx.fillStyle = '#eaffb0';
        ctx.fillRect(x - s, y - s, s, s * 0.8);
      }
    }
    ctx.restore();
  }

  /** Biển tên lối vào trước cửa kim tự tháp / đồi Acropolis (gốc = điểm chân công trình) */
  private veBien(ctx: CanvasRenderingContext2D, chu: string, x: number, y: number, w: number, h: number, nen = '#1f4f8c', mau = '#ffe98a'): void {
    ctx.save();
    ctx.translate(x, y);
    this.sanHop(ctx, `bien|${chu}|${nen}`, -w / 2, -h / 2, w, h, (g) => {
      g.fillStyle = '#5a3d0c';
      g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = '#f0c544';
      g.fillRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12);
      g.fillStyle = nen;
      g.fillRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${Math.round(h * 0.65)}px ${FONT}`;
      g.fillStyle = mau;
      g.fillText(chu, 0, 2);
    });
    ctx.restore();
  }

  /** Mặt đất khối vuông của cả thế giới (mọi lục địa và Lục địa Gà), dán từ các ô ảnh dựng sẵn; biển là màu nền CSS của canvas */
  private veNenDat(ctx: CanvasRenderingContext2D, c: Game): void {
    // Dựng sẵn da quả địa cầu lúc mới vào ván, khỏi khựng lúc lên máy bay
    this.diaCau.chuanBi();
    const img = this.lay(KHOI_DAT);
    if (!img) return;
    const cam = c.gocCamera(), T = O_KHOI * KHOI;
    const x0 = -cam.x / cam.k, x1 = (c.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (c.H - cam.y) / cam.k;
    const khung = ++this.oNenKhung;
    const can: { i: number; j: number; d: number }[] = [];
    const mt = ctx.getTransform(), px = (x: number) => Math.round(mt.a * x + mt.e), py = (y: number) => Math.round(mt.a * y + mt.f);
    const i0 = Math.floor(x0 / T), i1 = Math.floor(x1 / T), j0 = Math.floor(y0 / T), j1 = Math.floor(y1 / T);
    // Dựng trước cả một vòng ô quanh khung nhìn để đi tới đâu đất đã có sẵn tới đó
    for (let j = j0 - 1; j <= j1 + 1; j++) for (let i = i0 - 1; i <= i1 + 1; i++) {
      const o = this.oNen.get(i * 100003 + j);
      if (o) o.dung = khung;
      else can.push({ i, j, d: hyp((i + 0.5) * T - (x0 + x1) / 2, (j + 0.5) * T - (y0 + y1) / 2) });
    }
    can.sort((a, b) => a.d - b.d);
    let tao = 0;
    const luc = performance.now();
    for (const { i, j, d } of can) {
      // Ô đang nằm trong màn hình được dựng lâu hơn một chút để không hở nền; ô vòng ngoài thì chỉ dựng khi còn giờ
      const trong = d < hyp(x1 - x0, y1 - y0) / 2 + T * 0.5;
      if (khung >= 5 && tao > 0 && (tao >= O_NEN_TAO || performance.now() - luc > (trong ? O_NEN_MS_TRONG : O_NEN_MS))) break;
      const cv = this.taoONen(img, i, j);
      if (cv) tao++;
      this.oNen.set(i * 100003 + j, { cv, dung: khung });
    }
    // Bỏ bớt ô lâu không dùng (canvas trả về kho để dùng lại: tạo mới rồi vứt liên tục làm bộ nhớ GPU dồn lại, FPS tụt dần)
    if (this.oNen.size > O_NEN_MAX) {
      const cu = [...this.oNen.entries()].filter(([, o]) => o.dung !== khung).sort((a, b) => a[1].dung - b[1].dung);
      for (const [khoa, o] of cu) {
        if (this.oNen.size <= O_NEN_MAX) break;
        if (o.cv) this.oNenKho.push(o.cv);
        this.oNen.delete(khoa);
      }
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = true;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cv = this.oNen.get(i * 100003 + j)?.cv;
      if (cv) ctx.drawImage(cv, px(i * T), py(j * T), px((i + 1) * T) - px(i * T), py((j + 1) * T) - py(j * T));
    }
    ctx.restore();
  }

  /** Dựng một ô mặt đất (O_KHOI × O_KHOI khối): mặt trên theo loại đất, viền sáng / tối ở mép, 2 tầng vách ở bờ nam, bóng vách và nước nông quanh bờ.
   *  Toàn biển sâu thì null */
  private taoONen(img: HTMLImageElement, ti: number, tj: number): HTMLCanvasElement | null {
    const n = O_KHOI, A = O_AP, W = n + 4;
    // Bản đồ đất của ô, thêm 2 khối mỗi bên
    const dat = new Uint8Array(W * W);
    let co = false;
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) if (khoiDat(ti * n + i - 2, tj * n + j - 2)) { dat[j * W + i] = 1; co = true; }
    if (!co) return null;
    let cv = this.oNenKho.pop();
    if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = n * A; }
    const x = cv.getContext('2d')!;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, n * A, n * A);
    x.imageSmoothingEnabled = false;
    const d = (i: number, j: number) => dat[(j + 2) * W + i + 2] === 1;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const bi = ti * n + i, bj = tj * n + j, X = i * A, Y = j * A;
      const loai = (jj: number) => HANG_DAT[loaiDat((bi + 0.5) * KHOI, (jj + 0.5) * KHOI)] * A;
      if (d(i, j)) {
        const h = bam(bi, bj);
        x.drawImage(img, (h < 0.1 ? 6 + Math.floor(h * 20) : Math.floor(h * 6)) * A, loai(bj), A, A, X, Y, A, A);
        if (!d(i, j - 1)) { x.fillStyle = 'rgba(255,255,255,0.4)'; x.fillRect(X, Y, A, 2); }
        if (!d(i - 1, j)) { x.fillStyle = 'rgba(255,255,255,0.28)'; x.fillRect(X, Y, 2, A); }
        if (!d(i + 1, j)) { x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(X + A - 2, Y, 2, A); }
        if (!d(i, j + 1)) { x.fillStyle = 'rgba(255,255,255,0.3)'; x.fillRect(X, Y + A - 2, A, 2); }
        continue;
      }
      const tang = d(i, j - 1) ? 1 : d(i, j - 2) ? 2 : 0;
      if (tang) {
        x.drawImage(img, (7 + tang) * A, loai(bj - tang), A, A, X, Y, A, A);
        if (tang === 2) { x.fillStyle = 'rgba(8,40,70,0.3)'; x.fillRect(X, Y, A, A); x.fillStyle = 'rgba(220,245,255,0.75)'; x.fillRect(X, Y + A - 3, A, 3); }
        if (!d(i + 1, j) && !d(i + 1, j - 1) && !(tang === 2 && d(i + 1, j - 2))) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(X + A - 3, Y, 3, A); }
        continue;
      }
      // Nước nông: sáng dần khi gần bờ
      let gan = 9;
      for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (i + a >= -2 && i + a < n + 2 && j + b >= -2 && j + b < n + 2 && d(i + a, j + b)) gan = Math.min(gan, Math.max(Math.abs(a), Math.abs(b)));
      if (gan <= 2) {
        x.fillStyle = gan === 1 ? 'rgba(120,220,235,0.6)' : 'rgba(90,195,225,0.32)';
        x.fillRect(X, Y, A, A);
        if (bam(bi, bj) < 0.16) { x.fillStyle = 'rgba(235,252,255,0.55)'; x.fillRect(X + 3, Y + 7, 7, 2); }
      }
    }
    return cv;
  }

  /** Màn bay hiện rõ 0..1 theo độ cao của xe (0 = còn thấy mặt đất như thường, 1 = chỉ còn quả địa cầu) */
  private roBay(c: Game): number {
    const k = c.xeBay ? dongHe((c.xeBay.z - 0.15) / 0.45) : 0;
    return k * k * (3 - 2 * k);
  }

  /** Màn bay (máy bay / phi thuyền đã lên trời): nền trời trơn, quả địa cầu to xoay theo chỗ đang bay, tên + ảnh quái từng lục địa, xe bay lơ lửng
   *  phía trên chỗ ngay dưới đất. Lúc cất / hạ cánh (ro < 1) thì phóng to quanh chỗ đó và mờ dần sang cảnh mặt đất */
  private veManBay(ctx: CanvasRenderingContext2D, c: Game, b: NonNullable<Game['xeBay']>, ro: number, cam: { x: number; y: number; k: number }): void {
    const { W, H } = c, gx = W / 2, q = this.diaCau;
    q.chuanBi();
    q.huong(b.cx, b.cy);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    ctx.globalAlpha = ro;
    // Chỗ ngay dưới xe: gần mặt đất thì ở đúng chỗ xe đang hiện trong cảnh mặt đất, lên cao thì về chỗ của nó trên quả cầu
    const d = q.chieu(b.cx, b.cy, gx);
    const dx = cam.x + b.x * cam.k, dy = cam.y + b.y * cam.k;
    const px = dx + (d.x - dx) * ro, py = dy + (d.y - dy) * ro, phong = 1 + 3 * (1 - ro) * (1 - ro);
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(phong, phong);
    ctx.translate(-d.x, -d.y);
    const pc = c.phepChieu();
    q.ve(ctx, gx, d.x - px / phong, d.y - py / phong, W / phong, H / phong, ro === 1 ? { x: pc.ox, y: pc.oy, w: W * pc.s, h: H * pc.s } : null);
    // Bóng xe trên mặt đất + vòng vàng đánh dấu chỗ ngay dưới xe
    duongElip(ctx, 34, 13, d.x, d.y);
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fill();
    duongElip(ctx, 46, 19, d.x, d.y);
    ctx.strokeStyle = '#ffe14d';
    ctx.lineWidth = 4;
    ctx.stroke();
    // Tên lục địa + ảnh quái: chỗ đang bay ngang thì viền vàng, vẽ sau cùng
    const noi = c.noiXeBay();
    const nhan = ro * dongHe((b.z - 0.55) / 0.35);
    for (const n of [...NOI_CAU].sort((x, y) => Number(x.dao === noi) - Number(y.dao === noi))) {
      const v = q.chieu(n.x, n.y, gx), a = dongHe((v.z - 0.12) / 0.2);
      if (a > 0 && nhan > 0 && v.x > -120 && v.x < W + 120 && v.y > 0 && v.y < H + 120) this.veNhanCau(ctx, c, n, v.x, v.y, 0.75 + 0.6 * v.z, a * nhan, n.dao === noi);
    }
    // Cell đang nhắm bắn xe: chấm đỏ nhấp nháy ở chỗ nó đứng
    ctx.fillStyle = '#ff3b30';
    for (const ce of c.cell) {
      if (ce.chet || ce.muc !== MUC_MB) continue;
      const o = lenCau(ce.x, ce.y), v = q.chieu(o.x, o.y, gx);
      ctx.globalAlpha = ro * (0.55 + 0.45 * Math.sin(c.t * 12));
      ctx.fillRect(v.x - 7, v.y - 7, 14, 14);
    }
    ctx.restore();
    // Xe bay lơ lửng phía trên
    const h = b.pt ? c.ptView : c.mbView;
    const xeY0 = h ? cam.y + (h.y - h.nang) * cam.k : py, xeY = xeY0 + (d.y - XE_CAO + 5 * Math.sin(c.t * 2) - xeY0) * ro;
    if (h) {
      const to = h.to * cam.k + ((b.pt ? XE_TO_PT : XE_TO_MB) * (h.to / (b.pt ? 2.6 : MB_TO)) - h.to * cam.k) * ro;
      ctx.globalAlpha = ro * h.a;
      ctx.save();
      ctx.translate(px + h.rung * to, xeY + (b.pt ? 90 * ro : 0));
      ctx.scale(to, to);
      this.sprite(ctx, b.pt ? c.SP_PT : c.SP_MB, h.khung, h.lat, !b.pt);
      ctx.restore();
    }
    // Chưởng quái bắn lên xe: vệt sáng từ chỗ quái đứng tới xe
    const tam = c.tamXeBay();
    ctx.lineCap = 'round';
    for (const ch of c.chuongTiec) {
      if (!tam || hyp(ch.x1 - tam.x, ch.y1 - tam.y) > 900) continue;
      const o = lenCau(ch.x0, ch.y0), v = q.chieu(o.x, o.y, gx), k = dongHe(ch.t / TIEC_CHUONG_T);
      const x1 = px + (ch.x1 - tam.x) * XE_QUANH, y1 = xeY + (ch.y1 - tam.y) * XE_QUANH;
      for (const [day, mau] of [[16, MAU_CHUONG_BAY[ch.loai] ?? '#5fd4ff'], [6, '#fff']] as const) {
        ctx.globalAlpha = ro * 0.9;
        ctx.strokeStyle = mau;
        ctx.lineWidth = day;
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        ctx.lineTo(v.x + (x1 - v.x) * k, v.y + (y1 - v.y) * k);
        ctx.stroke();
      }
    }
    ctx.lineCap = 'butt';
    // Chữ bay quanh xe (lên máy bay, trúng chưởng, bị chặn…)
    if (tam) for (const t of c.chu) {
      if (Math.abs(t.x - tam.x) > 700 || Math.abs(t.y - tam.y) > 700) continue;
      ctx.save();
      ctx.globalAlpha = ro * dongHe(1 - t.t);
      this.chuSan(ctx, t.text, 30, t.mau, '#000', 5, px + (t.x - tam.x) * XE_QUANH, xeY + 110 - 40 * t.t);
      ctx.restore();
    }
    if (nhan > 0.5) {
      ctx.globalAlpha = (nhan - 0.5) * 2;
      this.veBangBay(ctx, c, noi);
    }
    ctx.restore();
  }

  /** Bảng nhỏ giữa đáy map lúc đang bay: ảnh quái + tên nơi ngay dưới xe; đầu ván chọn lục địa thì thêm dòng nhắc nút (trên biển: nhắc lái tới lục địa) */
  private veBangBay(ctx: CanvasRenderingContext2D, c: Game, noi: number | null): void {
    const n = NOI_CAU.find((q) => q.dao === noi), chon = c.chonDat;
    if (!n && !chon) return;
    const d = chon ? c.datDuoi() : null, w = 620, h = 104, moTa = n?.quai === 'ngua' ? c.chuDuaNgua : n?.moTa;
    ctx.save();
    ctx.translate(c.W / 2, c.H - 24);
    this.sanHop(ctx, `bangBay|${noi}|${chon}|${moTa}`, -w / 2, -h, w, h, (k) => {
      k.fillStyle = n ? '#ffd23f' : '#8a8a95';
      k.fillRect(-w / 2, -h, w, h);
      k.fillStyle = '#101014';
      k.fillRect(-w / 2 + 4, -h + 4, w - 8, h - 8);
      k.fillStyle = '#34343d';
      k.fillRect(-w / 2 + 8, -h + 8, w - 16, h - 16);
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      k.font = `800 ${(moTa?.length ?? 0) > 20 ? 25 : 34}px ${FONT}`;
      k.fillStyle = n ? '#ffd23f' : '#fff';
      const x = n ? 45 : 0;
      k.fillText(n ? `${n.ten.toUpperCase()}${moTa ? ` · ${moTa}` : ''}` : '🌍 CHỌN LỤC ĐỊA ĐỂ CHƠI', x, chon ? -h + 34 : -h / 2);
      if (!chon) return;
      k.font = `700 24px ${FONT}`;
      k.fillStyle = '#fff';
      k.fillText(d !== null ? 'Bấm A để hạ cánh xuống đây' : 'Lái máy bay tới lục địa muốn chơi', x, -h + 74);
    });
    if (n) {
      ctx.translate(-w / 2 + 58, -h + 17);
      ctx.fillStyle = '#101014';
      ctx.fillRect(-37, -2, 74, 74);
      ctx.beginPath();
      ctx.rect(-35, 0, 70, 70);
      ctx.clip();
      this.veAnhQuai(ctx, c, n);
    }
    ctx.restore();
  }

  /** Ảnh đại diện quái của một nơi, trong ô 70 × 70 (gốc = giữa mép trên ô) */
  private veAnhQuai(ctx: CanvasRenderingContext2D, c: Game, n: NoiCau): void {
    if (n.quai === 'cell') {
      ctx.translate(0, 66);
      ctx.scale(1.3, 1.3);
      this.sprite(ctx, SP_CELL, n.cap * SP_CELL.cot + CELL_KHUNG.dung[Math.floor(c.t * 2.5) % CELL_KHUNG.dung.length]!, false, false);
    } else if (n.quai === 'gy') {
      ctx.translate(0, 98);
      ctx.scale(0.5, 0.5);
      this.sprite(ctx, SP_GINYU, GY_KHUNG.quay[Math.floor(c.t * 4) % GY_KHUNG.quay.length]!, false, true);
    } else if (n.quai === 'fz') {
      ctx.translate(0, 72);
      ctx.scale(1.1, 1.1);
      this.sprite(ctx, SP_FRIEZA, FZ_KHUNG.dung[Math.floor(c.t * 1.5) % FZ_KHUNG.dung.length]!, false, false);
    } else if (n.quai === 'vua') {
      ctx.translate(0, 64);
      ctx.scale(70 / 110, 70 / 110);
      this.sprite(ctx, c.SP_TUONG, 8, false, true);
    } else if (n.quai === 'ba') {
      ctx.translate(0, 92);
      ctx.scale(0.32, 0.32);
      this.sprite(ctx, SP_BA, 0, false, true);
    } else if (n.quai === 'ngua') this.veAnhNgua(ctx, c);
    else this.veNgoc(ctx, c.SP_NGOC, 0, 36, c.t, 0.2, 7);
  }

  /** Ảnh đại diện Mông Cổ: ngựa khối vuông nhìn ngang đang phi (đường đua đã đóng thì ngựa đá đứng im), trong ô 70 × 70 (gốc = giữa mép trên ô).
   *  Không dùng ngua_atlas vì ngựa ở đó nhìn từ sau lưng, thu nhỏ không nhận ra */
  private veAnhNgua(ctx: CanvasRenderingContext2D, c: Game): void {
    const da = c.duaDong, k = da ? 0 : Math.floor(c.t * 6) % 2;
    this.sanHop(ctx, `anhNgua|${da}|${k}`, -35, 0, 70, 70, (g) => {
      const mau = da ? MAU_NGUA_DA : MAU_NGUA;
      [...NGUA_THAN, ...NGUA_CHAN[k]!].forEach((h, y) => {
        for (let x = 0; x < h.length; x++) {
          const m = mau[h[x]!];
          if (!m) continue;
          g.fillStyle = m;
          g.fillRect(-33 + x * 3, 8 + y * 3 - k * 2, 3.2, 3.2);
        }
      });
    });
  }

  /** Nhãn một nơi trên quả địa cầu: ô vuông ảnh quái (kèm số con) và tên ở dưới; sang = nơi ngay dưới xe */
  private veNhanCau(ctx: CanvasRenderingContext2D, c: Game, n: NoiCau, x: number, y: number, k: number, a: number, sang: boolean): void {
    ctx.save();
    ctx.globalAlpha = a * ((n.quai === 'ngoc' && c.stDong) || (n.quai === 'ngua' && c.duaDong) ? 0.5 : 1);
    ctx.translate(x, y);
    ctx.scale(sang ? k * 1.15 : k, sang ? k * 1.15 : k);
    this.sanHop(ctx, `nhanCau|${sang}`, -42, -84, 84, 84, (g) => {
      g.fillStyle = sang ? '#ffd23f' : '#e8e8f0';
      g.fillRect(-41, -83, 82, 82);
      g.fillStyle = '#101014';
      g.fillRect(-37, -79, 74, 74);
      g.fillStyle = '#34343d';
      g.fillRect(-35, -77, 70, 70);
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(-35, -77, 70, 70);
    ctx.clip();
    ctx.translate(0, -77);
    this.veAnhQuai(ctx, c, n);
    ctx.restore();
    if (n.so > 1) {
      ctx.save();
      this.chuSan(ctx, `×${n.so}`, 22, '#fff', '#000', 5, 26, -8);
      ctx.restore();
    }
    this.chuSan(ctx, n.ten, 27, sang ? '#ffd23f' : '#fff', '#000', 6, 0, 24);
    ctx.restore();
  }

  /** Nền cát / biển vẽ ở canvas riêng nằm dưới canvas chính, độ phân giải thấp (dprNen × điểm ảnh CSS) rồi trình duyệt phóng lên: phủ kín màn hình bằng ảnh phóng rất tốn ở độ phân giải cao, nền vốn mịn nên không mất nét */
  private veNenRieng(ctx: CanvasRenderingContext2D, c: Game, dpr: number): void {
    const { s, ox, oy } = c.phepChieu();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const cam = c.gocCamera();
    if (c.thayMc || (c.dua && c.dua.pha !== 'vao')) return;
    // Biển là màu nền CSS của canvas (canvas.canvas-nen), không tô.
    // clip() phải nằm trong save / restore: clip không tự mất khi setTransform / clearRect, Chrome giữ cả danh sách clip
    // đã đặt và phát lại mỗi khung ⇒ thiếu restore thì danh sách dài thêm mỗi khung, FPS trên đảo tụt dần theo thời gian
    ctx.save();
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    ctx.beginPath();
    ctx.rect(0, 0, c.W, c.H);
    ctx.clip();
    ctx.translate(cam.x, cam.y);
    ctx.scale(cam.k, cam.k);
    // Trên thần điện: dưới chân đồi là thành phố Athens thay cho biển
    if (c.thayThan && !c.xeBay && trongThan(c.camX, c.camY, 1500)) this.veAthens(ctx, c);
    else this.veNenDat(ctx, c);
    this.veQuangNen(ctx, c);
    ctx.restore();
  }

  private veTheGioi(ctx: CanvasRenderingContext2D, c: Game): void {
    if (c.thayThan) this.veThan(ctx, c);
    if (c.thayMc) this.veMeCung(ctx, c);
    // Đảo Sinh Tồn chỉ thấy khi có người ngồi máy bay / phi thuyền
    if (c.xeBay) this.veDaoSt(ctx, c);

    HN.moc('ve.nenVuon');
    for (const v of c.vetView) {
      if (v.t < 0) continue; // vụ nổ so le (t âm) chưa tới giờ: không vẽ (bán kính âm làm createRadialGradient ném lỗi, hỏng cả khung)
      const k = v.t / (v.loai === 'chay' ? 0.7 : 0.45);
      ctx.save();
      ctx.translate(v.x, v.y);
      ctx.globalAlpha = dongHe(1 - k);
      if (v.vg) {
        // Vụ nổ chưởng Vegeta: 5 khung nổ lớn dần (3 → 7) trong vegeta_chuong.png (cầu sáng → vòng → vòng mờ)
        ctx.globalAlpha = k < 0.7 ? 1 : dongHe((1 - k) / 0.3);
        const s = 1.9 * (v.co ?? 1);
        ctx.scale(s, s);
        this.sprite(ctx, c.SP_VG_CHUONG, 3 + Math.min(4, Math.floor(k * 6)), false, false);
      } else if (v.loai === 'chay') this.veChay(ctx, v, k);
      else if (v.loai === 'no') this.veVong(ctx, 'no', k, 30 + v.t * 200);
      else this.veVong(ctx, 'bui', k, 8 + v.t * 50);
      ctx.restore();
    }

    // Trứng
    for (const e of c.trungView) {
      ctx.save();
      ctx.translate(e.x, e.y);
      // Trứng đỏ đặc biệt to gấp TRUNG_DB_TO (5) lần, có vầng sáng đỏ và đốm trắng
      const kt = e.db ? c.TRUNG_DB_TO : 1;
      ctx.scale(kt, kt);
      if (e.db) {
        duongTron(ctx, 40, 0, -20);
        ctx.fillStyle = `rgba(255,59,48,${0.15 + 0.1 * Math.abs(Math.sin(e.t * 4))})`;
        ctx.fill();
      }
      duongElip(ctx, 22, 7);
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fill();
      ctx.translate(0, -20);
      ctx.rotate(rad(c.rungTrung(e)));
      duongElip(ctx, 17, 22);
      ctx.fillStyle = e.db ? '#e5322d' : e.loai === 'hen' ? '#fff6d5' : e.loai === 'rooster' ? '#e9a79d' : '#9a9aa8';
      ctx.fill();
      ctx.strokeStyle = e.db ? '#ffd2cc' : 'rgba(0,0,0,0.25)';
      ctx.lineWidth = e.db ? 1.4 : 2;
      ctx.stroke();
      if (e.db) {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        for (const [x, y, r] of [[-6, -8, 2.6], [5, -2, 2], [-3, 8, 2.2], [7, 9, 1.6]]) {
          duongTron(ctx, r, x, y);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Vệt đỏ báo hiệu Lao / Bay
    ctx.lineCap = 'round';
    for (const v of c.vachView) {
      ctx.lineWidth = v.w ?? 90;
      ctx.strokeStyle = `rgba(255,59,48,${dongHe(v.a)})`;
      ctx.beginPath();
      ctx.moveTo(v.x1, v.y1);
      ctx.lineTo(v.x2, v.y2);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';

    this.veVatMc(ctx, c);
    for (const v of c.vatPhamView) {
      if (v.loai === 'ngoc') continue; // vẽ sau cảnh vật
      this.veVatPham(ctx, v);
    }

    HN.moc('ve.vetTrungVp');
    // Gà dưới đất + nhân vật, xếp theo y
    for (const o of c.xep) {
      if (o.loai === 'ga') this.veGa(ctx, c, o.ga);
      else if (o.loai === 'td') {
        this.veTrangTri(ctx, c, o.td);
      }
      else if (o.loai === 'thanVat') this.veThanVat(ctx, c, o);
      else if (o.loai === 'cuu') this.veCuu(ctx, c, o.cu);
      else if (o.loai === 'cau') this.veCau(ctx, c, o.cau);
      else if (o.loai === 'cell') {
        ctx.globalAlpha = c.doRo(o.ce.x, o.ce.y);
        this.veCell(ctx, c, o.ce);
        ctx.globalAlpha = 1;
      } else if (o.loai === 'gy') {
        // Bản sao vẽ rõ như nhân vật thật (nhân vật không bị sương mù làm mờ)
        const ve = () => {
          ctx.globalAlpha = c.gyNv ? 1 : c.doRo(c.ginyu.x, c.ginyu.y);
          this.veGinyu(ctx, c);
          ctx.globalAlpha = 1;
        };
        if (o.phu) c.gyPhu(ve); else ve();
      } else if (o.loai === 'fz') {
        const ve = () => {
          ctx.globalAlpha = c.doRo(c.frieza.x, c.frieza.y);
          this.veFrieza(ctx, c);
          ctx.globalAlpha = 1;
        };
        if (o.phu) c.fzPhu(ve); else ve();
      } else if (o.loai === 'banh') {
        this.veTrangTri(ctx, c, { ...o.tc.banh, hinh: BANH_HINH[Math.floor(c.t * BANH_FPS) % BANH_HINH.length]! });
        ctx.globalAlpha = 1;
      } else if (o.loai === 'cong') {
        this.veCongMc(ctx, c);
      }
      else if (o.loai === 'congDc') this.veCongDc(ctx, c, o.c);
      else if (o.loai === 'quai') {
        ctx.globalAlpha = c.doRo(o.q.x, o.q.y);
        this.veQuai(ctx, c, o.q);
        ctx.globalAlpha = 1;
      }
      else if (o.loai === 'ba') this.veBa(ctx, c, o.ba);
      else if (o.loai === 'conbu') this.veConBu(ctx, c, o.cb);
      else if (o.loai === 'conGia') this.veConGia(ctx, c, o.cg);
      else if (o.loai === 'nguaDa') this.veTuongNgua(ctx, c, o.i);
      else if (o.loai === 'mb') this.veMayBay(ctx, o.h, c.SP_MB, true);
      else if (o.loai === 'pt') this.veMayBay(ctx, c.ptView, c.SP_PT, false);
      else this.veNhanVat(ctx, c, o.p);
    }
    // Ngọc rồng luôn thấy, kể cả rơi sau nhà / cây to (không thì không tìm ra)
    for (const v of c.vatPhamView) if (v.loai === 'ngoc') this.veNgoc(ctx, c.SP_NGOC, v.x, v.y, v.t, v.to ?? 0.55, v.sao ?? 1);
    // Người trốn trong nhà: 🏠 = quái không thấy, 👀 = đang bị lộ
    c.nguoi.forEach((n, p) => {
      const nha = c.nhaCua(n);
      if (nha) this.chuSan(ctx, c.anTrongNha(n) ? '🏠' : '👀', 60, '#fff', '#000', 6, nha.x + (p ? 60 : -60), nha.y - 190);
    });
    HN.moc('ve.xep');
    for (const g of c.gaBayView) this.veGa(ctx, c, g);
    this.veMbDem(ctx, c);

    // Kamehameha của Cell bắn vào bánh sinh nhật
    for (const q of c.chuongTiecView) {
      ctx.globalAlpha = c.doRo(q.x0, q.y0);
      this.veChuongTiec(ctx, q);
      ctx.globalAlpha = 1;
    }

    this.veLuaMc(ctx, c);
    for (const t of c.mcTiaView) this.veTiaMc(ctx, t);
    for (let p = 0; p < c.nguoi.length; p++) this.veThanhTrenDau(ctx, c, p);
    for (let p = 0; p < c.nguoi.length; p++) this.veTrangMc(ctx, c, p);
    for (const g of c.tuongView) if (!this.khuatSauVat(c, g.x, g.y)) this.veMauTuong(ctx, c, g);
    for (const ce of c.cellView) {
      if (this.khuatSauVat(c, ce.x, ce.y)) continue;
      ctx.globalAlpha = c.doRo(ce.x, ce.y);
      this.veMauCell(ctx, c, ce);
      ctx.globalAlpha = 1;
    }
    // Thanh máu con của Super Bư (lượt riêng sau mọi vật)
    for (const cb of c.conBuView) {
      if (cb.chet !== undefined || this.khuatSauVat(c, cb.x, cb.y)) continue;
      const t = c.conBuThanh(cb);
      this.veThanhNv(ctx, t.x, t.y, t.mau);
    }
    // Thanh máu Mabu / Zinbu con của Super Bư giả (giống hệt người thật); đang là mây thì không có
    for (const cg of c.conGiaView) {
      if (cg.chet !== undefined || cg.nv.laMay || this.khuatSauVat(c, cg.x, cg.y)) continue;
      const t = c.conGiaThanh(cg);
      ctx.globalAlpha = c.conGiaRo(cg);
      this.veThanhNv(ctx, t.x, t.y, t.mau);
      ctx.globalAlpha = 1;
    }
    // Thanh máu Frieza (lượt riêng sau mọi vật): thanh xanh không số; Frieza đỏ thì chữ "BẤT TỬ - VÔ ĐỊCH"
    const veMauFz = () => { if (c.fzView && !c.frieza.chet && !this.khuatSauVat(c, c.frieza.x, c.frieza.y)) this.veMauFrieza(ctx, c); };
    veMauFz();
    c.fzPhu(veMauFz);
    // Thanh máu bóng ma Goku (lượt riêng sau mọi vật để không bị che)
    const veMauGy = () => {
      if (!c.gyView || c.ginyu.chet || this.khuatSauVat(c, c.ginyu.x, c.ginyu.y)) return;
      ctx.globalAlpha = c.gySao ? 1 : c.doRo(c.ginyu.x, c.ginyu.y);
      this.veMauGinyu(ctx, c);
      ctx.globalAlpha = 1;
    };
    veMauGy();
    c.gyPhu(veMauGy);

    HN.moc('ve.gaBayTiecThanh');
    // Đạn / chưởng
    for (const d of c.danView) {
      if (!d.to) continue;
      const vt = c.danHienTai(d);
      if (d.vg) {
        // Chưởng Vegeta: cầu lửa vàng (khung 0 / 1 luân phiên, đầu quay sang phải) xoay theo hướng bay, vệt sáng phía sau;
        // vừa bắn thì có chớp nòng (khung 2) ở tay
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = 20;
        ctx.strokeStyle = 'rgba(255,220,90,0.4)';
        ctx.beginPath();
        ctx.moveTo(vt.xs, vt.ys);
        ctx.lineTo(vt.x, vt.y);
        ctx.stroke();
        const gocBay = Math.atan2(d.y1 - d.y0, d.x1 - d.x0);
        if (d.t < 0.12) {
          ctx.save();
          ctx.translate(d.x0, d.y0);
          ctx.rotate(gocBay);
          ctx.globalAlpha = 1 - d.t / 0.12;
          ctx.scale(0.9, 0.9);
          ctx.translate(70, 0);
          this.sprite(ctx, c.SP_VG_CHUONG, 2, false, false);
          ctx.restore();
        }
        ctx.translate(vt.x, vt.y);
        ctx.rotate(gocBay);
        ctx.scale(1.4, 1.4);
        // Đầu cầu lửa nằm lệch phải trong khung: dời về để đầu trùng vị trí chưởng
        ctx.translate(-42, 0);
        this.sprite(ctx, c.SP_VG_CHUONG, Math.floor(d.t * 14) % 2, false, false);
        ctx.restore();
        continue;
      }
      if (d.ma) {
        // Bóng ma của Super Bư: con ma bay tới, lắc lư, kéo vệt trắng mờ phía sau, quay mặt theo hướng bay
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = 40;
        ctx.strokeStyle = 'rgba(220,235,255,0.35)';
        ctx.beginPath();
        ctx.moveTo(vt.xs, vt.ys);
        ctx.lineTo(vt.x, vt.y);
        ctx.stroke();
        ctx.translate(vt.x, vt.y + 8 * Math.sin(d.t * 18));
        ctx.rotate(0.15 * Math.sin(d.t * 12));
        const k = 0.9 * Math.min(1, 0.4 + d.t * 4);
        ctx.scale(k, k);
        this.sprite(ctx, SP_SB_MA, 0, d.x1 < d.x0, true);
        ctx.restore();
        continue;
      }
      if (d.sb) {
        // Chưởng Super Bư: quả cầu năng lượng vàng to, lõi trắng
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = 46;
        ctx.strokeStyle = 'rgba(255,214,90,0.45)';
        ctx.beginPath();
        ctx.moveTo(vt.xs, vt.ys);
        ctx.lineTo(vt.x, vt.y);
        ctx.stroke();
        ctx.translate(vt.x, vt.y);
        this.sanHop(ctx, 'danSb', -52, -52, 104, 104, (x) => {
          const gr = x.createRadialGradient(0, 0, 0, 0, 0, 52);
          gr.addColorStop(0, '#ffffff');
          gr.addColorStop(0.35, '#fff3a8');
          gr.addColorStop(0.75, 'rgba(255,190,40,0.9)');
          gr.addColorStop(1, 'rgba(255,150,0,0)');
          x.fillStyle = gr;
          duongTron(x, 52);
          x.fill();
        });
        ctx.restore();
        continue;
      }
      // Chưởng socola nâu; chưởng tự bắn lên trời là quả cầu lửa có đuôi cháy dài
      const mauDan = d.soc ? '#a8693a' : d.troi ? '#ffb347' : '#ff9fd0';
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineWidth = d.troi ? 34 : 26;
      ctx.strokeStyle = d.soc ? 'rgba(168,105,58,0.6)' : d.troi ? 'rgba(255,140,40,0.55)' : 'rgba(255,194,226,0.6)';
      ctx.beginPath();
      ctx.moveTo(vt.xs, vt.ys);
      ctx.lineTo(vt.x, vt.y);
      ctx.stroke();
      ctx.translate(vt.x, vt.y);
      const vien = c.nguoi[d.p].mau;
      this.sanHop(ctx, `dan|${mauDan}|${vien}`, -52, -52, 104, 104, (x) => {
        this.sang(x, mauDan);
        duongTron(x, 30);
        x.fillStyle = mauDan;
        x.fill();
        x.strokeStyle = vien;
        x.lineWidth = 3;
        x.stroke();
      });
      ctx.restore();
    }

    // Lông bay
    for (const l of c.longView) {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(rad(l.xoay));
      ctx.globalAlpha = dongHe(1 - l.t / 1.3);
      this.veHu(ctx, `long|${l.mau}`);
      ctx.restore();
    }

    // Chữ bay (vẽ sẵn thành ảnh, dùng lại: chuSan)
    for (const t of c.chuView) {
      ctx.globalAlpha = dongHe(1 - t.t);
      this.chuSan(ctx, t.text, 28, t.mau, '#fff', 4, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  /** Vụ nổ: khung dựng sẵn trong atlas hiệu ứng (gốc toạ độ ở tâm vụ nổ, k = 0..1 tiến độ), phóng theo `co`, nở / mờ mượt giữa hai khung */
  private veChay(ctx: CanvasRenderingContext2D, v: { id: number; co?: number }, k: number): void {
    const i = Math.min(HU_CHAY - 1, Math.floor(k * HU_CHAY)), kf = i / HU_CHAY;
    const s = ((v.co ?? 1) * (40 + k * 190)) / (40 + kf * 190);
    ctx.globalAlpha = dongHe((1 - k) / (1 - kf));
    ctx.scale(v.id & 2 ? -s : s, s);
    this.veHu(ctx, `chay${v.id & 1}|${i}`);
  }

  /** Vòng sáng nở ra ('no' hồng có nền, 'bui' trắng vàng) bán kính r, khung dựng sẵn */
  private veVong(ctx: CanvasRenderingContext2D, loai: 'no' | 'bui', k: number, r: number): void {
    const i = Math.min(HU_VONG - 1, Math.floor(k * HU_VONG)), kf = i / HU_VONG;
    const s = r / rVong(loai, kf);
    ctx.globalAlpha = dongHe((1 - k) / (1 - kf));
    ctx.scale(s, s);
    this.veHu(ctx, `${loai}|${i}`);
  }

  /** Dán một hình của atlas hiệu ứng, tâm ở gốc toạ độ hiện tại */
  private veHu(ctx: CanvasRenderingContext2D, ten: string): void {
    const a = (this.hu ??= dungHieuUng()), o = a.o.get(ten);
    if (o) ctx.drawImage(a.cv, o.x, o.y, o.c, o.c, -o.nua, -o.nua, 2 * o.nua, 2 * o.nua);
  }

  /**
   * Vật phẩm trên đất (thanh socola, hạt đậu thần, táo đỏ / xanh): bóng + vầng sáng và thân đều vẽ sẵn thành ảnh (sanHop), mỗi khung 2 drawImage;
   * thân nảy nhẹ, sắp hết hạn thì nhấp nháy
   */
  private veVatPham(ctx: CanvasRenderingContext2D, v: { x: number; y: number; t: number; loai?: 'do' | 'xanh' | 'socola' | 'ngoc' | 'dau' }): void {
    const loai = v.loai === 'dau' || v.loai === 'socola' || v.loai === 'xanh' ? v.loai : 'do', q = VAT_PHAM[loai];
    const n = v.t * (loai === 'dau' ? 3 : 4), tri = n % 2 < 1 ? n % 1 : 1 - (n % 1);
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.globalAlpha = v.t > 37 && (v.t * 6) % 1 < 0.5 ? 0.35 : 1;
    this.sanHop(ctx, `vpNen|${loai}`, -q.r, q.y - q.r, 2 * q.r, q.r - q.y + 10, (x) => {
      duongElip(x, q.bong, q.bong * 0.28);
      x.fillStyle = 'rgba(0,0,0,0.22)';
      x.fill();
      duongTron(x, q.r, 0, q.y);
      x.fillStyle = q.sang;
      x.fill();
    });
    ctx.translate(0, q.yThan - (loai === 'dau' ? 6 : 5) * tri);
    this.sanHop(ctx, `vp|${loai}`, -42, -42, 84, 84, q.ve);
    ctx.restore();
  }

  // ─── Nhân vật, gà ───

  private veNhanVat(ctx: CanvasRenderingContext2D, c: Game, p: number): void {
    const n = c.nguoi[p];
    const t = c.nvViTri(p);
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.scale(t.k, t.k);
    this.sprite(ctx, n.nv.sp, n.nv.khung, n.nv.lat, !!n.nv.sp.muot, c.nvLoc(p));
    ctx.restore();
  }

  // Cứu đồng đội: người ngã được phủ mây (Mabu cứu Zinbu) hoặc một cục socola to (Zinbu cứu Mabu). Nối người còn sống bằng sợi dây, có số giây đếm ngược
  private veCuu(ctx: CanvasRenderingContext2D, c: Game, cu: Cuu): void {
    if (cu.cho > 0) return;
    const con = Math.max(0, Math.ceil(c.CUU_THOI_GIAN - cu.t));
    const s = c.nguoi[1 - cu.p];
    const mau = s.mau;
    // Sợi dây nối người còn sống với mây / socola (cùng kiểu dây buộc khi 2 người đi xa nhau)
    if (!s.het && !s.vang) {
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = '#ff4d4d';
      ctx.lineWidth = 5 / c.camZ;
      ctx.setLineDash([14 / c.camZ, 10 / c.camZ]);
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - 40);
      ctx.lineTo(cu.x, cu.y - 40);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(cu.x, cu.y);
    const pop = 0.4 + 0.6 * dongHe(cu.tach);
    if (cu.kieu === 'may') {
      // Mây tách ra từ Mabu: dùng đúng khung mây của Mabu, to gấp 2, bồng bềnh
      const sp = MABU;
      ctx.save();
      ctx.translate(0, -34 + 6 * Math.sin(c.t * 4));
      ctx.scale(c.S_NV * 2 * pop, c.S_NV * 2 * pop);
      this.sprite(ctx, sp, sp.anim['may'].f[0], false, false);
      ctx.restore();
    } else {
      // Cục socola to
      ctx.save();
      ctx.scale(2.8 * pop, 2.8 * pop);
      this.veVatPham(ctx, { x: 0, y: 0, t: c.t % 10, loai: 'socola' });
      ctx.restore();
    }
    // Số giây đếm ngược (15 → 0) trên đầu; mê cung bom thì không có chữ
    if (c.vungMc(cu)) { ctx.restore(); return; }
    ctx.translate(0, -230);
    ctx.font = `800 64px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(`${con}`, 0, 2);
    ctx.fillStyle = mau;
    ctx.fillText(`${con}`, 0, 2);
    // Lời nhắc người còn sống
    const loi = `Bạn sống được ${c.CUU_THOI_GIAN}s thì đồng đội sẽ sống lại`;
    ctx.font = `800 26px ${FONT}`;
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(loi, 0, -58);
    ctx.fillStyle = '#ffd23f';
    ctx.fillText(loi, 0, -58);
    ctx.restore();
  }

  // Quả cầu trốn: nguyên quả (sẵn sàng / có người trốn, lắc nhẹ), 3 giây cuối nứt và rung, rồi vỡ ra khói hồng và nhân vật bước ra (hoạt ảnh trong atlas)
  private veCau(ctx: CanvasRenderingContext2D, c: Game, q: CauTron): void {
    const h = c.cauHinh(q);
    if (h.a <= 0) return;
    ctx.save();
    ctx.translate(q.x + h.rungX, q.y);
    ctx.globalAlpha = h.a;
    if (h.con !== null) {
      // Có người trốn bên trong: vầng sáng hồng dưới chân
      duongElip(ctx, 150, 42);
      ctx.fillStyle = `rgba(255,120,200,${0.18 + 0.12 * Math.abs(Math.sin(c.t * 4))})`;
      ctx.fill();
    }
    ctx.rotate(rad(h.lac));
    ctx.scale(1.4, 1.4);
    this.sprite(ctx, c.SP_CAU, h.khung, false, false);
    ctx.restore();
    // Quả cầu đang trống: avatar của chủ quả cầu (khung cuối: nhân vật giơ tay) trong vòng tròn phía trên, chỉ người đó chui vào được
    if (q.pha === 'san' || q.pha === 'moc') this.veAvatarCau(ctx, c, q, h.a);
    if (h.con === null) return;
    // Số giây còn trốn trên đầu quả cầu
    ctx.save();
    ctx.font = `800 64px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(`${h.con}`, q.x, q.y - 360);
    ctx.fillStyle = c.nguoi[q.p]?.mau ?? '#ff9fd0';
    ctx.fillText(`${h.con}`, q.x, q.y - 360);
    ctx.restore();
  }

  // Máy bay / phi thuyền: bóng dưới đất (khi đang bay), thân (theo khung atlas), nhãn số người đã lên trên đầu
  private veMayBay(ctx: CanvasRenderingContext2D, h: MbHinh | null, sp: KhungSprite, muot: boolean): void {
    if (!h || h.a <= 0) return;
    ctx.save();
    ctx.globalAlpha = h.a;
    if (h.bong > 0) {
      const k = 1 - dongHe((h.nang - MB_CENTRO) / 400);
      duongElip(ctx, 150 * h.to * (0.55 + 0.45 * k), 36 * h.to * (0.55 + 0.45 * k), h.x, h.y);
      ctx.fillStyle = `rgba(0,0,0,${0.28 * h.bong * (0.5 + 0.5 * k)})`;
      ctx.fill();
    }
    ctx.translate(h.x + h.rung, h.y - h.nang);
    ctx.scale(h.to, h.to);
    this.sprite(ctx, sp, h.khung, h.lat, muot);
    ctx.restore();
    if (!h.nhan) return;
    ctx.save();
    ctx.font = `800 44px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    const ny = h.y - h.nang - (h.nhanCao ?? 190);
    ctx.strokeText(h.nhan, h.x, ny);
    ctx.fillStyle = '#ffd23f';
    ctx.fillText(h.nhan, h.x, ny);
    ctx.restore();
  }

  // Máy bay đã nổ: bóng mờ ở chỗ nó sẽ xuất hiện lại kèm số giây đếm ngược
  private veMbDem(ctx: CanvasRenderingContext2D, c: Game): void {
    for (const d of c.mbDemView) this.veXeDem(ctx, c, d, c.SP_MB, MB_CENTRO, MB_TO, true, '✈', 180);
    this.veXeDem(ctx, c, c.ptDemView, c.SP_PT, 0, 2.6, false, '🛸', 560);
  }

  // Xe (máy bay / phi thuyền) đã nổ: bóng mờ ở chỗ xuất hiện lại kèm số giây đếm ngược
  private veXeDem(ctx: CanvasRenderingContext2D, c: Game, d: { x: number; y: number; con: number } | null, sp: KhungSprite, nang: number, to: number, muot: boolean, kyHieu: string, chuCao: number): void {
    if (!d) return;
    ctx.save();
    ctx.globalAlpha = 0.3 + 0.1 * Math.sin(c.t * 4);
    ctx.translate(d.x, d.y - nang);
    ctx.scale(to, to);
    this.sprite(ctx, sp, 0, false, muot);
    ctx.restore();
    ctx.save();
    ctx.font = `800 56px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(`${kyHieu} ${d.con}`, d.x, d.y - chuCao);
    ctx.fillStyle = '#ffd23f';
    ctx.fillText(`${kyHieu} ${d.con}`, d.x, d.y - chuCao);
    ctx.restore();
  }

  private veAvatarCau(ctx: CanvasRenderingContext2D, c: Game, q: CauTron, a: number): void {
    const R = 85;
    const mau = c.nguoi[q.cua]?.mau ?? '#ff9fd0';
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(q.x, q.y - 370 + 6 * Math.sin(c.t * 3));
    duongTron(ctx, R);
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Neo sprite ở dưới vòng tròn để phần đầu + thân nằm giữa vòng
    const ng = c.nguoi[q.cua];
    if (ng?.ki === 2) {
      // Vegeta không có hàng trong atlas quả cầu: vẽ khung đứng của Vegeta
      ctx.translate(0, 70);
      ctx.scale(2.4 / (ng.nv.sp.to ?? 1), 2.4 / (ng.nv.sp.to ?? 1));
      this.sprite(ctx, ng.nv.sp, ng.nv.sp.anim['idle']!.f[0]!, false, false);
    } else {
      ctx.translate(0, 170);
      ctx.scale(0.85, 0.85);
      this.sprite(ctx, c.SP_CAU, c.cauHang(q) * 6 + 5, false, false);
    }
    ctx.restore();
    duongTron(ctx, R);
    ctx.lineWidth = 7;
    ctx.strokeStyle = mau;
    this.sang(ctx, mau);
    ctx.stroke();
    ctx.shadowBlur = 0;
    // Mũi nhọn chỉ xuống quả cầu
    ctx.beginPath();
    ctx.moveTo(-16, R + 2);
    ctx.lineTo(0, R + 24);
    ctx.lineTo(16, R + 2);
    ctx.closePath();
    ctx.fillStyle = mau;
    ctx.fill();
    ctx.restore();
  }

  // Kamehameha xanh bắn từ tay Cell vào bánh: quả gốc ở tay, thân ống kéo dài, đầu bay tới bánh (ảnh cell_chuong.png cắt 3 khúc)
  private veChuongTiec(ctx: CanvasRenderingContext2D, q: ChuongTiec): void {
    const l = CHUONG_LOAI[q.loai] ?? CHUONG_LOAI[0];
    const img = this.nguon(l.atlas, null);
    if (!img) return;
    const f = (img instanceof HTMLImageElement ? img.naturalWidth : (img as HTMLCanvasElement).width) / l.w;
    const { w, h, bw, nk0, nk1, hx } = l;
    const s = q.k * l.ti;
    const dx = q.x1 - q.x0, dy = q.y1 - q.y0;
    const D = hyp(dx, dy) / s;
    const e = Math.min(1, q.t / TIEC_CHUONG_T);
    const hw = w - hx;
    const dau = Math.max(bw * 0.6, bw * 0.6 + (D - hw - bw * 0.6) * e);
    ctx.save();
    ctx.translate(q.x0, q.y0);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.scale(s, s);
    ctx.imageSmoothingEnabled = false;
    // Không dùng shadowBlur: chùm chưởng phóng rất to, làm mờ bóng mỗi khung cực tốn GPU (nhiều Cell cùng bắn là tụt FPS); ảnh chưởng tự có quầng sáng
    const ve = (sx: number, sw: number, dxx: number, dw: number) => ctx.drawImage(img, sx * f, 0, sw * f, h * f, dxx, -h / 2, dw, h);
    ve(nk0, nk1 - nk0, bw * 0.5, Math.max(0, dau - bw * 0.5 + 2));
    ve(0, bw, 0, bw);
    ve(hx, hw, dau, hw);
    ctx.restore();
  }

  // Cell: sprite pixel art (không làm mịn), neo ở chân, quay mặt về phía nhân vật; cấp 4 phát sáng đỏ cam; xác mờ dần
  private veCell(ctx: CanvasRenderingContext2D, c: Game, ce: Cell): void {
    const k = cellK(ce);
    ctx.save();
    ctx.globalAlpha = ce.chet ? Math.max(0, 1 - ce.tChet / CELL_CHET_T) : 1;
    ctx.translate(ce.x, ce.y);
    ctx.scale(k, k);
    // Dự tiệc: ngồi (hơi thấp xuống), bay nốt nhạc ♪ trên đầu
    const tcc = ce.tiec ? c.tiecCua(ce) : undefined;
    const tiec = !!tcc?.on && !ce.chet;
    // Cấp cao nhất: quầng sáng đỏ cam bằng gradient (không dùng shadowBlur: sprite phóng rất to nên làm mờ cực chậm)
    // Đứng trên đảo / núi / đường thì quầng đã vẽ ở canvas nền độ phân giải thấp (veNenRieng), ở đây bỏ qua
    // Còn lại (vườn gà, thần điện, mê cung: nền ở canvas chính độ phân giải đầy đủ) vẽ quầng nhỏ ôm sát thân, đậm hơn chút
    if (this.coQuang(c, ce) && !this.quangNen.has(ce)) this.veQuang(ctx, c, QUANG_NHO);
    // Hàng của mỗi cấp trong atlas: đổi khung = cấp * số cột + khung
    // Đang vận nội công / phóng chưởng vào bánh: dùng atlas riêng (gồng, hào quang, phóng); hào quang đập nhẹ, thân rung khi gồng
    const kt = c.cellTiecKhung(ce);
    if (kt !== null) {
      if ((TIEC_KHUNG.hao as readonly number[]).includes(kt)) ctx.scale(1 + 0.04 * Math.sin(c.t * 30), 1 + 0.04 * Math.sin(c.t * 30));
      else if (kt === TIEC_KHUNG.bien) {
        // Biến hình: gió xanh nháy ngang / dọc quanh người, thân rung
        this.sprite(ctx, SP_CELL_TIEC, ce.cap * SP_CELL_TIEC.cot + (Math.floor(c.t * 16) % 2 ? TIEC_KHUNG.gioNgang : TIEC_KHUNG.gioDoc), ce.lat, false);
        ctx.translate(Math.sin(c.t * 80) * 1.2, 0);
      }
      this.sprite(ctx, SP_CELL_TIEC, ce.cap * SP_CELL_TIEC.cot + kt, ce.lat, false);
    } else this.sprite(ctx, SP_CELL, ce.cap * SP_CELL.cot + c.cellKhung(ce), ce.lat, false, c.cellLoc(ce));
    if (tiec) {
      ctx.shadowBlur = 0;
      ctx.font = `bold 9px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff3b0';
      const ph = c.t * 2 + ce.id * 0.7;
      ctx.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(ph * 1.5));
      ctx.fillText(ce.id % 2 ? '♪' : '♫', Math.sin(ph) * 6, -64 - 4 * Math.abs(Math.sin(ph)));
    }
    ctx.restore();
  }

  // Bóng ma Goku: lơ lửng nhấp nhô trên quầng sáng xanh lơ, thân trong mờ chập chờn (atlas đã tô màu bóng ma), quay mặt trái (lat = quay phải);
  // gồng thì hào quang xanh bùng lên + rung; lao thì kéo 3 bóng mờ phía sau; hoá socola nhuộm nâu, trúng đòn nháy sáng; xác mờ dần
  /** Frieza (pixel art, không làm mịn) đi loanh quanh đền Parthenon; biến hình / dạng Golden Frieza thì vẽ sprite vàng (ảnh vẽ tay, làm mịn, quay mặt trái) */
  private veFrieza(ctx: CanvasRenderingContext2D, c: Game): void {
    const f = c.frieza;
    ctx.save();
    // Bị hạ: nằm ngang rồi mờ dần
    if (f.chet) ctx.globalAlpha *= Math.max(0, 1 - f.tChet / FZ_CHET_T);
    ctx.translate(f.x, f.y);
    if (f.chet) ctx.rotate((f.lat ? -1 : 1) * Math.min(1, f.tChet * 4) * Math.PI / 2);
    // Bay đi truy sát (ngoài thần điện): lơ lửng nhấp nhô
    if (f.bay && !f.chet) ctx.translate(0, -70 - 12 * Math.sin(c.t * 3));
    // Ra đòn: lao người về phía trước rồi lùi lại
    if (f.danh > 0) ctx.translate((f.lat ? -1 : 1) * Math.sin((1 - f.danh / FZ_DANH_T) * Math.PI) * 50, 0);
    // Vận chưởng: quả cầu năng lượng lớn dần ở tay (tím; dạng vàng vàng), gradient không shadowBlur
    const doF = fzDo(f);
    if (f.nap) {
      const vang = fzVangChien(f);
      const r = 20 + 40 * Math.min(1, f.nap.t / fzNap(f));
      const hx = (f.lat ? -1 : 1) * (vang ? 90 : 60), hy = -(vang ? 200 : 110);
      const gr = ctx.createRadialGradient(hx, hy, 2, hx, hy, r);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.4, vang ? 'rgba(255,220,80,0.9)' : doF ? 'rgba(255,90,60,0.9)' : 'rgba(200,120,255,0.9)');
      gr.addColorStop(1, 'rgba(160,60,255,0)');
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(hx, hy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Trúng đòn: nháy (nhấp nháy độ mờ, không dùng filter)
    if (f.nhay > 0 && Math.floor(f.nhay * 40) % 2 === 0) ctx.globalAlpha *= 0.45;
    if (fzVang(f)) {
      const k = fzKhungVang(f);
      // Quầng vàng dưới chân (gradient, không shadowBlur vì sprite to); bùng mạnh từ khung hào quang, nhấp nháy khi ở dạng vàng
      const manh = f.bien >= 0 ? (k >= FZ_VANG_AURA ? 1 : 0.5) : 0.6 + 0.2 * Math.sin(c.t * 6);
      const r = 190 * (f.bien >= 0 && k >= FZ_VANG_AURA ? 1.3 : 1);
      const gr = ctx.createRadialGradient(0, 0, 10, 0, 0, r);
      gr.addColorStop(0, `rgba(255,225,90,${0.55 * manh})`);
      gr.addColorStop(1, 'rgba(255,200,40,0)');
      ctx.fillStyle = gr;
      ctx.save();
      ctx.scale(1, 0.35);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Dạng vàng: đi thì nhún nhẹ; vài giây cuối nhấp nháy báo sắp hết
      if (f.bien < 0) {
        if (f.nghi <= 0) ctx.translate(0, -Math.abs(Math.sin(c.t * 9)) * 8);
        if (f.vang < 3 && Math.floor(f.vang * 8) % 2 === 0) ctx.globalAlpha *= 0.55;
      } else if (k >= FZ_VANG_AURA && k < 6) {
        ctx.translate((Math.random() - 0.5) * 4, 0);
      }
      ctx.scale(FZ_VANG_TO, FZ_VANG_TO);
      this.sprite(ctx, SP_FRIEZA_VANG, k, !f.lat, true);
    } else {
      if (doF) {
        // Frieza đỏ: quầng đỏ dưới chân (gradient), rung nhẹ; giây cuối nhấp nháy báo sắp hết
        const gr = ctx.createRadialGradient(0, 0, 10, 0, 0, 170);
        gr.addColorStop(0, `rgba(255,60,30,${0.55 + 0.2 * Math.sin(c.t * 10)})`);
        gr.addColorStop(1, 'rgba(255,40,20,0)');
        ctx.fillStyle = gr;
        ctx.save();
        ctx.scale(1, 0.35);
        ctx.beginPath();
        ctx.arc(0, 0, 170, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.translate((Math.random() - 0.5) * 3, 0);
        if ((f.doT ?? 0) < 1 && Math.floor((f.doT ?? 0) * 10) % 2 === 0) ctx.globalAlpha *= 0.6;
      }
      ctx.scale(FZ_TO, FZ_TO);
      this.sprite(ctx, SP_FRIEZA, fzKhung(f), f.lat, false, doF ? LOC_FZ_DO : null);
    }
    ctx.restore();
  }

  /** Con của Super Bư: sprite Super Bư thu nhỏ, nháy sáng khi trúng đòn */
  private veConBu(ctx: CanvasRenderingContext2D, c: Game, cb: ConBu): void {
    const t = c.conBuViTri(cb);
    ctx.save();
    ctx.globalAlpha *= c.conBuRo(cb);
    ctx.translate(t.x, t.y);
    ctx.scale(t.k, t.k);
    this.sprite(ctx, cb.nv.sp, cb.nv.khung, cb.nv.lat, !!cb.nv.sp.muot, c.conBuLoc(cb));
    ctx.restore();
  }

  /** Mabu / Zinbu con của Super Bư giả: vẽ y hệt nhân vật thật */
  private veConGia(ctx: CanvasRenderingContext2D, c: Game, cg: ConGia): void {
    const t = c.conGiaViTri(cg);
    ctx.save();
    ctx.globalAlpha *= c.conGiaRo(cg);
    ctx.translate(t.x, t.y);
    ctx.scale(t.k, t.k);
    this.sprite(ctx, cg.nv.sp, cg.nv.khung, cg.nv.lat, !!cg.nv.sp.muot, c.conGiaLoc(cg));
    ctx.restore();
  }

  private veGinyu(ctx: CanvasRenderingContext2D, c: Game): void {
    const g = c.ginyu;
    // Bản sao: vẽ y hệt nhân vật bị sao chép (cùng sprite, animation, cỡ); bản sao bị hạ thì ngã rồi mờ dần
    if (c.gyNv) {
      const t = c.gyNvViTri();
      ctx.save();
      if (g.chet) ctx.globalAlpha *= Math.max(0, 1 - g.tChet / GY_CHET_T);
      ctx.translate(t.x, t.y);
      ctx.scale(t.k, t.k);
      this.sprite(ctx, c.gyNv.sp, c.gyNv.khung, c.gyNv.lat, !!c.gyNv.sp.muot, c.gyLoc());
      ctx.restore();
      return;
    }
    ctx.save();
    if (g.chet) ctx.globalAlpha *= Math.max(0, 1 - g.tChet / GY_CHET_T);
    ctx.translate(g.x, g.y);
    // Quầng sáng dưới chân (bóng ma không có bóng đổ); gồng thì to và sáng hơn
    const gong = c.gyGong;
    const dang = g.khieu !== undefined && !g.chet;
    ctx.save();
    ctx.scale(1, 0.35);
    const R = 150 + 90 * gong + (dang ? 40 : 0);
    const q = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    q.addColorStop(0, `rgba(150,230,255,${0.35 + 0.3 * gong + 0.1 * Math.sin(c.t * 6)})`);
    q.addColorStop(1, 'rgba(90,170,255,0)');
    ctx.fillStyle = q;
    ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();
    const bay = GY_LO_LUNG + 10 * Math.sin(c.t * 2.6);
    const khung = c.gyKhung(), loc = c.gyLoc();
    const anh = g.chet ? 0.55 : 0.72 + 0.12 * Math.sin(c.t * 4.3);
    // Đang lao: 3 bóng mờ phía sau theo hướng bay
    if (g.lao !== undefined && !g.chet) {
      const v = hyp(g.vx ?? 0, g.vy ?? 0) || 1;
      const ux = (g.vx ?? 0) / v, uy = (g.vy ?? 0) / v;
      const a0 = ctx.globalAlpha;
      for (let i = 3; i >= 1; i--) {
        ctx.save();
        ctx.globalAlpha = a0 * anh * (0.4 - i * 0.1);
        ctx.translate(-ux * i * 70, -uy * i * 70 - bay);
        ctx.scale(GY_TO, GY_TO);
        this.sprite(ctx, SP_GINYU, khung, g.lat, true, loc);
        ctx.restore();
      }
    }
    // Hào quang khi gồng (gradient, không shadowBlur)
    if (gong > 0) {
      const r = 110 + 50 * gong + 8 * Math.sin(c.t * 30);
      const h = ctx.createRadialGradient(0, -bay - 100, 10, 0, -bay - 100, r);
      h.addColorStop(0, `rgba(220,250,255,${0.5 * gong})`);
      h.addColorStop(0.6, `rgba(120,210,255,${0.35 * gong})`);
      h.addColorStop(1, 'rgba(80,160,255,0)');
      ctx.fillStyle = h;
      ctx.fillRect(-r, -bay - 100 - r, r * 2, r * 2);
      ctx.translate(Math.sin(c.t * 70) * 3 * gong, 0);
    }
    ctx.globalAlpha *= anh;
    ctx.translate(0, -bay);
    ctx.scale(GY_TO, GY_TO);
    this.sprite(ctx, SP_GINYU, khung, g.lat, true, loc);
    ctx.restore();
  }

  private veMauFrieza(ctx: CanvasRenderingContext2D, c: Game): void {
    const t = c.fzThanh();
    if (!t.do) { this.veThanhNv(ctx, t.x, t.y, t.mau); return; }
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.scale(2.2, 2.2);
    ctx.font = `700 13px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText('🔴 BẤT TỬ - VÔ ĐỊCH', 0, 0);
    ctx.fillStyle = Math.floor(c.t * 6) % 2 === 0 ? '#ff4a3a' : '#ffd23a';
    ctx.fillText('🔴 BẤT TỬ - VÔ ĐỊCH', 0, 0);
    ctx.restore();
  }

  // Thanh máu bóng ma Goku trên đầu (xanh lơ), kèm số máu và tên nhân vật nó đang sao chép
  private veMauGinyu(ctx: CanvasRenderingContext2D, c: Game): void {
    const g = c.ginyu;
    if (c.gySao) {
      // Bản sao: thanh máu giống hệt của nhân vật thật (không tên, không số) để không ai phân biệt được
      const t = c.gyThanh();
      this.veThanhNv(ctx, t.x, t.y, t.mau);
      return;
    }
    // Bóng ma: không đánh được nên không có thanh máu, chỉ có tên
    ctx.save();
    ctx.translate(g.x, g.y - GY_THANH_CAO);
    ctx.scale(2.2, 2.2);
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(`👻 ${c.gyTen}`, 0, -2);
    ctx.fillStyle = '#bff0ff';
    ctx.fillText(`👻 ${c.gyTen}`, 0, -2);
    ctx.restore();
  }

  // Thanh máu trên đầu Cell: vẽ ở lượt riêng sau mọi vật (như thanh máu gà tướng) để không bị Cell / cây / chưởng phía trước che mất
  private veMauCell(ctx: CanvasRenderingContext2D, c: Game, ce: Cell): void {
    const k = cellK(ce);
    // Thanh máu trên đầu (kiểu như gà tướng) chỉ có ở Cell đỏ (cấp cao nhất), con đi ăn đậu thần (`vai: 'an'` hoặc đã từng là nó,
    // thanh xanh lá, chữ 🫘) và Cell còn sống cuối cùng của đảo (thanh vàng), kèm số máu
    // (và sức mạnh khi đã ăn thêm); ăn quá máu tối đa thì thanh tính theo máu hiện có
    const an = ce.vai === 'an' || !!ce.tungAn;
    if ((ce.cap === SO_CAP - 1 || an || c.cellCuoi(ce)) && !ce.chet) {
      const toiDa = Math.max(cellHpMax(ce), ce.hp);
      ctx.save();
      ctx.translate(ce.x, ce.y - CELL_THANH_CAO * k);
      ctx.scale(3, 3);
      tronCD(ctx, -34, -6, 68, 12, 6);
      ctx.fillStyle = 'rgba(13,27,18,0.75)';
      ctx.fill();
      tronCD(ctx, -31, -3, Math.min(62, Math.max(0, (62 * ce.hp) / toiDa)), 6, 3);
      ctx.fillStyle = ce.cap === SO_CAP - 1 ? '#ff4a2e' : an ? '#5fd13a' : '#ffd166';
      ctx.fill();
      const suc = ce.suc ?? 1;
      ctx.font = `700 15px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.85)';
      const chu = `${an ? '🫘 ' : ce.banSao ? '🧬 ' : ''}${Math.round(ce.hp)}${suc > 1.001 ? `  ⚔x${suc.toFixed(2)}` : ''}${ce.satDau ? `  ⚔+${ce.satDau}` : ''}`;
      ctx.strokeText(chu, 0, -9);
      ctx.fillStyle = '#fff';
      ctx.fillText(chu, 0, -9);
      ctx.restore();
    }
  }

  /** Thần điện: vách đá rơi xuống vực (đường viền dời xuống, như đảo) rồi ảnh nền pixel art phủ khung THAN.
   *  Chỉ khi khung (kể cả vách) chạm khung nhìn; ảnh nhỏ (720×480) vẽ một lần, canvas tự cắt phần ngoài màn hình */
  // ─── Mê cung bom (trong lòng kim tự tháp): nền ô, bom, lửa / nước, quái, vật phẩm ───

  /** Nền mê cung (lăng mộ Ai Cập): bóng tối quanh, tường đá tối khắc chữ tượng hình với đuốc, cửa vào và các ô trong khung nhìn; vẽ trên canvas chính */
  private veMeCung(ctx: CanvasRenderingContext2D, c: Game): void {
    const cam = c.gocCamera();
    const x0 = -cam.x / cam.k, x1 = (c.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (c.H - cam.y) / cam.k;
    ctx.save();
    ctx.fillStyle = '#0c0b0d';
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    // Mỗi loại ô dựng sẵn thành ảnh (bậc √2 của tỉ lệ phóng) rồi dán: cả mê cung ~250 ô vẽ từng khối nhỏ mỗi khung rất tốn
    const m = ctx.getTransform();
    const sc = Math.min(1, 2 ** (Math.ceil(Math.log2(hyp(m.a, m.b)) * 2) / 2));
    if (sc !== this.oMcTl) { this.oMcTl = sc; this.oMcAnh.clear(); }
    const dan = (loai: string, i: number, j: number) => {
      const v = Math.floor(bam(i, j) * CHU_AI_CAP.length), khoa = `${loai}${v}`;
      let anh = this.oMcAnh.get(khoa);
      if (!anh) {
        anh = document.createElement('canvas');
        anh.width = Math.ceil((MC_O + 2 * O_MC_LE_X) * sc);
        anh.height = Math.ceil((MC_O + O_MC_LE_TREN) * sc);
        const x = anh.getContext('2d')!;
        x.scale(anh.width / (MC_O + 2 * O_MC_LE_X), anh.height / (MC_O + O_MC_LE_TREN));
        x.translate(O_MC_LE_X, O_MC_LE_TREN);
        this.veOMc(x, loai, v);
        this.oMcAnh.set(khoa, anh);
      }
      ctx.drawImage(anh, MC.x0 + i * MC_O - O_MC_LE_X, MC.y0 + j * MC_O - O_MC_LE_TREN, MC_O + 2 * O_MC_LE_X, MC_O + O_MC_LE_TREN);
    };
    const i0 = Math.max(-1, Math.floor((x0 - MC.x0) / MC_O) - 1), i1 = Math.min(MC_COT, Math.floor((x1 - MC.x0) / MC_O) + 1);
    const j0 = Math.max(-1, Math.floor((y0 - MC.y0) / MC_O) - 1), j1 = Math.min(MC_HANG, Math.floor((y1 - MC.y0) / MC_O) + 1);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      // Vòng ngoài lưới là tường kim tự tháp
      const k = i < 0 || j < 0 || i >= MC_COT || j >= MC_HANG ? 'T' : mcO[j]![i]!;
      const laTuong = (a: number, b: number) => mcO[b]?.[a] === '#';
      // Khối đá đứng một mình là cột hoa sen; ô trong đại sảnh lát gạch men; ô ngọc / cửa vào / lối ra có nền riêng
      if (k === '#') dan(laTuong(i - 1, j) || laTuong(i + 1, j) || laTuong(i, j - 1) || laTuong(i, j + 1) ? '#' : oSanhMc(i, j) ? 'CN' : 'C', i, j);
      else if (k === 'T') dan(k, i, j);
      else dan((k === 'w' || k === '?' || k === 'H' ? k : k === 'D' || k === 'S' || k === 'E' ? 'D' : '.') + (oSanhMc(i, j) ? 'N' : ''), i, j);
    }
    // Cửa đã vào (tường đông cạnh ô cửa): khung vàng, bên trong tối
    const cx = MC.x1, cy = MC.y0 + MC_VAO.j * MC_O;
    ctx.fillStyle = '#e3b23c';
    ctx.fillRect(cx, cy + 20, 200, MC_O - 60);
    ctx.fillStyle = '#2f6db3';
    for (let q = 0; q < 5; q++) ctx.fillRect(cx + 8 + q * 40, cy + 28, 20, 24);
    ctx.fillStyle = '#0d0805';
    ctx.fillRect(cx, cy + 60, 160, MC_O - 100);
    // Đuốc trên tường bắc
    for (let i = 2; i < MC_COT; i += 4) this.veDuoc(ctx, MC.x0 + i * MC_O, MC.y0 - 130, c.t + i);
    ctx.restore();
  }

  /** Đuốc: que gỗ và ngọn lửa khối vuông, quầng sáng nhấp nháy */
  private veDuoc(ctx: CanvasRenderingContext2D, x: number, y: number, t: number): void {
    const R = 210 + 14 * Math.sin(t * 9);
    const g = ctx.createRadialGradient(x, y, 8, x, y, R);
    g.addColorStop(0, 'rgba(255,190,80,0.55)');
    g.addColorStop(1, 'rgba(255,120,30,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.fillStyle = '#6b4526';
    ctx.fillRect(x - 11, y, 22, 74);
    ctx.fillStyle = '#ff8a1e';
    ctx.fillRect(x - 19, y - 34, 38, 38);
    ctx.fillStyle = '#ffe28a';
    ctx.fillRect(x - 9, y - 22 - (Math.sin(t * 13) > 0 ? 10 : 0), 18, 24);
  }

  /** Một ô mê cung kiểu lăng mộ Ai Cập, vẽ bằng khối vuông nhỏ 24 × 24 điểm: nền đá nâu tối, ít vân; tường / cột đá xanh xám sáng hơn hẳn nền để thấy rõ lối đi (vẫn trầm hơn chum, rương, vật phẩm, bom, quái). '.' nền đá lát, 'D' nền vàng mặt trời, '#' tường khắc chữ tượng hình
   *  (T = tường ngoài, sẫm), 'C' cột hoa sen, 'w' chum gốm, '?' rương vàng mắt Horus, 'H' quan tài mở nắp; thêm đuôi 'N' = ô nằm trong đại sảnh (nền gạch men).
   *  Góc trên trái ô ở gốc toạ độ, khối cao nhô lên trên ô 40; v = kiểu vân / chữ */
  private veOMc(ctx: CanvasRenderingContext2D, loai: string, v: number): void {
    const O = MC_O, N = 24, e = O / N, k = loai[0]!, sanh = loai[1] === 'N';
    const o = (x: number, y: number, w: number, h: number, mau: string) => { ctx.fillStyle = mau; ctx.fillRect(x * e - 0.4, y * e - 0.4, w * e + 0.8, h * e + 0.8); };
    const hat = (y0: number, y1: number, mau: string[], tl: number, x0 = 0, x1 = N) => {
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = bam(x + v * 57 + 11, y + 401); if (q < tl) o(x, y, 1, 1, mau[Math.floor((q / tl) * mau.length)]!); }
    };
    const chu = (x: number, y: number, c: number, mau: string, co = 1) => {
      CHU_AI_CAP[c % CHU_AI_CAP.length]!.forEach((h, b) => { for (let a = 0; a < 5; a++) if (h[a] === '#') o(x + a * co, y + b * co, co, co, mau); });
    };
    /** Thân tròn xoay (chum, cột) giữa ô: mỗi hàng [y, cao, nửa rộng, màu], tự thêm sáng bên trái, tối bên phải */
    const tron = (ds: readonly (readonly [number, number, number, string])[]) => {
      for (const [y, h, r, mau] of ds) {
        o(12 - r, y, 2 * r, h, mau);
        o(12 - r + 1, y, Math.max(1, r * 0.35), h, 'rgba(255,255,255,0.28)');
        o(12 + r * 0.45, y, r * 0.55, h, 'rgba(60,25,0,0.28)');
      }
    };
    // Nền
    if (sanh) {
      // Đại sảnh: gạch men xanh lam ngọc xen gạch vàng cát
      for (const [x, y, m] of [[0, 0, 0], [12, 0, 1], [0, 12, 1], [12, 12, 0]] as const) {
        o(x, y, 12, 12, m ? '#30271e' : '#182c2f');
        o(x + 0.8, y + 0.8, 10.4, 10.4, m ? '#352b21' : '#1b3134');
        o(x + 4.5, y + 4.5, 3, 3, m ? '#182c2f' : '#352b21');
      }
    } else {
      o(0, 0, N, N, '#2a211a');
      hat(0, N, ['#261e18', '#2f261e', '#281f19'], 0.28);
      // Phiến đá lát so le
      const m = '#1c1510';
      o(0, 0, N, 0.8, m); o(0, 12, N, 0.8, m); o(v % 2 ? 7 : 12, 0, 0.8, 12, m); o(v % 2 ? 17 : 5, 12, 0.8, 12, m);
      if (k === '.' && v === 0) chu(9.5, 9.5, 4, '#1c1510');
    }
    if (k === 'D') {
      // Đĩa mặt trời vàng viền xanh lam
      o(2, 2, 20, 20, '#2f5f9e'); o(3, 3, 18, 18, '#dcae3c'); o(5, 5, 14, 14, '#c08f28');
      for (const [x, y, w, h] of [[8, 6, 8, 12], [6, 8, 12, 8], [7, 7, 10, 10]] as const) o(x, y, w, h, '#f3cf5c');
    } else if (k === '#' || k === 'T') {
      const s = k === 'T' ? ['#5a6078', '#535970', '#626882', '#2b2e3c', '#3f4458'] : ['#858da8', '#7c849e', '#8f97b2', '#40455a', '#596079'];
      // Mặt trên: đá liền khối, mạch thưa
      o(0, -2.6, N, 18, s[0]!);
      hat(-2, 13, [s[1]!, s[2]!], 0.22);
      o(0, 5.4, N, 0.5, s[1]!);
      o(v % 2 ? 8 : 15, -2.6, 0.5, 8, s[1]!);
      // Mặt trước: gờ vàng, dải xanh lam, hàng chữ tượng hình, chân tường đỏ đất
      const toi = k === 'T';
      o(0, 13, N, 11, s[4]!);
      hat(15, 22, [s[3]!, s[1]!], 0.08);
      o(0, 12.6, N, 1, toi ? '#5c4a22' : '#8f7434');
      for (let x = 0; x < N; x += 4) { o(x, 13.6, 2, 1.4, toi ? '#1c2f47' : '#2a4a70'); o(x + 2, 13.6, 2, 1.4, toi ? '#47241c' : '#6b3428'); }
      const mau = toi ? ['#272a37', '#272a37', '#272a37'] : ['#343849', '#343849', '#343849'];
      for (const [q, x] of [1.5, 9.5, 17.5].entries()) chu(x, 16, v + q * 2 + (v > 2 ? 1 : 0), mau[(v + q) % 3]!);
      o(0, 22.2, N, 1.8, toi ? '#1c1e28' : '#262936');
    } else if (k === 'C') {
      // Cột hoa sen: đế đá, thân sọc màu, đầu cột xoè
      o(3, 20, 19, 3.4, 'rgba(40,20,0,0.35)');
      o(3, 17, 18, 5, '#596079'); o(3, 17, 18, 1.2, '#8f97b2'); o(3, 21, 18, 1.2, '#40455a');
      tron([[5, 12.5, 5.5, '#7c849e'], [6, 1.2, 5.5, '#2a4a70'], [8, 1, 5.5, '#6b3428'], [13, 1, 5.5, '#6b3428'], [14.6, 1.4, 5.5, '#2a4a70']]);
      chu(10, 9.4, v, '#23252f', 0.7);
      tron([[3.2, 2, 6.5, '#2c5140'], [1, 2.4, 8, '#38604b'], [-1.4, 2.6, 9.4, '#8f7434']]);
      for (let x = 3; x < 21; x += 3) o(x, 1, 1.2, 2.4, '#2a4a70');
      o(3.4, -2.6, 17.2, 1.8, '#8f97b2');
    } else if (k === 'w') {
      // Chum gốm đất nung vẽ hoa văn
      o(5, 19.6, 16, 3, 'rgba(40,20,0,0.35)');
      const dat = v % 2 ? '#c8743c' : '#b9653a';
      tron([[1, 1.6, 4.6, '#e09a5a'], [2.6, 2, 3.4, dat], [4.6, 1.6, 5.4, dat], [6.2, 2, 7.4, dat], [8.2, 6, 8.6, dat], [14.2, 3, 7.4, dat], [17.2, 2.4, 5.6, dat], [19.6, 2, 4, '#8a4726']]);
      o(9, 1.4, 6, 0.9, '#3a1c0c');
      o(3.4, 8.2, 17.2, 0.9, '#f0d79a'); o(3.4, 13.4, 17.2, 0.9, '#f0d79a');
      if (v % 3 === 0) for (let x = 4; x < 20; x += 3) { o(x, 10.8, 1.5, 1.2, '#2b5f9e'); o(x + 1.5, 9.8, 1.5, 1.2, '#2b5f9e'); }
      else if (v % 3 === 1) for (let x = 4.5; x < 19; x += 4) { o(x, 9.8, 2.4, 0.9, '#3a1c0c'); o(x + 0.8, 9.8, 0.8, 3, '#3a1c0c'); }
      else for (let x = 4; x < 20; x += 2.6) o(x, 9.9, 1.3, 2.6, '#f0d79a');
      // Quai chum
      for (const x of [3.4, 19]) { o(x, 3.6, 1.6, 4.4, '#8a4726'); }
      o(5, 3.6, 3.4, 1.2, '#8a4726'); o(15.6, 3.6, 3.4, 1.2, '#8a4726');
    } else if (k === '?') {
      // Rương vàng: nắp có mắt Horus, mặt trước để trơn giữa hai dải xanh lam (không vẽ dấu hỏi)
      o(2, N - 3, N - 3, 2.4, 'rgba(40,20,0,0.35)');
      o(2, -1, 20, 12, '#f4c63a'); o(2, -1, 20, 1.4, '#ffe88f'); o(2, 11, 20, 11, '#d9a01f');
      for (const x of [2, 19.6]) { o(x, -1, 2.4, 23, '#2f6db3'); for (let y = 0; y < 22; y += 3) o(x, y, 2.4, 1, '#f4c63a'); }
      o(2, 10.4, 20, 1.6, '#8a5f08'); o(2, 21, 20, 1.2, '#8a5f08');
      // Mắt Horus
      o(6, 2.4, 11.6, 1.2, '#1c2d4a'); o(6.6, 4.4, 10.6, 1, '#1c2d4a'); o(5.6, 5.2, 2, 1.4, '#1c2d4a'); o(7.4, 5.4, 8.6, 2, '#fff8dc'); o(16, 5.2, 2.4, 1.2, '#1c2d4a');
      o(10, 4.8, 3.4, 3, '#1c2d4a'); o(7, 7.4, 9.6, 0.9, '#1c2d4a'); o(9.4, 8.2, 1.2, 1.8, '#1c2d4a'); o(12.6, 8.2, 1.2, 1, '#1c2d4a'); o(13.8, 8.9, 2.6, 0.9, '#1c2d4a');
    } else if (k === 'H') {
      // Quan tài mở nắp: viền vàng sọc xanh, lòng tối có đôi mắt đỏ, nắp hình mặt pharaoh dựng phía sau
      o(3, 21, 20, 2.4, 'rgba(40,20,0,0.35)');
      o(2.4, 5, 19.2, 17, '#dba92c');
      for (let y = 6; y < 21; y += 3) { o(2.4, y, 2.6, 1.5, '#2f6db3'); o(19, y, 2.6, 1.5, '#2f6db3'); }
      o(5, 8, 14, 11.6, '#3a2410'); o(6.4, 9.6, 11.2, 9, '#0c0704');
      o(2.4, 20.6, 19.2, 1.6, '#8a5f08');
      o(8.4, 12.6, 2.4, 1.6, '#ff4a2a'); o(13.2, 12.6, 2.4, 1.6, '#ff4a2a');
      o(5, -2.6, 14, 10, '#2f6db3');
      for (let y = -2; y < 7; y += 2.2) o(5, y, 14, 1, '#f0c544');
      o(8, -1, 8, 7.4, '#f4c63a'); o(8, -2.6, 8, 1.8, '#f4c63a'); o(11.2, -3.2, 1.6, 2, '#b8452c');
      o(9, 1, 2, 1, '#1c2d4a'); o(13, 1, 2, 1, '#1c2d4a'); o(10.6, 4, 2.8, 0.8, '#8a5f08'); o(11.2, 6, 1.6, 2.6, '#1c2d4a');
    }
  }

  /** Cổng dịch chuyển giữa các map: khung đá đen khối vuông, lòng cổng xoáy theo màu lục địa đến, biển tên phía trên kèm số giây còn lại
   *  trước khi đổi sang lục địa khác (5 giây cuối đỏ). Cả đội đứng trong cổng thì vạch chạy dưới chân biển đầy dần. Mọi hình dựng sẵn thành ảnh (sanHop) */
  private veCongDc(ctx: CanvasRenderingContext2D, c: Game, q: CongDc): void {
    const m = MAP_CONG.find((x) => x.ma === q.den)!, [r, g, b] = m.mau;
    const e = 34, n = 5, h = 8, khung = Math.floor(c.t * 8) % 12;
    ctx.save();
    ctx.translate(q.x, q.y);
    this.sanHop(ctx, `congDcQ|${q.den}`, -190, -70, 380, 190, (k) => {
      k.translate(0, 25);
      k.scale(1, 0.48);
      const s = k.createRadialGradient(0, 0, 20, 0, 0, 185);
      s.addColorStop(0, `rgba(${r},${g},${b},0.75)`);
      s.addColorStop(1, `rgba(${r},${g},${b},0)`);
      k.fillStyle = s;
      k.fillRect(-190, -190, 380, 380);
    });
    this.sanHop(ctx, `congDc|${q.den}|${khung}`, -3.5 * e, -(h + 2) * e, 7 * e, (h + 2) * e, (k) => {
      for (let j = 0; j < h + 2; j++) for (let i = 0; i < n + 2; i++) {
        const x = (i - 3.5) * e, y = (j - h - 2) * e;
        if (i > 0 && i <= n && j > 0 && j <= h) {
          // Sóng chạy vòng tròn đúng 12 khung nên lặp không giật
          const s = 0.5 + 0.5 * Math.sin((khung / 12) * Math.PI * 2 + hyp(i - 3, (j - 4.5) * 0.8) * 1.5 + bam(i, j) * 1.4);
          k.fillStyle = `rgb(${Math.round(r * (0.35 + 0.5 * s) + 90 * s * s)},${Math.round(g * (0.35 + 0.5 * s) + 90 * s * s)},${Math.round(b * (0.35 + 0.5 * s) + 90 * s * s)})`;
          k.fillRect(x, y, e + 0.5, e + 0.5);
          continue;
        }
        const v = bam(i + 3, j + 5);
        k.fillStyle = '#120d1c';
        k.fillRect(x, y, e, e);
        k.fillStyle = v > 0.6 ? '#3a2c55' : v > 0.3 ? '#2d2244' : '#241b37';
        k.fillRect(x + 2, y + 2, e - 4, e - 4);
        k.fillStyle = 'rgba(255,255,255,0.10)';
        k.fillRect(x + 2, y + 2, e - 4, 5);
      }
    });
    const yb = -(h + 2) * e - 40;
    this.veBien(ctx, m.ten, 0, yb, 330, 72);
    const con = Math.min(CONG_DC_DOI, Math.ceil(c.congDcDoi));
    this.chuSan(ctx, `⏳ ${con}s`, 44, con <= 5 ? '#ff8a7a' : '#fff', '#000', 6, 0, yb - 56);
    const vao = c.congDcVao;
    if (vao?.c === q) {
      ctx.fillStyle = '#000';
      ctx.fillRect(-n * e / 2, yb + 42, n * e, 20);
      ctx.fillStyle = '#ffe98a';
      ctx.fillRect(-n * e / 2 + 4, yb + 46, (n * e - 8) * Math.min(1, vao.t / CONG_DC_T), 12);
    }
    ctx.restore();
  }

  /** Lối ra mê cung bom (ô O_RA_MC): cổng đền Ai Cập, lòng cổng xoáy màu xanh lá, vừa một ô (gradient, không dùng shadowBlur) */
  private veCongMc(ctx: CanvasRenderingContext2D, c: Game): void {
    const t = tamO(O_RA_MC.i, O_RA_MC.j);
    ctx.save();
    ctx.translate(t.x, t.y);
    // Quầng sáng xanh trên nền ô
    const q = ctx.createRadialGradient(0, 40, 10, 0, 40, MC_O * 0.5);
    q.addColorStop(0, `rgba(120,255,140,${0.55 + 0.15 * Math.sin(c.t * 3)})`);
    q.addColorStop(1, 'rgba(40,200,80,0)');
    ctx.fillStyle = q;
    duongElip(ctx, MC_O * 0.5, MC_O * 0.32, 0, 40);
    ctx.fill();
    // Khung sa thạch sọc màu, mặt cổng là các ô xanh lung linh
    const e = 22, n = 9, m = 13, x0 = (-n * e) / 2, y0 = -190;
    ctx.fillStyle = '#dcc389';
    ctx.fillRect(x0 - e * 1.6, y0 - e * 1.4, (n + 3.2) * e, (m + 2.2) * e);
    for (let i = 0; i < 14; i++) for (const x of [x0 - e * 1.3, x0 + (n + 0.3) * e]) {
      ctx.fillStyle = i % 2 ? '#2f6db3' : '#b8452c';
      ctx.fillRect(x, y0 + i * e * 0.95 - e * 0.2, e, e * 0.6);
    }
    // Đầu cổng: gờ vàng, đĩa mặt trời đỏ có đôi cánh xanh
    ctx.fillStyle = '#f0c544';
    ctx.fillRect(x0 - e * 2.2, y0 - e * 2.6, (n + 4.4) * e, e * 1.8);
    ctx.fillStyle = '#2f6db3';
    ctx.fillRect(x0 - e * 1.4, y0 - e * 2.2, (n + 2.8) * e, e * 0.9);
    ctx.fillStyle = '#d8402a';
    ctx.fillRect(-e * 1.1, y0 - e * 2.9, e * 2.2, e * 2.2);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const s = 0.5 + 0.5 * Math.sin(c.t * 4 + bam(i, j) * 6.3 + j * 0.6);
      ctx.fillStyle = `rgb(${40 + 170 * s | 0},${175 + 80 * s | 0},${80 + 90 * s | 0})`;
      ctx.fillRect(x0 + i * e, y0 + j * e, e + 0.5, e + 0.5);
    }
    ctx.restore();
  }

  /** Quái mê cung (Số 19, Khỉ đột, Quỷ canh cổng) từ atlas SP_QUAI; đang vận chiêu thì các ô sắp bị bắn nháy đỏ / tím / cam trên đất.
   *  Số 19 / Khỉ đột là pixel art (không làm mịn), quỷ vẽ mịn và lơ lửng; chui ra thì lớn dần, trúng bom nháy, bị hạ thì mờ dần */
  private veQuai(ctx: CanvasRenderingContext2D, c: Game, q: QuaiMc): void {
    const dl = QUAI_DL[q.loai];
    if (q.nap > 0 && q.chet === undefined) {
      ctx.save();
      ctx.globalAlpha *= 0.25 + 0.2 * Math.abs(Math.sin(c.t * 14));
      ctx.fillStyle = q.loai === 'so19' ? '#ff3030' : q.loai === 'khi' ? '#b45cff' : '#ff8a1c';
      for (const o of q.tia) {
        const t = tamO(o.i, o.j);
        ctx.fillRect(t.x - MC_O / 2 + 20, t.y - MC_O / 2 + 20, MC_O - 40, MC_O - 40);
      }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(q.x, q.y);
    if (q.chet !== undefined) ctx.globalAlpha *= Math.max(0, 1 - q.chet / QUAI_CHET_T);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    duongElip(ctx, 40 * dl.to, 22);
    ctx.fill();
    const k = (q.ra > 0 ? Math.max(0.15, 1 - q.ra / QUAI_RA) : 1) * dl.to;
    if (dl.bay && q.chet === undefined) ctx.translate(0, -60 + Math.sin(q.ph * 0.8) * 14);
    ctx.scale(k, k);
    if (q.nap > 0) {
      // Vận chiêu: rung nhẹ, quầng sáng theo màu chiêu
      ctx.translate(Math.sin(c.t * 60) * 2, 0);
      this.sang(ctx, q.loai === 'so19' ? '#ff4040' : q.loai === 'khi' ? '#c77dff' : '#ffb347');
    }
    this.sprite(ctx, SP_QUAI, khungQuai(q), q.lat, dl.bay);
    ctx.restore();
  }

  /** Tia đỏ của Số 19 / tia tím của Khỉ đột (ngang ngực / miệng, mờ dần), cầu lửa của quỷ bay dọc các ô */
  private veTiaMc(ctx: CanvasRenderingContext2D, t: TiaMc): void {
    const dl = QUAI_DL[t.loai];
    const u = t.t / QUAI_TIA_T;
    const y0 = t.y0 - dl.tiaY, y1 = t.y1 - dl.tiaY;
    ctx.save();
    if (t.loai === 'quy') {
      const x = t.x0 + (t.x1 - t.x0) * Math.min(1, u * 1.3), y = y0 + (y1 - y0) * Math.min(1, u * 1.3);
      ctx.translate(x, y + (t.y1 - t.y0 ? 0 : 60));
      ctx.rotate(Math.atan2(y1 - y0, t.x1 - t.x0) - Math.PI / 4);
      ctx.scale(1.8, 1.8);
      this.sprite(ctx, SP_QUAI_HU, QUAI_HU_LUA + (Math.floor(t.t * 12) % 2), false, true);
      ctx.restore();
      return;
    }
    const khi = t.loai === 'khi';
    const rong = (khi ? 70 : 42) * (1 - u * 0.6);
    ctx.globalAlpha *= 1 - u * u;
    ctx.lineCap = 'round';
    this.sang(ctx, khi ? '#b45cff' : '#ff3030');
    ctx.strokeStyle = khi ? '#9b4dff' : '#ff2a2a';
    ctx.lineWidth = rong;
    ctx.beginPath();
    ctx.moveTo(t.x0, y0);
    ctx.lineTo(t.x1, y1);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = rong * 0.4;
    ctx.stroke();
    if (!khi) {
      ctx.translate(t.x1, y1);
      ctx.scale(2.5, 2.5);
      this.sprite(ctx, SP_QUAI_HU, QUAI_HU_TIA, false, false);
    }
    ctx.restore();
  }

  /** Bà phù thuỷ cưỡi viên ngọc rồng 4 sao bay lơ lửng (bóng dưới đất): ngọc phát sáng, bà nhấp nhô, nghiêng theo hướng bay,
   *  khung giơ / nâng bom có quả bom trên tay; trúng bom thì nháy, ngã chờ hồi sinh thì mờ và rơi xuống đất (còn ngọc), bị hạ hẳn thì mờ dần */
  private veBa(ctx: CanvasRenderingContext2D, c: Game, ba: BaMc): void {
    const v = c.viTriBa(ba);
    const khung = c.khungBa(ba);
    // Đang ngã chờ hồi sinh: hạ xuống đất; bay lại lên khi hồi sinh
    const nga = ba.hp <= 0 ? Math.min(1, ba.tChet / 0.5) : 0;
    const cao = BA_BAY_CAO * (1 - nga) + (1 - nga) * 18 * Math.sin(c.t * 2.2);
    ctx.save();
    ctx.globalAlpha = ba.chet ? Math.max(0, 1 - ba.tChet / BA_CHET_T) : 1;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    const bong = 1 - 0.25 * (cao / BA_BAY_CAO);
    duongElip(ctx, BA_NGOC_R * BA_TO * 1.1 * bong, 34 * bong, v.x, v.y + BA_NGOC_R * BA_TO - 10);
    ctx.fill();
    ctx.translate(v.x, v.y - cao);
    if (ba.dang && !nga) ctx.rotate((ba.huong === 0 ? 1 : ba.huong === 1 ? -1 : 0) * 0.12);
    // Chờ hồi sinh: số giây và vòng sáng tím
    if (ba.hp <= 0 && !ba.chet) {
      ctx.save();
      ctx.font = `900 120px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#1b0f26';
      ctx.fillStyle = '#c9a2ff';
      ctx.strokeText(`${Math.ceil(ba.hoi)}`, 0, -BA_NGOC_R * BA_TO - 520);
      ctx.fillText(`${Math.ceil(ba.hoi)}`, 0, -BA_NGOC_R * BA_TO - 520);
      ctx.restore();
    }
    // Quầng sáng tím nhạt sau lưng: áo đen của bà nổi lên trên nền tối
    const q = ctx.createRadialGradient(0, -190, 60, 0, -190, 330);
    q.addColorStop(0, 'rgba(226,200,255,0.6)');
    q.addColorStop(1, 'rgba(190,140,255,0)');
    ctx.fillStyle = q;
    ctx.fillRect(-330, -520, 660, 660);
    // Viên ngọc 4 sao (sprite ngọc: bán kính quả ~120 điểm ảnh); bản sao bay không cưỡi ngọc
    if (!ba.sao) {
      ctx.save();
      const k = (BA_NGOC_R * BA_TO) / 120;
      ctx.scale(k, k);
      this.sang(ctx, '#ffb347');
      this.sprite(ctx, c.SP_NGOC, 3, false, true);
      ctx.restore();
    }
    ctx.scale(BA_TO * (ba.lat ? -1 : 1), BA_TO);
    if (ba.trung > 0 && Math.floor(ba.trung * 20) % 2) ctx.globalAlpha *= 0.4;
    if (nga) ctx.globalAlpha *= 0.35 + 0.25 * Math.sin(c.t * 10);
    this.sprite(ctx, SP_BA, khung, false, true);
    const tay = BA_TAY[khung];
    if (tay && khung < 3) {
      // Quả bom bà đang cầm (to bằng quả cầu trong ảnh gốc)
      ctx.translate(tay[0], tay[1]);
      ctx.scale(3.75 * (ba.lat ? -1 : 1), 3.75);
      this.bieuTuongBom(ctx, ba.loai);
    }
    ctx.restore();
  }

  /** Đai vàng khảm ngọc kiểu Ai Cập quấn quanh quả bom (bán kính 10, tâm ở gốc) */
  private daiAiCap(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#8a5f08';
    ctx.fillRect(-7.6, 2.2, 15.2, 4.4);
    ctx.fillStyle = '#f4c63a';
    ctx.fillRect(-7.6, 2.7, 15.2, 3.4);
    for (const [x, mau] of [[-6.4, '#2f6db3'], [-3.4, '#b8452c'], [-1.1, '#35b5a5'], [1.9, '#b8452c'], [4.9, '#2f6db3']] as const) {
      ctx.fillStyle = mau;
      ctx.fillRect(x, 3.3, x === -1.1 ? 2.2 : 1.5, 2.2);
    }
  }

  /** Biểu tượng bom (dùng cho nút trên thanh đen, bom trên map): gốc ở tâm quả bom, bán kính 10; có ảnh bom thì vẽ sprite */
  private bieuTuongBom(ctx: CanvasRenderingContext2D, loai: LoaiBom): void {
    if (this.nguon(SP_BOM.atlas, null)) {
      ctx.save();
      ctx.scale(0.2, 0.2);
      this.sprite(ctx, SP_BOM, LOAI_BOM.indexOf(loai), false, true);
      ctx.restore();
      this.daiAiCap(ctx);
      return;
    }
    ctx.save();
    ctx.lineJoin = 'round';
    duongTron(ctx, 10, 0, 2);
    ctx.fillStyle = loai === 'lua' ? '#e8541e' : loai === 'nuoc' ? '#2d7fd3' : '#4b4f45';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    duongTron(ctx, 3, -3.5, -1.5);
    ctx.fill();
    // Ngòi + tia lửa / giọt nước / ngòi bom nổ
    ctx.strokeStyle = '#d9c27a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(5, -6);
    ctx.quadraticCurveTo(9, -11, 6, -14);
    ctx.stroke();
    ctx.fillStyle = loai === 'nuoc' ? '#9fd8ff' : '#ffd23f';
    duongTron(ctx, 3, 6, -14);
    ctx.fill();
    ctx.restore();
  }

  /** Kim châm vàng đầu ankh (cứu người sặc nước) / bình nước men xanh (cứu người bốc cháy); gốc ở tâm, cỡ khoảng 24 đơn vị */
  private veDoCuu(ctx: CanvasRenderingContext2D, loai: DoCuuMc): void {
    ctx.save();
    ctx.lineJoin = 'round';
    if (loai === 'kim') {
      // Kim châm: mũi nhọn bạc, chuôi vàng hình ankh
      ctx.rotate(Math.PI / 5);
      ctx.strokeStyle = '#3a2a08';
      ctx.lineWidth = 1.2;
      ctx.fillStyle = '#eef3f6';
      ctx.beginPath();
      ctx.moveTo(-1.8, 0); ctx.lineTo(1.8, 0); ctx.lineTo(0, 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const [w, mau] of [[5.2, '#3a2a08'], [3, '#f4c63a']] as const) {
        ctx.strokeStyle = mau;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.ellipse(0, -8, 3, 4, 0, 0, TAU);
        ctx.moveTo(-6.5, -1.6); ctx.lineTo(6.5, -1.6);
        ctx.moveTo(0, -4); ctx.lineTo(0, 1.5);
        ctx.stroke();
      }
      ctx.fillStyle = '#d8402a';
      duongTron(ctx, 1.5, 0, -1.6);
      ctx.fill();
    } else {
      // Bình nước men xanh: miệng loe thấy nước, dải vàng, giọt sóng trắng
      ctx.strokeStyle = '#143a63';
      ctx.lineWidth = 1.4;
      ctx.fillStyle = '#2f86c9';
      ctx.beginPath();
      ctx.moveTo(-5, -9);
      ctx.lineTo(5, -9);
      ctx.lineTo(3.4, -5);
      ctx.bezierCurveTo(12, -2, 9, 9, 4, 11);
      ctx.lineTo(-4, 11);
      ctx.bezierCurveTo(-9, 9, -12, -2, -3.4, -5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f4c63a';
      ctx.fillRect(-3.8, -6, 7.6, 1.6);
      ctx.fillRect(-7.4, 5.4, 14.8, 1.6);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let x = -6; x <= 6; x += 2) if (x === -6) ctx.moveTo(x, 2); else ctx.lineTo(x, (x / 2) % 2 ? 2 : 0);
      ctx.stroke();
      ctx.fillStyle = '#a9e4ff';
      ctx.strokeStyle = '#143a63';
      ctx.lineWidth = 1.2;
      duongElip(ctx, 5.4, 1.9, 0, -9);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Vật phẩm rơi từ rương bí ẩn: bình nước, kim châm, mạng (trái tim có cánh vàng), túi bom (giỏ cói); gốc ở tâm, cỡ khoảng 24 đơn vị */
  private veVpMc(ctx: CanvasRenderingContext2D, loai: LoaiVpMc): void {
    if (loai === 'tui') {
      // Túi bom: 3 quả bom (lửa, nước, nổ) trong giỏ cói đan
      for (const [k, x, y] of [[0, -9, 5], [1, 9, 5], [2, 0, -6]] as const) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(0.8, 0.8);
        this.bieuTuongBom(ctx, LOAI_BOM[k]!);
        ctx.restore();
      }
      ctx.fillStyle = '#6e4a1c';
      ctx.fillRect(-14, 4, 28, 9.5);
      for (let y = 0; y < 3; y++) for (let x = 0; x < 7; x++) {
        ctx.fillStyle = (x + y) % 2 ? '#d9ae62' : '#b98a42';
        ctx.fillRect(-13.3 + x * 3.8, 4.7 + y * 2.8, 3.8, 2.8);
      }
      return;
    }
    if (loai !== 'mang') { this.veDoCuu(ctx, loai); return; }
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.4;
    // Đôi cánh vàng khảm xanh hai bên
    for (const d of [-1, 1]) for (const [q, mau] of ['#f4c63a', '#2f6db3', '#f4c63a'].entries()) {
      ctx.fillStyle = mau;
      ctx.beginPath();
      ctx.moveTo(d * 5, -4 + q * 3);
      ctx.lineTo(d * (15 - q * 2.5), -9 + q * 4.5);
      ctx.lineTo(d * (14 - q * 2.5), -5 + q * 4.5);
      ctx.lineTo(d * 5, 0 + q * 3);
      ctx.fill();
    }
    ctx.fillStyle = '#ff3b6b';
    ctx.strokeStyle = '#7a1030';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-14, 0, -10, -12, 0, -5);
    ctx.bezierCurveTo(10, -12, 14, 0, 0, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    duongElip(ctx, 2.6, 1.8, -5, -4);
    ctx.fill();
    ctx.restore();
  }

  /** Đồ cứu người, vật phẩm và bom trên nền mê cung (trước nhân vật / quái) */
  private veVatMc(ctx: CanvasRenderingContext2D, c: Game): void {
    const nen = (x: number, y: number, r: number) => {
      // Đĩa giấy cói viền vàng
      ctx.fillStyle = '#c8921f';
      duongTron(ctx, r + 8, x, y);
      ctx.fill();
      ctx.fillStyle = '#fbf0cf';
      duongTron(ctx, r, x, y);
      ctx.fill();
    };
    for (const d of c.mcDoView) {
      const t = tamO(d.i, d.j);
      ctx.save();
      if (d.cho > 0) {
        // Đang chờ mọc lại: vòng nét đứt + số giây
        ctx.globalAlpha = 0.6;
        ctx.setLineDash([24, 20]);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 8;
        duongTron(ctx, 90, t.x, t.y);
        ctx.stroke();
        ctx.font = `900 140px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#000';
        ctx.fillText(`${Math.ceil(d.cho)}`, t.x, t.y);
      } else {
        ctx.globalAlpha = c.doRo(t.x, t.y);
        nen(t.x, t.y, 100);
        ctx.translate(t.x, t.y + 4 * Math.sin(c.t * 3 + d.i));
        ctx.scale(7, 7);
        this.veDoCuu(ctx, d.loai);
      }
      ctx.restore();
    }
    for (const v of c.mcVpView) {
      const t = tamO(v.i, v.j);
      ctx.save();
      ctx.globalAlpha = c.doRo(t.x, t.y);
      nen(t.x, t.y, 95);
      ctx.translate(t.x, t.y + 8 * Math.sin(c.t * 4 + v.i));
      ctx.scale(6.5, 6.5);
      this.veVpMc(ctx, v.loai);
      ctx.restore();
    }
    for (const b of c.mcBomView) this.veBomMc(ctx, c, b);
  }

  private veBomMc(ctx: CanvasRenderingContext2D, c: Game, b: BomMc): void {
    const t = tamO(b.i, b.j);
    const bay = Math.min(1, b.t / bayBom(b));
    // Bom luôn đáp đúng giữa ô
    const x = b.x0 + (t.x - b.x0) * bay, y = b.y0 + (t.y - b.y0) * bay - Math.sin(bay * Math.PI) * (260 + 0.25 * (Math.abs(t.x - b.x0) + Math.abs(t.y - b.y0)));
    ctx.save();
    if (bay >= 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      duongElip(ctx, 70, 20, t.x, t.y + 75);
      ctx.fill();
    }
    ctx.translate(x, y);
    // Đĩa sáng lót dưới quả bom (nền mê cung tối, bom đen dễ bị chìm)
    ctx.fillStyle = b.loai === 'lua' ? '#ffcfae' : b.loai === 'nuoc' ? '#c2e6ff' : '#f6ecc8';
    duongElip(ctx, 92, 92, 0, 14);
    ctx.fill();
    const dat = b.t - bayBom(b);
    const nhip = bay >= 1 ? 1 + 0.06 * Math.sin(dat * (b.loai === 'no' ? 18 : 10)) : 1;
    ctx.scale(7 * nhip, 7 * nhip);
    this.bieuTuongBom(ctx, b.loai);
    ctx.restore();
    if (bay < 1) return;
    // Vòng ngòi cháy dần tới lúc tự nổ (ngoiBom); lửa / nước: ô số = tầm nổ hiện tại; bom nổ: đếm ngược tới lúc nổ
    ctx.save();
    ctx.translate(x, y);
    const tien = dat / ngoiBom(b);
    ctx.strokeStyle = b.loai === 'no' ? '#ff3b3b' : '#ffe14d';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(0, 14, 105, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, tien));
    ctx.stroke();
    const chu = b.loai === 'no' ? Math.max(0, ngoiBom(b) - dat).toFixed(1) : `${c.tamBom(b)}`;
    const rongO = b.loai === 'no' ? 250 : 160;
    ctx.fillStyle = '#1b1209';
    tronCD(ctx, 40, -290, rongO, 150, 34);
    ctx.fill();
    ctx.fillStyle = b.loai === 'no' ? '#ff8a7a' : '#ffe14d';
    ctx.font = `900 120px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(chu, 40 + rongO / 2, -212);
    if (b.loai === 'no') {
      // Vùng nổ (2 × BOM_NO_BK + 1) ô vuông (nét đứt đỏ)
      const nua = MC_O * (BOM_NO_BK + 0.5);
      ctx.setLineDash([30, 24]);
      ctx.strokeStyle = 'rgba(255,59,59,0.55)';
      ctx.lineWidth = 10;
      ctx.strokeRect(t.x - x - nua + 10, t.y - y - nua + 10, nua * 2 - 20, nua * 2 - 20);
    }
    ctx.restore();
  }

  /** Lửa / nước / sóng nổ trên các ô (sau nhân vật để không bị che) */
  private veLuaMc(ctx: CanvasRenderingContext2D, c: Game): void {
    for (const f of c.mcLuaView) {
      const t = tamO(f.i, f.j);
      ctx.save();
      ctx.globalAlpha = dongHe(f.con / (LUA_T * 0.5));
      const g = ctx.createRadialGradient(t.x, t.y, 10, t.x, t.y, MC_O * 0.66);
      if (f.loai === 'lua') { g.addColorStop(0, '#fff3b0'); g.addColorStop(0.5, '#ff8a2a'); g.addColorStop(1, 'rgba(232,84,30,0.85)'); }
      else if (f.loai === 'nuoc') { g.addColorStop(0, '#f0fbff'); g.addColorStop(0.5, '#6cc0ff'); g.addColorStop(1, 'rgba(45,127,211,0.85)'); }
      else { g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#ffd27a'); g.addColorStop(1, 'rgba(110,110,110,0.85)'); }
      ctx.fillStyle = g;
      ctx.globalAlpha *= 0.35;
      ctx.fillRect(t.x - MC_O / 2 + 6, t.y - MC_O / 2 + 6, MC_O - 12, MC_O - 12);
      // Vụ nổ (sprite): bùng to dần rồi tan thành khói trong LUA_T giây; lửa cháy lâu hơn (Quỷ canh cổng) thì giữ khung đầu
      const ds = NO_KHUNG[f.loai];
      const k = ds[Math.min(ds.length - 1, Math.floor(Math.max(0, 1 - f.con / LUA_T) * ds.length))]!;
      ctx.globalAlpha = dongHe(f.con / (LUA_T * 0.3));
      ctx.translate(t.x, t.y - 20);
      ctx.scale(2, 2);
      this.sprite(ctx, SP_BOM, k, false, true);
      ctx.restore();
    }
  }

  /** Trên đầu nhân vật trong mê cung: mức nạp bom (4 chấm), và trạng thái bốc cháy / bong bóng kèm thanh đếm ngược;
   *  đã gục chờ cứu thì vẫn cháy / trong bong bóng (không hoá mây / socola) kèm biểu tượng đồ cần mang tới */
  private veTrangMc(ctx: CanvasRenderingContext2D, c: Game, p: number): void {
    const n = c.nguoi[p]!;
    const s = c.mc.nv[p];
    if (!s || n.vang || !c.vungMc(n) || (n.het && !s.guc) || !c.xep.some((o) => o.loai === 'nv' && o.p === p)) return;
    const ny = c.nvChanY(p);
    const cx = n.x, cy = n.het ? ny - 60 : ny - 110;
    ctx.save();
    const kieu = s.guc ?? s.trang?.loai;
    if (kieu === 'bong') {
      const g = ctx.createRadialGradient(cx - 40, cy - 60, 10, cx, cy, 190);
      g.addColorStop(0, 'rgba(255,255,255,0.8)');
      g.addColorStop(0.45, 'rgba(159,216,255,0.35)');
      g.addColorStop(1, 'rgba(61,143,224,0.7)');
      ctx.fillStyle = g;
      duongTron(ctx, 190, cx, cy);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 8;
      ctx.stroke();
    } else if (kieu === 'chay') {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU + c.t * 5, r = 130 + Math.sin(c.t * 20 + i) * 14;
        ctx.fillStyle = i % 2 ? '#ffb02e' : '#ff5a1f';
        duongTron(ctx, 46, cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.9 - 20);
        ctx.fill();
      }
    }
    if (s.trang && !n.het) {
      const tr = s.trang;
      const yb = ny - 400;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      tronCD(ctx, cx - 190, yb, 380, 56, 28);
      ctx.fill();
      ctx.fillStyle = tr.loai === 'bong' ? '#5ab4ff' : '#ff6a2a';
      tronCD(ctx, cx - 180, yb + 10, 360 * dongHe(tr.con / tr.max), 36, 18);
      ctx.fill();
    }
    if (s.guc) {
      // Gục chờ cứu: thanh thời gian còn lại để cứu (hết thì chết hẳn) + bong bóng nhấp nháy đồ cần mang tới (xô nước / kim châm)
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      tronCD(ctx, cx - 190, ny - 560, 380, 56, 28);
      ctx.fill();
      ctx.fillStyle = '#ff4d4d';
      tronCD(ctx, cx - 180, ny - 550, 360 * dongHe(s.gucCon / GUC_MC_T), 36, 18);
      ctx.fill();
      const yb = ny - 360 + 10 * Math.sin(c.t * 4);
      ctx.fillStyle = Math.floor(c.t * 3) % 2 ? 'rgba(255,77,77,0.9)' : 'rgba(255,255,255,0.9)';
      duongTron(ctx, 110, cx, yb);
      ctx.fill();
      ctx.save();
      ctx.translate(cx, yb);
      ctx.scale(7, 7);
      this.veDoCuu(ctx, s.guc === 'chay' ? 'xo' : 'kim');
      ctx.restore();
      ctx.restore();
      return;
    }
    // Đang giữ nút ném: quả bom giơ cao trên đầu (rung nhẹ theo mức nạp), ném đi khi thả nút
    const muc = c.mucNapNv(p);
    if (muc > 0 && s.nap) {
      const v = c.nvViTri(p);
      const lech = n.nv.lat ? -1 : 1;
      const rung = Math.sin(c.t * (10 + muc * 6)) * (4 + muc * 3);
      ctx.save();
      ctx.translate(cx + lech * 20 * v.k + rung, v.y - 72 * v.k);
      ctx.scale(6.5, 6.5);
      this.bieuTuongBom(ctx, s.nap.loai);
      ctx.restore();
    }
    // 4 chấm, sáng theo mức (số ô bom sẽ bay xa)
    if (muc > 0 && s.nap) {
      const mau = s.nap.loai === 'lua' ? '#ff6a2a' : s.nap.loai === 'nuoc' ? '#5ab4ff' : '#cfcfcf';
      for (let k = 0; k < 4; k++) {
        duongTron(ctx, 40, cx - 165 + k * 110, ny - 430);
        ctx.fillStyle = k < muc ? mau : 'rgba(0,0,0,0.45)';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 6;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /** Đảo Sinh Tồn nhìn từ máy bay: ảnh cả đảo, biển tên, vòng xanh mờ = ranh giới vùng an toàn (quái không vào, không bắn được máy bay) */
  private veDaoSt(ctx: CanvasRenderingContext2D, c: Game): void {
    const d = DAO_ST;
    if (!c.trongView(d.x, d.y, d.cam + 50)) return;
    const dong = c.stDong;
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.strokeStyle = 'rgba(110,220,255,0.55)';
    ctx.lineWidth = 16;
    ctx.setLineDash([90, 70]);
    ctx.beginPath(); ctx.arc(0, 0, d.cam, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    if (c.trongView(d.x, d.y, d.canh / 2)) {
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = dong ? 0.55 : 1;
      ctx.drawImage(this.veSt.layDaoTheGioi(), -d.canh / 2, -d.canh / 2, d.canh, d.canh);
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = 1;
      if (!dong) {
        // Vòng nhảy dù: bay vào trong là vào trận
        ctx.strokeStyle = '#ffd23f';
        ctx.lineWidth = 18;
        ctx.setLineDash([60, 45]);
        ctx.lineDashOffset = -c.t * 60;
        ctx.beginPath(); ctx.arc(0, 0, d.vao, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
      this.chuSan(ctx, dong ? '🪂 ĐẢO SINH TỒN (ĐÃ ĐÓNG)' : '🪂 ĐẢO SINH TỒN', 150, dong ? '#ccc' : '#ffd23f', '#000', 26, 0, -d.vao - 260);
      if (!dong) this.chuSan(ctx, 'Bay vào vòng vàng để nhảy dù · thua trận là thua cả game!', 84, '#fff', '#000', 18, 0, -d.vao - 110);
    }
    ctx.restore();
  }

  /**
   * Tượng ngựa ở Mông Cổ (6 tượng, mỗi tượng một màu theo NGUA): bệ đá + ngựa đứng. Có người chọn thì phát sáng
   * màu người chơi (P1 xanh, P2 đỏ), lúc sang map đua thì ngựa phi vút lên; đường đua đã đóng (đã lấy ngọc 6 sao) thì xám, nứt.
   * Bị phá vỡ thì mất hẳn, chỉ còn bệ nứt (đá vụn mờ dần); có người đứng vào bệ thì ngựa hiện ra để đi đua.
   */
  private veTuongNgua(ctx: CanvasRenderingContext2D, c: Game, i: number): void {
    const tg = TUONG_NGUA[i]!, dl = NGUA[i]!;
    const p = c.nhapNgua.indexOf(i);
    const dong = c.duaDong;
    const bay = p >= 0 && c.dua?.pha === 'vao' ? c.duaChuyen() : 0;
    ctx.save();
    ctx.translate(tg.x, tg.y);
    // Bệ đá
    ctx.fillStyle = '#8f887c';
    ctx.fillRect(-105, -70, 210, 70);
    ctx.fillStyle = '#c9c2b3';
    ctx.beginPath();
    ctx.ellipse(0, -70, 105, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `bold 30px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#3a342c';
    ctx.fillText(dl.ten, 0, -30);
    const vo = c.tuongVo[i];
    if (vo != null) {
      ctx.strokeStyle = '#3a342c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-50, -92); ctx.lineTo(-30, -70); ctx.lineTo(-48, -48); ctx.lineTo(-34, 0);
      ctx.moveTo(62, -88); ctx.lineTo(44, -62); ctx.lineTo(60, -44);
      ctx.stroke();
      // Đá vụn [x, y, cỡ]: mờ dần rồi biến mất sau VO_T như mọi vật vỡ
      const conDa = dongHe((VO_T - (c.t - vo)) / 0.6);
      ctx.save();
      ctx.globalAlpha *= conDa;
      if (conDa > 0) for (const [x, y, r] of [[-70, -76, 20], [-22, -68, 28], [30, -80, 22], [72, -66, 16], [-128, 6, 18], [126, 12, 22], [-86, 26, 12], [70, 28, 14]] as const) {
        ctx.fillStyle = '#6f695f';
        ctx.beginPath();
        ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.6, y - r * 0.9); ctx.lineTo(x + r * 0.3, y - r * 1.1); ctx.lineTo(x + r, y - r * 0.3); ctx.lineTo(x + r * 0.7, y + r * 0.2);
        ctx.fill();
        ctx.fillStyle = dl.mau;
        ctx.beginPath();
        ctx.moveTo(x - r * 0.6, y - r * 0.9); ctx.lineTo(x + r * 0.3, y - r * 1.1); ctx.lineTo(x + r * 0.1, y - r * 0.45);
        ctx.fill();
      }
      ctx.restore();
      if (p < 0) { ctx.restore(); return; }
    }
    // Ngựa đứng trên bệ (đường đua đã đóng thì hàng đá xám); có người chọn thì giậm chân, lúc sang map đua thì phi vút lên
    ctx.translate(0, -108 - bay * bay * 900);
    if (p >= 0) {
      ctx.shadowColor = MAU_NGUOI[p]!;
      ctx.shadowBlur = (24 + 10 * Math.sin(c.t * 6)) * ctx.getTransform().a;
    }
    const k = p >= 0 ? NGUA_KHUNG.phi[Math.floor(c.t * (bay > 0 ? 14 : 5) + i) % 6]! : NGUA_KHUNG.dung;
    ctx.save();
    ctx.scale(1.5, 1.5);
    this.sprite(ctx, SP_NGUA, (dong ? NGUA_HANG_DA : i) * SP_NGUA.cot + k, false, true);
    ctx.restore();
    ctx.shadowBlur = 0;
    if (dong) {
      ctx.strokeStyle = '#3a3a3a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-14, -6); ctx.lineTo(10, -36); ctx.lineTo(-10, -66); ctx.lineTo(14, -96);
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Mặt đồi Acropolis và vách đá quanh đồi: một ảnh dựng sẵn, chỉ vẽ phần trong khung nhìn */
  private veThan(ctx: CanvasRenderingContext2D, c: Game): void {
    const cam = c.gocCamera(), img = this.lay(THAN_ANH);
    const cao = THAN.h + THAN_VACH;
    const x0 = Math.max(THAN.x0, -cam.x / cam.k), x1 = Math.min(THAN.x1, (c.W - cam.x) / cam.k), y0 = Math.max(THAN.y0, -cam.y / cam.k), y1 = Math.min(THAN.y0 + cao, (c.H - cam.y) / cam.k);
    if (!img || x0 >= x1 || y0 >= y1) return;
    const t = img.naturalWidth / THAN.w;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, (x0 - THAN.x0) * t, (y0 - THAN.y0) * t, (x1 - x0) * t, (y1 - y0) * t, x0, y0, x1 - x0, y1 - y0);
    ctx.imageSmoothingEnabled = true;
  }

  /** Thành phố Athens dưới chân đồi (canvas nền độ phân giải thấp): trôi chậm hơn mặt đồi nên trông ở sâu bên dưới */
  private veAthens(ctx: CanvasRenderingContext2D, c: Game): void {
    const img = this.lay(ATHENS_ANH);
    if (!img) return;
    const cam = c.gocCamera(), T = img.naturalWidth * ATHENS_K;
    const x0 = -cam.x / cam.k, x1 = (c.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (c.H - cam.y) / cam.k;
    const lx = ((x0 + x1) / 2) * ATHENS_TROI, ly = ((y0 + y1) / 2) * ATHENS_TROI;
    ctx.imageSmoothingEnabled = false;
    for (let j = Math.floor((y0 - ly) / T); ly + j * T < y1; j++) for (let i = Math.floor((x0 - lx) / T); lx + i * T < x1; i++) ctx.drawImage(img, lx + i * T, ly + j * T, T + 2, T + 2);
    ctx.imageSmoothingEnabled = true;
  }

  /** Vùng (sx, sy, w, h) của ảnh `img` có đục tại điểm ảnh (px, py) không; độ đục đọc một lần rồi giữ */
  private duc(src: string, img: HTMLImageElement, sx: number, sy: number, w: number, h: number, px: number, py: number): boolean {
    if (px < 0 || py < 0 || px >= w || py >= h) return false;
    const khoa = `${src}:${sx}:${sy}`;
    let m = this.ducAnh.get(khoa);
    if (!m) {
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const g = cv.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, sx, sy, w, h, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data;
      m = new Uint8Array(w * h);
      for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3]!;
      this.ducAnh.set(khoa, m);
    }
    return m[Math.floor(py) * w + Math.floor(px)]! > 200;
  }

  /** Người / quái chân ở (x, y) đang khuất: ở trong nhà, hoặc giữa thân bị hình một cảnh vật phía trước che thật (bóng đổ, khe hở dưới tán không tính). Khuất thì không hiện thanh máu cho khỏi lộ */
  private khuatSauVat(c: Game, x: number, y: number): boolean {
    if (c.nhaTai(x, y)) return true;
    const canh = this.lay(KHOI_CANH), than = this.lay(THAN_VAT_ANH), ty = y - 70;
    for (const o of c.xep) {
      if (o.y <= y) continue;
      if (o.loai === 'thanVat') {
        const v = THAN_VAT_TG[o.k]!, h = v.h;
        if (than && o.tv === undefined && x >= o.x0 && x < o.x1 && this.duc(THAN_VAT_ANH, than, h.sx, h.sy, h.w, h.h, (x - v.x0) / h.k, (ty - v.y0) / h.k)) return true;
        continue;
      }
      const t = o.loai === 'td' ? o.td : o.loai === 'banh' ? o.tc.banh : null;
      if (!t || t.doLuc !== undefined || !canh) continue;
      const h = HINH_KHOI[t.hinh], k = h.k * (t.to ? CAY_TO_HE_SO : 1);
      if (this.duc(KHOI_CANH, canh, h.sx, h.sy, h.w, h.h, (x - t.x) / k + h.ax, (ty - t.y) / k + h.ay)) return true;
    }
    return false;
  }

  /** Công trình / cây thứ k của thần điện, dải x0..x1 (xếp theo mép chân cùng mọi vật nên che người đứng phía sau); tv = giây từ lúc vỡ thì vẽ mảnh văng */
  private veThanVat(ctx: CanvasRenderingContext2D, c: Game, o: { y: number; k: number; x0: number; x1: number; tv?: number }): void {
    const vat = this.lay(THAN_VAT_ANH), v = THAN_VAT_TG[o.k]!, h = v.h;
    if (!vat) return;
    if (o.tv !== undefined) {
      ctx.save();
      ctx.translate(v.x, v.y);
      this.veMieng(ctx, v, h, h.k, o.tv);
      ctx.restore();
      return;
    }
    // Mép dải đặt đúng vạch điểm ảnh màn hình: ghép khít, không hở và không chồng (bóng đổ trong mờ chồng nhau là thấy sọc)
    const a = this.catAnh(vat, h.sx, h.sy, h.w, h.h), m = ctx.getTransform(), khit = (x: number) => (Math.round(m.a * x + m.e) - m.e) / m.a;
    const x0 = o.x0 > v.x0 ? khit(o.x0) : v.x0, x1 = o.x1 < v.x1 ? khit(o.x1) : v.x1;
    ctx.drawImage(a.cv, a.x + (x0 - v.x0) / h.k, a.y, (x1 - x0) / h.k, h.h, x0, v.y0, x1 - x0, h.h * h.k);
    if (h.loai === 'cong' && o.y === v.cuoi) this.veQuangCong(ctx, c, v.x, v.y);
  }

  /** Quầng sáng tím nhấp nháy trên đất trước cổng thần điện (chỗ bước vào là dịch chuyển) */
  private veQuangCong(ctx: CanvasRenderingContext2D, c: Game, x: number, y: number): void {
    ctx.save();
    ctx.globalAlpha *= 0.75 + 0.25 * Math.sin(c.t * 3);
    this.sanHop(ctx, 'quangCong', x - 200, y - 62, 400, 200, (g) => {
      g.translate(x, y + 38);
      g.scale(1, 0.45);
      const q = g.createRadialGradient(0, 0, 20, 0, 0, 195);
      q.addColorStop(0, 'rgba(178,126,255,0.75)');
      q.addColorStop(0.6, 'rgba(130,70,230,0.35)');
      q.addColorStop(1, 'rgba(110,50,210,0)');
      g.fillStyle = q;
      g.fillRect(-200, -222, 400, 444);
    });
    ctx.restore();
  }

  private veGa(ctx: CanvasRenderingContext2D, c: Game, g: Ga): void {
    const h = c.gaHinh(g);
    ctx.save();
    ctx.globalAlpha = dongHe(g.chet ? 1 - g.tChet / (g.loai === 'boss' ? 2 : 1) : 1);
    ctx.translate(h.x, h.y);
    ctx.scale(h.kx, h.ky);
    ctx.translate(0, h.dy);
    ctx.rotate(rad(h.xoay));
    ctx.translate(0, 40);
    this.sprite(ctx, c.gaSprite(g), c.gaKhung(g), g.lat, true, c.locGa(g));
    ctx.restore();
    // Gà đỏ khựng lại thở dốc (nhận thêm sát thương) · gà con bị Đá làm choáng
    if (!g.chet && ((g.kiet ?? 0) > 0 || (g.choang ?? 0) > 0)) {
      ctx.globalAlpha = 1;
      this.chuSan(ctx, (g.choang ?? 0) > 0 ? '💫' : '💦', 40, '#fff', null, 0, h.x, h.y - 115 * (g.to ?? 1) - g.h * c.EP_GA);
    }
    // Gà mẹ gốc đánh dấu bằng vương miện vàng trên đầu
    if (g.goc && !g.chet) {
      const t = c.thanhTuong(g);
      ctx.globalAlpha = 1;
      this.chuSan(ctx, '👑', 40, '#fff', null, 0, t.x, t.y - 20);
      // Ngọc rồng 1 sao đính trên vương miện
      this.veNgoc(ctx, c.SP_NGOC, t.x, t.y - 62, c.tGame, 0.16);
    }
  }

  /** Ngọc rồng 1 sao (khung 0 của atlas), phát sáng vàng cam, nhấp nhô nhẹ; (x, y) là tâm viên ngọc, k = tỉ lệ */
  private veNgoc(ctx: CanvasRenderingContext2D, sp: KhungSprite, x: number, y: number, t: number, k: number, sao = 1): void {
    ctx.save();
    ctx.translate(x, y - (k > 0.25 ? (40 * (k - 0.25)) / 0.3 : 0) + 4 * Math.sin(t * 3));
    ctx.scale(k, k);
    // Ngọc phát sáng vẽ sẵn thành ảnh (shadowBlur mỗi khung rất tốn), chưa nạp xong ảnh thì chờ, không lưu ảnh trống
    if (this.lay(sp.atlas)) {
      const khung = Math.max(0, Math.min(6, sao - 1));
      this.sanHop(ctx, `ngoc|${sp.atlas}|${khung}`, -sp.neoX - 30, -sp.neoY - 30, sp.w + 60, sp.h + 60, (x) => {
        this.sang(x, '#ffb347');
        this.sprite(x, sp, khung, false, true);
      });
    }
    ctx.restore();
  }

  /** Thanh máu xanh trên đầu nhân vật (dùng chung cho bản sao bóng ma Goku) */
  private veThanhNv(ctx: CanvasRenderingContext2D, x: number, y: number, mau: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1.3, 1.3);
    tronCD(ctx, -34, -6, 68, 12, 6);
    ctx.fillStyle = 'rgba(13,27,18,0.75)';
    ctx.fill();
    tronCD(ctx, -31, -3, 62 * mau, 6, 3);
    ctx.fillStyle = '#35d96a';
    ctx.fill();
    ctx.restore();
  }

  // Thanh máu trên đầu nhân vật; dạng mây thì không có
  private veThanhTrenDau(ctx: CanvasRenderingContext2D, c: Game, p: number): void {
    const n = c.nguoi[p];
    if (n.vang || n.nv.laMay || c.dangCuu(p) || c.trongCau(p) || c.trongMb(p) || c.biNhap(p)) return;
    // Đứng khuất hẳn sau vật to / trong nhà thì thanh máu cũng không hiện
    if (!n.bay && this.khuatSauVat(c, n.x, n.y)) return;
    const t = c.thanhTrenDau(p);
    // Mê cung bom: 1 mạng, không có thanh máu trên đầu
    if (!c.motMang(p)) this.veThanhNv(ctx, t.x, t.y, c.mauNv(p));
    // Super Bư: số giây hợp thể còn lại (to, đếm ngược) trên thanh máu
    const h = c.hopThe;
    if (h?.chu === p) this.veDemHopThe(ctx, t.x, t.y - 40, h.con);
    // Mê cung bom: không có chữ trên đầu (nhỏ quá, không đọc được)
    if (n.het || c.vungMc(n)) return;
    const dong: string[] = [];
    if ((n.huyet ?? 0) > 0) dong.push(`💫 BỊ ĐIỂM HUYỆT ${Math.ceil(n.huyet!)}s`);
    if ((n.socola ?? 0) > 0) dong.push(`🍫 HOÁ SOCOLA ${Math.ceil(n.socola!)}s`);
    // Hợp thể: đang chờ hồi / đã sẵn sàng (đứng gần nhau)
    const goiY = (n.huyet ?? 0) > 0 ? null : c.hopTheGoiY(p);
    if (goiY) dong.push(goiY);
    if (!dong.length) return;
    ctx.save();
    ctx.font = `800 26px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    dong.forEach((d, i) => {
      const y = t.y - 22 - i * 30;
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.strokeText(d, t.x, y);
      ctx.fillStyle = '#ffb347';
      ctx.fillText(d, t.x, y);
    });
    ctx.restore();
  }

  /** Đồng hồ hợp thể trên đầu Super Bư: chữ "SUPER BƯ" + số giây còn lại (10 giây cuối nhấp nháy đỏ) */
  private veDemHopThe(ctx: CanvasRenderingContext2D, x: number, y: number, con: number): void {
    const so = Math.max(0, Math.ceil(con));
    const gap = con < 10;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.font = `800 26px ${FONT}`;
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText('SUPER BƯ', x, y - 70);
    ctx.fillStyle = '#ff7ac8';
    ctx.fillText('SUPER BƯ', x, y - 70);
    const nay = gap ? 1 + 0.12 * Math.max(0, Math.sin(con * Math.PI * 2)) : 1;
    ctx.translate(x, y - 22);
    ctx.scale(nay, nay);
    ctx.font = `800 58px ${FONT}`;
    ctx.lineWidth = 9;
    ctx.strokeText(`⏱ ${so}`, 0, 0);
    ctx.fillStyle = gap ? '#ff4d4d' : '#ffd23f';
    ctx.fillText(`⏱ ${so}`, 0, 0);
    ctx.restore();
  }

  // Thanh máu trên đầu gà tướng
  private veMauTuong(ctx: CanvasRenderingContext2D, c: Game, g: Ga): void {
    const t = c.thanhTuong(g);
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.scale(3, 3);
    // Vẽ sẵn theo màu + mức máu (62 nấc), dùng lại giữa các khung / các con
    const q = Math.round(Math.min(62, Math.max(0, (62 * g.hp) / c.maxHpTuong(g))));
    const mau = c.mauThanh(g);
    this.sanHop(ctx, `mt|${mau}|${q}`, -35, -7, 70, 14, (x) => {
      tronCD(x, -34, -6, 68, 12, 6);
      x.fillStyle = 'rgba(13,27,18,0.75)';
      x.fill();
      if (q > 0) {
        tronCD(x, -31, -3, q, 6, 3);
        x.fillStyle = mau;
        x.fill();
      }
    });
    ctx.restore();
  }

  /** Thanh đá quanh map: tường khối đá sẫm dựng sẵn thành ảnh, mép giáp map (`mep`) có gờ sáng */
  private khungDa(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, mep: 'duoi' | 'trai' | 'phai'): void {
    this.sanHop(ctx, `da|${mep}|${w}|${h}`, x, y, w, h, (k) => {
      const e = 5, B = 40;
      k.fillStyle = '#222228';
      k.fillRect(x, y, w, h);
      for (let j = 0; j * e < h; j++) for (let i = 0; i * e < w; i++) {
        const q = bam(i, j + 97);
        if (q < 0.24) { k.fillStyle = q < 0.12 ? '#28282f' : '#1c1c21'; k.fillRect(x + i * e, y + j * e, e, e); }
      }
      k.fillStyle = '#141418';
      for (let j = 0; j * B < h; j++) {
        k.fillRect(x, y + j * B, w, 3);
        for (let i = 0; i * 2 * B < w + B; i++) k.fillRect(x + i * 2 * B + (j % 2 ? B : 0), y + j * B, 3, B);
      }
      const go = (gx: number, gy: number, gw: number, gh: number, mau: string) => { k.fillStyle = mau; k.fillRect(gx, gy, gw, gh); };
      if (mep === 'duoi') { go(x, y + h - 7, w, 7, '#0c0c0f'); go(x, y + h - 7, w, 3, '#5d5d68'); }
      else { const gx = mep === 'phai' ? x + w - 7 : x; go(gx, y, 7, h, '#0c0c0f'); go(mep === 'phai' ? gx : gx + 4, y, 3, h, '#5d5d68'); }
    });
  }

  /** Vòng tròn bậc thang (khối vuông) nền đá sẫm có viền, chứa chân dung; chỉ vẽ phần nằm trong map */
  private vongKhoi(ctx: CanvasRenderingContext2D, c: Game, r: number, x: number, y: number): void {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, c.W, c.H);
    ctx.clip();
    ctx.translate(x, y);
    this.sanHop(ctx, `vong|${r}`, -r - 8, -r - 8, 2 * r + 16, 2 * r + 16, (k) => {
      const e = 10;
      for (const [rr, mau] of [[r + 6, '#0c0c0f'], [r, '#6a6a76'], [r - 7, '#26262d']] as const) {
        k.fillStyle = mau;
        for (let j = -Math.ceil(rr / e); j < rr / e; j++) {
          const cy = (j + 0.5) * e, nua = Math.round(Math.sqrt(Math.max(0, rr * rr - cy * cy)) / e) * e + (rr - r) * 0.5;
          if (nua > 0) k.fillRect(-nua, Math.max(-rr, j * e), 2 * nua, e + 0.6);
        }
      }
    });
    ctx.restore();
  }

  // ─── Thanh đen hai bên: máu, chiêu thức, nửa vòng tròn nhân vật ───

  private veThanhBen(ctx: CanvasRenderingContext2D, c: Game, p: number): void {
    const ng0 = c.nguoi[p];
    // Đang hợp thể: người bị nhập dùng chung thân Super Bư (chân dung, máu, mana của Super Bư), nút đánh mờ hẳn
    const nhap = c.biNhap(p);
    const q = nhap ? c.hopThe!.chu : p;
    const ng = c.nguoi[q];
    const tn = c.tamNv(p);
    const xt = c.xThanh(p);
    this.vongKhoi(ctx, c, c.R_NV, tn.x, tn.y);
    // Đua ngựa: nửa vòng tròn chỉ có con ngựa người này đang cưỡi bỏ máu / mana / nút chiêu
    if (c.dua && c.dua.pha !== 'vao') {
      // Bên trái / phải theo tượng đã nhập (tượng trái ⇒ nửa màn hình và thanh đen trái), không theo Mabu / Zinbu
      const ben = nguaTheoBen(c.dua.d);
      const r = ben.length > 1 ? ben[p] : ben.find((o) => o.nguoi === p);
      if (r) {
        ctx.save();
        ctx.translate(tn.x + (p === 0 ? 58 : -58), tn.y - 22);
        ctx.scale(0.74, 0.74);
        this.veDua.veChanDung(ctx, r);
        ctx.restore();
        // 3 nút A (nước rút) · X (nhảy) · B (ôm cua) ở chỗ nút chiêu, hạng (n/6) ở trên
        this.veDua.veThanhBen(ctx, r, xt, c.H, c.R_NUT * 0.8, p === 1);
      }
      return;
    }

    // Đảo Sinh Tồn: chân dung Mabu / Zinbu đứng thở; thay máu / mana / nút chiêu bằng máu, giáp, 2 súng, nạp đạn, hộp y tế
    if (c.stMan) {
      ctx.save();
      ctx.translate(tn.x + (p === 0 ? 55 : -55), tn.y + 22);
      ctx.beginPath();
      ctx.rect(-45, -115, 90, 115);
      ctx.clip();
      ctx.scale(0.72, 0.72);
      this.veSt.veChanDung(ctx, c.st!.s, p, c.t);
      ctx.restore();
      this.veSt.veThanhBen(ctx, c.st!.s, p, xt, c.H, c.R_NUT * 0.8);
      return;
    }
    // Chân dung (cùng animation với trên map)
    ctx.save();
    ctx.translate(tn.x + (p === 0 ? 55 : -55), tn.y - 48);
    ctx.globalAlpha = ng.het ? 0.4 : 1;
    ctx.beginPath();
    ctx.rect(-45, -45, 90, 90);
    ctx.clip();
    const k = Math.min(90 / 72, 90 / 76) / (ng.nv.sp.to ?? 1);
    ctx.scale(k, k);
    // Super Bư: khung cao và neo nằm dưới chân nên đặt giữa khung hình vào giữa ô, không thì mất đầu
    ctx.translate(0, ng.nv.sp.toBanDo ? ng.nv.sp.neoY - ng.nv.sp.h / 2 : 28);
    this.sprite(ctx, ng.nv.sp, ng.nv.khung, ng.nv.lat, !!ng.nv.sp.muot);
    ctx.restore();

    // Hai bình cầu xếp dọc ngay trên nút trên cùng: trên = máu (xanh lá, số máu nằm giữa bình), dưới = mana (xanh lơ, số mana nằm giữa bình, xám khi đang khoá bay sau lần bay)
    const ym = c.yMauNv(p);
    const moMang = c.motMang(q); // mê cung bom: không có mana, 1 mạng, không tính máu
    this.binhSan(ctx, p * 2, xt, ym - 28, dongHe(c.mauNv(q)), '#ff3b3b', ng.het, moMang ? `${1 + (c.mc.nv[q]?.mang ?? 0)}♥` : `${c.hpNv(q)}`);
    if (!moMang) this.binhSan(ctx, p * 2 + 1, xt, ym + 14, dongHe(c.nlBay(q)), ng.bayKhoa > 0 ? '#8a9a94' : '#2fa8ff', ng.het, `${c.manaNv(q)}`);
    // Sức mạnh (sát thương một đòn Đấm, đã tính đậu thần / ăn quái) ngay trên bình máu
    if (!moMang) {
      ctx.save();
      ctx.globalAlpha = ng.het ? 0.4 : 1;
      ctx.font = `800 15px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.fillStyle = '#ffb347';
      const sm = `⚔ ${c.sucNv(q)}`;
      ctx.strokeText(sm, xt, ym - 64);
      ctx.fillText(sm, xt, ym - 64);
      ctx.restore();
    }
    if (c.hopThe && !c.hopThe.solo) {
      ctx.save();
      ctx.font = `800 14px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      // Hợp thể: vai của người này (người bị nhập lái đi lại / bay, người mang thân ra đòn)
      const vai = nhap ? '🕹 ĐI LẠI' : '🎯 RA ĐÒN';
      ctx.strokeText(vai, xt, ym - 88);
      ctx.fillStyle = '#ff7ac8';
      ctx.fillText(vai, xt, ym - 88);
      ctx.restore();
    }

    // Các chiêu xếp dọc từ dưới lên: đang dùng sáng + phát sáng, hết mana thì mờ hẳn
    const bom = c.oMeCung(p);
    for (const b of c.nutBang(p)) {
      // Mê cung bom: nút 0..2 = bom lửa / nước / nổ, nút 3..4 (trên 3 quả bom, từ dưới lên) = kim châm / xô nước (chỉ để xem kho)
      const loaiBom = bom ? LOAI_BOM[b.k] : undefined;
      const doCuu = bom && b.k >= 3 ? (b.k === 3 ? 'kim' : 'xo') : null;
      const soCon = !bom ? 0 : loaiBom ? c.bomCon(p, loaiBom) : (c.mc.nv[p]![doCuu!] ?? 0);
      const dung = bom ? !!loaiBom && c.bomDangNap(p) === loaiBom : ng0.nv.nhom === b.k && !nhap;
      const het = bom ? ng0.het || soCon <= 0 : c.hetMana(p, b.k) || nhap;
      // Nút dựng sẵn thành ảnh (vector + shadowBlur mỗi khung rất tốn), chỉ alpha đổi theo trạng thái
      const sp = ng0.nv.sp;
      const sangNut = dung && !het;
      const anhSprite = loaiBom ? SP_BOM.atlas : !doCuu && b.k === 3 && !sp.nhomDon[3]?.ma && sp.nhomDon[3]?.may ? sp.atlas : null;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.globalAlpha = het ? 0.12 : dung ? 1 : 0.4;
      this.anhSan(ctx, `nut|${b.k}|${loaiBom ?? ''}|${doCuu ?? ''}|${sp.atlas}|${dung ? ng0.mau : ''}|${sangNut}`, c.R_NUT * 0.8 + 20, (x) => {
        x.scale(0.8, 0.8);
        if (sangNut) this.sang(x, ng0.mau);
        // Ô vuông như ô túi đồ: viền đậm, mép trên trái tối, dưới phải sáng
        const R = c.R_NUT;
        x.fillStyle = dung ? ng0.mau : '#0c0c0f';
        x.fillRect(-R - 3, -R - 3, 2 * R + 6, 2 * R + 6);
        x.shadowColor = 'transparent';
        x.shadowBlur = 0;
        x.fillStyle = '#3d3d47';
        x.fillRect(-R + 1, -R + 1, 2 * R - 2, 2 * R - 2);
        x.fillStyle = 'rgba(0,0,0,0.4)';
        x.fillRect(-R + 1, -R + 1, 2 * R - 2, 4);
        x.fillRect(-R + 1, -R + 1, 4, 2 * R - 2);
        x.fillStyle = 'rgba(255,255,255,0.22)';
        x.fillRect(-R + 5, R - 5, 2 * R - 6, 4);
        x.fillRect(R - 5, -R + 5, 4, 2 * R - 6);
        x.scale(1.35, 1.35);
        if (loaiBom) this.bieuTuongBom(x, loaiBom);
        else if (doCuu) { x.scale(1.1, 1.1); this.veDoCuu(x, doCuu); }
        else this.bieuTuongNv(x, b.k, sp);
      }, !anhSprite || !!this.lay(anhSprite));
      ctx.restore();
      if (bom) {
        // Số còn lại trong kho (bom ném loại nào là ngẫu nhiên, xô / kim tốn 1 mỗi lần cứu nên nút chỉ để xem kho)
        const so = soCon;
        ctx.save();
        ctx.globalAlpha = ng0.het ? 0.2 : 1;
        ctx.font = `900 22px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(0,0,0,0.85)';
        ctx.fillStyle = so > 0 ? '#fff' : '#ff6b6b';
        const dx = b.x > c.GIUA ? -26 : 26;
        ctx.strokeText(`×${so}`, b.x + dx, b.y + 22);
        ctx.fillText(`×${so}`, b.x + dx, b.y + 22);
        ctx.restore();
      }
    }
  }

  /** Bình máu / mana kèm số giữa bình: dựng thành ảnh trong một canvas cố định mỗi ô (o = p × 2 + 0 máu / 1 mana),
   *  chỉ vẽ lại khi mức đầy / màu / số / cỡ điểm ảnh đổi (không tạo canvas mới mỗi lần) */
  private binhSan(ctx: CanvasRenderingContext2D, o: number, x: number, y: number, nl: number, mau: string, mo: boolean, so: string): void {
    // nửa rộng 60 cho số dài (máu / mana cộng không giới hạn), nửa cao 24 vừa bình
    const RX = 60, RY = 24;
    ctx.save();
    ctx.translate(x, y);
    const m = ctx.getTransform();
    const k = hyp(m.a, m.b);
    const SX = Math.ceil(RX * k), SY = Math.ceil(RY * k);
    const khoa = `${Math.round(nl * 200)}|${mau}|${so}|${SX}`;
    let b = this.binh[o];
    if (!b) b = this.binh[o] = { khoa: '', cv: document.createElement('canvas') };
    if (b.khoa !== khoa) {
      b.khoa = khoa;
      if (b.cv.width !== 2 * SX || b.cv.height !== 2 * SY) { b.cv.width = 2 * SX; b.cv.height = 2 * SY; }
      const xc = b.cv.getContext('2d')!;
      xc.setTransform(1, 0, 0, 1, 0, 0);
      xc.clearRect(0, 0, 2 * SX, 2 * SY);
      xc.setTransform(k, 0, 0, k, SX, SY);
      this.veBinh(xc, Math.round(nl * 200) / 200, mau);
      xc.font = `700 17px ${FONT}`;
      xc.textAlign = 'center';
      xc.textBaseline = 'middle';
      xc.lineJoin = 'round';
      xc.lineWidth = 4;
      xc.strokeStyle = 'rgba(0,0,0,0.75)';
      xc.fillStyle = '#fff';
      xc.strokeText(so, 0, 0);
      xc.fillText(so, 0, 0);
    }
    ctx.setTransform(1, 0, 0, 1, Math.round(m.e), Math.round(m.f));
    ctx.globalAlpha = mo ? 0.4 : 1;
    ctx.drawImage(b.cv, -SX, -SY);
    ctx.restore();
  }

  /** Ô máu / mana: khung khối vuông, phần đầy dâng từ đáy theo từng nấc, sáng dần lên trên */
  private veBinh(ctx: CanvasRenderingContext2D, nl: number, mau: string): void {
    const w = 60, h = 36;
    ctx.fillStyle = '#0c0c0f';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = '#34343d';
    ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);
    const cao = Math.round((h - 6) * nl);
    ctx.fillStyle = mau;
    ctx.fillRect(-w / 2 + 3, h / 2 - 3 - cao, w - 6, cao);
    if (cao > 4) {
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fillRect(-w / 2 + 3, h / 2 - 3 - cao, w - 6, 4);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(-w / 2 + 3, h / 2 - 7, w - 6, 4);
    }
  }

  private bieuTuongNv(ctx: CanvasRenderingContext2D, k: number, sp: NhanVatSprite): void {
    const P = duong();
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#0d1b12';
    ctx.lineWidth = 1.2;
    ctx.lineJoin = 'round';
    const tronNho = (cx: number, cy: number, r: number) => {
      duongTron(ctx, r, cx, cy);
      ctx.fill();
      ctx.stroke();
    };
    if (k === 0) {
      tronCD(ctx, -8, -5, 16, 13, 4);
      ctx.fill();
      ctx.stroke();
      tronNho(-5.6, -6, 2.6);
      tronNho(-1.9, -7, 2.6);
      tronNho(1.9, -7, 2.6);
      tronNho(5.6, -6, 2.6);
      duongElip(ctx, 2.8, 4, -8.5, 2);
      ctx.fill();
      ctx.stroke();
    } else if (k === 1) {
      ctx.fill(P.nutDa);
      ctx.stroke(P.nutDa);
      ctx.stroke(P.nutDaVach);
    } else if (k === 3 && sp.nhomDon[3]?.ma) {
      // Bóng ma (Super Bư): con ma trắng xanh có đuôi, hai mắt xanh
      ctx.beginPath();
      ctx.moveTo(-8, 8);
      ctx.quadraticCurveTo(-10, -10, 0, -10);
      ctx.quadraticCurveTo(10, -10, 8, 4);
      ctx.quadraticCurveTo(10, 10, 4, 9);
      ctx.quadraticCurveTo(0, 6, -8, 8);
      ctx.fillStyle = '#eef6ff';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1a3fbf';
      duongElip(ctx, 1.8, 2.4, -3, -3);
      ctx.fill();
      duongElip(ctx, 1.8, 2.4, 3, -3);
      ctx.fill();
    } else if (k === 3 && !sp.nhomDon[3]?.may) {
      // Biến socola (Zinbu): thanh socola nâu có ô vuông
      ctx.save();
      ctx.rotate(rad(-10));
      tronCD(ctx, -10, -7, 20, 14, 2.5);
      ctx.fillStyle = '#8a4a24';
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#4a2610';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-3.3, -7);
      ctx.lineTo(-3.3, 7);
      ctx.moveTo(3.3, -7);
      ctx.lineTo(3.3, 7);
      ctx.moveTo(-10, 0);
      ctx.lineTo(10, 0);
      ctx.stroke();
      ctx.restore();
    } else if (k === 3) {
      ctx.save();
      ctx.translate(0, 4);
      ctx.scale(0.2, 0.2);
      this.sprite(ctx, sp, 0, false, true);
      ctx.restore();
    } else {
      tronNho(5, 0, 6);
      ctx.fill(P.nutChuong);
      ctx.stroke(P.nutChuong);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke(P.nutChuongKhoi);
      ctx.lineCap = 'butt';
    }
    ctx.lineJoin = 'miter';
  }

  // ─── Thanh đen phía trên, bên phải: đếm ngược triệu hồi về thần điện (phút 20) / thời gian còn phải trụ (tới phút 25) ───

  private veDemNguoc(ctx: CanvasRenderingContext2D, c: Game): void {
    const d = c.demNguoc();
    if (!d) return;
    ctx.save();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = `800 24px ${FONT}`;
    ctx.fillStyle = d.mau;
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(c.t * 6);
    ctx.fillText(d.chu, c.W - 110, -c.BAR / 2);
    ctx.restore();
  }

  // ─── Góc trên trái (phần đen ngoài map): đồng hồ ván mm:ss; mê cung bom dừng thế giới thì đồng hồ đứng, hiện ⏸ ───

  private veDongHo(ctx: CanvasRenderingContext2D, c: Game): void {
    // Đảo Sinh Tồn: đồng hồ ván đứng yên suốt trận nên không hiện
    if (c.stMan || (c.man !== 'play' && c.man !== 'pause' && c.man !== 'over')) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 18px ${FONT}`;
    ctx.fillStyle = '#fff';
    ctx.fillText(c.dongHo(), -c.SIDE / 2, -c.BAR / 2);
    ctx.restore();
  }

  // ─── Thanh đen phía trên, bên trái: ngọc rồng đã nhặt (viên mới nhặt bay từ chỗ nhặt lên đây) ───

  private veNgocTrenBang(ctx: CanvasRenderingContext2D, c: Game): void {
    const toa = (i: number) => ({ x: 44 + i * 54, y: -c.BAR / 2 });
    const xong = c.ngocNhat.length - c.ngocBay.length;
    for (let i = 0; i < xong; i++) {
      const p = toa(i);
      this.veNgoc(ctx, c.SP_NGOC, p.x, p.y, c.tGame + i, 0.2, c.ngocNhat[i] ?? 1);
    }
    const cam = c.gocCamera();
    for (const b of c.ngocBay) {
      const k = Math.min(1, b.t / c.NGOC_BAY_T);
      const e = k * k * (3 - 2 * k);
      const p = toa(b.slot);
      const x0 = cam.x + b.x * cam.k, y0 = cam.y + b.y * cam.k;
      const x = x0 + (p.x - x0) * e;
      const y = y0 + (p.y - y0) * e - Math.sin(Math.PI * e) * 120;
      this.veNgoc(ctx, c.SP_NGOC, x, y, b.t * 2, 0.55 + (0.2 - 0.55) * e, b.sao);
    }
  }

  // ─── Tên quái trên thanh đen, ngay trên đầu avatar: trùm gần Mabu / Zinbu nhất (`trumBang`: Cell đỏ, Frieza, bóng ma Goku, vua gà) ───

  private veBangTen(ctx: CanvasRenderingContext2D, c: Game, tg: Ga | null): void {
    let ten: string;
    let mo: boolean;
    let so: number | string | null = null;
    if (c.dua && c.dua.pha !== 'vao') { ten = '🐎 Đua ngựa Mông Cổ'; const g = Math.ceil(c.dua.d.conGio); so = `Ván ${c.dua.d.van}/${DUA_SO_VAN} · ⏱ ${Math.floor(g / 60)}:${String(g % 60).padStart(2, '0')} · Phải về nhất`; mo = false; }
    else if (c.trenMeCung) { ten = c.baSong ? BA_TEN : MC_TEN; so = c.baSong ? `🔁 ${BA_HOI_SINH - c.mc.ba.hoiSinh}${c.baCuoi() ? (c.mc.baSao && !c.mc.baSao.chet ? ' · 🧬 Có bản sao' : ` · 🧬 Bản sao sau ${Math.ceil(Math.max(0, c.mc.baSaoCho))}s`) : ''}` : null; mo = false; }
    else if (c.bangAiCap) { ten = 'Ai Cập'; so = c.cuaMo ? 'Lối vào mê cung boom' : 'Mê cung boom đã đóng'; mo = false; }
    else if (c.bangMongCo) { ten = 'Mông Cổ'; so = `🐎 ${c.chuDuaNgua}`; mo = false; }
    else if (c.trumBang === 'fz') {
      ten = fzDo(c.frieza) ? FZ_TEN_DO : fzVang(c.frieza) ? FZ_TEN_VANG : FZ_TEN; mo = c.frieza.chet;
      // Thông số Frieza chỉ hiện ở đây (không có thanh máu / chữ trên đầu Frieza): máu, dạng đang có và thời gian còn lại
      const f = c.frieza;
      const mau = `❤ ${Math.max(0, Math.ceil(f.hp))} / ${Math.round(Math.max(fzHpMax(f), f.hp))} · ⚔ ${c.sucFz}`;
      if (!f.chet) so = fzDo(f) ? `${mau} · 🔴 Phản 100% · 🩸 +${Math.round(f.doHut ?? 0)} · ${Math.ceil(f.doT ?? 0)}s / ${FZ_DO_T}s`
        : c.fzBatTu() ? `${mau} · 🛡 Bất tử: đi ăn hồi máu`
        : f.vang > 0 ? `${mau} · ✨ ${Math.ceil(f.vang)}s / ${FZ_VANG_T}s · thủ x${String(fzGap(f)).replace('.', ',')}`
        : f.tron !== undefined ? `${mau} · 🏃 Bỏ chạy: Golden sau ${Math.ceil(f.hoiVang)}s`
        : f.bien >= 0 ? `${mau} · ✨ đang biến hình` : `${mau} · ${c.hopThe ? '⚔ Super Bư mạnh gấp bội!' : '⚔ Hợp thể Super Bư đánh mạnh hơn'}`;
    }
    else if (c.trumBang === 'gy') {
      ten = GY_TEN; mo = c.ginyu.chet && !c.ginyu.choHoi;
      // Đang là bản sao: máu THẬT hiện dưới tên (thanh máu trên đầu bản sao chỉ để lừa)
      const sg = c.sucGy;
      if (!c.ginyu.chet || c.ginyu.choHoi) so = c.gySao ? `❤ ${Math.max(0, Math.ceil(c.ginyu.hp))} / ${c.ginyu.hpMax} · ⚔ ${sg ?? 0}` : sg === null ? '⚔ Chưa nhập ai' : `⚔ ${sg} (lần nhập trước)`;
    }
    else if (c.trumBang === 'cell') {
      const cd = c.cellDo;
      ten = CELL_TEN[SO_CAP - 1] ?? 'Cell'; mo = !cd;
      if (cd) so = `❤ ${Math.max(0, Math.ceil(cd.hp))} / ${Math.round(Math.max(cellHpMax(cd), cd.hp))} · ⚔ ${c.sucCell(cd)}${c.cellBatTu(cd) ? ` · 🛡 Bất tử: ăn Cell con (còn ${c.soCellCon})` : ''}`;
    }
    else if (c.trumBang === 'cellCon' && c.trumCell) {
      const ce = c.trumCell;
      ten = CELL_TEN[ce.cap] ?? 'Cell'; mo = false;
      so = `❤ ${Math.max(0, Math.ceil(ce.hp))} / ${Math.round(Math.max(cellHpMax(ce), ce.hp))} · ⚔ ${c.sucCell(ce)}`;
    }
    else {
      ten = 'Vua gà'; mo = !tg;
      if (tg) so = `❤ ${Math.max(0, Math.ceil(tg.hp))} · ⚔ ${c.sucVua}`;
    }
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffd27a';
    ctx.globalAlpha = mo ? 0.45 : 1;
    // Hàng 1: tên to; hàng 2 (chỉ Cell): số Cell còn lại, chữ nhỏ
    ctx.font = `800 ${so === null ? 30 : 26}px ${FONT}`;
    ctx.fillText(ten, c.GIUA, so === null ? -c.BAR / 2 : -c.BAR + 28);
    if (so !== null) {
      ctx.font = `700 16px ${FONT}`;
      ctx.fillText(`${so}`, c.GIUA, -c.BAR + 58);
    }
    ctx.restore();
  }

  /** Đảo Sinh Tồn: chỗ avatar là bản đồ nhỏ, nên viên ngọc 7 sao (phần thưởng) và thông tin trận nằm trên thanh đen */
  private veBangSt(ctx: CanvasRenderingContext2D, c: Game): void {
    const tt = this.veSt.thongTin(c.st!.s);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 24px ${FONT}`;
    ctx.fillStyle = tt.mau;
    ctx.fillText(tt.chu, c.GIUA, -c.BAR / 2);
    const rong = ctx.measureText(tt.chu).width;
    ctx.restore();
    this.veNgoc(ctx, c.SP_NGOC, c.GIUA - rong / 2 - 40, -c.BAR / 2, c.t, 0.2, 7);
  }

  // ─── Thanh đen phía trên: chiêu của gà mẹ ───

  private veThanhTuong(ctx: CanvasRenderingContext2D, c: Game): void {
    if (c.stMan) { this.veBangSt(ctx, c); return; }
    // Đua ngựa: chỗ nửa vòng tròn avatar là bản đồ mê cung chung
    if (c.dua && c.dua.pha !== 'vao') { this.veBangTen(ctx, c, null); return; }
    const tg = c.tuongSong;
    this.vongKhoi(ctx, c, c.R_TUONG, c.GIUA, 0);

    ctx.save();
    ctx.translate(c.GIUA, 2);
    ctx.globalAlpha = tg ? 1 : 0.25;
    ctx.beginPath();
    ctx.rect(-35, 0, 70, 70);
    ctx.clip();
    if (c.trenMeCung || c.bangAiCap) {
      // Mê cung bom / Ai Cập: avatar bà phù thuỷ (đã bị hạ thì khỉ đột gầm)
      ctx.globalAlpha = 1;
      if (c.baSong) {
        ctx.translate(0, 92);
        ctx.scale(0.32, 0.32);
        this.sprite(ctx, SP_BA, c.khungBa(), false, true);
      } else {
        ctx.translate(0, 70);
        ctx.scale(0.42, 0.42);
        this.sprite(ctx, SP_QUAI, Math.floor(c.t * 2) % 2 ? 14 : 16, false, false);
      }
    } else if (c.bangMongCo) {
      ctx.globalAlpha = 1;
      this.veAnhNgua(ctx, c);
    } else if (c.trumBang === 'fz') {
      // Trùm gần nhất là Frieza: avatar Frieza đứng thở (dạng vàng: Golden Frieza, khung đang biến hình)
      ctx.globalAlpha = c.frieza.chet ? 0.25 : 1;
      if (fzVang(c.frieza)) {
        ctx.translate(0, 150);
        ctx.scale(0.24, 0.24);
        this.sprite(ctx, SP_FRIEZA_VANG, fzKhungVang(c.frieza), false, true);
      } else {
        ctx.translate(0, 72);
        ctx.scale(1.1, 1.1);
        this.sprite(ctx, SP_FRIEZA, FZ_KHUNG.dung[Math.floor(c.t * 1.5) % FZ_KHUNG.dung.length]!, false, false, fzDo(c.frieza) ? LOC_FZ_DO : null);
      }
    } else if (c.trumBang === 'gy') {
      // Bóng ma Goku xoay người (mờ khi đã bị hạ)
      ctx.globalAlpha = c.ginyu.chet && !c.ginyu.choHoi ? 0.25 : 0.9;
      ctx.translate(0, 98);
      ctx.scale(0.5, 0.5);
      this.sprite(ctx, SP_GINYU, GY_KHUNG.quay[Math.floor(c.t * 4) % GY_KHUNG.quay.length]!, false, true);
    } else if (c.trumBang === 'cellCon' && c.trumCell) {
      // Cell con gần nhất (cấp 0–3) đứng nhún nhảy
      ctx.globalAlpha = 1;
      ctx.translate(0, 66);
      ctx.scale(1.3, 1.3);
      this.sprite(ctx, SP_CELL, c.trumCell.cap * SP_CELL.cot + CELL_KHUNG.dung[Math.floor(c.t * 2.5) % CELL_KHUNG.dung.length], false, false);
    } else if (c.trumBang === 'cell') {
      // Cell đỏ đứng nhún nhảy
      ctx.globalAlpha = c.cellDo ? 1 : 0.25;
      ctx.translate(0, 66);
      ctx.scale(1.3, 1.3);
      this.sprite(ctx, SP_CELL, (SO_CAP - 1) * SP_CELL.cot + CELL_KHUNG.dung[Math.floor(c.t * 2.5) % CELL_KHUNG.dung.length], false, false);
    } else {
      ctx.translate(0, 35);
      ctx.scale(70 / 110, 70 / 110);
      ctx.translate(0, 45);
      this.sprite(ctx, c.SP_TUONG, tg ? c.gaKhung(tg) : 8, tg ? tg.lat : false, true, tg ? c.locGa(tg) : null);
    }
    ctx.restore();
    this.veBangTen(ctx, c, tg);

    // Ở đảo / núi: không có số lượng gà
    if (c.trenDao) return;
    ctx.font = `700 18px ${FONT}`;
    ctx.fillStyle = '#ffd27a';
    ctx.fillText('Gà con', c.GIUA + 175, -42);
    ctx.fillText(`${c.soGaCon}`, c.GIUA + 175, -20);
    // Gà mẹ phụ (nở từ trứng đỏ) còn sống, bên trái avatar
    ctx.save();
    ctx.textAlign = 'end';
    ctx.fillText('Tướng gà', c.GIUA - 175, -42);
    ctx.fillText(`${c.soMePhu}`, c.GIUA - 175, -20);
    ctx.restore();
  }

  // ─── HUD: dây buộc, cảnh báo, mũi tên chỉ đồng đội, FPS ───

  private veHud(ctx: CanvasRenderingContext2D, c: Game): void {
    const P = duong();
    const tet = c.tetDo;
    if (tet > 0.7) {
      const v0 = c.viTriManHinh(0);
      const v1 = c.viTriManHinh(1);
      ctx.save();
      ctx.globalAlpha = dongHe(c.kepTet(tet));
      ctx.strokeStyle = '#ff4d4d';
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.moveTo(v0.x, v0.y);
      ctx.lineTo(v1.x, v1.y);
      ctx.stroke();
      ctx.restore();
    }
    // Bản sao bóng ma Goku buộc chung dây với cả hai nhân vật (giống hệt người thật)
    const day = [...c.gyDay(), ...(c.gyPhu(() => c.gyDay()) ?? [])];
    for (const d of day) {
      if (d.tet <= 0.7) continue;
      ctx.save();
      ctx.globalAlpha = dongHe(c.kepTet(d.tet));
      ctx.strokeStyle = '#ff4d4d';
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.moveTo(d.a.x, d.a.y);
      ctx.lineTo(d.b.x, d.b.y);
      ctx.stroke();
      ctx.restore();
    }
    ctx.lineJoin = 'round';
    ctx.textAlign = 'center';
    if ((tet > 0.9 || day.some((d) => d.tet > 0.9)) && !c.nguoi.some((n) => !n.vang && c.vungMc(n))) {
      ctx.font = `800 30px ${FONT}`;
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#fff';
      ctx.strokeText('⚠ Đừng bỏ xa đồng đội!', c.GIUA, c.H - 40);
      ctx.fillStyle = '#ff4d4d';
      ctx.fillText('⚠ Đừng bỏ xa đồng đội!', c.GIUA, c.H - 40);
    }
    ctx.textAlign = 'start';
    for (const mtGy of [c.gyMuiTen(), c.gyPhu(() => c.gyMuiTen())]) {
      if (!mtGy) continue;
      ctx.save();
      ctx.translate(mtGy.x, mtGy.y);
      ctx.rotate(rad(mtGy.goc));
      ctx.fillStyle = mtGy.mau;
      ctx.fill(P.muiTen);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.stroke(P.muiTen);
      ctx.restore();
    }
    for (const p of [0, 1]) {
      if (c.nguoi[p].vang) continue;
      const mt = c.muiTen(p);
      if (!mt) continue;
      ctx.save();
      ctx.translate(mt.x, mt.y);
      ctx.rotate(rad(mt.goc));
      ctx.fillStyle = c.nguoi[p].mau;
      ctx.fill(P.muiTen);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 4;
      ctx.stroke(P.muiTen);
      ctx.restore();
    }
    ctx.font = `600 22px ${FONT}`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1d2b3a';
    const fpsChu = `${c.fps} FPS${c.matMay ? ` · mát máy ${Math.ceil(c.matMayCon)}s` : ''}`;
    ctx.strokeText(fpsChu, 14, 34);
    ctx.fillStyle = '#fff';
    ctx.fillText(fpsChu, 14, 34);
    ctx.lineJoin = 'miter';
  }

  // ─── Công cụ ───

  /** Phát sáng như bộ lọc cũ (làm mờ 5 đơn vị rồi chồng hình gốc lên): dùng bóng đổ cùng màu, độ mờ tính theo tỉ lệ hiện tại */
  /** Hình tâm ở gốc toạ độ hiện tại, bán kính bao r (toạ độ hiện tại): vẽ một lần thành ảnh đúng cỡ điểm ảnh (khoá + cỡ) rồi dán 1:1.
   *  luu = false khi ảnh nguồn chưa nạp xong (vẽ tạm, không giữ). Chỉ dùng cho phép biến đổi không xoay. */
  private anhSan(ctx: CanvasRenderingContext2D, khoa: string, r: number, ve: (x: CanvasRenderingContext2D) => void, luu: boolean): void {
    const m = ctx.getTransform();
    const k = hyp(m.a, m.b);
    const S = Math.ceil(r * k);
    const ma = `${khoa}|${S}`;
    let cv = this.san.get(ma);
    if (!cv) {
      cv = document.createElement('canvas');
      cv.width = cv.height = 2 * S;
      const x = cv.getContext('2d')!;
      x.setTransform(k, 0, 0, k, S, S);
      ve(x);
      if (luu) {
        if (this.san.size > 120) this.san.clear();
        this.san.set(ma, cv);
      }
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, Math.round(m.e), Math.round(m.f));
    ctx.drawImage(cv, -S, -S);
    ctx.restore();
  }

  /**
   * Hình nhỏ vẽ sẵn thành ảnh rồi dùng lại (chữ bay, emoji, thanh máu gà mẹ, ngọc phát sáng): hộp cục bộ [x0, y0, w, h] theo toạ độ hiện tại,
   * dựng một lần ở tỉ lệ điểm ảnh hiện tại làm tròn theo bậc 2^(1/8) (zoom camera đổi dần không dựng lại mỗi khung), sau đó mỗi khung chỉ một drawImage.
   * Trước đây strokeText / fillText / shadowBlur chạy lại mỗi khung cho từng chữ / từng con gà.
   */
  private sanHop(ctx: CanvasRenderingContext2D, khoa: string, x0: number, y0: number, w: number, h: number, ve: (x: CanvasRenderingContext2D) => void): void {
    const m = ctx.getTransform();
    const k = hyp(m.a, m.b);
    if (!(k > 0)) return;
    const bac = Math.round(Math.log2(k) * 8);
    const kb = 2 ** (bac / 8);
    const ma = `${khoa}|${bac}`;
    let cv = this.hopSan.get(ma);
    if (!cv) {
      if (this.hopSan.size > 400) this.hopSan.clear();
      cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.ceil(w * kb) + 2);
      cv.height = Math.max(1, Math.ceil(h * kb) + 2);
      const x = cv.getContext('2d')!;
      x.setTransform(kb, 0, 0, kb, 1 - x0 * kb, 1 - y0 * kb);
      ve(x);
      this.hopSan.set(ma, cv);
    }
    ctx.drawImage(cv, x0 - 1 / kb, y0 - 1 / kb, cv.width / kb, cv.height / kb);
  }

  /** Chữ (hoặc emoji) căn giữa tại (x, y) (đường chân chữ), cỡ `co`, viền `vien` dày `day`; vẽ sẵn thành ảnh qua sanHop() */
  private chuSan(ctx: CanvasRenderingContext2D, text: string, co: number, mau: string, vien: string | null, day: number, x: number, y: number): void {
    const font = `800 ${co}px ${FONT}`;
    const kw = `${font}|${text}`;
    let w = this.rongChu.get(kw);
    if (w === undefined) {
      if (this.rongChu.size > 600) this.rongChu.clear();
      const d = (this.doChu ??= document.createElement('canvas').getContext('2d')!);
      d.font = font;
      w = d.measureText(text).width;
      this.rongChu.set(kw, w);
    }
    const pad = day + 2;
    ctx.translate(x, y);
    this.sanHop(ctx, `c|${kw}|${mau}|${vien}|${day}`, -w / 2 - pad, -co - pad, w + 2 * pad, co * 1.35 + 2 * pad, (c) => {
      c.font = font;
      c.textAlign = 'center';
      c.lineJoin = 'round';
      if (vien) {
        c.lineWidth = day;
        c.strokeStyle = vien;
        c.strokeText(text, 0, 0);
      }
      c.fillStyle = mau;
      c.fillText(text, 0, 0);
    });
    ctx.translate(-x, -y);
  }

  private sang(ctx: CanvasRenderingContext2D, mau: string): void {
    ctx.shadowColor = mau;
    ctx.shadowBlur = 10 * ctx.getTransform().a;
  }

  /** Vẽ một khung atlas, gốc toạ độ = điểm neo dưới chân; lật ngang quanh điểm neo. boLoc: bộ lọc màu CSS (đã nhuộm sẵn cả atlas). Chưa nạp xong ảnh thì bỏ qua. */
  private sprite(ctx: CanvasRenderingContext2D, sp: KhungSprite, khung: number, lat: boolean, muot: boolean, boLoc: string | null = null): void {
    let img = this.nguon(sp.atlas, boLoc);
    if (!img) return;
    const rongAnh = img instanceof HTMLImageElement ? img.naturalWidth : (img as HTMLCanvasElement).width;
    // File PNG có thể lớn hơn kích thước logic (2×, 4×): đổi toạ độ khung sang điểm ảnh thật
    let f = rongAnh / sp.atlasW;
    if (muot) {
      // Hiệu năng: thu nhỏ ảnh to bằng imageSmoothingQuality 'high' mỗi lần vẽ rất tốn (vài trăm gà là tụt FPS).
      // Chọn bản thu nhỏ sẵn (mip) nhỏ nhất mà khung vẫn ≥ cỡ thật trên màn hình rồi vẽ bằng 'low' (tỉ lệ < 2 nên vẫn mịn).
      const m = ctx.getTransform();
      const dich = hyp(m.a, m.b) * sp.w;
      let L = 1;
      while (L < 8 && (sp.w * f) / (L * 2) >= dich) L *= 2;
      if (L > 1) {
        const nho = this.layMip(sp.atlas, boLoc, img, L);
        if (nho) { img = nho; f /= L; }
      }
    }
    const sx = (khung % sp.cot) * sp.w * f;
    const sy = Math.floor(khung / sp.cot) * sp.h * f;
    // Chỉ vẽ phần khung có hình (cắt viền trong suốt): GPU tô cả hình chữ nhật dù điểm ảnh trong suốt,
    // sprite phóng to (Cell đỏ ×10) mà ~75% khung trong suốt thì vài con cùng lúc là tụt FPS
    const b = this.hopKhung(sp, khung);
    if (b && b[2]! <= 0) return;
    const bx = b ? b[0]! : 0, by = b ? b[1]! : 0, bw = b ? b[2]! : sp.w, bh = b ? b[3]! : sp.h;
    // Vẽ từ ảnh nhỏ cắt sẵn (catAnh()), không từ cả atlas: giữ dung lượng ảnh mỗi khung dưới ngưỡng của Chrome
    const c = this.catAnh(img, sx + bx * f, sy + by * f, bw * f, bh * f, sx, sy, sp.w * f, sp.h * f);
    ctx.save();
    if (lat) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = muot;
    if (muot) ctx.imageSmoothingQuality = 'low';
    ctx.drawImage(c.cv, c.x, c.y, bw * f, bh * f, bx - sp.neoX, by - sp.neoY, bw, bh);
    ctx.restore();
  }

  /**
   * Cắt vùng (sx, sy, sw, sh) của ảnh nguồn thành canvas nhỏ (một lần rồi giữ), trả canvas + toạ độ vùng đó trong canvas.
   * Vùng cắt làm tròn ra ngoài và nới 1 điểm ảnh (cho làm mịn), không vượt khung (kx, ky, kw, kh) để không lấn sang khung bên cạnh.
   * Mỗi khung hình Chrome chỉ tính dung lượng ảnh nhỏ này thay vì cả atlas (Mabu 12MB, Zinbu 10MB, máy bay 6MB, mỗi bản nhuộm gà 2,5MB…).
   */
  private catAnh(img: CanvasImageSource, sx: number, sy: number, sw: number, sh: number, kx = sx, ky = sy, kw = sw, kh = sh): { cv: CanvasImageSource; x: number; y: number } {
    const x0 = Math.max(Math.floor(kx), Math.floor(sx) - 1), y0 = Math.max(Math.floor(ky), Math.floor(sy) - 1);
    const x1 = Math.min(Math.ceil(kx + kw), Math.ceil(sx + sw) + 1), y1 = Math.min(Math.ceil(ky + kh), Math.ceil(sy + sh) + 1);
    if (x1 <= x0 || y1 <= y0) return { cv: img, x: sx, y: sy };
    let bang = this.cat.get(img);
    if (!bang) this.cat.set(img, (bang = new Map()));
    const khoa = `${x0},${y0},${x1},${y1}`;
    let cv = bang.get(khoa);
    if (!cv) {
      cv = document.createElement('canvas');
      cv.width = x1 - x0;
      cv.height = y1 - y0;
      cv.getContext('2d')!.drawImage(img, x0, y0, cv.width, cv.height, 0, 0, cv.width, cv.height);
      bang.set(khoa, cv);
      this.soCat++;
    }
    return { cv, x: sx - x0, y: sy - y0 };
  }

  /**
   * Hộp bao phần có hình của khung `khung` (đơn vị logic, nới 1 đơn vị cho làm mịn), đo một lần từ atlas gốc rồi giữ lại;
   * bộ lọc màu (LOC_*) không đổi độ trong suốt nên dùng chung. Ảnh chưa nạp / không đọc được điểm ảnh thì trả null (vẽ cả khung).
   */
  private hopKhung(sp: KhungSprite, khung: number): Float32Array | null {
    let bang = this.hop.get(sp.atlas);
    if (!bang) {
      bang = new Float32Array(sp.cot * Math.max(1, Math.round(sp.atlasH / sp.h)) * 4).fill(NaN);
      this.hop.set(sp.atlas, bang);
    }
    const i = khung * 4;
    if (i + 4 > bang.length) return null;
    if (!Number.isNaN(bang[i]!)) return bang.subarray(i, i + 4);
    const img = this.anh.get(sp.atlas);
    if (!img || !img.complete || !img.naturalWidth) return null;
    const f = img.naturalWidth / sp.atlasW;
    const pw = Math.max(1, Math.round(sp.w * f)), ph = Math.max(1, Math.round(sp.h * f));
    let x0 = 0, y0 = 0, x1 = sp.w, y1 = sp.h;
    try {
      const cv = (this.hopCv ??= document.createElement('canvas'));
      if (cv.width < pw) cv.width = pw;
      if (cv.height < ph) cv.height = ph;
      const x = cv.getContext('2d', { willReadFrequently: true })!;
      x.clearRect(0, 0, pw, ph);
      x.drawImage(img, (khung % sp.cot) * sp.w * f, Math.floor(khung / sp.cot) * sp.h * f, pw, ph, 0, 0, pw, ph);
      const d = x.getImageData(0, 0, pw, ph).data;
      let mx = pw, my = ph, Mx = -1, My = -1;
      for (let y = 0; y < ph; y++) {
        for (let xx = 0; xx < pw; xx++) {
          if (d[(y * pw + xx) * 4 + 3]! === 0) continue;
          if (xx < mx) mx = xx;
          if (xx > Mx) Mx = xx;
          if (y < my) my = y;
          if (y > My) My = y;
        }
      }
      if (Mx < 0) { x0 = y0 = x1 = y1 = 0; } else {
        x0 = Math.max(0, Math.floor(mx / f) - 1); y0 = Math.max(0, Math.floor(my / f) - 1);
        x1 = Math.min(sp.w, Math.ceil((Mx + 1) / f) + 1); y1 = Math.min(sp.h, Math.ceil((My + 1) / f) + 1);
      }
    } catch { /* không đọc được điểm ảnh: vẽ cả khung */ }
    bang[i] = x0; bang[i + 1] = y0; bang[i + 2] = x1 - x0; bang[i + 3] = y1 - y0;
    return bang.subarray(i, i + 4);
  }

  /** Cell đỏ (cấp cao nhất) còn sống, không hoá socola thì có quầng sáng đỏ cam */
  private coQuang(c: Game, ce: Cell): boolean {
    return ce.cap === SO_CAP - 1 && !ce.chet && !c.cellLoc(ce);
  }

  /**
   * Quầng sáng đỏ cam quanh Cell đỏ (toạ độ đã dời về chân Cell, đã nhân cellK): ảnh vẽ sẵn (quangCellDo), chỉ độ đậm nhấp nháy;
   * bán kính QUANG_R (trước 36, phần ngoài gần như trong suốt). Quầng phủ vùng rất to (Cell đỏ phóng ×10): mỗi con ~1,5–2ms GPU ở dpr 2.
   */
  private veQuang(ctx: CanvasRenderingContext2D, c: Game, r = QUANG_R): void {
    const a = ctx.globalAlpha;
    ctx.globalAlpha = Math.min(1, a * (0.8 + 0.2 * Math.sin(c.t * 6)) * (r < QUANG_R ? 1.3 : 1));
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.quangCellDo(), -r, -32 - r, 2 * r, 2 * r);
    ctx.globalAlpha = a;
  }

  /**
   * Quầng sáng của Cell đỏ đứng trên đảo / núi / đường / vực vẽ ở canvas nền (độ phân giải NEN_TL = 0,5 điểm ảnh CSS: ít hơn 4–16 lần điểm ảnh,
   * quầng mềm nên không thấy khác): 5 Cell đỏ cùng đánh từ 16ms vẽ / khung còn ~8ms (đo dpr 2, 1920×1080). Quầng chạm thần điện,
   * mê cung (nền vẽ ở canvas chính, che mất canvas nền) thì vẫn vẽ ở canvas chính trong veCell().
   */
  private veQuangNen(ctx: CanvasRenderingContext2D, c: Game): void {
    for (const ce of c.cellView) {
      if (!this.coQuang(c, ce)) continue;
      const k = cellK(ce);
      const x = ce.x, y = ce.y - 32 * k, r = QUANG_R * k;
      if (trongThan(x, y, r) || trongMeCung(x, y, r)) continue;
      ctx.save();
      ctx.globalAlpha = c.doRo(ce.x, ce.y);
      ctx.translate(ce.x, ce.y);
      ctx.scale(k, k);
      this.veQuang(ctx, c);
      ctx.restore();
      this.quangNen.add(ce);
    }
  }

  /** Quầng sáng đỏ cam của Cell đỏ: gradient vẽ sẵn một lần thành ảnh nhỏ (tạo gradient mới mỗi khung cho mỗi con, màu đổi liên tục, rất tốn GPU) */
  private quangCellDo(): HTMLCanvasElement {
    if (this.quangDo) return this.quangDo;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 96;
    const x = cv.getContext('2d')!;
    const g = x.createRadialGradient(48, 48, 3, 48, 48, 48);
    g.addColorStop(0, 'rgba(255,150,40,0.5)');
    g.addColorStop(1, 'rgba(255,120,30,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 96, 96);
    return (this.quangDo = cv);
  }

  /** Bản thu nhỏ L lần của ảnh nguồn (dựng một lần từ bản L/2, chất lượng cao, rồi giữ lại) */
  private layMip(url: string, boLoc: string | null, goc: CanvasImageSource, L: number): HTMLCanvasElement | null {
    const khoa = `${url}|${boLoc ?? ''}|${L}`;
    let cv = this.mip.get(khoa);
    if (cv) return cv;
    const tren = L === 2 ? goc : this.layMip(url, boLoc, goc, L / 2);
    if (!tren) return null;
    const rw = tren instanceof HTMLImageElement ? tren.naturalWidth : (tren as HTMLCanvasElement).width;
    const rh = tren instanceof HTMLImageElement ? tren.naturalHeight : (tren as HTMLCanvasElement).height;
    cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(rw / 2));
    cv.height = Math.max(1, Math.round(rh / 2));
    const x = cv.getContext('2d')!;
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = 'high';
    x.drawImage(tren, 0, 0, cv.width, cv.height);
    this.mip.set(khoa, cv);
    return cv;
  }

}

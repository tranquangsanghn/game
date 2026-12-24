import { hyp } from './toan';
import type { ChuongTiec, Tiec } from './tiec';
import { HN } from './do-hieu-nang';
import type { ConBu } from './con-bu';
import type { Game, Ga, TrangTri, Cuu, CauTron, MbHinh } from './game';
import type { KhungSprite } from './sprite';
import { cellHpMax, CELL_SO_DAO, CELL_TEN, cellK, CELL_CHET_T, CELL_KHUNG, CELL_NGOI_NANG, SO_CAP, SP_CELL, type Cell } from './cell';
import { BANH_FPS, BANH_KHUNG, SP_BANH, SP_CELL_TIEC, CHUONG_LOAI, TIEC_KHUNG, TIEC_CHUONG_T, SP_CONG, CONG_TO, CONG_FPS, CONG_CHIM } from './tiec';
import type { NhanVatSprite } from './nhan-vat-sprite';
import { MABU } from './nhan-vat-du-lieu';
import { fzDo, fzVangChien, FZ_TEN_DO, FZ_DO_T, LOC_FZ_DO, SP_FRIEZA, SP_FRIEZA_VANG, FZ_TEN, FZ_TEN_VANG, FZ_TO, FZ_VANG_TO, FZ_VANG_AURA, FZ_VANG_T, FZ_KHUNG, FZ_CHET_T, FZ_DANH_T, fzNap, fzKhung, fzVang, fzKhungVang, fzHpMax, fzGap } from './frieza';
import type { ConGia } from './con-gia';
import { SP_GINYU, GY_TEN, GY_TO, GY_THANH_CAO, GY_CHET_T, GY_KHUNG, GY_LO_LUNG } from './ginyu';
import { MC, MC_HAM, MC_O, MC_COT, MC_HANG, hamBo, mcO, tamO } from './ban-do';
import { LUC_DIA, type Dat, type VungDat } from './trai-dat';
import { HINH_TD } from './trai-dat-hinh';
import { O_RA_MC, GUC_MC_T, bayBom, BOM_NO_BK, ngoiBom, LOAI_BOM, LUA_T, MC_TEN, QUAI_RA, QUAI_DL, QUAI_TIA_T, QUAI_CHET_T, QUAI_HU_LUA, QUAI_HU_TIA, SP_QUAI, SP_QUAI_HU, khungQuai, SP_BOM, NO_KHUNG, SP_BA, BA_TO, BA_NGOC_R, BA_TAY, BA_TEN, BA_CHET_T, BA_HOI_SINH, BA_BAY_CAO, type BaMc, type DoCuuMc, type LoaiVpMc, type BomMc, type LoaiBom, type QuaiMc, type TiaMc } from './me-cung';
import { DAO, DAO_ST, doSau, duongBo, nhieu, TG, THAN, THAN_CONG, THAN_DA_GIAC, THAN_VAT_TG, thanVo, TUONG_RONG, trongHam, trongMeCung, trongThan } from './ban-do';
import { RONG } from './dua-rong';
import { VeSinhTon } from './ve-sinh-ton';
import { VeDuaRong, MAU_NGUOI, SP_RONG, RONG_HANG_DA, RONG_KHUNG, rongTheoBen } from './ve-dua-rong';

/** Con ma của chiêu Bóng ma (Super Bư), tách nền bằng tools/tao-atlas-super-buu.py */
const SP_SB_MA: KhungSprite = { atlas: 'assets/game/super_buu_ma.png', atlasW: 161, atlasH: 256, w: 161, h: 256, cot: 1, neoX: 80, neoY: 128 };

// Bộ vẽ Canvas 2D của game: chỉ vẽ, không đổi trạng thái game. Dữ liệu lấy từ component (các mảng *View / xep đã lọc theo camera, xem CLAUDE.md).
// Toạ độ vẽ giữ nguyên như bản SVG cũ: viewBox (-SIDE, -BAR, W + 2·SIDE, H + BAR), căn giữa, giữ tỉ lệ.
// Thêm loại vật / màn / nhân vật mới: thêm hàm vẽ ở đây và gọi trong ve(); sprite cứ truyền KhungSprite vào sprite(), ảnh tự nạp và nhớ lại.

const TAU = Math.PI * 2;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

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

/** Sprite trang trí cắt từ gói "EPIC RPG World Pack – Grass Land" (map_co.png). Neo ở giữa đáy; k = tỉ lệ phóng */
const MAP_CO = 'assets/game/map_co.png';
/** Bán kính quầng sáng Cell đỏ (đơn vị sprite, nhân cellK): vẽ ở canvas nền (đảo, độ phân giải thấp) thì QUANG_R;
 *  ở canvas chính (vườn gà, thần điện, mê cung) thì QUANG_NHO ôm sát thân cho bớt ~55% điểm ảnh GPU phải tô */
const QUANG_R = 32;
const QUANG_NHO = 22;
/** Nền thần điện (pixel art cắt từ ảnh người dùng gửi, tools/tao-than-dien.py), phủ đúng khung THAN */
const THAN_ANH = 'assets/game/than_dien_nen.png';
/** Atlas cây cối / vật dụng thần điện (tools/tao-vat-than-dien.py): vẽ đè lên nền gạch, vật đã bị chưởng phá thì không vẽ */
const THAN_VAT_ANH = 'assets/game/than_dien_vat.png';
const TRANG_TRI_SPRITE = [
  { sx: 268, sy: 343, w: 98, h: 175, k: 1.7 }, // cây
  { sx: 200, sy: 497, w: 44, h: 29, k: 1.8 }, // bụi có hoa
  { sx: 209, sy: 562, w: 66, h: 36, k: 1.8 }, // bụi
  { sx: 612, sy: 478, w: 110, h: 66, k: 1.5 }, // đá
];
/** 6 ô cỏ chính (gốc 32px) trong tileset; phóng gấp TL lần */
const O_CO = [[448, 32], [480, 32], [512, 32], [448, 64], [480, 64], [512, 64]];
const TL = 2;
/** Tường gạch bao quanh map (tuong_gach.png, 160×256): mặt tường có viền sáng trên, gạch không viền, viền gạch sáng; phóng gấp TL_TUONG */
const TUONG_GACH = 'assets/game/tuong_gach.png';
const TG_MAT = { sx: 16, sy: 138, w: 48, h: 38 };
const TG_GACH = { sx: 16, sy: 141, w: 48, h: 35 };
const TG_VIEN = { sx: 16, sy: 10, w: 48, h: 6 };
const TL_TUONG = 3;
/** Cảnh vật + mẫu đất các lục địa (vẽ bằng tools/tao-canh-trai-dat.cjs); khung ở HINH_TD */
const TD = 'assets/game/trai_dat/';
const TD_CANH = TD + 'canh.webp';
const TD_O_DAT = 1024;
/** Màu đất trên quả địa cầu và màu nhuộm vách bờ (phủ lên ảnh vách đá đỏ) */
const TD_MAU: Record<Dat, string> = { cat: '#e8c67c', xavan: '#c9b050', rung: '#36913f', co: '#6fbb4c', tuyet: '#f2f8fc', thao: '#a3b957', hem: '#cd7c48', uc: '#d2662f' };
const TD_VACH: Record<Dat, string> = { cat: 'rgba(214,170,96,0.62)', xavan: 'rgba(150,118,60,0.5)', rung: 'rgba(66,92,44,0.6)', co: 'rgba(112,104,66,0.55)', tuyet: 'rgba(176,216,238,0.8)', thao: 'rgba(130,116,74,0.5)', hem: 'rgba(170,84,44,0.4)', uc: 'rgba(176,66,28,0.4)' };
/** Chỗ các hạt đậu trên tán cây đậu thần (phần bề rộng, phần chiều cao của khung) */
const DAU_TREN_CAY = [[-0.2, -0.66], [0.02, -0.76], [0.21, -0.64], [-0.06, -0.58]] as const;
/** Màu biển (trùng màu nền CSS của canvas.canvas-nen) và bóng sẫm dưới chân vách */
const BIEN_MAU = '#1f7fb5';
const BIEN_SAU = '#0f4c73';
/** Nới hình lục địa ra ngoài bờ khai báo bấy nhiêu khi tô (nhỏ hơn nửa eo biển hẹp nhất) */
const TD_NOI = 260;
const LOAI_DAT = Object.keys(TD_MAU) as Dat[];
/** Lục địa là khối nổi trên biển: vách (vach.png, nhuộm theo loại đất) cao SA_VACH_CAO lộ ra ở bờ phía nam,
 *  dưới nữa tới SA_VACH_SAU là bóng sẫm dưới nước; viền sáng SA_VIEN quanh mép */
const SA_VACH_CAO = 120;
const SA_VACH_SAU = 190;
const SA_VIEN = 26;
/** Bề rộng dải nước nông sáng màu quanh bờ */
const SA_NUOC = 210;
const SA_O_DOAN = 1600;
/** Lề ảnh ô mê cung dựng sẵn: hai bên (nét viền) và phía trên (gạch nhô lên 40) */
const O_MC_LE_X = 10;
const O_MC_LE_TREN = 50;
/** Ô ảnh nền đảo dựng sẵn (veDaoO): cạnh O_NEN_PX điểm ảnh, giữ tối đa O_NEN_MAX ô, mỗi khung dựng tối đa O_NEN_TAO ô mới */
const O_NEN_PX = 512;
const O_NEN_MAX = 48;
const O_NEN_TAO = 2;
/** Núi đá (cắt từ ảnh người dùng gửi bằng tools/tao-atlas-nui-da.py): mặt đá lặp, vách lặp, atlas tảng đá (neo giữa đáy, loai 1..8).
 */
/** Thanh máu Cell đỏ: cao hơn chân bấy nhiêu đơn vị khung sprite (× độ to), ngay trên đầu */
const CELL_THANH_CAO = 56;
const NUI_A = 'assets/game/nui/';
const NUI_VACH = NUI_A + 'vach.png';
const NUI_DA = NUI_A + 'da.png';
const NUI_O_VACH = 520;
/** Tảng đá vỡ liền lại sau chừng này giây (khớp DA_VO_LAI trong game.ts): giây cuối mảnh mờ đi, tảng đá hiện lại */
const DA_VO_LAI_VE = 15;
const DA_NUI = [
  { sx: 0, sy: 0, w: 120, h: 109, k: 3.4 },
  { sx: 122, sy: 0, w: 123, h: 120, k: 3.4 },
  { sx: 247, sy: 0, w: 68, h: 57, k: 3 },
  { sx: 317, sy: 0, w: 50, h: 46, k: 3 },
  { sx: 369, sy: 0, w: 46, h: 45, k: 3 },
  { sx: 417, sy: 0, w: 48, h: 38, k: 3 },
  { sx: 467, sy: 0, w: 45, h: 42, k: 3 },
  { sx: 0, sy: 122, w: 44, h: 25, k: 3 },
];
/** Quả địa cầu: độ phân giải ảnh, số lần xoay lại mỗi giây, y thế giới của xích đạo, góc nghiêng bắc / nam tối đa, cạnh hình Đảo Sinh Tồn */
const CAU_PX = 240;
const CAU_FPS = 20;
const CAU_XICH_DAO = 8700;
const CAU_NGHIENG = 1.15;
const CAU_ST = 34;
interface DaCau {
  w: number; h: number; px: Uint8ClampedArray; ra: HTMLCanvasElement; rx: CanvasRenderingContext2D; anh: ImageData; luc: number; l0: number; f0: number;
  nx: Float32Array; ny: Float32Array; nz: Float32Array; sg: Float32Array; vt: Int32Array;
}
/** Quả địa cầu khi ngồi máy bay / phi thuyền: đường kính BDN_W (đơn vị khung nhìn), cách mép BDN_LE */
const BDN_W = 300;
const BDN_LE = 14;
const CO_LAP = 16; // ảnh 16×16 ô ngẫu nhiên rồi dán lặp (drawImage từng ô ảnh trong khung nhìn)
const CO_VIEN = 8;

export class VeCanvas {
  /** Ảnh ô cỏ CO_LAP × CO_LAP ô ngẫu nhiên (cộng viền CO_VIEN lặp sẵn), dán lặp trong veNen() */
  private mauCo: HTMLCanvasElement | null = null;
  /** Đảo sa mạc: đường bờ (Path2D dựng một lần từ duongBo()) và các mẫu lặp cát / vách đá / biển */
  private vungVe: { v: VungDat; p: Path2D; vung: { dat: Dat; p: Path2D }[] }[] | null = null;
  private bo: Path2D | null = null;
  /** Ảnh bản đồ nhỏ dựng một lần */
  private daCau: DaCau | null = null;
  /** Đường bờ cắt thành từng đoạn theo ô SA_O_DOAN (kèm khung bao): stroke chỉ ghép các đoạn trong khung nhìn (stroke cả đường bờ mỗi khung rất tốn) */
  private doanBo: { p: Path2D; x0: number; y0: number; x1: number; y1: number }[] = [];
  private mauNui: { dat: Record<Dat, CanvasPattern>; vach: CanvasPattern } | null = null;
  /** Ô ảnh nền đảo theo khoá i·100003 + j (cv null = ô trống), bậc tỉ lệ hiện tại (2·log2) và số khung để bỏ ô cũ */
  private oNen = new Map<number, { cv: HTMLCanvasElement | null; dung: number }>();
  private oNenBac: number | null = null;
  private oNenKhung = 0;
  /** Bộ ô của bậc tỉ lệ trước, dán tạm khi bộ ô mới chưa đủ */
  private oNenCu: { o: Map<number, { cv: HTMLCanvasElement | null; dung: number }>; T: number } | null = null;
  /** Canvas ô nền rảnh để dùng lại */
  private oNenKho: HTMLCanvasElement[] = [];
  private mauTuong: { mat: CanvasPattern; gach: CanvasPattern; vienNgang: CanvasPattern; vienDoc: CanvasPattern } | null = null;
  /** Bộ vẽ map đua rồng (màn chia đôi dọc) */
  private veDua = new VeDuaRong();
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
  private thanVien: Path2D | null = null;

  /** Nạp trước các atlas để khung hình đầu tiên đã có ảnh */
  napTruoc(...atlas: string[]): void {
    atlas.forEach((a) => this.lay(a));
    // Ảnh của đảo sa mạc (nhỏ) nạp luôn để chọn map nào cũng có ngay
    [TD_CANH, ...LOAI_DAT.map((d) => `${TD}dat_${d}.webp`), NUI_VACH, NUI_DA, THAN_ANH].forEach((a) => this.lay(a));
  }

  /** Nhuộm sẵn atlas theo các bộ lọc ngay khi ảnh nạp xong, để lần đầu cần dùng không bị khựng */
  nhuomTruoc(atlas: string, boLoc: string[]): void {
    this.lay(atlas);
    const img = this.anh.get(atlas)!;
    const lam = () => boLoc.forEach((f) => this.nguon(atlas, f));
    if (img.complete) lam();
    else img.addEventListener('load', lam, { once: true });
  }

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
    if (ctxNen && !c.stMan) this.veNenRieng(ctxNen, c, dprNen);
    HN.moc('ve.nenDao');
    // Canvas chính trong suốt trong map (nền cát / biển ở canvas riêng bên dưới); chỉ tô đen thanh trên và hai thanh bên
    ctx.fillStyle = '#000';
    if (ctxNen) {
      ctx.fillRect(-SIDE, -BAR, W + 2 * SIDE, BAR);
      ctx.fillRect(-SIDE, 0, SIDE, H);
      ctx.fillRect(W, 0, SIDE, H);
    } else ctx.fillRect(-SIDE, -BAR, W + 2 * SIDE, H + BAR);

    // Đua rồng (map Long Mạch): màn chia đôi dọc thay cho thế giới; lúc bay sang / bay về thì màn hình trắng dần
    const duaMan = !!c.dua && c.dua.pha !== 'vao';
    if (duaMan) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.clip();
      this.veDua.ve(ctx, c.dua!.d, W, H, c.t, (cx, x, y, k) => this.veNgoc(cx, c.SP_NGOC, x, y, c.t, k, 6), (cx, hang, k) => this.sprite(cx, SP_RONG, hang * SP_RONG.cot + k, false, true), (url) => this.lay(url), (cx, p) => {
        // Bản đồ nhỏ đua rồng: hình nhân vật của người chơi p đứng (thu về cỡ thật nếu sprite phóng to)
        const sp = c.nguoi[p]?.nv.sp;
        if (!sp) return;
        // Zinbu sprite nhỏ hơn Mabu: phóng thêm cho vừa vòng tròn
        const to = (c.nguoi[p]!.ki === 1 ? 1.4 : 1) / (sp.to ?? 1);
        cx.scale(to, to);
        this.sprite(cx, sp, sp.anim['idle']!.f[0]!, false, false);
      }, (cx, loai, k, lat) => this.sprite(cx, loai === 'quai' ? SP_QUAI : SP_BOM, k, lat, false));
      if (c.dua!.pha === 'huongDan') this.veDua.veHuongDan(ctx, c.dua!.d, W, H, c.t, c.duaSan);
      ctx.restore();
      HN.moc('ve.duaRong');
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
    this.veTheGioi(ctx, c);
    ctx.restore();
    HN.moc('ve.theGioi');
    if (c.banDoNho) this.veBanDoNho(ctx, c, c.banDoNho);
    HN.moc('ve.banDoNho');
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
    return { dmAnh: this.anh.size, dmNhuom: this.nhuom.size, dmMip: this.mip.size, dmSan: this.san.size, dmHopSan: this.hopSan.size, dmCat: this.soCat, dmONen: this.oNen.size, dmONenCu: this.oNenCu?.o.size ?? 0, dmONenKho: this.oNenKho.length };
  }

  // ─── Thế giới (trong nhóm camera) ───

  /** Nền cỏ: pattern dựng từ ô cỏ của gói map (hạt giống cố định); chưa nạp xong ảnh thì tạm màu cỏ */
  private veNen(ctx: CanvasRenderingContext2D, c: Game): void {
    if (!this.mauCo) {
      const img = this.lay(MAP_CO);
      if (img) {
        const cv = document.createElement('canvas');
        cv.width = cv.height = CO_LAP * 32 * TL;
        const x = cv.getContext('2d')!;
        x.imageSmoothingEnabled = false;
        let h = 7;
        for (let i = 0; i < CO_LAP; i++) {
          for (let j = 0; j < CO_LAP; j++) {
            h = (Math.imul(h, 1103515245) + 12345) >>> 0;
            const [sx, sy] = O_CO[(h >>> 16) % O_CO.length];
            x.drawImage(img, sx, sy, 32, 32, i * 32 * TL, j * 32 * TL, 32 * TL, 32 * TL);
          }
        }
        // Viền CO_VIEN lặp sẵn (ô kề bên) để các ô dán chồng lên nhau một chút, không lộ đường nối ở mức zoom lẻ
        const S = cv.width;
        const pad = document.createElement('canvas');
        pad.width = pad.height = S + CO_VIEN;
        const px = pad.getContext('2d')!;
        for (const [ox, oy] of [[0, 0], [S, 0], [0, S], [S, S]] as const) px.drawImage(cv, ox, oy);
        this.mauCo = pad;
      }
    }
    const cam = c.gocCamera();
    const M = c.MAP;
    const x0 = Math.max(0, -cam.x / cam.k), x1 = Math.min(M, (c.W - cam.x) / cam.k);
    const y0 = Math.max(0, -cam.y / cam.k), y1 = Math.min(M, (c.H - cam.y) / cam.k);
    if (x1 <= x0 || y1 <= y0) return;
    const cv = this.mauCo;
    if (!cv) {
      ctx.fillStyle = '#52c13a';
      ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      return;
    }
    // Dán ô ảnh (drawImage) chỉ phủ phần vườn trong khung nhìn, không dùng fillRect + createPattern: tô mẫu lặp phủ cả màn hình
    // rất tốn GPU (đo 1920×1080 dpr 2: cỏ 15ms / khung, ô ảnh ~4,7ms)
    const S = cv.width - CO_VIEN, e = CO_VIEN / 2;
    ctx.imageSmoothingEnabled = false;
    for (let ty = Math.floor(y0 / S) * S; ty < y1; ty += S) {
      for (let tx = Math.floor(x0 / S) * S; tx < x1; tx += S) {
        const ax = Math.max(tx, x0), ay = Math.max(ty, y0);
        const bx = Math.min(tx + S + e, x1 + e, M), by = Math.min(ty + S + e, y1 + e, M);
        if (bx > ax && by > ay) ctx.drawImage(cv, ax - tx, ay - ty, bx - ax, by - ay, ax, ay, bx - ax, by - ay);
      }
    }
    ctx.imageSmoothingEnabled = true;
  }

  /** Mẫu lặp của tường gạch, dựng một lần từ tuong_gach.png (phóng TL_TUONG, giữ nét pixel) */
  private taoMauTuong(ctx: CanvasRenderingContext2D): void {
    const img = this.lay(TUONG_GACH);
    if (!img) return;
    const cat = (o: { sx: number; sy: number; w: number; h: number }, xoay = false) => {
      const cv = document.createElement('canvas');
      const w = o.w * TL_TUONG, h = o.h * TL_TUONG;
      cv.width = xoay ? h : w;
      cv.height = xoay ? w : h;
      const x = cv.getContext('2d')!;
      x.imageSmoothingEnabled = false;
      // Ảnh gạch có điểm trong suốt ở kẽ: lót màu vữa tối để không lộ cỏ
      x.fillStyle = '#2a0b08';
      x.fillRect(0, 0, cv.width, cv.height);
      if (xoay) { x.translate(h, 0); x.rotate(Math.PI / 2); }
      x.drawImage(img, o.sx, o.sy, o.w, o.h, 0, 0, w, h);
      return ctx.createPattern(cv, 'repeat')!;
    };
    this.mauTuong = { mat: cat(TG_MAT), gach: cat(TG_GACH), vienNgang: cat(TG_VIEN), vienDoc: cat(TG_VIEN, true) };
  }

  /** Tường gạch bao quanh map (dải dày c.TUONG trong 0..MAP): mặt trên bằng gạch, tường trên có mặt đứng hướng vào map, mép trong có viền sáng */
  private veTuong(ctx: CanvasRenderingContext2D, c: Game): void {
    if (!this.mauTuong) this.taoMauTuong(ctx);
    const m = this.mauTuong;
    const T = c.TUONG, M = c.MAP;
    const MAT_H = TG_MAT.h * TL_TUONG;
    const VIEN = TG_VIEN.h * TL_TUONG;
    // Mẫu lặp bám gốc toạ độ hiện tại: dời gốc tới góc từng dải để gạch khớp mép
    const to = (p: CanvasPattern | string, x: number, y: number, w: number, h: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = p;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    };
    ctx.imageSmoothingEnabled = false;
    if (!m) {
      ctx.fillStyle = '#8a2e22';
      ctx.fillRect(0, 0, M, T); ctx.fillRect(0, M - T, M, T); ctx.fillRect(0, 0, T, M); ctx.fillRect(M - T, 0, T, M);
      ctx.imageSmoothingEnabled = true;
      return;
    }
    // Mặt trên của tường (4 dải)
    to(m.gach, 0, 0, M, T - MAT_H);
    to(m.gach, 0, 0, T, M);
    to(m.gach, M - T, 0, T, M);
    to(m.gach, 0, M - T, M, T);
    // Bóng tối nhẹ cho mặt trên để tách với mặt đứng
    ctx.fillStyle = 'rgba(30,0,0,0.28)';
    ctx.fillRect(0, 0, M, T - MAT_H); ctx.fillRect(0, T - MAT_H, T, M - T + MAT_H); ctx.fillRect(M - T, T - MAT_H, T, M - T + MAT_H); ctx.fillRect(T, M - T, M - 2 * T, T);
    // Mặt đứng của tường trên (nhìn từ trong map)
    to(m.mat, T, T - MAT_H, M - 2 * T, MAT_H);
    // Viền sáng ở mép trong của tường trái / phải / dưới
    to(m.vienDoc, T - VIEN, T - MAT_H, VIEN, M - 2 * T + MAT_H + VIEN);
    to(m.vienDoc, M - T, T - MAT_H, VIEN, M - 2 * T + MAT_H + VIEN);
    to(m.vienNgang, T - VIEN, M - T, M - 2 * T + 2 * VIEN, VIEN);
    // Bóng đổ của tường trên xuống nền cỏ
    const g = ctx.createLinearGradient(0, T, 0, T + 50);
    g.addColorStop(0, 'rgba(0,0,0,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(T, T, M - 2 * T, 50);
    ctx.imageSmoothingEnabled = true;
  }

  /** Mảnh đá vỡ (đã translate tới chân tảng đá): vài viên đá nhỏ (khung nhỏ của DA_NUI) văng ra theo vòng cung trong 0,5s rồi nằm yên.
   *  Vị trí mỗi mảnh cố định theo toạ độ tảng đá (không lưu gì thêm) */
  private veManhDa(ctx: CanvasRenderingContext2D, t: TrangTri, tv: number, img: HTMLImageElement, alpha: number): void {
    const to = t.loai <= 2;
    const n = to ? 7 : 4;
    const xa = to ? 230 : 120;
    const e = dongHe(tv / 0.5);
    const bay = 1 - (1 - e) * (1 - e);
    let h = (Math.floor(t.x) * 73856093) ^ (Math.floor(t.y) * 19349663);
    const r = () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
    ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) {
      const goc = ((i + r() * 0.6) / n) * Math.PI * 2;
      const kc = xa * (0.45 + r() * 0.6);
      const m = DA_NUI[3 + Math.floor(r() * 5)]!;
      const k = m.k * (to ? 0.7 + r() * 0.4 : 0.45 + r() * 0.3);
      const w = m.w * k, hh = m.h * k;
      // Văng ra: nằm trên mặt đất (elip dẹt theo phối cảnh), nảy lên theo vòng cung
      const x = Math.cos(goc) * kc * bay, y = Math.sin(goc) * kc * 0.55 * bay - Math.sin(Math.PI * e) * (to ? 140 : 80);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((1 - e) * (r() - 0.5) * 6);
      if (r() < 0.5) ctx.scale(-1, 1);
      ctx.drawImage(img, m.sx, m.sy, m.w, m.h, -w / 2, -hh, w, hh);
      ctx.restore();
    }
  }

  private veTrangTri(ctx: CanvasRenderingContext2D, t: TrangTri, now: number, nguoi: Game['nguoi']): void {
    if (t.nui) {
      // Tảng đá núi: ảnh điểm ảnh. Trúng chưởng (doLuc) thì vỡ thành đá nhỏ văng ra rồi nằm đó; giây cuối đá nhỏ mờ đi, tảng đá hiện lại
      const d = DA_NUI[t.loai - 1], img = this.lay(NUI_DA);
      if (!d || !img) return;
      const a0 = ctx.globalAlpha;
      const tv = t.doLuc === undefined ? -1 : now - t.doLuc;
      const lien = tv < 0 ? 1 : dongHe(tv - (DA_VO_LAI_VE - 1));
      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.imageSmoothingEnabled = false;
      if (tv >= 0 && lien < 1) this.veManhDa(ctx, t, tv, img, a0 * (1 - lien));
      if (lien > 0) {
        const w = d.w * d.k, h = d.h * d.k;
        ctx.globalAlpha = a0 * lien;
        if (t.lat) ctx.scale(-1, 1);
        ctx.drawImage(img, d.sx, d.sy, d.w, d.h, -w / 2, -h, w, h);
      }
      ctx.restore();
      ctx.globalAlpha = a0;
      return;
    }
    const hinh = t.hinh ? HINH_TD[t.hinh] : undefined;
    const o = hinh ?? TRANG_TRI_SPRITE[t.loai];
    const img = this.lay(hinh ? TD_CANH : MAP_CO);
    if (!img || !o) return;
    const to = t.to ? 1.8 : 1;
    const w = o.w * o.k * to;
    const h = o.h * o.k * to;
    ctx.save();
    // Cảnh vật cao che mất người đứng phía sau thì mờ đi
    if (hinh && h > 330 && t.doLuc === undefined && nguoi.some((n) => !n.vang && Math.abs(n.x - t.x) < w * 0.45 && n.y < t.y - 10 && n.y > t.y - h * 0.9)) ctx.globalAlpha *= 0.45;
    ctx.translate(t.x, t.y);
    // Cây bị đánh thì đổ quanh gốc (nhanh dần rồi nằm luôn)
    if (t.doLuc !== undefined) {
      const k = dongHe((now - t.doLuc) / 0.45);
      ctx.rotate((t.huongDo ?? 1) * (Math.PI / 2) * k * k);
    }
    if (t.lat) ctx.scale(-1, 1);
    // Cây vẽ từ ảnh nhỏ cắt sẵn (catAnh()), không từ cả atlas
    const c = this.catAnh(img, o.sx, o.sy, o.w, o.h);
    // Cảnh vật lục địa là hình vẽ nên phóng mượt, ô map cỏ giữ nét pixel; đáy khung cách chân 16 đơn vị (chỗ cho bóng)
    ctx.imageSmoothingEnabled = !!hinh;
    ctx.drawImage(c.cv, c.x, c.y, o.w, o.h, -w / 2, (hinh ? 19 * to : 0) - h, w, h);
    // Cây đậu thần: chùm hạt đậu xanh sáng trên tán để phân biệt với cây cảnh
    if (hinh && t.loai === 0) for (const [bx, by] of DAU_TREN_CAY) {
      duongElip(ctx, 15 * to, 21 * to, bx * w, by * h);
      ctx.fillStyle = '#b6ff3c';
      ctx.strokeStyle = '#2c6b12';
      ctx.lineWidth = 5 * to;
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Mẫu lặp mặt đất từng loại + vách bờ (dựng một lần khi mọi ảnh đã nạp) */
  private taoMauNui(ctx: CanvasRenderingContext2D): void {
    const vach = this.lay(NUI_VACH);
    const ds = LOAI_DAT.map((d) => [d, this.lay(`${TD}dat_${d}.webp`)] as const);
    if (!vach || ds.some(([, a]) => !a)) return;
    const mau = (src: HTMLImageElement, o: number) => {
      const p = ctx.createPattern(src, 'repeat')!;
      p.setTransform(new DOMMatrix().scale(o / src.naturalWidth));
      return p;
    };
    this.mauNui = { dat: Object.fromEntries(ds.map(([d, a]) => [d, mau(a!, TD_O_DAT)])) as Record<Dat, CanvasPattern>, vach: mau(vach, NUI_O_VACH) };
  }

  /** Path của từng lục địa (nới ra TD_NOI cho phủ hết bờ bị nhiễu) và các vùng khí hậu bên trong (mép lượn tự nhiên), dựng một lần */
  private layVungVe(): { v: VungDat; p: Path2D; vung: { dat: Dat; p: Path2D }[] }[] {
    return (this.vungVe ??= LUC_DIA.map((v) => {
      const n = v.da.length;
      let s = 0;
      v.da.forEach(([x, y], i) => { const q = v.da[(i + 1) % n]!; s += x * q[1] - q[0] * y; });
      const dau = s > 0 ? 1 : -1, p = new Path2D();
      v.da.forEach(([x, y], i) => {
        const a = v.da[(i + n - 1) % n]!, b = v.da[(i + 1) % n]!;
        const la = Math.hypot(x - a[0], y - a[1]) || 1, lb = Math.hypot(b[0] - x, b[1] - y) || 1;
        const nx = (y - a[1]) / la + (b[1] - y) / lb, ny = -(x - a[0]) / la - (b[0] - x) / lb, l = Math.hypot(nx, ny) || 1;
        const k = (dau * TD_NOI * Math.min(2, 2 / l)) / l;
        if (i) p.lineTo(x + nx * k, y + ny * k); else p.moveTo(x + nx * k, y + ny * k);
      });
      p.closePath();
      const vung = v.vung.map((u) => {
        const q = new Path2D(), ds: [number, number][] = [];
        u.da.forEach(([x, y], i) => {
          const [bx, by] = u.da[(i + 1) % u.da.length]!, m = Math.max(1, Math.ceil(Math.hypot(bx - x, by - y) / 160));
          for (let j = 0; j < m; j++) {
            const px = x + ((bx - x) * j) / m, py = y + ((by - y) * j) / m;
            const qx = px + (nhieu(px / 330 + 9, py / 330) - 0.5) * 420, qy = py + (nhieu(px / 330, py / 330 + 31) - 0.5) * 420;
            ds.push([qx, qy]);
          }
        });
        ds.forEach(([x, y], i) => {
          const b = ds[(i + 1) % ds.length]!, gx = (x + b[0]) / 2, gy = (y + b[1]) / 2;
          if (i) q.quadraticCurveTo(x, y, gx, gy); else q.moveTo(gx, gy);
        });
        q.closePath();
        return { dat: u.dat, p: q };
      });
      return { v, p, vung };
    }));
  }

  /** Tô từng loại đất trong vùng cắt hiện tại (đã clip theo bờ): cát ở đường nối, đường phương bắc phủ tuyết, rồi từng lục địa và vùng khí hậu */
  private toDat(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, mau: (d: Dat) => CanvasPattern | string): void {
    ctx.fillStyle = mau('cat');
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.fillStyle = mau('tuyet');
    ctx.fillRect(-3700, -8000, 14000, 7800);
    for (const l of this.layVungVe()) {
      const v = l.v;
      if (v.x1 + TD_NOI * 2 < x0 || v.x0 - TD_NOI * 2 > x1 || v.y1 + TD_NOI * 2 < y0 || v.y0 - TD_NOI * 2 > y1) continue;
      // Mép mờ như các vùng khí hậu, cho khỏi cắt ngang sắc cạnh ở đường nối
      ctx.fillStyle = ctx.strokeStyle = mau(v.dat);
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 170;
      ctx.stroke(l.p);
      ctx.globalAlpha = 1;
      ctx.fill(l.p);
      if (!l.vung.length) continue;
      ctx.save();
      ctx.clip(l.p);
      for (const u of l.vung) {
        // Mép mờ: viền rộng nửa trong suốt rồi tới ruột
        ctx.fillStyle = ctx.strokeStyle = mau(u.dat);
        ctx.lineJoin = 'round';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 170;
        ctx.stroke(u.p);
        ctx.globalAlpha = 1;
        ctx.fill(u.p);
      }
      ctx.restore();
    }
  }

  /** Nền đảo sa mạc, vẽ thẳng mỗi khung từ đường bờ dựng sẵn (vài lệnh fill / stroke, không giữ ảnh mảnh nào):
   *  biển → vách đá (đường bờ dời xuống) → mặt đất từng lục địa → viền bãi cát. Vùng không thấy (thayDao / thayVuon) chỉ còn vực đen. */
  private veNenSa(ctx: CanvasRenderingContext2D, c: Game): void {
    if (!this.bo) {
      const p = new Path2D();
      for (const v of duongBo()) {
        // Bờ vẽ cong mượt: đi qua trung điểm các cạnh, đỉnh là điểm điều khiển
        const m = v.length / 2;
        for (let i = 0; i <= m; i++) {
          const a = (i % m) * 2, b = ((i + 1) % m) * 2, gx = (v[a]! + v[b]!) / 2, gy = (v[a + 1]! + v[b + 1]!) / 2;
          if (i) p.quadraticCurveTo(v[a]!, v[a + 1]!, gx, gy);
          else p.moveTo(gx, gy);
        }
        p.closePath();
        // Cắt thành đoạn: các điểm liên tiếp cùng ô, nối thêm một điểm mỗi đầu để các đoạn gối lên nhau
        const n = v.length / 2;
        const o = (i: number) => {
          const k = ((i % n) + n) % n;
          return Math.floor(v[2 * k]! / SA_O_DOAN) * 100003 + Math.floor(v[2 * k + 1]! / SA_O_DOAN);
        };
        let dau = 0;
        while (dau < n && o(dau) === o(dau - 1)) dau++;
        if (dau === n) dau = 0;
        for (let i = 0; i < n; ) {
          let j = i + 1;
          while (j < n && o(dau + j) === o(dau + i)) j++;
          const d = new Path2D();
          let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
          for (let q = i - 1; q <= j; q++) {
            const k = (((dau + q) % n) + n) % n, k2 = (k + 1) % n;
            const x = v[2 * k]!, y = v[2 * k + 1]!, gx = (x + v[2 * k2]!) / 2, gy = (y + v[2 * k2 + 1]!) / 2;
            if (q === i - 1) d.moveTo(gx, gy);
            else d.quadraticCurveTo(x, y, gx, gy);
            x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
          }
          this.doanBo.push({ p: d, x0, y0, x1, y1 });
          i = j;
        }
      }
      this.bo = p;
    }
    if (!this.mauNui) this.taoMauNui(ctx);
    // Dựng sẵn da quả địa cầu lúc mới vào ván, khỏi khựng lúc lên máy bay
    this.daCau ??= this.taoDaCau(c);
    const m = this.mauNui;
    const cam = c.gocCamera();
    const x0 = -cam.x / cam.k - 40, x1 = (c.W - cam.x) / cam.k + 40;
    const y0 = -cam.y / cam.k - 40, y1 = (c.H - cam.y) / cam.k + 40;
    const M = c.MAP;
    ctx.imageSmoothingEnabled = true;
    // Đảo + đường + núi: dán các ô ảnh dựng sẵn (thiếu ô / chưa nạp ảnh thì vẽ vector như cũ cho khung này)
    if (c.thayDao && !this.veDaoO(ctx, x0, y0, x1, y1, c.zoomGoc / cam.k)) this.veLopDao(ctx, x0, y0, x1, y1);
    // Vườn gà cũng là khối nổi: vách rơi xuống vực ở bờ nam (cách mọi lục địa ~1900)
    if (c.thayVuon) {
      ctx.save();
      ctx.translate(0, SA_VACH_SAU);
      ctx.fillStyle = BIEN_SAU;
      ctx.fillRect(0, 0, M, M);
      ctx.translate(0, SA_VACH_CAO - SA_VACH_SAU);
      ctx.fillStyle = m?.vach ?? '#4a2a30';
      ctx.fillRect(0, 0, M, M);
      ctx.restore();
    }
  }

  /** Lớp đảo bằng vector (vực trong suốt): vách đá rơi xuống vực (phần dưới sẫm dần, chỉ lộ ở bờ nam) → mặt đá → viền đá → núi.
   *  Dùng để dựng từng ô ảnh nền (veDaoO), hoặc vẽ thẳng khi ô chưa sẵn */
  private veLopDao(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number): void {
    const m = this.mauNui;
    const bo = this.bo!;
    const LE = SA_NUOC;
    const vien = new Path2D();
    for (const d of this.doanBo) {
      if (d.x1 > x0 - LE && d.x0 < x1 + LE && d.y1 > y0 - LE - SA_VACH_SAU && d.y0 < y1 + LE) vien.addPath(d.p);
    }
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.imageSmoothingEnabled = true;
    // Nước nông quanh bờ
    ctx.save();
    ctx.translate(0, SA_VACH_CAO);
    ctx.lineWidth = SA_NUOC * 1.7;
    ctx.strokeStyle = 'rgba(92,196,222,0.4)';
    ctx.stroke(vien);
    ctx.lineWidth = SA_NUOC * 0.75;
    ctx.strokeStyle = 'rgba(214,246,252,0.55)';
    ctx.stroke(vien);
    ctx.restore();
    // Bóng dưới nước rồi vách đá, nhuộm theo loại đất phía trên
    ctx.save();
    ctx.translate(0, SA_VACH_SAU);
    ctx.fillStyle = BIEN_SAU;
    ctx.fill(bo, 'evenodd');
    ctx.translate(0, SA_VACH_CAO - SA_VACH_SAU);
    ctx.fillStyle = m?.vach ?? '#6b4a3a';
    ctx.fill(bo, 'evenodd');
    ctx.clip(bo, 'evenodd');
    this.toDat(ctx, x0, y0 - SA_VACH_CAO, x1, y1, (d) => TD_VACH[d]);
    ctx.restore();
    // Mặt đất
    ctx.save();
    ctx.clip(bo, 'evenodd');
    this.toDat(ctx, x0, y0, x1, y1, (d) => m?.dat[d] ?? TD_MAU[d]);
    ctx.restore();
    // Viền bãi cát quanh mép
    ctx.lineWidth = SA_VIEN;
    ctx.strokeStyle = '#fdf0c8';
    ctx.stroke(vien);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#4a3420';
    ctx.stroke(vien);
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'butt';
  }

  /** Dán lớp đảo từ các ô ảnh dựng sẵn (O_NEN_PX điểm ảnh mỗi cạnh, cỡ ô theo bậc √2 của tỉ lệ phóng hiện tại):
   *  mỗi khung chỉ vài drawImage thay vì fill / stroke đường bờ cả thế giới (GPU phải dựng lại path mỗi khung, máy yếu tụt FPS dần).
   *  Mỗi khung dựng tối đa O_NEN_TAO ô mới; còn thiếu thì trả false để vẽ vector cho khung đó. */
  private veDaoO(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, heZoom: number): boolean {
    if (!this.mauNui) return false;
    const mt = ctx.getTransform();
    const A = mt.a;
    if (!(A > 0) || mt.b !== 0 || mt.c !== 0) return false;
    // Bậc tỉ lệ có trễ: chỉ đổi khi lệch hẳn sang bậc khác, tránh dựng lại liên tục khi zoom dao động quanh ranh giới.
    // Đổi bậc: bộ ô cũ giữ lại làm nền tạm (phóng lên dán) cho tới khi bộ ô mới dựng đủ, không vẽ vector cả thế giới
    // Bậc theo zoom gốc lúc đi bộ (heZoom = zoomGoc / zoom hiện tại): máy bay zoom ra chỉ thu nhỏ ô đã dựng, không dựng lại;
    // chỉ đổi bậc khi độ phân giải canvas (dpr) đổi hẳn
    const bac = Math.log2(A * heZoom) * 2;
    if (this.oNenBac === null || Math.abs(bac - this.oNenBac) > 0.75) {
      if (this.oNenBac !== null && this.oNen.size) {
        if (this.oNenCu) this.traO(this.oNenCu.o);
        this.oNenCu = { o: this.oNen, T: O_NEN_PX / 2 ** (this.oNenBac / 2) };
        this.oNen = new Map();
      }
      this.oNenBac = Math.round(bac);
    }
    const q = 2 ** (this.oNenBac / 2);
    const T = O_NEN_PX / q;
    const i0 = Math.floor(x0 / T), i1 = Math.floor(x1 / T), j0 = Math.floor(y0 / T), j1 = Math.floor(y1 / T);
    const khung = ++this.oNenKhung;
    let tao = 0, du = true;
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const khoa = i * 100003 + j;
        let o = this.oNen.get(khoa);
        if (!o) {
          if (tao >= O_NEN_TAO) { du = false; continue; }
          o = { cv: this.taoONen(i, j, T, q), dung: 0 };
          this.oNen.set(khoa, o);
          if (o.cv) tao++;
        }
        o.dung = khung;
      }
    }
    // Bỏ bớt ô lâu không dùng (canvas trả về kho để dùng lại, không vứt cho GC)
    if (this.oNen.size > O_NEN_MAX) {
      const cu = [...this.oNen.entries()].filter(([, o]) => o.dung !== khung).sort((a, b) => a[1].dung - b[1].dung);
      for (let k = 0; k < cu.length && this.oNen.size > O_NEN_MAX; k++) {
        const cv = cu[k]![1].cv;
        if (cv) this.oNenKho.push(cv);
        this.oNen.delete(cu[k]![0]);
      }
    }
    if (du && this.oNenCu) {
      this.traO(this.oNenCu.o);
      this.oNenCu = null;
    }
    if (!du && !this.oNenCu) return false;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = true;
    if (!du && this.oNenCu) this.danO(ctx, this.oNenCu.o, this.oNenCu.T, A, mt.e, mt.f, x0, y0, x1, y1);
    this.danO(ctx, this.oNen, T, A, mt.e, mt.f, x0, y0, x1, y1);
    ctx.restore();
    return true;
  }

  /** Dán các ô của một bộ ô (cạnh T đơn vị thế giới) phủ khung nhìn, toạ độ điểm ảnh làm tròn để các ô khít nhau */
  private danO(
    ctx: CanvasRenderingContext2D,
    bo: Map<number, { cv: HTMLCanvasElement | null; dung: number }>,
    T: number,
    A: number,
    ex: number,
    ey: number,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
  ): void {
    const i0 = Math.floor(x0 / T), i1 = Math.floor(x1 / T), j0 = Math.floor(y0 / T), j1 = Math.floor(y1 / T);
    for (let j = j0; j <= j1; j++) {
      const py0 = Math.round(A * j * T + ey), py1 = Math.round(A * (j + 1) * T + ey);
      for (let i = i0; i <= i1; i++) {
        const cv = bo.get(i * 100003 + j)?.cv;
        if (!cv) continue;
        const px0 = Math.round(A * i * T + ex), px1 = Math.round(A * (i + 1) * T + ex);
        ctx.drawImage(cv, px0, py0, px1 - px0, py1 - py0);
      }
    }
  }

  /** Trả mọi canvas của một bộ ô về kho (giữ tối đa O_NEN_MAX canvas rảnh) */
  private traO(bo: Map<number, { cv: HTMLCanvasElement | null; dung: number }>): void {
    for (const o of bo.values()) if (o.cv && this.oNenKho.length < O_NEN_MAX) this.oNenKho.push(o.cv);
    bo.clear();
  }

  /** Dựng một ô nền đảo (ô (i, j), cạnh T đơn vị thế giới, q điểm ảnh / đơn vị); ô không có đất / vách nào thì null (không giữ ảnh).
   *  Canvas lấy từ kho dùng lại (tạo canvas mới rồi vứt liên tục làm bộ nhớ GPU dồn lại, FPS tụt dần theo thời gian) */
  private taoONen(i: number, j: number, T: number, q: number): HTMLCanvasElement | null {
    const x0 = i * T, y0 = j * T, x1 = x0 + T, y1 = y0 + T;
    const LE = SA_NUOC;
    let co = false;
    for (const d of this.doanBo) {
      if (d.x1 > x0 - LE && d.x0 < x1 + LE && d.y1 > y0 - SA_VACH_SAU - LE && d.y0 < y1 + LE) { co = true; break; }
    }
    // Không chạm đoạn bờ nào: cả ô cùng là đất hoặc cùng là vực
    if (!co && doSau(x0 + T / 2, y0 + T / 2) <= 0) return null;
    let cv = this.oNenKho.pop();
    if (!cv) {
      cv = document.createElement('canvas');
      cv.width = O_NEN_PX;
      cv.height = O_NEN_PX;
    }
    const x = cv.getContext('2d');
    if (!x) return null;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, O_NEN_PX, O_NEN_PX);
    x.setTransform(q, 0, 0, q, -x0 * q, -y0 * q);
    this.veLopDao(x, x0, y0, x1, y1);
    return cv;
  }

  /** Ảnh phẳng cả Trái Đất (TG kéo vừa khít) làm da cho quả địa cầu, dựng một lần */
  private taoDaCau(c: Game): DaCau {
    const RX = TG.x1 - TG.x0, RY = TG.y1 - TG.y0;
    const w = 1024, h = Math.round((w * RY) / RX);
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const x = cv.getContext('2d', { willReadFrequently: true })!;
    x.fillStyle = '#2a86c0';
    x.fillRect(0, 0, w, h);
    x.scale(w / RX, h / RY);
    x.translate(-TG.x0, -TG.y0);
    const p = new Path2D();
    for (const v of duongBo()) {
      p.moveTo(v[0]!, v[1]!);
      for (let i = 2; i < v.length; i += 2) p.lineTo(v[i]!, v[i + 1]!);
      p.closePath();
    }
    x.lineJoin = 'round';
    x.lineWidth = 420;
    x.strokeStyle = 'rgba(130,215,235,0.45)';
    x.stroke(p);
    x.save();
    x.clip(p, 'evenodd');
    this.toDat(x, TG.x0, TG.y0, TG.x1, TG.y1, (d) => TD_MAU[d]);
    x.restore();
    x.lineWidth = 70;
    x.strokeStyle = 'rgba(60,45,25,0.7)';
    x.stroke(p);
    // Mê cung bom, thần điện, vườn gà; băng quanh hai cực khép kín quả cầu
    x.fillStyle = '#6b4c3b';
    x.fillRect(MC.x0, MC.y0, MC.w, MC.h);
    x.fillStyle = '#d9c7ff';
    x.fillRect(THAN.x0, THAN.y0, THAN.w, THAN.h);
    x.fillStyle = '#4caf50';
    x.fillRect(0, 0, c.MAP, c.MAP);
    x.lineWidth = 300;
    x.strokeStyle = '#8a2e22';
    x.strokeRect(150, 150, c.MAP - 300, c.MAP - 300);
    x.fillStyle = '#f2f8fc';
    x.fillRect(TG.x0, TG.y1 - 2600, RX, 2600);
    // Bảng điểm ảnh của mặt cầu: hướng nhìn từng điểm + độ sáng
    const N = CAU_PX, nx: number[] = [], ny: number[] = [], nz: number[] = [], vt: number[] = [], sg: number[] = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = ((i + 0.5) / N) * 2 - 1, b = 1 - ((j + 0.5) / N) * 2, d = a * a + b * b;
      if (d >= 1) continue;
      const z = Math.sqrt(1 - d);
      nx.push(a); ny.push(b); nz.push(z); vt.push(j * N + i);
      sg.push(Math.min(1.12, 0.42 + 0.72 * Math.max(0, -0.42 * a + 0.45 * b + 0.79 * z)));
    }
    const ra = document.createElement('canvas');
    ra.width = ra.height = N;
    const rx = ra.getContext('2d')!;
    return {
      w, h, px: x.getImageData(0, 0, w, h).data, ra, rx, anh: rx.createImageData(N, N), luc: -1, l0: 0, f0: 0,
      nx: Float32Array.from(nx), ny: Float32Array.from(ny), nz: Float32Array.from(nz), sg: Float32Array.from(sg), vt: Int32Array.from(vt),
    };
  }

  /** Quả địa cầu góc trên phải (chỉ khi ngồi máy bay / phi thuyền): xoay theo chỗ đang bay (chiếu trực giao), tối đa CAU_FPS lần mỗi giây.
   *  Thế giới coi như bản đồ Mercator: cả bề ngang TG là 360 độ kinh, xích đạo ở y = CAU_XICH_DAO */
  private veBanDoNho(ctx: CanvasRenderingContext2D, c: Game, b: { x: number; y: number; huong: number }): void {
    const q = (this.daCau ??= this.taoDaCau(c));
    const S = (TG.x1 - TG.x0) / (2 * Math.PI);
    const kinh = (x: number) => (x - TG.x0) / S;
    const vi = (y: number) => 2 * Math.atan(Math.exp((CAU_XICH_DAO - y) / S)) - Math.PI / 2;
    const l0 = kinh(b.x), f0 = Math.max(-CAU_NGHIENG, Math.min(CAU_NGHIENG, vi(b.y)));
    const cf = Math.cos(f0), sf = Math.sin(f0);
    const gio = performance.now();
    if (q.luc < 0 || (gio - q.luc > 1000 / CAU_FPS && (q.l0 !== l0 || q.f0 !== f0))) {
      q.luc = gio;
      q.l0 = l0;
      q.f0 = f0;
      const { px, w, h, nx, ny, nz, sg, vt, anh } = q, D = anh.data;
      const kx = w / (2 * Math.PI), ky = h / (TG.y1 - TG.y0);
      for (let i = 0; i < vt.length; i++) {
        const y = ny[i]!, z = nz[i]!;
        const s = y * cf + z * sf;
        let u = ((l0 + Math.atan2(nx[i]!, z * cf - y * sf)) * kx) % w;
        if (u < 0) u += w;
        let v = (CAU_XICH_DAO - 0.5 * Math.log((1 + s) / (1 - s)) * S - TG.y0) * ky;
        v = v < 0 ? 0 : v > h - 1 ? h - 1 : v;
        const k = ((v | 0) * w + (u | 0)) * 4, o = vt[i]! * 4, a = sg[i]!;
        D[o] = px[k]! * a; D[o + 1] = px[k + 1]! * a; D[o + 2] = px[k + 2]! * a; D[o + 3] = 255;
      }
      q.rx.putImageData(anh, 0, 0);
    }
    const R = BDN_W / 2, gx = c.W - BDN_LE - R, gy = BDN_LE + R;
    /** Điểm thế giới → chỗ trên quả cầu; z ≤ 0 là mặt khuất */
    const chieu = (x: number, y: number) => {
      const l = kinh(x) - l0, f = vi(y), cl = Math.cos(l), cp = Math.cos(f), sp = Math.sin(f);
      return { x: gx + R * cp * Math.sin(l), y: gy - R * (sp * cf - cp * cl * sf), z: sp * sf + cp * cl * cf };
    };
    ctx.save();
    // Khí quyển
    const g = ctx.createRadialGradient(gx, gy, R * 0.96, gx, gy, R * 1.1);
    g.addColorStop(0, 'rgba(170,225,255,0.95)');
    g.addColorStop(1, 'rgba(120,200,255,0)');
    ctx.fillStyle = g;
    duongTron(ctx, R * 1.1, gx, gy);
    ctx.fill();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(q.ra, gx - R, gy - R, 2 * R, 2 * R);
    duongTron(ctx, R - 0.5, gx, gy);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(10,40,70,0.8)';
    ctx.stroke();
    // Số Cell ban đầu của từng lục địa (cố định, không đổi khi Cell chết)
    ctx.font = 'bold 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    DAO.forEach((d, i) => {
      const t = chieu(d.x, d.y);
      if (t.z < 0.2) return;
      const so = String(CELL_SO_DAO[i] ?? 0);
      ctx.strokeStyle = '#000';
      ctx.strokeText(so, t.x, t.y);
      ctx.fillStyle = '#fff';
      ctx.fillText(so, t.x, t.y);
    });
    ctx.lineJoin = 'miter';
    const st = chieu(DAO_ST.x, DAO_ST.y);
    if (st.z > 0.25) this.veStBanDo(ctx, c, st.x, st.y, CAU_ST);
    const { x: px, y: py } = chieu(b.x, b.y);
    // Máy bay: vòng nhấp nháy + mũi máy bay theo hướng bay
    const t = performance.now() / 1000;
    ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 6);
    duongTron(ctx, 15, px, py);
    ctx.strokeStyle = '#ffe14d';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.translate(px, py);
    ctx.rotate(b.huong);
    ctx.scale(1.5, 1.5);
    ctx.beginPath();
    ctx.moveTo(9, 0); ctx.lineTo(2, -2); ctx.lineTo(-1, -9); ctx.lineTo(-4, -9); ctx.lineTo(-2, -2); ctx.lineTo(-7, -2);
    ctx.lineTo(-9, -5); ctx.lineTo(-10, -5); ctx.lineTo(-9, 0); ctx.lineTo(-10, 5); ctx.lineTo(-9, 5); ctx.lineTo(-7, 2);
    ctx.lineTo(-2, 2); ctx.lineTo(-4, 9); ctx.lineTo(-1, 9); ctx.lineTo(2, 2); ctx.closePath();
    ctx.fillStyle = '#ffd23f';
    ctx.strokeStyle = '#3a2400';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /** Đảo Sinh Tồn trên bản đồ nhỏ: hình thu nhỏ của đảo (cạnh `canh`), không ghi tên; đã đóng thì mờ */
  private veStBanDo(ctx: CanvasRenderingContext2D, c: Game, x: number, y: number, canh: number): void {
    ctx.save();
    ctx.globalAlpha = c.stDong ? 0.5 : 1;
    ctx.translate(x, y);
    this.sanHop(ctx, 'stBanDo', -canh / 2, -canh / 2, canh, canh, (k) => {
      k.imageSmoothingQuality = 'high';
      k.drawImage(this.veSt.layDaoTheGioi(), -canh / 2, -canh / 2, canh, canh);
    });
    ctx.restore();
  }

  /** Nền cát / biển vẽ ở canvas riêng nằm dưới canvas chính, độ phân giải thấp (dprNen × điểm ảnh CSS) rồi trình duyệt phóng lên: phủ kín màn hình bằng ảnh phóng rất tốn ở độ phân giải cao, nền vốn mịn nên không mất nét */
  private veNenRieng(ctx: CanvasRenderingContext2D, c: Game, dpr: number): void {
    const { s, ox, oy } = c.phepChieu();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    // Khung nhìn nằm trọn trong vườn gà (nền cỏ che hết) thì khỏi vẽ biển / cát bên dưới.
    // Camera trong vườn bị kẹp đúng mép 0..MAP nên chỉ cho sai số làm tròn nhỏ (lề cũ 40 làm đứng sát tường vẫn vẽ thừa cả lớp đảo bên dưới cỏ)
    const cam = c.gocCamera();
    const e = 0.5;
    const trongVuon =
      -cam.x / cam.k >= -e && -cam.y / cam.k >= -e && (c.W - cam.x) / cam.k <= c.MAP + e && (c.H - cam.y) / cam.k <= c.MAP + e;
    if (c.banDoVan !== 'sa' || trongVuon || (c.dua && c.dua.pha !== 'vao')) return;
    // Vực đen là màu nền CSS của canvas (canvas.canvas-nen), không tô.
    // clip() phải nằm trong save / restore: clip không tự mất khi setTransform / clearRect, Chrome giữ cả danh sách clip
    // đã đặt và phát lại mỗi khung ⇒ thiếu restore thì danh sách dài thêm mỗi khung, FPS trên đảo tụt dần theo thời gian
    ctx.save();
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    ctx.beginPath();
    ctx.rect(0, 0, c.W, c.H);
    ctx.clip();
    ctx.translate(cam.x, cam.y);
    ctx.scale(cam.k, cam.k);
    this.veNenSa(ctx, c);
    this.veQuangNen(ctx, c);
    ctx.restore();
  }

  private veTheGioi(ctx: CanvasRenderingContext2D, c: Game): void {
    // Đảo sa mạc: biển + vòng đảo cát, vườn gà (map cỏ có tường) nằm giữa biển
    // Khung nhìn nằm trọn trong vườn gà (nền cỏ che hết) thì khỏi vẽ biển / cát bên dưới
    // Đứng trên đảo (không lên máy bay) thì không thấy vườn gà bên kia vực
    if (c.thayVuon) {
      this.veNen(ctx, c);
      this.veTuong(ctx, c);
    }
    if (c.thayThan) this.veThan(ctx, c);
    if (c.thayDao) this.veMeCung(ctx, c);
    // Đảo Sinh Tồn chỉ thấy khi có người ngồi máy bay / phi thuyền
    if (c.banDoNho) this.veDaoSt(ctx, c);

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
      } else if (v.loai === 'chay') {
        this.veChay(ctx, v, k);
      } else if (v.loai === 'no') {
        duongTron(ctx, 30 + v.t * 200);
        ctx.fillStyle = '#ff9fd0';
        ctx.globalAlpha = dongHe(1 - k) * 0.35 * dongHe(1 - k);
        ctx.fill();
        ctx.globalAlpha = dongHe(1 - k);
        ctx.strokeStyle = '#ffd6ec';
        ctx.lineWidth = 8;
        ctx.stroke();
      } else {
        duongTron(ctx, 8 + v.t * 50);
        ctx.strokeStyle = '#fff8dc';
        ctx.lineWidth = 4;
        ctx.stroke();
      }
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
      if (v.loai === 'ngoc') this.veNgoc(ctx, c.SP_NGOC, v.x, v.y, v.t, v.to ?? 0.55, v.sao ?? 1);
      else if (v.loai === 'socola') this.veSocola(ctx, v);
      else this.veVatPham(ctx, v);
    }

    HN.moc('ve.vetTrungVp');
    // Gà dưới đất + nhân vật, xếp theo y
    for (const o of c.xep) {
      if (o.loai === 'ga') this.veGa(ctx, c, o.ga);
      else if (o.loai === 'td') {
        // Trang trí hiện dần theo sương mù (đảo; vườn gà khi không ai ở trong vườn)
        ctx.globalAlpha = o.td.hinh || o.td.nui ? 1 : c.doRo(o.td.x, o.td.y);
        this.veTrangTri(ctx, o.td, c.t, c.nguoi);
        ctx.globalAlpha = 1;
      }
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
        ctx.globalAlpha = c.doRo(o.tc.x, o.tc.y);
        // Tiệc có ngọc rồng (chưa nhặt): giữa vòng là viên ngọc thay cho bánh
        if (o.tc.ngoc) this.veNgoc(ctx, c.SP_NGOC, o.tc.x, o.tc.y, c.t, c.ngocTiecTo(o.tc), o.tc.ngoc);
        else this.veBanh(ctx, c, o.tc);
        ctx.globalAlpha = 1;
      } else if (o.loai === 'cong') {
        if (o.mc) {
          this.veCongMc(ctx, c);
        } else this.veCong(ctx, c, o.than ? THAN_CONG : c.cong);
      }
      else if (o.loai === 'quai') {
        ctx.globalAlpha = c.doRo(o.q.x, o.q.y);
        this.veQuai(ctx, c, o.q);
        ctx.globalAlpha = 1;
      }
      else if (o.loai === 'ba') this.veBa(ctx, c, o.ba);
      else if (o.loai === 'conbu') this.veConBu(ctx, c, o.cb);
      else if (o.loai === 'conGia') this.veConGia(ctx, c, o.cg);
      else if (o.loai === 'rongDa') this.veTuongRong(ctx, c, o.i);
      else if (o.loai === 'mb') this.veMayBay(ctx, c.mbView, c.SP_MB, true);
      else if (o.loai === 'pt') this.veMayBay(ctx, c.ptView, c.SP_PT, false);
      else this.veNhanVat(ctx, c, o.p);
    }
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
    for (const g of c.tuongView) this.veMauTuong(ctx, c, g);
    for (const ce of c.cellView) {
      ctx.globalAlpha = c.doRo(ce.x, ce.y);
      this.veMauCell(ctx, c, ce);
      ctx.globalAlpha = 1;
    }
    // Thanh máu con của Super Bư (lượt riêng sau mọi vật)
    for (const cb of c.conBuView) {
      if (cb.chet !== undefined) continue;
      const t = c.conBuThanh(cb);
      this.veThanhNv(ctx, t.x, t.y, t.mau);
    }
    // Thanh máu Mabu / Zinbu con của Super Bư giả (giống hệt người thật); đang là mây thì không có
    for (const cg of c.conGiaView) {
      if (cg.chet !== undefined || cg.nv.laMay) continue;
      const t = c.conGiaThanh(cg);
      ctx.globalAlpha = c.conGiaRo(cg);
      this.veThanhNv(ctx, t.x, t.y, t.mau);
      ctx.globalAlpha = 1;
    }
    // Thanh máu Frieza (lượt riêng sau mọi vật): thanh xanh không số; Frieza đỏ thì chữ "BẤT TỬ - VÔ ĐỊCH"
    const veMauFz = () => { if (c.fzView && !c.frieza.chet) this.veMauFrieza(ctx, c); };
    veMauFz();
    c.fzPhu(veMauFz);
    // Thanh máu bóng ma Goku (lượt riêng sau mọi vật để không bị che)
    const veMauGy = () => {
      if (!c.gyView || c.ginyu.chet) return;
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
        const gr = ctx.createRadialGradient(vt.x, vt.y, 0, vt.x, vt.y, 52);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.35, '#fff3a8');
        gr.addColorStop(0.75, 'rgba(255,190,40,0.9)');
        gr.addColorStop(1, 'rgba(255,150,0,0)');
        ctx.fillStyle = gr;
        duongTron(ctx, 52, vt.x, vt.y);
        ctx.fill();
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
      this.sang(ctx, mauDan);
      duongTron(ctx, 30, vt.x, vt.y);
      ctx.fillStyle = mauDan;
      ctx.fill();
      ctx.strokeStyle = c.nguoi[d.p].mau;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // Lông bay
    const P = duong();
    for (const l of c.longView) {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(rad(l.xoay));
      ctx.globalAlpha = dongHe(1 - l.t / 1.3);
      ctx.fillStyle = l.mau;
      ctx.fill(P.long);
      ctx.strokeStyle = 'rgba(0,0,0,0.19)';
      ctx.lineWidth = 1;
      ctx.stroke(P.long);
      ctx.restore();
    }

    // Chữ bay (vẽ sẵn thành ảnh, dùng lại: chuSan)
    for (const t of c.chuView) {
      ctx.globalAlpha = dongHe(1 - t.t);
      this.chuSan(ctx, t.text, 28, t.mau, '#fff', 4, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  // Cháy nổ: quầng lửa (trắng vàng → cam → đỏ sẫm) nở ra, tia lửa bắn toả ra và khói đen mờ dần. Gốc toạ độ đã ở tâm vụ nổ; k = 0..1 tiến độ
  private veChay(ctx: CanvasRenderingContext2D, v: { id: number; t: number; co?: number }, k: number): void {
    const co = v.co ?? 1;
    const a = dongHe(1 - k);
    const R = (40 + k * 190) * co;
    const lua = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    lua.addColorStop(0, `rgba(255,252,210,${a})`);
    lua.addColorStop(0.3, `rgba(255,190,50,${a * 0.9})`);
    lua.addColorStop(0.65, `rgba(235,80,25,${a * 0.6})`);
    lua.addColorStop(1, 'rgba(90,25,10,0)');
    ctx.globalAlpha = 1;
    duongTron(ctx, R);
    ctx.fillStyle = lua;
    ctx.fill();
    // Khói
    duongTron(ctx, R * 0.7, 0, -R * 0.4 * k);
    ctx.fillStyle = `rgba(40,30,28,${a * 0.25})`;
    ctx.fill();
    // Tia lửa (hướng cố định theo id vụ nổ)
    ctx.lineCap = 'round';
    ctx.lineWidth = 6 * co * a + 1;
    for (let i = 0; i < 10; i++) {
      const g = ((v.id * 37 + i * 36) % 360) * (Math.PI / 180);
      const r0 = R * (0.55 + 0.25 * ((i * 7) % 3) / 2);
      const r1 = r0 + 30 * co * (1 - k * 0.5);
      ctx.strokeStyle = i % 2 ? `rgba(255,220,90,${a})` : `rgba(255,120,40,${a})`;
      ctx.beginPath();
      ctx.moveTo(Math.cos(g) * r0, Math.sin(g) * r0 * 0.8);
      ctx.lineTo(Math.cos(g) * r1, Math.sin(g) * r1 * 0.8);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
  }

  // Thanh socola: nền nâu, ô vuông, bóng sáng; nảy nhẹ trên đất
  private veSocola(ctx: CanvasRenderingContext2D, v: { x: number; y: number; t: number }): void {
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.globalAlpha = v.t > 37 && (v.t * 6) % 1 < 0.5 ? 0.35 : 1;
    duongElip(ctx, 28, 8);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fill();
    duongTron(ctx, 42, 0, -28);
    ctx.fillStyle = `rgba(201,138,75,${0.12 + 0.08 * ((v.t * 4) % 1)})`;
    ctx.fill();
    const tri = (v.t * 4) % 2 < 1 ? (v.t * 4) % 1 : 1 - ((v.t * 4) % 1);
    ctx.translate(0, -30 - 5 * tri);
    ctx.rotate(rad(-8));
    tronCD(ctx, -24, -16, 48, 32, 5);
    ctx.fillStyle = '#6b3a1e';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Ô vuông
    ctx.strokeStyle = '#4a2610';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const x of [-8, 8]) { ctx.moveTo(x, -16); ctx.lineTo(x, 16); }
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.stroke();
    // Bóng sáng
    ctx.fillStyle = 'rgba(255,230,200,0.5)';
    tronCD(ctx, -20, -13, 10, 5, 2);
    ctx.fill();
    ctx.restore();
  }

  // Hạt đậu thần: hạt đậu xanh to bằng nửa viên ngọc rồng (ngọc vẽ ~140px, đậu dài ~70px), nảy nhẹ, có vầng sáng xanh lá
  private veDau(ctx: CanvasRenderingContext2D, v: { x: number; y: number; t: number }): void {
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.globalAlpha = v.t > 37 && (v.t * 6) % 1 < 0.5 ? 0.35 : 1;
    duongElip(ctx, 34, 9);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fill();
    duongTron(ctx, 55, 0, -34);
    ctx.fillStyle = `rgba(123,224,74,${0.14 + 0.08 * ((v.t * 4) % 1)})`;
    ctx.fill();
    const tri = (v.t * 3) % 2 < 1 ? (v.t * 3) % 1 : 1 - ((v.t * 3) % 1);
    ctx.translate(0, -34 - 6 * tri);
    ctx.rotate(-0.5);
    duongElip(ctx, 36, 21);
    ctx.fillStyle = '#6fcf3a';
    ctx.fill();
    ctx.strokeStyle = '#2f7d1e';
    ctx.lineWidth = 3;
    ctx.stroke();
    // đường lõm giữa hạt + điểm sáng
    ctx.strokeStyle = 'rgba(40,110,30,0.7)';
    ctx.beginPath();
    ctx.moveTo(-24, 2);
    ctx.quadraticCurveTo(0, 12, 24, 2);
    ctx.stroke();
    duongElip(ctx, 12, 5, -10, -9);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fill();
    ctx.restore();
  }

  // Quả táo: đỏ hồi máu, xanh hồi mana; nảy nhẹ trên đất, có vầng sáng cùng màu
  private veVatPham(ctx: CanvasRenderingContext2D, v: { x: number; y: number; t: number; loai?: 'do' | 'xanh' | 'socola' | 'ngoc' | 'dau' }): void {
    if (v.loai === 'dau') { this.veDau(ctx, v); return; }
    const xanh = v.loai === 'xanh';
    const mau = xanh ? '#2fa8ff' : '#ff3b3b';
    ctx.save();
    ctx.translate(v.x, v.y);
    ctx.globalAlpha = v.t > 37 && (v.t * 6) % 1 < 0.5 ? 0.35 : 1;
    duongElip(ctx, 24, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fill();
    duongTron(ctx, 40, 0, -30);
    ctx.fillStyle = `${xanh ? 'rgba(47,168,255,' : 'rgba(255,59,59,'}${0.12 + 0.08 * ((v.t * 4) % 1)})`;
    ctx.fill();
    const tri = (v.t * 4) % 2 < 1 ? (v.t * 4) % 1 : 1 - ((v.t * 4) % 1);
    ctx.translate(0, -26 - 5 * tri);
    // Thân táo
    duongTron(ctx, 20);
    ctx.fillStyle = mau;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Cuống và lá
    ctx.strokeStyle = '#6b3f1d';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(3, -28);
    ctx.stroke();
    duongElip(ctx, 9, 5, 11, -26);
    ctx.fillStyle = '#35d96a';
    ctx.fill();
    // Điểm sáng
    duongTron(ctx, 4.5, -8, -7);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fill();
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
      this.veSocola(ctx, { x: 0, y: 0, t: c.t % 10 });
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
      const k = 1 - dongHe((h.nang - 105) / 400);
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
    this.veXeDem(ctx, c, c.mbDemView, c.SP_MB, 105, 1.25, true, '✈', 250);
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
    // Cell giữ ngọc ngồi trên viên ngọc 2 sao: thân nâng lên trên viên ngọc
    ctx.translate(ce.x, ce.y - (c.cellNgoiNgoc(ce) ? CELL_NGOI_NANG : 0));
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
  /** Frieza (pixel art, không làm mịn) đi loanh quanh điện thờ; biến hình / dạng Golden Frieza thì vẽ sprite vàng (ảnh vẽ tay, làm mịn, quay mặt trái) */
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
    ctx.font = 'bold 13px sans-serif';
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
    ctx.font = 'bold 12px sans-serif';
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
      ctx.translate(ce.x, ce.y - (c.cellNgoiNgoc(ce) ? CELL_NGOI_NANG : 0) - CELL_THANH_CAO * k);
      ctx.scale(3, 3);
      tronCD(ctx, -34, -6, 68, 12, 6);
      ctx.fillStyle = 'rgba(13,27,18,0.75)';
      ctx.fill();
      tronCD(ctx, -31, -3, Math.min(62, Math.max(0, (62 * ce.hp) / toiDa)), 6, 3);
      ctx.fillStyle = ce.cap === SO_CAP - 1 ? '#ff4a2e' : an ? '#5fd13a' : '#ffd166';
      ctx.fill();
      const suc = ce.suc ?? 1;
      ctx.font = 'bold 15px sans-serif';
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
  // ─── Mê cung bom (phía tây đảo 1): nền ô, đường hầm, bom, lửa / nước, quái ăn thịt, vật phẩm ───

  /** Nền mê cung (chỉ các ô trong khung nhìn) và đường hầm từ đảo 1 sang; vẽ trên canvas chính ngay sau nền thần điện */
  private veMeCung(ctx: CanvasRenderingContext2D, c: Game): void {
    const cam = c.gocCamera();
    const x0 = -cam.x / cam.k, x1 = (c.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (c.H - cam.y) / cam.k;
    const H = MC_HAM;
    // Đường hầm: nền đá sẫm, hai vách đá, đuốc trên vách; cửa hầm hình vòm ở đầu phía đảo 1
    if (H.x0 < x1 && H.x1 + 400 > x0 && H.y + H.r + 200 > y0 && H.y - H.r - 300 < y1) {
      ctx.save();
      const r = H.r + 30;
      ctx.fillStyle = '#3a302b';
      ctx.fillRect(H.x0, H.y - r, H.x1 - H.x0, 2 * r);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let x = H.x0 + 60; x < H.x1; x += 240) ctx.fillRect(x, H.y - r + 20, 6, 2 * r - 40);
      // Băng chuyền: hàng mũi tên « trên nền hầm chạy về phía mê cung khi đang đẩy (c.hamDayDi), đứng yên thì mờ
      {
        const B = 240, pha = c.hamDayDi % B, w = 70, h = r * 0.55;
        const a0 = Math.max(H.x0 + 40, x0 - B), a1 = Math.min(H.x1 - 40, x1 + B);
        ctx.strokeStyle = c.hamDayBat ? 'rgba(255,210,122,0.75)' : 'rgba(255,210,122,0.2)';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let x = H.x1 - ((H.x1 - a1) - ((H.x1 - a1) % B)) - pha; x > a0; x -= B) {
          if (x > a1) continue;
          ctx.moveTo(x + w / 2, H.y - h);
          ctx.lineTo(x - w / 2, H.y);
          ctx.lineTo(x + w / 2, H.y + h);
        }
        ctx.stroke();
      }
      for (const [y, h, mat] of [[H.y - r - 150, 150, '#2a211d'], [H.y + r - 10, 70, '#241c19']] as const) {
        ctx.fillStyle = mat;
        ctx.fillRect(H.x0, y, H.x1 - H.x0, h);
        ctx.fillStyle = 'rgba(255,255,255,0.09)';
        ctx.fillRect(H.x0, y + (mat === '#2a211d' ? h - 14 : 0), H.x1 - H.x0, 14);
      }
      // Đuốc mỗi 700 đơn vị trên vách trên (quầng lửa bằng gradient)
      for (let x = H.x0 + 350; x < H.x1 - 200; x += 700) {
        if (x < x0 - 200 || x > x1 + 200) continue;
        const nhay = 1 + 0.12 * Math.sin(c.t * 9 + x);
        const g = ctx.createRadialGradient(x, H.y - r - 70, 4, x, H.y - r - 70, 90 * nhay);
        g.addColorStop(0, 'rgba(255,230,140,0.95)');
        g.addColorStop(0.4, 'rgba(255,140,40,0.6)');
        g.addColorStop(1, 'rgba(255,100,20,0)');
        ctx.fillStyle = g;
        duongTron(ctx, 90 * nhay, x, H.y - r - 70);
        ctx.fill();
        ctx.fillStyle = '#5a3a1e';
        ctx.fillRect(x - 8, H.y - r - 60, 16, 50);
      }
      // Đoạn hầm đã sập sau lưng người đi sau (c.hamCat): phủ màu vực lên cả nền đảo vẽ sẵn ở canvas nền, mép sập mờ dần
      // và lổn nhổn đá vụn rơi xuống vực
      const bo = hamBo();
      if (c.hamCat < bo) {
        const cat = c.hamCat, yt = H.y - r - 180, yd = H.y + r + SA_VACH_SAU + 60;
        ctx.fillStyle = BIEN_MAU;
        ctx.fillRect(cat, yt, bo - cat, yd - yt);
        const g = ctx.createLinearGradient(cat - 220, 0, cat, 0);
        g.addColorStop(0, BIEN_MAU + '00');
        g.addColorStop(1, BIEN_MAU);
        ctx.fillStyle = g;
        ctx.fillRect(cat - 220, yt, 220, yd - yt);
        for (let k = 0; k < 9; k++) {
          const pha = (c.t * 0.9 + k * 0.37) % 1;
          const x = cat - 40 + ((k * 73) % 200);
          const y = H.y - r + ((k * 131) % (2 * r)) + pha * pha * 420;
          ctx.globalAlpha = 1 - pha;
          ctx.fillStyle = k % 2 ? '#3a302b' : '#5a4a40';
          const w = 18 + (k % 3) * 10;
          ctx.fillRect(x - w / 2, y - w / 2, w, w);
        }
        ctx.globalAlpha = 1;
      }
      // Cửa hầm phía đảo 1: vòm đá và bảng tên
      const cx = H.x1;
      ctx.fillStyle = '#6b5d52';
      ctx.beginPath();
      ctx.moveTo(cx - 40, H.y + r + 40);
      ctx.lineTo(cx - 40, H.y - r - 120);
      ctx.arc(cx + 80, H.y - r - 120, 120, Math.PI, 0);
      ctx.lineTo(cx + 200, H.y + r + 40);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#120c0a';
      ctx.beginPath();
      ctx.moveTo(cx, H.y + r);
      ctx.lineTo(cx, H.y - r - 60);
      ctx.arc(cx + 80, H.y - r - 60, 80, Math.PI, 0);
      ctx.lineTo(cx + 160, H.y + r);
      ctx.closePath();
      ctx.fill();
      ctx.font = `900 64px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#2a1a10';
      ctx.fillStyle = '#ffd27a';
      ctx.strokeText(`💣 ${MC_TEN.toUpperCase()}`, cx + 80, H.y - r - 270);
      ctx.fillText(`💣 ${MC_TEN.toUpperCase()}`, cx + 80, H.y - r - 270);
      ctx.restore();
    }
    if (MC.x1 + 120 < x0 || MC.x0 - 120 > x1 || MC.y1 + 120 < y0 || MC.y0 - 200 > y1) return;
    ctx.save();
    // Tường gạch bao quanh (chỉ để đẹp, nằm trên vực), chừa cửa vào ở mép đông
    ctx.fillStyle = '#7a3a26';
    const T = 110;
    ctx.fillRect(MC.x0 - T, MC.y0 - T * 1.6, MC.w + 2 * T, T * 1.6);
    ctx.fillRect(MC.x0 - T, MC.y1, MC.w + 2 * T, T);
    // Tường tây chừa lối ra (góc dưới trái, cổng xanh tới núi đá); tường đông chừa cửa vào (góc trên phải, đường hầm)
    ctx.fillRect(MC.x0 - T, MC.y0, T, O_RA_MC.j * MC_O);
    if (H.y - H.r - 30 > MC.y0) ctx.fillRect(MC.x1, MC.y0, T, H.y - H.r - 30 - MC.y0);
    ctx.fillRect(MC.x1, H.y + H.r + 30, T, MC.y1 - H.y - H.r - 30);
    const i0 = Math.max(0, Math.floor((x0 - MC.x0) / MC_O) - 1), i1 = Math.min(MC_COT - 1, Math.floor((x1 - MC.x0) / MC_O) + 1);
    const j0 = Math.max(0, Math.floor((y0 - MC.y0) / MC_O) - 1), j1 = Math.min(MC_HANG - 1, Math.floor((y1 - MC.y0) / MC_O) + 1);
    // Mỗi loại ô dựng sẵn thành ảnh (bậc √2 của tỉ lệ phóng) rồi dán: cả mê cung ~250 ô vẽ vector mỗi khung rất tốn
    const m = ctx.getTransform();
    const sc = Math.min(1, 2 ** (Math.ceil(Math.log2(hyp(m.a, m.b)) * 2) / 2));
    if (sc !== this.oMcTl) { this.oMcTl = sc; this.oMcAnh.clear(); }
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const k = mcO[j]![i]!;
        const loai = k === '#' || k === 'w' || k === '?' || k === 'H' ? k : '.';
        const le = (i + j) % 2 === 1;
        const khoa = `${loai}${le ? 1 : 0}`;
        let anh = this.oMcAnh.get(khoa);
        if (!anh) {
          anh = document.createElement('canvas');
          anh.width = Math.ceil((MC_O + 2 * O_MC_LE_X) * sc);
          anh.height = Math.ceil((MC_O + O_MC_LE_TREN) * sc);
          const x = anh.getContext('2d')!;
          x.scale(anh.width / (MC_O + 2 * O_MC_LE_X), anh.height / (MC_O + O_MC_LE_TREN));
          x.translate(O_MC_LE_X, O_MC_LE_TREN);
          this.veOMc(x, loai, le);
          this.oMcAnh.set(khoa, anh);
        }
        ctx.drawImage(anh, MC.x0 + i * MC_O - O_MC_LE_X, MC.y0 + j * MC_O - O_MC_LE_TREN, MC_O + 2 * O_MC_LE_X, MC_O + O_MC_LE_TREN);
      }
    }
    ctx.restore();
  }

  /** Một ô mê cung (nền ô bàn cờ + gạch / thùng gỗ / ô bí ẩn / hang) vẽ vector, góc trên trái ô ở gốc toạ độ; gạch nhô lên trên ô 40 */
  private veOMc(ctx: CanvasRenderingContext2D, k: string, le: boolean): void {
    const O = MC_O;
    ctx.fillStyle = le ? '#5b524a' : '#544b44';
    ctx.fillRect(0, 0, O, O);
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, O - 6, O - 6);
    if (k === '#') {
      // Gạch: khối nổi có mặt trước sẫm, mạch vữa so le
      ctx.fillStyle = '#7a3a26';
      ctx.fillRect(0, O - 60, O, 60);
      ctx.fillStyle = '#a6533a';
      ctx.fillRect(0, -40, O, O - 20);
      ctx.fillStyle = '#5a2e1c';
      for (let h = 0; h < 4; h++) {
        const y = -40 + h * ((O - 20) / 4);
        ctx.fillRect(0, y, O, 8);
        const lech = h % 2 ? O / 4 : 0;
        for (let x = lech; x < O; x += O / 2) ctx.fillRect(x, y, 8, (O - 20) / 4);
      }
    } else if (k === 'w' || k === '?') {
      const m = 34;
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(m, O - m - 10, O - 2 * m, 30);
      tronCD(ctx, m, m - 20, O - 2 * m, O - 2 * m, k === '?' ? 40 : 14);
      ctx.fillStyle = k === '?' ? '#f1c232' : '#c98a45';
      ctx.fill();
      ctx.lineWidth = 18;
      ctx.strokeStyle = k === '?' ? '#a87a0c' : '#7a4a1f';
      ctx.stroke();
      if (k === 'w') {
        ctx.beginPath();
        ctx.moveTo(m + 10, m - 10);
        ctx.lineTo(O - m - 10, O - m - 30);
        ctx.moveTo(O - m - 10, m - 10);
        ctx.lineTo(m + 10, O - m - 30);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#6b4a00';
        ctx.font = `900 200px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', O / 2, O / 2 - 10);
      }
    } else if (k === 'H') {
      const g = ctx.createRadialGradient(O / 2, O / 2, 10, O / 2, O / 2, O * 0.46);
      g.addColorStop(0, '#0d0a08');
      g.addColorStop(0.6, '#2a1f17');
      g.addColorStop(1, '#5b4636');
      ctx.fillStyle = g;
      duongElip(ctx, O * 0.44, O * 0.36, O / 2, O / 2);
      ctx.fill();
      ctx.strokeStyle = '#24180f';
      ctx.lineWidth = 12;
      ctx.stroke();
    }
  }

  /** Lối ra mê cung bom (ô O_RA_MC): cổng xoáy màu xanh lá vừa một ô (gradient, không dùng shadowBlur) */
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
    // Mặt cổng: elip đứng, xanh sáng ở giữa, viền xanh đậm
    const rx = 110, ry = 150, cy = -40;
    const g = ctx.createRadialGradient(0, cy, 6, 0, cy, ry);
    g.addColorStop(0, '#eaffd8');
    g.addColorStop(0.35, '#7dff8a');
    g.addColorStop(0.75, '#22c55e');
    g.addColorStop(1, '#0f7a37');
    ctx.fillStyle = g;
    duongElip(ctx, rx, ry, 0, cy);
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#14532d';
    ctx.stroke();
    // Vệt xoáy quay
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const a = c.t * 3 + (k * TAU) / 3;
      ctx.strokeStyle = k % 2 ? 'rgba(255,255,255,0.75)' : 'rgba(190,255,170,0.85)';
      ctx.beginPath();
      ctx.ellipse(0, cy, rx * (0.75 - k * 0.18), ry * (0.75 - k * 0.18), 0, a, a + Math.PI * 1.1);
      ctx.stroke();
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
      ctx.scale(0.75 * (ba.lat ? -1 : 1), 0.75);
      this.sprite(ctx, SP_BOM, LOAI_BOM.indexOf(ba.loai), false, true);
    }
    ctx.restore();
  }

  /** Biểu tượng bom (dùng cho nút trên thanh đen, bom trên map): gốc ở tâm quả bom, bán kính 10; có ảnh bom thì vẽ sprite */
  private bieuTuongBom(ctx: CanvasRenderingContext2D, loai: LoaiBom): void {
    if (this.nguon(SP_BOM.atlas, null)) {
      ctx.save();
      ctx.scale(0.2, 0.2);
      this.sprite(ctx, SP_BOM, LOAI_BOM.indexOf(loai), false, true);
      ctx.restore();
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

  /** Kim châm (cứu người sặc nước) / xô nước (cứu người bốc cháy); gốc ở tâm, cỡ khoảng 24 đơn vị */
  private veDoCuu(ctx: CanvasRenderingContext2D, loai: DoCuuMc): void {
    ctx.save();
    ctx.lineJoin = 'round';
    if (loai === 'kim') {
      // Kim châm: thân kim bạc dài, đầu ghim tròn đỏ
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = '#4a5866';
      ctx.lineWidth = 1.2;
      ctx.fillStyle = '#e8eef3';
      ctx.beginPath();
      ctx.moveTo(-1.6, -6); ctx.lineTo(1.6, -6); ctx.lineTo(0, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e0412f';
      duongTron(ctx, 5, 0, -9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      duongTron(ctx, 1.6, -1.6, -10.5);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#4a5866';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -4, 7, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#7ab7e8';
      ctx.strokeStyle = '#24578a';
      ctx.beginPath();
      ctx.moveTo(-8, -4);
      ctx.lineTo(8, -4);
      ctx.lineTo(6, 9);
      ctx.lineTo(-6, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3d8fe0';
      duongElip(ctx, 8, 2.4, 0, -4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Vật phẩm rơi từ ô bí ẩn: xô nước, kim châm, mạng (trái tim), túi bom; gốc ở tâm, cỡ khoảng 24 đơn vị */
  private veVpMc(ctx: CanvasRenderingContext2D, loai: LoaiVpMc): void {
    if (loai === 'tui') {
      // Túi bom: 3 quả bom (lửa, nước, nổ) chụm lại
      for (const [k, x, y] of [[0, -9, 5], [1, 9, 5], [2, 0, -6]] as const) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(0.8, 0.8);
        this.bieuTuongBom(ctx, LOAI_BOM[k]!);
        ctx.restore();
      }
      return;
    }
    if (loai !== 'mang') { this.veDoCuu(ctx, loai); return; }
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.4;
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
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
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
      // Vụ nổ (sprite): bùng to dần rồi tan thành khói trong LUA_T giây
      const ds = NO_KHUNG[f.loai];
      const k = ds[Math.min(ds.length - 1, Math.floor((1 - f.con / LUA_T) * ds.length))]!;
      ctx.globalAlpha = dongHe(f.con / (LUA_T * 0.3));
      ctx.translate(t.x, t.y - 20);
      ctx.scale(2, 2);
      this.sprite(ctx, SP_BOM, k, false, true);
      ctx.restore();
    }
  }

  /** Trên đầu nhân vật trong mê cung: mức nạp bom (4 chấm), đồ đang cầm, mạng dự phòng, và trạng thái bốc cháy / bong bóng kèm thanh đếm ngược;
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
    // Mạng dự phòng: trái tim nhỏ bên trái đầu
    for (let k = 0; k < s.mang; k++) {
      ctx.save();
      ctx.translate(cx - 170, ny - 400 + k * 120);
      ctx.scale(5, 5);
      this.veVpMc(ctx, 'mang');
      ctx.restore();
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
   * Tượng rồng đá trên đảo Cell đỏ (6 tượng, mỗi tượng một màu theo RONG): bệ đá + rồng cuộn mình ngẩng đầu. Có người nhập thì phát sáng
   * màu người chơi (P1 xanh, P2 đỏ), lúc bay sang map đua thì rồng bay vút lên; đường đua đã đóng (đã lấy ngọc 6 sao) thì xám, nứt.
   * Bị người nhập phá vỡ thì chỉ còn bệ nứt + đá vụn, rồng mờ và số giây đếm ngược tới lúc mọc lại.
   */
  private veTuongRong(ctx: CanvasRenderingContext2D, c: Game, i: number): void {
    const tg = TUONG_RONG[i]!, dl = RONG[i]!;
    const p = c.nhapRong.indexOf(i);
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
    const vo = c.tuongVo[i]!;
    if (vo > 0) {
      ctx.strokeStyle = '#3a342c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-50, -92); ctx.lineTo(-30, -70); ctx.lineTo(-48, -48); ctx.lineTo(-34, 0);
      ctx.moveTo(62, -88); ctx.lineTo(44, -62); ctx.lineTo(60, -44);
      ctx.stroke();
      // Đá vụn: [x, y, cỡ]
      for (const [x, y, r] of [[-70, -76, 20], [-22, -68, 28], [30, -80, 22], [72, -66, 16], [-128, 6, 18], [126, 12, 22], [-86, 26, 12], [70, 28, 14]] as const) {
        ctx.fillStyle = '#6f695f';
        ctx.beginPath();
        ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.6, y - r * 0.9); ctx.lineTo(x + r * 0.3, y - r * 1.1); ctx.lineTo(x + r, y - r * 0.3); ctx.lineTo(x + r * 0.7, y + r * 0.2);
        ctx.fill();
        ctx.fillStyle = dl.mau;
        ctx.beginPath();
        ctx.moveTo(x - r * 0.6, y - r * 0.9); ctx.lineTo(x + r * 0.3, y - r * 1.1); ctx.lineTo(x + r * 0.1, y - r * 0.45);
        ctx.fill();
      }
      ctx.save();
      ctx.globalAlpha = 0.3 + 0.1 * Math.sin(c.t * 4);
      ctx.translate(0, -150);
      ctx.scale(1.3, 1.3);
      this.sprite(ctx, SP_RONG, (dong ? RONG_HANG_DA : i) * SP_RONG.cot + RONG_KHUNG.thang[0]!, false, true);
      ctx.restore();
      this.chuSan(ctx, `🐉 ${Math.ceil(vo)}`, 56, '#ffd23f', 'rgba(0,0,0,0.8)', 9, 0, -290);
      ctx.restore();
      return;
    }
    // Rồng (sprite SP_RONG, màu theo từng con; đường đua đã đóng thì hàng đá xám) đậu trên bệ, đầu hướng lên;
    // có người nhập thì vỗ cánh, lúc sang map đua vỗ cánh nhanh rồi vút lên
    ctx.translate(0, -150 - bay * bay * 900);
    if (p >= 0) {
      ctx.shadowColor = MAU_NGUOI[p]!;
      ctx.shadowBlur = (24 + 10 * Math.sin(c.t * 6)) * ctx.getTransform().a;
    }
    const ds = bay > 0 ? RONG_KHUNG.vo : RONG_KHUNG.thang;
    const k = p >= 0 ? ds[Math.floor(c.t * (bay > 0 ? 12 : 4) + i) % ds.length]! : RONG_KHUNG.thang[0]!;
    ctx.save();
    ctx.scale(1.3, 1.3);
    this.sprite(ctx, SP_RONG, (dong ? RONG_HANG_DA : i) * SP_RONG.cot + k, false, true);
    ctx.restore();
    ctx.shadowBlur = 0;
    if (dong) {
      ctx.strokeStyle = '#3a3a3a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-20, 40); ctx.lineTo(10, -10); ctx.lineTo(-10, -50); ctx.lineTo(25, -90);
      ctx.stroke();
    }
    ctx.restore();
  }

  private veThan(ctx: CanvasRenderingContext2D, c: Game): void {
    const cam = c.gocCamera();
    const x0 = -cam.x / cam.k, x1 = (c.W - cam.x) / cam.k, y0 = -cam.y / cam.k, y1 = (c.H - cam.y) / cam.k;
    if (THAN.x1 < x0 || THAN.x0 > x1 || THAN.y1 + SA_VACH_SAU < y0 || THAN.y0 > y1) return;
    const img = this.lay(THAN_ANH);
    if (!this.thanVien) {
      const p = new Path2D();
      THAN_DA_GIAC.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
      p.closePath();
      this.thanVien = p;
    }
    if (!this.mauNui) this.taoMauNui(ctx);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(0, SA_VACH_SAU);
    ctx.fillStyle = BIEN_SAU;
    ctx.fill(this.thanVien);
    ctx.translate(0, SA_VACH_CAO - SA_VACH_SAU);
    ctx.fillStyle = this.mauNui?.vach ?? '#4a2a30';
    ctx.fill(this.thanVien);
    ctx.translate(0, -SA_VACH_CAO);
    if (img) {
      ctx.drawImage(img, THAN.x0, THAN.y0, THAN.w, THAN.h);
      const vat = this.lay(THAN_VAT_ANH);
      if (vat) for (let k = 0; k < THAN_VAT_TG.length; k++) {
        const v = THAN_VAT_TG[k]!;
        if (thanVo[k] || v.x1 < x0 || v.x0 > x1 || v.y1 < y0 || v.y0 > y1) continue;
        ctx.drawImage(vat, v.ax, v.ay, v.w, v.h, v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
      }
    } else {
      ctx.fillStyle = '#d8d8d8';
      ctx.fill(this.thanVien);
    }
    ctx.restore();
  }

  // Cổng dịch chuyển giữa đảo Cell 10 con: 4 khung xoáy lặp, quầng tím nhấp nháy dưới chân (gradient, không shadowBlur)
  private veCong(ctx: CanvasRenderingContext2D, c: Game, cg: { x: number; y: number }): void {
    const { x, y } = cg;
    ctx.save();
    ctx.translate(x, y);
    ctx.save();
    ctx.scale(1, 0.3);
    const R = 260 * CONG_TO;
    const q = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    q.addColorStop(0, `rgba(120,60,200,${0.35 + 0.12 * Math.sin(c.t * 3)})`);
    q.addColorStop(1, 'rgba(80,30,160,0)');
    ctx.fillStyle = q;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.fill();
    ctx.restore();
    // Chìm chân xuống đất: dời sprite xuống CONG_CHIM rồi cắt phần dưới mặt đất (clip trong save / restore)
    // mép cắt là nửa dưới elip mặt đất (phối cảnh) chứ không phải đường thẳng
    const rx = 250 * CONG_TO, ry = 45 * CONG_TO;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-rx, 0);
    ctx.lineTo(-rx, -400 * CONG_TO);
    ctx.lineTo(rx, -400 * CONG_TO);
    ctx.lineTo(rx, 0);
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
    ctx.clip();
    ctx.scale(CONG_TO, CONG_TO);
    ctx.translate(0, CONG_CHIM);
    this.sprite(ctx, SP_CONG, Math.floor(c.t * CONG_FPS) % 4, false, true);
    ctx.restore();
    // vệt đất tối đè lên chỗ chân cắm xuống để mép cắt liền với nền
    ctx.scale(1, ry / rx);
    const b = ctx.createRadialGradient(0, 0, rx * 0.55, 0, 0, rx * 1.05);
    b.addColorStop(0, 'rgba(25,10,35,0)');
    b.addColorStop(0.7, 'rgba(25,10,35,0.45)');
    b.addColorStop(1, 'rgba(25,10,35,0)');
    ctx.fillStyle = b;
    ctx.beginPath();
    ctx.arc(0, 0, rx * 1.05, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Bánh sinh nhật giữa vòng Cell: sprite 8 khung lửa lặp, quầng sáng cam
  private veBanh(ctx: CanvasRenderingContext2D, c: Game, tc: Tiec): void {
    const BANH_TO = tc.to;
    ctx.save();
    ctx.translate(tc.x, tc.y);
    // Quầng sáng dưới đáy
    ctx.save();
    ctx.scale(1, 0.35);
    const R = 330 * BANH_TO;
    const q = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    q.addColorStop(0, `rgba(255,150,40,${0.35 + 0.1 * Math.sin(c.t * 9)})`);
    q.addColorStop(1, 'rgba(255,120,20,0)');
    ctx.fillStyle = q;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.scale(BANH_TO, BANH_TO);
    this.sprite(ctx, SP_BANH, Math.floor(c.t * BANH_FPS) % BANH_KHUNG, false, true);
    ctx.restore();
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
    const t = c.thanhTrenDau(p);
    // Mê cung bom: 1 mạng, không có thanh máu trên đầu
    if (!c.motMang(p)) this.veThanhNv(ctx, t.x, t.y, c.mauNv(p));
    // Super Bư: số giây hợp thể còn lại (to, đếm ngược) trên thanh máu
    const h = c.hopThe;
    if (h?.chu === p) this.veDemHopThe(ctx, t.x, t.y - 40, h.con);
    // Combo đang chạy (từ 3 đòn); combo đủ cao thì chưởng hồi nhanh (⚡)
    // Mê cung bom: không có chữ trên đầu (nhỏ quá, không đọc được)
    if (n.het || c.vungMc(n)) return;
    const dong: string[] = [];
    if ((n.huyet ?? 0) > 0) dong.push(`💫 BỊ ĐIỂM HUYỆT ${Math.ceil(n.huyet!)}s`);
    if ((n.socola ?? 0) > 0) dong.push(`🍫 HOÁ SOCOLA ${Math.ceil(n.socola!)}s`);
    if (n.combo >= 3) dong.push(`COMBO ${n.combo}${n.combo >= c.COMBO_GIAM_HOI ? ' ⚡' : ''}`);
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

  // ─── Thanh đen hai bên: máu, chiêu thức, nửa vòng tròn nhân vật ───

  private veThanhBen(ctx: CanvasRenderingContext2D, c: Game, p: number): void {
    const ng0 = c.nguoi[p];
    // Đang hợp thể: người bị nhập dùng chung thân Super Bư (chân dung, máu, mana của Super Bư), nút đánh mờ hẳn
    const nhap = c.biNhap(p);
    const q = nhap ? c.hopThe!.chu : p;
    const ng = c.nguoi[q];
    const tn = c.tamNv(p);
    const xt = c.xThanh(p);
    duongTron(ctx, c.R_NV, tn.x, tn.y);
    ctx.fillStyle = '#000';
    ctx.fill();
    // Đua rồng: nửa vòng tròn chỉ có con rồng người này đang cưỡi (vỗ cánh), bỏ máu / mana / nút chiêu
    if (c.dua && c.dua.pha !== 'vao') {
      // Bên trái / phải theo tượng đã nhập (tượng trái ⇒ nửa màn hình và thanh đen trái), không theo Mabu / Zinbu
      const ben = rongTheoBen(c.dua.d);
      const r = ben.length > 1 ? ben[p] : ben.find((o) => o.nguoi === p);
      if (r) {
        const ds = RONG_KHUNG.vo;
        ctx.save();
        ctx.translate(tn.x + (p === 0 ? 66 : -66), tn.y - 66);
        ctx.scale(0.52, 0.52);
        this.sprite(ctx, SP_RONG, r.ki * SP_RONG.cot + ds[Math.floor(c.t * 8) % ds.length]!, false, true);
        ctx.restore();
        // 3 skill của rồng (X · Y · B) ở chỗ nút chiêu của Mabu / Zinbu, từ dưới lên
        this.veDua.veNutSkill(ctx, r, [0, 1, 2].map((i) => ({ x: xt, y: c.H - 50 - i * 70 })), c.R_NUT * 0.8, p === 1);
        // Vật phẩm đang giữ (A) ngay trên 3 skill
        this.veDua.veNutVp(ctx, r, xt, c.H - 50 - 3 * 70, c.R_NUT * 0.8, p === 1);
        // Tim và hạng (n/6) trên nút vật phẩm
        this.veDua.veHangTim(ctx, c.dua.d, r, xt, c.H - 50 - 3 * 70 - 62);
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
    ctx.translate(0, 28);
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
        duongTron(x, c.R_NUT);
        x.fillStyle = '#0d1b12';
        x.fill();
        x.strokeStyle = dung ? ng0.mau : '#555';
        x.lineWidth = 4;
        x.stroke();
        x.shadowColor = 'transparent';
        x.shadowBlur = 0;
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
      this.veBinh(xc, 0, 0, Math.round(nl * 200) / 200, mau, false);
      xc.font = `700 15px ${FONT}`;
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

  // Bình mana hình cầu: nền tối, phần đầy dâng từ đáy lên, viền sáng
  private veBinh(ctx: CanvasRenderingContext2D, x: number, y: number, nl: number, mau: string, mo: boolean, r = 20): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = mo ? 0.4 : 1;
    duongTron(ctx, r);
    ctx.fillStyle = '#16241b';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.rect(-r * 0.8, r * 0.8 - r * 1.6 * nl, r * 1.6, r * 1.6);
    ctx.clip();
    duongTron(ctx, r * 0.8);
    ctx.fillStyle = mau;
    ctx.fill();
    ctx.restore();
    duongTron(ctx, r * 0.8);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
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
    if (c.dua && c.dua.pha !== 'vao') { ten = '🐉 Đua rồng Long Mạch'; so = 'Về đích trước nhận ngọc rồng 6 sao'; mo = false; }
    else if (c.trenMeCung) { ten = c.baSong ? BA_TEN : MC_TEN; so = c.baSong ? `🔁 ${BA_HOI_SINH - c.mc.ba.hoiSinh}${c.baCuoi() ? (c.mc.baSao && !c.mc.baSao.chet ? ' · 🧬 Có bản sao' : ` · 🧬 Bản sao sau ${Math.ceil(Math.max(0, c.mc.baSaoCho))}s`) : ''}` : null; mo = false; }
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
    const tg = c.tuongSong;
    duongTron(ctx, c.R_TUONG, c.GIUA, 0);
    ctx.fillStyle = '#000';
    ctx.fill();

    ctx.save();
    ctx.translate(c.GIUA, 2);
    ctx.globalAlpha = tg ? 1 : 0.25;
    ctx.beginPath();
    ctx.rect(-35, 0, 70, 70);
    ctx.clip();
    if (c.dua && c.dua.pha !== 'vao') {
      // Đua rồng: avatar là viên ngọc rồng 6 sao (phần thưởng)
      ctx.globalAlpha = 1;
      this.veNgoc(ctx, c.SP_NGOC, 0, 38, c.t, 0.2, 6);
    } else if (c.trenMeCung) {
      // Mê cung bom: avatar bà phù thuỷ (đã bị hạ thì khỉ đột gầm)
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

  /** Đầu ván đang bay chọn lục địa: bảng nhỏ giữa đáy map ghi lục địa ngay dưới máy bay (kèm quái ở đó) và nút hạ cánh */
  private veChonDat(ctx: CanvasRenderingContext2D, c: Game): void {
    if (c.mayBay.pha !== 'bay') return;
    const d = c.datDuoi();
    const w = 620, h = 104;
    ctx.save();
    ctx.translate(c.W / 2, c.H - 24);
    this.sanHop(ctx, `chonDat|${d?.dao ?? 'bien'}`, -w / 2, -h, w, h, (k) => {
      k.beginPath();
      k.roundRect(-w / 2 + 3, -h + 3, w - 6, h - 6, 22);
      k.fillStyle = 'rgba(8,24,44,0.82)';
      k.fill();
      k.lineWidth = 4;
      k.strokeStyle = d ? '#ffd23f' : '#7cc4ff';
      k.stroke();
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      k.font = `800 34px ${FONT}`;
      k.fillStyle = d ? '#ffd23f' : '#fff';
      k.fillText(d ? `${d.ten.toUpperCase()} · ${d.quai}` : '🌍 CHỌN LỤC ĐỊA ĐỂ CHƠI', 0, -h + 34);
      k.font = `700 24px ${FONT}`;
      k.fillStyle = '#fff';
      k.fillText(d ? 'Bấm A để hạ cánh xuống đây' : 'Lái máy bay tới lục địa muốn chơi', 0, -h + 74);
    });
    ctx.restore();
  }

  private veHud(ctx: CanvasRenderingContext2D, c: Game): void {
    if (c.chonDat) this.veChonDat(ctx, c);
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
   * quầng mềm nên không thấy khác): 5 Cell đỏ cùng đánh từ 16ms vẽ / khung còn ~8ms (đo dpr 2, 1920×1080). Quầng chạm vườn gà, thần điện,
   * mê cung / đường hầm (nền vẽ ở canvas chính, che mất canvas nền) thì vẫn vẽ ở canvas chính trong veCell().
   */
  private veQuangNen(ctx: CanvasRenderingContext2D, c: Game): void {
    for (const ce of c.cellView) {
      if (!this.coQuang(c, ce)) continue;
      const k = cellK(ce);
      const x = ce.x, y = ce.y - (c.cellNgoiNgoc(ce) ? CELL_NGOI_NANG : 0) - 32 * k, r = QUANG_R * k;
      if (x + r > 0 && y + r > 0 && x - r < c.MAP && y - r < c.MAP) continue;
      if (trongThan(x, y, r) || trongMeCung(x, y, r) || trongHam(x, y, r)) continue;
      ctx.save();
      ctx.globalAlpha = c.doRo(ce.x, ce.y);
      ctx.translate(ce.x, ce.y - (c.cellNgoiNgoc(ce) ? CELL_NGOI_NANG : 0));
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

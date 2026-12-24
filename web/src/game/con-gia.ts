import type { NhanVat } from './nhan-vat-sprite';
import type { ChuoiCombo } from './toan';

// Con của Super Bư giả (bóng ma Goku đang là bản sao Super Bư): mỗi lần bắn chưởng có CON_GIA_TI_LE cơ hội đẻ ra 1 Mabu con + 1 Zinbu con.
// Máu và sát thương = CON_GIA_GAP × Mabu / Zinbu thật; biết đủ chiêu của con thật (đấm, đá, chưởng, Mabu Biến mây, Zinbu Biến socola).
// Tồn tại tới khi Super Bư giả hết biến hình (hoặc bị hạ) hay bị đánh chết; còn con nào sống thì chưa đẻ tiếp.
// Ngoại hình, cỡ, thanh máu giống y hệt người thật để người chơi dễ nhầm.
// File này chỉ có dữ liệu; logic chạy trong Game (`capNhatConGia()`), vẽ trong ve-canvas.ts (`veConGia()`).

/** Mỗi lần Super Bư giả bắn chưởng: tỉ lệ đẻ con */
export const CON_GIA_TI_LE = 0.2;
/** Máu, sát thương mọi chiêu và tốc độ mây = CON_GIA_GAP × nhân vật thật */
export const CON_GIA_GAP = 0.6;
/** Tỉ lệ né đòn của mỗi con (người thật NE_NV = 25%) */
export const CON_GIA_NE = 0.15;
/** Xuất hiện / đi loanh quanh cách Super Bư giả chừng này; xa hơn CON_GIA_DICH thì dịch chuyển về */
export const CON_GIA_BAM = 320;
export const CON_GIA_DICH = 2800;
/** Giây giữa 2 đòn (ngẫu nhiên), hồi chưởng, hồi Biến socola */
export const CON_GIA_DANH: [number, number] = [0.5, 1];
export const CON_GIA_HOI_CHUONG = 1;
export const CON_GIA_HOI_SOCOLA = 6;
/** Mabu con chỉ biến mây khi người ở trong tầm này */
export const CON_GIA_TAM_MAY = 600;
/** Bị hạ: ngã rồi mờ dần (giây) */
export const CON_GIA_CHET_T = 1.2;
/** Điểm khi hạ một con */
export const CON_GIA_DIEM = 100;

export interface ConGia {
  id: number;
  /** 0 Mabu · 1 Zinbu */
  ki: number;
  x: number; y: number;
  hp: number; hpMax: number;
  /** Sát thương từng nhóm đòn: Đấm, Đá, chưởng, Biến mây / socola */
  sat: number[];
  nv: NhanVat;
  /** Mốc thời gian (Game.t) được ra đòn / chưởng / chiêu riêng lần sau */
  cho: number; choChuong: number; choRieng: number;
  /** Đang là mây: giây còn lại; mốc mây chạm từng người lần sau */
  may?: number;
  cham: number[];
  /** Chỗ đang đi dạo quanh Super Bư giả khi không có ai để đánh; mốc đổi chỗ */
  dx: number; dy: number; doi: number;
  /** Đang hoá socola (giây); mốc mây của Mabu chạm lần sau */
  socola?: number; chamMay?: number;
  /** Chuỗi combo người chơi đang đánh trên con này; chuỗi của con này trên từng người chơi */
  cb?: ChuoiCombo;
  cbNguoi: { cb?: ChuoiCombo }[];
  /** Độ đầy thanh máu của người thật lúc đẻ: thanh của con bắt đầu đúng mức đó (giống y hệt người thật) */
  day: number;
  /** Đã bị hạ: giây từ lúc ngã */
  chet?: number;
}

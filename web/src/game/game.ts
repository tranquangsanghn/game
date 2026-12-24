import { hyp, type ChuoiCombo } from './toan';
import type { KhungSprite } from './sprite';
import { VeCanvas } from './ve-canvas';
import { AmThanh } from './am-thanh';
import { GiuManHinh } from './giu-man-hinh';
import { NhanVat } from './nhan-vat-sprite';
import { NHAN_VAT, SUPER_BU } from './nhan-vat-du-lieu';
import { HN } from './do-hieu-nang';
import { CON_BU_SO, CON_BU_LAN, CON_BU_GAP, CON_BU_MAU_SAN, CON_BU_CHET_T, CON_BU_HOI_DE, CON_BU_TO, CON_BU_TOC, CON_BU_BAM, CON_BU_BAM_MIN, CON_BU_BAM_MAX, CON_BU_DOI, CON_BU_DAO, CON_BU_XA, CON_BU_DICH, CON_BU_TAM, CON_BU_TAM_DAM, CON_BU_TAM_CHUONG, CON_BU_HOI_DON, CON_BU_HOI_CHUONG, CON_BU_TI_LE_MA, type ConBu } from './con-bu';
import { MC, MC_COT, MC_HANG, MC_HAM, MC_O, datLaiMeCung, hamBo, oCua, oTrongVao, oCung, oTuongMc, oMc, tamO, trongHam, trongMeCung, mcO } from './ban-do';
import { datTai, KY_QUAN, LUC_DIA, sauVung, THAM_THUC, TREN_BIEN, UC } from './trai-dat';
import { HINH_TD, type TenHinh } from './trai-dat-hinh';
import { taoMeCung, O_RA_MC, MC_TO_NV, HAM_SAP_SAU, HAM_SAP_TOC, HAM_DAY_T, MC_HA_Y, MC_TO_ZINBU, MC_ZOOM_HE, MC_CAM_LE, MC_CAM_TREN, MC_BUOC_LAP, MC_XONG_CHO, LOAI_BOM, HANG_MC, O_NGOC_MC, MC_NGOC_SAO, BOM_MUC, BOM_NAP_BUOC, bayBom, ngoiNgauNhien, tamNgauNhien, ngoiBom, BOM_NO_BK, BOM_NO_SAT, LUA_T, TRANG_CHAY, TRANG_BONG, CUU_MC_BK, GUC_MC_T, VP_MC_BK, DO_MC_HOI, O_BI_AN_HOI, MC_DO_THEM, MC_BOM_THEM, MC_HET_BOM_HOI, MANG_TOI_DA, BAY_BAY, BAY_TAM, QUAI_CACH, QUAI_TOI_DA, QUAI_HANG_TONG, QUAI_TONG_TOI_DA, QUAI_CHAM, QUAI_SAT, QUAI_HOI, QUAI_RA, QUAI_DL, LOAI_QUAI, QUAI_TIA_SAT, QUAI_TIA_T, QUAI_CHET_T, SP_QUAI, type LoaiQuai, type TiaMc, TI_LE_O_BI_AN, SP_BOM, SP_BA, BA_PHA, BA_NEM_CACH, BA_TAM, BA_BOM_BAY, BA_DIEM, BA_CHET_T, BA_HP, BA_HOI_SINH, BA_HOI_T, BA_HOI_TANG, BA_CUOI_BK, BA_CUOI_TOC, BA_CUOI_NEM, BA_TOC, BA_GAN, BA_BAY_CAO, BA_TAY, BA_TO, BA_SANG, BA_SAO_CHO, BA_SAO_TOC, BA_SAO_NEM, taoBa, type BaMc, type BomMc, type LoaiBom, type LuaMc, type QuaiMc, type VpMc, type DoMc, type TrangThaiMc } from './me-cung';
import { buocToi, chuanBiSaMac, daoCua, diemTrenDao, doSau, raKhoiChanThan, raKhoiMeCung, trongNui, trongThan, trongVuon, trongVongDao, veDat, DAO, NUI, NUI_KHUNG, SO_DAO, TG, THAN, THAN_CONG, THAN_VAT_TG, thanVo, TUONG_RONG, DAO_ST, trongVungSt, type LoaiBanDo } from './ban-do';
import { DuaRong, RONG, type NhapDua } from './dua-rong';
import { SP_RONG } from './ve-dua-rong';
import { SinhTon, type NhapSt } from './sinh-ton';
import { SO_CAP, CELL_SO_DAO, CELL_DO_NHANH, CELL_NAP_GAP, cellK, CELL_TU, CELL_TU_TAM, leCell, CELL_BK, CELL_KHUNG, CELL_CHAM, CELL_CHET_T, CELL_DANH_T, CELL_DIEM, CELL_HOI, CELL_HP, CELL_NHAY_T, CELL_SAT, CELL_TEN, cellTo, CELL_TOC, SP_CELL, taoCell, CELL_CHUONG_SAT, CELL_CHUONG_HOI, CELL_CHUONG_TAM, CELL_CHUONG_RONG, CELL_DICH_XA, CELL_DICH_HOI, CELL_DICH_DAN, CELL_GIAP, CELL_PHA_GIAP, CELL_SOCOLA_T, CELL_SOCOLA_MAY, CELL_NE, CELL_TACH_SO, CELL_COMBO_CHUONG, CELL_COMBO_CUA, CELL_DO_COMBO, CELL_MB_TAM, CELL_MB_CHUONG_TAM, CELL_MB_NHIN, MUC_MB, CELL_VONG_LE, CELL_THUA_NHIP, CELL_THUA_LE, CELL_THUA_XA, CELL_NGOI_DAO, CELL_NGOI_NGOC_TO, choNgoiCell, CELL_DAU_SAT, CELL_DAU_SUC, CELL_AN_TAM, CELL_AN_TRON, CELL_AN_GAP, CELL_AN_DICH_HOI, CELL_AN_TOC, CELL_HOI_DUOI, CELL_AN_DAN_T, CELL_AN_DAN_CHO, CELL_AN_DAN_TL, CELL_AN_DAN_HUT, CELL_DO_TANG, CELL_DO_TANG_CHO, CELL_SAT_TANG, CELL_DO_SAT_NHIP, CELL_SAT_NHIP, cellHpMax, CELL_HOI_DICH, type Cell } from './cell';
import { taoTiec, NGOC_TIEC_SAO, CHUONG_LOAI, TIEC_BIEN, TIEC_AURA, TIEC_PHONG, TIEC_KHUNG, SP_CELL_TIEC, TIEC_TOC, viTriVong, TIEC_BAN_CACH, TIEC_CHUONG_T, SP_CONG, CONG_TO, viTriCong, type ChuongTiec, type Tiec } from './tiec';
import { taoFrieza, capNhatFrieza, fzDo, fzVang, fzVangChien, fzTrang, fzBietHuyet, FZ_DO_HUT, FZ_HUYET_TI_LE, FZ_HUYET_T, FZ_DO_HUYET_T, FZ_DO_MOC, FZ_DO_T, LOC_FZ_DO, fzVeDuong, fzVeThan, fzGap, fzMauGap, fzSatDam, fzSatChuong, fzToc, fzTocDanh, fzNap, fzTamChuong, FZ_COMBO, FZ_COMBO_VANG, fzHpMax, fzHpGoc, SP_FRIEZA, SP_FRIEZA_VANG, FZ_VANG_TO, FZ_HP, FZ_COMBO_CUA, FZ_TOC_DANH, FZ_HOI, FZ_CHUONG_HOI, FZ_HOI_MAU, FZ_HOI_CHO, FZ_HOI_DUOI, FZ_HOI_TREN, FZ_HOI_LAN, FZ_TRON_DUOI, FZ_TRON_LAN, FZ_AN_DAU, FZ_AN_TAO, FZ_AN_GAP, FZ_AN_BK, FZ_CAY_TAM, FZ_GIAP, FZ_MISS, FZ_MISS_VANG, FZ_CHAM, FZ_CHUONG_XA, FZ_CHUONG_NAP, FZ_BK, FZ_TAM_CAO, FZ_TAM_CAO_VANG, FZ_DIEM, FZ_NGOC_SAO, FZ_CHET_T, FZ_DANH_T, type Frieza } from './frieza';
import { CON_GIA_TI_LE, CON_GIA_GAP, CON_GIA_NE, CON_GIA_BAM, CON_GIA_DICH, CON_GIA_DANH, CON_GIA_HOI_CHUONG, CON_GIA_HOI_SOCOLA, CON_GIA_TAM_MAY, CON_GIA_CHET_T, CON_GIA_DIEM, type ConGia } from './con-gia';
import { taoGinyu, SP_GINYU, GY_KHUNG, GY_BK, GY_TAM_CAO, GY_TOC, GY_NUI_LE, GY_LAO_TOC, GY_LAO_CHAM, GY_CHET_T, GY_SOCOLA_T, GY_DIEM, GY_TEN, GY_KHIEU_T, GY_LAO_QUANG, GY_NGHI_T, GY_SAO_T, GY_SAO_TI_LE, GY_SAO_TI_LE_DAU, GY_SAO_SAT, GY_SB_NE_HUONG, GY_NHAP_MAU, GY_NHAP_SAT, GY_NHAP_TOI_DA, GY_SAO_DANH, GY_CHUONG_HOI, GY_SAT_GAN, GY_HOP_T, GY_HOP_GAN, GY_HOP_CHO, GY_HOP_TOC, GY_HOP_GAP, GY_HOP_HOI, GY_SOLO_CHO, GY_TRIEU_NHIP, GY_TRIEU_T, GY_SAO_TAM, GY_NGOC_SAO, GY_HOI_SINH, GY_HOI_NE, GY_HOI_MAU, GY_HP_GOC, type Ginyu } from './ginyu';
import { GA_DEN, GA_DO, GA_TRANG, GA_TUONG, KHUNG_BAY, KHUNG_CHAY, KHUNG_CHET, KHUNG_DUNG } from './ga-du-lieu';

export type ManChoi = 'start' | 'play' | 'pause' | 'over';
export type Trum = 'cell' | 'fz' | 'gy' | 'vua' | 'cellCon';
// hen = gà trắng (đi bộ) · rooster = gà đỏ (đi nhanh, nhảy) · flyer = gà đen (bay, thả trứng)
// boss = gà tướng (to gấp 5 lần, đủ 3 màu, nhiều máu)
type LoaiGa = 'hen' | 'rooster' | 'flyer' | 'boss';

export interface Ga {
  id: number; loai: LoaiGa; x: number; y: number; h: number; h0: number;
  vx: number; vy: number; phase: number; doiHuong: number;
  chet: boolean; tChet: number;
  lat: boolean; hp: number; nhay: number; chamMay?: number; choDanh?: number;
  // Gà con / gà tướng vừa mổ: đếm ngược hiệu ứng mổ; kieuMo của gà tướng luân phiên 0 mổ · 1 đá
  mo?: number; kieuMo?: number;
  // Riêng gà tướng: đếm ngược tới lượt đẻ trứng kế tiếp
  de?: number;
  // Riêng gà tướng: lần hồi sinh (0 = lần đầu), chiêu lao / bay đang dùng, thời gian hồi từng chiêu, màu đang đổi
  // Thời gian dồn lại khi gà ở xa / ngoài màn hình được cập nhật thưa (gaThua())
  dtThua?: number;
  /** Phút 15 (GA_TRUY_T): gà đang bay thẳng đi truy sát Mabu / Zinbu (qua vực / tường vườn, gaBayTruy()) */
  truyBay?: boolean;
  daDe?: boolean; choChieu?: number; nghiChung?: number; soHo?: number;
  chieu?: ChieuTuong | null; hoiLao?: number; hoiBay?: number;
  mau?: MauTuong | null; conMau?: number; hoiMau?: number; luotMau?: number; dot?: number;
  // Gà mẹ GỐC (đánh dấu khác biệt): chỉ con này đẻ trứng, chỉ sống sót chứ không đi đánh; gà mẹ phụ (nở từ trứng đỏ) mới đi đánh. deDb = đếm ngược tới quả trứng đỏ kế tiếp
  goc?: boolean;
  // Vua gà (gà mẹ gốc) dưới TRON_MAU máu: quãng chạy trốn nhanh còn lại (px thật) và hướng; daTron = số lần đã dùng trốn chạy nhanh (tối đa TRON_LAN)
  tron?: number; tronX?: number; tronY?: number; daTron?: number;
  // Gà mẹ đang bị biến thành socola: số giây còn lại (đứng yên, không né, không đánh)
  socola?: number; comboSoc?: boolean;
  /** chuỗi combo đòn người chơi đang tính trên con gà này */
  cb?: ChuoiCombo;
  // Gà con nở từ trứng đỏ: sức mạnh (nhân máu và sát thương) và độ to (nhân kích thước)
  suc?: number; to?: number; db?: boolean;
  // Vua gà đã đẻ đủ (hết đẻ): sát thương cộng thêm (tăng VUA_DU_SAT mỗi giây, không giới hạn)
  satThem?: number;
  // Tướng gà lúc đẻ đủ: độ to tối đa được to dần tới (PHU_DU_TO_MAX × độ to lúc bắt đầu)
  toMax?: number;
  // Gà mẹ phụ: kiểu chuyên (0 Lao · 1 Bay · 2 đen · 3 vàng · 4 đỏ), cũng là màu riêng của con đó
  kieuPhu?: number;
  // Gà con bị đòn ăn (quất râu Zinbu / bắn chưởng Mabu) đang bị kéo về nhân vật p; hong = socola hồng (Mabu); an = máu / mana nhận được khi ăn
  keo?: { p: number; an: number }; hong?: boolean;
  // Thế phòng thủ: giây còn lại (đang né mọi đòn) và đếm ngược tới thế kế tiếp
  the?: number; hoiThe?: number;
  // Chiêu Gọi gà con: hồi chiêu còn lại và giây hiệu ứng đang gọi (để sáng nút)
  hoiGoi?: number; dangGoi?: number;
  // Gà mẹ gốc đã vào giai đoạn 2 (máu dưới GD2_MAU): đẻ trứng nhanh hơn
  gd2?: boolean;
  // Gà con bị Đá hất lùi: giây còn choáng (đứng yên, không đánh) và vận tốc đang bị đẩy
  choang?: number; day?: { vx: number; vy: number };
  // Gà đỏ: thời gian đã lao liên tục và giây còn khựng lại (thở dốc, nhận thêm sát thương)
  chayDo?: number; kiet?: number;
  // Gà đen: bay vòng → báo hiệu → nhào xuống → nghỉ
  nhao?: NhaoGa | null;
}
/** Chiêu nhào của gà đen: vong = bay vòng quanh nhân vật · bao = báo hiệu (vệt đỏ) · lao = nhào thẳng · nghi = nghỉ */
interface NhaoGa { pha: 'vong' | 'bao' | 'lao' | 'nghi'; t: number; ux: number; uy: number; quang: number; ang: number; huong: number; vong: number; }
type MauTuong = 'den' | 'vang' | 'do';
// Chiêu lao / bay của gà tướng: báo hiệu → chạy thẳng một đường (không đổi hướng) → nghỉ
interface ChieuTuong {
  loai: 'lao' | 'bay'; pha: 'bao' | 'chay' | 'nghi'; t: number; ux: number; uy: number; quang: number; trung: boolean[];
}
// Trứng do gà tướng đẻ: sau TRUNG_NO giây nở ra gà `loai`
export interface TrungGa {
  id: number; x: number; y: number; t: number; loai: 'hen' | 'rooster' | 'flyer';
  /** Trứng đỏ đặc biệt: to gấp TRUNG_DB_TO lần, gà mẹ gốc canh quanh nó; cứ 2s nở một gà con mạnh dần, tới 10s nở ra một gà mẹ phụ */
  db?: boolean; no?: number; me?: number;
  /** thời gian ấp trứng đỏ (giây), chốt lúc đẻ theo số tướng gà đang sống (apTrungDb) */
  ap?: number;
}
/** soc = chưởng biến socola của Zinbu · troi = chưởng tự bắn lên trời (chỉ để đẹp, không gây sát thương) */
interface Dan { id: number; p: number; /** nhóm đòn đã ra (0 Đấm · 1 Đá · 2 Chiêu đặc biệt) */ nhom?: number; /** chưởng xuyên: id các gà đã trúng trên đường bay */ da?: number[]; x0: number; y0: number; x1: number; y1: number; t: number; T: number; phu: boolean; to: boolean; sat: number; soc?: boolean; troi?: boolean; /** đòn ăn: gà con trúng thì hoá socola (hong = socola hồng của Mabu) và bị kéo về nhân vật ăn */ an?: 'soc' | 'hong'; /** chưởng của Vegeta (vẽ bằng quả chưởng sao chổi) */ vg?: boolean; /** đòn của bản sao bóng ma Goku (p = người bị sao chép, chỉ trúng nhân vật) */ gy?: boolean; /** đòn của Mabu / Zinbu con (kèm `gy`): chuỗi combo riêng của con đó trên từng người */ cbGy?: { cb?: ChuoiCombo }[]; /** chưởng của Super Bư (quả cầu vàng to) */ sb?: boolean; /** chiêu Bóng ma của Super Bư (con ma bay tới rồi nổ to) */ ma?: boolean; /** đòn của con Bư (p = người mang thân Super Bư): không hồi mana, không đổi combo của người đó, không đụng máy bay / bánh / đồng đội */ con?: boolean; /** id con Bư ra đòn này (Frieza đỏ phản đòn vào đúng con đó) */ conId?: number; /** id lần ra đòn (các đạn của cùng một lần ra đòn chung một bậc combo trên quái); thiếu thì dùng id đạn */ don?: number; }
/** Quả táo rơi từ cây đổ: đỏ = hồi máu, xanh = hồi mana */
/** socola = gà con bị biến thành socola: nhân vật ăn +SOCOLA_NV_MAU máu +SOCOLA_NV_MANA mana, gà ăn hồi SOCOLA_GA_TI_LE máu tối đa */
export interface VatPham { id: number; x: number; y: number; t: number; loai?: 'do' | 'xanh' | 'socola' | 'ngoc' | 'dau'; /** ngọc: số sao (thiếu = 1) */ sao?: number; /** ngọc: độ to khi vẽ (thiếu = 0,55) */ to?: number; /** socola: số máu = số mana nhân vật nhận khi ăn (thiếu thì SOCOLA_NV_MAU / SOCOLA_NV_MANA) */ luong?: number; /** socola: máu tối đa của con gà đã chết thành socola; gà ăn hồi SOCOLA_GA_TI_LE × số này */ hpGa?: number; /** socola: sức mạnh (nhân sát thương) Cell ăn được cộng thêm (thiếu thì `CELL_AN_SUC`) */ sucAn?: number; /** socola do Biến mây của Mabu tạo ra: SOCOLA_MAY_AN_T giây đầu quái không thấy / không ăn được, chỉ Mabu / Zinbu ăn (`quaiThaySoc()`) */ may?: boolean; /** socola: sức mạnh Mabu / Zinbu ăn được cộng thêm (Cell: `CELL_AN_SUC_NV`, gà: `GA_AN_SUC` × sức mạnh gà; ván lưu cũ thiếu mà có `sucAn` thì `CELL_AN_SUC_NV`) */ sucNv?: number; }
interface Chu { id: number; x: number; y: number; text: string; mau: string; t: number; }
interface Long { id: number; x: number; y: number; vx: number; vy: number; xoay: number; vxoay: number; t: number; mau: string; }
/** chay = cháy nổ (lửa + tia lửa); co = hệ số kích thước */
/** vg = vụ nổ chưởng của Vegeta (vẽ bằng khung nổ trong vegeta_chuong.png) */
interface Vet { id: number; x: number; y: number; t: number; loai: 'bui' | 'no' | 'chay'; co?: number; vg?: boolean; }
interface ChuyenBay { x0: number; y0: number; x1: number; y1: number; t: number; T: number; }
export interface NguoiChoi {
  ten: string; mau: string; diem: number; combo: number;
  hoiChieu: number; chumDen: number; banTrung: number; banTruot: number;
  x: number; y: number; dich: { x: number; y: number } | null; dangDi: boolean;
  hp: number; het: boolean;
  /** Chế độ 1 người chơi: nhân vật không tham gia (không vẽ, không điều khiển, coi như đã gục) */
  vang?: boolean;
  nv: NhanVat; bay: ChuyenBay | null;
  /** Mana (cộng không giới hạn; dùng cho bay, chưởng, Biến mây / socola); bayKhoa = giây còn khoá sau mỗi lần bay */
  mana: number; bayKhoa: number;
  /** thuongLuc = tGame lúc bị thương gần nhất (để hồi máu tự nhiên) */
  thuongLuc: number;
  /** Giây còn hồi của chiêu Biến socola (riêng Zinbu), tách khỏi hoiChieu để không khoá Đấm / Đá / chưởng */
  hoiSoc: number;
  nhin: { x: number; y: number }; cuaCan: boolean;
  may: { dang: boolean; con: number; hoi: number };
  /** Sức mạnh: hệ số nhân sát thương mọi đòn đánh gà (mặc định 1; ăn gà mẹ socola được cộng thêm) */
  suc: number;
  /** Sát thương cộng thẳng vào mỗi đòn (sau khi nhân `suc`), +DAU_SAT mỗi hạt đậu thần (mặc định 0) */
  satDau: number;
  /** Dung lượng máu tối đa (mốc đầy bình): tăng theo máu cao nhất đã có; chết rồi hồi sinh thì còn một nửa (CUU_MAU_TI_LE).
   *  Ván lưu cũ thiếu thì HP_NV */
  hpMax: number;
  /** Nhân vật ở ô này: 0 Mabu · 1 Zinbu · 2 Vegeta (NHAN_VAT); ván lưu cũ thiếu thì theo ô (0 Mabu, 1 Zinbu) */
  ki: number;
  /** Giây còn bị Frieza trắng / đỏ điểm huyệt (đứng yên, không đi / bay / ra đòn); không lưu ván */
  huyet?: number;
  /** Đồng đội đánh nhau như đánh quái (không lưu ván): chuỗi combo trên người này (COMBO_HE), giây còn hoá socola
   *  (Biến socola của đồng đội, đứng yên như điểm huyệt), đã combo socola + mây trong lần hoá này, mốc mây chạm lần sau (MAY_NHIP) */
  cb?: ChuoiCombo;
  socola?: number;
  comboSoc?: boolean;
  chamMay?: number;
  /** Bị đồng đội đánh chết: chết hẳn (không cứu, không hồi sinh), xác hoá thanh socola, từ đó coi như vắng (`vang`), ván chơi tiếp như 1 người; lưu ván */
  chetHan?: boolean;
  /** Chết hẳn trong mê cung bom: máu / mana lúc bước vào, để sống lại khi đồng đội lấy được ngọc 4 sao rồi ra ngoài (mcSongLai()); lưu ván */
  chetMc?: { hp: number; mana: number };
  /** Số lần đã được đồng đội cứu sống lại (mây / socola) sau khi bị quái hạ; tối đa HOI_SINH_TOI_DA cả ván, lưu ván */
  hoiSinhLan?: number;
}
type VatXep =
  | { loai: 'ga'; y: number; ga: Ga }
  | { loai: 'nv'; y: number; p: number }
  | { loai: 'td'; y: number; td: TrangTri }
  | { loai: 'cuu'; y: number; cu: Cuu }
  | { loai: 'cau'; y: number; cau: CauTron }
  | { loai: 'mb'; y: number }
  | { loai: 'pt'; y: number }
  | { loai: 'cell'; y: number; ce: Cell }
  | { loai: 'gy'; y: number; phu: boolean }
  | { loai: 'fz'; y: number; phu: boolean }
  | { loai: 'banh'; y: number; tc: Tiec }
  | { loai: 'cong'; y: number; than?: boolean; mc?: boolean }
  | { loai: 'quai'; y: number; q: QuaiMc }
  | { loai: 'ba'; y: number; ba: BaMc }
  | { loai: 'conbu'; y: number; cb: ConBu }
  | { loai: 'conGia'; y: number; cg: ConGia }
  | { loai: 'rongDa'; y: number; i: number };

/** Quả cầu trốn: san = sẵn sàng · trong = có nhân vật p đang trốn · vo = đang vỡ ra (hoạt ảnh) · moc = đã vỡ, chờ CAU_MOC giây mọc quả mới. t = số giây của pha hiện tại */
/** cua = chủ quả cầu (0 Mabu · 1 Zinbu): chỉ đúng người đó chui vào được, quả cầu có avatar của người đó */
export interface CauTron { x: number; y: number; pha: 'san' | 'trong' | 'vo' | 'moc'; p: number; t: number; cua: number; }
/** Tự chỉnh độ phân giải: dưới FPS_THAP (so với 60, lúc đang mát máy tính theo FPS_MAT) thì giảm DPR_BUOC mỗi lần, không thấp hơn DPR_SAN;
 *  FPS ổn định ≥ FPS_TANG × FPS mục tiêu liền DPR_TANG_DEM lần đo (0,5s / lần) và đã chờ đủ dprChoTang từ lần hạ trước thì tăng lại một bậc */
const FPS_THAP = 50;
const DPR_BUOC = 0.25;
const DPR_SAN = 0.6;
const DPR_TOI_DA = 2;
const FPS_TANG = 0.95;
const DPR_TANG_DEM = 10;
/** Chờ sau lần hạ trước khi thử tăng lại (ms); tăng lên rồi lại phải hạ ngay (trong DPR_DAO_DONG) thì chờ gấp đôi, tối đa DPR_CHO_TOI_DA */
const DPR_CHO = 10000;
const DPR_DAO_DONG = 15000;
const DPR_CHO_TOI_DA = 120000;
/** Chế độ mát máy (tự động): giới hạn FPS_MAT khung / giây và độ phân giải tối đa DPR_MAT (máy đỡ nóng khi đông gà).
 *  Đang chơi mà FPS đo được dưới MAT_BAT_FPS liền MAT_BAT_DEM lần đo (0,5s / lần) thì tự bật trong MAT_THOI_GIAN giây rồi tự tắt */
const FPS_MAT = 30;
/** Trần FPS lúc chơi bình thường: màn 120 / 144Hz cũng chỉ vẽ tối đa 60 khung / giây (đỡ nóng máy, logic giữ đúng dt) */
const FPS_TOI_DA = 60;
const DPR_MAT = 1;
const MAT_BAT_FPS = 30;
const MAT_BAT_DEM = 2;
/** Vừa vào ván / tiếp tục sau tạm dừng: bỏ qua đo FPS chừng này ms (nạp ảnh, dựng ô nền, nhuộm sprite làm vài khung đầu rất chậm,
 *  trước đây vừa vào ván đã tự bật mát máy 40s và hạ độ phân giải dù sau đó máy chạy đủ 60) */
const FPS_KHOI_MS = 4000;
const MAT_THOI_GIAN = 40;
/** Độ phân giải canvas nền so với điểm ảnh CSS (thấp để nhẹ, nền vốn mịn) */
const NEN_TL = 0.5;
const taoCauTron = (): CauTron[] => CAU_VI_TRI.map(([dx, dy], cua) => ({ x: MAP / 2 + dx, y: MAP / 2 + dy, pha: 'san', p: -1, t: 0, cua }));

/**
 * Máy bay (một chiếc, đặt trong vườn gà): dau = đậu · cat = đang cất cánh · bay = đang bay · ha = hạ cánh xuống `goc` (chỉ lúc chọn lục địa đầu ván) · trung = vừa trúng chưởng, lung lay · no = đã nổ, chờ MB_HOI giây hồi phục.
 * ngoi = thứ tự lên máy bay (ngoi[0] là phi công, người lên trước). z = độ cao 0..1. goc = chỗ xuất hiện lại: ban đầu là chỗ đậu đầu tiên,
 * nổ trên đất liền (vườn / sa mạc, kể cả lúc đang đậu) thì hạ cánh luôn ở đó và hồi phục đúng chỗ đó.
 */
export interface MayBay { x: number; y: number; pha: 'dau' | 'cat' | 'bay' | 'ha' | 'trung' | 'no'; t: number; z: number; ngoi: number[]; lat: boolean; chay: boolean; goc: { x: number; y: number }; }
/** Hình máy bay để vẽ (đã lọc theo khung nhìn): khung atlas, độ mờ, độ to, nâng lên (px), nhãn trên đầu */
export interface MbHinh { x: number; y: number; nang: number; khung: number; a: number; to: number; lat: boolean; rung: number; bong: number; nhan: string | null; /** nhãn cao hơn chân bấy nhiêu px (mặc định 190) */ nhanCao?: number; }
const SP_MB: KhungSprite = { atlas: 'assets/game/may_bay.png', atlasW: 1024, atlasH: 1536, w: 512, h: 512, cot: 2, neoX: 256, neoY: 256 };
const MB_TO = 1.25;
/** Tâm thân máy bay cao hơn điểm đậu (chân) bấy nhiêu px; thêm MB_NANG × z khi đã lên không */
const MB_CENTRO = 105;
const MB_NANG = 480;
/** Khi máy bay đã lên không: camera thu nhỏ bấy nhiêu lần (nhân với z) và dịch lên theo độ cao để máy bay ở giữa màn */
const MB_ZOOM = 0.62;
/** Bán kính lên máy bay (đi vào là lên) và bán kính trúng chưởng */
const MB_BK = 170;
const MB_TRUNG_BK = 150;
const MB_CAT = 1.8;
const MB_TOC = 850;
const MB_LUNG = 0.4;
const MB_HOI = 15;
const MB_NO_HINH = 1.3;
/** Đầu ván (chonDat): máy bay lượn quanh Trái Đất cho cả đội chọn lục địa, bay nhanh gấp CHON_TOC, bấm A thì hạ cánh trong MB_HA giây.
 *  Chưa ai cầm lái thì tự bay vòng qua tâm các lục địa theo CHON_VONG (chỉ số LUC_DIA: Âu → Á → Úc → qua Thái Bình Dương → Nam Mỹ → Bắc Mỹ → Phi) */
const CHON_TOC = 2;
const MB_HA = 1.6;
const CHON_VONG = [4, 0, UC, 2, 3, 1];
const CHON_XUAT_PHAT = { x: 9300, y: 2300 };
/** Hạ cánh cách bờ ít nhất chừng này, người bước ra hai bên cách máy bay CHON_RA (ngoài MB_BK để không lên lại ngay) */
const CHON_BO = 350;
const CHON_RA = MB_BK + 60;
const MB_LE = 260;
const taoMayBay = (x: number, y: number): MayBay => ({ x, y, pha: 'dau', t: 0, z: 0, ngoi: [], lat: false, chay: false, goc: { x, y } });

/**
 * Phi thuyền (một chiếc, không điều khiển được; lúc còn dưới đất (đậu / cất cánh) trúng chưởng thì nổ như máy bay, hồi phục sau MB_HOI giây ở chỗ nổ): đậu cạnh máy bay trong vườn gà, chở đủ 2 nhân vật bay thẳng tới núi đá
 * (và ngược lại). dau = đậu (cửa mở khi có người lại gần) · cat = đóng cửa, cất cánh · bay = tự bay tới bến kia · ha = hạ cánh · ra = mở cửa, mọi người bước ra · no = đã nổ, chờ MB_HOI giây.
 * noi = bến đang đậu (nổ giữa đường: bến vừa rời, lần sau bay tiếp tới bến kia); vuon / nui = chỗ đậu ở vườn gà / núi đá; mo = độ mở cửa 0..1; cho = người vừa bước ra, phải đi khỏi PT_BK mới lên lại được.
 */
export interface PhiThuyen { x: number; y: number; pha: 'dau' | 'cat' | 'bay' | 'ha' | 'ra' | 'no'; t: number; z: number; mo: number; ngoi: number[]; cho: number[]; lat: boolean; noi: 'vuon' | 'nui'; vuon: { x: number; y: number }; nui: { x: number; y: number }; }
const SP_PT: KhungSprite = { atlas: 'assets/game/phi_thuyen.png', atlasW: 1800, atlasH: 480, w: 300, h: 240, cot: 6, neoX: 150, neoY: 230 };
const PT_TO = 2.6;
const PT_NANG = 480;
/** Bán kính lên phi thuyền và bán kính lại gần thì cửa mở */
const PT_BK = 190;
/** Hộp trúng chưởng quanh thân phi thuyền (nửa rộng, nửa cao) và tâm thân cao hơn chân bấy nhiêu */
const PT_TRUNG_X = 300;
const PT_TRUNG_Y = 200;
const PT_TAM = 260;
/** Cổng dịch chuyển (đảo 4 ↔ thần điện): bước vào trong CONG_BK quanh chân cổng thì dịch chuyển; ra đứng cách chân cổng CONG_RA_Y
 *  về phía trước, phải đi xa hơn CONG_RA mới vào lại được */
const CONG_BK = 200;
const CONG_RA = 450;
const CONG_RA_Y = 320;
const PT_MO_BK = 520;
const PT_TOC = MB_TOC * 5;
const PT_CAT = 2;
const PT_HA = 1.6;
const PT_RA = 0.7;
/** Phi thuyền đậu cách máy bay bấy nhiêu (về phía giữa vườn) */
const PT_CACH_MB = 560;
/** Chỗ đậu ở núi đá: trên đường từ tâm núi về phía vườn gà, cách tâm bấy nhiêu phần bán kính */
const PT_NUI_K = 0.35;
/** Cây trong vùng này quanh máy bay / phi thuyền dưới đất bị ẩn (nửa rộng, phía sau, phía trước tính từ chân xe) để không che xe */
const XE_CHE_X = 340;
const XE_CHE_SAU = 120;
const XE_CHE_TRUOC = 480;
const ptBenNui = () => {
  const a = Math.atan2(MAP / 2 - NUI.y, MAP / 2 - NUI.x);
  return { x: NUI.x + Math.cos(a) * NUI.rx * PT_NUI_K, y: NUI.y + Math.sin(a) * NUI.ry * PT_NUI_K };
};
const taoPhiThuyen = (mb: { x: number; y: number }): PhiThuyen => {
  const vuon = { x: kep(mb.x + (mb.x < MAP / 2 ? 1 : -1) * PT_CACH_MB, TUONG + MB_LE, MAP - TUONG - MB_LE), y: mb.y };
  return { ...vuon, pha: 'dau', t: 0, z: 0, mo: 0, ngoi: [], cho: [], lat: false, noi: 'vuon', vuon, nui: ptBenNui() };
};

/** Cứu đồng đội: nhân vật còn sống phủ mây (Mabu cứu Zinbu) hoặc socola (Zinbu cứu Mabu) lên người ngã; sống sót CUU_THOI_GIAN giây (mây / socola bám theo, nối bằng dây) thì người ngã hồi sinh */
export interface Cuu { p: number; kieu: 'may' | 'socola'; x: number; y: number; cho: number; t: number; tach: number; }

/** Vật trang trí nền cỏ (cây, bụi, đá): chỉ để đẹp, không cản đường. loai là chỉ số trong TRANG_TRI_SPRITE (ve-canvas.ts) */
export interface TrangTri { x: number; y: number; loai: number; lat: boolean; /** thời điểm (`t` của game) bị đánh đổ; chỉ cây (loai 0), chưa đổ thì không có */ doLuc?: number; /** hướng đổ: 1 = sang phải, -1 = sang trái */ huongDo?: number; /** cây đã rơi táo thì biến mất, chỉ còn quả táo */ mat?: boolean; /** cây to: đổ thì chắc chắn rơi CAY_TO_MAU táo đỏ + CAY_TO_MANA táo xanh */ to?: boolean; /** trang trí của đảo cát (ảnh sa mạc) */ sa?: boolean; /** tảng đá của núi đá (atlas DA_NUI) */ nui?: boolean; /** cảnh vật lục địa: khung trong HINH_TD */ hinh?: TenHinh }
/** Bán kính (quanh gốc cây) mà đòn / chưởng quét qua thì cây đổ */
// Cây đổ xong CAY_MOC_LAI giây thì mọc lại. Cây to (to gấp CAY_TO_HE_SO) đổ thì chắc chắn rơi CAY_TO_MAU táo đỏ + CAY_TO_MANA táo xanh
const CAY_MOC_LAI = 10;
/** Cây vườn gà (map gà) mọc lại chậm hơn cây đảo: CAY_MOC_LAI + 15s */
const CAY_MOC_LAI_VUON = CAY_MOC_LAI + 15;
const CAY_TO_HE_SO = 1.8;
const CAY_TO_MAU = 3;
const CAY_TO_MANA = 1;
const CAY_DO_KINH = 90;
/** Chiều cao thân cây tính từ gốc: đòn trúng trong khoảng này phía trên gốc là trúng cây */
const CAY_DO_CAO = 220;
/** Tảng đá núi trúng chưởng (Chiêu đặc biệt / socola) thì vỡ thành đá nhỏ (dùng chung `doLuc` với cây đổ nên lưu ván như cây), DA_VO_LAI giây sau liền lại */
const DA_VO_LAI = 15;
/** Hộp trúng của tảng đá (nửa rộng, cao) theo cỡ ảnh DA_NUI: loai 1–2 khối to, còn lại vừa / nhỏ */
const hopDaNui = (loai: number) => (loai <= 2 ? { r: 190, h: 390 } : { r: 90, h: 160 });


const PHIEN_BAN_LUU = 5;
/** Cạnh ô lưới trang trí (ttTrong) */
const TT_O = 1024;
const ttKhoa = (i: number, j: number) => (i + 2048) * 4096 + (j + 2048);
/** Dữ liệu một ván đã lưu: các trường tuỳ ý của game, máy chủ chỉ lưu nguyên khối JSON */
export interface TrangThaiLuu {
  phienBan: number; tGame: number; t: number; chamDen: number; id: number;
  henTuong: number; soLanTuong: number; lanTuong: number;
  ga: Ga[]; trungDe: TrungGa[]; vatPham: VatPham[]; cuu: Cuu[];
  /** Ngọc rồng đã nhặt (thiếu = chưa có) */
  ngocNhat?: number[];
  /** Quả cầu trốn (thiếu = ván lưu cũ, tạo mới) */
  cauTron?: CauTron[];
  /** Cell canh đảo (thiếu = ván lưu cũ, tạo mới) */
  cell?: Cell[];
  /** Tiệc sinh nhật của Cell (thiếu = ván lưu cũ, không có tiệc) */
  tiec?: Tiec[] | null;
  /** Máy bay (thiếu = ván lưu cũ, tạo mới ở chỗ ban đầu) */
  mayBay?: MayBay;
  /** Phi thuyền (thiếu = ván lưu cũ, tạo mới cạnh máy bay) */
  phiThuyen?: PhiThuyen;
  /** Ginyu canh núi đá (thiếu = ván lưu cũ, tạo mới) */
  ginyu?: Ginyu;
  /** Vườn gà ngủ / tổ trứng chờ vua gà (thiếu = vườn đang hoạt động bình thường) */
  vuon?: { ngu: boolean };
  /** Bản đồ của ván (thiếu = ván lưu cũ, đồng cỏ) */
  banDo?: LoaiBanDo;
  /** Cây đã đổ: [chỉ số trong trangTri, thời điểm đổ, hướng đổ] */
  cayDo?: [number, number, number, number?][];
  /** Chỉ số cây cối / vật dụng thần điện đã bị chưởng phá (THAN_VAT) */
  thanVo?: number[];
  /** Frieza: máu (dạng thường) và đã bị hạ chưa (thiếu = Frieza mới) */
  frieza?: { hp: number; chet: boolean; hoiLan?: number; tronLan?: number; doMoc?: number; hpThem?: number; satThem?: number };
  /** Sức mạnh Cell đỏ lúc vừa chết (Super Bư giả triệu hồi lại với sức này) */
  cellDoChet?: { suc?: number; satDau?: number; hpThem?: number };
  /** Đã có người ra khỏi vườn gà / ở lì vườn gà 5 phút (on: máy bay thôi hồi máu) / Cell đỏ, Frieza, bóng ma Goku đang truy sát (thiếu = ván lưu cũ: coi như đã ra vườn) */
  truyVuon?: { ra: boolean; on: boolean; cell?: boolean; fz?: boolean; gy?: boolean; th?: boolean; mc?: boolean; chon?: boolean; cdo?: boolean; tmc?: boolean; mcc?: boolean; cs?: number; csT?: number; };
  nguoi: (Omit<NguoiChoi, 'nv' | 'cuaCan' | 'dich' | 'bay'> & { nhom: number; lat: boolean; huong: 'ngang' | 'len' | 'xuong' })[];
}

// Chiều rộng khung nhìn (đơn vị khung) thay đổi theo tỉ lệ cửa sổ để map tràn hai bên; H cố định. Phía trên map có thanh đen cao BAR chứa các chiêu của gà mẹ (toạ độ y âm).
const W_MAC_DINH = 1600;
/** Chơi tới chừng này giây thì Cell đỏ (còn sống) rời đảo đi truy sát mọi nơi (kiemTraCellTruy()); nếu tới lúc này chưa ai ra khỏi vườn gà thì
 *  máy bay / phi thuyền thôi hồi máu / mana (kiemTraOLiVuon()) */
const CELL_TRUY_T = 300;
/** Cell đỏ gốc (còn sống) tự tạo bản sao giống y hệt nó (máu, máu tối đa, sức mạnh, sát thương): lần đầu ở giây CELL_SAO_T (phút 6),
 *  sau đó cứ CELL_SAO_NHIP (1 phút) kể từ lần nhân bản trước một con,
 *  tối đa CELL_SAO_TOI_DA bản sao còn sống cùng lúc (kiemTraCellSao() / taoCellSao()). Bản sao không ăn đàn Cell con */
const CELL_SAO_T = 360;
/** Bản sao mới xuất hiện cách Cell đỏ gốc khoảng CELL_SAO_CACH × cellK (ngang; dọc ×0,6), chọn trong CELL_SAO_HUONG hướng chỗ xa
 *  mọi Cell đỏ (gốc / bản sao) còn sống nhất để các con không đứng chồng lên nhau */
const CELL_SAO_CACH = 130;
const CELL_SAO_HUONG = 12;
const CELL_SAO_NHIP = 60;
const CELL_SAO_TOI_DA = 5;
/** Combo đôi chưởng Cell: người chơi (Mabu / Zinbu / thân Super Bư) dính chưởng của HAI con Cell khác nhau cùng nhóm (hai Cell đỏ gốc / bản sao, hoặc hai Cell con cấp 0–3)
 *  trong CELL_DO_DOI_CUA giây thì phát của con thứ 2 sát thương × CELL_DO_DOI_GAP (nhân thêm trên combo hiện có); xong một cặp thì đếm lại từ đầu. Một con bắn 2 lần thì tính như cũ */
const CELL_DO_DOI_CUA = 3;
/**
 * Frieza / bóng ma Goku chưởng vào xe (máy bay / phi thuyền) đang chở Mabu / Zinbu, không cho chạy thoát: tầm nhìn riêng tới thân xe
 * (QUAI_XE_NHIN, như CELL_MB_NHIN của Cell), chùm dài tới QUAI_XE_TAM; bóng ma Goku bắn kamehameha mỗi GY_XE_HOI giây.
 */
const QUAI_XE_NHIN = 1600;
const QUAI_XE_TAM = 2200;
const GY_XE_HOI = 1.5;
const CELL_DO_DOI_GAP = 5;
/** Combo đôi của Cell con (cấp 0–3): phát thứ 2 × CELL_CON_DOI_GAP, tổng hệ số combo (kể cả combo chưởng ×3) tối đa CELL_CON_COMBO_MAX */
const CELL_CON_DOI_GAP = 3;
/** Tầm dịch chuyển tức thời của Cell đỏ (gốc / bản sao) gấp CELL_DO_DICH_GAP lần Cell khác (tầm nhìn TAM_NHIN + nửa thân) */
const CELL_DO_DICH_GAP = 1.5;
/** Vây chưởng: có từ 2 Cell đỏ còn sống thì con nào sẵn dịch chuyển + chưởng sẽ dịch chuyển tới một góc quanh mục tiêu (cách CELL_DO_VAY_R, các con chia đều góc)
 *  rồi vận chưởng ngay, kéo theo mọi Cell đỏ khác đang sẵn sàng, để chưởng trúng cùng lúc ăn combo đôi; con tới sau trong CELL_DO_LOAT_CUA giây nhập cùng đợt.
 *  Sắp hồi xong dịch chuyển (còn dưới CELL_DO_VAY_CHO giây) thì không bắn từ xa mà để dành cho đợt vây */
const CELL_DO_VAY_R = 620;
const CELL_DO_LOAT_CUA = 1.5;
const CELL_DO_VAY_CHO = 1.2;
const CELL_CON_COMBO_MAX = 3;
/** Đàn Cell con được triệu hồi (`cellDiCuu`) giữ khoảng cách: đứng trên vòng cách mục tiêu CELL_CON_GIU (trong tầm nhìn / tầm chưởng) thay vì co sát người,
 *  lệch quá CELL_CON_GIU_LE thì đi tới / lùi ra; xa hơn CELL_CON_GIU + CELL_DICH_XA thì dịch chuyển tới vòng đó (không tới sát) */
const CELL_CON_GIU = 600;
const CELL_CON_GIU_LE = 120;
/** Nhặt đủ ngọc rồng xong chờ chừng này giây rồi mới hiện màn chiến thắng (kiemTraThang()) */
const THANG_CHO = 3;
/** Đua rồng: viên ngọc thưởng cho người chơi về đích trước; bán kính đứng vào tượng thì nhập; thời gian bay lên từ tượng / bay về */
const DUA_NGOC_SAO = 6;
const TUONG_BK = 150;
/** Tượng rồng bị người đang nhập phá vỡ (nút Y) thì chừng này giây sau mọc lại (như máy bay nổ, MB_HOI) */
const TUONG_HOI = 15;
/**
 * Link test đua rồng (`?duaRong`, `?duaRong=ngay`): tượng rồng / map đua rồng có ở cả link chính; link test chỉ để thử nhanh: vào thẳng ván 2 người, đã có ngọc 2 sao (Cell đỏ đảo 0 bỏ đi cho khỏi quấy), đứng trước 6 tượng; `=ngay` thì
 * nhập tượng luôn, bay thẳng sang map đua.
 */
export const THU_DUA_RONG: '' | 'tuong' | 'ngay' = (() => {
  try {
    const v = new URLSearchParams(location.search).get('duaRong');
    return v === null ? '' : v === 'ngay' ? 'ngay' : 'tuong';
  } catch { return ''; }
})();
/** Link test đua rồng chơi 1 người (`?duaRong&nguoi=1`): chỉ Mabu, đứng trước tượng rồng trên đảo Cell đỏ */
export const THU_DUA_MOT: boolean = (() => {
  try { return !!THU_DUA_RONG && new URLSearchParams(location.search).get('nguoi') === '1'; } catch { return false; }
})();
/**
 * Link test Đảo Sinh Tồn (`?sinhTon`, `?sinhTon=ngay`; link chính cũng có đảo, link test chỉ để thử nhanh): vào thẳng ván, ngồi máy bay ở mép vùng an toàn quanh đảo; `=ngay` thì vào đảo luôn.
 * `&nguoi=1` chơi 1 người. Không lưu ván, có bàn phím laptop như link test đua rồng.
 */
export const THU_SINH_TON: '' | 'tram' | 'ngay' = (() => {
  try {
    const v = new URLSearchParams(location.search).get('sinhTon');
    return v === null ? '' : v === 'ngay' ? 'ngay' : 'tram';
  } catch { return ''; }
})();
const THU_ST_MOT: boolean = (() => {
  try { return !!THU_SINH_TON && new URLSearchParams(location.search).get('nguoi') === '1'; } catch { return false; }
})();
/** Link test (đua rồng / sinh tồn): bàn phím laptop giả tay cầm, không lưu ván */
export const LINK_THU = !!THU_DUA_RONG || !!THU_SINH_TON;
/** Đảo Sinh Tồn (bay máy bay tới DAO_ST là nhảy dù; thua trận là thua cả ván): viên ngọc thưởng cho đội sống sót cuối cùng,
 *  thời gian bay sang / màn kết quả / bay về */
const ST_NGOC_SAO = 7;
const ST_VAO_T = 1.2;
const ST_KET_T = 4.5;
const ST_RA_T = 1.2;
/**
 * Bàn phím laptop (chỉ ở link test đua rồng): giả làm một tay cầm kiểu Xbox cho docTayCam() (taoTayCamPhim()).
 * Mũi tên = chữ thập (giữ Shift = cần trái gạt mạnh: bay) · phím A / B / X / Y = nút A / B / X / Y · Q / W / E = nút X / Y / B (skill 1 / 2 / 3 khi đua rồng) · Enter / Esc = Menu · Tab = View
 */
const PHIM_NUT: Record<string, number> = {
  KeyA: 0, KeyB: 1, KeyX: 2, KeyY: 3, KeyQ: 2, KeyW: 3, KeyE: 1, Tab: 8, Enter: 9, Escape: 9, ArrowUp: 12, ArrowDown: 13, ArrowLeft: 14, ArrowRight: 15,
};
/** Chỉ số tay cầm giả của bàn phím (không trùng tay cầm thật) */
const PHIM_CHI_SO = 99;
const DUA_VAO_T = 1.4;
const DUA_RA_T = 1.2;
/** Số viên ngọc rồng (1 sao → n sao) phải nhặt đủ để thắng (kiemTraThang(), duNgoc()) */
const NGOC_THANG = 7;
/** Chơi tới chừng này giây thì Frieza (còn sống) rời thần điện bay đi truy sát mọi nơi (kiemTraFzTruy()) */
const FZ_TRUY_T = 600;
/** Từ FZ_TRUY_T, mỗi giây Frieza (còn sống) tăng chừng này máu (cả máu tối đa) và sát thương mỗi đòn, không giới hạn (fzTangSuc()) */
const FZ_TANG_MAU = 5;
const FZ_TANG_SAT = 2;
/** Chơi tới chừng này giây (sớm 2 phút so với Frieza truy sát) thì hợp thể Super Bư mở khoá ở mọi nơi (hopTheMo(), kiemTraHopMo()) */
const HOP_THE_MO_T = 480;
/** Chơi tới chừng này giây mà bóng ma Goku chưa bị hạ hẳn thì nó rời núi đá bay đi truy sát (tốc độ lao GY_LAO_TOC, kiemTraGyTruy()) */
const GY_TRUY_T = 900;
/** Chơi tới chừng này giây mà còn người chơi sống: người chơi + mọi quái còn sống (Cell mọi cấp, Frieza, bóng ma Goku, gà, trứng) bị triệu hồi về thần điện,
 *  không ai thoát ra được nữa (kiemTraTrieuHoi(), giamThan()); báo trước TRIEU_HOI_BAO giây */
const TRIEU_HOI_T = 1200;
const TRIEU_HOI_BAO = 60;
/** Bị triệu hồi rồi mà tới chừng này giây còn người sống: thưởng 4 viên ngọc của các đảo (1, 2, 3, 5 sao), chưa có ngọc 4 sao thì cả đội bị dịch chuyển
 *  vào mê cung bom chơi lần cuối, không ra được tới khi lấy ngọc 4 sao (kiemTraSangMc(), giamMc) */
const SANG_MC_T = 1500;
/** Đã triệu hồi về thần điện mà 4 trùm đều chết: sau HET_TRUM_MC_T giây thì thưởng 4 ngọc + sang mê cung bom luôn, không chờ phút 25 */
const HET_TRUM_MC_T = 30;
/** Bóng ma đang truy sát: mục tiêu xa hơn chừng này thì bay thẳng tới (tốc độ GY_LAO_TOC, qua vực / tường vườn), gần thì khiêu khích → lao như trên núi */
const GY_TRUY_GAN = 700;
/** Tốc độ Frieza bay đi truy sát (px/s): 1/2 máy bay; gần mục tiêu trong FZ_BAY_GAN thì chạy đánh như thường */
const FZ_BAY_TOC = MB_TOC / 2;
const FZ_BAY_GAN = 600;
/** Lúc truy sát (fzTruy) Frieza đi tìm Mabu / Zinbu (bay và chạy ngoài thần điện) nhanh gấp chừng này lần */
const FZ_TRUY_GAP = 3;
const W_TOI_THIEU = 1100;
const W_TOI_DA = 2800;
const BAR = 80;
const H = 900;
const MAP = 6400;
// Tường gạch bao quanh bản đồ: dải dày TUONG ở cả 4 mép (nằm trong 0..MAP). Không vật nào đi vào tường (giuTrongMap, kepX / kepY).
const TUONG = 114; // = đúng một lớp mặt tường (38px × TL_TUONG 3)
// Hai bảng chiêu thức khoét vào map ở hai góc dưới (hình bán nguyệt nền đen, tâm nằm trên mép dưới): Mabu bên trái, Zinbu bên phải. Map vẫn chiếm cả màn hình.
const R_BANG = 225;
const TAM_VIEW_Y = 520;
/** Dải mờ dần ở mép tầm nhìn của sương mù trên đảo (đơn vị thế giới) */
const MO_RO = 220;
// Camera chung đặt ở trung điểm 2 nhân vật. ZOOM là mức gần nhất, hai người càng xa thì càng thu nhỏ tới ZOOM_MIN.
const ZOOM = 0.55;
const ZOOM_MIN = 0.36;
// Phần màn hình (pixel) dành cho khoảng cách giữa 2 nhân vật: chiều ngang, chiều dọc
const VUNG_X = 1000;
const VUNG_Y = 660;
// Khoảng cách tối đa giữa 2 nhân vật (đơn vị bản đồ), vượt quá thì bị chặn lại như dây buộc
const MAX_DX = VUNG_X / ZOOM_MIN;
const MAX_DY = VUNG_Y / ZOOM_MIN;
// Sprite pixel art phóng to S_NV lần, không ép dẹt để giữ nét
const S_NV = 2.8;
const S_GA = 0.9;
// Gà cũng bị ép dẹt theo chiều đứng như nhân vật khi nhìn từ trên cao
const EP_GA = 0.72;
const THOI_GIAN_HOANG_HON = 90;
// Máu: nhân vật vào ván HP_KHOI_DAU, quái HP_GA; khác nhau ở sát thương gây ra và tỉ lệ giảm sát thương khi nhận
// HP_NV chỉ là mốc đầy bình máu (bình vẽ theo max(HP_NV, máu hiện có)); ăn máu (táo, socola, hạ gà mẹ) cộng không giới hạn.
// Không bị thương HP_HOI_CHO giây thì tự hồi HP_HOI máu mỗi giây, nhưng chỉ hồi tới HP_HOI_TOI_DA.
const HP_NV = 300;
const HP_KHOI_DAU = 150;
const HP_HOI = 2;
const HP_HOI_CHO = 5;
const HP_HOI_TOI_DA = 150;
const HP_GA = 100;
const GIAM_NV = 0.5;
// Gà mẹ giảm 40% sát thương ngoài thế phòng thủ (không có trần sát thương mỗi đòn, combo nhân như quái khác); lúc sơ hở sát thương nhận ×SO_HO_NHAN
const GIAM_GA: Record<string, number> = { hen: 0, rooster: 0, flyer: 0, boss: 0.4 };
const SO_HO_NHAN = 2;
// Gà mẹ gốc dưới GD2_MAU máu vào giai đoạn 2: đẻ trứng nhanh hơn (chu kỳ nhân GD2_DE)
const GD2_MAU = 0.5;
const GD2_DE = 0.6;
// Xác suất né đòn ngẫu nhiên: nhân vật 25%, gà con 0%; gà mẹ không né ngẫu nhiên mà né 100% trong thế phòng thủ (neGa)
const NE_NV = 0.25;
const NE_GA: Record<string, number> = { hen: 0, rooster: 0, flyer: 0, boss: 0 };
// Sát thương nhân vật gây ra: [Mabu, Zinbu, Vegeta] (theo NguoiChoi.ki) theo nhóm đòn 0 Đấm · 1 Đá · 2 Chiêu đặc biệt; mây (riêng Mabu)
// Vegeta lấy sức mạnh giữa Mabu và Zinbu
const SAT_THUONG = [[50, 50, 50], [70, 100, 85], [130, 190, 160]];
// Hợp thể Super Bư (chỉ đội Mabu + Zinbu, chế độ tay cầm): hai người đứng gần nhau trong HOP_THE_GAN và cùng bấm A
// trong HOP_THE_CUA giây thì hợp thể; đang hợp thể mà cả hai cùng bấm Y (trong HOP_THE_CUA giây, đang giữ Y cũng tính) thì tách ra. Super Bư mạnh gấp HOP_THE_GAP lần Mabu + Zinbu cộng lại: máu = HOP_THE_GAP × tổng máu hai người lúc hợp thể,
// mỗi đòn = HOP_THE_SAT_GAP × (đòn cùng nhóm của Mabu + của Zinbu). Tồn tại HOP_THE_T giây (đếm ngược trên đầu) rồi tách ra, chờ HOP_THE_HOI giây mới hợp thể lại.
// Người ít máu hơn lúc hợp thể chỉ điều khiển đi lại / bay, người nhiều máu hơn (bằng nhau thì Mabu) chỉ điều khiển ra đòn.
const HOP_THE_GAN = 300;
const HOP_THE_CUA = 1;
/** Máy bay chở dưới 2 người không bay vào trong lề này quanh thần điện */
const MB_THAN_LE = 300;
/** Lề quanh mê cung bom / đường hầm mà máy bay không bay vào được */
const MB_MC_LE = 300;
const HOP_THE_GAP = 3;
/** Chơi 1 người: bấm A và B cách nhau tối đa HOP_SOLO_CUA giây thì biến Super Bư (ngắn để đánh A rồi B bình thường không biến nhầm) */
const HOP_SOLO_CUA = 0.5;
/** Chơi 1 người, đang hợp thể được: vừa bấm B thì chờ chừng này giây (xem có bấm A không) rồi mới ra chiêu riêng */
const HOP_SOLO_DOI = 0.15;
/** Sát thương mỗi đòn của Super Bư = HOP_THE_SAT_GAP × (đòn Mabu + đòn Zinbu) (máu vẫn HOP_THE_GAP × tổng máu) */
const HOP_THE_SAT_GAP = 4.5;
/** Super Bư của người chơi né thêm chừng này so với Mabu / Zinbu (NE_NV 25% → 45%); Super Bư giả (mọi dạng) hưởng GY_SB_NE_HUONG (50%) phần này */
const SB_NE_THEM = 0.2;
/**
 * Combo tính trên con quái bị đánh (Mabu, Zinbu, Vegeta, Super Bư; đấm / đá / chưởng / chiêu riêng chung một chuỗi, `ChuoiCombo` trên quái):
 * mỗi đòn (một lần ra đòn) trúng con đó trong COMBO_CUA giây kể từ đòn trúng nó trước thì nối chuỗi, con đó nhận sát thương nhân:
 * đòn 1 ×1 · đòn 2 ×1,5 · đòn 3 ×2 · đòn 4 ×3 · … · đòn 10 ×9 · từ đòn 11 ×10. Đánh hụt không mất chuỗi; con đó quá COMBO_CUA giây
 * không bị trúng, hoặc đòn vào nó bị MISS, thì mất chuỗi.
 */
const COMBO_HE = [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const COMBO_CUA = 4;
/** `donDang` cho đòn mà mỗi lần chạm là một đòn mới (mây quét) */
const DON_MOI = -1;
const HOP_THE_T = 40;
const HOP_THE_HOI = 20;
/** Super Bư bị hạ: tách ra sớm, mỗi người còn HOP_THE_CON_MAU máu lúc hợp thể (tối thiểu 1) */
const HOP_THE_CON_MAU = 0.1;
/** Chiêu Bóng ma (nhóm 3 của Super Bư): sát thương = HOP_THE_SAT_GAP × (Biến mây Mabu + Biến socola Zinbu), nổ bán kính BAN_KINH_MA, hồi MA_HOI giây */
const BAN_KINH_MA = 300;
const MA_HOI = 0.5;
/** Độ cao thanh máu trên đầu Super Bư (cao hơn Mabu / Zinbu) */
const DAU_SB = 540;
/** Màu riêng mỗi nhân vật (theo ki) */
const MAU_NV = ['#e84393', '#8e44ad', '#2f6fe0'];
/** Độ cao thanh máu trên đầu theo nhân vật (ki) */
const DAU_NV = [195, 150, 210];
/** Lựa chọn ở màn bắt đầu → nhân vật (ki) ở ô trái / phải; null = ô đó vắng */
export type CheNguoi = 'mabu' | 'zinbu' | 'vegeta' | 'ca2' | 'mabuVegeta' | 'vegetaZinbu';
export const DOI_HINH: Record<CheNguoi, [number | null, number | null]> = {
  mabu: [0, null], zinbu: [null, 1], vegeta: [2, null], ca2: [0, 1], mabuVegeta: [0, 2], vegetaZinbu: [2, 1],
};
/** Thứ tự thẻ ở màn chọn (một hàng). Vegeta tạm ẩn vì nhân vật chưa hoàn thiện (vẫn giữ trong DOI_HINH) */
export const THE_CHON: CheNguoi[] = ['mabu', 'zinbu', 'ca2'];
const SAT_MAY = 250;
// Chiêu Biến socola (riêng Zinbu, nhóm đòn 3): chưởng bay theo hướng quay mặt (tối đa TAM_SOCOLA), nổ bán kính BAN_KINH_SOCOLA. Gà con dính thì chết luôn và thành socola; gà mẹ dính sát thương SAT_SOCOLA rồi hoá socola SOCOLA_THOI_GIAN giây (đứng yên, không né).
// Hồi SOCOLA_HOI giây (đồng hồ riêng hoiSoc, không khoá các đòn khác); tốn MANA_DAC_BIET.
const SAT_SOCOLA = 150;
const TAM_SOCOLA = 700;
const BAN_KINH_SOCOLA = 260;
const SOCOLA_THOI_GIAN = 5;
/** Socola do Biến mây của Mabu tạo ra: chừng này giây đầu chỉ Mabu / Zinbu thấy / ăn được, quái không thấy; sau đó như socola thường (`quaiThaySoc()`) */
const SOCOLA_MAY_AN_T = 10;
/** Quái chết vì đòn mây chỉ có 40% cơ hội biến thành thanh socola (tung riêng từng đòn chạm), còn lại chết như thường */
const MAY_SOCOLA_TI_LE = 0.4;
/** Mabu / Zinbu dính Biến socola của đồng đội mà chưa gục: hoá socola (đứng yên) chừng này giây, như Cell (ngắn hơn hồi chiêu socola 3s nên không khoá mãi) */
const NV_SOCOLA_T = 2;
const SOCOLA_HOI = 3;
// Gà ăn socola: hồi SOCOLA_GA_TI_LE (2%) máu tối đa
// Nhân vật ăn socola: +SOCOLA_NV_MAU máu, +SOCOLA_NV_MANA mana (không giới hạn), rồi tự bắn chưởng lên trời
const SOCOLA_NV_MAU = 100;
const SOCOLA_NV_MANA = 100;
// Socola từ chiêu Biến socola của Zinbu (chưởng nổ): ăn nhận SOCOLA_AN_TI_LE máu của con gà lúc hoá socola, vào cả máu lẫn mana (đòn ăn thường vẫn theo AN_TI_LE)
const SOCOLA_AN_TI_LE = 0.5;
// Ăn Cell (thanh socola do Cell chết hoá ra) hoặc Cell ăn socola: nhận CELL_AN_TI_LE máu của Cell đó (vào cả máu lẫn mana với người) và CELL_AN_TI_LE sức mạnh của nó,
// sức mạnh Cell = CELL_SAT / CELL_SUC_THAM_CHIEU (Zinbu đấm 50 = 1); không giới hạn trần
const CELL_AN_TI_LE = 0.3;
const CELL_SUC_THAM_CHIEU = 50;
const CELL_AN_SUC = 0.3;
// Mabu / Zinbu ăn socola của Cell (cấp nào cũng vậy): +10% sức mạnh
const CELL_AN_SUC_NV = 0.1;
// Mabu / Zinbu ăn gà (thanh socola từ gà, hoặc đòn ăn kéo gà về): +2% sức mạnh của con gà đó (sức mạnh gà `suc`, thiếu = 1)
const GA_AN_SUC = 0.02;
// Gà (con, mẹ gốc, mẹ phụ) ăn socola: hồi SOCOLA_GA_TI_LE máu tối đa, sức mạnh (nhân sát thương) +SOCOLA_SUC_GA, độ to +SOCOLA_TO_GA mỗi thanh; có trần để không to vô hạn
const SOCOLA_SUC_GA = 0.5;
const SOCOLA_TO_GA = 0.25;
const SOCOLA_SUC_TOI_DA = 8;
const SOCOLA_TO_TOI_DA = 3.5;
const SOCOLA_TO_TOI_DA_ME = 2;
// Gà mẹ đang là socola mà dính mây của Mabu: luôn mất SOCOLA_MAY_MAT (30%) máu tối đa (không né, không giảm sát thương); máu còn từ 30% trở xuống thì chết luôn
const SOCOLA_MAY_MAT = 0.3;
// Chưởng tự bắn lên trời: bay SOCOLA_TROI_CAO lên trên, mất TROI_THOI_GIAN giây rồi nổ cháy
const TROI_CAO = 700;
const TROI_THOI_GIAN = 0.8;
// Quái chạm nhân vật thì đánh: sát thương gốc, bán kính chạm (chân với chân), thời gian chờ giữa 2 lần đánh (tốc độ đánh)
const SAT_GA: Record<string, number> = { hen: 32, rooster: 48, flyer: 60, boss: 80 };
const CHAM_GA: Record<string, number> = { hen: 70, rooster: 70, flyer: 70, boss: 120 };
const HOI_DANH_GA: Record<string, number> = { hen: 1.2, rooster: 0.8, flyer: 1.5, boss: 2 };
// Vua gà không hồi sinh (TUONG_HOI_SINH = 0, chỉ 1 mạng)
const TUONG_HOI_SINH = 0;
// Vua gà (gà mẹ gốc) có HP_VUA máu, không hồi sinh; vương miện đính ngọc rồng 1 sao, rơi xuống đất khi nó chết
const HP_VUA = 6600;
const NGOC_BAN_KINH = 110;
// Chưởng / vụ nổ của Vegeta (tools/tao-atlas-vegeta.py, lấy từ sheet Frieza): 0 chưởng sao chổi (đầu bên phải) · 1 quả trắng · 3–7 vụ nổ lớn dần
const SP_VG_CHUONG: KhungSprite = { atlas: 'assets/game/vegeta_chuong.png', atlasW: 1536, atlasH: 160, w: 192, h: 160, cot: 8, neoX: 96, neoY: 80 };
const SP_NGOC: KhungSprite = { atlas: 'assets/game/ngoc_rong.png', atlasW: 1792, atlasH: 256, w: 256, h: 256, cot: 7, neoX: 128, neoY: 128 };
// Gà mẹ không còn né ngẫu nhiên: cứ THE_CHU_KY giây vào "thế phòng thủ" THE_KEO_DAI giây trong thế né 100% mọi đòn (hiện chữ "NÉ!", có quầng xanh bao quanh), ngoài thế thì không né đòn nào
const THE_CHU_KY = 6;
const THE_KEO_DAI = 2;
// Chiêu Gọi gà con (mọi gà mẹ): máu dưới GOI_MAU (40%) thì gọi GOI_DAN (cộng thêm 1 con mỗi lần hồi sinh) gà con ra bảo vệ, hồi GOI_HOI giây
const GOI_MAU = 0.4;
// Vua gà (gà mẹ gốc) dưới TRON_MAU máu: bỏ canh trứng đỏ / đi ăn socola, chỉ chạy trốn nhân vật;
// mỗi mạng được đúng 1 lần chạy trốn nhanh: tốc độ gấp TRON_TOC lần tốc độ chạy trốn thường (TOC_TRON), quãng TRON_QUANG = 2 × quãng bay của Zinbu (BAY_CAN)
const TRON_MAU = 0.2;
// Vua gà (gà mẹ gốc) tự hồi HOI_MAU_VUA máu / giây, tới máu tối đa (hpToiDa) (đang hoá socola thì không hồi)
const HOI_MAU_VUA = 2;
// Vua gà đẻ đủ số lượng (đủ GA_CON_TOI_DA gà con và ME_PHU_TOI_DA tướng gà, không đẻ được nữa) thì tự tăng
// VUA_DU_MAU máu / giây và VUA_DU_SAT sát thương / giây, không giới hạn (đang hoá socola thì không tăng)
const VUA_DU_MAU = 5;
const VUA_DU_SAT = 3;
// Đẻ đủ thì mỗi tướng gà (gà mẹ phụ) cũng tự tăng PHU_DU_MAU máu / giây và PHU_DU_SAT sát thương / giây (không giới hạn),
// và to dần PHU_DU_TO mỗi giây tới tối đa PHU_DU_TO_MAX × độ to lúc bắt đầu tăng (Ga.toMax)
const PHU_DU_MAU = 2;
const PHU_DU_SAT = 2;
const PHU_DU_TO = 0.02;
const PHU_DU_TO_MAX = 1.5;
const TRON_TOC = 4;
// Vua gà không hồi sinh nên được trốn chạy nhanh TRON_LAN lần; trong lúc chạy thì bất tử; mỗi lần đều khi máu dưới TRON_MAU và còn bị đuổi
const TRON_LAN = 2;
// Chạy trốn tránh tường / góc vườn: thử TRON_HUONG hướng, nhìn trước TRON_NHIN px (huongTron())
const TRON_HUONG = 16;
const TRON_NHIN = 900;
// Vua gà còn khoẻ (máu từ TRON_MAU trở lên) đuổi nhân vật với tốc độ TOC_DO_TUONG × VUA_DUOI_TOC
const VUA_DUOI_TOC = 9;
// Vua gà chưa đẻ đủ tướng gà (dayPhu sai) thì thấy nhân vật là lánh đi (đi bộ tốc độ đuổi, hướng huongTron()), chỉ đuổi đánh khi
// nhân vật gần nhất trong VUA_NE_GAN; phút 15 (truy sát) thì vẫn đuổi như cũ
const VUA_NE_GAN = 600;
const GOI_HOI = 30;
const GOI_DAN: ('hen' | 'rooster' | 'flyer')[] = ['hen', 'hen', 'rooster', 'rooster', 'flyer'];
const GOI_HIEN = 1.2;
// Gà mẹ phụ chuyên một kiểu (xoay vòng theo thứ tự sinh), mỗi kiểu một màu riêng (nhuộm cả thân trên atlas, nhuộm sẵn) và màu thanh máu
const KIEU_PHU = 5;
const MAU_PHU = ['#3fa7ff', '#ffd23f', '#b46bff', '#ff6bd6', '#ff3b30'];
// Gà mẹ (vua gà / tướng gà) không còn hiệu ứng vẽ riêng (khiên, vòng lửa, vệt báo hiệu): đang dùng chiêu nào thì thân đổi màu theo chiêu đó
// (nhuộm cả thân, giữ đầu trắng, mỏ và chân; tiền tố "tint:" được ve-canvas.ts nhận ra), không dùng chiêu thì màu gà bình thường
const LOC_THE = 'tint:#3fa7ff';
const LOC_LAO = 'tint:#ff8a1f';
const LOC_BAY = 'tint:#2fd36a';
const LOC_TRON = 'tint:#ff6bd6';
const LOC_SO_HO = 'tint:#9a9a9a';
// Hồi chiêu riêng của kiểu chuyên: kiểu Lao hồi 6s, kiểu Bay hồi 9s, kiểu một màu chu kỳ 12s (gà mẹ khác theo LAO_HOI / BAY_HOI / MAU_CHU_KY)
const LAO_HOI_CHUYEN = 6;
const BAY_HOI_CHUYEN = 9;
const MAU_CHU_KY_CHUYEN = 12;
// Sau mỗi lần Lao / Bay gà mẹ lộ sơ hở SO_HO giây: không né được đòn nào. Giữa 2 chiêu bất kỳ (Lao, Bay, đổi màu) nghỉ ít nhất CHIEU_NGHI_CHUNG giây, và các chiêu không chạy cùng lúc.
const SO_HO = 3;
const CHIEU_NGHI_CHUNG = 4;
// Chiêu Lao: tốc độ thật TOC_LAO_THAT px/s, sát thương gấp LAO_SAT, hồi LAO_HOI giây.
// Chiêu Bay: TOC_BAY_THAT px/s, sát thương gấp BAY_SAT, hồi BAY_HOI giây. Cả hai đi thẳng một đường, trúng mỗi nhân vật một lần, nhân vật vẫn né được.
const TOC_LAO_THAT = 500;
const LAO_SAT = 2;
const LAO_HOI = 12;
const TOC_BAY_THAT = 700;
const BAY_SAT = 3;
const BAY_HOI = 15;
// Báo hiệu trước khi phóng (giây), nghỉ sau khi xong, quãng đường = khoảng cách tới mục tiêu + CHIEU_QUANG_THEM (tối đa CHIEU_QUANG_TOI_DA), độ cao lúc bay
const CHIEU_BAO = 1;
const CHIEU_NGHI = 1;
const CHIEU_QUANG_THEM = 250;
const CHIEU_QUANG_TOI_DA = 1400;
const BAY_DO_CAO = 150;
// Chỉ phóng khi mục tiêu xa hơn CHIEU_TOI_THIEU; mục tiêu xa hơn CHIEU_XA thì ưu tiên Bay
const CHIEU_TOI_THIEU = 300;
const CHIEU_XA = 1000;
// 3 màu xoay vòng (đen phản đòn · vàng miễn đòn · đỏ đốt cháy): cứ MAU_CHU_KY giây kích hoạt một màu, kéo dài MAU_KEO_DAI giây
const MAU_TUONG: MauTuong[] = ['den', 'vang', 'do'];
const MAU_CHU_KY = 20;
const MAU_KEO_DAI = 5;
// Màu đỏ: nhân vật đứng trong DOT_BAN_KINH quanh gà tướng bị đốt, DOT_SAT sát thương gốc mỗi giây (trừ theo nhịp DOT_NHIP), không né được
const DOT_BAN_KINH = 160;
const DOT_SAT = 20;
const DOT_NHIP = 0.5;
// Thời gian hiệu ứng mổ / đá (giây)
const MO_THOI_GIAN = 0.35;
// Hạ được gà tướng thì mỗi nhân vật còn sống hồi chừng này máu
const HOI_MAU_TUONG = 60;
// Quả táo: mỗi lần cây đổ có TAO_ROI = 30% rơi 1 quả (cây to chắc chắn rơi 4 quả), đỏ / xanh ngẫu nhiên (TAO_DO_TI_LE = 75% đỏ, 25% xanh). Táo đỏ +VP_HOI máu, táo xanh +VP_MANA mana và mở khoá bay (không giới hạn).
// Nhân vật (không phải mây, chưa gục) đi vào bán kính VP_BAN_KINH thì nhặt; không ai nhặt sau VP_TON_TAI giây thì biến mất.
const TAO_ROI = 0.3;
// Từ phút 5 (tGame ≥ TAO_GIAM_T) cây vườn gà rơi táo ít đi: tỉ lệ rơi nhân TAO_GIAM (cây thường 30% → 15%, cây to 100% → 50%)
const TAO_GIAM_T = 300;
const TAO_GIAM = 0.5;
// Từ phút 10 (tGame ≥ TAO_GIAM_T2) giảm thêm một nửa nữa (cây thường 7,5%, cây to 25%), bù lại táo đỏ Mabu / Zinbu ăn hồi gấp TAO_MAU_GAP (300 máu)
const TAO_GIAM_T2 = 600;
const TAO_MAU_GAP = 3;
const TAO_DO_TI_LE = 0.75;
// Nhân vật gục / chết: tay cầm rung mạnh chừng này ms (rồi 2 nhịp ngắn, rungChet())
const RUNG_CHET_MS = 800;
const VP_HOI = 100;
// Táo xanh hồi VP_MANA mana
const VP_MANA = 80;
const VP_BAN_KINH = 90;
// Hạt đậu thần (loai 'dau', chỉ rơi từ cây trên đảo cát): ăn +DAU_MAU máu và +DAU_MANA mana (không giới hạn, mở khoá bay), Mabu / Zinbu và Cell đều ăn được, gà không ăn
const DAU_MAU = 300;
// Mabu / Zinbu ăn một hạt đậu thần: +DAU_SAT sát thương cộng thẳng vào mỗi đòn (`NguoiChoi.satDau`, không giới hạn)
const DAU_SAT = 5;
// Cell tự hồi máu mỗi giây: Cell thường / Cell to nhất (đảo giữ ngọc rồng, cấp 4)
const CELL_HOI_MAU = 10;
const DAU_MANA = 240;
/** Số hạt đậu thần mỗi cây đảo cát rơi khi đổ */
const DAU_ROI = 2;
/** Gà mẹ đang hoá socola: nhân vật chạm vào (trong bán kính này × độ to) là ăn, nhận ĂN_TUONG_TI_LE máu hiện có và sức mạnh của nó */
const VP_GA_BAN_KINH = 60;
const VP_TON_TAI = 45;
// Hai thanh đen hai bên map (chứa chiêu thức và máu của Mabu / Zinbu) rộng SIDE; nửa vòng tròn chứa nhân vật nhô vào map, bán kính R_NV = 2/3 bảng cũ
const SIDE = 75;
const R_NV = (R_BANG * 2) / 3;
const TOC_DO_DI = 460;
const TOC_DO_BAY = 1800; // tốc độ bay Mabu / Zinbu (gấp 2 bản cũ 900)
const BAY_KHI_XA = 450;
const BAY_TOI_DA = 2400; // tầm bay tối đa (gấp 2 bản cũ 1200)
// Mana: bắt đầu MANA_BAN_DAU; MANA_TOI_DA chỉ là mốc đầy bình (bình vẽ theo max(mốc, mana hiện có)). Dùng để bay (MANA_BAY mỗi giây bay), bắn Chiêu đặc biệt (MANA_CHUONG mỗi chưởng) và Biến mây / socola (MANA_DAC_BIET).
// Đấm / Đá trúng thì hồi MANA_DAM. Tự hồi MANA_HOI mỗi giây khi không bay (chỉ tới MANA_HOI_TOI_DA; táo xanh / socola / đòn trúng cộng không giới hạn); còn dưới MANA_TOI_THIEU thì không bay. Mỗi lần bay xong khoá BAY_KHOA giây mới bay tiếp.
const MANA_BAN_DAU = 200;
const MANA_TOI_DA = 200;
/** Từ ngoài vườn gà nhảy xuống máy bay / phi thuyền vào trong vườn: máu, mana mỗi người đặt lại đúng bấy nhiêu (bay ngang qua vườn không tính) */
const MANA_HOI_TOI_DA = 100;
const MANA_DAM = 5;
const MANA_CHUONG = 30;
const MANA_DAC_BIET = 40;
const MANA_HOI = 2;
const MANA_BAY = 15;
const MANA_TOI_THIEU = 15;
const BAY_KHOA = 2;
const VUNG_BAY_CAN = 0.6; // cần trái phải gạt mạnh mới bay (tránh bay nhầm)
const BAY_CAN = 1200; // mỗi lần gạt cần trái bay một đoạn (gấp 2 bản cũ 600)
const TRON_QUANG = 1200; // quãng trốn chạy nhanh của vua gà (giữ như cũ, không theo BAY_CAN)
const VUNG_CHET_CAN = 0.25; // cần analog gạt dưới mức này coi như nằm yên
/** Tay cầm giả mã Nintendo Switch Pro (057e, ví dụ Zikway Pro Controller, chữ in kiểu Xbox: A dưới · B phải · X trái · Y trên) chạy trên Firefox:
 *  Firefox (id dạng "057e-2009-…") xếp 4 nút theo chữ Nintendo (A phải · B dưới · X trên · Y trái) thay vì theo vị trí như Chrome,
 *  nên phải đổi 0↔1, 2↔3 cho đúng vị trí kiểu Xbox. Chrome (id dạng "… Vendor: 057e …") đã theo vị trí, không đổi */
const laNintendo = (g: Gamepad) => /^057e-/i.test(g.id);
const VUNG_CAN_PHAI = 0.6; // cần phải (chiêu riêng) phải gạt mạnh mới tính, tránh cần trôi tự ra chiêu
const TOC_DO_DAN = 2400;
// Chiêu Biến mây (riêng Mabu, nhóm đòn 3): mây to gấp 2, quét trúng mọi con gà nó đi qua. Hiệu lực MAY_THOI_GIAN giây, sau đó chờ MAY_HOI giây mới dùng lại.
// Tốn MANA_DAC_BIET; đang chạy / đang hồi thì nút chiêu mờ hẳn (hetMana).
const NHOM_MAY = 3;
// Bảng chiêu thức: bán kính cung và bán kính mỗi nút
const R_CUNG = 185;
const R_NUT = 30;
// Bảng chiêu gà mẹ (giữa phía trên) thu nhỏ còn 1/3 so với kích thước gốc, tâm vẫn ở mép trên giữa màn hình
const HE_BANG_TUONG = 1 / 3;
const MAY_THOI_GIAN = 7;
const MAY_HOI = 25;
const MAY_TOC_DO = 1.35;
// Vùng mây quét trúng trên mặt đất (bán kính ngang / dọc, đơn vị bản đồ), cộng thêm khi trúng gà tướng to
const MAY_RX = 330;
const MAY_RY = 150;
// Thân mây nằm cao hơn toạ độ chân nên tâm vùng quét nâng lên chừng này
const MAY_NANG = 90;
const MAY_NHAN_TUONG = { x: 150, y: 70 };
// Gà tướng: mây chỉ trúng một lần mỗi MAY_NHIP giây
const MAY_NHIP = 0.5;
// Tầm đánh (đơn vị bản đồ). Đấm/Đá chọn ngẫu nhiên đòn gần hoặc đòn xa, đòn xa đánh được xa hơn.
// 
const BAN_KINH_NO = 150;
const TAM_DAM_GAN = 200;
const TAM_DAM_XA = 400;
const TAM_DA_GAN = 250;
const TAM_DA_XA = 500;
const TAM_CHIEU = 1200;
/** Super Bư: chưởng (Chiêu đặc biệt) tầm gấp SB_TAM_GAP, hồi SB_CHUONG_HOI giây */
const SB_TAM_GAP = 2;
/** Cỡ ô lưới tìm đường của Frieza trên thần điện */
const FZ_O = 60;
/** Giá đi qua một ô bị chặn (so với 1 của ô đi được) */
const FZ_O_CHAN = 30;
const SB_CHUONG_HOI = 0.5;
// Tầm nhìn (sương mù kiểu Dota) = 1,5 × tầm xa nhất của đấm xa / đá xa. Gà ngoài tầm nhìn thì ẩn; nhân vật và chưởng đang bay đều mang theo tầm nhìn.
const TAM_DANH_XA = Math.max(TAM_DAM_XA, TAM_DA_XA);
const TAM_NHIN = TAM_DANH_XA * 1.5;
// Gà tướng nhìn xa gấp 3 lần nhân vật: thấy nhân vật trong tầm này thì đuổi đánh, không thì đi loanh quanh
const TAM_NHIN_TUONG = 1500;
// Gà ngoài màn hình (thêm lề GA_THUA_LE) và cách mọi nhân vật quá GA_THUA_XA (hơn tầm nhìn gà mẹ / tầm tránh vây) chỉ cập nhật mỗi GA_THUA_NHIP khung
const GA_THUA_NHIP = 4;
const GA_THUA_LE = 400;
const GA_THUA_XA = 1900;
/** Hiệu năng + lối chơi: chỉ VAY_TOI_DA tướng gà (gà mẹ phụ) gần nhân vật nhất được đuổi / vây đánh cùng lúc (chọn lại mỗi VAY_NHIP giây);
 *  số còn lại lang thang và giữ cách nhân vật ít nhất VAY_TRANH (ngoài khung nhìn), nên không bao giờ cả 40 con cùng chen trên màn hình */
const VAY_TOI_DA = 12;
const VAY_NHIP = 0.5;
const VAY_TRANH = 1500;
/** Tốc độ lùi ra của tướng gà ngoài nhóm vây (× TOC_DO_TUONG, thật ~90 px/s) */
const VAY_LUI_TOC = 6;
// Tầm gà con phát hiện và lao vào nhân vật = tầm đánh xa nhất (không đổi theo tầm nhìn)
const TAM_LAO = TAM_DANH_XA;
// Gà con ngửi thấy nhân vật trong TAM_NGUI_NV thì đi về phía nhân vật (xu hướng đuổi theo); ngửi thấy táo đỏ trong TAM_NGUI_TAO thì đi tới ăn
const TAM_NGUI_NV = 800;
const TAM_NGUI_TAO = 500;
// Giới hạn số gà (hiệu năng): đủ ME_PHU_TOI_DA tướng gà thì trứng đỏ không nở thêm tướng gà; đủ GA_CON_TOI_DA gà con thì không nở / gọi thêm gà con.
// Khi đã đủ, loại gà đó bỏ giới hạn tầm ngửi: đi ăn táo đỏ / socola và tìm Mabu / Zinbu (đang ở trong vườn gà) khắp vườn (dayCon / dayPhu).
const ME_PHU_TOI_DA = 5;
const GA_CON_TOI_DA = 15;
// Bù cho ít gà hơn: gà con và tướng gà (không tính vua gà) sát thương ×GA_MANH_SAT, tốc độ di chuyển ×GA_MANH_TOC, ra đòn nhanh ×GA_MANH_DANH
const GA_MANH_SAT = 2;
const GA_MANH_TOC = 2;
const GA_MANH_DANH = 2;
// Tốc độ gà lao vào nhân vật (gà bay giữ nguyên tốc độ bay, chỉ đổi hướng)
// Hệ số nhân tốc độ di chuyển thật của mọi loại gà (kể cả gà tướng): 3/4 tốc độ gốc ghi trong các hằng số (trước 0,25, tăng ×3)
const HE_SO_TOC_GA = 0.75;
/** Tốc độ gà tăng theo thời gian chơi (tocGaTheoPhut()): từ phút 5 ×1,5 · phút 10 ×2 · phút 15 ×3 (lúc này gà còn bay đi truy sát, GA_TRUY_T) */
const GA_TOC_MOC: readonly { t: number; k: number }[] = [{ t: 900, k: 3 }, { t: 600, k: 2 }, { t: 300, k: 1.5 }];
/** Chơi tới chừng này giây thì gà (gà con, tướng gà trong nhóm vây; vua gà không) rời vườn bay đi truy sát Mabu / Zinbu khắp nơi như bóng ma Goku */
const GA_TRUY_T = 900;
/** Gà đang truy sát: mục tiêu xa hơn chừng này (hoặc gà đang ở trên vực) thì bay thẳng tới, gần và đang trên đất thì đuổi / đánh như thường */
const GA_TRUY_GAN = 700;
/** Tốc độ thật (px/s) của gà đang bay đi truy sát: 1/2 tốc độ lao của bóng ma Goku (GY_LAO_TOC) */
const GA_TRUY_TOC = GY_LAO_TOC * 0.5;
const TOC_DO_LAO: Record<string, number> = { hen: 160, rooster: 240 };
const TAM_DON: Record<string, number> = {
  punch_combo: TAM_DAM_GAN,
  punch_long: TAM_DAM_XA, punch_long_2: TAM_DAM_XA, punch_dash: TAM_DAM_XA, punch_charge: TAM_DAM_XA,
  kick_arc: TAM_DA_GAN, kick_sweep: TAM_DA_GAN,
  kick_long: TAM_DA_XA, kick_long_2: TAM_DA_XA, antenna_whip: TAM_DA_XA,
};
// Vai trò từng chiêu: Đá hất lùi gà con (không phải gà mẹ) DA_DAY px/s (giảm dần) và làm choáng DA_CHOANG giây; Chiêu đặc biệt (chưởng) xuyên qua mọi gà trên đường bay rồi nổ bán kính BAN_KINH_NO.
// Combo từ COMBO_GIAM_HOI trở lên thì chưởng hồi nhanh gấp 1 / COMBO_HOI_CHUONG.
const DA_DAY = 900;
const DA_CHOANG = 0.7;
const COMBO_GIAM_HOI = 10;
const COMBO_HOI_CHUONG = 0.5;
const CHUONG_XUYEN = 70;
// Tính cách gà con. Gà đỏ lao DO_CHAY giây rồi khựng DO_KHUNG giây (nhận sát thương ×DO_NHAN lúc khựng).
// Gà đen bay vòng quanh nhân vật bán kính DEN_VONG_BK (tốc độ thật DEN_VONG_TOC) trong DEN_VONG_T giây, báo hiệu DEN_BAO giây (vệt đỏ), nhào thẳng với tốc độ thật DEN_NHAO_TOC rồi nghỉ DEN_NGHI giây.
// Gà trắng đi thành đàn: lao vào nhân vật thì tản ra vây quanh (HEN_VAY).
const DO_CHAY = 1.5;
const DO_KHUNG = 1;
const DO_NHAN = 1.5;
const DEN_VONG_BK = 380;
const DEN_VONG_TOC = 230;
const DEN_VONG_T = 3;
const DEN_BAO = 0.8;
const DEN_NHAO_TOC = 650;
const DEN_NHAO_THEM = 200;
const DEN_NGHI = 1.2;
const HEN_VAY = 55;
const HEN_DAN = 700;
// Cứu đồng đội: người còn sống phủ mây (Mabu) / socola (Zinbu) lên người ngã sau CUU_CHO giây, sống sót CUU_THOI_GIAN giây (mây / socola bám theo, nối bằng dây) thì người ngã hồi sinh với CUU_MAU máu
const CUU_THOI_GIAN = 15;
/** Mỗi nhân vật chỉ được cứu sống lại tối đa 2 lần cả ván (tổng 3 mạng tính cả mạng đầu); lần gục thứ 3 thì chết hẳn */
const HOI_SINH_TOI_DA = 2;
// Khoảng cách bám: mây / socola trôi theo người cứu tới khi còn cách chừng này (nối bằng sợi dây)
const CUU_BAM = 170;
const CUU_TOC_BAM = 900;
const CUU_CHO = 1.5;
const CUU_TACH = 1;
// Hồi sinh với CUU_MAU_TI_LE = 1/2 dung lượng máu tối đa trước khi chết (hpMax), dung lượng cũng còn chừng đó;
// tối thiểu CUU_MAU (chết nhiều lần không tụt xuống quá thấp)
const CUU_MAU = 100;
const CUU_MAU_TI_LE = 0.5;
// Quả cầu trốn (2 quả giữa map): nhân vật chạm vào là chui vào trốn CAU_TRON giây (gà không thấy, không bị đánh),
// hồi CAU_HOI_MAU máu/s tới đầy bình (hpMax) và đầy mana (MANA_TOI_DA); hết giờ thì vỡ ra (hoạt ảnh CAU_VO giây) rồi CAU_MOC giây sau mới có quả mới
const CAU_TRON = 10;
const CAU_HOI_MAU = 20;
const CAU_VO = 1.6;
const CAU_MOC = 20;
const CAU_BAN_KINH = 160;
// Vị trí 2 quả cầu so với tâm map (tránh chỗ nhân vật xuất hiện lúc đầu ván)
const CAU_VI_TRI = [[-450, -420], [450, -420]];
const SP_CAU: KhungSprite = { atlas: 'assets/game/cau_buu.png', atlasW: 1440, atlasH: 800, w: 240, h: 400, cot: 6, neoX: 120, neoY: 350 };
// Cảm giác đánh: hit-stop (game chạy chậm còn DUNG_HE_SO trong vài chục mili giây khi đòn mạnh trúng), rung màn hình
const DUNG_HE_SO = 0.08;
const RUNG_BIEN = 6;
const KHOA_KY_LUC = 'chicken-shooting-game.ky-luc';

const DIEM: Record<LoaiGa, number> = { hen: 10, rooster: 20, flyer: 30, boss: 500 };
// Cỡ gà so với gà thường (gà tướng gấp 5 lần)
const TL_GA: Record<LoaiGa, number> = { hen: 1, rooster: 1.1, flyer: 1, boss: 2.5 };
// Bán kính trúng đòn của gà cỡ 1; nhân với TL_GA
const BAN_KINH_GA = 44;
// Từ chân tới tâm thân gà (đơn vị sprite, trước khi nhân TL_GA)
const CHAN_GA = 40;
const MAU_LONG: Record<LoaiGa, string> = { hen: '#fff6d5', rooster: '#ce3024', flyer: '#40404e', boss: '#ce3024' };
const MAU_LONG_TUONG = ['#fff6d5', '#ce3024', '#40404e'];
const MAU_GA = { hen: GA_TRANG, rooster: GA_DO, flyer: GA_DEN, boss: GA_TUONG } satisfies Record<LoaiGa, KhungSprite>;
const MAU_SANG = 'brightness(1.7) saturate(0.6)';
// Bộ lọc màu của gà tướng: nháy sáng báo hiệu Lao / Bay, rồi 3 màu đen / vàng / đỏ (vẽ bằng atlas nhuộm sẵn, xem ve-canvas.ts)
const LOC_BAO = 'brightness(2.2) saturate(0.5)';
const LOC_DEN = 'brightness(0.22) contrast(1.3)';
const LOC_VANG = 'sepia(1) saturate(5) hue-rotate(-12deg) brightness(1.25)';
const LOC_DO = 'sepia(1) saturate(7) hue-rotate(-52deg) brightness(1.05)';
// Gà tướng: máu, thời gian chờ giữa 2 lần xuất hiện (giây), tốc độ đi
const CHO_TUONG_DAU = 0;
const CHO_TUONG = 10;
// Vườn gà ngủ (không còn nhân vật trong vườn): mỗi giây tướng gà tăng NGU_PHU_MAU máu + NGU_PHU_SAT sát thương, vua gà NGU_VUA_MAU + NGU_VUA_SAT (không giới hạn)
const NGU_PHU_MAU = 2;
const NGU_PHU_SAT = 1;
const NGU_VUA_MAU = 3;
const NGU_VUA_SAT = 2;
const TOC_DO_TUONG = 60;
// Gà mẹ gốc đẻ trứng: mỗi lượt 4 quả thường (2 gà trắng, 1 gà đỏ, 1 gà đen, DAN_TRUNG; +1 mỗi lần hồi sinh) rồi quả thứ 5 là trứng đỏ đặc biệt; trứng thường nở sau TRUNG_NO giây; khoảng cách giữa 2 lượt theo choDeTrung().
const DAN_TRUNG: ('hen' | 'rooster' | 'flyer')[] = ['hen', 'hen', 'rooster', 'flyer'];
const TRUNG_NO = 2;
const TRUNG_CHO = 15;
// Trứng đỏ đặc biệt (do gà mẹ GỐC đẻ: quả thứ 5 của mỗi lượt trứng, cứ TRUNG_CHO giây): to gấp TRUNG_DB_TO lần quả thường, gà mẹ gốc canh quanh nó (TRUNG_DB_BAO_VE).
// Trong thời gian ấp (apTrungDb) nở đều 4 gà con mạnh dần (GA_DB_SUC: sức mạnh nhân máu / sát thương, GA_DB_TO: độ to): gà con thường, x2 to gấp đôi, x3, x4; hết thời gian ấp thì nở ra một gà mẹ phụ (đi đánh thay gà mẹ gốc, không giới hạn số lượng).
const TRUNG_DB_TO = 5;
const TRUNG_DB_NO = 10;
// Thời gian ấp trứng đỏ (tới lúc nở tướng gà) và thời gian giữa 2 lượt đẻ, theo số tướng gà (gà mẹ phụ) đang sống lúc đẻ:
// ≤ 5 con: ấp 5s · 6–10 con: ấp 10s · từ 11 con: ấp 15s. ≤ 10 con: đẻ 10s một lượt · từ 11 con: 15s một lượt.
// 4 gà con của trứng đỏ nở đều trong lúc ấp (nhịp = thời gian ấp / 5).
const apTrungDb = (soPhu: number): number => (soPhu <= 5 ? 5 : soPhu <= 10 ? 10 : 15);
const choDeTrung = (soPhu: number): number => (soPhu <= 10 ? 10 : TRUNG_CHO);
const TRUNG_DB_BAO_VE = 450;
const GA_DB_SUC = [1, 2, 3, 4];
const GA_DB_TO = [1, 2, 2.5, 3];
// Gà mẹ gốc chạy trốn nhân vật trong tầm TAM_NHIN_TUONG (tốc độ gốc, sẽ nhân HE_SO_TOC_GA)
const TOC_TRON = 480;
// Gà mẹ phụ chết: điểm thưởng (không hồi máu cho đội, không hồi sinh)
const DIEM_PHU = 200;
const DIEM_DANH_TUONG = 15;
// Bộ lọc màu socola của gà mẹ (vẽ bằng atlas nhuộm sẵn)
const LOC_SOCOLA = 'sepia(1) saturate(1.6) brightness(0.5) contrast(1.1)';
/** Socola hồng (gà con trúng chưởng ăn của Mabu) */
const LOC_SOCOLA_HONG = 'brightness(0.6) sepia(1) saturate(8) hue-rotate(-62deg) brightness(1.2)';
/** Đòn ăn: Zinbu quất râu (antenna_whip), Mabu bắn chưởng (energy_ball); gà con trúng thì hoá socola, bị kéo về và nhân vật nhận AN_TI_LE máu (hiện có) của gà thành cả máu lẫn mana */
const DON_AN: Record<string, string> = { Zinbu: 'antenna_whip', Mabu: 'energy_ball' };
const AN_TI_LE = [0.03, 0.05]; // theo chỉ số nhân vật: Mabu 3%, Zinbu 5%
const SOCOLA_GA_TI_LE = 0.02; // gà ăn socola hồi 2% máu tối đa của con gà đã chết thành socola đó (VatPham.hpGa)
const KEO_TOC = 1400;

const TEN_DON: Record<string, string> = {
  roll: 'Cuộn tròn', energy_ball: 'Cầu năng lượng',
};

const ngauNhien = (a: number, b: number) => a + Math.random() * (b - a);
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const dongHe01 = (v: number) => kep(v, 0, 1);
// Sát tường gạch quanh bản đồ là dừng hẳn
const kepX = (v: number) => (banDoHt === 'sa' ? kep(v, TG.x0, TG.x1) : kep(v, TUONG, MAP - TUONG));
const kepY = (v: number) => (banDoHt === 'sa' ? kep(v, TG.y0, TG.y1) : kep(v, TUONG, MAP - TUONG));

/** Bản đồ đang chơi: 'co' đồng cỏ (cả map là đất) · 'sa' đảo sa mạc (biển chặn đường, xem ban-do.ts) */
let banDoHt: LoaiBanDo = 'co';
/** Rải cây / bụi / đá theo lưới có nhiễu, hạt giống cố định nên mỗi ván cùng một map; chừa vùng xuất phát ở giữa */
function taoTrangTri(): TrangTri[] {
  let h = 20240611;
  const r = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const kq: TrangTri[] = [];
  const O = 230;
  for (let gx = 0; gx < MAP; gx += O) {
    for (let gy = 0; gy < MAP; gy += O) {
      if (r() > 0.6) continue;
      const x = gx + r() * O;
      const y = gy + 60 + r() * (O - 60);
      if (hyp(x - MAP / 2, y - MAP / 2) < 450) continue;
      const k = r();
      const loai = k < 0.35 ? 0 : k < 0.65 ? 1 : k < 0.85 ? 2 : 3;
      const lat = r() < 0.5;
      // Để trống quanh 2 quả cầu trốn (bỏ sau khi đã rút số ngẫu nhiên để phần còn lại của map không đổi)
      // Không mọc sát / trong tường gạch quanh map
      if (Math.min(x, y, MAP - x, MAP - y) < TUONG + 150) continue;
      if (CAU_VI_TRI.some(([dx, dy]) => hyp(x - MAP / 2 - dx, y - MAP / 2 - dy) < 500)) continue;
      // Một phần cây là cây to (chọn theo toạ độ, không dùng r() để map không đổi)
      kq.push({ x, y, loai, lat, to: loai === 0 && Math.floor(x * 7 + y * 13) % 4 === 0 });
    }
  }
  return kq;
}

/** Cảnh vật các lục địa (`sa`, ảnh `hinh` trong trai-dat-hinh.ts), hạt giống cố định nên mỗi ván như nhau:
 *  - cây đậu thần (loai 0): đảo chẵn CAY_SA_CHAN, đảo lẻ CAY_SA_LE cây mỗi lục địa Cell, cây đầu là cây to; Cell / Frieza chỉ tìm các cây này
 *  - cây cảnh (LOAI_CANH_CAY): đánh đổ được nhưng không rơi gì, mọc lại như cây thường
 *  - vật ngắm (LOAI_VAT): kỳ quan, bụi cỏ, thuyền…, không đổ, không cản đường */
const CAY_SA_CHAN = 8;
const CAY_SA_LE = 7;
const LOAI_CANH_CAY = 30;
const LOAI_VAT = 31;
const O_CANH = 900;
function taoCanhTraiDat(): TrangTri[] {
  let h = 777013;
  const r = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const chon = (ds: TenHinh[]) => ds[Math.floor(r() * ds.length)]!;
  const kq: TrangTri[] = [...KY_QUAN, ...TREN_BIEN].map((k) => ({ x: k.x, y: k.y, loai: LOAI_VAT, lat: false, sa: true, hinh: k.hinh }));
  const soKy = kq.length;
  const trong = (x: number, y: number, le: number) =>
    doSau(x, y) > le && !trongVuon(x, y) && !trongThan(x, y, 300) && !trongMeCung(x, y, 300) && !trongHam(x, y, 500) &&
    !DAO.some((d) => hyp(x - d.x, y - d.y) < 600) && !TUONG_RONG.some((t) => Math.abs(x - t.x) < 350 && y > t.y - 450 && y < t.y + 1100) &&
    !kq.some((t, i) => { const m = HINH_TD[t.hinh!]; return i < soKy ? Math.abs(x - t.x) < (m.w * m.k) / 2 + 160 && y > t.y - 260 && y < t.y + 420 : hyp(x - t.x, y - t.y) < 480; });
  for (let d = 0; d < SO_DAO; d++) {
    const v = LUC_DIA[d]!, can = d % 2 ? CAY_SA_LE : CAY_SA_CHAN;
    for (let k = 0, co = 0; k < 6000 && co < can; k++) {
      const x = v.x0 + r() * (v.x1 - v.x0), y = v.y0 + r() * (v.y1 - v.y0), lat = r() < 0.5;
      if (!trongVongDao(x, y, d, -300) || !trong(x, y, 260) || kq.some((t) => t.loai === 0 && hyp(t.x - x, t.y - y) < 1100)) continue;
      kq.push({ x, y, loai: 0, lat, sa: true, to: co === 0, hinh: chon(THAM_THUC[datTai(v, x, y)].cay) });
      co++;
    }
  }
  for (const v of LUC_DIA) {
    for (let gx = v.x0; gx < v.x1; gx += O_CANH) for (let gy = v.y0; gy < v.y1; gy += O_CANH) {
      const x = gx + r() * O_CANH, y = gy + r() * O_CANH, cay = r() < 0.5, bo = r() < 0.2, lat = r() < 0.5;
      if (bo || sauVung(v, x, y) < 100 || !trong(x, y, cay ? 200 : 140)) continue;
      const tt = THAM_THUC[datTai(v, x, y)];
      kq.push({ x, y, loai: cay ? LOAI_CANH_CAY : LOAI_VAT, lat, sa: true, hinh: chon(cay ? tt.cay : tt.vat) });
    }
  }
  return kq;
}

/** Lề lọc khung nhìn của một cảnh vật lục địa (cạnh lớn nhất của ảnh) */
const leHinh = (t: TrangTri) => { const m = HINH_TD[t.hinh!]; return Math.max(m.w / 2, m.h) * m.k * (t.to ? CAY_TO_HE_SO : 1) + 40; };

/** Số loại tảng đá trên núi đá (atlas DA_NUI trong ve-canvas.ts) */
const SO_DA_NUI = 8;
/** Tảng đá trên núi đá (đánh dấu `nui`, `loai` = 1..SO_DA_NUI, không phải cây nên không đổ): thưa, cách bờ đủ xa.
 *  Ít vật (~30) để nhẹ khung hình; hai loại đầu là khối đá to, hiếm hơn. */
function taoTrangTriNui(): TrangTri[] {
  let h = 424243;
  const r = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const kq: TrangTri[] = [];
  const O = 700;
  for (let gx = NUI_KHUNG.x0; gx < NUI_KHUNG.x1; gx += O) {
    for (let gy = NUI_KHUNG.y0; gy < NUI_KHUNG.y1; gy += O) {
      if (r() > 0.5) continue;
      const x = gx + r() * O, y = gy + r() * O;
      if (!trongNui(x, y, -250) || KY_QUAN.some((k) => Math.abs(x - k.x) < 900 && Math.abs(y - k.y) < 450)) continue;
      const loai = r() < 0.2 ? 1 + Math.floor(r() * 2) : 3 + Math.floor(r() * (SO_DA_NUI - 2));
      kq.push({ x, y, loai, lat: r() < 0.5, nui: true });
    }
  }
  return kq;
}

// Lề giữ vật nằm trọn trong bản đồ (đơn vị bản đồ). Sprite vẽ phía trên toạ độ chân nên lề trên lớn hơn lề dưới.
// Thêm loại vật mới thì khai báo lề ở đây và gọi giuTrongMap() cho nó.
interface Le { x: number; tren: number; duoi: number; }
const LE_NV: Le = { x: 80, tren: 230, duoi: 75 };
const LE_GA: Le = { x: 50, tren: 90, duoi: 10 };
const LE_BAY: Le = { x: 70, tren: 150, duoi: 60 };
const LE_VP: Le = { x: 60, tren: 60, duoi: 20 };
// Bóng ma Goku (biến `ginyu`, cao ~230 kể cả lơ lửng, rộng ~170)
const LE_GY: Le = { x: 100, tren: 230, duoi: 20 };
const LE_FZ: Le = { x: 100, tren: 260, duoi: 20 };
// Trứng thường (cao ~45) và trứng đỏ (to gấp TRUNG_DB_TO, có vầng sáng)
const LE_TRUNG: Le = { x: 30, tren: 50, duoi: 10 };
const LE_TRUNG_DB: Le = { x: 200, tren: 300, duoi: 40 };
const LE_TUONG: Le = { x: 110, tren: 165, duoi: 20 };
// Mabu dạng mây to gấp 2 nên lề rộng hơn; k = hệ số phóng to (1 → 2) để lề đổi mượt lúc biến hình
const LE_MAY: Le = { x: 380, tren: 200, duoi: 45 };
const leNhanVat = (k: number): Le => ({
  x: LE_NV.x + (LE_MAY.x - LE_NV.x) * (k - 1),
  tren: LE_NV.tren + (LE_MAY.tren - LE_NV.tren) * (k - 1),
  duoi: LE_NV.duoi + (LE_MAY.duoi - LE_NV.duoi) * (k - 1),
});
// Gà con nở từ trứng đỏ to hơn (g.to) nên lề cũng rộng ra theo
const leCuaGa = (g: { loai: LoaiGa; to?: number }): Le => {
  const le = g.loai === 'boss' ? LE_TUONG : g.loai === 'flyer' ? LE_BAY : LE_GA;
  const k = g.to ?? 1;
  return k === 1 ? le : { x: le.x * k, tren: le.tren * k, duoi: le.duoi * k };
};
// Cỡ thật của gà (gà con nở từ trứng đỏ to hơn)
const tlGa = (g: { loai: LoaiGa; to?: number }) => TL_GA[g.loai] * (g.to ?? 1);
// Gà mẹ phụ = gà tướng không phải gà mẹ gốc
const laMePhu = (g: Ga) => g.loai === 'boss' && !g.goc;
// Máu tối đa: vua gà (gà mẹ gốc) mỗi lần hồi sinh thêm HP_GA (100 → 200 → 300), gà khác HP_GA (gà nở từ trứng đỏ × suc)
const hpToiDa = (g: Ga) => (g.goc ? HP_VUA : HP_GA * (g.db ? g.suc ?? 1 : 1));
// Hệ số sát thương của gà tướng theo lần hồi sinh; sát thương gốc của mọi con gà
const satGa = (g: Ga) => (SAT_GA[g.loai] * (g.suc ?? 1) + (g.satThem ?? 0)) * (g.goc ? 1 : GA_MANH_SAT);
// Thời gian giữa 2 đòn của gà (gà con / tướng gà nhanh gấp GA_MANH_DANH)
const hoiDanhGa = (g: Ga) => HOI_DANH_GA[g.loai]! / (g.goc ? 1 : GA_MANH_DANH);
// Tỉ lệ né của gà: gà mẹ né 100% khi đang trong thế phòng thủ (trừ lúc sơ hở / hoá socola), ngoài thế 0%; gà con theo NE_GA
const neGa = (g: Ga) => (g.loai === 'boss' ? ((g.the ?? 0) > 0 && (g.soHo ?? 0) <= 0 && (g.socola ?? 0) <= 0 ? 1 : 0) : NE_GA[g.loai]);
// Chiêu nào gà mẹ dùng được: gà mẹ gốc chỉ có ba màu; gà mẹ phụ theo kiểu chuyên (0 Lao · 1 Bay · 2-4 một màu cố định)
const duocLao = (g: Ga) => !g.goc && (g.kieuPhu === undefined || g.kieuPhu === 0);
const duocBay = (g: Ga) => !g.goc && (g.kieuPhu === undefined || g.kieuPhu === 1);
const dsMauCua = (g: Ga): MauTuong[] => (g.goc ? MAU_TUONG : g.kieuPhu === undefined ? MAU_TUONG : g.kieuPhu >= 2 ? [MAU_TUONG[g.kieuPhu - 2]] : []);
// Tướng gà (gà mẹ phụ) dùng chiêu dày gấp TUONG_CHIEU_GAP: mọi thời gian hồi / chu kỳ chiêu (Lao, Bay, đổi màu, thế phòng thủ, nghỉ giữa 2 chiêu) chia cho hệ số này; vua gà giữ nguyên
const TUONG_CHIEU_GAP = 2;
const hoiChieu = (g: Ga, t: number) => (laMePhu(g) ? t / TUONG_CHIEU_GAP : t);
const hoiLaoCua = (g: Ga) => hoiChieu(g, g.kieuPhu === 0 ? LAO_HOI_CHUYEN : LAO_HOI);
const hoiBayCua = (g: Ga) => hoiChieu(g, g.kieuPhu === 1 ? BAY_HOI_CHUYEN : BAY_HOI);
const chuKyMau = (g: Ga, ds: unknown[]) => hoiChieu(g, ds.length === 1 ? MAU_CHU_KY_CHUYEN : MAU_CHU_KY);
// Kẹp vật vào trong bản đồ; trả về cờ chạm mép theo từng trục để vật tự bật lại
// Đảo sa mạc: vườn gà (map cỏ, 0..MAP) giữa biển, vòng đảo cát quanh. vung = 'vuon' (gà, trứng, gà mẹ: luôn trong tường vườn)
// hoặc 'dao' (chỉ trên cát, biển bị đẩy lên bờ gần nhất); nhân vật không ghi, theo vị trí (đang trong vườn thì ở lại trong vườn). quaNuoc = đang bay nên được ở trên biển.
function giuTrongMap(o: { x: number; y: number }, le: Le, quaNuoc = false, vung?: 'vuon' | 'dao') {
  if (banDoHt === 'sa' && (vung ? vung === 'dao' : !trongVuon(o.x, o.y))) {
    const x = kep(o.x, TG.x0 + le.x, TG.x1 - le.x);
    const y = kep(o.y, TG.y0 + le.tren, TG.y1 - le.duoi);
    const r = { cx: x !== o.x, cy: y !== o.y };
    o.x = x;
    o.y = y;
    if (!quaNuoc) {
      const d = veDat(o);
      // Thần điện: không đi xuyên điện thờ / vườn cây / hàng cọ / chân cột vòm
      const c = raKhoiChanThan(o);
      // Mê cung bom: không đi xuyên gạch / thùng gỗ / ô bí ẩn / hang
      const m = raKhoiMeCung(o);
      r.cx ||= d.cx || c.cx || m.cx;
      r.cy ||= d.cy || c.cy || m.cy;
    }
    return r;
  }
  const x = kep(o.x, TUONG + le.x, MAP - TUONG - le.x);
  const y = kep(o.y, TUONG + le.tren, MAP - TUONG - le.duoi);
  const r = { cx: x !== o.x, cy: y !== o.y };
  o.x = x;
  o.y = y;
  return r;
}

/** Kéo vật về trong thần điện (đã triệu hồi, không ai thoát được): kẹp theo khung, đang không bay thì đẩy lên nền đá và ra khỏi vật cản */
function giamThan(o: { x: number; y: number }, bay: boolean): void {
  if (trongThan(o.x, o.y, -120) && (bay || doSau(o.x, o.y) > 0)) return;
  o.x = kep(o.x, THAN.x0 + 120, THAN.x1 - 120);
  o.y = kep(o.y, THAN.y0 + 120, THAN.y1 - 120);
  if (bay) return;
  if (doSau(o.x, o.y) <= 0) {
    // Lưới đi lại có thể chỉ ra đảo gần nhất ngoài khung: kéo dần về cổng thần điện cho tới khi đứng trên nền đá
    for (let k = 0; k < 20 && doSau(o.x, o.y) <= 40; k++) { o.x += (THAN_CONG.x - o.x) * 0.2; o.y += (THAN_CONG.y - o.y) * 0.2; }
  }
  raKhoiChanThan(o);
}

// Vùng của nhân vật theo vị trí hiện tại: trong vườn gà hay ngoài đảo (dùng để không cho đi bộ / bay vượt tường vườn)
const vungCua = (o: { x: number; y: number }): 'vuon' | 'dao' | undefined => (banDoHt !== 'sa' ? undefined : trongVuon(o.x, o.y) ? 'vuon' : 'dao');

function tronMau(a: number[], b: number[], k: number) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * k));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/** Kết quả một ván, gửi lên máy chủ */
export interface KetQua { diem: number; diemMabu: number; diemZinbu: number; thoiGian: number; }

export class Game {
  /** Gọi khi bấm Đóng (trang cha tự xử lý) */
  onDong: () => void = () => {};
  /** Gọi khi màn chơi / dữ liệu đổi và cần vẽ lại phần HTML phủ (màn bắt đầu, tạm dừng, kết thúc) */
  onManPhu: () => void = () => {};
  /** Tay cầm bấm nút bắt đầu ở màn bắt đầu (giao diện quyết định mở hướng dẫn hay vào chơi) */
  onNutBatDau: () => void = () => {};
  /** Tay cầm bấm B ở màn bắt đầu / hướng dẫn: quay lại bước trước */
  onNutQuay: () => void = () => {};
  /** Tay cầm bấm X ở màn chọn chế độ: đánh dấu thẻ, chờ bấm B để xác nhận */
  onNutX: () => void = () => {};
  /** Tay cầm 1 bấm trái / phải ở màn bắt đầu (sang = -1 / 1); giao diện trả true nếu đã dùng (chọn bản đồ ở màn mục tiêu) */
  /** Thẻ đang chọn ở màn chọn chế độ (chỉ số trong THE_CHON), chữ thập / cần trái chọn (trái-phải từng thẻ, lên-xuống đổi hàng) */
  menuChon = THE_CHON.indexOf('ca2');
  /** Nút đang chọn ở màn tạm dừng (0 Tiếp tục · 1 Lưu game), chữ thập / cần trái lên-xuống để chọn, A để bấm */
  menuTamDung = 0;
  /** Tay cầm bấm A ở màn tạm dừng: giao diện bấm nút đang chọn (menuTamDung) */
  onNutTamDung: () => void = () => {};
  /** Màn kết thúc: đã bấm X, đang chờ bấm B để chơi lại */
  choiLaiChoB = false;
  private menuCanCu = 0;
  /** Gọi khi ván kết thúc (để lưu điểm lên máy chủ) */
  onKetThuc: (kq: KetQua) => void = () => {};
  private khungEl!: HTMLDivElement;
  private canvasEl!: HTMLCanvasElement;

  W = W_MAC_DINH;
  readonly BAR = BAR;
  readonly R_TUONG = R_BANG * HE_BANG_TUONG;
  readonly SIDE = SIDE;
  readonly R_NV = R_NV;
  readonly HP_NV = HP_NV;
  readonly R_BANG = R_BANG;
  readonly R_NUT = R_NUT;
  readonly H = H;
  get GIUA(): number {
    return this.W / 2;
  }
  readonly MAP = MAP;
  readonly TUONG = TUONG;
  readonly MAU_LONG = MAU_LONG;
  readonly MAU_SANG = MAU_SANG;
  readonly HP_GA = HP_GA;
  readonly S_NV = S_NV;
  readonly SP_TUONG = GA_TUONG;
  readonly TUONG_HOI_SINH = TUONG_HOI_SINH;
  readonly TRUNG_DB_TO = TRUNG_DB_TO;
  readonly HE_BANG_TUONG = HE_BANG_TUONG;
  readonly R_CUNG = R_CUNG;
  // Chu vi vòng tiến độ quanh nút chiêu của gà tướng
  readonly CHU_VI_NUT = 2 * Math.PI * (R_NUT + 6);
  readonly EP_GA = EP_GA;

  man: ManChoi = 'start';
  /** Chỗ vua gà xuất hiện lần đầu (chốt lúc vào ván để nhân vật xuất phát ở góc xa nhất) */
  private viTriVua: { x: number; y: number } | null = null;
  nguoi: NguoiChoi[] = this.taoNguoiChoi();
  ga: Ga[] = [];
  /** Gà con đã hoá socola đang bị kéo về nhân vật để ăn (không còn trong this.ga, không chạy AI) */
  keoGa: Ga[] = [];
  /** Cell canh đảo (mỗi đảo một cấp, 6–10 con); cellView = phần nằm trong khung nhìn và tầm nhìn */
  cell: Cell[] = [];
  cellView: Cell[] = [];
  /** Đợt vây chưởng đang diễn ra theo nhóm (không lưu ván; 'do' = Cell đỏ, 'con' = đàn Cell con được triệu hồi): giờ mở đợt, góc gốc, chỉ số người bị vây */
  cellLoat: { do?: { t: number; g0: number; muc: number }; con?: { t: number; g0: number; muc: number } } = {};
  /** Đội Cell từng đảo (không lưu ván): đang xuất trận, id con tách đàn, người nó đuổi, giờ đàn được dịch chuyển lần tới */
  /** an = id con đi bắn cây ăn đậu thần (-1 / thiếu = chưa có) */
  cellDoi: { chien: boolean; tach: number[]; muc: number; dichDan: number; an?: number }[] = [];
  /** Lúc (this.t) mỗi nhân vật bị chưởng Cell trúng gần nhất, để tính combo chưởng (không lưu ván) */
  cellChuongLuc: number[] = [];
  /** Thứ tự đòn chưởng của Cell bạo nộ trong chuỗi combo hiện tại trên mỗi nhân vật (không lưu ván) */
  cellComboDem: number[] = [];
  /** Phát chưởng Cell đỏ (gốc hay bản sao) trúng mỗi người chơi gần nhất còn chưa thành cặp: giờ game và id con bắn (combo đôi CELL_DO_DOI_*, không lưu ván) */
  cellDoDoiLuc: { t: number; cid?: number; con?: boolean }[] = [];
  /** Combo đòn Frieza (đấm + chưởng chung chuỗi, như Cell bạo nộ): lúc trúng gần nhất và thứ tự đòn trong chuỗi trên mỗi nhân vật (không lưu ván) */
  fzChuongLuc: number[] = [];
  fzComboDem: number[] = [];
  /** Đòn của người chơi đang được xử lý (id lần ra đòn, DON_MOI cho mây); null = không phải đòn người chơi (con Bư…), không tính combo */
  private donDang: number | null = null;
  /** Chuỗi combo đòn bản sao bóng ma Goku trên mỗi nhân vật bị đánh (không lưu ván) */
  gyCb: { cb?: ChuoiCombo }[] = [];
  /** Tiệc sinh nhật Cell: bánh ở giữa vòng Cell; chưởng Cell bắn vào bánh (chỉ để đẹp, không lưu); banhView = bánh nằm trong khung nhìn */
  tiec: Tiec[] = [];
  chuongTiec: ChuongTiec[] = [];
  chuongTiecView: ChuongTiec[] = [];
  /** Bóng ma Goku canh núi đá (một con, biến vẫn tên `ginyu`); gyView = có vẽ không (trong khung nhìn + tầm nhìn) */
  ginyu: Ginyu = taoGinyu();
  gyView = false;
  /** Animation của bản sao (nhân vật bị sao chép); không lưu ván */
  gyNv: NhanVat | null = null;
  /** Frieza đi loanh quanh điện thờ trên thần điện (không lưu ván); fzView = có vẽ không (trong khung nhìn + tầm nhìn) */
  frieza: Frieza = taoFrieza();
  fzView = false;
  banhView: Tiec[] = [];
  /** Cổng dịch chuyển giữa đảo Cell 10 con (trang trí, tính từ vị trí tiệc, không lưu ván); congView = có vẽ không */
  cong = { x: 0, y: 0 };
  congView = false;
  /** Cổng dịch chuyển trên thần điện (cặp với `cong`): có vẽ không */
  congThanView = false;
  /** Người vừa bước ra khỏi cổng dịch chuyển: phải đi xa khỏi cổng rồi mới vào lại được (không lưu ván) */
  private congCho: number[] | null = null;
  /** Mê cung bom (không lưu ván: tải lại là mê cung mới nguyên): bom, lửa / nước, quái ăn thịt, vật phẩm, đồ cứu người, trạng thái từng nhân vật.
   *  Các mảng *View là phần nằm trong khung nhìn (quái và vật phẩm còn bị sương mù) */
  mc: TrangThaiMc = taoMeCung();
  /** Khung trước có người ở map mê cung bom (lúc từ không có thành có thì mê cung làm mới, `lamMoiMeCung()`; không lưu ván) */
  private mcCoNguoi = false;
  /** Giây đã chờ từ lúc nhặt ngọc 4 sao mà còn người ở map mê cung: đủ MC_XONG_CHO thì cả đội về đảo 1 (không lưu ván) */
  private mcXong = 0;
  mcBomView: BomMc[] = [];
  mcLuaView: LuaMc[] = [];
  mcTiaView: TiaMc[] = [];
  mcVpView: VpMc[] = [];
  mcDoView: DoMc[] = [];
  /** p đã ở trong mê cung ở khung trước (để nhắc cách dùng bom lúc vừa vào; không lưu ván) */
  /** Hệ số to của từng nhân vật (MC_TO_NV khi ở mê cung / đường hầm, đổi dần) */
  toMc = [1, 1];
  /** Hợp thể Super Bư (không lưu ván): chu = người điều khiển ra đòn, mang thân Super Bư (`nv` đổi sang SUPER_BU) · nhap = người bị nhập
   *  (ẩn, đi theo, chỉ điều khiển đi lại / bay của Super Bư) · con = giây còn lại · truoc = máu / mana hai người lúc hợp thể · hpMax / manaMax = của Super Bư */
  hopThe: { chu: number; nhap: number; solo: boolean; con: number; nvCu: NhanVat; truoc: { hp: number; mana: number }[]; hpMax: number; manaMax: number } | null = null;
  /** Giây còn chờ mới hợp thể lại được (sau khi tách) */
  hopTheHoi = 0;
  /** Con của Super Bư (chỉ có lúc hợp thể, không lưu ván); conBuView = các con trong khung nhìn; conBuLan = số lần đã đẻ lần hợp thể này; conBuHoi = chờ giữa 2 lần đẻ */
  conBu: ConBu[] = [];
  conBuView: ConBu[] = [];
  /** Mabu / Zinbu con của Super Bư giả (không lưu ván); conGiaView = các con đang thấy */
  conGia: ConGia[] = [];
  conGiaView: ConGia[] = [];
  conBuLan = 0;
  private conBuHoi = 0;
  /** Lúc bấm gần nhất của từng nút A / B / X / Y (chỉ số 0..3) của từng người, để nhận ra hai người cùng bấm A (hợp thể) / Y (tách hợp thể).
   *  Nhớ riêng từng nút (không chỉ nút cuối): người ra đòn lúc hợp thể bấm liên tục A / X / B nên nút cuối hiếm khi là Y */
  private hopNut: number[][] = [[-1e9, -1e9, -1e9, -1e9], [-1e9, -1e9, -1e9, -1e9]];
  /** Mỗi người đang giữ nút Y (người ra đòn hay giữ Y bắn chưởng liên tục: vẫn tính là đang bấm Y để tách hợp thể) */
  private giuY: [boolean, boolean] = [false, false];
  /** Chơi 1 người: lúc vừa bấm A / B (bấm cả hai trong HOP_THE_CUA giây thì biến Super Bư) */
  private hopNutSolo: [number | undefined, number | undefined] | null = null;
  /** Hẹn giờ chữ báo cổng không mở (đồng đội gục / đang trốn / đang bay) */
  private congBao = 0;
  /** Dịch chuyển xong: khung sau camera nhảy thẳng tới chỗ mới */
  private camNgay = false;
  trungDe: TrungGa[] = [];
  trungView: TrungGa[] = [];
  dan: Dan[] = [];
  vet: Vet[] = [];
  chu: Chu[] = [];
  long: Long[] = [];
  xep: VatXep[] = [];
  /** Toàn bộ cây / bụi / đá của map (sinh một lần, cố định); chỉ vật trong khung nhìn mới vào `xep` */
  trangTri: TrangTri[] = taoTrangTri();
  /** Lưới ô TT_O chia trang trí (vị trí cố định) theo chỗ đứng: lọc khung nhìn / quét đường đạn chỉ duyệt các ô chạm hộp cần xét
   *  thay vì cả ~440 vật mỗi khung. Dựng lại khi mảng trangTri đổi (ván mới) */
  private ttLuoi = new Map<number, TrangTri[]>();
  private ttLuoiCua: TrangTri[] | null = null;
  private ttTamView: TrangTri[] = [];
  private ttTamDan: TrangTri[] = [];
  /** Bản đồ chọn ở màn mục tiêu (nhớ để Chơi lại giữ nguyên): 'co' đồng cỏ · 'sa' đảo sa mạc */
  banDo: LoaiBanDo = 'sa';
  /** Bản đồ của ván đang dựng (trangTri, nền, biển): chỉ đổi khi bắt đầu ván, để màn chọn map không vẽ lẫn */
  banDoVan: LoaiBanDo = 'co';
  gaBayView: Ga[] = [];
  /** Mọi gà mẹ (gốc + phụ) còn sống nằm trong khung nhìn và tầm nhìn: để vẽ thanh máu */
  tuongView: Ga[] = [];
  /** Vùng đang thấy (tính trong capNhatView()): không lên máy bay thì chỉ thấy khối đất nhân vật đang đứng, bên kia vực đen */
  thayVuon = true;
  /** Có người đang ở trong vườn gà: vật trong vườn không bị sương mù */
  private vuonRo = true;
  /** Bản đồ nhỏ (chỉ khi ngồi máy bay): vị trí máy bay và hướng bay (radian) */
  banDoNho: { x: number; y: number; huong: number } | null = null;
  private mbCu = { x: 0, y: 0 };
  private mbHuong = 0;
  private ptHuong = 0;
  /** Camera đã vào hẳn trong vườn gà (kẹp cứng theo tường) */
  private camVuon = false;
  thayDao = true;
  /** Đang thấy thần điện (có nhân vật đứng trên đó hoặc có người ngồi máy bay) */
  thayThan = true;
  // Gà mẹ GỐC còn sống (không lọc theo khung nhìn): avatar, số mạng, mũi tên chỉ hướng
  tuongSong: Ga | null = null;
  /** Ngọc rồng đã nhặt (số sao, theo thứ tự nhặt) xếp ở thanh đen trên, bên trái; ngocBay = viên đang bay từ chỗ nhặt lên thanh đen */
  ngocNhat: number[] = [];
  /** Đã báo chữ Cell đỏ truy sát (không lưu ván) */
  private cellTruyBao = false;
  /** Đã có nhân vật ra khỏi vườn gà (lần đầu, kể cả ngồi máy bay / phi thuyền) */
  private daRaVuon = false;
  /** Hết CELL_TRUY_T giây mà chưa ai ra khỏi vườn gà: máy bay / phi thuyền không còn đặt lại máu / mana (cả ván) */
  private cellTruyVuon = false;
  /** Đã chơi tới CELL_TRUY_T: Cell đỏ (còn sống) truy sát mọi nơi cả ván */
  private cellTruyT = false;
  /** Giây `tGame` của lần tạo bản sao Cell đỏ kế tiếp (đầu ván CELL_SAO_T; mỗi lần nhân bản, kể cả lúc hồi máu quay lại,
   *  đặt lại = lúc đó + CELL_SAO_NHIP; lưu ván `truyVuon.csT`) */
  private cellSaoMoc = CELL_SAO_T;
  /** Cell đỏ đã triệu hồi đàn Cell con (để ăn, hoặc lúc bị hạ) hay đã tới phút 20: Cell con không theo đội hình đảo, truy sát khắp nơi, không ăn đậu nữa (cả ván) */
  private cellCuuDo = false;
  /** Giây đã trôi từ lúc nhặt đủ ngọc rồng (-1 = chưa đủ); đủ THANG_CHO thì thắng (kiemTraThang(), không lưu ván) */
  private tThang = -1;
  /** Frieza bay đi truy sát Mabu / Zinbu khắp thế giới (cả ván); hợp thể Super Bư làm được và giữ được ở mọi nơi */
  fzTruy = false;
  /** Đã qua mốc mở khoá hợp thể ở mọi nơi (chỉ để báo chữ một lần, không lưu ván) */
  private hopMoBao = false;
  /** Mốc tốc độ gà đã báo (chỉ số trong GA_TOC_MOC tính ngược, 0 = chưa tăng), không lưu ván */
  private gaTocBac = 0;
  /** Bóng ma Goku đã rời núi đá đi truy sát (sau GY_TRUY_T giây mà chưa bị hạ hẳn), cả ván */
  gyTruy = false;
  /** Phút 20: người chơi và các trùm còn sống bị triệu hồi về thần điện, không ai thoát ra được nữa (cả ván) */
  trieuHoi = false;
  /** Phút 25 (SANG_MC_T): người chơi đã bị dịch chuyển từ thần điện tới cửa mê cung bom, thôi bị giam trên thần điện (trùm vẫn bị giam) */
  sangMc = false;
  /** tGame lúc thấy 4 trùm đều đã chết sau khi triệu hồi về thần điện (-1 = chưa); không lưu ván */
  private hetTrumT = -1;
  /** Phút 20 mà 4 trùm (Cell đỏ, Frieza, bóng ma Goku, vua gà) đều đã chết: thay vì triệu hồi về thần điện, cả đội bị triệu hồi vào đường hầm
   *  mê cung bom chơi lượt cuối (kiemTraTrieuHoi() → trieuVeMc()); đã xảy ra thì không triệu hồi nữa */
  trieuMc = false;
  /** Lượt cuối mê cung bom (trieuMc) đang diễn ra: không ai ra khỏi map mê cung bằng đường hầm, chỉ ra được bằng lối thoát (tắt trong mcRaDao()) */
  mcCuoi = false;
  ngocBay: { x: number; y: number; t: number; slot: number; sao: number }[] = [];
  readonly NGOC_BAY_T = 1.1;
  /** Đang đua rồng (map Long Mạch, dừng cả thế giới): pha 'vao' = rồng bay lên từ tượng · 'huongDan' = bảng hướng dẫn nút bấm / chưởng của rồng đã chọn,
   *  chờ mọi người bấm A · 'dua' · 'ra' = bay về đảo; null = không đua (không lưu ván) */
  dua: { d: DuaRong; pha: 'vao' | 'huongDan' | 'dua' | 'ra'; t: number } | null = null;
  /** Màn hướng dẫn đua rồng: người p đã bấm A (sẵn sàng) */
  duaSan: boolean[] = [false, false];
  /** Người chơi p đang nhập vào tượng rồng i (chỉ số TUONG_RONG / RONG), -1 = không (không lưu ván) */
  nhapRong: number[] = [-1, -1];
  /** Người phải bước ra khỏi vùng tượng mới nhập được (vừa thoát / vừa bay về / vừa tải ván) */
  private choTuong: boolean[] = [true, true];
  /** Vừa bấm B / Y thoát khỏi tượng: phải thả nút ra rồi mới ra đòn được (không thì khung sau bắn luôn chiêu của nút đó) */
  private choNha: boolean[] = [false, false];
  /** Tượng rồng i đã bị phá vỡ: số giây còn lại tới lúc mọc lại, 0 = còn nguyên (không lưu ván) */
  tuongVo: number[] = TUONG_RONG.map(() => 0);
  /** Điều khiển của từng người trong map đua (docTayCam() ghi, capNhatDua() dùng) */
  private duaNhap: (NhapDua | null)[] = [null, null];
  /** Đang ở Đảo Sinh Tồn (dừng cả thế giới): 'vao' = bay sang (màn trắng dần) · 'choi' · 'ket' = hiện kết quả · 'ra' = bay về; null = không (không lưu ván) */
  st: { s: SinhTon; pha: 'vao' | 'choi' | 'ket' | 'ra'; t: number } | null = null;
  /** Máy bay vừa rời đảo / vừa báo đảo đóng: phải bay ra xa rồi quay lại mới vào được */
  private choSt = false;
  /** Máy bay đang ở trong vùng an toàn quanh đảo (để báo một lần lúc bay vào) */
  private trongSt = false;
  private stNhap: (NhapSt | null)[] = [null, null];
  /** (x, y) nằm trong khung nhìn camera hiện tại (cộng lề) */
  trongView(x: number, y: number, le: number): boolean {
    const k = this.khungNhin;
    return x > k.x0 - le && x < k.x1 + le && y > k.y0 - le && y < k.y1 + le;
  }
  /** Đảo Sinh Tồn đã đóng (đã thắng, có ngọc 7 sao) */
  get stDong(): boolean {
    return this.ngocNhat.includes(ST_NGOC_SAO);
  }
  /** Đang vẽ màn Đảo Sinh Tồn thay cho thế giới */
  get stMan(): boolean {
    return !!this.st && this.st.pha !== 'vao';
  }
  /** Đường đua rồng đã đóng (đã lấy ngọc 6 sao); chưa lấy thì đua lại bao nhiêu lần cũng được vì ngọc 6 sao cần để thắng */
  get duaDong(): boolean {
    return this.ngocNhat.includes(DUA_NGOC_SAO);
  }
  /** 6 tượng rồng trên đảo Cell đỏ: hiện ra sau khi lấy ngọc 2 sao của Cell (link chính và link test) */
  get tuongRongHien(): boolean {
    return this.ngocNhat.includes(NGOC_TIEC_SAO);
  }

  /** Đầu ván: cả đội đang ngồi máy bay lượn quanh Trái Đất chọn lục địa (tới khi hạ cánh xong). Đồng hồ ván chưa chạy, quái không nhắm / không bắn được máy bay. Lưu ván `truyVuon.chon` */
  chonDat = false;
  /** Lúc chọn lục địa mà phi công chưa chạm cần lái: máy bay tự bay vòng, đang tới CHON_VONG[chonToi] */
  private tuLai = false;
  private chonToi = 0;

  /** Máy bay lên trời ngay từ đầu ván, mọi người chơi ngồi sẵn */
  private batDauChonDat(): void {
    const m = this.mayBay;
    m.x = CHON_XUAT_PHAT.x;
    m.y = CHON_XUAT_PHAT.y;
    m.pha = 'bay';
    m.z = 1;
    m.ngoi = this.nguoi.flatMap((n, p) => (n.vang ? [] : [p]));
    for (const p of m.ngoi) { this.nguoi[p]!.x = m.x; this.nguoi[p]!.y = m.y - MB_NANG; }
    this.mbCu = { x: m.x, y: m.y };
    this.mbHuong = 0;
    this.chonDat = this.tuLai = true;
    this.chonToi = 0;
  }

  /** Nơi hạ cánh được ngay dưới máy bay lúc chọn lục địa: 5 lục địa Cell, châu Úc, vườn gà (dao = -1); trên biển / đảo nhỏ thì null */
  datDuoi(): { ten: string; quai: string; dao: number } | null {
    const m = this.mayBay;
    if (trongVuon(m.x, m.y)) return { ten: 'Vườn gà', quai: 'vua gà', dao: -1 };
    for (let i = 0; i <= UC; i++) {
      if (sauVung(LUC_DIA[i]!, m.x, m.y, 0) <= 0) continue;
      return { ten: LUC_DIA[i]!.ten, quai: i === UC ? 'bóng ma Goku' : i === CELL_NGOI_DAO ? 'Cell bạo nộ' : `${CELL_SO_DAO[i]} Cell`, dao: i };
    }
    return null;
  }

  /** Phi công bấm A lúc chọn lục địa: hạ cánh xuống lục địa bên dưới (gần bờ / cửa hầm mê cung thì lùi dần vào giữa lục địa) */
  private haCanh(): void {
    const m = this.mayBay;
    // Vừa vào ván: bỏ qua nút A còn dính từ nút "Vào chơi"
    if (m.pha !== 'bay' || m.t < 0.5) return;
    const d = this.datDuoi();
    if (!d) {
      if (this.t - this.thanBaoLuc > 1.5) {
        this.thanBaoLuc = this.t;
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 850, text: '🌊 HÃY BAY TỚI MỘT LỤC ĐỊA!', mau: '#9be7ff', t: 0 });
      }
      return;
    }
    let x = m.x, y = m.y;
    if (d.dao < 0) {
      x = kep(x, TUONG + MB_LE, MAP - TUONG - MB_LE);
      y = kep(y, TUONG + MB_LE, MAP - TUONG - MB_LE);
    } else {
      const t = d.dao === UC ? NUI : DAO[d.dao]!, l = hyp(t.x - x, t.y - y), so = Math.ceil(l / 100);
      for (let i = 1; i <= so && (doSau(x, y) < CHON_BO || trongHam(x, y, CHON_BO)); i++) {
        x = m.x + ((t.x - m.x) * i) / so;
        y = m.y + ((t.y - m.y) * i) / so;
      }
    }
    m.goc = { x, y };
    m.pha = 'ha';
    m.t = 0;
    m.chay = false;
    this.mbVx = this.mbVy = 0;
  }

  /** Hạ cánh xong: cả đội bước ra hai bên máy bay, ván bắt đầu tính giờ, từ đây quái bắn máy bay như thường */
  private xuongMb(): void {
    const m = this.mayBay;
    const roi = m.ngoi;
    Object.assign(m, { x: m.goc.x, y: m.goc.y, pha: 'dau', t: 0, z: 0, ngoi: [] });
    roi.forEach((p, i) => {
      const n = this.nguoi[p]!;
      n.x = m.x + (i === 0 ? -CHON_RA : CHON_RA);
      n.y = m.y + 25;
      n.dich = null;
      n.cuaCan = false;
      giuTrongMap(n, leNhanVat(n.nv.heSoTo));
      n.nv.tiepDat();
    });
    this.chonDat = this.tuLai = false;
    this.vet.push({ id: this.id++, x: m.x, y: m.y, t: 0, loai: 'no' });
    this.rungMan(0.3, 6);
  }

  /** Link test đua rồng: ván 2 người, đã có ngọc 2 sao, Cell đỏ bỏ đi, hai người đứng trước tượng (ngay = nhập tượng luôn) */
  batDauThuDua(): void {
    this.batDau(THU_DUA_MOT ? 'mabu' : 'ca2');
    this.chonDat = this.tuLai = false;
    this.mayBay = taoMayBay(this.mayBay.goc.x, this.mayBay.goc.y);
    this.cell = this.cell.filter((c) => this.daoCell(c) !== CELL_NGOI_DAO);
    this.vatPham = this.vatPham.filter((v) => !(v.loai === 'ngoc' && v.sao === NGOC_TIEC_SAO));
    this.ngocNhat.push(NGOC_TIEC_SAO);
    [1, 4].forEach((i, p) => {
      const n = this.nguoi[p];
      if (!n) return;
      n.x = TUONG_RONG[i]!.x;
      n.y = TUONG_RONG[i]!.y + (THU_DUA_RONG === 'ngay' ? 0 : 330);
      n.dich = null;
    });
    if (THU_DUA_RONG === 'ngay') { this.nhapRong = [1, 4]; this.choTuong = [true, true]; }
    this.camNgay = true;
  }

  /** Link test Đảo Sinh Tồn: vào ván, cả đội ngồi máy bay ở mép vùng an toàn quanh đảo (ngay = vào đảo luôn) */
  batDauThuSt(): void {
    this.batDau(THU_ST_MOT ? 'mabu' : 'ca2');
    this.chonDat = this.tuLai = false;
    this.mayBay.pha = 'bay';
    this.mayBay.z = 1;
    this.mayBay.ngoi = this.nguoi.flatMap((n, p) => (n.vang ? [] : [p]));
    this.mbVeSt(DAO_ST.cam + 300);
    if (THU_SINH_TON === 'ngay') this.vaoSt();
  }

  // ─── Đảo Sinh Tồn (bay máy bay tới đảo giữa đảo 0 và núi đá → trận bắn súng sinh tồn với 15 quái) ───

  /** Đặt máy bay (và người ngồi trên) cách tâm Đảo Sinh Tồn `r` về phía đảo 0 */
  private mbVeSt(r: number): void {
    const m = this.mayBay, d = DAO[0]!;
    const dx = d.x - DAO_ST.x, dy = d.y - DAO_ST.y, l = hyp(dx, dy);
    m.x = DAO_ST.x + (dx / l) * r;
    m.y = DAO_ST.y + (dy / l) * r;
    m.chay = false;
    this.mbVx = this.mbVy = 0;
    for (const p of m.ngoi) {
      const n = this.nguoi[p]!;
      n.x = m.x;
      n.y = m.y - MB_NANG * m.z;
      n.dich = null;
    }
    this.camNgay = true;
  }

  /** Máy bay (chở cả đội) bay tới giữa Đảo Sinh Tồn thì nhảy dù vào trận */
  private capNhatBaySt(): void {
    const m = this.mayBay;
    if (m.pha !== 'bay' || !m.ngoi.length) { this.trongSt = false; return; }
    const n = this.nguoi[m.ngoi[0]!]!;
    const trong = trongVungSt(m.x, m.y);
    if (trong && !this.trongSt) this.baoTuong(n, '🛡 VÙNG AN TOÀN: QUÁI KHÔNG VÀO ĐƯỢC, KHÔNG BẮN ĐƯỢC MÁY BAY!');
    this.trongSt = trong;
    const kc = hyp(m.x - DAO_ST.x, m.y - DAO_ST.y);
    if (kc > DAO_ST.vao + 500) this.choSt = false;
    if (kc >= DAO_ST.vao || this.choSt || this.stDong) return;
    this.choSt = true;
    this.vaoSt();
  }

  /** Quái (Cell, gà, Frieza, bóng ma Goku, kể cả thân triệu hồi / bản sao) không vào được vùng an toàn quanh Đảo Sinh Tồn: bị đẩy ra mép */
  private chanQuaiSt(): void {
    const day = (o: { x: number; y: number }) => {
      if (!trongVungSt(o.x, o.y)) return;
      const dx = o.x - DAO_ST.x, dy = o.y - DAO_ST.y, l = hyp(dx, dy) || 1;
      o.x = DAO_ST.x + (l > 1 ? dx / l : 1) * DAO_ST.cam;
      o.y = DAO_ST.y + (dy / l) * DAO_ST.cam;
    };
    for (const c of this.cell) day(c);
    for (const g of this.ga) day(g);
    day(this.frieza);
    if (this.fzSao) day(this.fzSao.f);
    day(this.ginyu);
    if (this.gy2) day(this.gy2);
  }

  private vaoSt(): void {
    const ds = this.nguoi.map((n, p) => ({ n, p })).filter((o) => !o.n.vang).map((o) => ({ p: o.p, ten: NHAN_VAT[o.n.ki]?.ten ?? 'Bạn', ki: o.n.ki }));
    if (!ds.length) return;
    this.st = { s: new SinhTon(ds), pha: 'vao', t: 0 };
    this.stNhap = [null, null];
  }

  /** Trận sinh tồn: bay sang → chơi tới khi có kết quả → hiện kết quả → về lại máy bay cạnh đảo; thắng thì người hạ nhiều nhất nhận ngọc 7 sao, thua (cả đội bị loại) thì thua cả ván */
  private capNhatSt(dt: number): void {
    const st = this.st!;
    st.t += dt;
    if (st.pha === 'vao') { if (st.t >= ST_VAO_T) { st.pha = 'choi'; st.t = 0; } return; }
    if (st.pha === 'choi') {
      st.s.capNhat(dt, this.stNhap);
      // Nút vừa bấm chỉ tính một lần; cần / nút giữ vẫn giữ tới khung sau
      for (const n of this.stNhap) if (n) { n.a = false; n.bua = false; n.b = false; }
      for (const r of st.s.rung) this.rungTayCam(r.p, r.ms, r.manh ? 0.9 : 0.4);
      st.s.rung.length = 0;
      for (const a of st.s.am) this.am.sung(a.loai, a.to);
      st.s.am.length = 0;
      if (st.s.ketQua !== 'chua') { st.pha = 'ket'; st.t = 0; }
      return;
    }
    if (st.pha === 'ket') { if (st.t >= ST_KET_T) { st.pha = 'ra'; st.t = 0; } return; }
    if (st.t < ST_RA_T) return;
    const kq = st.s.ketQua, thang = st.s.nguoiThang;
    this.st = null;
    // Về lại máy bay, lơ lửng cạnh đảo (còn trong vùng an toàn)
    this.mbVeSt(DAO_ST.vao + 1700);
    if (kq === 'thang') {
      const m = this.nguoi[thang] ?? this.nguoi.find((n) => !n.vang);
      if (m && !this.ngocNhat.includes(ST_NGOC_SAO)) this.nhatNgoc(m, m.x, m.y - 120, ST_NGOC_SAO);
    } else {
      // Cả đội bị loại ở Đảo Sinh Tồn: thua cả ván
      this.ketThuc(false);
      return;
    }
    if (this.stDong) {
      // Đảo đóng hẳn: máy bay ở ngoài mép chặn, tự bay ra một đoạn (còn trong vùng an toàn) rồi phi công lái tiếp
      this.mbVeSt(DAO_ST.chan + 50);
      const m = this.mayBay, pl = this.nguoi[m.ngoi[0]!], k = (DAO_ST.cam - 100) / (DAO_ST.chan + 50);
      if (pl) pl.dich = { x: DAO_ST.x + (m.x - DAO_ST.x) * k, y: DAO_ST.y + (m.y - DAO_ST.y) * k };
    }
  }

  /** Độ trắng màn hình lúc bay sang / bay về Đảo Sinh Tồn (0..1) */
  stChuyen(): number {
    const st = this.st;
    if (!st) return 0;
    if (st.pha === 'vao') return Math.min(1, st.t / ST_VAO_T);
    if (st.pha === 'ra') return Math.min(1, st.t / ST_RA_T);
    return 0;
  }
  // Gà mẹ đang đánh (phụ gần nhân vật nhất; chưa có thì gà mẹ gốc): chiêu hiện trên thanh đen phía trên
  tuongBang: Ga | null = null;
  // Vật phẩm máu trên map (vatPhamView: chỉ cái nằm trong khung nhìn)
  vatPham: VatPham[] = [];
  vatPhamView: VatPham[] = [];
  // Cứu đồng đội (cuuView: chỉ cái nằm trong khung nhìn)
  cuu: Cuu[] = [];
  cuuView: Cuu[] = [];
  // Quả cầu trốn giữa map (cauTron) và các quả nằm trong khung nhìn (cauView, cũng được xếp theo y trong xep)
  cauTron: CauTron[] = taoCauTron();
  readonly SP_CAU = SP_CAU;
  readonly SP_NGOC = SP_NGOC;
  readonly SP_VG_CHUONG = SP_VG_CHUONG;
  readonly SP_CELL = SP_CELL;
  readonly SP_CELL_TIEC = SP_CELL_TIEC;
  cauView: CauTron[] = [];
  // Máy bay trong vườn gà (mayBay) và hình / số giây hồi phục để vẽ (chỉ lấy khi nằm trong khung nhìn)
  mayBay: MayBay = taoMayBay(MAP / 2, MAP / 2);
  /** vận tốc máy bay khung trước (Cell bắn đón đầu) */
  private mbVx = 0;
  /** giờ game được báo lại chữ "Cell đang ngồi trên ngọc" */
  private baoGiuNgoc = 0;
  private mbVy = 0;
  readonly SP_MB = SP_MB;
  mbView: MbHinh | null = null;
  phiThuyen: PhiThuyen = taoPhiThuyen(this.mayBay);
  readonly SP_PT = SP_PT;
  ptView: MbHinh | null = null;
  mbDemView: { x: number; y: number; con: number } | null = null;
  ptDemView: { x: number; y: number; con: number } | null = null;
  // Giây hit-stop còn lại và biên độ rung màn hình
  private dungHinh = 0;
  private rungBien = RUNG_BIEN;
  // Vệt đỏ chỉ hướng lúc gà mẹ báo hiệu Lao / Bay (chỉ khi trong khung nhìn)
  vachView: { x1: number; y1: number; x2: number; y2: number; a: number; w?: number }[] = [];
  // Lần hồi sinh của gà tướng gần nhất (để bảng vẫn hiện khi chờ hồi sinh)
  lanTuong = 0;
  private soLanTuong = 0;
  /** Khung nhìn thế giới của lần capNhatView() gần nhất (dùng để biết gà nào đang ngoài màn hình, gaThua()) */
  private khungNhin = { x0: 0, x1: 0, y0: 0, y1: 0 };
  /** Đếm khung logic, để so le các gà cập nhật thưa */
  private khungSo = 0;
  // Vườn gà ngủ khi không còn nhân vật nào trong vườn: gà, trứng giữ nguyên và đứng yên tới khi nhân vật quay lại
  private vuonNgu = false;
  // Số gà mẹ phụ đã sinh trong ván (quyết định kiểu chuyên và màu của con kế tiếp)
  private demPhu = 0;
  /** Dấu X đỏ đếm ngược của trứng đỏ (cuối mũi tên chỉ hướng); chỉ lấy khi nằm trong khung nhìn */
  private nhinNguon: { x: number; y: number }[] = [];
  // Chỉ những vật trong khung nhìn mới được vẽ (xem CLAUDE.md)
  vetView: Vet[] = [];
  danView: Dan[] = [];
  longView: Long[] = [];
  chuView: Chu[] = [];
  fps = 0;
  private fpsDem = 0;
  private fpsMoc = 0;
  camX = MAP / 2;
  camY = MAP / 2;
  camZ = ZOOM;
  /** Lựa chọn ở màn bắt đầu (nhớ để Chơi lại giữ nguyên) */
  cheNguoi: CheNguoi = 'ca2';
  // Chỉ có 1 tay cầm thì nó điều khiển nhân vật này (nút View để đổi); có 2 tay cầm thì mỗi tay một nhân vật
  tayCam = 0;
  // Thông tin tay cầm đang kết nối (hiện ở màn bắt đầu) và nút vừa bấm gần nhất (để dò tay cầm lạ)
  tayCamTen: string[] = [];
  tayCamNut = '';
  /** Vì sao ván bị tạm dừng (hiện ở màn tạm dừng để dò lỗi tay cầm) */
  lyDoDung = '';
  private nutCu = new Map<number, boolean[]>();
  private tayCamGan: number[] = [-1, -1]; // chỉ số tay cầm đang giữ từng nhân vật (rút / cắm lại không làm đổi vai)
  private rungLan = [0, 0];
  private dangGan: number[] = [-1, -1];
  private dsTayCam: Gamepad[] = [];
  tGame = 0;
  t = 0;
  rung = 0;
  chamDen = 0;
  kyLuc = 0;
  kyLucMoi = false;
  mauHoangHon = 'rgb(255,220,140)';
  doHoangHon = 0;

  // Canvas 2D: bộ vẽ (ve-canvas.ts), ngữ cảnh vẽ và kích thước hiển thị
  private ve = new VeCanvas();
  private ctx: CanvasRenderingContext2D | null = null;
  private cssW = 0;
  private cssH = 0;
  private dpr = 1;
  /** Trần độ phân giải canvas (đơn vị: tỉ lệ điểm ảnh): tự hạ dần khi FPS thấp (máy yếu), FPS cao ổn định thì tăng lại dần */
  private dprTran = DPR_TOI_DA;
  private fpsThap = 0;
  private fpsCao = 0;
  /** Lúc hạ / tăng độ phân giải gần nhất (ms, performance.now) và thời gian phải chờ trước khi thử tăng lại */
  private dprLucHa = 0;
  private dprLucTang = -Infinity;
  private dprChoTang = DPR_CHO;
  /** Chế độ mát máy (FPS_MAT khung / giây, độ phân giải ≤ DPR_MAT): tự bật khi FPS dưới MAT_BAT_FPS, tự tắt sau MAT_THOI_GIAN giây chơi */
  matMay = false;
  /** Số giây chơi còn lại của lần mát máy hiện tại */
  matMayCon = 0;
  private matDem = 0;
  private datKhung: () => void = () => {};
  /** Canvas nền (cát / biển) nằm dưới canvas chính, độ phân giải NEN_TL × điểm ảnh CSS */
  private canvasNen: HTMLCanvasElement | null = null;
  private ctxNen: CanvasRenderingContext2D | null = null;
  private manDaVe: ManChoi | null = null;
  private id = 1;
  private rafId = 0;
  private lanCuoi = 0;
  private henTuong = CHO_TUONG_DAU;
  private goLangNghe: (() => void)[] = [];

  constructor(khung: HTMLDivElement, canvas: HTMLCanvasElement) {
    this.khungEl = khung;
    this.canvasEl = canvas;
    this.capNhatView(0, true);
    this.docKyLuc();
  }

  /** Gắn sự kiện và chạy vòng lặp game */
  private am = new AmThanh();

  khoiDong(): void {
    (document.activeElement as HTMLElement | null)?.blur();
    this.khungEl.focus();

    {
      // Khung chiếm cả cửa sổ: chiều rộng khung nhìn theo tỉ lệ cửa sổ nên map tràn sát hai bên, không còn dải đen
      const vua = () => {
        const kt = this.khungEl.getBoundingClientRect();
        if (kt.width > 0 && kt.height > 0) this.W = kep(Math.round(((H + BAR) * kt.width) / kt.height - 2 * SIDE), W_TOI_THIEU, W_TOI_DA);
        // Canvas theo kích thước khung và độ phân giải màn hình (tối đa 2× cho nhẹ)
        this.cssW = kt.width;
        this.cssH = kt.height;
        this.dpr = Math.min(this.dprTranThat(), this.dprTran);
        const cv = this.canvasEl;
        const pw = Math.max(1, Math.round(kt.width * this.dpr));
        const ph = Math.max(1, Math.round(kt.height * this.dpr));
        if (cv.width !== pw || cv.height !== ph) {
          cv.width = pw;
          cv.height = ph;
        }
        const nen = this.canvasNen;
        if (nen) {
          const nw = Math.max(1, Math.round(kt.width * NEN_TL));
          const nh = Math.max(1, Math.round(kt.height * NEN_TL));
          if (nen.width !== nw || nen.height !== nh) {
            nen.width = nw;
            nen.height = nh;
          }
        }
      };
      this.ctx = this.canvasEl.getContext('2d');
      // Canvas nền nằm ngay dưới canvas chính (xem VeCanvas.veNenRieng)
      this.canvasNen = document.createElement('canvas');
      this.canvasNen.className = 'canvas-nen';
      this.canvasNen.setAttribute('aria-hidden', 'true');
      this.canvasEl.before(this.canvasNen);
      this.ctxNen = this.canvasNen.getContext('2d');
      this.ve.napTruoc(...NHAN_VAT.map((v) => v.atlas), SP_VG_CHUONG.atlas, 'assets/game/map_co.png', 'assets/game/tuong_gach.png', SP_CAU.atlas, SP_NGOC.atlas, SP_MB.atlas, SP_PT.atlas, SP_CELL.atlas, SP_CELL_TIEC.atlas, SP_CONG.atlas, SP_GINYU.atlas, SP_FRIEZA.atlas, SP_FRIEZA_VANG.atlas, SP_BOM.atlas, SP_BA.atlas, SP_QUAI.atlas, SP_RONG.atlas, ...CHUONG_LOAI.map((l) => l.atlas));
      for (const sp of [GA_TRANG, GA_DO, GA_DEN]) this.ve.nhuomTruoc(sp.atlas, [MAU_SANG, LOC_SOCOLA, LOC_SOCOLA_HONG]);
      this.ve.nhuomTruoc(GA_TUONG.atlas, [MAU_SANG, LOC_BAO, LOC_DEN, LOC_VANG, LOC_DO, LOC_SOCOLA, LOC_THE, LOC_LAO, LOC_BAY, LOC_TRON, LOC_SO_HO]);
      this.ve.nhuomTruoc(SP_CELL.atlas, [LOC_SOCOLA]);
      this.ve.nhuomTruoc(SP_GINYU.atlas, [MAU_SANG, LOC_SOCOLA]);
      for (const v of NHAN_VAT) this.ve.nhuomTruoc(v.atlas, [LOC_SOCOLA]);
      this.ve.nhuomTruoc(SP_FRIEZA.atlas, [LOC_FZ_DO]);
      this.datKhung = vua;
      vua();
      const quanSat = new ResizeObserver(vua);
      quanSat.observe(this.khungEl);
      this.goLangNghe.push(() => quanSat.disconnect());

      const cv = this.canvasEl;
      const nghe = <K extends keyof WindowEventMap>(el: Window | HTMLCanvasElement, ten: K, fn: (e: any) => void, capture = false) => {
        el.addEventListener(ten, fn, capture);
        this.goLangNghe.push(() => el.removeEventListener(ten, fn, capture));
      };
      nghe(cv, 'pointerdown', () => this.khungEl.focus({ preventScroll: true }));
      // Luôn chặn menu chuột phải của trình duyệt (kể cả chế độ tay cầm mặc định): hiện menu sẽ cướp focus, mất điều khiển
      nghe(window, 'contextmenu', (e: Event) => e.preventDefault(), true);
      nghe(window, 'keydown', (e: KeyboardEvent) => this.phimXuong(e), true);
      // Link test đua rồng: bàn phím laptop giả làm tay cầm (taoTayCamPhim())
      if (LINK_THU) {
        const ghi = (e: KeyboardEvent, bam: boolean) => {
          const t = e.target as HTMLElement | null;
          if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') || e.ctrlKey || e.altKey || e.metaKey) return;
          if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { this.phimShift = bam; return; }
          const i = PHIM_NUT[e.code];
          if (i === undefined) return;
          e.preventDefault();
          this.phimBam[i] = bam;
        };
        nghe(window, 'keydown', (e: KeyboardEvent) => ghi(e, true), true);
        nghe(window, 'keyup', (e: KeyboardEvent) => ghi(e, false), true);
        nghe(window, 'blur', () => { this.phimBam.fill(false); this.phimShift = false; });
      }
      // Trình duyệt ngừng đọc tay cầm khi tab mất focus: tạm dừng ván để không bị đánh trong lúc không điều khiển được
      nghe(window, 'blur', () => { if (this.man === 'play') this.tamDung('cửa sổ game mất focus'); });

      this.lanCuoi = performance.now();
      this.rafId = requestAnimationFrame(this.vongLap);
    }
  }

  /** Giữ màn hình sáng (Screen Wake Lock) khi đang chơi */
  private giuMan = new GiuManHinh();

  huy(): void {
    cancelAnimationFrame(this.rafId);
    this.giuMan.nha();
    this.goLangNghe.forEach((go) => go());
  }

  // ─── Điều khiển màn chơi ───

  /** Số nhân vật đang tham gia (1 hoặc 2) */
  get soNguoi(): number {
    return this.nguoi.filter((n) => !n.vang).length;
  }

  /** Chuột / tay cầm bắt đầu ở nhân vật có mặt đầu tiên */
  private chonNguoiDau(): void {
    const p = this.nguoi.findIndex((n) => !n.vang);
    this.tayCam = p < 0 ? 0 : p;
  }

  /** Bắt đầu ván: lựa chọn ở màn bắt đầu (DOI_HINH: 1 người Mabu / Zinbu / Vegeta, hoặc 2 người) */
  batDau(che: CheNguoi = this.cheNguoi): void {
    this.choiLaiChoB = false;
    this.cheNguoi = che;
    banDoHt = this.banDo;
    this.banDoVan = this.banDo;
    if (this.banDo === 'sa') chuanBiSaMac();
    if (this.banDo === 'sa') this.trangTri = [...taoTrangTri(), ...taoCanhTraiDat(), ...taoTrangTriNui()];
    else this.trangTri = taoTrangTri();
    // Thần điện: ván mới thì mọi cây cối / vật dụng nguyên vẹn (chỉ ván mới mới đặt lại)
    thanVo.fill(false);
    this.nguoi = this.taoNguoiChoi();
    this.hopThe = null;
    this.hopTheHoi = 0;
    this.conBu = [];
    this.conBuLan = 0;
    this.conBuHoi = 0;
    this.xoaHopNut();
    this.hopNutSolo = null;
    // Nhân vật xuất phát ở góc vườn gà xa vua gà nhất: chốt chỗ vua gà xuất hiện trước, rồi chọn góc xa nó nhất
    this.viTriVua = { x: ngauNhien(600, MAP - 600), y: ngauNhien(600, MAP - 600) };
    const le = TUONG + 320;
    const goc = [[le, le], [MAP - le, le], [le, MAP - le], [MAP - le, MAP - le]] as const;
    const [gx, gy] = goc.reduce((a, b) => (hyp(b[0] - this.viTriVua!.x, b[1] - this.viTriVua!.y) > hyp(a[0] - this.viTriVua!.x, a[1] - this.viTriVua!.y) ? b : a));
    const vao = gx < MAP / 2 ? 1 : -1;
    const xuong = gy < MAP / 2 ? 1 : -1;
    const hai = this.soNguoi > 1;
    this.nguoi.forEach((n, p) => { n.x = gx + (hai ? (p === 0 ? 0 : 170 * vao) : 0); n.y = gy + (hai ? (p === 0 ? 0 : 60 * xuong) : 0); });
    this.chonNguoiDau();
    // Chỗ của máy bay trong vườn gà (phi thuyền đậu cạnh đó; link test đua rồng dùng luôn); vào ván thì máy bay đã ở trên trời, xem batDauChonDat()
    this.mayBay = taoMayBay(kep(gx + vao * 700, TUONG + MB_LE, MAP - TUONG - MB_LE), kep(gy + xuong * 380, TUONG + MB_LE, MAP - TUONG - MB_LE));
    this.trieuFz = null;
    this.fzSao = null;
    this.cellDoChet = null;
    this.daRaVuon = this.cellTruyVuon = this.cellTruyT = this.fzTruy = this.gyTruy = this.trieuHoi = this.sangMc = this.trieuMc = this.mcCuoi = this.hopMoBao = this.cellCuuDo = false;
    this.hetTrumT = -1;
    this.cellSaoMoc = CELL_SAO_T;
    this.cellTruyBao = false;
    this.phiThuyen = taoPhiThuyen(this.mayBay);
    this.chonDat = this.tuLai = false;
    if (this.banDo === 'sa') this.batDauChonDat();
    this.ga = [];
    this.keoGa = [];
    this.cell = taoCell(() => this.id++);
    this.tiec = taoTiec(this.cell);
    this.cong = viTriCong(this.tiec);
    this.ginyu = taoGinyu();
    this.frieza = taoFrieza();
    this.gyNv = null;
    this.gyBoPhu(false);
    this.cellDoi = [];
    this.cellChuongLuc = [];
    this.cellComboDem = [];
    this.cellDoDoiLuc = [];
    this.fzChuongLuc = [];
    this.fzComboDem = [];
    this.gyCb = [];
    this.conGia = [];
    this.chuongTiec = [];
    this.dan = [];
    this.vet = [];
    this.chu = [];
    this.long = [];
    this.tGame = 0;
    this.gaTocBac = 0;
    this.chamDen = 0;
    this.rung = 0;
    this.trungDe = [];
    this.vatPham = [];
    this.ngocNhat = [];
    this.datNgocCellNgoi();
    datLaiMeCung();
    this.mc = taoMeCung();
    this.toMc = [1, 1];
    this.datNgocMeCung();
    this.ngocBay = [];
    this.cuu = [];
    this.dua = null;
    this.st = null;
    this.choSt = this.trongSt = false;
    this.nhapRong = [-1, -1];
    this.choTuong = [true, true];
    this.tuongVo.fill(0);
    // Quả cầu trốn nằm trong vườn gà (giữa thế giới mở)
    this.cauTron = taoCauTron();
    this.dungHinh = 0;
    this.henTuong = CHO_TUONG_DAU;
    this.soLanTuong = 0;
    this.tThang = -1;
    this.vuonNgu = false;
    this.lanTuong = 0;
    this.demPhu = 0;
    this.kyLucMoi = false;
    this.capNhatView(0, true);
    this.man = 'play';
    this.fpsCho = performance.now() + FPS_KHOI_MS;
  }

  tamDung(lyDo = ''): void {
    if (this.man === 'play') { this.man = 'pause'; this.menuTamDung = 0; this.lyDoDung = lyDo; }
    else if (this.man === 'pause') { this.man = 'play'; this.fpsCho = performance.now() + FPS_KHOI_MS; }
  }


  // ─── Lưu / tải ván (localStorage, xem luu-tru.ts) ───

  /** Ảnh chụp trạng thái ván đang chơi (JSON thuần) để lưu; null nếu chưa chơi / đã kết thúc */
  chupTrangThai(): TrangThaiLuu | null {
    if (this.man !== 'play' && this.man !== 'pause') return null;
    return JSON.parse(JSON.stringify({
      phienBan: PHIEN_BAN_LUU, banDo: this.banDo,
      tGame: this.tGame, t: this.t, chamDen: this.chamDen, id: this.id,
      henTuong: this.henTuong, soLanTuong: this.soLanTuong, lanTuong: this.lanTuong,
      ga: this.ga, trungDe: this.trungDe, vatPham: this.vatPham, ngocNhat: this.ngocNhat, cuu: this.cuu, cauTron: this.cauTron, cell: this.cell.filter((c) => c.trieu === undefined), cellDoChet: this.cellDoChet, tiec: this.tiec, mayBay: this.mayBay, phiThuyen: this.phiThuyen, ginyu: this.ginyu,
      vuon: { ngu: this.vuonNgu },
      cayDo: this.trangTri.flatMap((c, i) => (c.doLuc === undefined ? [] : [[i, c.doLuc, c.huongDo ?? 1, c.mat ? 1 : 0]])),
      thanVo: thanVo.flatMap((v, i) => (v ? [i] : [])),
      frieza: { hp: Math.min(fzHpGoc(this.frieza), Math.max(1, (this.frieza.hp + (this.frieza.doHut ?? 0)) / fzMauGap(this.frieza))), chet: this.frieza.chet, hoiLan: this.frieza.hoi ? (this.frieza.hoiLan ?? 1) - 1 : this.frieza.hoiLan, tronLan: this.frieza.tronLan, doMoc: this.frieza.doMoc, hpThem: this.frieza.hpThem, satThem: this.frieza.satThem },
      truyVuon: { ra: this.daRaVuon, on: this.cellTruyVuon, cell: this.cellTruyT, fz: this.fzTruy, gy: this.gyTruy, th: this.trieuHoi, mc: this.sangMc, chon: this.chonDat, cdo: this.cellCuuDo, tmc: this.trieuMc, mcc: this.mcCuoi, csT: this.cellSaoMoc },
      nguoi: this.nguoi.map((n, p) => {
        const { nv, cuaCan, dich, bay, ...r } = n;
        void cuaCan; void dich;
        // Đang hợp thể: lưu như đã tách ra (máu / mana chia lại theo tỉ lệ còn lại của Super Bư)
        const tach = this.hopThe ? this.chiaHopThe(false)[p]! : null;
        // Đang bay thì coi như đã bay tới nơi
        // Mê cung bom (1 mạng): lưu máu / mana lúc bước vào (tải lại là mê cung mới)
        const luu = !n.het ? this.mc.nv[p]?.luu : null;
        // Đang ở trong lưới mê cung: tải lại là bố cục mới (gạch / thùng sinh lại), chỗ đang đứng có thể thành ô chắn,
        // nên lưu ở khối ô cửa vào (luôn trống ở mọi bố cục, oTrongVao): Mabu ô cửa, Zinbu ô kế bên
        const vao = banDoHt === 'sa' && !bay && trongMeCung(n.x, n.y) ? tamO(MC_COT - 1 - p, oCua(MC.x1 - 1, MC_HAM.y).j) : null;
        return { ...r, ...(luu ?? {}), ...(tach ?? {}), x: vao ? vao.x : bay ? bay.x1 : n.x, y: vao ? vao.y : bay ? bay.y1 : n.y, nhom: Math.min(nv.nhom, NHOM_MAY), lat: nv.lat, huong: nv.huong };
      }),
    }));
  }

  /** Nạp lại ván đã lưu và dừng ở màn Tạm dừng để người chơi bấm Tiếp tục */
  khoiPhuc(d: TrangThaiLuu): void {
    if (!d || d.phienBan !== PHIEN_BAN_LUU || !Array.isArray(d.nguoi) || d.nguoi.length !== 2) throw new Error('Dữ liệu lưu không hợp lệ');
    this.banDo = d.banDo === 'co' ? 'co' : 'sa';
    this.batDau();
    this.tGame = d.tGame; this.gaTocBac = 0; this.t = d.t; this.chamDen = d.chamDen; this.id = d.id;
    this.henTuong = d.henTuong; this.soLanTuong = d.soLanTuong; this.lanTuong = d.lanTuong;
    this.ga = d.ga; this.trungDe = d.trungDe; this.vatPham = d.vatPham; this.ngocNhat = d.ngocNhat ?? []; this.ngocBay = []; this.cuu = d.cuu ?? [];
    this.cauTron = d.cauTron?.length ? d.cauTron.map((q, i) => ({ ...q, cua: q.cua ?? i })) : taoCauTron();
    if (d.vuon) this.vuonNgu = d.vuon.ngu;
    // Mảng rỗng = đã hạ hết Cell (giữ rỗng); chỉ ván lưu cũ thiếu hẳn trường này mới dùng Cell mới tạo
    if (Array.isArray(d.cell)) this.cell = d.cell;
    this.tiec = Array.isArray(d.tiec) ? d.tiec : [];
    this.chuongTiec = [];
    // Tiệc không còn tan hẳn (ván lưu cũ có thể có on = false): Cell về vòng tiệc, đội hình dựng lại từ đầu
    for (const tc of this.tiec) tc.on = true;
    // Ngọc 2 sao chỉ hiện khi đã hạ hết Cell (ván lưu bản trước có thể đặt sẵn ngọc giữa tiệc khi Cell còn sống)
    // Ngọc 2 sao giờ nằm dưới Cell giữ ngọc giữa đảo 0 (ván lưu cũ: bánh hoá ngọc / tiệc đảo 0 thì bỏ, Cell đảo 0 thành Cell giữ ngọc)
    for (const tc of this.tiec) delete tc.ngoc;
    this.tiec = this.tiec.filter((tc) => tc.dao !== CELL_NGOI_DAO);
    this.cong = viTriCong(this.tiec);
    this.datNgocCellNgoi();
    this.datNgocMeCung();
    this.cellDoi = [];
    this.cellChuongLuc = [];
    this.cellComboDem = [];
    this.cellDoDoiLuc = [];
    this.fzChuongLuc = [];
    this.fzComboDem = [];
    this.gyCb = [];
    this.conGia = [];
    for (const c of this.cell) { c.vai = undefined; c.muc = undefined; c.cay = undefined; c.nap = undefined; c.chien = false; if (!this.tiecCua(c)) c.tiec = false; }
    if (d.mayBay) this.mayBay = { ...taoMayBay(d.mayBay.x, d.mayBay.y), ...d.mayBay };
    this.phiThuyen = d.phiThuyen ? { ...taoPhiThuyen(this.mayBay), ...d.phiThuyen } : taoPhiThuyen(this.mayBay);
    // Bóng ma Goku: thôi chạm trán / gồng / lao dở (lần gặp sau sao chép lại, giữ tỉ lệ máu)
    if (d.ginyu) this.ginyu = { ...taoGinyu(), ...d.ginyu, gap: false, quen: 0, muc: undefined, nap: undefined, lao: undefined, lui: undefined, dang: 0, khieu: undefined, nghi: undefined, quang: undefined, sao: undefined, socola: undefined };
    this.gyNv = null;
    this.gyBoPhu(false);
    // Bản sao dở / xác bản sao không khôi phục: về dạng bóng ma
    if (this.ginyu.chet) this.ginyu.tChet = GY_CHET_T;
    // Ván lưu cũ đang chờ hồi sinh mà nay hết lượt (GY_HOI_SINH giảm): chết hẳn, rơi ngọc 3 sao
    if (this.ginyu.chet && this.ginyu.choHoi && (this.ginyu.hoiSinh ?? 0) >= GY_HOI_SINH) {
      this.ginyu.choHoi = undefined;
      this.gyRoiNgoc();
    }
    this.daRaVuon = d.truyVuon?.ra ?? true;
    this.cellTruyVuon = d.truyVuon?.on ?? false;
    this.cellTruyT = d.truyVuon?.cell ?? this.cellTruyVuon;
    this.fzTruy = d.truyVuon?.fz ?? false;
    this.trieuFz = null;
    this.fzSao = null;
    this.cellDoChet = d.cellDoChet ?? null;
    this.gyTruy = d.truyVuon?.gy ?? false;
    this.trieuHoi = d.truyVuon?.th ?? false;
    this.chonDat = d.truyVuon?.chon ?? false;
    this.tuLai = false;
    this.sangMc = this.trieuHoi && (d.truyVuon?.mc ?? false);
    this.hetTrumT = -1;
    this.trieuMc = d.truyVuon?.tmc ?? false;
    this.mcCuoi = this.trieuMc && (d.truyVuon?.mcc ?? false);
    this.cellCuuDo = d.truyVuon?.cdo ?? false;
    this.choSt = true;
    // Ván lưu cũ chỉ có `cs` (số mốc đã xét, nhịp cũ 3 phút) thì quy ra mốc thời gian
    this.cellSaoMoc = d.truyVuon?.csT ?? Math.max(CELL_SAO_T + (d.truyVuon?.cs ?? 0) * 180, (d.truyVuon?.cs ?? 0) > 0 ? this.tGame : 0);
    if (this.trieuHoi) thanVo.fill(true);
    for (const c of this.trangTri) { delete c.doLuc; delete c.huongDo; delete c.mat; }
    for (const i of d.thanVo ?? []) if (i >= 0 && i < thanVo.length) thanVo[i] = true;
    this.frieza = taoFrieza();
    if (d.frieza) { this.frieza.hp = d.frieza.hp; this.frieza.chet = d.frieza.chet; this.frieza.hoiLan = d.frieza.hoiLan; this.frieza.tronLan = d.frieza.tronLan; this.frieza.hpThem = d.frieza.hpThem; this.frieza.satThem = d.frieza.satThem; if (d.frieza.chet) this.frieza.tChet = FZ_CHET_T; this.frieza.doMoc = d.frieza.doMoc; }
    for (const [i, t, h, m] of d.cayDo ?? []) if (this.trangTri[i]) { this.trangTri[i].doLuc = t; this.trangTri[i].huongDo = h; this.trangTri[i].mat = !!m; }
    // Đội hình theo nhân vật đã lưu (ván lưu cũ thiếu ki: ô trái Mabu, ô phải Zinbu)
    const kiLuu = d.nguoi.map((o, p) => (o.vang && !o.chetHan ? null : o.ki ?? p));
    this.cheNguoi = THE_CHON.find((c) => DOI_HINH[c][0] === kiLuu[0] && DOI_HINH[c][1] === kiLuu[1]) ?? 'ca2';
    this.nguoi = d.nguoi.map((o, p) => {
      const { nhom, lat, huong, ...r } = o;
      const n: NguoiChoi = { ...this.taoNguoiChoi()[p], ...r };
      n.nv.lat = lat;
      n.nv.huong = huong;
      n.nv.datNhom(nhom, this.t);
      if (n.het) n.nv.nga();
      else if (n.may.dang) n.nv.vaoMay();
      return n;
    });
    // Phi thuyền đang đi dở: coi như đã tới nơi (cất cánh dở thì vẫn ở chỗ cũ), mọi người bước ra
    const pt = this.phiThuyen;
    if (pt.pha !== 'dau' && pt.pha !== 'no') {
      if (pt.pha !== 'cat') { pt.noi = pt.noi === 'vuon' ? 'nui' : 'vuon'; Object.assign(pt, pt[pt.noi]); }
      this.ptXuong();
    }
    this.chonNguoiDau();
    this.capNhatView(0, true);
    this.man = 'pause';
  }

  dongGame(): void {
    this.onDong();
  }

  get chang(): number {
    return this.tGame < 30 ? 0 : this.tGame < 60 ? 1 : 2;
  }

  get tenChang(): string {
    return ['Buổi sáng', 'Buổi chiều', 'Hoàng hôn'][this.chang];
  }

  get tongDiem(): number {
    return this.nguoi[0].diem + this.nguoi[1].diem;
  }

  /** Kết quả ván: true = Mabu và Zinbu thắng (diệt hết gà), false = quái vật thắng (cả hai cùng gục). Chỉ có nghĩa ở màn kết thúc. */
  nguoiThangTran = false;

  /** Tổng số gà con còn sống (trắng, đỏ, đen; không tính gà mẹ) */
  get soGaCon(): number {
    return this.ga.filter((g) => g.loai !== 'boss' && !g.chet).length;
  }

  /** Số gà mẹ phụ còn sống (nở từ trứng đỏ) */
  get soMePhu(): number {
    return this.ga.filter((g) => laMePhu(g) && !g.chet).length;
  }

  /** Đã đủ GA_CON_TOI_DA gà con / ME_PHU_TOI_DA tướng gà (tính lại đầu mỗi khung trong capNhat) */
  private dayCon = false;
  private dayPhu = false;
  /** id các tướng gà đang được phép vây đánh (chonVay()), không lưu ván */
  private vay = new Set<number>();
  private henVay = 0;

  get nguoiThang(): number {
    const [a, b] = this.nguoi;
    if (a.vang || b.vang) return -1;
    return a.diem === b.diem ? -1 : a.diem > b.diem ? 0 : 1;
  }

  get dangCham(): boolean {
    return this.chamDen > this.tGame;
  }

  dangChum(p: number): boolean {
    return this.nguoi[p].chumDen > this.tGame;
  }

  heSo(p: number): number {
    return Math.min(3, 1 + Math.floor(this.nguoi[p].combo / 5));
  }

  doChinhXac(p: number): number {
    const n = this.nguoi[p];
    const tong = n.banTrung + n.banTruot;
    return tong ? Math.round((n.banTrung / tong) * 100) : 0;
  }

  // ─── Vòng lặp ───

  /** Trần độ phân giải theo màn hình và chế độ mát máy */
  private dprTranThat(): number {
    return Math.min(window.devicePixelRatio || 1, DPR_TOI_DA, this.matMay ? DPR_MAT : DPR_TOI_DA);
  }

  /** Tự chỉnh độ phân giải theo FPS đo được (mỗi 0,5s): thấp liền 1,5s thì hạ một bậc, cao ổn định thì tăng lại một bậc */
  private chinhDoPhanGiai(now: number): void {
    this.tuMatMay();
    const mucTieu = this.matMay ? FPS_MAT : 60;
    if (this.man !== 'play' || document.hidden || now < this.fpsCho) { this.fpsThap = this.fpsCao = 0; return; }
    if (this.fps < (FPS_THAP * mucTieu) / 60 && this.dpr > DPR_SAN) {
      this.fpsCao = 0;
      if (++this.fpsThap >= 3) {
        this.fpsThap = 0;
        // Vừa tăng lên mà phải hạ ngay: máy không gánh nổi mức đó, lần sau chờ lâu hơn mới thử tăng lại
        this.dprChoTang = now - this.dprLucTang < DPR_DAO_DONG ? Math.min(DPR_CHO_TOI_DA, this.dprChoTang * 2) : DPR_CHO;
        this.dprLucHa = now;
        this.dprTran = Math.max(DPR_SAN, this.dpr - DPR_BUOC);
        this.datKhung();
      }
      return;
    }
    this.fpsThap = 0;
    if (this.fps >= mucTieu * FPS_TANG && this.dpr < this.dprTranThat()) {
      if (++this.fpsCao >= DPR_TANG_DEM && now - this.dprLucHa >= this.dprChoTang) {
        this.fpsCao = 0;
        this.dprLucTang = now;
        this.dprTran = Math.min(this.dprTranThat(), this.dpr + DPR_BUOC);
        this.datKhung();
      }
    } else this.fpsCao = 0;
  }

  /** Tự bật / tắt mát máy (gọi mỗi 0,5s): chỉ đo khi đang chơi; đang bật thì không xét FPS (FPS bị giới hạn 30), hết giờ thì tắt */
  /** Mốc (ms) bắt đầu đo FPS lại sau khi vào ván / tiếp tục (FPS_KHOI_MS) */
  private fpsCho = 0;
  private tuMatMay(): void {
    if (this.man !== 'play' || document.hidden) { this.matDem = 0; return; }
    if (!this.matMay && performance.now() < this.fpsCho) { this.matDem = 0; return; }
    if (this.matMay) {
      this.matMayCon -= 0.5;
      if (this.matMayCon > 0) return;
      this.matMay = false;
      this.matMayCon = 0;
    } else {
      if (this.fps >= MAT_BAT_FPS) { this.matDem = 0; return; }
      if (++this.matDem < MAT_BAT_DEM) return;
      this.matMay = true;
      this.matMayCon = MAT_THOI_GIAN;
      this.dprTran = Math.max(DPR_SAN, Math.min(this.dpr, this.dprTranThat()));
    }
    // Đổi chế độ: độ phân giải tự dò lại từ mức hiện tại (tắt mát máy thì tăng dần lại)
    this.matDem = this.fpsThap = this.fpsCao = 0;
    this.dprChoTang = DPR_CHO;
    this.dprLucHa = performance.now() - DPR_CHO;
    this.datKhung();
  }

  /** Mốc thời gian (ms) sớm nhất được vẽ khung kế tiếp (giới hạn FPS) */
  private khungTiep = 0;

  private vongLap = (now: number) => {
    // Giới hạn FPS (tối đa FPS_TOI_DA, mát máy thì FPS_MAT): bỏ qua khung hình tới hạn tiếp theo (cộng dồn theo lịch để màn 120 / 144Hz vẫn đều 60, trừ hao 1ms cho lệch nhịp)
    const cach = 1000 / (this.matMay ? FPS_MAT : FPS_TOI_DA);
    if (now < this.khungTiep - 1) {
      this.rafId = requestAnimationFrame(this.vongLap);
      return;
    }
    this.khungTiep = Math.max(this.khungTiep + cach, now);
    HN.batDauKhung(now);
    const dt = Math.min(0.05, (now - this.lanCuoi) / 1000);
    // Đếm FPS thật (số khung hình vẽ ra mỗi giây), cập nhật mỗi 0.5 giây
    this.fpsDem++;
    if (now - this.fpsMoc >= 500) {
      this.fps = Math.round((this.fpsDem * 1000) / (now - this.fpsMoc));
      this.fpsDem = 0;
      this.fpsMoc = now;
      this.chinhDoPhanGiai(now);
    }
    this.lanCuoi = now;
    this.docTayCam();
    HN.moc('tayCam');
    if (this.man !== 'pause') {
      this.t += dt;
      if (this.man === 'play') {
        // Hit-stop: đòn mạnh trúng thì game chậm lại một chút
        const dtGame = this.dungHinh > 0 ? dt * DUNG_HE_SO : dt;
        this.dungHinh = Math.max(0, this.dungHinh - dt);
        this.capNhat(dtGame);
      }
      else this.nguoi.forEach((n) => this.capNhatNhanVat(n, dt));
      this.capNhatView(dt, this.camNgay);
      this.camNgay = false;
      HN.moc('view');
    }
    // Đang ở trong ván (chơi / tạm dừng / màn chọn) thì giữ màn hình sáng, không cho hệ điều hành làm tối / khoá
    this.giuMan.capNhat(this.man === 'play' || this.man === 'pause' || this.man === 'start', now);
    this.am.nhacNen(this.man === 'play', this.st ? 'sinhTon' : this.trenMeCung ? 'meCung' : this.trenNui || this.trenThan ? 'ma' : this.trenDao ? 'dao' : 'thuong');
    if (this.ctx) this.ve.ve(this.ctx, this, this.dpr, this.ctxNen, NEN_TL);
    // Màn chơi chỉ vẽ canvas; phần HTML (màn bắt đầu / tạm dừng / kết thúc, nút) chỉ cập nhật khi cần
    if (this.man !== 'play' || this.manDaVe !== this.man) this.onManPhu();
    this.manDaVe = this.man;
    HN.moc('manPhu');
    HN.ketKhung(now, () => this.thongKeHieuNang());
    this.rafId = requestAnimationFrame(this.vongLap);
  };

  /** Số liệu cho bộ đo hiệu năng (HN, chỉ gọi mỗi giây khi bật ?doHieuNang): cỡ mọi mảng của game (tự bắt mảng mới), bộ nhớ đệm ảnh, vùng */
  private thongKeHieuNang(): Record<string, number | string | boolean> {
    const kq: Record<string, number | string | boolean> = {};
    for (const [k, v] of Object.entries(this)) if (Array.isArray(v)) kq[k] = v.length;
    Object.assign(kq, this.ve.thongKe());
    kq['dpr'] = this.dpr;
    kq['matMay'] = this.matMay;
    kq['fpsMucTieu'] = this.matMay ? FPS_MAT : FPS_TOI_DA;
    kq['man'] = this.man;
    kq['vung'] = this.phiThuyen.ngoi.length && this.phiThuyen.pha !== 'dau' ? 'phiThuyen' : this.mayBay.ngoi.length && this.mayBay.pha !== 'dau' ? 'mayBay' : this.trenNui ? 'nui' : this.trenThan ? 'than' : this.trenDao ? `dao${this.daoHienTai}` : 'vuon';
    const n = this.nguoi.find((x) => !x.vang);
    if (n) { kq['x'] = Math.round(n.x); kq['y'] = Math.round(n.y); }
    kq['canvas'] = `${this.canvasEl.width}x${this.canvasEl.height}`;
    return kq;
  }

  /**
   * Mê cung bom dừng cả thế giới: có nhân vật (có mặt, chưa gục, không ngồi xe) đang ở map mê cung bom (`vungMc()`) thì đồng hồ ván (`tGame`)
   * không đếm, mọi map khác (gà, trứng, vườn, Cell, tiệc, bóng ma, Frieza, máy bay, phi thuyền, quả cầu, mốc truy sát / triệu hồi…) đứng yên,
   * nhân vật ở ngoài mê cung cũng đứng yên; chỉ mê cung, người trong mê cung, chưởng / hiệu ứng / cứu người còn chạy. Ra khỏi mê cung thì chạy tiếp.
   */
  get dungTheGioi(): boolean {
    if (this.dua || this.st) return true;
    for (let p = 0; p < this.nguoi.length; p++) {
      const n = this.nguoi[p]!;
      if (!n.vang && !n.het && !this.trongMb(p) && !this.biNhap(p) && this.vungMc(n)) return true;
    }
    return false;
  }

  /** Nhân vật p đứng yên vì mê cung bom đang dừng thế giới (p ở ngoài map mê cung). Người đang ở bất kỳ đoạn nào của đường hầm
   *  (kể cả đoạn còn trong đảo 1, cửa hầm) vẫn đi được, để người vào sau theo kịp người vào trước, không bị kẹt ở cửa hầm */
  private biDung(p: number): boolean {
    const n = this.nguoi[p]!;
    return this.man === 'play' && (this.trongMb(p) || (!this.vungMc(n) && !trongHam(n.x, n.y, 200))) && this.dungTheGioi;
  }

  /** Đồng hồ ván mm:ss (góc trên trái, phần đen ngoài map) */
  dongHo(): string {
    const g = Math.max(0, Math.floor(this.tGame));
    return `${String(Math.floor(g / 60)).padStart(2, '0')}:${String(g % 60).padStart(2, '0')}`;
  }

  private capNhat(dt: number): void {
    HN.moc('cn.khac');
    // Đua rồng: cả thế giới đứng yên, chỉ chạy cuộc đua
    if (this.dua) {
      this.capNhatDua(dt);
      HN.moc('cn.duaRong');
      return;
    }
    // Đảo Sinh Tồn: cả thế giới đứng yên, chỉ chạy trận bắn súng
    if (this.st) {
      this.capNhatSt(dt);
      HN.moc('cn.sinhTon');
      return;
    }
    const dung = this.dungTheGioi;
    // Đang chọn lục địa thì đồng hồ ván chưa chạy
    if (!dung && !this.chonDat) this.tGame += dt;
    const k = kep(this.tGame / THOI_GIAN_HOANG_HON, 0, 1);
    this.mauHoangHon = tronMau([255, 220, 140], [255, 110, 60], k);
    this.doHoangHon = k * 0.3;

    const dtE = dt * (this.dangCham ? 0.45 : 1);
    this.rung = Math.max(0, this.rung - dt);
    if (this.rung === 0) this.rungBien = RUNG_BIEN;

    // Kiểm tra thắng cả khi mê cung bom dừng thế giới (nhặt ngọc 4 sao ở mê cung lần cuối là thắng)
    this.kiemTraThang(dt);
    this.dayCon = this.soGaCon >= GA_CON_TOI_DA;
    this.dayPhu = this.soMePhu >= ME_PHU_TOI_DA;
    if (!dung) {
      this.capNhatVuon(dtE);
      this.kiemTraOLiVuon();
      this.kiemTraCellTruy();
      this.kiemTraCellSao();
      this.kiemTraFzTruy();
      this.kiemTraHopMo();
      this.kiemTraGyTruy();
      this.kiemTraGaToc();
      this.kiemTraTrieuHoi();
      this.kiemTraSangMc();
      HN.moc('cn.vuon');
      if (!this.vuonNgu) this.capNhatTrungGa(dt);
      HN.moc('cn.trung');
      this.henTuong -= dtE;
      // Lần đầu: vua gà xuất hiện cả khi vườn ngủ (đầu ván cả đội ở trên máy bay, không ai trong vườn)
      if (this.vuonNgu && this.soLanTuong > 0) this.henTuong = Math.max(this.henTuong, 0.1);
      else if (this.henTuong <= 0) {
        if (this.ga.some((g) => g.goc && !g.chet)) this.henTuong = 10;
        else if (this.soLanTuong <= TUONG_HOI_SINH) {
          this.sinhTuong();
          this.henTuong = CHO_TUONG;
        } else this.henTuong = 10;
      }
    }
    const truoc = this.nguoi.map((n) => ({ x: n.x, y: n.y }));
    this.hamDayTruoc = this.hamDayBat;
    this.hamDayBat = false;
    this.dieuKhien(dt, dung);
    if (this.hamDayBat) this.hamDayDi += ((MC_HAM.x1 - MC.x1) / HAM_DAY_T) * dt;
    HN.moc('cn.dieuKhien');
    this.rangBuoc(truoc);
    this.gyPhu(() => this.rangBuoc(truoc));
    // Mê cung dừng thế giới thì hợp thể không đếm giờ, nhưng người bị nhập vẫn phải bám theo thân Super Bư
    // (không thì bị bỏ lại trong đường hầm: dây buộc kéo Super Bư lại, thế giới dừng mãi, Super Bư đứng im không ra đòn / không ra được)
    this.capNhatHopThe(dung ? 0 : dt, dung);
    HN.moc('cn.hopThe');
    // Nhân vật đi bộ / bay không đổi vùng: đang trong vườn gà thì ở lại trong vườn, đang ở đảo thì ở lại đảo (chỉ máy bay mới ra / vào vườn)
    this.nguoi.forEach((n, p) => { if (!this.trongMb(p)) giuTrongMap(n, leNhanVat(n.nv.heSoTo * this.toNv(p)), !!n.bay, vungCua(truoc[p])); });
    this.chanMeCung(truoc);
    this.capNhatHamSap(dt);
    if (this.biGiam) this.nguoi.forEach((n, p) => { if (!n.vang && !this.trongMb(p)) giamThan(n, !!n.bay); });
    this.capNhatTuongRong(dt);
    HN.moc('cn.nhanVat');
    if (!dung) {
      this.capNhatMb(dt);
      this.capNhatPt(dt);
      this.capNhatBaySt();
      HN.moc('cn.mayBay');
      this.capNhatCong(dt);
      this.nguoi.forEach((n, p) => this.mayQuet(n, p));
      HN.moc('cn.may');
      // Đếm khung cho cập nhật thưa "một chấm" (gà, Cell): đếm cả khi vườn gà ngủ, không thì Cell xa bị đóng băng mãi
      this.khungSo++;
      if (!this.vuonNgu) {
        this.chonVay(dtE);
        this.capNhatGa(dtE);
      }
      HN.moc('cn.ga');
      if (!this.vuonNgu) this.gaDanhNguoi();
      HN.moc('cn.gaDanh');
      this.capNhatCell(dtE);
      HN.moc('cn.cell');
      this.capNhatGinyu(dtE);
      this.capNhatConGia(dtE);
      this.capNhatFz(dtE);
      this.fzPhu(() => this.capNhatFz(dtE));
      if (this.fzSao?.f.chet && this.fzSao.f.tChet >= FZ_CHET_T) this.fzSao = null;
      this.giamTrumThan();
      this.chanQuaiSt();
      this.capNhatConBu(dtE);
    }
    this.capNhatMeCung(dtE);
    HN.moc('cn.meCung');
    HN.moc('cn.ginyu');
    if (!dung) this.capNhatTiec(dtE);
    HN.moc('cn.tiec');
    this.capNhatDan(dt);
    HN.moc('cn.dan');
    if (!dung) this.capNhatKeo(dt);
    HN.moc('cn.keo');
    this.capNhatCuu(dt);
    HN.moc('cn.cuu');
    if (!dung) this.capNhatCau(dt);
    HN.moc('cn.cau');
    if (!dung) this.capNhatCay();
    HN.moc('cn.cay');
    this.capNhatVatPham(dt, dung);
    HN.moc('cn.vatPham');
    if (!dung) this.capNhatNgocTiec();
    HN.moc('cn.ngocTiec');
    this.capNhatHieuUng(dt);
    HN.moc('cn.hieuUng');
  }

  private dungKhung(giay: number): void {
    this.dungHinh = Math.max(this.dungHinh, giay);
  }

  private rungMan(giay: number, bien = RUNG_BIEN): void {
    if (this.rung <= 0) this.rungBien = bien;
    else this.rungBien = Math.max(this.rungBien, bien);
    this.rung = Math.max(this.rung, giay);
  }

  /** Trang trí có gốc trong hộp (x0, y0)..(x1, y1) (gần đúng theo ô TT_O, có thể dư), ghi vào kq (dùng lại, không tạo mảng mới) */
  private ttTrong(x0: number, y0: number, x1: number, y1: number, kq: TrangTri[]): TrangTri[] {
    if (this.ttLuoiCua !== this.trangTri) {
      this.ttLuoiCua = this.trangTri;
      this.ttLuoi.clear();
      for (const t of this.trangTri) {
        const k = ttKhoa(Math.floor(t.x / TT_O), Math.floor(t.y / TT_O));
        const o = this.ttLuoi.get(k);
        if (o) o.push(t);
        else this.ttLuoi.set(k, [t]);
      }
    }
    kq.length = 0;
    const i1 = Math.floor(x1 / TT_O), j1 = Math.floor(y1 / TT_O);
    for (let i = Math.floor(x0 / TT_O); i <= i1; i++) {
      for (let j = Math.floor(y0 / TT_O); j <= j1; j++) {
        const o = this.ttLuoi.get(ttKhoa(i, j));
        if (o) for (const t of o) kq.push(t);
      }
    }
    return kq;
  }

  // Quả táo: hết hạn thì biến mất, nhân vật chạm vào thì nhặt (chạm là nhặt, kể cả khi đã đầy máu / mana)
  // Cây đã đổ được CAY_MOC_LAI giây (cây vườn gà CAY_MOC_LAI_VUON) thì mọc lại (đứng thẳng, hết "mat")
  private capNhatCay(): void {
    for (const c of this.trangTri) {
      if (c.doLuc !== undefined && this.t - c.doLuc >= (c.nui ? DA_VO_LAI : c.sa ? CAY_MOC_LAI : CAY_MOC_LAI_VUON)) { delete c.doLuc; delete c.huongDo; delete c.mat; }
    }
  }

  /** Nhân vật m nhặt viên ngọc rồng `sao` sao ở (x, y): chữ bay, nổ sáng, chưởng lên trời, viên ngọc bay lên hàng ngọc trên thanh đen */
  private nhatNgoc(m: NguoiChoi, x: number, y: number, sao: number): void {
    this.am.phat('anTao');
    this.chu.push({ id: this.id++, x: m.x, y: m.y - 220, text: `⭐ NGỌC RỒNG ${sao} SAO! (${this.ngocNhat.length + 1}/${NGOC_THANG})`, mau: '#ffb347', t: 0 });
    this.vet.push({ id: this.id++, x, y, t: 0, loai: 'chay', co: 1.2 });
    this.chuongLenTroi(this.nguoi.indexOf(m));
    this.ngocBay.push({ x, y: y - 40, t: 0, slot: this.ngocNhat.length, sao });
    this.ngocNhat.push(sao);
  }

  /**
   * Cell giữ ngọc (đảo CELL_NGOI_DAO) ngồi giữa đảo trên viên ngọc rồng 2 sao. Gọi lúc tạo ván / tải ván: Cell đảo đó thành Cell giữ ngọc (không tiệc),
   * ngọc 2 sao chưa nhặt mà chưa nằm đâu thì đặt ở chỗ ngồi.
   */
  private datNgocCellNgoi(): void {
    let cho = choNgoiCell();
    for (const c of this.cell) {
      if (this.daoCell(c) !== CELL_NGOI_DAO || c.banSao) continue;
      if (!c.ngoi) { c.ngoi = true; c.hx = cho.x; c.hy = cho.y; }
      c.tiec = false;
      cho = { x: c.hx, y: c.hy };
    }
    if (this.ngocNhat.includes(NGOC_TIEC_SAO) || this.vatPham.some((v) => v.loai === 'ngoc' && v.sao === NGOC_TIEC_SAO)) return;
    this.vatPham.push({ id: this.id++, x: cho.x, y: cho.y, t: 0, loai: 'ngoc', sao: NGOC_TIEC_SAO, to: CELL_NGOI_NGOC_TO });
  }

  /** Cell giữ ngọc đang ngồi trên viên ngọc (còn sống, ở đúng chỗ ngồi, không chạy, ngọc chưa ai nhặt) */
  cellNgoiNgoc(c: Cell): boolean {
    return !!c.ngoi && !c.chet && !c.chay && c.danh <= 0 && c.nap === undefined && hyp(c.x - c.hx, c.y - c.hy) < 5 && !this.ngocNhat.includes(NGOC_TIEC_SAO);
  }

  /** Ngọc rồng giữa vòng tiệc của Cell: nhân vật (không ẩn / gục / mây, không đang bay) chạm vào thì nhặt; chỗ đó thành bánh sinh nhật thường */
  private capNhatNgocTiec(): void {
    for (const tc of this.tiec) {
      if (!tc.ngoc) continue;
      const m = this.nguoi.find((q) => !q.vang && !this.khuat(q) && !q.bay && hyp(q.x - tc.x, q.y - tc.y) < NGOC_BAN_KINH + 60 * this.ngocTiecTo(tc));
      if (!m) continue;
      this.nhatNgoc(m, tc.x, tc.y - 60, tc.ngoc);
      delete tc.ngoc;
    }
  }

  /** Độ to viên ngọc rồng nằm giữa vòng tiệc (theo độ to bánh của đảo, không nhỏ hơn ngọc rơi trên đất) */
  ngocTiecTo(tc: Tiec): number {
    return Math.max(0.55, tc.to * 1.2);
  }

  /** dung: mê cung bom đang dừng thế giới (vật phẩm ngoài mê cung không đếm giờ hết hạn, vẫn nhặt được ngọc trong mê cung) */
  private capNhatVatPham(dt: number, dung = false): void {
    const conLai: VatPham[] = [];
    for (const b of this.ngocBay) b.t += dt;
    this.ngocBay = this.ngocBay.filter((b) => b.t < this.NGOC_BAY_T);
    for (const v of this.vatPham) {
      if (!dung) v.t += dt;
      const ngoc = v.loai === 'ngoc';
      if (!ngoc && v.t >= VP_TON_TAI) continue;
      if (ngoc) {
        const m = this.nguoi.find((q) => !this.khuat(q) && !q.bay && hyp(q.x - v.x, q.y - v.y) < NGOC_BAN_KINH * (v.to ? v.to / 0.55 : 1));
        // Cell giữ ngọc đang ngồi trên viên ngọc thì không lấy được: phải dụ / đánh nó rời chỗ (hoặc hạ nó)
        const giu = m && this.cell.find((c) => this.cellNgoiNgoc(c) && hyp(c.x - v.x, c.y - v.y) < 40);
        // Bà phù thuỷ ngồi trên ngọc 4 sao cuối mê cung: phải hạ bà bằng bom
        const ba = m && v.sao === MC_NGOC_SAO && this.baSong;
        if (giu || ba) {
          if (this.t >= this.baoGiuNgoc) {
            this.baoGiuNgoc = this.t + 2;
            this.chu.push({ id: this.id++, x: v.x, y: v.y - 120, text: ba ? '🧙 BÀ PHÙ THUỶ ĐANG NGỒI TRÊN NGỌC! DÙNG BOM HẠ BÀ' : '🛡 CELL ĐANG NGỒI TRÊN NGỌC!', mau: '#ff6b6b', t: 0 });
          }
          conLai.push(v);
        } else if (m) this.nhatNgoc(m, v.x, v.y, v.sao ?? 1);
        else conLai.push(v);
        continue;
      }
      const xanh = v.loai === 'xanh';
      const dau = v.loai === 'dau';
      const n = this.nguoi.find((m) => !this.khuat(m) && hyp(m.x - v.x, m.y - v.y) < VP_BAN_KINH);
      if (n) {
        this.am.phat('anTao');
        if (v.loai === 'socola') {
          this.anSocola(n, v.luong, v.sucNv ?? (v.sucAn ? CELL_AN_SUC_NV : undefined));
        } else if (dau) {
          this.hoiMau(n, DAU_MAU);
          this.hoiDayMana(n, DAU_MANA);
          n.satDau = (n.satDau ?? 0) + DAU_SAT;
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: `🫘 ĐẬU THẦN +${DAU_MAU} ❤ +${DAU_MANA} mana +${DAU_SAT} ⚔`, mau: '#7be04a', t: 0 });
        } else if (xanh) {
          this.hoiDayMana(n);
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: `+${VP_MANA} mana`, mau: '#2fa8ff', t: 0 });
        } else {
          const mauTao = VP_HOI * (this.tGame >= TAO_GIAM_T2 ? TAO_MAU_GAP : 1);
          this.hoiMau(n, mauTao);
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: `+${mauTao} ❤`, mau: '#ff3b3b', t: 0 });
        }
        this.vet.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
        continue;
      }
      // Cell đi qua cũng ăn socola: +CELL_AN_TI_LE máu của con đã hoá socola và +sức mạnh (không giới hạn)
      if (v.loai === 'socola' && this.quaiThaySoc(v)) {
        const ce = this.cell.find((c) => !c.chet && !((c.socola ?? 0) > 0) && hyp(c.x - v.x, c.y - v.y) < CELL_BK * cellK(c));
        if (ce) {
          const hoi = Math.max(1, Math.round((v.hpGa ?? HP_GA) * CELL_AN_TI_LE));
          const them = v.sucAn ?? CELL_AN_SUC;
          ce.hp += hoi;
          ce.suc = (ce.suc ?? 1) + them;
          const t = this.tamCell(ce);
          this.chu.push({ id: this.id++, x: t.x, y: t.y - 90, text: `🍫 CELL ĂN +${hoi} ❤ SỨC MẠNH +${Math.round(them * 100)}%`, mau: '#c98a4b', t: 0 });
          this.vet.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
          continue;
        }
      }
      // Cell đi qua cũng ăn đậu thần: +DAU_MAU máu (không giới hạn); chỉ ăn đậu nằm trong vòng đảo của chính nó
      if (dau) {
        const ce = this.cell.find((c) => !c.chet && !((c.socola ?? 0) > 0) && hyp(c.x - v.x, c.y - v.y) < CELL_BK * cellK(c)
          && this.cellDuocAnDau(c, v));
        if (ce) {
          // Như Mabu / Zinbu: +DAU_MAU máu; Cell không có mana nên sát thương cộng thêm nhiều hơn (CELL_DAU_SAT mỗi đòn, không giới hạn)
          ce.hp += DAU_MAU;
          ce.satDau = (ce.satDau ?? 0) + CELL_DAU_SAT[ce.cap]!;
          ce.suc = (ce.suc ?? 1) + CELL_DAU_SUC[ce.cap]!;
          const t = this.tamCell(ce);
          this.chu.push({ id: this.id++, x: t.x, y: t.y - 90, text: `🫘 CELL ĂN ĐẬU THẦN +${DAU_MAU} ❤ +${CELL_DAU_SAT[ce.cap]} ⚔` + (CELL_DAU_SUC[ce.cap]! > 0 ? ` SỨC MẠNH x${ce.suc.toFixed(2)}` : ''), mau: '#7be04a', t: 0 });
          this.vet.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
          continue;
        }
      }
      // Cell đi qua ăn táo (Cell truy sát: cả táo vườn gà): +VP_HOI máu
      if (v.loai === 'do' || v.loai === 'xanh') {
        const ce = this.cell.find((c) => !c.chet && !((c.socola ?? 0) > 0) && this.cellAnTao(c, v) && hyp(c.x - v.x, c.y - v.y) < CELL_BK * cellK(c));
        if (ce) {
          ce.hp += VP_HOI;
          const t = this.tamCell(ce);
          this.chu.push({ id: this.id++, x: t.x, y: t.y - 90, text: `🍎 ${ce.cap === SO_CAP - 1 ? 'CELL ĐỎ' : 'CELL'} ĂN TÁO +${VP_HOI} ❤`, mau: '#ff3b3b', t: 0 });
          this.vet.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
          continue;
        }
      }
      // Frieza (đang đi ăn hồi máu ngoài thần điện) ăn táo / đậu thần: hồi một phần máu tối đa × FZ_AN_GAP, không giới hạn
      if (this.frieza.hoi && !this.frieza.chet && v.loai !== 'socola' && hyp(this.frieza.x - v.x, this.frieza.y - v.y) < FZ_AN_BK) {
        const f = this.frieza;
        const hoi = Math.round(fzHpMax(f) * (dau ? FZ_AN_DAU : FZ_AN_TAO) * FZ_AN_GAP);
        f.hp += hoi;
        this.vetGa({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
        continue;
      }
      // Gà đi qua mổ ăn táo (gà không có mana nên táo xanh cũng như táo đỏ): hồi VP_HOI máu, không có trần. Socola thì mọi gà (con, mẹ gốc, mẹ phụ) đều ăn
      const socola = v.loai === 'socola';
      // Phút 15 (truy sát): gà mải đuổi nhân vật, không mổ táo; vua gà không ăn gì cả
      const truy = this.gaTruy;
      const ga = dau || this.vuonNgu || (truy && !socola) || (socola && !this.quaiThaySoc(v)) ? undefined
        : this.ga.find((g) => !g.chet && !(truy && g.goc) && hyp(g.x - v.x, g.y - v.y) < (g.loai === 'boss' ? VP_GA_BAN_KINH * 2.5 : VP_GA_BAN_KINH));
      if (ga) {
        ga.mo = MO_THOI_GIAN;
        ga.lat = v.x < ga.x;
        if (socola) {
          // Ăn socola: hồi 2% máu tối đa, sức mạnh và độ to tăng theo
          const hoiGa = Math.max(1, Math.round((v.hpGa ?? HP_GA) * SOCOLA_GA_TI_LE));
          ga.hp += hoiGa;
          ga.suc = Math.min(SOCOLA_SUC_TOI_DA, (ga.suc ?? 1) + SOCOLA_SUC_GA);
          // Trần chỉ chặn tăng thêm, không làm co gà đã to hơn trần (tướng gà to dần lúc vua gà đẻ đủ)
          const toCu = ga.to ?? 1;
          ga.to = Math.max(toCu, Math.min(ga.loai === 'boss' ? SOCOLA_TO_TOI_DA_ME : SOCOLA_TO_TOI_DA, toCu + SOCOLA_TO_GA));
          this.chuGa({ id: this.id++, x: ga.x, y: this.tamGa(ga).y - 60, text: `🍫 +${hoiGa} ❤ SỨC MẠNH x${ga.suc}`, mau: '#c98a4b', t: 0 });
        } else {
          ga.hp += VP_HOI;
          this.chuGa({ id: this.id++, x: ga.x, y: this.tamGa(ga).y - 60, text: `+${VP_HOI} ❤`, mau: '#ff6b6b', t: 0 });
        }
        this.vetGa({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'bui' });
        continue;
      }
      conLai.push(v);
    }
    this.vatPham = conLai;
  }

  // Socola: cộng máu và mana (không giới hạn), mở khoá bay, rồi tự bắn chưởng lên trời
  private anSocola(n: NguoiChoi, luong?: number, sucAn?: number): void {
    const mau = luong ?? SOCOLA_NV_MAU;
    const mana = luong ?? SOCOLA_NV_MANA;
    this.hoiMau(n, mau);
    this.hoiMana(n, mana);
    if (sucAn) {
      n.suc += sucAn;
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 310, text: `💪 SỨC MẠNH +${Math.round(sucAn * 100)}%`, mau: '#ff9f1a', t: 0 });
    }
    n.bayKhoa = 0;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 250, text: `🍫 +${mau} ❤ +${mana} mana`, mau: '#c98a4b', t: 0 });
    this.chuongLenTroi(this.nguoi.indexOf(n));
  }

  private themVatPham(x: number, y: number, loai: 'do' | 'xanh' | 'dau' = Math.random() < TAO_DO_TI_LE ? 'do' : 'xanh'): void {
    const v = { x, y };
    giuTrongMap(v, LE_VP);
    this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai });
  }

  // Táo xanh: cộng VP_MANA mana và mở khoá bay
  private hoiDayMana(n: NguoiChoi, luong = VP_MANA): void {
    this.hoiMana(n, luong);
    n.bayKhoa = 0;
  }

  private hoiMana(n: NguoiChoi, luong: number): void {
    n.mana += luong;
  }

  // Hồi máu không giới hạn (ăn táo / socola / hạ gà mẹ cộng thẳng vào máu, không còn trần hay khiên)
  private hoiMau(n: NguoiChoi, luong: number): void {
    n.hp += luong;
  }

  /** dung: mê cung bom đang dừng thế giới, nhân vật ở ngoài map mê cung đứng yên hẳn (không điều khiển, không hồi, không animation) */
  private dieuKhien(dt: number, dung = false): void {
    this.nguoi.forEach((n, p) => {
      if (n.vang) return;
      if (dung && this.biDung(p)) { n.dangDi = false; return; }
      n.hoiChieu = Math.max(0, n.hoiChieu - dt);
      if (n.huyet) n.huyet = n.het ? 0 : Math.max(0, n.huyet - dt);
      if (n.socola) n.socola = n.het ? 0 : Math.max(0, n.socola - dt);
      this.capNhatMay(n, dt);
      n.bayKhoa = Math.max(0, n.bayKhoa - dt);
      n.hoiSoc = Math.max(0, n.hoiSoc - dt);
      // Không bị thương một lúc thì tự hồi máu chậm (chỉ tới HP_HOI_TOI_DA)
      if (!n.het && n.hp < HP_HOI_TOI_DA && this.tGame - n.thuongLuc >= HP_HOI_CHO) n.hp = Math.min(HP_HOI_TOI_DA, n.hp + HP_HOI * dt);
      // Dung lượng máu tối đa theo máu cao nhất đã có (không tính lúc hợp thể Super Bư / 1 mạng trong mê cung bom)
      if (!n.het && n.hp > n.hpMax && !this.hopThe && !this.motMang(p)) n.hpMax = Math.ceil(n.hp);
      if (n.bay) n.mana = Math.max(0, n.mana - MANA_BAY * dt);
      else if (n.mana < MANA_HOI_TOI_DA) n.mana = Math.min(MANA_HOI_TOI_DA, n.mana + MANA_HOI * dt);

      // Mê cung bom: đang bốc cháy / sặc trong bong bóng thì đứng yên chờ cứu
      if (n.nv.khoa || this.trongCau(p) || this.mc.nv[p]?.trang || (!n.bay && this.biHuyet(p))) {
        n.dich = null;
        n.dangDi = false;
        if (this.mc.nv[p]?.trang) n.bay = null;
        this.capNhatNhanVat(n, dt);
        return;
      }
      // Đang ngồi trên máy bay: máy bay mang đi (phi công đặt điểm đến qua n.dich, xem capNhatMb)
      if (this.trongMb(p)) {
        n.dangDi = false;
        this.capNhatNhanVat(n, dt);
        return;
      }
      if (n.bay) {
        this.capNhatBay(n, dt);
        this.capNhatNhanVat(n, dt);
        return;
      }
      // Mê cung bom: đi theo ô, chỉ lên / xuống / trái / phải, luôn dừng ở giữa ô
      if (this.mcDi(p, dt)) return;
      this.hamDay(p, dt);

      let dx = 0;
      let dy = 0;
      if (n.dich) {
        dx = n.dich.x - n.x;
        dy = n.dich.y - n.y;
        if (hyp(dx, dy) < 6) {
          n.dich = null;
          dx = dy = 0;
          n.nv.tiepDat();
        }
      }
      const d = hyp(dx, dy);
      n.dangDi = d > 0;
      if (n.dangDi) {
        const buoc = Math.min(TOC_DO_DI * (n.may.dang ? MAY_TOC_DO : 1) * dt, n.dich ? d : Infinity);
        const nx = kepX(n.x + (dx / d) * buoc);
        const ny = kepY(n.y + (dy / d) * buoc);
        // Từ đường hầm bước vào ô cửa mê cung đang có người / quái: đứng chờ ngoài hầm (không lọt vào rồi bị đẩy ra mỗi khung)
        if (this.chanCuaMc(p, n.x, n.y, nx, ny)) {
          n.dich = null;
          n.dangDi = false;
        } else {
          n.x = nx;
          n.y = ny;
        }
        // Đi chủ yếu theo chiều dọc thì quay lên / xuống, còn lại quay trái / phải
        if (Math.abs(dy) > Math.abs(dx) * 1.2) n.nv.huong = dy < 0 ? 'len' : 'xuong';
        else {
          n.nv.huong = 'ngang';
          if (Math.abs(dx) > d * 0.2) n.nv.lat = dx < 0;
        }
      }
      this.capNhatNhanVat(n, dt);
    });
  }

  private capNhatNhanVat(n: NguoiChoi, dt: number): void {
    const truot = n.nv.capNhat(dt, n.dangDi);
    // Mê cung bom: nhân vật chỉ đứng ở tâm ô, động tác ném bom không được trượt người ra khỏi ô (lọt vào thùng / gạch)
    if (truot && !this.oMeCung(this.nguoi.indexOf(n))) n.x = kepX(n.x + truot * S_NV);
  }

  private capNhatBay(n: NguoiChoi, dt: number): void {
    const b = n.bay!;
    b.t += dt;
    const k = Math.min(1, b.t / b.T);
    n.x = b.x0 + (b.x1 - b.x0) * k;
    n.y = b.y0 + (b.y1 - b.y0) * k;
    n.dangDi = true;
    if (k < 1) {
      n.nv.bay(k);
      return;
    }
    n.bay = null;
    n.bayKhoa = BAY_KHOA;
    n.dangDi = false;
    n.nv.tiepDat();
  }

  private capNhatGa(dtKhung: number): void {
    const conLai: Ga[] = [];
    for (const g of this.ga) {
      // Gà ngoài màn hình và xa mọi nhân vật chỉ là "một chấm": cập nhật thưa (mỗi GA_THUA_NHIP khung, so le theo id) với dt dồn lại
      let dt = dtKhung;
      if (this.gaThua(g)) {
        g.dtThua = (g.dtThua ?? 0) + dtKhung;
        if ((this.khungSo + g.id) % GA_THUA_NHIP !== 0) { conLai.push(g); continue; }
      }
      if (g.dtThua) { dt += g.dtThua; g.dtThua = 0; }
      if (g.chet) {
        g.tChet += dt;
        g.h = Math.max(0, g.h0 + 180 * g.tChet - 600 * g.tChet * g.tChet);
        if (g.tChet < (g.loai === 'boss' ? 2 : 1)) conLai.push(g);
        continue;
      }
      // Gà con đang hoá socola: đứng yên, hết giờ thì tự hoá giải
      if (g.loai !== 'boss' && (g.socola ?? 0) > 0) {
        g.socola = (g.socola ?? 0) - dt;
        g.vx = g.vy = 0;
        g.nhay = Math.max(0, g.nhay - dt);
        if (g.socola <= 0) {
          g.socola = 0;
          this.chuGa({ id: this.id++, x: g.x, y: this.tamGa(g).y - 60, text: 'HOÁ GIẢI!', mau: '#9be7ff', t: 0 });
        }
        conLai.push(g);
        continue;
      }
      // Gà con bị Đá hất lùi: choáng, trượt theo lực đẩy rồi đứng yên, không đánh
      if (g.loai !== 'boss' && (g.choang ?? 0) > 0) {
        g.choang = (g.choang ?? 0) - dt;
        g.nhay = Math.max(0, g.nhay - dt);
        g.vx = g.vy = 0;
        if (g.day) {
          g.x += g.day.vx * dt;
          g.y += g.day.vy * dt;
          const k = Math.exp(-6 * dt);
          g.day.vx *= k;
          g.day.vy *= k;
        }
        giuTrongMap(g, leCuaGa(g), false, this.vungGa(g));
        conLai.push(g);
        continue;
      }
      g.phase += dt;
      const bay = g.loai === 'flyer';
      g.nhay = Math.max(0, g.nhay - dt);
      g.mo = Math.max(0, (g.mo ?? 0) - dt);
      if (g.loai === 'boss' && (g.socola ?? 0) > 0) {
        // Đang là socola: đứng yên, mọi đồng hồ của gà mẹ tạm dừng; hết giờ thì nghỉ một chút rồi hoạt động lại
        g.socola = (g.socola ?? 0) - dt;
        g.vx = g.vy = 0;
        if (g.socola <= 0) {
          g.socola = 0;
          g.nghiChung = Math.max(g.nghiChung ?? 0, 1);
        }
      } else if (g.loai === 'boss') {
        this.capNhatChieuTuong(g, dt);
        // Chỉ gà mẹ gốc đẻ trứng (đang lao / bay thì không đẻ; gà mẹ gốc không có Lao / Bay)
        if (g.goc) {
          if (g.hp > 0 && g.hp < hpToiDa(g)) g.hp = Math.min(hpToiDa(g), g.hp + HOI_MAU_VUA * dt);
          // Đẻ đủ số lượng, không đẻ nữa: tự tăng máu và sát thương, không giới hạn
          if (g.hp > 0 && this.dayCon && this.dayPhu) {
            g.hp += VUA_DU_MAU * dt;
            g.satThem = (g.satThem ?? 0) + VUA_DU_SAT * dt;
          }
          if (!g.chieu) g.de = (g.de ?? 0) - dt;
          // Giai đoạn 2: máu dưới GD2_MAU thì đẻ trứng nhanh hơn
          if (!g.gd2 && g.hp < hpToiDa(g) * GD2_MAU) {
            g.gd2 = true;
            g.de = Math.min(g.de ?? 0, 1.5);
          }
          if ((g.de ?? 0) <= 0 && !g.truyBay) {
            g.de = choDeTrung(this.soMePhu) * (g.gd2 ? GD2_DE : 1);
            this.deTrung(g);
            // Mỗi lần xuất hiện / hồi sinh: đẻ lượt đầu rồi chờ trứng nở xong mới được dùng chiêu màu
            if (!g.daDe) {
              g.daDe = true;
              g.choChieu = TRUNG_NO;
            }
          }
        } else if (g.hp > 0 && this.dayCon && this.dayPhu) {
          // Tướng gà khi đã đẻ đủ: tăng máu, sát thương (không giới hạn) và to dần tới PHU_DU_TO_MAX lần
          g.hp += PHU_DU_MAU * dt;
          g.satThem = (g.satThem ?? 0) + PHU_DU_SAT * dt;
          if (g.toMax === undefined) g.toMax = (g.to ?? 1) * PHU_DU_TO_MAX;
          if ((g.to ?? 1) < g.toMax) g.to = Math.min(g.toMax, (g.to ?? 1) + PHU_DU_TO * dt);
        }
        g.choChieu = Math.max(0, (g.choChieu ?? 0) - dt);
        // Gọi gà con bảo vệ khi máu dưới GOI_MAU
        g.hoiGoi = Math.max(0, (g.hoiGoi ?? 0) - dt);
        g.dangGoi = Math.max(0, (g.dangGoi ?? 0) - dt);
        if (g.hp < hpToiDa(g) * GOI_MAU && g.hoiGoi <= 0 && !g.chieu && this.choGaCon() > 0 && this.gaTrenCam(g)) this.goiGaCon(g);
        if (g.goc) { if (!this.gaBayTruy(g)) this.dieuTuongGoc(g, dt); }
        else if (!this.gaBayTruy(g)) this.dieuTuong(g, dt);
      }
      else if (this.gaBayTruy(g) || this.gaLao(g, dt)) {
        // đang lao vào nhân vật trong tầm
      } else if (!bay) {
        g.doiHuong -= dt;
        if (g.doiHuong <= 0) {
          g.doiHuong = ngauNhien(1.5, 3.5);
          let goc = ngauNhien(0, Math.PI * 2);
          // Gà trắng đi thành đàn: hay hướng về gà trắng gần nhất
          if (g.loai === 'hen' && Math.random() < 0.6) {
            let ban: Ga | null = null;
            let dm = HEN_DAN;
            for (const o of this.ga) {
              if (o === g || o.chet || o.loai !== 'hen') continue;
              const dd = hyp(o.x - g.x, o.y - g.y);
              if (dd > 80 && dd < dm) { dm = dd; ban = o; }
            }
            if (ban) goc = Math.atan2(ban.y - g.y, ban.x - g.x);
          }
          const v = Math.random() < 0.25 ? 0 : g.loai === 'rooster' ? ngauNhien(70, 130) : ngauNhien(35, 75);
          g.vx = Math.cos(goc) * v;
          g.vy = Math.sin(goc) * v;
        }
      }
      if (g.vx) g.lat = g.vx < 0;
      const toc = HE_SO_TOC_GA * this.tocGaTheoPhut() * (g.goc ? 1 : GA_MANH_TOC);
      g.x += g.vx * dt * toc;
      g.y += g.vy * dt * toc;
      const cham = g.truyBay ? giuTrongMap(g, leCuaGa(g), true, 'dao') : giuTrongMap(g, leCuaGa(g), false, this.vungGa(g));
      if (g.tron) {
        // Vua gà đang chạy trốn nhanh: trừ quãng đã chạy, chạm mép map thì thôi
        g.tron = Math.max(0, g.tron - hyp(g.vx, g.vy) * dt * toc);
        if (cham.cx || cham.cy) g.tron = 0;
      }
      if (g.chieu) {
        // Đang lao / bay mà chạm mép map thì dừng lại nghỉ, không bật lại
        if (g.chieu.pha === 'chay' && (cham.cx || cham.cy)) this.nghiChieu(g, g.chieu);
      } else {
        if (cham.cx) g.vx = -g.vx;
        if (cham.cy) g.vy = -g.vy;
      }
      if (g.truyBay && g.loai !== 'flyer') g.h = 160 + Math.sin(g.phase * 3) * 25;
      else switch (g.loai) {
        case 'boss': g.h = this.doCaoTuong(g); break;
        case 'rooster': g.h = Math.abs(Math.sin(g.phase * 5)) * 28; break;
        case 'flyer': g.h = g.h0 + Math.sin(g.phase * 3) * 30; break;
        default: g.h = 0;
      }
      conLai.push(g);
    }
    this.ga = conLai;
  }

  private capNhatDan(dt: number): void {
    const conLai: Dan[] = [];
    for (const d of this.dan) {
      const t0 = d.t;
      d.t += dt;
      if (d.gy) {
        // Đòn của bản sao bóng ma: chỉ trúng nhân vật (chưởng xuyên dọc đường bay), vẫn làm đổ cây / vỡ đá như đòn thật
        this.danDoCay(d, t0);
        if (d.t < d.T) {
          if (d.to && !d.soc) this.danGy(d, false);
          conLai.push(d);
        } else this.danGy(d, true);
        continue;
      }
      // Đòn của người chơi đang xử lý (tính combo trên quái trúng đòn); đạn con Bư / chưởng lên trời thì không
      this.donDang = d.con || d.troi ? null : d.don ?? d.id;
      if (!d.troi) this.danDoCay(d, t0);
      if (d.to && !d.troi && !d.con) { this.danTrungMb(d, t0); this.danTrungPt(d, t0); }
      if (d.to && !d.soc && !d.troi && d.t < d.T) this.chuongXuyen(d);
      if (d.to && !d.troi && !d.con) this.danTrungBanh(d, t0);
      if (d.t < d.T) conLai.push(d);
      else if (d.troi) this.noTroi(d);
      else this.chamDich(d);
    }
    this.donDang = null;
    this.dan = conLai;
  }

  // Chưởng xuyên: mọi con gà trên đường bay đều dính một lần (rồi chưởng vẫn bay tiếp tới điểm nổ)
  private chuongXuyen(d: Dan): void {
    const vt = this.danHienTai(d);
    for (const g of this.ga) {
      if (g.chet || d.da?.includes(g.id)) continue;
      const tam = this.tamGa(g);
      if (hyp(tam.x - vt.x, tam.y - vt.y) >= CHUONG_XUYEN + BAN_KINH_GA * tlGa(g) * S_GA * 0.8) continue;
      (d.da ??= []).push(g.id);
      if (this.danAn(d, g)) continue;
      if (this.trungGa(g, d.p, d.sat, 2)) this.dungKhung(0.03);
    }
    for (const c of this.cell) {
      if (c.chet || d.da?.includes(c.id)) continue;
      const tam = this.tamCell(c);
      if (hyp(tam.x - vt.x, tam.y - vt.y) >= CHUONG_XUYEN + CELL_BK * cellK(c) * 3) continue;
      (d.da ??= []).push(c.id);
      if (this.trungCell(c, d.p, d.sat)) this.dungKhung(0.03);
    }
    if (this.danTrungConGia(d, vt.x, vt.y, CHUONG_XUYEN + GY_BK)) this.dungKhung(0.03);
    // Ginyu (đánh dấu trong `da` bằng id -1)
    this.gyMoiThan((id) => {
      if (this.ginyu.chet || d.da?.includes(id) || !this.gyGan(vt.x, vt.y, CHUONG_XUYEN + GY_BK)) return;
      (d.da ??= []).push(id);
      if (this.trungGy(d.p, d.sat)) this.dungKhung(0.03);
    });
    // Frieza (đánh dấu bằng id -2, Frieza triệu hồi -7)
    this.fzMoiThan((id) => {
      if (this.frieza.chet || d.da?.includes(id) || !this.fzGan(vt.x, vt.y, CHUONG_XUYEN + FZ_BK)) return;
      (d.da ??= []).push(id);
      if (this.trungFz(d.p, d.sat, d.conId)) this.dungKhung(0.03);
    });
    // Mabu / Zinbu đánh được nhau ở mọi nơi (đánh dấu trong `da` bằng -10 - ô)
    if (!d.con && this.danTrungDongDoi(d, vt.x, vt.y, CHUONG_XUYEN + 70)) this.dungKhung(0.03);
  }

  // Đòn / chưởng bay tới đâu thì cây dọc đường bay đổ tới đó (quét đoạn từ lần cập nhật trước tới giờ)
  private danDoCay(d: Dan, t0: number): void {
    const k0 = Math.min(1, t0 / d.T), k1 = Math.min(1, d.t / d.T);
    const ax = d.x0 + (d.x1 - d.x0) * k0, ay = d.y0 + (d.y1 - d.y0) * k0;
    const bx = d.x0 + (d.x1 - d.x0) * k1, by = d.y0 + (d.y1 - d.y0) * k1;
    const ex = bx - ax, ey = by - ay, e2 = ex * ex + ey * ey;
    // Thân cây cao (vẽ phía trên gốc) nên đánh vào thân / tán cũng đổ: hộp quanh thân, rộng CAY_DO_KINH, từ CAY_DO_CAO phía trên gốc xuống dưới gốc một chút. Lấy mẫu dọc đường bay để không bỏ sót.
    const rg = CAY_DO_KINH * (d.to ? 1.4 : 1);
    const buoc = Math.max(1, Math.ceil(Math.sqrt(e2) / 30));
    if (d.to) this.danPhaThan(ax, ay, ex, ey, buoc);
    const xe = this.xeDuoiDat();
    // Hộp quét: đoạn bay nới theo hộp trúng lớn nhất (cây to CAY_TO_HE_SO, tảng đá núi to r 190 · cao 390)
    const leX = Math.max(rg * CAY_TO_HE_SO, 190) + 10, leY = Math.max(CAY_DO_CAO * CAY_TO_HE_SO, 390) + 10;
    for (const c of this.ttTrong(Math.min(ax, bx) - leX, Math.min(ay, by) - 50, Math.max(ax, bx) + leX, Math.max(ay, by) + leY, this.ttTamDan)) {
      if (this.cayCheXe(c, xe)) continue;
      if (c.nui) {
        // Tảng đá núi: chỉ chưởng mới làm vỡ
        if (!d.to || c.doLuc !== undefined) continue;
        const h = hopDaNui(c.loai);
        if (Math.abs(c.x - (ax + bx) / 2) > h.r + Math.abs(ex) / 2 + 40) continue;
        for (let i = 0; i <= buoc; i++) {
          const px = ax + (ex * i) / buoc, py = ay + (ey * i) / buoc;
          if (Math.abs(px - c.x) > h.r || py < c.y - h.h || py > c.y + 40) continue;
          c.doLuc = this.t;
          this.vetGa({ id: this.id++, x: c.x, y: c.y - h.h * 0.35, t: 0, loai: 'chay', co: c.loai <= 2 ? 1.3 : 0.8 });
          this.vetGa({ id: this.id++, x: c.x, y: c.y, t: 0, loai: 'bui' });
          if (c.loai <= 2) this.rungMan(0.15, 7);
          break;
        }
        continue;
      }
      if ((c.loai !== 0 && c.loai !== LOAI_CANH_CAY) || c.doLuc !== undefined) continue;
      const hs = c.to ? CAY_TO_HE_SO : 1;
      const r = rg * hs;
      for (let i = 0; i <= buoc; i++) {
        const px = ax + (ex * i) / buoc, py = ay + (ey * i) / buoc;
        if (Math.abs(px - c.x) > r || py < c.y - CAY_DO_CAO * hs || py > c.y + 40) continue;
        this.doCay(c, d.x1 - d.x0);
        break;
      }
    }
  }

  /** Thần điện: chưởng (Chiêu đặc biệt / socola) quét qua khung một cây / chòi / điện thờ thì vật đó biến mất, chỉ còn nền gạch
   *  (không mọc lại, chỉ ván mới mới đặt lại). Lấy mẫu dọc đoạn bay như cây đổ */
  private danPhaThan(ax: number, ay: number, ex: number, ey: number, buoc: number): void {
    if (!trongThan(ax, ay, 2000) && !trongThan(ax + ex, ay + ey, 2000)) return;
    for (let k = 0; k < THAN_VAT_TG.length; k++) {
      if (thanVo[k]) continue;
      const v = THAN_VAT_TG[k]!;
      for (let i = 0; i <= buoc; i++) {
        const px = ax + (ex * i) / buoc, py = ay + (ey * i) / buoc;
        if (px < v.x0 || px > v.x1 || py < v.y0 || py > v.y1) continue;
        thanVo[k] = true;
        const cx = (v.x0 + v.x1) / 2, cy = (v.y0 + v.y1) / 2;
        if (v.loai === 'dien') {
          // Điện thờ to: nhiều vụ nổ rải khắp thân, rung mạnh
          for (let n = 0; n < 6; n++) this.vetGa({ id: this.id++, x: ngauNhien(v.x0 + 200, v.x1 - 200), y: ngauNhien(v.y0 + 200, v.y1 - 200), t: 0, loai: 'chay', co: 2.2 });
          this.rungMan(0.4, 14);
        } else {
          this.vetGa({ id: this.id++, x: cx, y: cy, t: 0, loai: 'chay', co: v.loai === 'choi' ? 1.6 : 1.2 });
          this.rungMan(0.15, v.loai === 'choi' ? 9 : 6);
        }
        this.vetGa({ id: this.id++, x: cx, y: v.y1 - 60, t: 0, loai: 'bui' });
        break;
      }
    }
  }

  /** Cây `c` đổ (hướng theo dx của đòn / chưởng) và rơi đồ: cây đảo cát rơi đậu thần, cây to rơi táo chắc chắn, cây thường TAO_ROI cơ hội rơi táo */
  private doCay(c: TrangTri, dx: number): void {
    c.doLuc = this.t;
    c.huongDo = Math.abs(dx) > 20 ? Math.sign(dx) : c.lat ? -1 : 1;
    // Cây đổ có TAO_ROI cơ hội rơi 1 quả táo; rơi táo thì cây biến mất, chỉ còn quả táo ở gốc
    // Cây cảnh của lục địa: chỉ đổ, không rơi gì
    if (c.loai === LOAI_CANH_CAY) return;
    if (c.sa) {
      // Cây trên đảo cát: đổ thì chắc chắn rơi DAU_ROI hạt đậu thần (thay táo)
      c.mat = true;
      for (let k = 0; k < DAU_ROI; k++) this.themVatPham(c.x + ngauNhien(-50, 50), c.y + ngauNhien(0, 40), 'dau');
      return;
    }
    const giam = this.tGame >= TAO_GIAM_T2 ? TAO_GIAM * TAO_GIAM : this.tGame >= TAO_GIAM_T ? TAO_GIAM : 1;
    if (c.to) {
      // Cây to: rơi 3 táo đỏ (máu) + 1 táo xanh (mana); trước phút 5 chắc chắn, từ phút 5 chỉ 50%, từ phút 10 chỉ 25%
      if (Math.random() >= giam) return;
      c.mat = true;
      for (let k = 0; k < CAY_TO_MAU + CAY_TO_MANA; k++) this.themVatPham(c.x + ngauNhien(-70, 70), c.y + ngauNhien(0, 50), k < CAY_TO_MAU ? 'do' : 'xanh');
    } else if (Math.random() < TAO_ROI * giam) {
      c.mat = true;
      this.themVatPham(c.x + ngauNhien(-30, 30), c.y + ngauNhien(0, 30));
    }
  }

  private chamDich(d: Dan): void {
    const { x1: x, y1: y, p } = d;
    if (d.soc) {
      this.noSocola(d);
      return;
    }
    if (d.to) {
      this.no(d);
      return;
    }
    const trungDon = this.ga.filter((v) => {
      if (v.chet) return false;
      const tam = this.tamGa(v);
      return hyp(tam.x - x, tam.y - y) < BAN_KINH_GA * tlGa(v) * S_GA * 1.25;
    });
    // Gà nhỏ đứng trước mặt gà tướng thì ưu tiên gà nhỏ
    const g = trungDon.find((v) => v.loai !== 'boss') ?? trungDon[0];
    if (!g) {
      const ce = this.cell.find((c) => !c.chet && hyp(this.tamCell(c).x - x, this.tamCell(c).y - y) < CELL_BK * cellK(c) * 3.5);
      if (ce) {
        if (this.trungCell(ce, p, d.sat) && (d.nhom === 0 || d.nhom === 1)) {
          if (!d.con) this.hoiMana(this.nguoi[p], MANA_DAM);
          if (d.nhom === 1) this.dungKhung(0.04);
        }
        return;
      }
      const cg = this.conGia.find((c) => this.conGiaGan(c, x, y, GY_BK * 1.3));
      if (cg) {
        if (this.trungConGia(cg, p, d.sat) && (d.nhom === 0 || d.nhom === 1)) {
          if (!d.con) this.hoiMana(this.nguoi[p], MANA_DAM);
          if (d.nhom === 1) this.dungKhung(0.04);
        }
        return;
      }
      if (this.gyMoiThan(() => {
        if (this.ginyu.chet || !this.gyGan(x, y, GY_BK * 1.3)) return false;
        if (this.trungGy(p, d.sat) && (d.nhom === 0 || d.nhom === 1)) {
          if (!d.con) this.hoiMana(this.nguoi[p], MANA_DAM);
          if (d.nhom === 1) this.dungKhung(0.04);
        }
        return true;
      })) return;
      if (this.fzMoiThan(() => {
        if (this.frieza.chet || !this.fzGan(x, y, FZ_BK * 1.3)) return false;
        if (this.trungFz(p, d.sat, d.conId) && (d.nhom === 0 || d.nhom === 1)) {
          if (!d.con) this.hoiMana(this.nguoi[p], MANA_DAM);
          if (d.nhom === 1) this.dungKhung(0.04);
        }
        return true;
      })) return;
      // Đòn trúng đồng đội ở mọi nơi (Mabu đánh được Zinbu và ngược lại)
      if (!d.con && this.danTrungDongDoi(d, x, y, 110)) {
        if (d.nhom === 1) this.dungKhung(0.04);
        return;
      }
    }
    if (g) {
      if (this.danAn(d, g)) return;
      if (this.trungGa(g, p, d.sat, d.nhom)) {
        // Đấm / Đá trúng thì hồi mana; Đá và đòn trúng gà mẹ làm game khựng một nhịp
        if (d.nhom === 0 || d.nhom === 1) if (!d.con) this.hoiMana(this.nguoi[p], MANA_DAM);
        if (d.nhom === 1 || g.loai === 'boss') this.dungKhung(0.04);
      }
      return;
    }
    this.vet.push({ id: this.id++, x, y, t: 0, loai: 'bui' });
    if (!d.phu && !d.con) {
      this.nguoi[p].combo = 0;
      this.nguoi[p].banTruot++;
    }
  }

  // Đòn ăn trúng gà con: gà hoá socola ngay (bất kể máu), bị kéo về nhân vật rồi bị ăn. Gà mẹ thì tính như đòn thường
  private danAn(d: Dan, g: Ga): boolean {
    if (!d.an || g.loai === 'boss' || g.chet) return false;
    const n = this.nguoi[d.p];
    if (!n || n.het || n.vang) return false;
    const tam = this.tamGa(g);
    const an = Math.max(1, Math.round(Math.max(0, g.hp) * (AN_TI_LE[n.ki] ?? 0.02)));
    // Bản sao đang bị kéo (đứng yên, nhuộm socola); con gốc biến mất ngay (đã chết, không còn hình)
    this.keoGa.push({ ...g, id: this.id++, socola: 1, hong: d.an === 'hong', keo: { p: d.p, an }, vx: 0, vy: 0, mo: 0, nhay: 0, choang: 0, day: undefined });
    g.hp = 0;
    g.chet = true;
    g.tChet = 1;
    this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 60, text: d.an === 'hong' ? '🍬 SOCOLA HỒNG!' : '🍫 HOÁ SOCOLA!', mau: d.an === 'hong' ? '#ff7eb6' : '#c98a4b', t: 0 });
    this.dungKhung(0.03);
    return true;
  }

  // Kéo gà socola về nhân vật; chạm thân thì ăn: +AN_TI_LE máu của gà vào máu và mana, tính điểm / combo như hạ gà
  private capNhatKeo(dt: number): void {
    this.keoGa = this.keoGa.filter((g) => {
      const k = g.keo!;
      const n = this.nguoi[k.p];
      if (!n || n.het) return false;
      const ty = n.y - 10;
      const dx = n.x - g.x;
      const dy = ty - g.y;
      const d = hyp(dx, dy);
      const buoc = KEO_TOC * dt;
      g.h = Math.max(0, g.h - 600 * dt);
      if (d > buoc + 50) {
        g.x += (dx / d) * buoc;
        g.y += (dy / d) * buoc;
        g.lat = dx < 0;
        return true;
      }
      this.hoiMau(n, k.an);
      this.hoiMana(n, k.an);
      const sucGa = GA_AN_SUC * (g.suc ?? 1);
      n.suc += sucGa;
      n.bayKhoa = 0;
      n.combo++;
      n.banTrung++;
      this.am.phat('anTao');
      const hs = this.heSo(k.p);
      const diem = DIEM[g.loai] * (g.suc ?? 1) * hs;
      this.congDiem(k.p, diem, n.x, n.y - 200, `+${diem}${hs > 1 ? ` x${hs}` : ''}`);
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: `${g.hong ? '🍬' : '🍫'} +${k.an} ❤ +${k.an} mana 💪 +${Math.round(sucGa * 100)}%`, mau: g.hong ? '#ff7eb6' : '#c98a4b', t: 0 });
      return false;
    });
  }

  // Chiêu đặc biệt: nổ trúng mọi con gà trong bán kính
  private no(d: Dan): void {
    // Bóng ma của Super Bư nổ rộng hơn chưởng thường
    const bk = d.ma ? BAN_KINH_MA : BAN_KINH_NO;
    const trung = this.ga.filter((g) => {
      if (g.chet || d.da?.includes(g.id)) return false;
      const tam = this.tamGa(g);
      return hyp(tam.x - d.x1, tam.y - d.y1) < bk;
    });
    const { sat } = d;
    trung.forEach((g) => { if (!this.danAn(d, g)) this.trungGa(g, d.p, sat, 2); });
    const ceTrung = this.cell.filter((c) => !c.chet && !d.da?.includes(c.id) && hyp(this.tamCell(c).x - d.x1, this.tamCell(c).y - d.y1) < bk + CELL_BK * cellK(c) * 2);
    ceTrung.forEach((c) => this.trungCell(c, d.p, sat));
    let gyTrung = this.danTrungConGia(d, d.x1, d.y1, bk + GY_BK);
    this.gyMoiThan((id) => {
      if (this.ginyu.chet || d.da?.includes(id) || !this.gyGan(d.x1, d.y1, bk + GY_BK)) return;
      gyTrung = true;
      this.trungGy(d.p, sat);
    });
    let fzTrung = false;
    this.fzMoiThan((id) => {
      if (this.frieza.chet || d.da?.includes(id) || !this.fzGan(d.x1, d.y1, bk + FZ_BK)) return;
      fzTrung = true;
      this.trungFz(d.p, sat, d.conId);
    });
    const dongDoi = !d.con && this.danTrungDongDoi(d, d.x1, d.y1, bk + 60);
    if (d.vg) this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 1, vg: true });
    else if (d.ma || d.sb) {
      // Super Bư: vụ nổ to hơn (bóng ma nổ to nhất)
      this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'no', co: d.ma ? 2 : 1.4 });
      this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: d.ma ? 2.2 : 1.4 });
    } else {
      this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'no' });
      this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 0.9 });
    }
    this.rungMan(0.15, 9);
    this.dungKhung(0.05);
    if (!d.con && !trung.length && !ceTrung.length && !gyTrung && !fzTrung && !dongDoi && !d.da?.length) {
      this.nguoi[d.p].combo = 0;
      this.nguoi[d.p].banTruot++;
    }
  }

  // Chiêu Biến socola: gà con trong vùng nổ chết luôn và thành socola; gà mẹ dính sát thương rồi hoá socola
  private noSocola(d: Dan): void {
    const trung = this.ga.filter((g) => {
      if (g.chet) return false;
      const tam = this.tamGa(g);
      return hyp(tam.x - d.x1, tam.y - d.y1) < BAN_KINH_SOCOLA + (g.loai === 'boss' ? 150 : 0);
    });
    this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 1.3 });
    this.rung = Math.max(this.rung, 0.15);
    // Gà con trước, gà mẹ sau (gà mẹ có thể chết và đẻ thêm hiệu ứng)
    for (const g of trung.filter((v) => v.loai !== 'boss')) this.bienSocolaGa(g, d.p);
    for (const g of trung.filter((v) => v.loai === 'boss')) this.socolaTuong(g, d.p, d.sat);
    // Cell nhận sát thương; riêng Cell bạo nộ trúng thì hoá socola (chờ mây của Mabu để combo)
    const ceTrung = this.cell.filter((c) => !c.chet && hyp(this.tamCell(c).x - d.x1, this.tamCell(c).y - d.y1) < BAN_KINH_SOCOLA + CELL_BK * cellK(c));
    ceTrung.forEach((c) => { if (this.trungCell(c, d.p, SAT_SOCOLA, false, true)) this.socolaCell(c); });
    // Ginyu: đủ giết thì thành thanh socola, không thì hoá socola GY_SOCOLA_T giây (đứng yên)
    let gyTrung = this.danTrungConGia(d, d.x1, d.y1, BAN_KINH_SOCOLA + GY_BK * 0.5, SAT_SOCOLA, true);
    this.gyMoiThan(() => {
      if (this.ginyu.chet || !this.gyGan(d.x1, d.y1, BAN_KINH_SOCOLA + GY_BK * 0.5)) return;
      gyTrung = true;
      this.trungGy(d.p, SAT_SOCOLA, false, true);
    });
    let fzTrung = false;
    this.fzMoiThan(() => {
      if (this.frieza.chet || !this.fzGan(d.x1, d.y1, BAN_KINH_SOCOLA + FZ_BK * 0.5)) return;
      fzTrung = true;
      this.trungFz(d.p, SAT_SOCOLA);
    });
    const dongDoi = this.danTrungDongDoi(d, d.x1, d.y1, BAN_KINH_SOCOLA, SAT_SOCOLA, true);
    if (!trung.length && !ceTrung.length && !gyTrung && !fzTrung && !dongDoi) {
      this.nguoi[d.p].combo = 0;
      this.nguoi[d.p].banTruot++;
    }
  }

  // Gà con dính Biến socola: đòn đủ giết thì thành thanh socola (ăn được, không còn hình gà, tính điểm / combo như hạ gà);
  // không đủ giết thì chỉ mất máu rồi hoá socola SOCOLA_THOI_GIAN giây (giữ hình gà, không ăn được), hết giờ tự hoá giải
  private bienSocolaGa(g: Ga, p: number): void {
    const trung = this.trungGa(g, p, SAT_SOCOLA, undefined, true);
    if (!trung || g.chet || (g.socola ?? 0) > 0) return;
    g.socola = SOCOLA_THOI_GIAN;
    g.vx = g.vy = 0;
    this.chu.push({ id: this.id++, x: g.x, y: this.tamGa(g).y - 60, text: '🍫 HOÁ SOCOLA!', mau: '#c98a4b', t: 0 });
  }

  /** Đòn (Biến socola / mây) vừa hạ gà mẹ (máu trước đòn `truoc`): gà mẹ chết (rơi ngọc / thưởng như thường) nhưng xác hoá thành thanh socola ăn được, không giữ hình gà */
  private xacSocolaTuong(g: Ga, truoc: number): boolean {
    if (!g.chet || truoc <= 0) return false;
    const v = { x: g.x, y: g.y };
    giuTrongMap(v, LE_VP);
    const luong = Math.max(1, Math.round(truoc * SOCOLA_AN_TI_LE));
    this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'socola', luong, hpGa: hpToiDa(g), sucNv: GA_AN_SUC * (g.suc ?? 1) });
    g.tChet = 2;
    return true;
  }

  // Gà mẹ dính chiêu socola: nhận sát thương như đòn thường (có thể né / phản / miss theo màu); chỉ khi đòn trúng và gà mẹ còn sống mới hoá socola
  private socolaTuong(g: Ga, p: number, sat: number): void {
    const truoc = g.hp;
    this.trungGa(g, p, sat);
    if (this.xacSocolaTuong(g, truoc)) return;
    if (g.chet || g.hp >= truoc || (g.socola ?? 0) > 0) return;
    g.socola = SOCOLA_THOI_GIAN;
    g.comboSoc = false;
    g.the = 0;
    g.chieu = null;
    g.mau = null;
    g.conMau = 0;
    g.vx = g.vy = 0;
    const t = this.tamGa(g);
    this.chu.push({ id: this.id++, x: t.x, y: t.y - 150, text: '🍫 HOÁ SOCOLA!', mau: '#c98a4b', t: 0 });
  }

  // Tự bắn chưởng lên trời (tự động): mỗi tia bay lên cao rồi nổ cháy trên trời
  private chuongLenTroi(p: number): void {
    const n = this.nguoi[p];
    if (!n || n.vang || this.khuat(n)) return;
    const tay = this.viTriTay(p);
    for (const dx of [-170, 0, 170]) {
      this.dan.push({
        id: this.id++, p, x0: tay.x, y0: tay.y, x1: tay.x + dx, y1: tay.y - TROI_CAO + Math.abs(dx) * 0.25, t: 0, T: TROI_THOI_GIAN + Math.abs(dx) * 0.0005,
        phu: true, to: true, sat: 0, troi: true,
      });
    }
  }

  private noTroi(d: Dan): void {
    this.vet.push({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 1.5 });
    this.rung = Math.max(this.rung, 0.1);
  }

  private capNhatHieuUng(dt: number): void {
    for (const c of this.chu) {
      c.t += dt;
      c.y -= 55 * dt;
    }
    this.chu = this.chu.filter((c) => c.t < 1);

    for (const l of this.long) {
      l.t += dt;
      l.vy += 160 * dt;
      l.vx *= 0.97;
      l.x += l.vx * dt;
      l.y += l.vy * dt;
      l.xoay += l.vxoay * dt;
    }
    this.long = this.long.filter((l) => l.t < 1.3);

    for (const v of this.vet) v.t += dt;
    this.vet = this.vet.filter((v) => v.t < (v.loai === 'chay' ? 0.7 : 0.45));
  }

  // Góc rung của quả trứng sắp nở
  /** Đảo gần nhân vật còn sống nhất (trung điểm); dùng cho log đo hiệu năng */
  get daoHienTai(): number {
    const song = this.nguoi.filter((n) => !n.vang && !n.het);
    if (!song.length) return 0;
    return daoCua(song.reduce((t, n) => t + n.x, 0) / song.length, song.reduce((t, n) => t + n.y, 0) / song.length);
  }

  /** Trùm gần Mabu / Zinbu nhất (Cell đỏ, Frieza, bóng ma Goku, vua gà): avatar + tên trên thanh đen (tính mỗi khung trong `capNhatView()`) */
  trumBang: Trum = 'vua';
  /** Trùm đó đã bị hạ (chỉ khi cả 4 trùm đều chết: lấy trùm gần nhất, avatar mờ) */
  trumChet = false;

  /** Cell đỏ (cấp cao nhất) còn sống, không có thì null */
  get cellDo(): Cell | null {
    for (const c of this.cell) if (c.cap === SO_CAP - 1 && !c.chet && !c.banSao && c.trieu === undefined) return c;
    return null;
  }

  private timTrumGan(): Trum {
    let song = this.nguoi.filter((n) => !n.vang && !n.het);
    if (!song.length) song = this.nguoi.filter((n) => !n.vang);
    const cd = this.cellDo;
    const gy = this.ginyu;
    const ds: { t: Trum; x: number; y: number; song: boolean }[] = [
      { t: 'cell', x: cd?.x ?? DAO[0]!.x, y: cd?.y ?? DAO[0]!.y, song: !!cd },
      { t: 'fz', x: this.frieza.x, y: this.frieza.y, song: !this.frieza.chet },
      { t: 'gy', x: gy.x, y: gy.y, song: !gy.chet || !!gy.choHoi },
      { t: 'vua', x: this.tuongSong?.x ?? MAP / 2, y: this.tuongSong?.y ?? MAP / 2, song: !!this.tuongSong || this.soLanTuong <= TUONG_HOI_SINH },
    ];
    const coSong = ds.some((d) => d.song);
    let tot: Trum = 'vua';
    let dTot = Infinity;
    for (const d of ds) {
      if (coSong && !d.song) continue;
      for (const n of song) {
        const k = (n.x - d.x) * (n.x - d.x) + (n.y - d.y) * (n.y - d.y);
        if (k < dTot) { dTot = k; tot = d.t; }
      }
    }
    this.trumChet = !coSong;
    // Cell con (cấp 0–3) còn sống gần hơn mọi trùm còn sống thì thanh đen hiện Cell con đó (tên, máu, sức mạnh); Cell đỏ đang ăn đàn thì vẫn hiện Cell đỏ
    this.trumCell = null;
    if (coSong && cd?.hoi !== 'dang') {
      for (const ce of this.cell) {
        if (ce.chet || ce.cap >= SO_CAP - 1 || ce.trieu !== undefined) continue;
        for (const n of song) {
          const k = (n.x - ce.x) * (n.x - ce.x) + (n.y - ce.y) * (n.y - ce.y);
          if (k < dTot) { dTot = k; this.trumCell = ce; }
        }
      }
      if (this.trumCell) tot = 'cellCon';
    }
    return tot;
  }

  /** Cell con gần nhất khi `trumBang` = 'cellCon' */
  trumCell: Cell | null = null;

  /** Sức mạnh hiện trên thanh đen = sát thương một đòn Đấm (đã nhân `suc`, cộng `satDau`); Super Bư theo thân Super Bư */
  sucNv(p: number): number {
    const n = this.nguoi[p];
    return Math.round(this.satNv(p, 0) * (n.suc ?? 1) + (n.satDau ?? 0));
  }

  /** Sức mạnh (sát thương một đòn đấm) của quái trên thanh đen; bóng ma chưa nhập ai thì null */
  get sucVua(): number { return this.tuongSong ? Math.round(satGa(this.tuongSong)) : 0; }
  get sucFz(): number { return Math.round(fzSatDam(this.frieza)); }
  sucCell(c: Cell): number { return Math.round(CELL_SAT[c.cap]! * (c.suc ?? 1) + (c.satDau ?? 0)); }
  get sucGy(): number | null {
    const g = this.ginyu;
    return g.ki === undefined ? null : Math.round(g.sat[0] * (g.suc ?? 1));
  }

  /** Nhân vật còn sống nào cũng đang ngoài vườn gà (ở đảo / trên biển): hiệu ứng của vườn gà tắt, avatar trên thanh đen là Cell đỏ */
  get trenDao(): boolean {
    return this.moiNguoiSong((n) => !trongVuon(n.x, n.y));
  }

  /** Có ít nhất một nhân vật đang chơi còn sống và mọi người như vậy đều thoả `dk` (không tạo mảng, gọi mỗi khung) */
  private moiNguoiSong(dk: (n: NguoiChoi) => boolean): boolean {
    if (banDoHt !== 'sa') return false;
    let co = false;
    for (const n of this.nguoi) {
      if (n.vang || n.het) continue;
      if (!dk(n)) return false;
      co = true;
    }
    return co;
  }

  /** Nhân vật còn sống nào cũng đang trên núi đá (không Cell, không tiệc): avatar trên thanh đen để trống, nhạc nền thường */
  get trenNui(): boolean {
    return this.moiNguoiSong((n) => trongNui(n.x, n.y, 300));
  }

  /** Nhân vật còn sống nào cũng đang trên thần điện: avatar / tên trên thanh đen là quái của thần điện, nhạc nền thường */
  get trenThan(): boolean {
    return this.moiNguoiSong((n) => trongThan(n.x, n.y));
  }

  rungTrung(e: TrungGa): number {
    // Trứng đỏ rung mạnh dần theo thời gian
    if (e.db) return Math.sin(e.t * 30) * (2 + e.t * 1.2);
    return e.t > 1 ? Math.sin(e.t * 40) * 12 : 0;
  }

  // Camera chung: bám trung điểm 2 nhân vật, zoom ra khi họ xa nhau; rồi lọc vật trong khung nhìn
  private capNhatView(dt: number, ngay = false): void {
    const [a0, b0] = this.nguoi;
    // Chơi 1 người: camera chỉ bám nhân vật có mặt (coi như hai điểm trùng nhau)
    const a = a0.vang ? b0 : a0;
    const b = b0.vang ? a0 : b0;
    // Mê cung bom: mọi người đã vào lưới thì camera đứng giữa mê cung, lùi cao lên thấy toàn bộ (không sương mù)
    const toanMc = this.camMcToan();
    const zMc = Math.min(this.W / (MC.w + 2 * MC_CAM_LE), (H - MC_CAM_TREN) / (MC.h + 2 * MC_CAM_LE + 120));
    // Đang ở đường hầm (chưa vào lưới): cùng góc camera như trong mê cung, camera bám người theo trục x nhưng không qua tâm mê cung
    // về phía tây, nên vừa thấy người trong hầm vừa lộ dần mê cung; vào hết lưới thì đứng đúng tâm mê cung
    const tamMcX = (MC.x0 + MC.x1) / 2;
    const tx = toanMc ? Math.max(tamMcX, (a.x + b.x) / 2 - (this.W / 2 / zMc - MC_CAM_LE * 8)) : (a.x + b.x) / 2;
    // Máy bay bay cao: camera lùi ra (thấy xa hơn, vật dưới đất nhỏ đi) và nâng lên theo độ cao
    const zb = Math.max(this.mayBay.pha === 'bay' || this.mayBay.pha === 'trung' || this.mayBay.pha === 'cat' || this.mayBay.pha === 'ha' ? this.mayBay.z : 0, this.phiThuyen.ngoi.length ? this.phiThuyen.z : 0);
    // Tâm khung nhìn nằm trên TAM_VIEW_Y (không phải giữa màn hình): dời camera để tâm mê cung nằm giữa phần map dưới MC_CAM_TREN
    // (không bị nửa vòng tròn avatar phía trên che hàng ô trên cùng; bù 60 cho tường trên)
    const ty = toanMc ? (MC.y0 + MC.y1) / 2 - 60 + (TAM_VIEW_Y - (H + MC_CAM_TREN) / 2) / zMc : (a.y + b.y) / 2 - MB_NANG * zb * 0.5;
    const dx = Math.abs(a.x - b.x);
    const dy = Math.abs(a.y - b.y);
    // Hai người xa nhau thì thu nhỏ (cả vườn gà lẫn đảo), máy bay lùi ra; ô nền đảo dựng theo zoom gốc nên đổi zoom không phải dựng lại
    const tz = toanMc ? zMc : kep(Math.min(ZOOM, dx > 1 ? VUNG_X / dx : ZOOM, dy > 1 ? VUNG_Y / dy : ZOOM), ZOOM_MIN, ZOOM) * (1 - (1 - MB_ZOOM) * zb) * (this.camMc() ? MC_ZOOM_HE : 1);
    const kv = ngay ? 1 : 1 - Math.exp(-dt * 6);
    const kz = ngay ? 1 : 1 - Math.exp(-dt * 3);
    this.camZ += (tz - this.camZ) * kz;
    const zc = this.camZ;
    // Đi bộ trong vườn gà (không ai ngồi máy bay): camera bị giữ trong vườn, tường luôn là mép màn hình, không bao giờ thấy vực.
    // Chỉ khi có người ngồi máy bay camera mới ra được ngoài vườn (thấy vực, đảo). Vừa xuống máy bay thì camera trượt dần về
    // trong vườn (đích kẹp trong vườn), vào hẳn rồi mới kẹp cứng (camVuon).
    const dung = this.nguoi.filter((n) => !n.vang);
    const giuVuon = banDoHt === 'sa' && !this.nguoi.some((_, i) => this.trongMb(i)) && dung.length > 0 && dung.every((n) => trongVuon(n.x, n.y));
    const vx0 = this.W / 2 / zc, vx1 = MAP - this.W / 2 / zc, vy0 = TAM_VIEW_Y / zc, vy1 = MAP - (H - TAM_VIEW_Y) / zc;
    if (!giuVuon) this.camVuon = false;
    else if (!this.camVuon && this.camX >= vx0 - 1 && this.camX <= vx1 + 1 && this.camY >= vy0 - 1 && this.camY <= vy1 + 1) this.camVuon = true;
    const dx2 = giuVuon ? kep(tx, vx0, vx1) : tx, dy2 = giuVuon ? kep(ty, vy0, vy1) : ty;
    this.camX += (dx2 - this.camX) * kv;
    this.camY += (dy2 - this.camY) * kv;
    // Camera không ra khỏi bản đồ: chạm mép map thì mép đó nằm đúng mép màn hình, không lộ vùng đen
    const bien = banDoHt !== 'sa' || (giuVuon && (this.camVuon || ngay)) ? { x0: 0, y0: 0, x1: MAP, y1: MAP } : TG;
    if (!toanMc) {
      this.camX = kep(this.camX, bien.x0 + this.W / 2 / zc, bien.x1 - this.W / 2 / zc);
      this.camY = kep(this.camY, bien.y0 + TAM_VIEW_Y / zc, bien.y1 - (H - TAM_VIEW_Y) / zc);
    }

    const z = this.camZ;
    // Không lên máy bay thì không nhìn ra ngoài: chỉ thấy khối đất (vườn gà / vòng đảo) có nhân vật đang đứng; ai trên máy bay thì thấy hết
    const ngoai = banDoHt !== 'sa' || this.nguoi.some((_, i) => this.trongMb(i));
    this.thayVuon = ngoai || !dung.length || dung.some((n) => trongVuon(n.x, n.y));
    this.vuonRo = banDoHt !== 'sa' || dung.some((n) => trongVuon(n.x, n.y));
    this.thayDao = ngoai || !dung.length || dung.some((n) => !trongVuon(n.x, n.y) && !trongThan(n.x, n.y));
    this.thayThan = ngoai || !dung.length || dung.some((n) => trongThan(n.x, n.y));
    // Bản đồ nhỏ góc trên phải khi có người ngồi máy bay: vị trí + hướng bay (theo quãng vừa đi)
    const mbv = this.mayBay;
    const ddx = mbv.x - this.mbCu.x, ddy = mbv.y - this.mbCu.y;
    if (hyp(ddx, ddy) > 2) this.mbHuong = Math.atan2(ddy, ddx);
    this.mbCu = { x: mbv.x, y: mbv.y };
    const ptv = this.phiThuyen;
    if (ptv.pha === 'bay') this.ptHuong = Math.atan2(ptv[ptv.noi === 'vuon' ? 'nui' : 'vuon'].y - ptv.y, ptv[ptv.noi === 'vuon' ? 'nui' : 'vuon'].x - ptv.x);
    this.banDoNho = banDoHt !== 'sa' ? null
      : ptv.ngoi.length ? { x: ptv.x, y: ptv.y, huong: this.ptHuong }
      : this.nguoi.some((_, i) => this.trongMb(i)) ? { x: mbv.x, y: mbv.y, huong: this.mbHuong } : null;
    // Kiểm tra khung nhìn (so sánh số, rẻ nhất) trước; vật nằm ngoài màn hình bị loại ngay, không tính tiếp sương mù (thay / doRo lặp theo mọi nguồn nhìn)
    const nuaW = this.W / 2 / z, tren = -TAM_VIEW_Y / z, duoi = (H - TAM_VIEW_Y) / z;
    this.khungNhin = { x0: this.camX - nuaW, x1: this.camX + nuaW, y0: this.camY + tren, y1: this.camY + duoi };
    const trong = (x: number, y: number, le: number) =>
      Math.abs(x - this.camX) < nuaW + le && y - this.camY > tren - le && y - this.camY < duoi + le &&
      this.thayKhoi(x, y);
    // Ngọc 4 sao dưới bà phù thuỷ: bà tự vẽ viên ngọc mình ngồi (to hơn) khi còn sống
    this.vatPhamView = this.vatPham.filter((v) => trong(v.x, v.y, 100) && this.doRo(v.x, v.y) > 0 && !(v.loai === 'ngoc' && v.sao === MC_NGOC_SAO && this.baSong));
    // Mê cung bom: bom / lửa / nước của người chơi luôn hiện (chỉ lọc khung nhìn); vật phẩm, đồ cứu người, quái bị sương mù
    const mc = this.mc;
    const trongO = (i: number, j: number, le: number) => { const t = tamO(i, j); return trong(t.x, t.y, le); };
    this.mcBomView = mc.bom.filter((b) => trongO(b.i, b.j, 500));
    this.mcLuaView = mc.lua.filter((f) => trongO(f.i, f.j, 300));
    this.mcVpView = mc.vp.filter((v) => trongO(v.i, v.j, 200) && this.doRo(tamO(v.i, v.j).x, tamO(v.i, v.j).y) > 0);
    this.mcDoView = mc.doCuu.filter((d) => trongO(d.i, d.j, 200) && this.doRo(tamO(d.i, d.j).x, tamO(d.i, d.j).y) > 0);
    this.trungView = this.trungDe.filter((e) => trong(e.x, e.y, e.db ? 300 : 100) && this.thay(e.x, e.y));
    this.nhinNguon = [
      ...this.nguoi.filter((n) => !n.het).map((n) => ({ x: n.x, y: n.y })),
      ...this.dan.filter((d) => !d.troi).map((d) => { const vt = this.danHienTai(d); return { x: vt.x, y: vt.y }; }),
    ];
    const xep: VatXep[] = [];
    for (const g of this.ga) {
      if (g.loai === 'flyer' || !trong(g.x, g.y, g.loai === 'boss' ? 450 : 80) || !this.thay(g.x, g.y)) continue;
      xep.push({ loai: 'ga', y: g.y, ga: g });
    }
    for (const g of this.keoGa) if (trong(g.x, g.y, 120)) xep.push({ loai: 'ga', y: g.y, ga: g });
    // Cell, bánh sinh nhật, chưởng tiệc: bị sương mù (chỉ vẽ trong tầm nhìn, mờ dần ở dải MO_RO cuối, doRo()) và lọc theo khung nhìn. Lề theo kích thước sprite thật.
    this.cellView = this.cell.filter((c) => trong(c.x, c.y - 32 * cellK(c), (c.cap === SO_CAP - 1 ? 58 : 40) * cellK(c) + 60) && this.doRo(c.x, c.y) > 0);
    for (const c of this.cellView) xep.push({ loai: 'cell', y: c.y, ce: c });
    for (const q of mc.quai) if (trong(q.x, q.y - 150, 400) && this.doRo(q.x, q.y) > 0) xep.push({ loai: 'quai', y: q.y, q });
    this.mcTiaView = mc.tia.filter((t) => trong((t.x0 + t.x1) / 2, (t.y0 + t.y1) / 2, 300 + Math.abs(t.x1 - t.x0) / 2 + Math.abs(t.y1 - t.y0) / 2));
    // Bà phù thuỷ (cao ~600 trên viên ngọc): khung nhìn trước, sương mù sau (ngọc phát sáng nên thấy xa hơn, baThay()); bị hạ thì mờ dần BA_CHET_T giây
    if (banDoHt === 'sa') for (const ba of [mc.ba, mc.baSao]) {
      if (!ba || ba.chet && ba.tChet >= BA_CHET_T) continue;
      const v = this.viTriBa(ba);
      if (trong(v.x, v.y - 300, 500) && this.baThay(ba)) xep.push({ loai: 'ba', y: v.y + 120, ba });
    }
    // Bóng ma Goku: lọc khung nhìn trước, sương mù sau (như Cell); đang lao thì lề rộng thêm cho vệt bóng mờ phía sau
    this.gyView2 = false;
    this.gyMoiThan((id) => {
      const gy = this.ginyu;
      this.gyView = (!gy.chet || gy.tChet < GY_CHET_T) && trong(gy.x, gy.y - GY_TAM_CAO, gy.lao !== undefined ? 520 : 260) && this.doRo(gy.x, gy.y) > 0;
      if (this.gyView) xep.push({ loai: 'gy', y: gy.y, phu: id !== -1 });
    });
    // Con của Super Bư: như nhân vật (không bị sương mù làm mờ), chỉ lọc khung nhìn
    this.conBuView = this.conBu.filter((cb) => trong(cb.x, cb.y - 160, 220));
    for (const cb of this.conBuView) xep.push({ loai: 'conbu', y: cb.y, cb });
    this.conGiaView = this.conGia.filter((c) => trong(c.x, c.y - 100, 260) && this.doRo(c.x, c.y) > 0);
    for (const cg of this.conGiaView) xep.push({ loai: 'conGia', y: cg.y, cg });
    // Frieza: khung nhìn trước, sương mù sau
    this.fzMoiThan((id) => {
      const fz = this.frieza;
      this.fzView = (!fz.chet || fz.tChet < FZ_CHET_T) && (fzVang(fz) ? trong(fz.x, fz.y - 230, 330) : trong(fz.x, fz.y - 120, 220)) && (this.doRo(fz.x, fz.y) > 0 || this.fzVangThay());
      if (this.fzView) xep.push({ loai: 'fz', y: fz.y, phu: id !== -2 });
    });
    this.banhView = this.tiec.filter((tc) => !tc.vo && trong(tc.x, tc.y - 250 * tc.to, 400 * tc.to) && this.doRo(tc.x, tc.y) > 0);
    for (const tc of this.banhView) xep.push({ loai: 'banh', y: tc.y, tc });
    // Cổng luôn hiện (không bị sương mù), chỉ lọc theo khung nhìn / khối đất
    this.congView = !this.trieuHoi && trong(this.cong.x, this.cong.y - 150 * CONG_TO, 260 * CONG_TO);
    if (this.congView) xep.push({ loai: 'cong', y: this.cong.y });
    this.congThanView = !this.trieuHoi && trong(THAN_CONG.x, THAN_CONG.y - 150 * CONG_TO, 260 * CONG_TO);
    if (this.congThanView) xep.push({ loai: 'cong', y: THAN_CONG.y, than: true });
    const raMc = tamO(O_RA_MC.i, O_RA_MC.j);
    if (banDoHt === 'sa' && trong(raMc.x, raMc.y, 300)) xep.push({ loai: 'cong', y: raMc.y + MC_O * 0.3, mc: true });
    this.chuongTiecView = this.chuongTiec.filter((q) => {
      const dai = hyp(q.x1 - q.x0, q.y1 - q.y0);
      // Chưởng hiện theo con Cell bắn ra nó (đầu x0, y0)
      return trong((q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2, dai / 2 + 60 * q.k) && this.doRo(q.x0, q.y0) > 0;
    });
    // Người đang được mây / socola phủ lên thì thân được thay bằng mây / socola (cuuView)
    this.cuuView = this.cuu.filter((c) => trong(c.x, c.y, 500));
    for (const c of this.cuuView) xep.push({ loai: 'cuu', y: c.y, cu: c });
    this.cauView = this.cauTron.filter((q) => (q.pha !== 'moc' || q.t > CAU_MOC - 1) && trong(q.x, q.y, 400) && this.doRo(q.x, q.y) > 0);
    for (const q of this.cauView) xep.push({ loai: 'cau', y: q.y, cau: q });
    // Máy bay: đang bay thì luôn nằm trên mọi vật
    const mb = this.mbHinh();
    this.mbView = mb && trong(mb.x, mb.y - mb.nang, 700) ? mb : null;
    if (this.mbView) xep.push({ loai: 'mb', y: this.mayBay.y + this.mayBay.z * 20000 });
    const pth = this.ptHinh();
    this.ptView = pth && trong(pth.x, pth.y - pth.nang, 700) ? pth : null;
    if (this.ptView) xep.push({ loai: 'pt', y: this.phiThuyen.y + this.phiThuyen.z * 20000 });
    const dem = this.mbDem();
    this.mbDemView = dem && trong(dem.x, dem.y, 300) ? dem : null;
    const ptDem = this.phiThuyen.pha === 'no' ? { x: this.phiThuyen.x, y: this.phiThuyen.y, con: Math.max(1, Math.ceil(MB_HOI - this.phiThuyen.t)) } : null;
    this.ptDemView = ptDem && trong(ptDem.x, ptDem.y, 400) ? ptDem : null;
    TUONG_RONG.forEach((tg, i) => { if (this.tuongRongHien && trong(tg.x, tg.y - 160, 260)) xep.push({ loai: 'rongDa', y: tg.y, i }); });
    this.nguoi.forEach((n, i) => { if (!n.vang && !this.dangCuu(i) && !this.trongCau(i) && !this.trongMb(i) && !this.biNhap(i) && this.nhapRong[i]! < 0 && trong(n.x, n.y, n.nv.laMay ? 600 : 200)) xep.push({ loai: 'nv', y: n.y, p: i }); });
    const xe = this.xeDuoiDat();
    const kn = this.khungNhin;
    for (const t of this.ttTrong(kn.x0 - 900, kn.y0 - 700, kn.x1 + 900, kn.y1 + 1300, this.ttTamView)) if (!t.mat && trong(t.x, t.y, t.hinh ? leHinh(t) : t.to ? 700 : 400) && !this.cayCheXe(t, xe) && (t.hinh || t.nui || this.doRo(t.x, t.y) > 0)) xep.push({ loai: 'td', y: t.y, td: t });
    xep.sort((a, b) => a.y - b.y);
    this.xep = xep;
    this.gaBayView = this.ga.filter((g) => g.loai === 'flyer' && trong(g.x, g.y, 400) && this.thay(g.x, g.y));
    this.vetView = this.vet.filter((v) => trong(v.x, v.y, 200));
    this.danView = this.dan.filter((d) => {
      const vt = this.danHienTai(d);
      return trong(vt.x, vt.y, 200);
    });
    this.longView = this.long.filter((l) => trong(l.x, l.y, 100));
    // Mê cung bom: không có chữ bay trên đầu nhân vật / quái (nhân vật, quái nhỏ so với cả mê cung nên chữ không đọc được)
    this.chuView = this.chu.filter((c) => trong(c.x, c.y, 300) && !this.vungMc(c));
    // Chỉ nhân vật và gà mẹ (gốc + phụ) có thanh máu trên đầu; chỉ lấy khi nằm trong khung nhìn
    const cacTuong = this.ga.filter((g) => g.loai === 'boss' && !g.chet);
    this.tuongSong = cacTuong.find((g) => g.goc) ?? null;
    const song = this.nguoi.filter((n) => !n.het);
    // Tướng gà gần nhân vật nhất: một lượt tìm min, không sort (sort gọi hàm khoảng cách nhiều lần mỗi khung)
    let tuongGan: Ga | null = null;
    let dGan = Infinity;
    for (const g of cacTuong) {
      if (!laMePhu(g)) continue;
      for (const n of song) {
        const d = hyp(n.x - g.x, n.y - g.y);
        if (d < dGan || !tuongGan) { dGan = d; tuongGan = g; }
      }
      if (!song.length && !tuongGan) tuongGan = g;
    }
    this.tuongBang = tuongGan ?? this.tuongSong;
    this.trumBang = this.timTrumGan();
    // Gà mẹ báo hiệu Lao / Bay không còn vệt đỏ (chỉ nháy màu thân, locGa())
    this.vachView = [];
    // Gà đen báo hiệu nhào xuống: vệt đỏ mảnh hơn của gà mẹ
    for (const g of this.ga) {
      if (g.chet || g.nhao?.pha !== 'bao' || !this.thay(g.x, g.y)) continue;
      const nh = g.nhao;
      const x2 = g.x + nh.ux * nh.quang;
      const y2 = g.y + nh.uy * nh.quang;
      if ([0, 0.5, 1].some((k) => trong(g.x + (x2 - g.x) * k, g.y + (y2 - g.y) * k, 200))) {
        this.vachView.push({ x1: g.x, y1: g.y, x2, y2, a: 0.25 + 0.2 * Math.abs(Math.sin(nh.t * 12)), w: 40 });
      }
    }
    this.tuongView = cacTuong.filter((t) => trong(t.x, t.y, 450) && this.thay(t.x, t.y));
  }

  /** Sương mù trên đảo: độ rõ 0..1 của một điểm, rõ hẳn trong TAM_NHIN − MO_RO, mờ dần tới TAM_NHIN (Cell, bánh, trang trí đảo hiện dần khi đi tới) */
  doRo(x: number, y: number): number {
    // Trong vườn gà mà có người đang ở trong vườn (đi bộ hay bay ngang) thì vật của vườn luôn rõ; ra khỏi vườn thì vườn cũng bị sương mù, chỉ còn nền cỏ + tường
    if (this.vuonRo && trongVuon(x, y)) return 1;
    // Mê cung bom không có sương mù
    if (banDoHt === 'sa' && trongMeCung(x, y, 300)) return 1;
    // Nguồn nhìn gần nhất quyết định độ rõ: tìm bình phương khoảng cách nhỏ nhất (không sqrt), chỉ một sqrt ở cuối
    let d2 = Infinity;
    for (const o of this.nhinNguon) {
      const dx = o.x - x, dy = o.y - y;
      const k = dx * dx + dy * dy;
      if (k < d2) d2 = k;
    }
    if (d2 >= TAM_NHIN * TAM_NHIN) return 0;
    return Math.min(1, (TAM_NHIN - Math.sqrt(d2)) / MO_RO);
  }

  // Điểm có nằm trong tầm nhìn của nhân vật hoặc chưởng nào không
  /** Gà ngủ đông nhẹ: không có trên màn hình (ngoài khung nhìn + GA_THUA_LE), xa mọi nhân vật hơn GA_THUA_XA và không đang làm gì gấp (chết, lao / bay, gà đen đang báo hiệu / nhào, trốn chạy, choáng, socola) */
  private gaThua(g: Ga): boolean {
    if (g.chet || g.chieu || (g.nhao && g.nhao.pha !== 'vong') || g.tron || (g.choang ?? 0) > 0 || (g.socola ?? 0) > 0) return false;
    if (this.trenCam(g.x, g.y, GA_THUA_LE)) return false;
    for (const n of this.nguoi) if (!n.vang && Math.abs(n.x - g.x) < GA_THUA_XA && Math.abs(n.y - g.y) < GA_THUA_XA && hyp(n.x - g.x, n.y - g.y) < GA_THUA_XA) return false;
    return true;
  }

  /** Điểm (x, y) có nằm trên camera (khung nhìn của lần capNhatView() gần nhất, cộng lề) không */
  private trenCam(x: number, y: number, le = 300): boolean {
    const k = this.khungNhin;
    return x > k.x0 - le && x < k.x1 + le && y > k.y0 - le && y < k.y1 + le;
  }

  /** Khối đất chứa (x, y) (vườn gà / vòng đảo + núi đá nối liền) đang thấy: không lên máy bay thì chỉ thấy khối mình đứng */
  thayKhoi(x: number, y: number): boolean {
    return trongVuon(x, y) ? this.thayVuon : trongThan(x, y) ? this.thayThan : this.thayDao;
  }

  /**
   * Điểm (x, y) được nhân vật nhìn thấy: trên camera (so sánh số, rẻ, kiểm tra trước), khối đất đó đang thấy (thayVuon / thayDao)
   * và nằm trong tầm nhìn TAM_NHIN (+ lề) của một nhân vật đang chơi chưa gục (sương mù; chưởng bay không tính)
   */
  private nvThay(x: number, y: number, leCam: number, le = 0): boolean {
    if (!this.trenCam(x, y, leCam) || !this.thayKhoi(x, y)) return false;
    // Mê cung bom không có sương mù: trên camera là thấy (còn người chơi chưa gục)
    if (banDoHt === 'sa' && trongMeCung(x, y, 300)) return this.nguoi.some((n) => !n.vang && !n.het);
    const r = TAM_NHIN + le;
    for (const n of this.nguoi) {
      if (n.vang || n.het) continue;
      const dx = n.x - x, dy = n.y - y;
      if (dx * dx + dy * dy < r * r) return true;
    }
    return false;
  }

  /** Gà (gà con, tướng gà, vua gà) đang được nhân vật nhìn thấy: chỉ khi đó mới dùng chiêu / hiệu ứng (đổi màu, thế phòng thủ, Lao / Bay, gọi gà con, trốn chạy nhanh, gà đen nhào, gà đỏ khựng, chữ bay, nổ, âm thanh) */
  private gaTrenCam(g: { x: number; y: number; loai?: LoaiGa }): boolean {
    return this.nvThay(g.x, g.y, g.loai === 'boss' ? 450 : 150);
  }

  /** Hiệu ứng (vụ nổ, bụi) và chữ bay sinh ra từ gà: nhân vật không nhìn thấy thì bỏ, không tạo vật thừa */
  private vetGa(v: Vet): void {
    if (this.nvThay(v.x, v.y, 300, 150)) this.vet.push(v);
  }

  private chuGa(c: Chu): void {
    if (this.nvThay(c.x, c.y + 300, 300, 150)) this.chu.push(c);
  }

  /** Cell đang được nhân vật nhìn thấy (như gà: trên camera, khối đất đang thấy, trong TAM_NHIN + nửa thân của một nhân vật chưa gục, kể cả người trên máy bay) */
  private cellTrenCam(c: Cell): boolean {
    const k = cellK(c);
    return this.nvThay(c.x, c.y - 32 * k, 60 * k + 150, 20 * k);
  }

  /** Mục tiêu (x, y) nằm trong tầm nhìn của Cell (đối xứng với tầm nhìn nhân vật: TAM_NHIN + nửa thân) và Cell đang được nhìn thấy: chỉ khi đó Cell mới bắn chưởng / dịch chuyển */
  /** Mục tiêu trong tầm dịch chuyển tức thời: như cellThayMuc, riêng Cell đỏ tầm gấp CELL_DO_DICH_GAP (Cell đỏ phát sáng: trên camera, cùng khối đất và trong tầm đó của một nhân vật là được) */
  private cellThayDich(c: Cell, x: number, y: number): boolean {
    if (c.cap !== SO_CAP - 1) return this.cellThayMuc(c, x, y);
    const k = cellK(c);
    const r = (TAM_NHIN + 20 * k) * CELL_DO_DICH_GAP;
    const dx = x - c.x, dy = y - c.y;
    return dx * dx + dy * dy < r * r && this.nvThay(c.x, c.y - 32 * k, 60 * k + 150, 20 * k + TAM_NHIN * (CELL_DO_DICH_GAP - 1));
  }

  private cellThayMuc(c: Cell, x: number, y: number): boolean {
    const r = TAM_NHIN + 20 * cellK(c);
    const dx = x - c.x, dy = y - c.y;
    return dx * dx + dy * dy < r * r && this.cellTrenCam(c);
  }

  /** Máy bay nằm trong tầm nhìn riêng của Cell khi nhìn máy bay (CELL_MB_NHIN, tính tới thân máy bay trên cao); không cần người trên máy bay nhìn thấy Cell */
  private cellThayMb(c: Cell): boolean {
    const t = this.xeQuai() ?? this.tamMb();
    const dx = t.x - c.x, dy = t.y - (c.y - 32 * cellK(c));
    return dx * dx + dy * dy < CELL_MB_NHIN * CELL_MB_NHIN;
  }

  /** Cell "một chấm": ngoài màn hình (lề theo độ to) và xa mọi nhân vật hơn CELL_THUA_XA, không đang vận chưởng / hoá socola / chết */
  private cellThua(c: Cell): boolean {
    if (c.chet || (c.nap !== undefined && c.chien) || (c.socola ?? 0) > 0) return false;
    if (this.trenCam(c.x, c.y - 32 * cellK(c), CELL_THUA_LE * cellK(c) + 300)) return false;
    for (const n of this.nguoi) if (!n.vang && Math.abs(n.x - c.x) < CELL_THUA_XA && Math.abs(n.y - c.y) < CELL_THUA_XA && hyp(n.x - c.x, n.y - c.y) < CELL_THUA_XA) return false;
    return true;
  }

  private thay(x: number, y: number): boolean {
    if (banDoHt === 'sa' && trongMeCung(x, y, 300)) return true;
    const r2 = TAM_NHIN * TAM_NHIN;
    for (const o of this.nhinNguon) {
      const dx = o.x - x, dy = o.y - y;
      if (dx * dx + dy * dy < r2) return true;
    }
    return false;
  }

  /**
   * Cửa mê cung bom (`vungMc()`): chơi 2 người thì chỉ bước vào được khi người kia cũng đang ở đường hầm / mê cung (cùng vào; người kia đã gục
   * trong mê cung thì vẫn vào cứu được), không thì bị chặn lại. Chơi 1 người thì vào tự do.
   */
  private chanMeCung(truoc: { x: number; y: number }[]): void {
    const mot = this.nguoi.some((n) => n.vang);
    this.nguoi.forEach((n, p) => {
      // Người bị nhập (hợp thể) luôn đứng chung chỗ thân Super Bư: chỉ xét người mang thân
      if (this.biNhap(p)) return;
      // Mê cung bom lần cuối (phút 25): chưa nhặt đủ ngọc thì không ai ra khỏi map mê cung (chơi 1 người cũng được ở trong)
      // Lượt cuối mê cung bom (phút 20, 4 trùm đã chết): chỉ ra được bằng lối thoát, không chạy ra đường hầm về đảo 1
      if (this.giamMc || this.mcCuoi) {
        if (!n.vang && !this.trongMb(p) && this.vungMc(truoc[p]!) && !this.vungMc(n)) {
          n.x = truoc[p]!.x;
          n.y = truoc[p]!.y;
          n.dich = null;
          if (this.t - this.mcBaoLuc > 3) {
            this.mcBaoLuc = this.t;
            this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: this.giamMc ? '🧨 CHƯA LẤY NGỌC 4 SAO: KHÔNG RA KHỎI MÊ CUNG ĐƯỢC!' : '🧨 LƯỢT CUỐI: CHỈ RA BẰNG LỐI THOÁT GÓC DƯỚI TRÁI!', mau: '#ffd27a', t: 0 });
          }
        }
        return;
      }
      // Đã lấy ngọc 4 sao: mê cung bom đóng, không ai vào map mê cung được nữa
      if (this.ngocNhat.includes(MC_NGOC_SAO) && !n.vang && !this.trongMb(p) && !this.vungMc(truoc[p]!) && this.vungMc(n)) {
        n.x = truoc[p]!.x;
        n.y = truoc[p]!.y;
        n.dich = null;
        if (n.bay) { n.bay = null; n.nv.tiepDat(); }
        if (this.t - this.mcBaoLuc > 3) {
          this.mcBaoLuc = this.t;
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '🧨 ĐÃ LẤY NGỌC 4 SAO: MÊ CUNG BOM ĐÃ ĐÓNG!', mau: '#ffd27a', t: 0 });
        }
        return;
      }
      // Chơi 2 người: không được đi ra khỏi map mê cung (ra đoạn hầm gần đảo 1) khi đồng đội còn nằm trong lưới mê cung (kể cả đã gục):
      // phải cùng ra bằng cổng thoát (mcRaDao đưa cả đội đi) hoặc quay lại cứu
      if (!mot && !n.vang && !this.trongMb(p) && this.vungMc(truoc[p]!) && !this.vungMc(n)) {
        const q = this.nguoi[1 - p]!;
        if (!q.vang && !this.trongMb(1 - p) && !this.biNhap(1 - p) && trongMeCung(q.x, q.y, 300)) {
          n.x = truoc[p]!.x;
          n.y = truoc[p]!.y;
          n.dich = null;
          if (this.t - this.mcBaoLuc > 3) {
            this.mcBaoLuc = this.t;
            this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '🧨 KHÔNG BỎ ĐỒNG ĐỘI LẠI MÊ CUNG! CÙNG RA BẰNG LỐI THOÁT', mau: '#ffd27a', t: 0 });
          }
          return;
        }
      }
      if (n.vang || n.het || this.trongMb(p) || !this.vungMc(n) || this.vungMc(truoc[p]!)) return;
      // Chơi 1 người: vào tự do
      if (mot) return;
      const q = this.nguoi[1 - p]!;
      if (!this.trongMb(1 - p) && (this.vungMc(q) || (!q.het && trongHam(q.x, q.y, 200)))) return;
      n.x = truoc[p]!.x;
      n.y = truoc[p]!.y;
      n.dich = null;
      if (n.bay) { n.bay = null; n.nv.tiepDat(); }
      if (this.t - this.mcBaoLuc > 3) {
        this.mcBaoLuc = this.t;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '🧨 CẢ 2 NGƯỜI CÙNG VÀO MÊ CUNG BOM!', mau: '#ffd27a', t: 0 });
      }
    });
  }

  /**
   * Đường hầm mê cung bom sập dần sau lưng người đi sau (chống chạy ra hầm trốn): phần hầm ngoài đảo 1 từ x này về phía đông đã sập
   * (`Infinity` = còn nguyên). Chỉ sập khi mọi người có mặt (không ngồi xe) đều đã ở map mê cung (phần hầm ngoài đảo 1 hoặc lưới mê cung);
   * mép sập bám cách người đi sau nhất `HAM_SAP_SAU`, chỉ lùi về phía mê cung, không bao giờ lấn vào lưới. Không còn ai ở hầm / mê cung
   * (ra lối thoát, gục rồi được đưa ra…) thì hầm liền lại nguyên vẹn. Không lưu ván.
   */
  hamCat = Infinity;

  private capNhatHamSap(dt: number): void {
    if (banDoHt !== 'sa') return;
    const bo = hamBo();
    let co = false, ngoai = false, xMax = -Infinity;
    this.nguoi.forEach((n, p) => {
      if (n.vang || this.biNhap(p)) return;
      if (!this.trongMb(p) && (trongMeCung(n.x, n.y, 300) || (trongHam(n.x, n.y, 200) && n.x < bo))) {
        co = true;
        xMax = Math.max(xMax, n.x);
      } else ngoai = true;
    });
    if (!co) { this.hamCat = Infinity; return; }
    if (!ngoai) {
      const dich = Math.max(MC.x1 + 40, Math.min(bo, xMax + HAM_SAP_SAU));
      if (dich < this.hamCat) this.hamCat = Math.max(dich, Math.min(this.hamCat, bo) - HAM_SAP_TOC * dt);
    }
    if (this.hamCat >= bo) return;
    // Không ai đi ngược vào phần hầm đã sập
    const chan = this.hamCat - 60;
    this.nguoi.forEach((n, p) => {
      if (n.vang || this.trongMb(p) || !trongHam(n.x, n.y, 200) || n.x <= chan || n.x > bo + 100) return;
      n.x = chan;
      n.dich = null;
    });
  }

  /** Băng chuyền đường hầm đang chạy khung này (vẽ mũi tên chạy trên nền hầm) và quãng đã chạy (pha mũi tên); không lưu ván */
  hamDayBat = false;
  hamDayDi = 0;
  private hamDayTruoc = false;

  /**
   * Đường hầm mê cung bom là băng chuyền: người đang đứng trên đường hầm (chưa vào lưới, chưa gục, không ngồi xe) mà đồng đội
   * cũng đã ở đường hầm hoặc map mê cung (chơi 1 người thì không cần) thì bị nền hầm đẩy dần về phía mê cung, tốc độ = chiều dài hầm / HAM_DAY_T (~10s đứng yên là tới ô cửa vào),
   * và gần cuối hầm kéo về giữa cho khớp hàng ô cửa vào. Đi về phía mê cung thì nhanh hơn, đi ngược thì chậm hẳn. Ô cửa vào đang có người / quái thì
   * `mcDi()` giữ lại ở mép như khi tự đi. Chơi 2 người mà đồng đội còn ở ngoài thì băng chuyền đứng yên (không đẩy ai vào chỗ bị chặn).
   */
  private hamDay(p: number, dt: number): void {
    const n = this.nguoi[p]!;
    if (banDoHt !== 'sa' || n.het || n.bay || this.biNhap(p) || !trongHam(n.x, n.y) || trongMeCung(n.x, n.y) || this.ngocNhat.includes(MC_NGOC_SAO)) return;
    const q = this.nguoi[1 - p];
    // Chơi 1 người (đồng đội vắng / chết hẳn): luôn đẩy. Chơi 2 người: đồng đội phải đã ở đường hầm / map mê cung
    if (q && !q.vang && (this.trongMb(1 - p) || !(this.vungMc(q) || (!q.het && trongHam(q.x, q.y, 200))))) return;
    const v = (MC_HAM.x1 - MC.x1) / HAM_DAY_T;
    const nx = Math.max(MC.x1 - 1, n.x - v * dt);
    // Gần cuối hầm mới kéo về giữa (khớp hàng ô cửa vào); kéo sớm thì hai người đứng chồng lên nhau suốt đường hầm
    const ny = nx < MC.x1 + 700 ? n.y + (MC_HAM.y - n.y) * Math.min(1, 3 * dt) : n.y;
    // Ô cửa vào đang có người / quái: đứng chờ ở mép hầm (trước đây băng chuyền đẩy lọt vào ô, mcDi() đẩy ra, mỗi khung ra / vào một lần)
    n.x = this.chanCuaMc(p, n.x, n.y, nx, ny) ? Math.max(MC.x1 + 2, Math.min(n.x, nx)) : nx;
    n.y = ny;
    if (!this.hamDayTruoc && this.t - this.mcBaoLuc > 3 && !this.vungMc(n)) {
      this.mcBaoLuc = this.t;
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '⏩ ĐƯỜNG HẦM TỰ ĐẨY VÀO MÊ CUNG BOM!', mau: '#ffd27a', t: 0 });
    }
    this.hamDayBat = true;
  }

  /** Lần cuối báo "mê cung bom phải cả 2 người cùng vào" (giây `t`) */
  private mcBaoLuc = -99;
  /** Lần cuối báo "thần điện chỉ cho 2 người" khi máy bay chở 1 người bay tới (giây `t`) */
  private thanBaoLuc = -99;

  // Dây buộc: 2 nhân vật không xa nhau quá mức camera chứa nổi. Người vừa di chuyển nhiều hơn là người bị chặn lại.
  // Bóng ma Goku đang là bản sao cũng bị buộc chung dây với cả hai nhân vật (tam giác 3 người): ai đi xa thì kéo / bị kéo như nhau.
  private rangBuoc(truoc: { x: number; y: number }[]): void {
    const [a, b] = this.nguoi;
    const g = this.ginyu;
    const coSao = this.gySao;
    const gTruoc = this.gyTruocDay ?? { x: g.x, y: g.y };
    // Người tham gia dây: 2 nhân vật (không vắng) + bản sao; người trên máy bay không bị bản sao kéo
    const moi = (o: { x: number; y: number }, t: { x: number; y: number }) => ({ o, m: hyp(o.x - t.x, o.y - t.y) });
    const va = moi(a, truoc[0]!), vb = moi(b, truoc[1]!);
    const vg = moi(g, gTruoc);
    const cap: [typeof va, typeof va][] = [];
    // Mê cung bom / đường hầm: không buộc dây, 2 người chơi tự do (`khongDayMc()`)
    if (!a.vang && !b.vang && !this.khongDayMc()) cap.push([va, vb]);
    // Chỉ buộc bản sao với người đang ở cùng chỗ với nó: trên núi đá (đang truy sát thì mọi nơi) và không bị bỏ quá xa
    // (vừa xuống phi thuyền / qua cổng ở vùng khác). Trước đây Mabu đi phi thuyền về vườn gà vẫn bị buộc với Super Bư giả trên núi:
    // dây kéo bản sao qua vực, bóng ma kẹt ở mép đất khác, không về núi được
    if (coSao) this.nguoi.forEach((n, q) => {
      if (n.vang || this.trongMb(q) || !(this.gyTruy || trongNui(n.x, n.y, GY_NUI_LE))) return;
      if (Math.abs(n.x - g.x) > MAX_DX * 2 || Math.abs(n.y - g.y) > MAX_DY * 2) return;
      cap.push([vg, q === 0 ? va : vb]);
    });
    // Lặp vài lần để cả tam giác cùng thoả
    for (let lan = 0; lan < (cap.length > 1 ? 3 : 1); lan++) {
      for (const [u, v] of cap) {
        const sa = u.m + v.m > 0.01 ? u.m / (u.m + v.m) : 0.5;
        for (const [k, max] of [['x', MAX_DX], ['y', MAX_DY]] as const) {
          const d = u.o[k] - v.o[k];
          const thua = Math.abs(d) - max;
          if (thua <= 0) continue;
          const dau = Math.sign(d);
          u.o[k] -= dau * thua * sa;
          v.o[k] += dau * thua * (1 - sa);
        }
      }
    }
    if (coSao) this.gyGiu(LE_NV);
    this.gyTruocDay = coSao ? { x: g.x, y: g.y } : null;
  }

  /** Vị trí bản sao ở lần buộc dây trước (để biết bản sao vừa di chuyển bao nhiêu) */
  private gyTruocDay: { x: number; y: number } | null = null;

  /** Zoom gốc khi đi bộ (ve-canvas dựng ô nền đảo theo mức này, máy bay zoom ra chỉ thu nhỏ ô đã dựng) */
  readonly zoomGoc = ZOOM;

  kepTet(v: number): number {
    return kep((v - 0.7) / 0.3, 0, 1) * 0.8;
  }

  /** Mê cung bom: không có dây buộc giữa 2 nhân vật (chơi tự do). Đúng khi cả hai cùng ở đường hầm / quanh mê cung,
   *  hoặc một người đang ở trong / sát lưới mê cung (luật vào / ra mê cung đã giữ người kia ở map mê cung) */
  khongDayMc(): boolean {
    const [a, b] = this.nguoi;
    if (banDoHt !== 'sa' || a.vang || b.vang) return false;
    if (this.quanhMc(a) && this.quanhMc(b)) return true;
    return trongMeCung(a.x, a.y, 300) || trongMeCung(b.x, b.y, 300);
  }

  // Mức căng của dây buộc: 0 là sát nhau, 1 là chạm giới hạn
  get tetDo(): number {
    const [a, b] = this.nguoi;
    if (a.vang || b.vang || this.khongDayMc()) return 0;
    return Math.max(Math.abs(a.x - b.x) / MAX_DX, Math.abs(a.y - b.y) / MAX_DY);
  }

  // Vị trí nhân vật trên màn hình (toạ độ khung W×H)
  viTriManHinh(p: number) {
    const n = this.nguoi[p];
    return { x: this.W / 2 + (n.x - this.camX) * this.camZ, y: TAM_VIEW_Y + (n.y - this.camY) * this.camZ };
  }

  // Mũi tên ở mép màn hình chỉ hướng nhân vật khi họ ra ngoài khung nhìn
  muiTen(p: number) {
    // Map mê cung bom: camera nhìn toàn mê cung, không cần mũi tên mép màn hình
    if (this.nguoi.some((n) => !n.vang && this.vungMc(n))) return null;
    const v = this.viTriManHinh(p);
    const x = kep(v.x, 70, this.W - 70);
    const y = kep(v.y, 130, H - 70);
    if (x === v.x && y === v.y) return null;
    return { x, y, goc: (Math.atan2(v.y - y, v.x - x) * 180) / Math.PI };
  }

  // ─── Sinh đối tượng ───

  // Không còn nhân vật nào trong vườn gà (máy bay / phi thuyền chở người ra ngoài) → vườn ngủ: gà, trứng giữ nguyên trạng thái lúc rời đi và đứng yên
  // (không đi, không đẻ, trứng không nở). Trong lúc chờ, tướng gà tăng NGU_PHU_MAU máu + NGU_PHU_SAT sát thương / giây, vua gà NGU_VUA_MAU + NGU_VUA_SAT.
  // Nhân vật quay lại thì vườn chạy tiếp đúng như lúc mới đi ra.
  private capNhatVuon(dtE: number): void {
    // Người ngồi xe tính theo vị trí xe (lúc bay, toạ độ nhân vật bị nâng lên theo độ cao)
    const ngoai = !this.nguoi.some((n, p) => {
      if (n.vang) return false;
      const o = this.trongPt(p) ? this.phiThuyen : this.mayBay.ngoi.includes(p) ? this.mayBay : n;
      return trongVuon(o.x, o.y);
    });
    // Phút 15: gà bay đi truy sát khắp nơi nên vườn gà không ngủ nữa
    if (ngoai && !this.vuonNgu && !this.gaTruy) {
      this.vuonNgu = true;
      // Gà đang bị kéo về nhân vật thì coi như đã bị ăn xong (không giữ lại trong vườn)
      for (const g of this.keoGa) {
        const n = this.nguoi[g.keo!.p];
        if (n && !n.het) { this.hoiMau(n, g.keo!.an); this.hoiMana(n, g.keo!.an); }
      }
      this.keoGa = [];
    } else if ((!ngoai || this.gaTruy) && this.vuonNgu) this.vuonNgu = false;
    if (!this.vuonNgu || this.chonDat) return;
    for (const g of this.ga) {
      if (g.chet || g.hp <= 0 || g.loai !== 'boss') continue;
      const vua = !!g.goc;
      g.hp += (vua ? NGU_VUA_MAU : NGU_PHU_MAU) * dtE;
      g.satThem = (g.satThem ?? 0) + (vua ? NGU_VUA_SAT : NGU_PHU_SAT) * dtE;
    }
  }

  /** Còn chỗ cho bao nhiêu gà con nữa (giới hạn GA_CON_TOI_DA, tính cả trứng thường đang ấp) */
  private choGaCon(): number {
    return Math.max(0, GA_CON_TOI_DA - this.soGaCon - this.trungDe.filter((e) => !e.db).length);
  }

  // Gà tướng đẻ một lượt trứng quanh mình
  private deTrung(boss: { id: number; x: number; y: number }): void {
    if (this.nvThay(boss.x, boss.y, 450, 150)) this.am.phat('deTrung');
    // Đủ GA_CON_TOI_DA gà con (tính cả trứng thường đang ấp) thì không đẻ trứng thường
    for (const loai of DAN_TRUNG.slice(0, this.choGaCon())) {
      const v = { x: boss.x + ngauNhien(-110, 110), y: boss.y + ngauNhien(-60, 90) };
      giuTrongMap(v, LE_TRUNG, false, this.vungTrung(v));
      this.trungDe.push({ id: this.id++, loai, t: 0, x: v.x, y: v.y });
    }
    // Quả thứ 5 của mỗi lượt là trứng đỏ đặc biệt
    this.deTrungDb(boss);
  }

  // Trứng nở thành gà sau TRUNG_NO giây
  private capNhatTrungGa(dt: number): void {
    const conLai: TrungGa[] = [];
    for (const e of this.trungDe) {
      e.t += dt;
      if (e.db) {
        // Trứng đỏ: nở 4 gà con mạnh dần đều trong thời gian ấp (e.ap), hết thời gian ấp thì nở ra gà mẹ phụ
        const ap = e.ap ?? TRUNG_DB_NO;
        const nhip = Math.min(GA_DB_SUC.length, Math.floor(e.t / (ap / (GA_DB_SUC.length + 1))));
        for (let k = e.no ?? 0; k < nhip; k++) this.nuaGaDb(e, k);
        e.no = Math.max(e.no ?? 0, nhip);
        if (e.t < ap) conLai.push(e);
        else this.sinhMePhu(e);
        continue;
      }
      if (e.t < TRUNG_NO) {
        conLai.push(e);
        continue;
      }
      const bay = e.loai === 'flyer';
      const huong = ngauNhien(0, Math.PI * 2);
      const v = bay ? ngauNhien(110, 130) : 0;
      const g: Ga = {
        id: this.id++, loai: e.loai, x: e.x, y: e.y, h: 0, h0: bay ? ngauNhien(200, 300) : 0,
        vx: Math.cos(huong) * v, vy: Math.sin(huong) * v, phase: Math.random() * 6, doiHuong: 0,
        chet: false, tChet: 0, lat: Math.cos(huong) < 0, hp: HP_GA, nhay: 0,
      };
      giuTrongMap(g, leCuaGa(g), false, this.vungTrung(e));
      this.ga.push(g);
      this.vetGa({ id: this.id++, x: g.x, y: g.y, t: 0, loai: 'bui' });
    }
    this.trungDe = conLai;
  }

  private sinhTuong(): void {
    const lan = this.soLanTuong++;
    this.lanTuong = lan;
    const co = this.nguoi.filter((n) => !n.vang);
    const mx = co.reduce((t, n) => t + n.x, 0) / co.length;
    const my = co.reduce((t, n) => t + n.y, 0) / co.length;
    let x = MAP / 2;
    let y = MAP / 2;
    if (lan === 0 && this.viTriVua) {
      // Lần đầu: ở chỗ đã chốt lúc vào ván (xa góc nhân vật xuất phát nhất)
      x = this.viTriVua.x;
      y = this.viTriVua.y;
    } else if (lan === 0) {
      // Lần đầu: xuất hiện ở chỗ ngẫu nhiên trên map, cách cả hai nhân vật ít nhất 2000
      for (let i = 0; i < 30; i++) {
        x = ngauNhien(600, MAP - 600);
        y = ngauNhien(600, MAP - 600);
        if (co.every((n) => hyp(n.x - x, n.y - y) >= 2000)) break;
      }
    } else {
      // Hồi sinh: ở điểm xa nhất so với Mabu / Zinbu lúc hồi sinh (lớn nhất khoảng cách tới nhân vật gần nhất), dò lưới trên map
      const LE = 400 + TUONG;
      const BUOC = 24;
      let tot = -1;
      for (let i = 0; i <= BUOC; i++) {
        for (let j = 0; j <= BUOC; j++) {
          const cx = LE + ((MAP - 2 * LE) * i) / BUOC;
          const cy = LE + ((MAP - 2 * LE) * j) / BUOC;
          const d = Math.min(...co.map((n) => hyp(n.x - cx, n.y - cy)));
          if (d > tot) { tot = d; x = cx; y = cy; }
        }
      }
    }
    this.ga.push(this.taoTuong(x, y, x > mx, true));
    const chuTuong = lan === 0 ? '🐔 GÀ TƯỚNG XUẤT HIỆN!' : `🐔 GÀ TƯỚNG HỒI SINH LẦN ${lan}!`;
    // Chữ báo hiện ngay trên đầu nhân vật (luôn trên camera), không phải hiệu ứng tại chỗ gà
    if (this.vuonNgu) return;
    this.chu.push({ id: this.id++, x: mx, y: my - 330, text: chuTuong, mau: '#ff9f1a', t: 0 });
    this.rung = Math.max(this.rung, 0.4);
  }

  // Tạo một gà mẹ: goc = gà mẹ gốc (đẻ trứng, chỉ sống sót) hay gà mẹ phụ (nở từ trứng đỏ, đi đánh)
  private taoTuong(x: number, y: number, lat: boolean, goc: boolean, kieuPhu?: number): Ga {
    return {
      id: this.id++, loai: 'boss', x, y, h: 0, h0: 0, vx: 0, vy: 0, phase: 0, doiHuong: 0,
      chet: false, tChet: 0, lat, hp: goc ? HP_VUA : HP_GA, nhay: 0, de: 0,
      chieu: null, hoiLao: LAO_HOI, hoiBay: BAY_HOI, mau: null, conMau: 0, hoiMau: MAU_CHU_KY, luotMau: 0, dot: 0,
      goc, socola: 0,
      ...(goc ? {} : { daDe: true, choChieu: 1, kieuPhu, hoiLao: 3, hoiBay: 3 }),
    };
  }

  // Gọi gà con ra bảo vệ gà mẹ
  private goiGaCon(g: Ga): void {
    g.hoiGoi = GOI_HOI;
    g.dangGoi = GOI_HIEN;
    // Không vượt giới hạn gà con
    const dan = GOI_DAN.slice(0, this.choGaCon());
    dan.forEach((loai, i) => {
      const goc = (i / dan.length) * Math.PI * 2 + ngauNhien(0, 0.5);
      const bay = loai === 'flyer';
      const huong = ngauNhien(0, Math.PI * 2);
      const v = bay ? ngauNhien(110, 130) : 0;
      const c: Ga = {
        id: this.id++, loai, x: g.x + Math.cos(goc) * 170, y: g.y + Math.sin(goc) * 100, h: 0, h0: bay ? ngauNhien(200, 300) : 0,
        vx: Math.cos(huong) * v, vy: Math.sin(huong) * v, phase: Math.random() * 6, doiHuong: 0,
        chet: false, tChet: 0, lat: Math.cos(goc) < 0, hp: HP_GA, nhay: 0,
      };
      giuTrongMap(c, leCuaGa(c));
      this.ga.push(c);
      this.vetGa({ id: this.id++, x: c.x, y: c.y, t: 0, loai: 'chay', co: 0.6 });
    });
    this.rung = Math.max(this.rung, 0.2);
  }

  // Gà mẹ gốc đẻ một quả trứng đỏ đặc biệt; mỗi lần chỉ có một quả đang ấp của gà mẹ này
  private deTrungDb(boss: { id: number; x: number; y: number }): void {
    if (this.trungDe.some((e) => e.db && e.me === boss.id)) return;
    // Đủ ME_PHU_TOI_DA tướng gà (tính cả trứng đỏ đang ấp) thì không đẻ trứng đỏ
    if (this.soMePhu + this.trungDe.filter((e) => e.db).length >= ME_PHU_TOI_DA) return;
    const v = { x: boss.x + ngauNhien(-140, 140), y: boss.y + ngauNhien(40, 150) };
    giuTrongMap(v, LE_TRUNG_DB, false, this.vungTrung(v));
    const { x, y } = v;
    this.trungDe.push({ id: this.id++, loai: 'hen', t: 0, x, y, db: true, no: 0, me: boss.id, ap: apTrungDb(this.soMePhu) });
  }

  // Trứng đỏ nở gà con ở nhịp k (0 → gà con thường, 1 → x2 to gấp đôi, 2 → x3, 3 → x4)
  private nuaGaDb(e: TrungGa, k: number): void {
    if (this.choGaCon() <= 0) return;
    const loai = (['hen', 'rooster', 'flyer'] as const)[Math.floor(Math.random() * 3)];
    const bay = loai === 'flyer';
    const huong = ngauNhien(0, Math.PI * 2);
    const v = bay ? ngauNhien(110, 130) : 0;
    const suc = GA_DB_SUC[k];
    const g: Ga = {
      id: this.id++, loai, x: e.x + Math.cos(huong) * 120, y: e.y + Math.sin(huong) * 60, h: 0, h0: bay ? ngauNhien(200, 300) : 0,
      vx: Math.cos(huong) * v, vy: Math.sin(huong) * v, phase: Math.random() * 6, doiHuong: 0,
      chet: false, tChet: 0, lat: Math.cos(huong) < 0, hp: HP_GA * suc, nhay: 0, suc, to: GA_DB_TO[k], db: true,
    };
    giuTrongMap(g, leCuaGa(g), false, this.vungTrung(e));
    this.ga.push(g);
    this.vetGa({ id: this.id++, x: g.x, y: g.y, t: 0, loai: 'chay', co: 0.6 + 0.2 * k });
    if (k > 0) this.chuGa({ id: this.id++, x: g.x, y: g.y - 160, text: `GÀ CON x${suc}!`, mau: '#ff6a3c', t: 0 });
  }

  // Trứng đỏ nở ra gà mẹ phụ: đi đánh nhân vật thay gà mẹ gốc
  private sinhMePhu(e: TrungGa): void {
    if (this.soMePhu >= ME_PHU_TOI_DA) return;
    const g = this.taoTuong(e.x, e.y, Math.random() < 0.5, false, this.demPhu++ % KIEU_PHU);
    giuTrongMap(g, LE_TUONG, false, this.vungTrung(e));
    this.ga.push(g);
    this.rung = Math.max(this.rung, 0.3);
  }

  // Thanh socola gần nhất trong tầm ngửi TAM_NGUI_TAO của gà g; khongGioiHan: tìm khắp vườn, kể cả táo đỏ / xanh (tướng gà khi đã đủ ME_PHU_TOI_DA)
  private socolaGan(g: Ga, khongGioiHan = false): VatPham | null {
    let kq: VatPham | null = null;
    let xa = khongGioiHan ? Infinity : TAM_NGUI_TAO;
    for (const v of this.vatPham) {
      if (v.loai === 'socola' ? !this.quaiThaySoc(v) : !(khongGioiHan && ((v.loai ?? 'do') === 'do' || v.loai === 'xanh'))) continue;
      if (khongGioiHan && !trongVuon(v.x, v.y)) continue;
      const d = hyp(v.x - g.x, v.y - g.y);
      if (d < xa) { xa = d; kq = v; }
    }
    return kq;
  }

  // Vua gà dưới TRON_MAU máu: chỉ chạy trốn nhân vật gần nhất (trong TAM_NHIN_TUONG), mỗi mạng 1 lần chạy trốn nhanh. Trả về true nếu đã điều khiển.
  private tronNhanh(g: Ga, dt: number): boolean {
    if (g.hp >= hpToiDa(g) * TRON_MAU) {
      g.tron = 0;
      return false;
    }
    if (g.tron) {
      // Hướng chạy chưa có (bằng 0: vận tốc 0 thì quãng chạy không bao giờ giảm, kẹt mãi trong lúc bất tử) thì tính lại
      if (!(g.tronX || g.tronY)) {
        const h = this.huongTron(g);
        g.tronX = h.x;
        g.tronY = h.y;
      }
      g.vx = (g.tronX ?? 0) * TOC_TRON * TRON_TOC;
      g.vy = (g.tronY ?? 0) * TOC_TRON * TRON_TOC;
      g.lat = g.vx < 0;
      return true;
    }
    let muc: NguoiChoi | null = null;
    let gan = TAM_NHIN_TUONG;
    for (const n of this.nguoi) {
      if (this.khuat(n)) continue;
      const d = hyp(n.x - g.x, n.y - g.y);
      if (d < gan) { gan = d; muc = n; }
    }
    if (!muc) return false;
    // Hướng chạy: tránh tường / góc vườn (huongTron()), giữ hướng cũ tới nhịp đổi tiếp cho khỏi giật
    g.doiHuong -= dt;
    // Mới vào chạy trốn (hướng chưa có, ví dụ đang đi vòng canh trứng đỏ) thì tính hướng ngay, không chờ nhịp đổi hướng
    if (g.doiHuong <= 0 || !(g.vx || g.vy) || !(g.tronX || g.tronY)) {
      g.doiHuong = 0.3;
      const h = this.huongTron(g);
      g.tronX = h.x;
      g.tronY = h.y;
    }
    const ux = g.tronX ?? 0;
    const uy = g.tronY ?? 0;
    let toc = TOC_TRON;
    if ((g.daTron ?? 0) < TRON_LAN && this.gaTrenCam(g)) {
      // Trốn chạy nhanh (tối đa TRON_LAN lần): khoá hướng ra xa nhân vật gần nhất, bất tử trong lúc chạy
      g.daTron = (g.daTron ?? 0) + 1;
      g.tron = TRON_QUANG;
      const h = this.huongTron(g);
      g.tronX = h.x;
      g.tronY = h.y;
      toc *= TRON_TOC;
    }
    g.vx = (g.tronX ?? ux) * toc;
    g.vy = (g.tronY ?? uy) * toc;
    g.lat = g.vx < 0;
    return true;
  }

  // Hướng chạy trốn của vua gà: thử TRON_HUONG hướng, điểm tới (nhìn trước TRON_NHIN, kẹp trong vùng như lúc đi thật) càng xa
  // nhân vật gần nhất càng tốt ⇒ bị dồn vào tường / góc vườn thì chạy dọc tường thoát ra, không ghì mãi vào góc
  private huongTron(g: Ga): { x: number; y: number } {
    const ds = this.nguoi.filter((n) => !n.vang && !this.khuat(n));
    const le = leCuaGa(g);
    const vung = this.vungGa(g);
    let tot = -Infinity, hx = 1, hy = 0;
    for (let i = 0; i < TRON_HUONG; i++) {
      const a = (i / TRON_HUONG) * Math.PI * 2;
      const o = { x: g.x + Math.cos(a) * TRON_NHIN, y: g.y + Math.sin(a) * TRON_NHIN };
      giuTrongMap(o, le, false, vung);
      let gan = Infinity;
      for (const n of ds) gan = Math.min(gan, hyp(n.x - o.x, n.y - o.y));
      const di = hyp(o.x - g.x, o.y - g.y);
      const diem = gan + di * 0.3;
      if (diem > tot && di > 1) { tot = diem; hx = (o.x - g.x) / di; hy = (o.y - g.y) / di; }
    }
    return { x: hx, y: hy };
  }

  // Vua gà: máu dưới TRON_MAU thì chạy trốn (tronNhanh()); còn khoẻ mà thấy nhân vật trong TAM_NHIN_TUONG thì đuổi tới mổ / đá;
  // không ai gần thì canh trứng đỏ đang ấp, đi ăn socola hoặc đi loanh quanh
  private dieuTuongGoc(g: Ga, dt: number): void {
    if (this.tronNhanh(g, dt)) return;
    // Còn khoẻ: thấy nhân vật trong TAM_NHIN_TUONG thì đuổi tới sát rồi mổ / đá (gaDanhNguoi()); phút 15 (truy sát) nhận người ở mọi nơi
    // (xa thì gaBayTruy() bay tới), vừa đuổi vừa đẻ trứng
    let muc: NguoiChoi | null = null;
    let gan = this.gaTruy ? Infinity : TAM_NHIN_TUONG;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n)) continue;
      const d = hyp(n.x - g.x, n.y - g.y);
      if (d < gan) { gan = d; muc = n; }
    }
    if (muc && !this.dayPhu && !this.gaTruy && gan > VUA_NE_GAN) {
      // Chưa đẻ đủ tướng gà: lánh xa nhân vật để còn đẻ, không đuổi đánh (gần trong VUA_NE_GAN mới quay lại đánh)
      g.doiHuong -= dt;
      if (g.doiHuong <= 0 || !(g.vx || g.vy)) {
        g.doiHuong = 0.3;
        const h = this.huongTron(g);
        g.vx = h.x * TOC_DO_TUONG * VUA_DUOI_TOC;
        g.vy = h.y * TOC_DO_TUONG * VUA_DUOI_TOC;
      }
      g.lat = g.vx < 0;
      return;
    }
    if (muc) {
      const d = gan || 1;
      const v = d > CHAM_GA.boss * (g.to ?? 1) * 0.7 ? TOC_DO_TUONG * VUA_DUOI_TOC : 0;
      g.vx = ((muc.x - g.x) / d) * v;
      g.vy = ((muc.y - g.y) / d) * v;
      g.lat = muc.x < g.x;
      g.doiHuong = 0;
      return;
    }
    const e = this.trungDe.find((t) => t.db && t.me === g.id);
    if (e) {
      const d = hyp(e.x - g.x, e.y - g.y);
      if (d > TRUNG_DB_BAO_VE) {
        g.vx = ((e.x - g.x) / d) * TOC_DO_TUONG * 4;
        g.vy = ((e.y - g.y) / d) * TOC_DO_TUONG * 4;
        g.doiHuong = 0;
      } else {
        // Đi vòng quanh quả trứng, cách xa một chút (trong TRUNG_DB_BAO_VE)
        g.doiHuong -= dt;
        if (g.doiHuong <= 0) {
          g.doiHuong = ngauNhien(1, 2.5);
          const goc = ngauNhien(0, Math.PI * 2);
          const v = Math.random() < 0.1 ? 0 : TOC_DO_TUONG * 3;
          g.vx = Math.cos(goc) * v;
          g.vy = Math.sin(goc) * v;
        }
      }
      if (g.vx) g.lat = g.vx < 0;
      return;
    }
    // Không có nhân vật nào gần mà có socola trong tầm ngửi thì đi ăn
    const soc = this.socolaGan(g);
    if (soc) {
      const d = hyp(soc.x - g.x, soc.y - g.y) || 1;
      g.vx = ((soc.x - g.x) / d) * TOC_DO_TUONG * 3;
      g.vy = ((soc.y - g.y) / d) * TOC_DO_TUONG * 3;
      g.lat = g.vx < 0;
      return;
    }
    g.doiHuong -= dt;
    if (g.doiHuong <= 0) {
      g.doiHuong = ngauNhien(2, 5);
      const goc = ngauNhien(0, Math.PI * 2);
      const v = Math.random() < 0.25 ? 0 : TOC_DO_TUONG * 0.6;
      g.vx = Math.cos(goc) * v;
      g.vy = Math.sin(goc) * v;
    }
  }

  // Gà con: có nhân vật trong tầm ngửi (TAM_NGUI_NV) thì đuổi theo nhân vật gần nhất; táo đỏ trong tầm ngửi thì đi ăn. Trả về true nếu đang lao.
  private gaLao(g: Ga, dt: number): boolean {
    let muc: { x: number; y: number } | null = null;
    let gan = TAM_NGUI_NV;
    // Đã đủ GA_CON_TOI_DA gà con: tìm Mabu / Zinbu (đang ở trong vườn) và táo đỏ / socola khắp vườn
    const day = this.dayCon;
    // Phút 15 (truy sát): nhận Mabu / Zinbu / Super Bư ở bất kỳ đâu, không bị táo / socola kéo đi
    const truy = this.gaTruy;
    for (const n of this.nguoi) {
      if (this.khuat(n)) continue;
      const d = hyp(n.x - g.x, n.y - g.y);
      if (d < gan || ((truy || (day && trongVuon(n.x, n.y))) && (!muc || d < gan))) { gan = d; muc = n; }
    }
    // Nhân vật chưa vào tầm đánh (TAM_LAO) mà có táo (đỏ hoặc xanh) trong tầm ngửi TAM_NGUI_TAO thì đi tới táo trước
    if (!muc || (gan > TAM_LAO && !truy)) {
      let xa = day ? Infinity : TAM_NGUI_TAO;
      for (const v of this.vatPham) {
        if (v.loai === 'ngoc') continue;
        if (day && !trongVuon(v.x, v.y)) continue;
        const d = hyp(v.x - g.x, v.y - g.y);
        if (d < xa) { xa = d; muc = v; }
      }
    }
    const laNguoi = !!muc && 'mana' in muc;
    // Gà đen không còn nhào vào nhân vật: thoát chế độ nhào thì trở lại tốc độ bay thường
    if (g.nhao && !laNguoi) {
      g.nhao = null;
      const a = ngauNhien(0, Math.PI * 2);
      const v = ngauNhien(110, 130);
      g.vx = Math.cos(a) * v;
      g.vy = Math.sin(a) * v;
    }
    if (!muc) return false;
    if (g.loai === 'flyer' && laNguoi) {
      // Nhào chỉ dùng trên camera (đang báo hiệu / nhào / nghỉ thì làm nốt); ngoài camera chỉ bay thẳng tới nhân vật với tốc độ bay thường
      if (this.gaTrenCam(g) || (g.nhao && g.nhao.pha !== 'vong')) {
        this.denNhao(g, muc as NguoiChoi, dt);
        return true;
      }
      if (g.nhao) {
        g.nhao = null;
        const v = ngauNhien(110, 130);
        g.vx = v;
        g.vy = 0;
      }
    }
    let tx = muc.x;
    let ty = muc.y;
    if (laNguoi && g.loai === 'hen') {
      // Gà trắng đi thành đàn: lao vào thì tản ra vây quanh nhân vật, mỗi con một hướng
      const goc = g.id * 2.399;
      tx += Math.cos(goc) * HEN_VAY;
      ty += Math.sin(goc) * HEN_VAY * EP_GA;
    }
    const dx = tx - g.x;
    const dy = ty - g.y;
    const d = hyp(dx, dy) || 1;
    // Gà đỏ lao DO_CHAY giây rồi khựng DO_KHUNG giây (thở dốc, nhận thêm sát thương)
    if (g.loai === 'rooster' && laNguoi && ((g.kiet ?? 0) > 0 || this.gaTrenCam(g))) {
      g.kiet = Math.max(0, (g.kiet ?? 0) - dt);
      if (g.kiet > 0) {
        g.vx = g.vy = 0;
        g.doiHuong = 0;
        return true;
      }
      g.chayDo = (g.chayDo ?? ngauNhien(0, DO_CHAY)) + dt;
      if (g.chayDo >= DO_CHAY && d > 120) {
        g.chayDo = 0;
        g.kiet = DO_KHUNG;
        g.vx = g.vy = 0;
        return true;
      }
    }
    const v = g.loai === 'flyer' ? hyp(g.vx, g.vy) || 150 : d > 40 ? TOC_DO_LAO[g.loai] : 0;
    g.vx = (dx / d) * v;
    g.vy = (dy / d) * v;
    g.doiHuong = 0;
    return true;
  }

  // Gà đen: bay vòng quanh nhân vật DEN_VONG_T giây → báo hiệu DEN_BAO giây (vệt đỏ) → nhào thẳng (không đổi hướng) → nghỉ DEN_NGHI giây
  private denNhao(g: Ga, n: NguoiChoi, dt: number): void {
    const nh = (g.nhao ??= { pha: 'vong', t: ngauNhien(0, 1.5), ux: 0, uy: 0, quang: 0, ang: Math.atan2(g.y - n.y, g.x - n.x), huong: Math.random() < 0.5 ? 1 : -1, vong: ngauNhien(DEN_VONG_T * 0.8, DEN_VONG_T * 1.4) });
    nh.t += dt;
    g.doiHuong = 0;
    const dx = n.x - g.x;
    const dy = n.y - g.y;
    const d = hyp(dx, dy) || 1;
    if (nh.pha === 'vong') {
      let tx = n.x;
      let ty = n.y;
      if (d <= DEN_VONG_BK * 1.6) {
        nh.ang += (nh.huong * DEN_VONG_TOC / DEN_VONG_BK) * dt;
        tx += Math.cos(nh.ang) * DEN_VONG_BK;
        ty += Math.sin(nh.ang) * DEN_VONG_BK * EP_GA;
      }
      const ex = tx - g.x;
      const ey = ty - g.y;
      const e = hyp(ex, ey) || 1;
      const v = Math.min(DEN_VONG_TOC * (d > DEN_VONG_BK * 1.6 ? 2 : 1), e * 4) / HE_SO_TOC_GA;
      g.vx = (ex / e) * v;
      g.vy = (ey / e) * v;
      if (nh.t >= nh.vong && d <= DEN_VONG_BK * 1.6) { nh.pha = 'bao'; nh.t = 0; }
    } else if (nh.pha === 'bao') {
      g.vx = g.vy = 0;
      nh.ux = dx / d;
      nh.uy = dy / d;
      nh.quang = d + DEN_NHAO_THEM;
      g.lat = nh.ux < 0;
      if (nh.t >= DEN_BAO) { nh.pha = 'lao'; nh.t = 0; }
    } else if (nh.pha === 'lao') {
      g.vx = (nh.ux * DEN_NHAO_TOC) / HE_SO_TOC_GA;
      g.vy = (nh.uy * DEN_NHAO_TOC) / HE_SO_TOC_GA;
      nh.quang -= DEN_NHAO_TOC * dt;
      if (nh.quang <= 0) { nh.pha = 'nghi'; nh.t = 0; }
    } else {
      g.vx = g.vy = 0;
      if (nh.t >= DEN_NGHI) {
        nh.pha = 'vong';
        nh.t = 0;
        nh.vong = ngauNhien(DEN_VONG_T * 0.8, DEN_VONG_T * 1.4);
        nh.ang = Math.atan2(g.y - n.y, g.x - n.x);
      }
    }
  }

  // Đồng hồ hồi chiêu Lao / Bay, màu đang đổi và đốt cháy của gà tướng
  private capNhatChieuTuong(g: Ga, dt: number): void {
    g.hoiLao = Math.max(0, (g.hoiLao ?? 0) - dt);
    g.hoiBay = Math.max(0, (g.hoiBay ?? 0) - dt);
    g.nghiChung = Math.max(0, (g.nghiChung ?? 0) - dt);
    g.soHo = Math.max(0, (g.soHo ?? 0) - dt);
    // Ngoài camera: không dùng chiêu / hiệu ứng nào (màu, thế phòng thủ, đốt cháy); đang bật thì tắt luôn. Đồng hồ hồi vẫn chạy để vào camera là dùng được
    if (!this.gaTrenCam(g)) {
      g.hoiThe = Math.max(0, (g.hoiThe ?? THE_CHU_KY) - dt);
      g.hoiMau = Math.max(0, (g.hoiMau ?? MAU_CHU_KY) - dt);
      if (g.mau) { g.mau = null; g.conMau = 0; }
      g.the = 0;
      return;
    }
    if (g.mau) {
      g.conMau = (g.conMau ?? 0) - dt;
      if (g.conMau <= 0) {
        g.mau = null;
        g.nghiChung = hoiChieu(g, CHIEU_NGHI_CHUNG);
      }
    }
    // Thế phòng thủ: cứ THE_CHU_KY giây vào thế THE_KEO_DAI giây (không vào khi đang sơ hở, đang Lao / Bay hoặc đổi màu)
    g.the = Math.max(0, (g.the ?? 0) - dt);
    g.hoiThe = (g.hoiThe ?? THE_CHU_KY) - dt;
    if ((g.soHo ?? 0) > 0) g.the = 0;
    else if (g.hoiThe <= 0 && !g.chieu && !g.mau) {
      g.hoiThe = hoiChieu(g, THE_CHU_KY);
      g.the = THE_KEO_DAI;
    }
    g.hoiMau = Math.max(0, (g.hoiMau ?? MAU_CHU_KY) - dt);
    // Màu chỉ bật khi đến lượt, không đang Lao / Bay, không đang đổi màu khác và đã nghỉ đủ; chưa bật được thì chờ. Gà mẹ phụ chuyên Lao / Bay không có màu.
    const dsMau = dsMauCua(g);
    if (dsMau.length && g.hoiMau <= 0 && !g.mau && !g.chieu && g.daDe && (g.choChieu ?? 0) <= 0 && (g.nghiChung ?? 0) <= 0) {
      g.hoiMau = chuKyMau(g, dsMau);
      g.mau = dsMau[(g.luotMau ?? 0) % dsMau.length];
      g.luotMau = (g.luotMau ?? 0) + 1;
      g.conMau = MAU_KEO_DAI;
      g.dot = 0;
    }
    if (g.mau !== 'do') return;
    g.dot = (g.dot ?? 0) - dt;
    if (g.dot > 0) return;
    g.dot = DOT_NHIP;
    for (const n of this.nguoi) {
      if (this.khuat(n) || n.nv.khoa) continue;
      const dx = (n.x - g.x) / DOT_BAN_KINH;
      const dy = (n.y - g.y) / (DOT_BAN_KINH * EP_GA);
      if (dx * dx + dy * dy < 1) this.nhanSatThuong(n, (DOT_SAT + (g.satThem ?? 0)) * (g.goc ? 1 : GA_MANH_SAT) * DOT_NHIP, true, '#ff8a3c');
    }
  }

  // Độ cao của gà tướng: chiêu Bay nâng lên lúc báo hiệu, giữ độ cao khi bay, hạ xuống khi nghỉ
  private doCaoTuong(g: Ga): number {
    const c = g.chieu;
    if (!c || c.loai !== 'bay') return 0;
    const k = c.pha === 'bao' ? c.t / CHIEU_BAO : c.pha === 'chay' ? 1 : 1 - c.t / CHIEU_NGHI;
    return BAY_DO_CAO * kep(k, 0, 1) + (c.pha === 'chay' ? Math.sin(g.phase * 10) * 12 : 0);
  }

  private nghiChieu(g: Ga, c: ChieuTuong): void {
    c.pha = 'nghi';
    c.t = 0;
    g.vx = g.vy = 0;
    // Mệt sau khi lao / bay: lộ sơ hở, không né được đòn nào trong SO_HO giây
    g.soHo = SO_HO;
  }

  // Chọn chiêu lao / bay khi thấy mục tiêu đủ xa; bắt đầu từ pha báo hiệu. Trả về true nếu đã bắt đầu.
  private batDauChieu(g: Ga, muc: NguoiChoi, d: number): boolean {
    if (!this.gaTrenCam(g) || !g.daDe || (g.choChieu ?? 0) > 0 || (g.nghiChung ?? 0) > 0 || g.mau || (dsMauCua(g).length && (g.hoiMau ?? 1) <= 0)) return false;
    const sanLao = duocLao(g) && (g.hoiLao ?? 0) <= 0;
    const sanBay = duocBay(g) && (g.hoiBay ?? 0) <= 0;
    let loai: 'lao' | 'bay' | null = null;
    if (sanBay && d > CHIEU_XA) loai = 'bay';
    else if (sanLao && d > CHIEU_TOI_THIEU) loai = 'lao';
    else if (sanBay && d > CHIEU_TOI_THIEU) loai = 'bay';
    if (!loai) return false;
    g.chieu = { loai, pha: 'bao', t: 0, ux: 0, uy: 0, quang: 0, trung: [false, false] };
    if (loai === 'lao') g.hoiLao = hoiLaoCua(g);
    else g.hoiBay = hoiBayCua(g);
    g.vx = g.vy = 0;
    g.lat = muc.x < g.x;
    g.doiHuong = 0;
    return true;
  }

  // Lao / bay: báo hiệu → khoá mục tiêu rồi chạy thẳng (không đổi hướng) → nghỉ
  private chayChieu(g: Ga, c: ChieuTuong, dt: number): void {
    c.t += dt;
    if (c.pha === 'bao') {
      g.vx = g.vy = 0;
      let muc: NguoiChoi | null = null;
      let gan = Infinity;
      for (const n of this.nguoi) {
        if (this.khuat(n)) continue;
        const d = hyp(n.x - g.x, n.y - g.y);
        if (d < gan) { gan = d; muc = n; }
      }
      if (!muc) {
        g.chieu = null;
        return;
      }
      // Trong lúc báo hiệu vệt đỏ bám theo mục tiêu; hết báo hiệu thì khoá hướng và phóng
      c.ux = (muc.x - g.x) / (gan || 1);
      c.uy = (muc.y - g.y) / (gan || 1);
      c.quang = Math.min(gan + CHIEU_QUANG_THEM, CHIEU_QUANG_TOI_DA);
      g.lat = c.ux < 0;
      if (c.t < CHIEU_BAO) return;
      c.pha = 'chay';
      c.t = 0;
      return;
    }
    if (c.pha === 'chay') {
      // Tốc độ thật (px/s); vx, vy tính theo tốc độ gốc nên chia HE_SO_TOC_GA để áp lại ở capNhatGa()
      const thuc = c.loai === 'lao' ? TOC_LAO_THAT : TOC_BAY_THAT;
      g.vx = (c.ux * thuc) / HE_SO_TOC_GA;
      g.vy = (c.uy * thuc) / HE_SO_TOC_GA;
      c.quang -= thuc * dt;
      this.chamChieu(g, c);
      if (c.quang <= 0) this.nghiChieu(g, c);
      return;
    }
    g.vx = g.vy = 0;
    if (c.t >= CHIEU_NGHI) {
      g.chieu = null;
      g.nghiChung = hoiChieu(g, CHIEU_NGHI_CHUNG);
    }
  }

  // Đang lao / bay mà chạm nhân vật thì gây sát thương gấp LAO_SAT / BAY_SAT (mỗi nhân vật một lần mỗi đợt), nhân vật vẫn né được
  private chamChieu(g: Ga, c: ChieuTuong): void {
    this.nguoi.forEach((n, p) => {
      if (c.trung[p] || this.khuat(n) || n.nv.khoa) return;
      if (hyp(n.x - g.x, n.y - g.y) >= CHAM_GA.boss) return;
      c.trung[p] = true;
      this.nhanSatThuong(n, satGa(g) * (c.loai === 'lao' ? LAO_SAT : BAY_SAT));
    });
  }

  /** Chọn VAY_TOI_DA tướng gà gần nhân vật (còn thấy được) nhất được phép đuổi / vây đánh; con đang Lao / Bay giữ nguyên chỗ */
  private chonVay(dt: number): void {
    this.henVay -= dt;
    if (this.henVay > 0) return;
    this.henVay = VAY_NHIP;
    const ds: { id: number; d: number }[] = [];
    for (const g of this.ga) {
      if (g.chet || g.loai !== 'boss' || g.goc) continue;
      let d = Infinity;
      for (const n of this.nguoi) if (!this.khuat(n)) d = Math.min(d, hyp(n.x - g.x, n.y - g.y));
      ds.push({ id: g.id, d: g.chieu ? -1 : d });
    }
    ds.sort((a, b) => a.d - b.d);
    this.vay = new Set(ds.slice(0, VAY_TOI_DA).map((x) => x.id));
  }

  private dieuTuong(g: Ga, dt: number): void {
    if (g.chieu) {
      this.chayChieu(g, g.chieu, dt);
      return;
    }
    // Ngoài nhóm vây: không đuổi, nhân vật lại gần (trong VAY_TRANH) thì lùi ra xa, không thì lang thang
    // Phút 15 (truy sát): mọi tướng gà đều đuổi đánh, không giới hạn nhóm vây
    if (!this.vay.has(g.id) && !this.gaTruy) {
      let gan = VAY_TRANH;
      let muc: NguoiChoi | null = null;
      for (const n of this.nguoi) {
        if (this.khuat(n)) continue;
        const d = hyp(n.x - g.x, n.y - g.y);
        if (d < gan) { gan = d; muc = n; }
      }
      if (muc) {
        const d = gan || 1;
        g.vx = ((g.x - muc.x) / d) * TOC_DO_TUONG * VAY_LUI_TOC;
        g.vy = ((g.y - muc.y) / d) * TOC_DO_TUONG * VAY_LUI_TOC;
        g.lat = g.vx < 0;
        g.doiHuong = 0;
        return;
      }
      g.doiHuong -= dt;
      if (g.doiHuong <= 0) {
        g.doiHuong = ngauNhien(2, 5);
        const goc = ngauNhien(0, Math.PI * 2);
        const v = Math.random() < 0.25 ? 0 : TOC_DO_TUONG * 0.6;
        g.vx = Math.cos(goc) * v;
        g.vy = Math.sin(goc) * v;
      }
      return;
    }
    // Thấy nhân vật trong tầm nhìn gấp 3 thì đuổi người gần nhất, không thì đi loanh quanh
    // Đã đủ ME_PHU_TOI_DA tướng gà: tìm Mabu / Zinbu khắp vườn và đi ăn táo đỏ / socola khắp vườn
    let muc: NguoiChoi | null = null;
    let gan = TAM_NHIN_TUONG;
    for (const n of this.nguoi) {
      if (this.khuat(n)) continue;
      const d = hyp(n.x - g.x, n.y - g.y);
      if (d < gan || ((this.gaTruy || (this.dayPhu && trongVuon(n.x, n.y))) && (!muc || d < gan))) { gan = d; muc = n; }
    }
    // Nhân vật chưa vào tầm đánh mà có socola trong tầm ngửi thì đi ăn socola trước (phút 15 truy sát thì không)
    const soc = this.socolaGan(g, this.dayPhu);
    if (soc && (!muc || (gan > TAM_LAO && !this.gaTruy))) {
      const d = hyp(soc.x - g.x, soc.y - g.y) || 1;
      g.vx = ((soc.x - g.x) / d) * TOC_DO_TUONG * 2;
      g.vy = ((soc.y - g.y) / d) * TOC_DO_TUONG * 2;
      g.lat = g.vx < 0;
      g.doiHuong = 0;
      return;
    }
    if (muc) {
      if (this.batDauChieu(g, muc, gan)) return;
      const dx = muc.x - g.x;
      const dy = muc.y - g.y;
      const d = hyp(dx, dy) || 1;
      const v = d > 260 ? TOC_DO_TUONG * (1 + this.chang * 0.25) : 0;
      g.vx = (dx / d) * v;
      g.vy = (dy / d) * v;
      g.lat = dx < 0;
      g.doiHuong = 0;
      return;
    }
    g.doiHuong -= dt;
    if (g.doiHuong <= 0) {
      g.doiHuong = ngauNhien(2, 5);
      const goc = ngauNhien(0, Math.PI * 2);
      const v = Math.random() < 0.25 ? 0 : TOC_DO_TUONG * 0.6;
      g.vx = Math.cos(goc) * v;
      g.vy = Math.sin(goc) * v;
    }
  }

  // ─── Bắn & tính điểm ───

  // Biến mây: đếm giờ hiệu lực, hết thì biến lại và bắt đầu chờ hồi
  private capNhatMay(n: NguoiChoi, dt: number): void {
    const m = n.may;
    if (m.dang) {
      m.con -= dt;
      if (m.con <= 0) {
        m.dang = false;
        m.con = 0;
        m.hoi = MAY_HOI;
        n.nv.raMay();
      }
    } else if (m.hoi > 0) m.hoi = Math.max(0, m.hoi - dt);
  }

  private thieuMana(n: NguoiChoi): void {
    n.hoiChieu = 0.4;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: 'HẾT MANA!', mau: '#2fa8ff', t: 0 });
  }

  private vaoMay(n: NguoiChoi): boolean {
    if (n.may.dang || n.may.hoi > 0 || n.bay || n.nv.khoa || n.nv.laMay) return false;
    n.may.dang = true;
    n.may.con = MAY_THOI_GIAN;
    n.nv.vaoMay();
    return true;
  }

  // Mây quét qua: mọi con gà (kể cả gà bay) chạm vùng mây đều dính đòn
  private mayQuet(n: NguoiChoi, p: number): void {
    if (!n.may.dang) return;
    // Mỗi lần mây chạm một con là một đòn trong chuỗi combo của con đó
    this.donDang = DON_MOI;
    this.mayQuetDon(n, p);
    this.mayQuetDongDoi(n, p);
    this.donDang = null;
  }

  private mayQuetDon(n: NguoiChoi, p: number): void {
    const vpTruoc = this.vatPham.length;
    this.mayQuetDonQuai(n, p);
    // Socola do mây tạo ra: đánh dấu để SOCOLA_MAY_AN_T giây đầu chỉ Mabu / Zinbu thấy / ăn
    for (let i = vpTruoc; i < this.vatPham.length; i++) if (this.vatPham[i]!.loai === 'socola') this.vatPham[i]!.may = true;
  }

  /** Socola quái thấy / ăn được: socola do Biến mây tạo ra thì SOCOLA_MAY_AN_T giây đầu chỉ Mabu / Zinbu thấy, sau đó như thường */
  private quaiThaySoc(v: VatPham): boolean {
    return !(v.may && v.t < SOCOLA_MAY_AN_T);
  }

  private mayQuetDonQuai(n: NguoiChoi, p: number): void {
    for (const g of this.ga) {
      if (g.chet) continue;
      const boss = g.loai === 'boss';
      const rx = MAY_RX + (boss ? MAY_NHAN_TUONG.x : 0);
      const ry = MAY_RY + (boss ? MAY_NHAN_TUONG.y : 0);
      if (((g.x - n.x) / rx) ** 2 + ((g.y - (n.y - MAY_NANG)) / ry) ** 2 >= 1) continue;
      if (boss) {
        if ((g.chamMay ?? 0) > this.t) continue;
        g.chamMay = this.t + MAY_NHIP;
      }
      this.vet.push({ id: this.id++, x: g.x, y: this.tamGa(g).y, t: 0, loai: 'no' });
      // Gà mẹ đang là socola (Zinbu) mà dính mây (Mabu): chỉ combo được MỘT lần mỗi lần hoá socola, mất luôn 30% máu tối đa, từ 30% trở xuống thì chết luôn; các nhịp mây sau đó tính như thường
      // Mây hạ chết quái nào thì quái đó biến thành thanh socola (gà con: tham số soc của trungGa; gà mẹ: xacSocolaTuong)
      const truoc = g.hp;
      const soc = Math.random() < MAY_SOCOLA_TI_LE;
      if (boss && (g.socola ?? 0) > 0 && !g.comboSoc) {
        g.comboSoc = true;
        this.comboSocolaMay(g, p);
      } else this.trungGa(g, p, SAT_MAY, undefined, !boss && soc);
      if (boss && soc) this.xacSocolaTuong(g, truoc);
    }
    for (const c of this.cell) {
      if (c.chet || (c.chamMay ?? 0) > this.t) continue;
      const tam = this.tamCell(c);
      if (((tam.x - n.x) / (MAY_RX + 40)) ** 2 + ((tam.y - (n.y - MAY_NANG)) / (MAY_RY + 40)) ** 2 >= 1) continue;
      c.chamMay = this.t + MAY_NHIP;
      this.vet.push({ id: this.id++, x: c.x, y: tam.y, t: 0, loai: 'no' });
      // Cell bạo nộ đang là socola (Zinbu) mà dính mây (Mabu): combo MỘT lần mỗi lần hoá socola, mất luôn 30% máu tối đa, xuyên giáp
      if ((c.socola ?? 0) > 0 && !c.comboSoc) {
        c.comboSoc = true;
        this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 160, text: '💥 COMBO SOCOLA + MÂY!', mau: '#ff9f1a', t: 0 });
        this.rungMan(0.3, 12);
        this.dungKhung(0.12);
        this.trungCell(c, p, Math.round(cellHpMax(c) * CELL_SOCOLA_MAY), true, Math.random() < MAY_SOCOLA_TI_LE);
        continue;
      }
      this.trungCell(c, p, SAT_MAY, false, Math.random() < MAY_SOCOLA_TI_LE);
    }
    for (const c of this.conGia) {
      if (c.chet !== undefined || (c.chamMay ?? 0) > this.t) continue;
      if (((c.x - n.x) / (MAY_RX + 60)) ** 2 + ((c.y - GY_SAO_TAM - (n.y - MAY_NANG)) / (MAY_RY + 60)) ** 2 >= 1) continue;
      c.chamMay = this.t + MAY_NHIP;
      this.trungConGia(c, p, SAT_MAY);
    }
    this.gyMoiThan(() => {
      const gy = this.ginyu;
      if (gy.chet || (gy.chamMay ?? 0) > this.t) return;
      const tam = this.tamGy();
      if (((tam.x - n.x) / (MAY_RX + 60)) ** 2 + ((tam.y - (n.y - MAY_NANG)) / (MAY_RY + 60)) ** 2 < 1) {
        gy.chamMay = this.t + MAY_NHIP;
        this.vet.push({ id: this.id++, x: gy.x, y: tam.y, t: 0, loai: 'no' });
        this.trungGy(p, SAT_MAY);
      }
    });
    this.fzMoiThan(() => {
    const fz = this.frieza;
    if (!fz.chet && (fz.chamMay ?? 0) <= this.t) {
      const tam = this.tamFz();
      if (((tam.x - n.x) / (MAY_RX + 60)) ** 2 + ((tam.y - (n.y - MAY_NANG)) / (MAY_RY + 60)) ** 2 < 1) {
        fz.chamMay = this.t + MAY_NHIP;
        // Frieza bị mây hạ: xác biến hẳn thành thanh socola (vẫn rơi ngọc 5 sao); Frieza triệu hồi chỉ tan đi
        const hon = !!this.trieuFz;
        this.trungFz(p, SAT_MAY);
        if (fz.chet && !hon && Math.random() < MAY_SOCOLA_TI_LE) {
          const v = { x: fz.x + 120, y: fz.y };
          giuTrongMap(v, LE_VP);
          this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'socola', luong: Math.max(1, Math.round(FZ_HP * CELL_AN_TI_LE)), hpGa: FZ_HP, sucNv: CELL_AN_SUC_NV });
          fz.tChet = FZ_CHET_T;
          this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 60, text: '🍫 HOÁ SOCOLA!', mau: '#c98a4b', t: 0 });
        }
      }
    }
    });
  }

  private comboSocolaMay(g: Ga, p: number): void {
    const t = this.tamGa(g);
    const nguong = hpToiDa(g) * SOCOLA_MAY_MAT;
    g.hp = g.hp <= nguong ? 0 : g.hp - nguong;
    this.vet.push({ id: this.id++, x: g.x, y: t.y, t: 0, loai: 'chay', co: 1.1 });
    this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 90, text: g.hp > 0 ? '🍫☁ -30%!' : '🍫☁ NGHIỀN NÁT!', mau: '#c98a4b', t: 0 });
    this.trungTuong(g, p);
  }

  // Nhóm Đấm: 1 viên · Đá: 2 viên tản (cả hai miễn phí, trúng thì hồi mana) · Chiêu đặc biệt: 1 chưởng xuyên rồi nổ (MANA_CHUONG) · nhóm 3: Biến mây / socola (MANA_DAC_BIET).
  private ban(p: number, x: number, y: number): void {
    const n = this.nguoi[p];
    // Trong mê cung bom chỉ có bom (mcNem / mcKichNo), không có đòn thường
    if (this.oMeCung(p) || this.biDung(p)) return;
    if (n.hoiChieu > 0 || n.nv.khoa || n.het || this.trongCau(p) || this.trongPt(p) || this.biNhap(p)) return;
    // Trên máy bay: không đấm / đá, không biến mây; bắn chưởng (Chiêu đặc biệt / socola) thì máy bay nổ
    const tren = this.trongMb(p);
    const nhom = n.nv.nhom;
    // Nhóm 3: Mabu biến mây, Zinbu biến socola
    const nhomMay = !!n.nv.sp.nhomDon[nhom]?.may;
    // Super Bư: nhóm 3 là chiêu Bóng ma (bắn con ma nổ to, hồi bằng hoiSoc như socola)
    const ma = nhom === NHOM_MAY && !!n.nv.sp.nhomDon[nhom]?.ma;
    const soc = nhom === NHOM_MAY && !nhomMay && !ma;
    const chieu = nhom === 2 || soc || ma;
    if (tren && (nhomMay || !chieu)) return;
    // Chiêu đặc biệt (chưởng) tốn MANA_CHUONG, Biến mây / socola tốn MANA_DAC_BIET; Đấm / Đá miễn phí (còn hồi mana khi trúng)
    const phi = nhom === 2 ? MANA_CHUONG : nhom === NHOM_MAY ? MANA_DAC_BIET : 0;
    if (nhomMay) {
      if (!n.may.dang && n.may.hoi <= 0 && !n.bay && n.mana < phi) return this.thieuMana(n);
      if (this.vaoMay(n)) n.mana -= phi;
      return;
    }
    if (n.may.dang) return;
    // Biến socola đang hồi: không ra chiêu (các đòn khác vẫn dùng bình thường)
    if ((soc || ma) && n.hoiSoc > 0) return;
    if (n.mana < phi) return this.thieuMana(n);
    n.mana -= phi;
    if (soc) n.hoiSoc = SOCOLA_HOI;
    if (ma) n.hoiSoc = MA_HOI;
    // Thời gian hồi giữa 2 đòn theo nhóm (không phụ thuộc độ dài animation); combo cao thì chưởng hồi nhanh hơn.
    // Socola chỉ chặn đòn kế tiếp 0,5s (đủ cho animation); hồi chiêu socola nằm ở hoiSoc
    const giamHoi = nhom === 2 && n.combo >= COMBO_GIAM_HOI ? COMBO_HOI_CHUONG : 1;
    n.hoiChieu = soc || ma ? 0.5 : (chieu ? 0.5 * giamHoi : n.nv.nhom === 1 ? 0.32 : n.dangDi ? 0.3 : 0.2) * 2;
    const sbChuong = nhom === 2 && this.hopThe?.chu === p;
    if (sbChuong) n.hoiChieu = SB_CHUONG_HOI;
    if (!n.dangDi) {
      n.nv.lat = x < n.x;
      n.nv.huong = 'ngang';
    }
    if (!n.bay) n.nv.raDon(this.t);
    this.am.phat(chieu ? 'chuong' : nhom === 1 ? 'da' : 'dam');

    // Giới hạn tầm theo đòn vừa ra: điểm đích xa hơn tầm thì đòn dừng ở mép tầm đánh
    const tam = soc || ma ? TAM_SOCOLA : chieu ? TAM_CHIEU * (sbChuong ? SB_TAM_GAP : 1) : TAM_DON[n.nv.donVuaRa ?? ''] ?? (n.nv.nhom === 1 ? TAM_DA_GAN : TAM_DAM_GAN);
    const ddx = x - n.x;
    const ddy = y - n.y;
    const dd = hyp(ddx, ddy);
    if (dd > tam) {
      x = n.x + (ddx / dd) * tam;
      y = n.y + (ddy / dd) * tam;
    }

    const tay = this.viTriTay(p);
    // Đòn ăn: Zinbu quất râu → socola, Mabu bắn chưởng → socola hồng
    const an: Dan['an'] = !soc && n.nv.donVuaRa === DON_AN[n.nv.sp.ten] ? (n.nv.sp.ten === 'Mabu' ? 'hong' : 'soc') : undefined;
    const tanX = n.dangDi ? ngauNhien(-18, 18) : 0;
    const tanY = n.dangDi ? ngauNhien(-14, 14) : 0;
    const sb = this.hopThe?.chu === p;
    const lech = [...(n.nv.nhom === 1 ? [-28, 28] : [0]), ...(this.dangChum(p) && !ma ? [-70, 70] : [])];
    const don = this.id++;
    lech.forEach((dx, i) => {
      const x1 = x + tanX + dx;
      const y1 = y + tanY + Math.abs(dx) * 0.3;
      const T = hyp(x1 - tay.x, y1 - tay.y) / (chieu ? TOC_DO_DAN * 0.55 : TOC_DO_DAN);
      this.dan.push({ id: this.id++, p, x0: tay.x, y0: tay.y, x1, y1, t: 0, T, phu: i > 0, to: chieu && i === 0, sat: soc ? SAT_SOCOLA : this.satNv(p, nhom), soc: soc && i === 0, nhom, an, vg: n.ki === 2 && !soc && !sb, sb: sb && !ma, ma: ma && i === 0, don });
    });
    if (tren && chieu) this.trungMb();
  }

  // Thanh đen bên trái (Mabu) / bên phải (Zinbu) map: x giữa thanh, và tâm nửa vòng tròn chứa nhân vật (nằm đúng ở góc dưới map như cũ)
  xThanh(p: number): number {
    return p === 0 ? -SIDE / 2 : this.W + SIDE / 2;
  }

  tamNv(p: number) {
    return { x: p === 0 ? 0 : this.W, y: H };
  }

  // Các nút chiêu xếp dọc trong thanh đen, từ dưới lên trên (Đấm sát đáy); máu nằm ngay phía trên nút trên cùng
  nutBang(p: number): { k: number; x: number; y: number }[] {
    return this.dsBieuTuong(p).map((k, i) => ({ k, x: this.xThanh(p), y: H - 50 - i * 70 }));
  }

  // Dòng số máu nằm trên nút chiêu trên cùng; thanh máu nằm ngay dưới dòng này
  yMauNv(p: number): number {
    return H - 50 - (this.dsBieuTuong(p).length - 1) * 70 - 62;
  }

  // Đấm, Đá luôn dùng được; Chiêu đặc biệt cần MANA_CHUONG, Biến mây / socola cần MANA_DAC_BIET (Mây còn mờ khi đang chạy / đang hồi, socola mờ khi đang hồi)
  hetMana(p: number, k: number): boolean {
    // Mê cung bom: 3 nút bom luôn dùng được
    if (this.oMeCung(p)) return false;
    const n = this.nguoi[p];
    // Trên máy bay: đấm / đá / biến mây không dùng được (nút mờ)
    if (this.trongMb(p) && (k < 2 || (k === NHOM_MAY && !!n.nv.sp.nhomDon[k]?.may))) return true;
    if (k === 2) return n.mana < MANA_CHUONG;
    // Nhân vật không có nhóm này (Vegeta không có chiêu riêng thứ 4)
    if (k >= n.nv.sp.nhomDon.length) return true;
    if (k === NHOM_MAY) return n.mana < MANA_DAC_BIET || (n.nv.sp.nhomDon[k]?.may ? n.may.dang || n.may.hoi > 0 : n.hoiSoc > 0);
    return false;
  }

  tenNhom(p: number): string {
    const nv = this.nguoi[p].nv;
    return nv.nhom === 2 ? TEN_DON[nv.donVong(this.t)] ?? nv.tenNhom : nv.tenNhom;
  }

  // kieu = nhóm đòn (0 Đấm · 1 Đá · 2 Chiêu đặc biệt; bỏ trống cho mây / socola). Trả về true nếu đòn thật sự trúng (không né / miss / phản)
  private trungGa(g: Ga, p: number, sat: number, kieu?: number, soc = false): boolean {
    // Sức mạnh nhân vật (ăn gà mẹ socola) nhân sát thương mọi đòn
    sat = sat * (this.nguoi[p]?.suc ?? 1) + (this.nguoi[p]?.satDau ?? 0);
    // Vua gà đang chạy trốn nhanh thì bất tử: mọi đòn đều vô hiệu
    if (g.loai === 'boss' && g.goc && (g.tron ?? 0) > 0) {
      const t = this.tamGa(g);
      this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 80, text: 'BẤT TỬ!', mau: '#ffd23f', t: 0 });
      return false;
    }
    if (g.loai === 'boss' && g.mau) {
      const n = this.nguoi[p];
      const t = this.tamGa(g);
      if (g.mau === 'vang') {
        // Màu vàng: mọi đòn đều trượt
        this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 80, text: 'MISS', mau: '#ffd23f', t: 0 });
        n.combo = 0;
        g.cb = undefined;
        n.banTruot++;
        return false;
      }
      if (g.mau === 'den') {
        // Màu đen: không bị thương, phản lại 100% sát thương cho người đánh (mây không nhận sát thương nên không bị phản)
        this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 80, text: 'PHẢN!', mau: '#c77dff', t: 0 });
        if (!n.het && !n.nv.laMay) this.nhanSatThuong(n, sat + (g.satThem ?? 0), true);
        return false;
      }
    }
    if (Math.random() < neGa(g)) {
      const t = this.tamGa(g);
      this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 80, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    // Combo trên con gà này nhân sát thương (sau màu đen: phản đòn tính theo sát thương gốc)
    let mat = Math.round(sat * this.heCombo(g) * (1 - GIAM_GA[g.loai]));
    if (g.loai === 'rooster' && (g.kiet ?? 0) > 0) mat = Math.round(mat * DO_NHAN);
    if (g.loai === 'boss') {
      // Lúc sơ hở (vừa Lao / Bay xong) thì nhận ×SO_HO_NHAN
      if ((g.soHo ?? 0) > 0) {
        mat *= SO_HO_NHAN;
        const t = this.tamGa(g);
        this.chu.push({ id: this.id++, x: t.x + ngauNhien(-40, 40), y: t.y - 120, text: `CƠ HỘI x${SO_HO_NHAN}!`, mau: '#7ee787', t: 0 });
      }
    }
    const hp0 = g.hp;
    g.hp -= mat;
    { const t = this.tamGa(g); this.noiCombo(g, t.x, t.y); }
    if (g.loai === 'boss') {
      const t = this.tamGa(g);
      this.chu.push({ id: this.id++, x: t.x + ngauNhien(-60, 60), y: t.y - 50, text: `-${mat}`, mau: '#ffffff', t: 0 });
      this.trungTuong(g, p);
      return true;
    }
    const n = this.nguoi[p];
    const tam = this.tamGa(g);
    if (g.hp > 0) {
      g.nhay = 0.15;
      n.banTrung++;
      this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 30, text: `-${mat}`, mau: '#ffffff', t: 0 });
      // Đá hất gà con lùi ra xa và làm choáng ngắn
      if (kieu === 1) {
        const nv = this.nguoi[p];
        const dx = g.x - nv.x;
        const dy = g.y - nv.y;
        const dd = hyp(dx, dy) || 1;
        g.choang = DA_CHOANG;
        g.day = { vx: (dx / dd) * DA_DAY, vy: (dy / dd) * DA_DAY };
        g.vx = g.vy = 0;
      }
      return true;
    }
    g.hp = 0;
    g.chet = true;
    g.h0 = g.h;
    // Zinbu yếu hơn: mọi đòn thường (Đấm, Đá, chưởng) hạ gà con thì gà thành thanh socola, ăn nhận AN_TI_LE[1] (5%) máu tối đa của gà
    // Chiêu Biến socola mà đủ giết: gà biến hẳn thành thanh socola (không giữ hình gà), ăn nhận SOCOLA_AN_TI_LE máu lúc đó
    if (soc || (this.nguoi[p]?.ki === 1 && kieu !== undefined)) {
      const v = { x: g.x, y: g.y };
      giuTrongMap(v, LE_VP);
      const luong = soc ? Math.max(1, Math.round(Math.max(0, hp0) * SOCOLA_AN_TI_LE)) : Math.max(1, Math.round(HP_GA * (g.suc ?? 1) * AN_TI_LE[1]!));
      if (soc) g.tChet = 1;
      this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'socola', luong, hpGa: hpToiDa(g), sucNv: GA_AN_SUC * (g.suc ?? 1) });
      this.vet.push({ id: this.id++, x: g.x, y: tam.y, t: 0, loai: 'chay', co: 0.7 });
      this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 60, text: '🍫 HOÁ SOCOLA!', mau: '#c98a4b', t: 0 });
    } else {
      for (let i = 0; i < 9; i++) {
        this.long.push({
          id: this.id++, x: tam.x, y: tam.y, vx: ngauNhien(-220, 220), vy: ngauNhien(-260, 40),
          xoay: ngauNhien(0, 360), vxoay: ngauNhien(-400, 400), t: 0, mau: MAU_LONG[g.loai],
        });
      }
    }
    n.combo++;
    n.banTrung++;
    const hs = this.heSo(p);
    const nhan = hs > 1 ? ` x${hs}` : '';
    const diem = DIEM[g.loai] * (g.suc ?? 1) * hs;
    this.congDiem(p, diem, tam.x, tam.y - 30, `+${diem}${nhan}`);
    if (n.combo > 0 && n.combo % 5 === 0 && hs > 1) {
      this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 70, text: `${n.ten} COMBO x${hs}!`, mau: '#ff9f1a', t: 0 });
    }
    return true;
  }

  // Gà tướng: máu đã bị trừ ở trungGa (sau khi giảm sát thương), hết máu mới ngã
  private trungTuong(g: Ga, p: number): void {
    const n = this.nguoi[p];
    const tam = this.tamGa(g);
    const hs = this.heSo(p);
    g.nhay = 0.15;
    n.combo++;
    n.banTrung++;
    const rai = (soLuong: number) => {
      for (let i = 0; i < soLuong; i++) {
        this.long.push({
          id: this.id++, x: tam.x + ngauNhien(-60, 60), y: tam.y + ngauNhien(-60, 40),
          vx: ngauNhien(-320, 320), vy: ngauNhien(-340, 60), xoay: ngauNhien(0, 360), vxoay: ngauNhien(-400, 400),
          t: 0, mau: MAU_LONG_TUONG[i % 3],
        });
      }
    };
    if (g.hp > 0) {
      rai(5);
      this.congDiem(p, DIEM_DANH_TUONG * hs, tam.x + ngauNhien(-40, 40), tam.y - 80, `+${DIEM_DANH_TUONG * hs}`);
      return;
    }
    g.hp = 0;
    g.chet = true;
    g.h0 = 0;
    g.socola = 0;
    rai(40);
    this.am.phat('meChet');
    this.rungMan(0.6, 14);
    this.dungKhung(0.18);
    // Cháy nổ khi gà mẹ chết
    this.vet.push({ id: this.id++, x: g.x, y: tam.y, t: 0, loai: 'chay', co: 2.4 });
    this.vet.push({ id: this.id++, x: g.x - 90, y: tam.y + 40, t: 0, loai: 'chay', co: 1.4 });
    this.vet.push({ id: this.id++, x: g.x + 90, y: tam.y - 40, t: 0, loai: 'chay', co: 1.4 });
    if (g.goc) {
      // Ngọc rồng 1 sao trên vương miện rơi xuống đất (chưa được thưởng ngọc đó ở phút 25)
      if (!this.ngocNhat.includes(1)) {
        this.vatPham.push({ id: this.id++, x: g.x, y: g.y, t: 0, loai: 'ngoc' });
        this.chu.push({ id: this.id++, x: g.x, y: tam.y - 160, text: '⭐ NGỌC RỒNG RƠI!', mau: '#ffb347', t: 0 });
      }
      // Gà mẹ gốc: chỉ hồi sinh sau khi chết, chờ đủ CHO_TUONG giây kể từ lúc chết
      this.henTuong = CHO_TUONG;
      this.congDiem(p, DIEM.boss * hs, tam.x, tam.y - 110, `+${DIEM.boss * hs} HẠ GÀ TƯỚNG!`);
      // Hạ được gà mẹ gốc thì nhân vật còn sống được hồi máu
      this.nguoi.forEach((m) => {
        if (!m.het) this.hoiMau(m, HOI_MAU_TUONG);
      });
    } else {
      // Gà mẹ phụ: chết hẳn, chỉ thưởng điểm
      this.congDiem(p, DIEM_PHU * hs, tam.x, tam.y - 110, `+${DIEM_PHU * hs} HẠ GÀ MẸ PHỤ!`);
    }
    // Mừng chiến thắng: hai nhân vật tự bắn chưởng lên trời
    this.nguoi.forEach((_, q) => this.chuongLenTroi(q));
  }

  // ─── Bóng ma Goku canh núi đá (biến `ginyu`) ───
  // Vòng lặp: bóng ma (bất khả xâm phạm, không đánh ai) gặp Mabu / Zinbu → khiêu khích GY_KHIEU_T giây → lao vào người nhiều máu × sức mạnh nhất
  // (bám theo, quãng tối đa GY_LAO_QUANG) → trúng thì thành bản sao y hệt người đó GY_SAO_T giây (80% chỉ số, đánh Mabu / Zinbu mỗi 1–4s)
  // → trở lại bóng ma, lặp lại. Chỉ chết khi đang là bản sao và bị đánh hết máu.

  /** Đang là bản sao của một nhân vật (còn sống) */
  get gySao(): boolean {
    return !!this.ginyu.sao && !this.ginyu.chet;
  }

  /** Tâm thân (trúng đòn, chữ bay): bản sao đứng dưới đất như nhân vật, bóng ma lơ lửng cao hơn */
  tamGy() {
    const g = this.ginyu;
    return { x: g.x, y: g.y - (g.sao ? GY_SAO_TAM : GY_TAM_CAO) };
  }

  /** Điểm (x, y) cách tâm thân dưới r (so hộp trước cho rẻ). Dạng bóng ma thì mọi đòn xuyên qua (không ai đánh được) */
  private gyGan(x: number, y: number, r: number): boolean {
    if (!this.ginyu.sao) return false;
    const t = this.tamGy();
    const dx = x - t.x, dy = y - t.y;
    return Math.abs(dx) < r && Math.abs(dy) < r && dx * dx + dy * dy < r * r;
  }

  /** Nhân vật p là mục tiêu hợp lệ: đang chơi, không gục / mây / trong cầu / trên máy bay, đứng trong núi đá (cộng lề GY_NUI_LE) */
  private gyHopLe(p: number): boolean {
    const n = this.nguoi[p];
    return !!n && !n.vang && !this.khuat(n) && !this.ngoaiTamTrum(n) && (this.gyTruy || trongNui(n.x, n.y, GY_NUI_LE));
  }

  /** Bản sao / bóng ma được đứng ở (x, y): trên núi đá; đang truy sát thì mọi chỗ trên đất (đảo, vườn gà, thần điện) */
  private gyDuocDi(x: number, y: number): boolean {
    return this.gyTruy ? trongVuon(x, y) || doSau(x, y) > 0 : trongNui(x, y);
  }

  /** Kẹp bóng ma / bản sao trong map: trên núi theo đảo; bay (bóng ma truy sát) thì chỉ kẹp theo TG, qua được vực / tường vườn
   *  (kẹp theo vùng đang đứng làm bóng ma vào vườn gà rồi kẹt trong tường, không bay ra được); bản sao đi bộ thì theo vùng đang đứng */
  private gyGiu(le: Le, bay = false): void {
    giuTrongMap(this.ginyu, le, bay, bay || !this.gyTruy ? 'dao' : vungCua(this.ginyu));
  }

  /** Bóng ma nhận ra nhân vật p ở bất kỳ đâu trên núi đá (chống câu giờ): chỉ cần hợp lệ */
  private gyThay(p: number): boolean {
    return this.gyHopLe(p);
  }

  // ─── Frieza (thần điện) ───
  // Không ai thì đi tuần quanh điện thờ; nhân vật trên thần điện nhìn thấy Frieza thì Frieza đuổi đánh người gần nhất (đấm khi chạm, xa thì vận chưởng),
  // cứ ~10s biến thành Golden Frieza 15s (mọi chỉ số ×2). Mabu / Zinbu chưa hợp thể đánh không mất máu: phải hợp thể Super Bư (chỉ làm được trên thần điện).

  /** Tâm thân (trúng đòn, chữ bay) */
  tamFz() {
    const f = this.frieza;
    return { x: f.x, y: f.y - (fzVang(f) ? FZ_TAM_CAO_VANG : FZ_TAM_CAO) };
  }

  private fzGan(x: number, y: number, r: number): boolean {
    const t = this.tamFz();
    const dx = x - t.x, dy = y - t.y;
    return Math.abs(dx) < r && Math.abs(dy) < r && dx * dx + dy * dy < r * r;
  }

  /** Mục tiêu của Frieza: nhân vật gần nhất đang đứng trên thần điện (đang truy sát fzTruy: ở bất kỳ đâu) (không ẩn / gục / mây / trong máy bay / bị nhập) */
  private fzMuc(): NguoiChoi | null {
    const f = this.frieza;
    let kq: NguoiChoi | null = null, dMin = Infinity;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n) || this.ngoaiTamTrum(n) || (!this.fzTruyHt && !trongThan(n.x, n.y))) continue;
      const d = hyp(n.x - f.x, n.y - f.y);
      if (d < dMin) { dMin = d; kq = n; }
    }
    return kq;
  }

  /**
   * Đòn của p trúng Frieza: Mabu / Zinbu (kể cả chưa hợp thể) và Super Bư đều làm mất máu,
   * qua giáp FZ_GIAP, dạng vàng phòng thủ gấp FZ_VANG_GAP (`fzGap()`). Đòn có tỉ lệ MISS
   * (FZ_MISS dạng thường, FZ_MISS_VANG dạng vàng): không mất máu, mất chuỗi combo trên Frieza. Trả true nếu mất máu.
   */
  private trungFz(p: number, sat: number, conId?: number): boolean {
    const f = this.frieza;
    if (f.chet) return false;
    const n = this.nguoi[p];
    const t = this.tamFz();
    f.biDanh = 0;
    // Frieza đỏ: không nhận sát thương, phản lại 100% đòn (sát thương gốc × sức mạnh + đậu thần × combo) vào đúng kẻ đã đánh:
    // đòn của con Bư thì phản vào con Bư đó, không phản vào Super Bư / nhân vật khác (mây không bị phản)
    if (fzDo(f)) {
      const phan = (sat * (n?.suc ?? 1) + (n?.satDau ?? 0)) * this.heCombo(f);
      // Dồn FZ_DO_HUT = 60% sát thương lại, hết dạng đỏ thì chuyển thành máu
      f.doHut = (f.doHut ?? 0) + Math.round(phan * FZ_DO_HUT);
      if (conId !== undefined) {
        const cb = this.conBu.find((c) => c.id === conId);
        if (cb) this.conBuNhan(cb, phan);
      } else if (n && !n.het && !n.nv.laMay) this.nhanSatThuong(n, phan, true);
      return false;
    }
    // Máu dưới 20% chưa đi ăn / đang đi ăn hồi máu: bất tử, mọi đòn vô hiệu
    if (this.fzBatTu()) return false;
    // MISS: không mất máu, mất combo (chuỗi trên Frieza và combo của người đánh; đòn con Bư không đổi combo người ra đòn)
    if (Math.random() < (fzVangChien(f) ? FZ_MISS_VANG : FZ_MISS)) {
      f.cb = undefined;
      if (n && conId === undefined) { n.combo = 0; n.banTruot++; }
      return false;
    }
    const mat = Math.max(1, Math.round(((sat * (n?.suc ?? 1) + (n?.satDau ?? 0)) * this.heCombo(f) * (1 - FZ_GIAP)) / fzGap(f)));
    this.noiCombo(f, t.x, t.y);
    f.hp -= mat;
    // Chưa trốn đi ăn lần nào: đòn mạnh cỡ nào cũng chỉ đưa máu xuống ngay dưới 20% (rồi bất tử, đi ăn), không chết luôn
    if (!this.trieuFz && (f.hoiLan ?? 0) < FZ_HOI_LAN) f.hp = Math.max(f.hp, fzHpMax(f) * FZ_HOI_DUOI - 1);
    f.nhay = 0.15;
    if (n) { n.combo++; n.banTrung++; }
    if (f.hp <= 0) this.fzChet(p);
    return true;
  }

  /** Frieza (không tính thân triệu hồi) bất tử: đang trốn đi ăn hồi máu, hoặc máu dưới FZ_HOI_DUOI mà chưa dùng lượt đi ăn. Ăn xong quay lại thì hết */
  fzBatTu(): boolean {
    return !this.frieza.chet && !this.trieuFz && (!!this.frieza.hoi || this.fzCanAn());
  }

  /** Cell con (cấp 0–3) còn sống; bản sao Cell đỏ không tính nên không bị ăn */
  private laCellCon(c: Cell): boolean {
    return !c.chet && c.cap < SO_CAP - 1;
  }

  /** Số Cell con còn sống (thanh đen lúc Cell đỏ đang ăn đàn) */
  get soCellCon(): number {
    let n = 0;
    for (const c of this.cell) if (this.laCellCon(c)) n++;
    return n;
  }

  /** Cell đỏ gốc còn lượt ăn đàn Cell con (bản sao / Cell triệu hồi không có) và còn Cell con sống để ăn */
  private cellConAn(c: Cell): boolean {
    return c.cap === SO_CAP - 1 && !c.banSao && c.trieu === undefined && c.hoi === undefined && this.soCellCon > 0;
  }

  /** Cell đỏ gốc bất tử (dưới mốc / đang ăn đàn Cell con): như `fzBatTu()` (mốc CELL_HOI_DUOI) */
  cellBatTu(c: Cell): boolean {
    return !c.chet && (c.hoi === 'dang' || (this.cellConAn(c) && c.hp < cellHpMax(c) * CELL_HOI_DUOI));
  }

  /** Frieza bị hạ: ngã mờ dần, 3 vụ nổ, rung màn, điểm, cả đội bắn chưởng lên trời. Không hồi sinh */
  private fzChet(p: number): void {
    const f = this.frieza;
    // Frieza do Super Bư giả triệu hồi từ cõi chết: bị hạ lại thì chỉ tan đi, không điểm / ngọc
    const hon = !!this.trieuFz;
    this.trieuFz = null;
    f.chet = true;
    f.hp = 0;
    f.tChet = 0;
    f.bien = -1;
    f.vang = 0;
    f.doT = 0;
    f.nap = undefined;
    f.danh = 0;
    const t = this.tamFz();
    for (let k = 0; k < 3; k++) this.vet.push({ id: this.id++, x: t.x + ngauNhien(-90, 90), y: t.y + ngauNhien(-80, 80), t: -k * 0.15, loai: 'chay', co: 1.6 });
    this.rungMan(0.5, 14);
    this.dungKhung(0.18);
    this.am.phat('meChet');
    if (hon) return;
    this.congDiem(p, FZ_DIEM, t.x, t.y - 160, `+${FZ_DIEM}`);
    this.nguoi.forEach((_, q) => this.chuongLenTroi(q));
    // Rơi viên ngọc rồng FZ_NGOC_SAO sao tại chỗ Frieza ngã
    if (!this.ngocNhat.includes(FZ_NGOC_SAO) && !this.vatPham.some((v) => v.loai === 'ngoc' && v.sao === FZ_NGOC_SAO)) {
      this.vatPham.push({ id: this.id++, x: f.x, y: f.y, t: 0, loai: 'ngoc', sao: FZ_NGOC_SAO });
    }
  }

  /** Frieza đánh nhau với mục tiêu `muc` (null = hết mục tiêu, chỉ làm nốt chưởng đang vận) */
  /** Xe đang chở người mà Frieza chưởng được: trong tầm nhìn riêng QUAI_XE_NHIN (tới thân xe trên cao), Frieza trên camera; chưa truy sát thì Frieza phải đang ở thần điện */
  private xeChoFz(): ReturnType<Game['xeQuai']> {
    const f = this.frieza, xe = this.xeQuai();
    if (!xe || (!this.fzTruyHt && !trongThan(f.x, f.y))) return null;
    const dx = xe.x - f.x, dy = xe.y - (f.y - 110);
    if (dx * dx + dy * dy > QUAI_XE_NHIN * QUAI_XE_NHIN || !this.trenCam(f.x, f.y - 110, 300)) return null;
    return xe;
  }

  /**
   * Frieza chưởng vào máy bay / phi thuyền đang chở Mabu / Zinbu: đứng vận chưởng như thường (fzNap) rồi phóng chùm nhắm đón đầu xe (chùm dài tới QUAI_XE_TAM),
   * chùm chạm thân xe thì xe nổ (`chuongFzTrung()` → `chumTrungXe()`). Đang truy sát mà xe còn xa thì bay theo.
   */
  private fzBanXe(xe: ReturnType<Game['xeQuai']>, dt: number): void {
    const f = this.frieza;
    f.nghi = 0.1;
    if (f.nap) {
      f.nap.t += dt;
      if (xe) { f.nap.x = xe.x; f.nap.y = xe.y; }
      f.lat = f.nap.x < f.x;
      if (f.nap.t < fzNap(f)) return;
      const vang = fzVangChien(f);
      const x0 = f.x + (f.lat ? -1 : 1) * (vang ? 90 : 60), y0 = f.y - (vang ? 200 : 110);
      // Nhắm đón đầu chỗ xe sẽ tới khi đầu chùm bay tới (TIEC_CHUONG_T)
      const tx = f.nap.x + (xe?.vx ?? 0) * TIEC_CHUONG_T, ty = f.nap.y + (xe?.vy ?? 0) * TIEC_CHUONG_T;
      const dx = tx - x0, dy = ty - y0, d = hyp(dx, dy) || 1;
      const L = Math.min(Math.max(fzTamChuong(f), QUAI_XE_TAM), d + 250);
      this.chuongTiec.push({ id: this.id++, k: vang ? 5 : 4, loai: vang ? 1 : 2, x0, y0, x1: x0 + (dx / d) * L, y1: y0 + (dy / d) * L, t: 0, sat: fzSatChuong(f), fz: true, fzTrieu: this.fzDangDoi });
      this.vetGa({ id: this.id++, x: x0, y: y0, t: 0, loai: 'chay', co: 0.6 });
      f.nap = undefined;
      f.choChuong = FZ_CHUONG_HOI / fzTocDanh(f);
      return;
    }
    if (!xe) return;
    const dx = xe.x - f.x, dy = xe.y - f.y, d = hyp(dx, dy);
    if (Math.abs(dx) > 5) f.lat = dx < 0;
    if (f.danh > 0) return;
    if (f.choChuong <= 0 && d < Math.max(fzTamChuong(f), QUAI_XE_TAM)) {
      if (!this.fzXeBao) {
        this.fzXeBao = true;
        this.chuGa({ id: this.id++, x: f.x, y: f.y - 330, text: '🎯 FRIEZA NHẮM BẮN XE!', mau: '#d9b3ff', t: 0 });
      }
      f.nap = { t: 0, x: xe.x, y: xe.y, xe: true };
      return;
    }
    // Truy sát: bay theo chỗ dưới đất của xe (giữ khoảng cách bắn)
    if (this.fzTruyHt) {
      const ex = xe.gx - f.x, ey = xe.gy - f.y, de = hyp(ex, ey);
      if (de > QUAI_XE_TAM * 0.5) {
        const b = Math.min(de, FZ_BAY_TOC * FZ_TRUY_GAP * dt);
        f.x += (ex / de) * b;
        f.y += (ey / de) * b;
      }
    }
  }

  private fzChien(muc: NguoiChoi | null, thay: boolean, dt: number): void {
    const f = this.frieza;
    // gt: tốc độ tấn công (hồi đấm / chưởng), chay: tốc độ chạy
    const satDam = fzSatDam(f), gt = fzTocDanh(f), chay = fzToc(f);
    f.nghi = 0.1;
    if (f.nap) {
      f.nap.t += dt;
      f.lat = f.nap.x < f.x;
      if (f.nap.t < fzNap(f)) return;
      // Phóng chưởng: chùm thẳng về chỗ mục tiêu lúc bắt đầu vận (chạy ngang để né), dạng vàng chùm vàng, thường chùm tím
      const vang = fzVangChien(f);
      const x0 = f.x + (f.lat ? -1 : 1) * (vang ? 90 : 60), y0 = f.y - (vang ? 200 : 110);
      const dx = f.nap.x - x0, dy = f.nap.y - y0, d = hyp(dx, dy) || 1;
      const L = Math.min(fzTamChuong(f), d + 250);
      this.chuongTiec.push({ id: this.id++, k: vang ? 5 : 4, loai: vang ? 1 : 2, x0, y0, x1: x0 + (dx / d) * L, y1: y0 + (dy / d) * L, t: 0, sat: fzSatChuong(f), fz: true, fzTrieu: this.fzDangDoi });
      this.vetGa({ id: this.id++, x: x0, y: y0, t: 0, loai: 'chay', co: 0.6 });
      f.nap = undefined;
      f.choChuong = FZ_CHUONG_HOI / gt;
      return;
    }
    if (!muc) return;
    const dx = muc.x - f.x, dy = muc.y - f.y, d = hyp(dx, dy);
    if (Math.abs(dx) > 5) f.lat = dx < 0;
    if (f.danh > 0) return;
    // Dạng thường: chỉ bắn khi xa hơn FZ_CHUONG_XA; Golden Frieza bắn liên tục khi có thể (gần cũng bắn), tầm gấp FZ_VANG_TAM_GAP
    const vangF = fzVangChien(f);
    if (thay && (vangF || d > FZ_CHUONG_XA) && d < fzTamChuong(f) && f.choChuong <= 0) {
      f.nap = { t: 0, x: muc.x, y: muc.y - 70 };
      return;
    }
    // Con Bư chắn đường thì Frieza đấm con Bư (người chơi chưa tới tầm đấm)
    if (d > FZ_CHAM && f.choDanh <= 0 && this.conBu.length) {
      const cb = this.conBuGan(f.x, f.y, FZ_CHAM);
      if (cb) {
        f.choDanh = FZ_HOI / gt;
        f.danh = FZ_DANH_T;
        this.vetGa({ id: this.id++, x: cb.x, y: cb.y - 80, t: 0, loai: 'no' });
        this.conBuNhan(cb, satDam);
        return;
      }
    }
    if (d <= FZ_CHAM) {
      if (f.choDanh <= 0) {
        f.choDanh = FZ_HOI / gt;
        f.danh = FZ_DANH_T;
        this.vetGa({ id: this.id++, x: muc.x, y: muc.y - 80, t: 0, loai: 'no' });
        const hpTruoc = muc.hp;
        if (this.fzDanhTrung(muc, satDam, 'ĐẤM')) {
          // Đấm cũng hút máu: thân Frieza đang đánh (this.frieza lúc này là đúng thân đó, thật hay triệu hồi) nhận đúng số máu người bị mất
          if (!f.chet && hpTruoc > muc.hp) f.hp += hpTruoc - muc.hp;
          if (fzBietHuyet(f) && Math.random() < FZ_HUYET_TI_LE) this.diemHuyet(muc, fzDo(f) ? FZ_DO_HUYET_T : FZ_HUYET_T);
        }
      }
      return;
    }
    f.nghi = 0;
    // Truy sát ngoài thần điện: bay thẳng (qua vực, qua tường vườn) tốc độ FZ_BAY_TOC × FZ_TRUY_GAP, gần thì chạy tới như thường
    if (this.fzTruyHt && (!trongThan(muc.x, muc.y) || !trongThan(f.x, f.y))) {
      const toc = (d > FZ_BAY_GAN ? Math.max(FZ_BAY_TOC, FZ_TOC_DANH * chay) : FZ_TOC_DANH * chay) * FZ_TRUY_GAP;
      const b = Math.min(d, toc * dt);
      f.x += (dx / d) * b;
      f.y += (dy / d) * b;
      return;
    }
    const w = this.fzDuongToi(muc.x, muc.y);
    this.fzDuoi(f, w.x, w.y, FZ_TOC_DANH * chay, dt);
    if (Math.abs(dx) > 5) f.lat = dx < 0;
  }

  // Tìm đường cho Frieza trên lưới thần điện (ô FZ_O): ô đi được = trên nền đá và cách vật cản còn nguyên; giá đường (Dijkstra) tới ô của mục tiêu,
  // ô bị chặn vẫn tính nhưng đắt FZ_O_CHAN lần (mục tiêu đứng trong góc kín thì Frieza vẫn tới sát chỗ gần nhất). Tính lại khi mục tiêu sang ô khác
  // (tối đa 2 lần / giây) hoặc khi có vật bị phá. Đuổi khắp thần điện nên phải vòng qua điện thờ / hàng cọ.
  /** Đã báo chữ "Frieza nhắm bắn xe" (một lần mỗi phiên, không lưu ván) */
  private fzXeBao = false;
  /** Bóng ma Goku: giờ được bắn kamehameha vào xe tiếp theo và đã báo chữ chưa (không lưu ván) */
  private gyXeCho = 0;
  private gyXeBao = false;
  private fzLuoi: Uint8Array | null = null;
  private fzLuoiKhoa = '';
  private fzKc: Int32Array | null = null;
  private fzKcO = -1;
  private fzKcT = -1;

  private fzO(x: number, y: number): number {
    const cot = Math.ceil(THAN.w / FZ_O), hang = Math.ceil(THAN.h / FZ_O);
    const c = Math.floor((x - THAN.x0) / FZ_O), r = Math.floor((y - THAN.y0) / FZ_O);
    return c < 0 || r < 0 || c >= cot || r >= hang ? -1 : r * cot + c;
  }

  /** Điểm kế tiếp Frieza nên đi tới để tới (tx, ty): tâm ô lân cận có giá đường thấp nhất; đã sát mục tiêu thì đi thẳng */
  private fzDuongToi(tx: number, ty: number): { x: number; y: number } {
    const f = this.frieza;
    const cot = Math.ceil(THAN.w / FZ_O), hang = Math.ceil(THAN.h / FZ_O), so = cot * hang;
    const khoa = thanVo.map((v) => (v ? 1 : 0)).join('');
    if (!this.fzLuoi || khoa !== this.fzLuoiKhoa) {
      const l = new Uint8Array(so);
      for (let i = 0; i < so; i++) {
        const v = { x: THAN.x0 + (i % cot + 0.5) * FZ_O, y: THAN.y0 + (Math.floor(i / cot) + 0.5) * FZ_O };
        if (doSau(v.x, v.y) < 40) continue;
        const c = raKhoiChanThan(v, 40);
        l[i] = c.cx || c.cy ? 0 : 1;
      }
      this.fzLuoi = l;
      this.fzLuoiKhoa = khoa;
      this.fzKcO = -1;
    }
    const l = this.fzLuoi;
    const oM = this.fzO(tx, ty), oF = this.fzO(f.x, f.y);
    if (oM < 0 || oF < 0) return { x: tx, y: ty };
    if (!this.fzKc || (oM !== this.fzKcO && this.t - this.fzKcT >= 0.5)) {
      const kc = (this.fzKc ??= new Int32Array(so));
      kc.fill(0x3fffffff);
      kc[oM] = 0;
      // Hàng đợi ưu tiên (đống nhị phân) theo giá
      const dong: number[] = [oM];
      const nho = (i: number, j: number) => kc[dong[i]!]! < kc[dong[j]!]!;
      while (dong.length) {
        const o = dong[0]!, cuoi = dong.pop()!;
        if (dong.length) {
          dong[0] = cuoi;
          for (let i = 0; ;) {
            const a = 2 * i + 1, b = a + 1;
            let m = i;
            if (a < dong.length && nho(a, m)) m = a;
            if (b < dong.length && nho(b, m)) m = b;
            if (m === i) break;
            [dong[i], dong[m]] = [dong[m]!, dong[i]!];
            i = m;
          }
        }
        const c = o % cot, r = (o - c) / cot;
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const nc = c + dc, nr = r + dr;
          if (nc < 0 || nr < 0 || nc >= cot || nr >= hang) continue;
          const n = nr * cot + nc, g = kc[o]! + (l[n] ? 1 : FZ_O_CHAN);
          if (g >= kc[n]!) continue;
          kc[n] = g;
          dong.push(n);
          for (let i = dong.length - 1; i > 0;) {
            const cha = (i - 1) >> 1;
            if (!nho(i, cha)) break;
            [dong[i], dong[cha]] = [dong[cha]!, dong[i]!];
            i = cha;
          }
        }
      }
      this.fzKcO = oM;
      this.fzKcT = this.t;
    }
    const kc = this.fzKc!;
    if (kc[oF]! <= 1) return { x: tx, y: ty };
    const c = oF % cot, r = (oF - c) / cot;
    let tot = -1, kcTot = kc[oF]!;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dc && !dr) continue;
      const nc = c + dc, nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= cot || nr >= hang) continue;
      // Đi chéo chỉ khi hai ô cạnh đều đi được (không cắt góc vật cản)
      if (dc && dr && (!l[r * cot + nc] || !l[nr * cot + c])) continue;
      const n = nr * cot + nc;
      if (kc[n]! < kcTot) { kcTot = kc[n]!; tot = n; }
    }
    return tot < 0 ? { x: tx, y: ty } : { x: THAN.x0 + (tot % cot + 0.5) * FZ_O, y: THAN.y0 + (Math.floor(tot / cot) + 0.5) * FZ_O };
  }

  /** Bên đang đi vòng vật cản (1 / −1) và thời gian còn giữ bên đó (đuổi khắp thần điện thì hay gặp điện thờ / hàng cọ chắn đường) */
  private fzNe = 1;
  private fzNeT = 0;

  /** Frieza đuổi tới (tx, ty) có đi vòng vật cản: thử hướng thẳng, bị chắn thì xoay lệch dần sang một bên (giữ bên đó một lúc cho qua hẳn góc) */
  private fzDuoi(f: Frieza, tx: number, ty: number, toc: number, dt: number): void {
    const dx = tx - f.x, dy = ty - f.y, d = hyp(dx, dy);
    if (d < 1) return;
    const b = Math.min(d, toc * dt), g0 = Math.atan2(dy, dx), s = this.fzNe;
    this.fzNeT -= dt;
    const thu = this.fzNeT > 0 ? [s * 0.8, s * 1.2, s * 1.6, 0, -s * 0.8, -s * 1.6] : [0, s * 0.5, -s * 0.5, s, -s, s * 1.5, -s * 1.5];
    for (const a of thu) {
      const v = { x: f.x + Math.cos(g0 + a) * b, y: f.y + Math.sin(g0 + a) * b };
      const nx = v.x, ny = v.y;
      raKhoiChanThan(v);
      if (!trongThan(v.x, v.y) || hyp(v.x - nx, v.y - ny) > b * 0.5) continue;
      f.x = v.x;
      f.y = v.y;
      if (a !== 0) { this.fzNe = Math.sign(a); this.fzNeT = 0.6; }
      break;
    }
    if (Math.abs(dx) > 1) f.lat = dx < 0;
  }

  /** Golden Frieza / Frieza đỏ phát sáng: trên camera, cùng khối đất và có nhân vật trong tầm chưởng của dạng đó thì nhìn thấy (vẽ, vận chưởng) dù ngoài TAM_NHIN */
  private fzVangThay(): boolean {
    const f = this.frieza;
    if (!(fzVangChien(f) || fzDo(f)) || !this.trenCam(f.x, f.y - 230, 330) || !this.thayKhoi(f.x, f.y)) return false;
    const r = fzTamChuong(f) + 100;
    for (const n of this.nguoi) {
      if (n.vang || n.het) continue;
      const dx = n.x - f.x, dy = n.y - f.y;
      if (dx * dx + dy * dy < r * r) return true;
    }
    return false;
  }

  /**
   * Đòn của Frieza (đấm hoặc chưởng) trúng nhân vật, combo tăng dần như Cell bạo nộ: đòn trúng cùng người trong FZ_COMBO_CUA giây kể từ đòn trúng trước
   * thì nối chuỗi (dạng thường `FZ_COMBO`: ×1 · ×1,5 · ×2 · ×3 · ×4 · từ đòn 6 ×5; Golden Frieza `FZ_COMBO_VANG`: ×1 · ×1,5 · ×2 · từ đòn 4 ×3);
   * đấm và chưởng chung một chuỗi; đòn bị né không tính, không làm đứt chuỗi.
   */
  private fzDanhTrung(n: NguoiChoi, sat: number, kieu: string): boolean {
    const p = this.nguoi.indexOf(n);
    const thu = this.t - (this.fzChuongLuc[p] ?? -99) <= FZ_COMBO_CUA ? (this.fzComboDem[p] ?? 1) + 1 : 1;
    const bang = fzVangChien(this.frieza) ? FZ_COMBO_VANG : FZ_COMBO;
    const he = bang[Math.min(thu, bang.length) - 1]!;
    if (he > 1) this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `💥 COMBO ${kieu} FRIEZA x${String(he).replace('.', ',')}!`, mau: '#c77dff', t: 0 });
    if (!this.nhanSatThuong(n, sat * he)) return false;
    this.fzChuongLuc[p] = this.t;
    this.fzComboDem[p] = thu;
    return true;
  }

  /** Chưởng Frieza làm Mabu / Zinbu (kể cả thân Super Bư) mất bao nhiêu máu thì thân Frieza bắn phát đó (thật hay triệu hồi) hút đúng bấy nhiêu máu (không giới hạn) */
  private fzHutMau(trieu: boolean, mat: number): void {
    if (mat <= 0) return;
    const sao = this.fzSao?.f;
    // Lúc đang đổi chỗ (fzDangDoi) thì this.frieza là thân triệu hồi, fzSao.f là thân thật
    const f = trieu === this.fzDangDoi ? this.frieza : sao;
    if (!f || f.chet) return;
    // Không chữ trên đầu Frieza (luật chung): máu hút chỉ thấy ở thanh máu / thanh đen
    f.hp += mat;
  }

  /** Frieza trắng / đỏ điểm huyệt nhân vật n (Mabu / Zinbu / thân Super Bư): đứng yên `giay` giây (đang bị lâu hơn thì giữ), không đi / bay / ra đòn */
  private diemHuyet(n: NguoiChoi, giay: number): void {
    if (n.het) return;
    n.huyet = Math.max(n.huyet ?? 0, giay);
    n.dich = null;
    n.dangDi = false;
    this.chuGa({ id: this.id++, x: n.x, y: n.y - 340, text: '💫 ĐIỂM HUYỆT!', mau: '#7ee8ff', t: 0 });
  }

  /** Nhân vật p đang bị điểm huyệt (lúc hợp thể: người lái và người ra đòn cùng theo thân Super Bư) */
  biHuyet(p: number): boolean {
    const h = this.hopThe;
    const q = h && !h.solo && p === h.nhap ? h.chu : p;
    const n = this.nguoi[q];
    return (n?.huyet ?? 0) > 0 || (n?.socola ?? 0) > 0;
  }

  /** Bộ lọc màu nhân vật p: đang hoá socola (đồng đội Zinbu bắn Biến socola) thì nhuộm nâu như quái */
  nvLoc(p: number): string | null {
    return (this.nguoi[p]?.socola ?? 0) > 0 ? LOC_SOCOLA : null;
  }

  /** Thứ tự đòn trong chuỗi combo của quái m nếu đòn đang xử lý (`donDang`) trúng nó; 0 = không tính combo */
  private comboThu(m: { cb?: ChuoiCombo }): number {
    if (this.donDang === null) return 0;
    const c = m.cb;
    if (!c || this.t < c.luc || this.t - c.luc > COMBO_CUA) return 1;
    return this.donDang !== DON_MOI && c.don === this.donDang ? c.n : c.n + 1;
  }

  /** Hệ số sát thương combo quái m nhận từ đòn đang xử lý */
  private heCombo(m: { cb?: ChuoiCombo }): number {
    const k = this.comboThu(m);
    return k ? COMBO_HE[Math.min(k, COMBO_HE.length) - 1]! : 1;
  }

  /** Đòn đang xử lý trúng thật quái m (tâm x, y): nối chuỗi combo trên con đó (một lần ra đòn chỉ tính một bậc) */
  private noiCombo(m: { cb?: ChuoiCombo }, x: number, y: number): void {
    const k = this.comboThu(m);
    if (!k) return;
    const moi = m.cb?.n !== k;
    m.cb = { n: k, luc: this.t, don: this.donDang! };
    if (moi && k >= 2 && m !== this.frieza) this.chu.push({ id: this.id++, x, y: y - 140, text: `💥 COMBO ${k} x${String(this.heCombo(m)).replace('.', ',')}!`, mau: '#ffd23f', t: 0 });
  }

  /** Chưởng của Frieza tới nơi: ai (không ẩn / gục / mây) nằm trên chùm thì trúng (vẫn né / giảm 50%, combo tăng dần như Cell bạo nộ); máy bay / phi thuyền đang chở người trên chùm thì nổ */
  private chuongFzTrung(q: ChuongTiec): void {
    const rong = CELL_CHUONG_RONG * q.k;
    const vx = q.x1 - q.x0, vy = q.y1 - q.y0, L2 = vx * vx + vy * vy || 1;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n)) continue;
      const px = n.x, py = n.y - 70;
      const u = Math.max(0, Math.min(1, ((px - q.x0) * vx + (py - q.y0) * vy) / L2));
      if (hyp(px - (q.x0 + vx * u), py - (q.y0 + vy * u)) > rong) continue;
      const hpTruoc = n.hp;
      if (this.fzDanhTrung(n, q.sat!, 'CHƯỞNG')) this.fzHutMau(!!q.fzTrieu, hpTruoc - n.hp);
    }
    this.chumTrungXe(q, rong, 'FRIEZA', false);
    this.conBuTrungChum(q.x0, q.y0, vx, vy, L2, rong, q.sat!);
  }

  /**
   * Frieza (trên thần điện hay đang truy sát) mà máu dưới FZ_HOI_DUOI thì làm như con Cell đi ăn đậu: bỏ đánh, thấy táo / đậu thần thì bay tới ăn
   * (`capNhatVatPham()`), không thì bay tới cây khô, vận chưởng bắn đổ cây cho rơi đậu / táo rồi ăn. Nhân vật lại gần (CELL_AN_GAP) thì dịch chuyển sang
   * cây khác xa nhân vật nhất (đang ở thần điện thì dịch chuyển xuống cây trên đảo / vườn gà). Máu đạt FZ_HOI_TREN × máu tối đa thì quay lại tìm
   * Mabu / Zinbu (không truy sát mà đang ở ngoài thần điện thì dịch chuyển về thần điện). Cả ván chỉ trốn tối đa FZ_HOI_LAN lần. Trả về true khi đang đi ăn (bỏ qua phần đánh).
   */
  private fzHoiPhuc(dt: number): boolean {
    const f = this.frieza;
    if (f.chet || this.trieuFz) { f.hoi = false; f.cayI = undefined; return false; }
    const max = fzHpMax(f);
    if (!f.hoi) {
      if (f.hp >= max * FZ_HOI_DUOI || (f.hoiLan ?? 0) >= FZ_HOI_LAN) return false;
      // Đang biến hình Golden hay đang vận chưởng vào người mà máu tụt dưới 20%: bỏ dở để đi ăn (trước đây chờ biến xong thì máu nhảy lên trên 20%, không bao giờ đi ăn)
      if (f.bien >= 0) f.bien = -1;
      f.nap = undefined;
      f.hoi = true;
      f.hoiLan = (f.hoiLan ?? 0) + 1;
      f.choDich = 0;
    } else if (f.hp >= max * FZ_HOI_TREN) {
      f.hoi = false; f.cayI = undefined; f.nap = undefined;
      // Không truy sát mà đang ở ngoài thần điện (trốn từ thần điện xuống ăn): dịch chuyển về thần điện đánh tiếp
      if (!this.fzTruyHt && !trongThan(f.x, f.y)) {
        this.vetGa({ id: this.id++, x: f.x, y: f.y - 100, t: 0, loai: 'no' });
        fzVeThan(f);
        this.vetGa({ id: this.id++, x: f.x, y: f.y - 100, t: 0, loai: 'no' });
      }
      return false;
    }
    f.chien = true;
    f.nghi = 0;
    const gt = fzToc(f);
    const ke = this.nguoi.filter((m) => !m.vang && !this.khuat(m));
    const xaNhat = (x: number, y: number) => ke.reduce((d, m) => Math.min(d, hyp(m.x - x, m.y - y)), Infinity);
    const cayDung = (t: TrangTri) => t.loai === 0 && t.doLuc === undefined && !t.mat;
    const baySang = (x: number, y: number, toc: number) => {
      const dx = x - f.x, dy = y - f.y, d = hyp(dx, dy);
      if (Math.abs(dx) > 5) f.lat = dx < 0;
      if (d < 1) return;
      const b = Math.min(d, toc * dt);
      f.x += (dx / d) * b;
      f.y += (dy / d) * b;
    };
    // Đang vận chưởng vào cây: xong thì bắn (chùm tới cây là cây đổ; không ai nhìn thấy thì cây đổ luôn)
    if (f.nap && f.cayI !== undefined) {
      const cay = this.trangTri[f.cayI];
      f.nap.t += dt;
      f.lat = f.nap.x < f.x;
      if (!cay || !cayDung(cay)) { f.nap = undefined; f.cayI = undefined; return true; }
      if (f.nap.t < FZ_CHUONG_NAP) return true;
      f.nap = undefined;
      f.choChuong = FZ_CHUONG_HOI / gt;
      if (this.nvThay(f.x, f.y - 120, 300, 60)) {
        const x0 = f.x + (f.lat ? -1 : 1) * 60, y0 = f.y - 110;
        this.chuongTiec.push({ id: this.id++, k: 4, loai: 2, x0, y0, x1: cay.x, y1: cay.y - 110, t: 0, cay: f.cayI, fz: true });
        this.vetGa({ id: this.id++, x: x0, y: y0, t: 0, loai: 'chay', co: 0.6 });
      } else this.doCay(cay, cay.x - f.x);
      f.cayI = undefined;
      return true;
    }
    // Dịch chuyển tức thời tới cây xa nhân vật nhất: lúc mới bắt đầu, hoặc nhân vật lại gần trong CELL_AN_GAP
    const cay0 = f.cayI !== undefined ? this.trangTri[f.cayI] : undefined;
    if ((f.choDich ?? 0) <= this.t && (!cay0 || xaNhat(f.x, f.y) < CELL_AN_GAP)) {
      let tot = -1, iCho = -1;
      this.trangTri.forEach((t, i) => {
        if (!cayDung(t)) return;
        const d = xaNhat(t.x, t.y);
        if (d > tot) { tot = d; iCho = i; }
      });
      f.choDich = this.t + CELL_HOI_DICH;
      const t = iCho >= 0 ? this.trangTri[iCho] : undefined;
      if (t && (!cay0 || tot > xaNhat(f.x, f.y))) {
        this.vetGa({ id: this.id++, x: f.x, y: f.y - 100, t: 0, loai: 'no' });
        f.x = t.x + (Math.random() - 0.5) * FZ_CAY_TAM; f.y = t.y + 160 + Math.random() * 80;
        giuTrongMap(f, LE_FZ, true, 'dao');
        this.vetGa({ id: this.id++, x: f.x, y: f.y - 100, t: 0, loai: 'no' });
        f.cayI = iCho;
        return true;
      }
    }
    // Có táo / đậu thần gần thì bay tới ăn (nhanh hơn CELL_AN_TOC lần)
    let gan = Infinity, mx = 0, my = 0;
    for (const v of this.vatPham) {
      if (v.loai !== 'dau' && v.loai !== 'do' && v.loai !== 'xanh') continue;
      const d = hyp(v.x - f.x, v.y - f.y);
      if (d < gan) { gan = d; mx = v.x; my = v.y; }
    }
    if (gan < CELL_AN_TRON) { baySang(mx, my, Math.max(FZ_BAY_TOC, FZ_TOC_DANH * gt) * CELL_AN_TOC); return true; }
    // Bắn cây đang nhắm (đổ rồi thì chọn cây đứng gần nhất)
    let cay = cay0 && cayDung(cay0) ? cay0 : undefined;
    if (!cay) {
      f.cayI = undefined;
      gan = Infinity;
      this.trangTri.forEach((t, i) => {
        if (!cayDung(t)) return;
        const d = hyp(t.x - f.x, t.y - f.y);
        if (d < gan) { gan = d; f.cayI = i; cay = t; }
      });
    }
    if (!cay) return true;
    if (hyp(cay.x - f.x, cay.y - f.y) < FZ_CAY_TAM) {
      f.lat = cay.x < f.x;
      if (f.choChuong <= 0) {
        f.nap = { t: 0, x: cay.x, y: cay.y - 110 };
      }
      return true;
    }
    baySang(cay.x, cay.y, Math.max(FZ_BAY_TOC, FZ_TOC_DANH * gt));
    return true;
  }

  /**
   * Frieza đỏ: máu xuống tới một mốc FZ_DO_MOC (theo máu tối đa của dạng đang có) chưa dùng thì biến thành Frieza đỏ FZ_DO_T giây.
   * Trước khi trốn đi ăn xong: 80% / 40%; ăn xong: 80% / 40% / 20%. Mỗi mốc một lần cả ván (tổng 5 lần), mỗi lần đỏ chỉ dùng một mốc
   * (tụt qua 2 mốc một lúc thì hết đỏ mà máu vẫn dưới mốc sau mới đỏ tiếp).
   */
  private fzKiemTraDo(max: number): void {
    const f = this.frieza;
    if (fzDo(f)) return;
    const tl = f.hp / max, moc = f.doMoc ?? 0, anXong = !f.hoi && (f.hoiLan ?? 0) > 0;
    const k = FZ_DO_MOC.findIndex((d, i) => d.an === anXong && tl <= d.m && !(moc & (1 << i)));
    if (k < 0) return;
    f.doMoc = moc | (1 << k);
    f.doT = FZ_DO_T;
    f.doHut = 0;
    f.nap = undefined;
    this.vetGa({ id: this.id++, x: f.x, y: f.y - 120, t: 0, loai: 'chay', co: 1.8 });
    if (this.nvThay(f.x, f.y - 120, 300, 60)) this.rungMan(0.35, 10);
  }

  /** Frieza máu dưới FZ_HOI_DUOI và còn lượt trốn đi ăn hồi máu */
  private fzCanAn(): boolean {
    const f = this.frieza;
    return !this.trieuFz && (f.hoiLan ?? 0) < FZ_HOI_LAN && f.hp < fzHpMax(f) * FZ_HOI_DUOI;
  }

  /**
   * Frieza trắng (không vàng / đỏ / đang biến hình) máu dưới FZ_TRON_DUOI mà biến hình còn đang hồi (`hoiVang` > 0) thì bỏ chạy câu giờ thay vì
   * đuổi đánh, không đi ăn đậu thần / táo: cứ 0,3s thử 16 hướng, chọn điểm xa người gần nhất nhất (trên thần điện chỉ ô đi được, đi vòng vật cản
   * bằng `fzDuongToi()`; truy sát ngoài thần điện thì bay thẳng). Hồi xong biến hình (Game cho biến Golden Frieza ngay) hoặc hoá đỏ / bị hạ thì thôi chạy.
   * Cả ván chỉ FZ_TRON_LAN lần. Trả về true khi đang chạy (bỏ qua phần đánh).
   */
  private fzBoChay(dt: number): boolean {
    const f = this.frieza;
    if (f.tron === undefined) {
      if (f.chet || this.trieuFz || f.hoi || !fzTrang(f) || f.hoiVang <= 0 || f.nap || (f.tronLan ?? 0) >= FZ_TRON_LAN || f.hp >= fzHpMax(f) * FZ_TRON_DUOI || this.fzCanAn()) return false;
      f.tronLan = (f.tronLan ?? 0) + 1;
      f.tron = 0;
      f.tronDoi = 0;
      f.hoi = false;
      f.cayI = undefined;
    }
    // Máu tụt dưới FZ_HOI_DUOI mà còn lượt đi ăn thì thôi chạy, đi ăn hồi máu (chạy xong biến Golden thì máu nhảy lên trên 20%, mất lượt ăn)
    if (f.chet || !fzTrang(f) || f.hoiVang <= 0 || this.fzCanAn()) { f.tron = undefined; return false; }
    f.tron += dt;
    f.chien = true;
    f.nghi = 0;
    f.nap = undefined;
    const ke = this.nguoi.filter((m) => !m.vang && !this.khuat(m));
    if (!ke.length) return true;
    const xaNhat = (x: number, y: number) => ke.reduce((d, m) => Math.min(d, hyp(m.x - x, m.y - y)), Infinity);
    const bay = this.fzTruyHt && !trongThan(f.x, f.y);
    if (!bay) this.fzDuongToi(f.tronX ?? f.x, f.tronY ?? f.y); // dựng lưới ô đi được nếu chưa có
    if ((f.tronDoi = (f.tronDoi ?? 0) - dt) <= 0 || f.tronX === undefined) {
      f.tronDoi = 0.3;
      let tot = -Infinity;
      for (let k = 0; k < 16; k++) {
        const g = (k / 16) * Math.PI * 2;
        const x = f.x + Math.cos(g) * 700, y = f.y + Math.sin(g) * 700;
        if (bay) { if (x < TG.x0 || y < TG.y0 || x > TG.x1 || y > TG.y1) continue; }
        else { const o = this.fzO(x, y); if (o < 0 || !this.fzLuoi?.[o]) continue; }
        const diem = xaNhat(x, y);
        if (diem > tot) { tot = diem; f.tronX = x; f.tronY = y; }
      }
      if (tot === -Infinity) { f.tronX = f.x; f.tronY = f.y; }
    }
    const toc = FZ_TOC_DANH * fzToc(f);
    if (bay) {
      const dx = f.tronX! - f.x, dy = f.tronY! - f.y, d = hyp(dx, dy);
      if (d > 1) { const b = Math.min(d, toc * FZ_TRUY_GAP * dt); f.x += (dx / d) * b; f.y += (dy / d) * b; if (Math.abs(dx) > 5) f.lat = dx < 0; }
    } else {
      const w = this.fzDuongToi(f.tronX!, f.tronY!);
      this.fzDuoi(f, w.x, w.y, toc, dt);
    }
    return true;
  }

  /** Frieza: tự hồi máu, đi tuần / đánh nhau, chiêu đặc biệt biến thành Golden Frieza (chỉ bắt đầu khi nhân vật nhìn thấy; chữ / nổ qua chuGa() / vetGa()) */
  private capNhatFz(dt: number): void {
    const f = this.frieza;
    if (this.trieuFz && (this.trieuFz.t -= dt) <= 0) this.fzTrieuHet();
    if (f.chet) { f.tChet += dt; return; }
    f.nhay = Math.max(0, f.nhay - dt);
    f.danh = Math.max(0, f.danh - dt);
    f.choDanh -= dt;
    f.choChuong -= dt;
    f.biDanh = (f.biDanh ?? FZ_HOI_CHO) + dt;
    this.fzTangSuc(f, dt);
    const max = fzHpMax(f);
    if (f.hp < max && f.bien < 0 && f.biDanh >= FZ_HOI_CHO) f.hp = Math.min(max, f.hp + FZ_HOI_MAU * fzGap(f) * dt);
    this.fzKiemTraDo(max);
    const cao = fzVang(f) ? 768 * FZ_VANG_TO * 0.4 : 120;
    // Bỏ chạy câu giờ ưu tiên hơn đi ăn hồi máu; chạy xong vì đã hồi biến hình thì biến Golden Frieza ngay (dù không ai nhìn thấy)
    const dangChay = f.tron !== undefined;
    const an = this.fzBoChay(dt) || this.fzHoiPhuc(dt);
    const bienNgay = dangChay && f.tron === undefined && fzTrang(f) && f.hoiVang <= 0;
    const thay = bienNgay || (!an && (this.nvThay(f.x, f.y - cao, 300, 60) || this.fzVangThay()));
    // Nhận ra nhân vật ở bất kỳ đâu trên thần điện và đuổi đánh (chống câu giờ); chưởng / biến hình chỉ khi nhân vật nhìn thấy Frieza
    const muc = an ? null : this.fzMuc();
    // Không có ai đi bộ để đánh mà máy bay / phi thuyền đang chở Mabu / Zinbu trong tầm nhìn riêng: chưởng vào xe (không cho chạy thoát)
    const xe = an || muc ? null : this.xeChoFz();
    if ((muc || xe) && !f.chien) f.chien = true;
    else if (!an && !muc && !xe && f.chien && f.bien < 0 && !f.nap && (!this.fzTruyHt || trongThan(f.x, f.y))) fzVeDuong(f);
    let gan: NguoiChoi | null = muc;
    if (!gan) {
      let dMin = Infinity;
      for (const n of this.nguoi) {
        if (n.vang || n.het) continue;
        const d = hyp(n.x - f.x, n.y - f.y);
        if (d < dMin) { dMin = d; gan = n; }
      }
    }
    const su = capNhatFrieza(f, dt, thay && !f.nap && f.danh <= 0, gan?.x);
    if (f.chien && (f.bien < 0 || fzDo(f)) && !an) {
      if (!muc && (xe || f.nap?.xe)) this.fzBanXe(xe, dt);
      else this.fzChien(muc, thay, dt);
    }
    // Truy sát: ra khỏi thần điện thì bay lơ lửng (qua vực, qua tường vườn). Chỉ kẹp trong tường vườn khi cả Frieza lẫn mục tiêu
    // đều ở trong vườn; không thì kẹp theo TG (trước kẹp theo vị trí nên vào vườn rồi là kẹt luôn, không bay ra đảo được)
    f.bay = (this.fzTruyHt || an) && !trongThan(f.x, f.y);
    if (this.fzTruyHt || an) giuTrongMap(f, LE_FZ, f.bay, trongVuon(f.x, f.y) && muc && trongVuon(muc.x, muc.y) ? 'vuon' : 'dao');
    else giuTrongMap(f, LE_FZ, false, 'dao');
    if (!su) return;
    const tamY = f.y - 768 * FZ_VANG_TO * 0.4;
    if (su === 'aura') {
      this.vetGa({ id: this.id++, x: f.x, y: tamY, t: 0, loai: 'chay', co: 1.8 });
      if (this.nvThay(f.x, tamY, 300, 60)) this.rungMan(0.3, 9);
    } else if (su === 'phong') {
      const huong = f.lat ? -1 : 1;
      this.vetGa({ id: this.id++, x: f.x + huong * 160, y: tamY - 40, t: 0, loai: 'chay', co: 2.6 });
      this.vetGa({ id: this.id++, x: f.x, y: f.y, t: 0, loai: 'bui' });
      if (this.nvThay(f.x, tamY, 300, 60)) this.rungMan(0.45, 14);
    } else if (su === 'hetDo') {
      this.vetGa({ id: this.id++, x: f.x, y: f.y - 120, t: 0, loai: 'chay', co: 1.2 });
    } else if (su === 'het') {
      this.vetGa({ id: this.id++, x: f.x, y: tamY, t: 0, loai: 'chay', co: 1.2 });
    }
  }

  private gyTrenCam(): boolean {
    return this.nvThay(this.ginyu.x, this.ginyu.y - GY_TAM_CAO, 300, 60);
  }

  /** "Sức" để chọn người lao vào: máu × sức mạnh (đậu thần tính thêm theo tỉ lệ với đòn Đấm) */
  private gySuc(p: number): number {
    const n = this.nguoi[p];
    return Math.max(0, n.hp) * ((n.suc ?? 1) + (n.satDau ?? 0) / 50);
  }

  /** Đồng đội của người bị sao chép (bản sao bám theo người này như người thật, có dây buộc khi xa) */
  private gyDongDoi(): NguoiChoi | undefined {
    const s = this.ginyu.sao;
    const b = s ? this.nguoi[1 - s.p] : undefined;
    return b && !b.vang && !b.het ? b : undefined;
  }



  /** Trúng người p: thành bản sao y hệt người đó (animation, thanh máu), máu = GY_SAO_TI_LE_DAU (lần đầu) / GY_SAO_TI_LE người đó */
  private gyBienSao(p: number, p2?: number): void {
    const g = this.ginyu, n = this.nguoi[p];
    const suc = n.suc ?? 1;
    // Không thấy Mabu / Zinbu mà gặp Super Bư (đang hợp thể, người mang thân): biến thành bản sao Super Bư, sống lâu như Super Bư (HOP_THE_T)
    const sb = this.hopThe?.chu === p;
    g.ki = n.ki;
    // Hai bản sao (Mabu + Zinbu) dùng chung một vũng máu: máu tính theo người nhiều máu hơn trong hai người bị nhập
    const n2 = p2 !== undefined ? this.nguoi[p2] : undefined;
    const hpBase = Math.max(1, n.hp, n2 ? n2.hp : 0);
    const heSo = (g.suc ?? 1) * (1 + GY_HOI_MAU * (g.hoiSinh ?? 0));
    // Lần nhập đầu tiên máu bản sao = GY_SAO_TI_LE_DAU (120%), từ lần sau GY_SAO_TI_LE (80%) máu người bị nhập
    const tiLe = g.daNhap || g.truoc ? GY_SAO_TI_LE : GY_SAO_TI_LE_DAU;
    g.daNhap = true;
    const hpMax = Math.max(1, Math.round(hpBase * tiLe * heSo));
    const sat = [0, 1, 2].map((i) => Math.round(((sb ? this.satNv(p, i) : SAT_THUONG[i]![n.ki]!) * suc + (n.satDau ?? 0)) * GY_SAO_SAT)) as [number, number, number];
    // Từ lần biến hình thứ 2: máu bản sao = GY_SAO_TI_LE máu người bị sao chép CHỈ khi mức đó cao hơn máu tối đa của bản trước
    // (bản trước nhân theo suc / hồi sinh hiện tại); người bị sao chép ít máu hơn thì giữ nguyên máu bản trước, không cộng dồn.
    // Sát thương cũng vậy: người bị sao chép đánh yếu hơn (tổng 3 đòn) thì giữ sát thương bản trước.
    // Thanh máu trên đầu vẫn theo người bị sao chép (`hpGia`) để lừa, máu thật hiện trên thanh đen.
    // Bản sao Super Bư luôn theo đúng Super Bư và không làm mốc cho lần sau (để bản sao Mabu / Zinbu sau đó không mang sức Super Bư)
    const tr = g.truoc;
    const trMax = tr ? Math.max(1, Math.round(tr.hpMax * heSo / Math.max(0.01, tr.heSo))) : 0;
    const tong = (a: number[]) => a[0]! + a[1]! + a[2]!;
    // Máu còn lại của bóng ma trước lần nhập này (bản sao Super Bư không tính: lấy máu đã cất trước khi nhập Super Bư)
    // Phần máu cộng thêm theo số lần nhập (GY_NHAP_MAU × nhapLan) không tính vào máu gốc: trừ ra trước, cộng lại theo lần nhập mới ở dưới
    const lanCu = g.nhapLan ?? 0;
    const hpGoc = g.hpCu ?? Math.max(1, g.hp - GY_NHAP_MAU * lanCu);
    const hpCon = tr ? Math.max(1, Math.round(hpGoc * heSo / Math.max(0.01, tr.heSo))) : 0;
    // Từ lần nhập thứ 2: chỉ lấy được 80% máu người bị nhập khi mức đó cao hơn máu bóng ma đang còn; ít hơn thì không lấy thêm gì
    // (giữ nguyên máu đang còn, vết thương cũ không được hồi lại)
    const giuMau = !sb && !!tr && hpMax <= hpCon;
    if (sb) g.hpCu = hpGoc;
    else g.hpCu = undefined;
    g.hpMax = sb || !tr ? hpMax : Math.max(trMax, hpMax);
    // Lần nhập đầu (120%): thanh máu trên đầu vẫn theo máu thật của người bị nhập để không lộ
    const hpNguoi = Math.max(1, Math.round(hpBase * heSo));
    g.hpGia = sb ? undefined : tiLe !== GY_SAO_TI_LE ? hpNguoi : hpMax < g.hpMax ? hpMax : undefined;
    g.sat = !sb && tr && tong(sat) < tong(tr.sat) ? [...tr.sat] : sat;
    g.hp = sb || !tr ? g.hpMax : giuMau ? hpCon : hpMax;
    // Mốc "giữ chỉ số cũ" cho lần sau tính theo GY_SAO_TI_LE (80%), không theo 120% của lần nhập đầu
    if (!sb) g.truoc = { hpMax: tiLe === GY_SAO_TI_LE ? g.hpMax : Math.max(1, Math.round(hpBase * GY_SAO_TI_LE * heSo)), sat: [...g.sat], heSo };
    // Mỗi lần nhập (lũy kế): +GY_NHAP_MAU máu và +GY_NHAP_SAT sát thương mỗi đòn × số lần đã nhập (mốc `truoc` giữ chỉ số gốc, chưa cộng)
    const lan = Math.min(GY_NHAP_TOI_DA, lanCu + 1);
    g.nhapLan = lan;
    const themSat = GY_NHAP_SAT * lan;
    g.hp += GY_NHAP_MAU * lan;
    g.hpMax += GY_NHAP_MAU * lan;
    g.sat = g.sat.map((v) => v + themSat) as [number, number, number];
    // Thanh máu trên đầu mỗi bản sao chỉ tính phần máu của người nó sao chép
    const gia = g.hpGia ?? g.hpMax;
    if (n2) g.hpGia = Math.max(1, gia * Math.max(1, n.hp) / hpBase);
    // Máu tối đa (thanh đen) không bao giờ thấp hơn máu đang có (giữ máu cũ / lần nhập đầu 120% cao hơn mốc 80%)
    g.hpMax = Math.max(g.hpMax, g.hp);
    g.toi = undefined;
    g.lao = undefined;
    g.quang = undefined;
    g.khieu = undefined;
    g.socola = undefined;
    // Đứng chồng lên người thật (lệch rất ít) để không ai biết ai là ai
    g.x = n.x + ngauNhien(-30, 30);
    g.y = n.y + ngauNhien(-10, 10);
    this.gyGiu(LE_NV);
    g.sao = { p, con: sb ? HOP_THE_T : GY_SAO_T, danh: ngauNhien(GY_SAO_DANH[0], GY_SAO_DANH[1]), nhom: 0, doi: 0, di: false, sb };
    const nv = new NhanVat(sb ? SUPER_BU : NHAN_VAT[n.ki]!);
    nv.lat = n.nv.lat;
    this.gyNv = nv;
    this.vetGa({ id: this.id++, x: n.x, y: n.y - 80, t: 0, loai: 'no' });
    this.vetGa({ id: this.id++, x: n.x, y: n.y, t: 0, loai: 'bui' });
    this.chuGa({ id: this.id++, x: n.x, y: n.y - 330, text: sb ? 'Super Bư thật? Super Bư giả?' : n.ki === 2 ? 'Vegeta thật? Vegeta giả?' : 'Bư thật? bư giả?', mau: '#c39bff', t: 0 });
    this.rungMan(0.25, 9);
    // Bản sao thứ hai (người kia): chung máu, sát thương / hình theo đúng người đó
    const b = this.gy2;
    if (!n2 || p2 === undefined || !b) return;
    b.ki = n2.ki;
    b.sat = [0, 1, 2].map((i) => Math.round((SAT_THUONG[i]![n2.ki]! * (n2.suc ?? 1) + (n2.satDau ?? 0)) * GY_SAO_SAT) + themSat) as [number, number, number];
    b.hpGia = Math.max(1, gia * Math.max(1, n2.hp) / hpBase);
    b.lao = b.quang = b.khieu = b.socola = b.toi = b.nghi = undefined;
    b.nhay = 0;
    b.x = n2.x + ngauNhien(-30, 30);
    b.y = n2.y + ngauNhien(-10, 10);
    b.sao = { p: p2, con: GY_SAO_T, danh: ngauNhien(GY_SAO_DANH[0], GY_SAO_DANH[1]), nhom: 0, doi: 0, di: false };
    const nv2 = new NhanVat(NHAN_VAT[n2.ki]!);
    nv2.lat = n2.nv.lat;
    this.gyNv2 = nv2;
    this.gyPhu(() => this.gyGiu(LE_NV));
    this.vetGa({ id: this.id++, x: n2.x, y: n2.y - 80, t: 0, loai: 'no' });
    this.vetGa({ id: this.id++, x: n2.x, y: n2.y, t: 0, loai: 'bui' });
    this.chuGa({ id: this.id++, x: n2.x, y: n2.y - 330, text: n2.ki === 2 ? 'Vegeta thật? Vegeta giả?' : 'Bư thật? bư giả?', mau: '#c39bff', t: 0 });
  }

  // ─── Bóng ma tách đôi: bản sao thứ hai `gy2` ───
  // Mọi hàm bóng ma làm việc trên `this.ginyu` / `this.gyNv`; muốn chạy cho thân thứ hai thì đổi chỗ tạm thời (`gyPhu()`).
  // Phần dùng chung (máu, chết, hồi sinh, mốc nhập) chép từ thân đang hoạt động sang thân kia mỗi lần đổi.
  /** Thân bóng ma thứ hai (lao / bản sao người còn lại khi không hợp thể); null = chỉ có một */
  gy2: Ginyu | null = null;
  gyNv2: NhanVat | null = null;
  gyView2 = false;
  private gyTruocDay2: { x: number; y: number } | null = null;
  private gyDangDoi = false;

  private gyDoi(): void {
    const a = this.ginyu, b = this.gy2!;
    b.hp = a.hp; b.hpMax = a.hpMax; b.hpCu = a.hpCu; b.suc = a.suc; b.hoiSinh = a.hoiSinh; b.choHoi = a.choHoi;
    b.chet = a.chet; b.tChet = a.tChet; b.daNhap = a.daNhap; b.nhapLan = a.nhapLan; b.truoc = a.truoc; b.hopHoi = a.hopHoi; b.hx = a.hx; b.hy = a.hy;
    this.ginyu = b; this.gy2 = a;
    [this.gyNv, this.gyNv2] = [this.gyNv2, this.gyNv];
    [this.gyView, this.gyView2] = [this.gyView2, this.gyView];
    [this.gyTruocDay, this.gyTruocDay2] = [this.gyTruocDay2, this.gyTruocDay];
    this.gyDangDoi = !this.gyDangDoi;
  }

  /** Chạy `fn` cho thân bóng ma thứ hai (không có thì bỏ qua, trả undefined) */
  gyPhu<T>(fn: () => T): T | undefined {
    if (!this.gy2 || this.gyDangDoi) return undefined;
    this.gyDoi();
    try { return fn(); } finally { this.gyDoi(); }
  }

  /** Chạy `fn` cho từng thân bóng ma (id đánh dấu đạn: -1 thân chính, -6 thân thứ hai); fn trả true thì dừng */
  private gyMoiThan(fn: (id: number) => boolean | void): boolean {
    if (fn(-1)) return true;
    return !!this.gyPhu(() => fn(-6));
  }

  /** Bỏ thân thứ hai (tan vào không khí) */
  private gyBoPhu(no = true): void {
    const b = this.gy2;
    if (b && no) this.vetGa({ id: this.id++, x: b.x, y: b.y - 80, t: 0, loai: 'no' });
    this.gy2 = null;
    this.gyNv2 = null;
    this.gyHopCho = 0;
    this.gyView2 = false;
    this.gyTruocDay2 = null;
  }

  /** Cập nhật thân thứ hai (lao / bản sao) rồi ghép kết quả: cả hai lao tới nơi thì cùng biến bản sao; một thân hụt thì thân kia đi tiếp một mình */
  private gyCapNhatPhu(dt: number): void {
    if (!this.gy2) return;
    this.gyPhu(() => {
      const g = this.ginyu;
      g.nhay = Math.max(0, g.nhay - dt);
      g.danh = Math.max(0, g.danh - dt);
      if (g.sao) this.gyCapNhatSao(dt);
      else if (g.lao !== undefined) this.gyLao(dt);
    });
    const a = this.ginyu, b = this.gy2;
    if (!b || a.chet) return;
    if (!b.sao && b.lao === undefined) { this.gyBoPhu(); return; }
    if (b.lao !== undefined && !a.sao && a.lao === undefined) {
      // Thân chính lao hụt: thân thứ hai thành thân chính, lao tiếp một mình
      b.hp = a.hp; b.hpMax = a.hpMax; b.hpCu = a.hpCu; b.daNhap = a.daNhap; b.nhapLan = a.nhapLan; b.truoc = a.truoc; b.hopHoi = a.hopHoi;
      this.ginyu = b;
      this.gyBoPhu(false);
      return;
    }
    if (a.lao !== undefined && a.toi && b.lao !== undefined && b.toi && a.muc !== undefined && b.muc !== undefined) { this.gyBienSao(a.muc, b.muc); return; }
    // Hai bản sao đang đi về phía nhau: đủ gần (hoặc đã đi GY_HOP_CHO giây, tránh kẹt dây buộc / địa hình) thì tự hợp thể; đang hoá socola
    // hoặc còn hồi chiêu hợp thể (GY_HOP_HOI, từ lần 2) thì chờ
    if (a.sao && b.sao && (a.hopHoi ?? 0) <= 0 && (a.socola ?? 0) <= 0 && (b.socola ?? 0) <= 0) {
      this.gyHopCho += dt;
      if (hyp(a.x - b.x, a.y - b.y) <= GY_HOP_GAN || this.gyHopCho >= GY_HOP_CHO) this.gyTuHopThe();
    }
  }

  // ─── Bóng ma Goku triệu hồi Cell đỏ / Frieza (mỗi GY_TRIEU_NHIP giây một con) ───
  /** Frieza đang được triệu hồi: t = giây còn lại (hết giờ / bị hạ thì tan đi, không thưởng). Chỉ khác null khi đang chạy cho Frieza triệu hồi (`fzPhu()`) */
  trieuFz: { t: number } | null = null;
  /** Frieza triệu hồi: một thân Frieza riêng (Frieza thật còn sống hay đã chết đều vậy), chạy bằng cách đổi chỗ tạm với `frieza` (`fzPhu()`), không lưu ván */
  private fzSao: { f: Frieza; t: number; view: boolean; kc: Int32Array | null; kcO: number; kcT: number; ne: number; neT: number } | null = null;
  private fzDangDoi = false;
  /** Sức mạnh Cell đỏ lúc vừa chết (lưu ván) */
  private cellDoChet: { suc?: number; satDau?: number; hpThem?: number } | null = null;

  /** Frieza đuổi Mabu / Zinbu ở bất kỳ đâu: truy sát phút 10 hoặc đang bị triệu hồi */
  private get fzTruyHt(): boolean {
    return this.fzTruy || !!this.trieuFz;
  }

  /** Đổi chỗ Frieza thật với Frieza triệu hồi (cả trạng thái tìm đường / né vật cản và cờ vẽ) */
  private fzDoi(): void {
    const s = this.fzSao!;
    [this.frieza, s.f] = [s.f, this.frieza];
    [this.fzView, s.view] = [s.view, this.fzView];
    [this.fzKc, s.kc] = [s.kc, this.fzKc];
    [this.fzKcO, s.kcO] = [s.kcO, this.fzKcO];
    [this.fzKcT, s.kcT] = [s.kcT, this.fzKcT];
    [this.fzNe, s.ne] = [s.ne, this.fzNe];
    [this.fzNeT, s.neT] = [s.neT, this.fzNeT];
    this.fzDangDoi = !this.fzDangDoi;
    this.trieuFz = this.fzDangDoi ? s : null;
  }

  /** Chạy `fn` cho Frieza triệu hồi (không có thì bỏ qua, trả undefined) */
  fzPhu<T>(fn: () => T): T | undefined {
    if (!this.fzSao || this.fzDangDoi) return undefined;
    this.fzDoi();
    try { return fn(); } finally { this.fzDoi(); }
  }

  /** Chạy `fn` cho Frieza thật rồi Frieza triệu hồi (id đánh dấu đạn: -2 thật, -7 triệu hồi); fn trả true thì dừng */
  private fzMoiThan(fn: (id: number) => boolean | void): boolean {
    if (fn(-2)) return true;
    return !!this.fzPhu(() => fn(-7));
  }

  /** Giây đã chờ kể từ lúc không còn trùm triệu hồi nào sống (đủ GY_TRIEU_NHIP thì triệu hồi con mới), không lưu ván */
  private gyTrieuCho = 0;

  /** Bóng ma Goku (mọi dạng) cứ GY_TRIEU_NHIP giây triệu hồi MỘT trùm: Cell đỏ hoặc Frieza (50 / 50). Chỉ một con mỗi lúc: con trước
   *  còn sống thì không triệu hồi, con trước chết thì đếm lại từ đầu. Chỉ khi có người trên núi đá (hoặc bóng ma đang truy sát);
   *  mọi người rời núi thì trùm triệu hồi tan đi */
  private gyTrieuNhip(dt: number): void {
    const conSong = this.cell.some((c) => c.trieu !== undefined && !c.chet) || (!!this.fzSao && !this.fzSao.f.chet);
    if (!this.gyTruy && !this.nguoi.some((n) => !n.vang && !n.het && trongNui(n.x, n.y, GY_NUI_LE))) {
      if (conSong) this.trieuTan();
      this.gyTrieuCho = 0;
      return;
    }
    if (conSong) { this.gyTrieuCho = 0; return; }
    if ((this.gyTrieuCho += dt) < GY_TRIEU_NHIP) return;
    this.gyTrieuCho = 0;
    this.gyTrieuHoi(Math.random() < 0.5);
  }

  /** Bóng ma triệu hồi Cell đỏ (`cell` đúng) hoặc Frieza cạnh mình, đánh Mabu / Zinbu ở bất kỳ đâu GY_TRIEU_T giây (bị hạ, bóng ma chết, mọi người rời núi thì tan sớm).
   *  Trùm đã chết thì gọi hồn trùm đó (Cell đỏ sức như lúc vừa chết, Frieza đầy máu); trùm còn sống thì tạo một bản sao của nó. Đánh đủ 100% sức mạnh */
  private gyTrieuHoi(cell: boolean): void {
    const g = this.ginyu;
    const v = { x: g.x + (Math.random() < 0.5 ? -420 : 420), y: g.y + ngauNhien(-60, 60) };
    giuTrongMap(v, LE_NV, false, 'dao');
    const cd = this.cellDo;
    if (cell) {
      this.trieuCell(v, g.x, cd ? { suc: cd.suc, satDau: cd.satDau, hpThem: cd.hpThem } : this.cellDoChet ?? {});
    } else {
      const f = taoFrieza();
      f.x = v.x; f.y = v.y; f.lat = v.x > g.x; f.chien = true; f.nghi = 0; f.choChuong = 0; f.hoiLan = FZ_HOI_LAN; f.tronLan = FZ_TRON_LAN;
      f.hpThem = this.frieza.hpThem; f.satThem = this.frieza.satThem; f.hp = fzHpMax(f);
      if (this.fzSao) this.fzPhu(() => this.fzTrieuHet());
      this.fzSao = { f, t: GY_TRIEU_T, view: false, kc: null, kcO: -1, kcT: -1, ne: 1, neT: 0 };
      this.vetGa({ id: this.id++, x: v.x, y: v.y - 150, t: 0, loai: 'chay', co: 1.6 });
    }
    const ten = cell ? `${cd ? 'BẢN SAO ' : ''}CELL ĐỎ` : `${this.frieza.chet ? '' : 'BẢN SAO '}FRIEZA`;
    this.chuGa({ id: this.id++, x: g.x, y: g.y - 420, text: `☠ BÓNG MA GOKU TRIỆU HỒI ${ten}!`, mau: '#ff5ad1', t: 0 });
    this.rungMan(0.3, 10);
  }

  /** Cell đỏ triệu hồi (đủ sức `sm`, đầy máu theo hpThem) ở chỗ v */
  private trieuCell(v: { x: number; y: number }, gx: number, sm: { suc?: number; satDau?: number; hpThem?: number }): void {
    for (const c of this.cell) if (c.trieu !== undefined && !c.chet) this.cellTrieuHet(c);
    this.cell.push({
      id: this.id++, cap: SO_CAP - 1, dao: CELL_NGOI_DAO, x: v.x, y: v.y, hx: v.x, hy: v.y, hp: CELL_HP[SO_CAP - 1]! + (sm.hpThem ?? 0),
      lat: v.x > gx, phase: 0, chay: false, dx: v.x, dy: v.y, doi: 0, choDanh: 0, danh: 0, nhay: 0, chet: false, tChet: 0,
      suc: sm.suc ?? 1, satDau: sm.satDau ?? 0, hpThem: sm.hpThem, hoi: 'xong', trieu: GY_TRIEU_T,
    });
    this.vetGa({ id: this.id++, x: v.x, y: v.y - 150, t: 0, loai: 'chay', co: 1.6 });
  }

  /** Cell đỏ triệu hồi hết giờ: tan đi (không thưởng) */
  private cellTrieuHet(c: Cell): void {
    c.trieu = undefined;
    c.chet = true;
    c.hp = 0;
    c.tChet = CELL_CHET_T;
    this.vetGa({ id: this.id++, x: c.x, y: this.tamCell(c).y, t: 0, loai: 'no' });
  }

  /** Frieza triệu hồi hết giờ: tan đi (không thưởng). Chạy trong `fzPhu()` */
  private fzTrieuHet(): void {
    const f = this.frieza;
    this.trieuFz = null;
    if (f.chet) return;
    this.vetGa({ id: this.id++, x: f.x, y: f.y - 120, t: 0, loai: 'no' });
    f.nap = undefined; f.danh = 0; f.bien = -1; f.vang = 0; f.doT = 0;
    f.chet = true; f.hp = 0; f.tChet = FZ_CHET_T;
  }

  /** Bóng ma chết: mọi trùm đang bị triệu hồi tan theo */
  private trieuTan(): void {
    for (const c of this.cell) if (c.trieu !== undefined && !c.chet) this.cellTrieuHet(c);
    this.fzPhu(() => this.fzTrieuHet());
  }

  /** Giây hai bản sao đã đi về phía nhau (chưa hợp thể) */
  private gyHopCho = 0;

  /** Hai bản sao Mabu + Zinbu tự hợp thể thành bản sao Super Bư GY_HOP_T giây: máu × GY_HOP_GAP, sát thương = HOP_THE_SAT_GAP × (đòn hai bản sao cộng lại).
   *  Người mang thân như hợp thể thật: người bị sao chép nhiều máu hơn (bằng nhau thì Mabu).
   *  Chỉ có một bản sao (không có `gy2`): tự biến Super Bư giả như người chơi 1 người, sát thương = HOP_THE_SAT_GAP × đòn của chính nó */
  private gyTuHopThe(): void {
    const a = this.ginyu, b = this.gy2, sa = a.sao!, sb = b?.sao;
    let chu = sa.p;
    if (b && sb) {
      const na = this.nguoi[sa.p]!, nb = this.nguoi[sb.p]!;
      chu = na.hp > nb.hp || (na.hp === nb.hp && na.ki === 0) ? sa.p : sb.p;
      a.x = (a.x + b.x) / 2;
      a.y = (a.y + b.y) / 2;
    }
    a.sat = [0, 1, 2].map((i) => Math.round(HOP_THE_SAT_GAP * (a.sat[i]! + (b && sb ? b.sat[i]! : 0)))) as [number, number, number];
    a.hpMax = Math.max(1, Math.round(a.hpMax * GY_HOP_GAP));
    a.hp = Math.max(1, Math.round(a.hp * GY_HOP_GAP));
    a.hpGia = undefined;
    a.ki = this.nguoi[chu]!.ki;
    a.socola = undefined;
    a.sao = { p: chu, con: GY_HOP_T, danh: ngauNhien(GY_SAO_DANH[0], GY_SAO_DANH[1]), nhom: 0, doi: 0, di: false, sb: true, tu: true };
    const nv = new NhanVat(SUPER_BU);
    nv.lat = this.gyNv?.lat ?? false;
    this.gyNv = nv;
    this.gyBoPhu(false);
    this.gyGiu(LE_NV);
    this.vetGa({ id: this.id++, x: a.x, y: a.y - 120, t: 0, loai: 'chay', co: 1.6 });
    this.vetGa({ id: this.id++, x: a.x, y: a.y, t: 0, loai: 'bui' });
    this.chuGa({ id: this.id++, x: a.x, y: a.y - 380, text: 'Super Bư thật? Super Bư giả?', mau: '#c39bff', t: 0 });
    this.rungMan(0.35, 11);
  }

  /** Hết GY_SAO_T giây: bản sao tan ra, trở lại hình bóng ma (bất khả xâm phạm) rồi lại khiêu khích */
  private gyHetSao(): void {
    const g = this.ginyu;
    // Hết hợp thể tự thân: máu chia lại theo GY_HOP_GAP (giữ phần trăm máu); sát thương tính lại ở lần nhập kế tiếp
    if (g.sao?.tu) {
      g.hopHoi = GY_HOP_HOI;
      g.hpMax = Math.max(1, Math.round(g.hpMax / GY_HOP_GAP));
      g.hp = Math.max(1, Math.round(g.hp / GY_HOP_GAP));
    }
    g.sao = undefined;
    g.socola = undefined;
    g.nhay = 0;
    this.gyNv = null;
    g.nghi = GY_NGHI_T;
    const tam = this.tamGy();
    this.vetGa({ id: this.id++, x: g.x, y: g.y - 80, t: 0, loai: 'no' });
    this.chuGa({ id: this.id++, x: tam.x, y: tam.y - 200, text: '👻 BÓNG MA GOKU HIỆN HÌNH!', mau: '#9fe8ff', t: 0 });
  }

  /** Bóng ma chết hẳn: hoá viên ngọc rồng GY_NGOC_SAO sao ở chỗ nó chết (chưa nhặt, chưa nằm trên đất); trả true nếu vừa rơi ngọc */
  private gyRoiNgoc(): boolean {
    const g = this.ginyu;
    if (this.ngocNhat.includes(GY_NGOC_SAO) || this.vatPham.some((v) => v.loai === 'ngoc' && v.sao === GY_NGOC_SAO)) return false;
    const v = { x: g.x, y: g.y };
    giuTrongMap(v, LE_VP, false, 'dao');
    this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'ngoc', sao: GY_NGOC_SAO });
    return true;
  }

  /** Xác bản sao mờ hết mà còn lượt hồi sinh: sống lại thành bóng ma tại chỗ, né +GY_HOI_NE, máu bản sao +GY_HOI_MAU */
  private gyHoiSinh(): void {
    const g = this.ginyu;
    const k = (g.hoiSinh ?? 0) + 1;
    g.hoiSinh = k;
    g.choHoi = undefined;
    g.chet = false;
    g.tChet = 0;
    g.sao = undefined;
    g.socola = undefined;
    g.lao = undefined;
    g.khieu = undefined;
    g.muc = undefined;
    g.nhay = 0;
    g.hp = g.hpMax = GY_HP_GOC;
    this.gyNv = null;
    this.gyBoPhu(false);
    g.nghi = GY_NGHI_T;
    const tam = this.tamGy();
    this.vetGa({ id: this.id++, x: g.x, y: g.y - 80, t: 0, loai: 'no' });
    this.vetGa({ id: this.id++, x: g.x, y: g.y, t: 0, loai: 'bui' });
    this.chuGa({ id: this.id++, x: tam.x, y: tam.y - 300, text: `👻 BÓNG MA GOKU HỒI SINH! (${k}/${GY_HOI_SINH})`, mau: '#c39bff', t: 0 });
    this.chuGa({ id: this.id++, x: tam.x, y: tam.y - 250, text: `NÉ +${Math.round(GY_HOI_NE * k * 100)}% · MÁU +${Math.round(GY_HOI_MAU * k * 100)}%`, mau: '#9fe8ff', t: 0 });
    this.rungMan(0.3, 10);
  }

  private capNhatGinyu(dt: number): void {
    const g = this.ginyu;
    if (g.chet) {
      g.tChet += dt;
      if (this.gyNv) this.gyNv.capNhat(dt, false);
      if (this.gyNv2) this.gyNv2.capNhat(dt, false);
      if (g.choHoi && g.tChet >= GY_CHET_T) this.gyHoiSinh();
      return;
    }
    g.nhay = Math.max(0, g.nhay - dt);
    g.danh = Math.max(0, g.danh - dt);
    if (g.hopHoi) g.hopHoi = Math.max(0, g.hopHoi - dt);
    this.gyTrieuNhip(dt);
    const xe = g.lao === undefined ? this.xeChoGy() : null;
    if (xe) this.gyBanXe(xe);
    if (g.sao) {
      this.gyCapNhatSao(dt);
      this.gyCapNhatPhu(dt);
      // Chỉ một bản sao (không có thân thứ hai): làm bản sao đủ GY_SOLO_CHO giây thì tự biến Super Bư giả như người chơi 1 người (A + B)
      const s = g.sao;
      if (s && !s.sb && !this.gy2 && !g.chet && (g.hopHoi ?? 0) <= 0 && (g.socola ?? 0) <= 0 && GY_SAO_T - s.con >= GY_SOLO_CHO) this.gyTuHopThe();
      return;
    }
    // ── Dạng bóng ma ──
    if (g.lao !== undefined) { this.gyLao(dt); this.gyCapNhatPhu(dt); return; }
    if (this.gy2) this.gyBoPhu();
    // "Một chấm": ở nhà và không ai ở gần thì không tính gì thêm
    if (!xe && !this.gyTruy && g.khieu === undefined && Math.abs(g.x - g.hx) + Math.abs(g.y - g.hy) < 30 && !this.nguoi.some((n) => !n.vang && trongNui(n.x, n.y, GY_NUI_LE))) {
      g.chay = false;
      return;
    }
    g.phase += dt;
    const thay = this.nguoi.map((_, p) => p).filter((p) => this.gyThay(p));
    if (g.nghi !== undefined) {
      g.chay = false;
      if ((g.nghi -= dt) <= 0) g.nghi = undefined;
      return;
    }
    // Truy sát: người gần nhất còn xa (hoặc chạy xa khi đang khiêu khích) thì bay thẳng tới với tốc độ lao, qua vực / tường vườn
    if (this.gyTruy && thay.length) {
      const gan = this.nguoi[thay.reduce((a, b) => (hyp(this.nguoi[a]!.x - g.x, this.nguoi[a]!.y - g.y) <= hyp(this.nguoi[b]!.x - g.x, this.nguoi[b]!.y - g.y) ? a : b))]!;
      const d = hyp(gan.x - g.x, gan.y - g.y);
      if (d > (g.khieu !== undefined ? GY_LAO_QUANG : GY_TRUY_GAN)) {
        g.khieu = undefined;
        const b = Math.min(d, GY_LAO_TOC * dt);
        g.x += ((gan.x - g.x) / d) * b;
        g.y += ((gan.y - g.y) / d) * b;
        this.gyGiu(LE_GY, true);
        g.chay = true;
        if (Math.abs(gan.x - g.x) > 5) g.lat = gan.x > g.x;
        return;
      }
    }
    if (g.khieu !== undefined) {
      // Khiêu khích: đứng yên quay mặt về người gần nhất; ai cũng mất dạng thì thôi
      g.chay = false;
      if (!thay.length) { g.khieu = undefined; return; }
      const gan = this.nguoi[thay.reduce((a, b) => (hyp(this.nguoi[a]!.x - g.x, this.nguoi[a]!.y - g.y) <= hyp(this.nguoi[b]!.x - g.x, this.nguoi[b]!.y - g.y) ? a : b))]!;
      g.lat = gan.x > g.x;
      if ((g.khieu -= dt) > 0) return;
      g.khieu = undefined;
      // Đang hợp thể: chỉ lao vào thân Super Bư (người bị nhập đã ẩn) ⇒ một bản sao Super Bư. Không hợp thể mà thấy cả hai:
      // tách làm 2 bóng ma cùng lao (`gy2`), mỗi bóng vào một người ⇒ 2 bản sao (1 Mabu + 1 Zinbu). Chỉ một người thì lao vào người đó
      const chu = this.hopThe?.chu;
      const ds = chu !== undefined ? thay.filter((p) => p === chu) : thay;
      if (!ds.length) return;
      g.muc = ds.reduce((a, b) => (this.gySuc(b) > this.gySuc(a) ? b : a));
      g.lao = 0;
      g.quang = 0;
      g.toi = undefined;
      const khac = ds.find((p) => p !== g.muc);
      if (khac !== undefined) {
        this.gy2 = { ...g, sat: [...g.sat], muc: khac, sao: undefined, lat: !g.lat };
        this.gyNv2 = null;
        this.gyTruocDay2 = null;
      }
      this.chuGa({ id: this.id++, x: g.x, y: g.y - GY_TAM_CAO - 160, text: 'Chạy đâu cho thoát', mau: '#9fe8ff', t: 0 });
      return;
    }
    if (thay.length && this.gyTrenCam()) {
      g.khieu = GY_KHIEU_T;
      g.gap = true;
      g.chay = false;
      this.chuGa({ id: this.id++, x: g.x, y: g.y - GY_TAM_CAO - 160, text: '👻 lêu lêu lêu nhé', mau: '#c39bff', t: 0 });
      this.am.phat('gokuMa'); // tiếng hét kéo dài suốt khiêu khích → lao → biến hình
      return;
    }
    // Có người trên núi mà chưa ai nhìn thấy bóng ma: lượn tới người gần nhất (đuổi khắp núi, không cho câu giờ)
    if (thay.length) {
      const gan = this.nguoi[thay.reduce((a, b) => (hyp(this.nguoi[a]!.x - g.x, this.nguoi[a]!.y - g.y) <= hyp(this.nguoi[b]!.x - g.x, this.nguoi[b]!.y - g.y) ? a : b))]!;
      if (hyp(gan.x - g.x, gan.y - g.y) > 300) this.gyDiToi(gan.x, gan.y, dt);
      else g.chay = false;
      return;
    }
    // Không ai đi bộ mà xe chở người đang bay qua núi (truy sát: ở đâu cũng vậy): lượn theo dưới xe để bắn kamehameha
    if (xe && (this.gyTruy || trongNui(xe.gx, xe.gy))) {
      if (hyp(xe.gx - g.x, xe.gy - g.y) > QUAI_XE_TAM * 0.4) this.gyDiToi(xe.gx, xe.gy, dt);
      else g.chay = false;
      return;
    }
    // Truy sát mà không còn ai để đuổi: lơ lửng chờ tại chỗ (đang ở trên núi thì về giữa núi)
    if (this.gyTruy && !trongNui(g.x, g.y)) { g.chay = false; return; }
    // Không có ai trên núi: lượn về giữa núi
    if (hyp(g.hx - g.x, g.hy - g.y) > 20) this.gyDiToi(g.hx, g.hy, dt);
    else g.chay = false;
  }

  /**
   * Xe (máy bay / phi thuyền) chở Mabu / Zinbu mà bóng ma Goku (mọi dạng: bóng ma, bản sao, Super Bư giả) bắn được: xe ở trên / gần núi đá
   * (đang truy sát: ở đâu cũng được), trong tầm nhìn riêng QUAI_XE_NHIN tới thân xe, bóng ma trên camera
   */
  private xeChoGy(): ReturnType<Game['xeQuai']> {
    const g = this.ginyu, xe = this.xeQuai();
    if (!xe || (!this.gyTruy && !trongNui(xe.gx, xe.gy, QUAI_XE_NHIN))) return null;
    const y0 = g.y - GY_TAM_CAO;
    const dx = xe.x - g.x, dy = xe.y - y0;
    if (dx * dx + dy * dy > QUAI_XE_NHIN * QUAI_XE_NHIN || !this.trenCam(g.x, y0, 300)) return null;
    return xe;
  }

  /** Bóng ma Goku bắn kamehameha (chùm xanh, nhắm đón đầu) vào xe chở người mỗi GY_XE_HOI giây; chùm chạm thân xe là xe nổ, người rơi xuống */
  private gyBanXe(xe: NonNullable<ReturnType<Game['xeQuai']>>): void {
    if (this.gyXeCho > this.t) return;
    const g = this.ginyu;
    this.gyXeCho = this.t + GY_XE_HOI;
    const x0 = g.x + (xe.x < g.x ? -60 : 60), y0 = g.y - GY_TAM_CAO;
    const tx = xe.x + xe.vx * TIEC_CHUONG_T, ty = xe.y + xe.vy * TIEC_CHUONG_T;
    const dx = tx - x0, dy = ty - y0, d = hyp(dx, dy) || 1;
    const L = Math.min(QUAI_XE_TAM, d + 250);
    g.lat = xe.x > g.x;
    this.chuongTiec.push({ id: this.id++, k: 3.5, loai: 0, x0, y0, x1: x0 + (dx / d) * L, y1: y0 + (dy / d) * L, t: 0, xe: true });
    this.vetGa({ id: this.id++, x: x0, y: y0, t: 0, loai: 'chay', co: 0.5 });
    if (!this.gyXeBao) {
      this.gyXeBao = true;
      this.chuGa({ id: this.id++, x: g.x, y: g.y - GY_TAM_CAO - 160, text: '👻 KAMEHAMEHA! ĐỪNG HÒNG CHẠY THOÁT!', mau: '#9fe8ff', t: 0 });
    }
  }

  /** Đang lao (bóng ma, không bị thương): bám theo mục tiêu tốc độ GY_LAO_TOC, quãng tối đa GY_LAO_QUANG; chạm là thành bản sao người đó */
  private gyLao(dt: number): void {
    const g = this.ginyu;
    g.lao! += dt;
    g.chay = false;
    const p = g.muc;
    const ke = p !== undefined ? this.nguoi[p] : undefined;
    if (p === undefined || !ke || !this.gyHopLe(p) || (!g.toi && (g.quang ?? 0) >= GY_LAO_QUANG)) {
      g.lao = undefined;
      g.quang = undefined;
      g.toi = undefined;
      g.nghi = GY_NGHI_T;
      return;
    }
    // Tách đôi: thân đã tới nơi bám theo người đó chờ thân kia tới rồi cùng biến bản sao (`gyCapNhatPhu()`)
    // Thân kia đã hụt / tan (ví dụ hai người vừa hợp thể, người bị nhập ẩn đi) thì không chờ nữa: biến bản sao ngay
    // (trước đây đứng bám mãi dưới chân Super Bư vì cờ `toi` bỏ qua giới hạn quãng lao)
    if (g.toi) {
      g.x = ke.x;
      g.y = ke.y;
      if (!this.gy2) this.gyBienSao(p);
      return;
    }
    const dx = ke.x - g.x, dy = ke.y - g.y, d = hyp(dx, dy) || 1;
    g.vx = (dx / d) * GY_LAO_TOC;
    g.vy = (dy / d) * GY_LAO_TOC;
    g.lat = dx > 0;
    const b = Math.min(d, GY_LAO_TOC * dt, GY_LAO_QUANG - (g.quang ?? 0));
    g.x += (dx / d) * b;
    g.y += (dy / d) * b;
    g.quang = (g.quang ?? 0) + b;
    this.gyGiu(LE_GY, this.gyTruy);
    if (hyp(ke.x - g.x, ke.y - g.y) > GY_LAO_CHAM) return;
    if (this.gy2) { g.toi = true; return; }
    this.gyBienSao(p);
  }

  /** Bản sao: lảng vảng cạnh đồng đội như người thật, cứ 1–2s (ngẫu nhiên) đánh Mabu hoặc Zinbu bằng đòn của người bị sao chép; hết GY_SAO_T giây thì trở lại bóng ma */
  private gyCapNhatSao(dt: number): void {
    const g = this.ginyu, s = g.sao!, nv = this.gyNv!;
    if ((s.con -= dt) <= 0) { this.gyHetSao(); return; }
    // Không truy sát mà mọi người đã rời núi, bản sao lại đang ở ngoài núi: tan ra thành bóng ma rồi bay về núi
    if (!this.gyTruy && !trongNui(g.x, g.y) && !this.nguoi.some((n) => !n.vang && trongNui(n.x, n.y, GY_NUI_LE))) { this.gyHetSao(); return; }
    let dangDi = false;
    if (s.hoiChuong) s.hoiChuong = Math.max(0, s.hoiChuong - dt);
    if ((g.socola ?? 0) > 0) {
      g.socola = Math.max(0, g.socola! - dt);
    } else if (!nv.khoa) {
      s.danh -= dt;
      const hopLe = [0, 1].filter((q) => this.gyHopLe(q));
      // Hai bản sao cùng lúc (1 Mabu + 1 Zinbu): bỏ đánh, đi về phía nhau để tự hợp thể Super Bư (`gyTuHopThe()` trong `gyCapNhatPhu()`)
      const ban = this.gy2?.sao && (g.hopHoi ?? 0) <= 0 ? this.gy2 : null;
      if (ban) s.muc = undefined;
      // Tới lượt đánh: chọn Mabu hoặc Zinbu (người còn đánh được), luôn ưu tiên chưởng; đến đủ gần thì ra đòn
      else if (s.danh <= 0 && s.muc === undefined && hopLe.length) {
        s.muc = hopLe[Math.floor(Math.random() * hopLe.length)]!;
        s.nhom = 2;
      }
      if (s.muc !== undefined && !this.gyHopLe(s.muc)) s.muc = undefined;
      let tx: number | undefined, ty: number | undefined;
      if (ban) { tx = ban.x; ty = ban.y; }
      else if (s.muc !== undefined) {
        const ke = this.nguoi[s.muc]!;
        const d = hyp(ke.x - g.x, ke.y - g.y);
        // Chưởng đang hồi: người ở sát thì đấm / đá tạm, không thì chờ chưởng hồi
        const choChuong = s.nhom === 2 && (s.hoiChuong ?? 0) > 0;
        if (choChuong && d <= TAM_DA_GAN * GY_SAT_GAN) s.nhom = Math.random() < 0.5 ? 0 : 1;
        // Chưởng bắn từ xa (gần hết tầm chưởng), Đấm / Đá phải lại gần
        const tam = s.nhom === 2 ? TAM_CHIEU : s.nhom === 1 ? TAM_DA_GAN : TAM_DAM_GAN;
        if (d <= tam * 0.85 || s.danh < -3) {
          if (s.nhom !== 2 || !s.hoiChuong) this.gyRaDon(ke);
        } else { tx = ke.x; ty = ke.y; }
      } else {
        // Lảng vảng cạnh đồng đội của người bị sao chép (đi theo như người thật), thỉnh thoảng đứng yên
        s.doi -= dt;
        const b = this.gyDongDoi() ?? this.nguoi[s.p];
        if (s.doi <= 0 && b) {
          s.doi = ngauNhien(1.2, 3);
          if (Math.random() < 0.3) s.dich = undefined;
          else {
            const goc = ngauNhien(0, Math.PI * 2), r = ngauNhien(180, 480);
            const v = { x: b.x + Math.cos(goc) * r, y: b.y + Math.sin(goc) * r };
            s.dich = this.gyDuocDi(v.x, v.y) ? v : { x: b.x, y: b.y };
          }
        }
        if (s.dich) { tx = s.dich.x; ty = s.dich.y; }
      }
      if (tx !== undefined && ty !== undefined) {
        const dx = tx - g.x, dy = ty - g.y, d = hyp(dx, dy);
        if (d > 8) {
          dangDi = true;
          const b = Math.min(d, TOC_DO_DI * (ban ? GY_HOP_TOC : 1) * dt);
          const nx = g.x + (dx / d) * b, ny = g.y + (dy / d) * b;
          const ok = (x: number, y: number) => this.gyDuocDi(x, y);
          if (ok(nx, ny) || !ok(g.x, g.y)) { g.x = nx; g.y = ny; }
          else if (ok(nx, g.y)) g.x = nx;
          else if (ok(g.x, ny)) g.y = ny;
          else dangDi = false;
          // Đi như nhân vật thật: chủ yếu theo chiều dọc thì quay lên / xuống
          if (Math.abs(dy) > Math.abs(dx) * 1.2) nv.huong = dy < 0 ? 'len' : 'xuong';
          else {
            nv.huong = 'ngang';
            if (Math.abs(dx) > d * 0.2) nv.lat = dx < 0;
          }
        } else if (s.dich) s.dich = undefined;
      }
    }
    s.di = dangDi;
    const truot = nv.capNhat(dt, dangDi);
    if (truot) g.x += truot * S_NV;
    // Dây buộc như người thật (chung dây với cả hai nhân vật, kéo qua lại trong `rangBuoc()`)
    this.gyGiu(LE_NV);
    g.lat = !nv.lat;
  }

  /** Bản sao ra đòn vào nhân vật `ke`: animation đòn của người bị sao chép, đạn bay như đòn thật (đánh dấu `gy`, chỉ trúng nhân vật) */
  private gyRaDon(ke: NguoiChoi): void {
    const g = this.ginyu, s = g.sao!, nv = this.gyNv!;
    const nhom = s.nhom;
    nv.lat = ke.x < g.x;
    nv.huong = 'ngang';
    nv.datNhom(nhom, this.t);
    nv.raDon(this.t);
    if (this.gyTrenCam()) this.am.phat(nhom === 2 ? 'chuong' : nhom === 1 ? 'da' : 'dam');
    const { dx, dy } = nv.diemBan;
    const k = this.gyNvViTri().k;
    const tay = { x: g.x + (nv.lat ? -dx : dx) * k, y: g.y + dy * k - nv.cao * S_NV };
    const x1 = ke.x, y1 = ke.y - 80;
    const chieu = nhom === 2;
    const T = hyp(x1 - tay.x, y1 - tay.y) / (chieu ? TOC_DO_DAN * 0.55 : TOC_DO_DAN);
    this.dan.push({ id: this.id++, p: s.p, x0: tay.x, y0: tay.y, x1, y1, t: 0, T, phu: false, to: chieu, sat: Math.round(g.sat[nhom]! * (g.suc ?? 1)), nhom, vg: g.ki === 2 && chieu && !s.sb, sb: chieu && s.sb, gy: true });
    if (chieu) s.hoiChuong = s.sb ? SB_CHUONG_HOI : GY_CHUONG_HOI;
    // Super Bư giả: mỗi lần bắn chưởng có CON_GIA_TI_LE cơ hội đẻ Mabu con + Zinbu con (con cũ chết hết mới đẻ tiếp)
    if (chieu && s.sb && !this.conGia.some((c) => c.chet === undefined) && Math.random() < CON_GIA_TI_LE) this.deConGia();
    s.muc = undefined;
    s.danh = ngauNhien(GY_SAO_DANH[0], GY_SAO_DANH[1]);
  }

  /** Nhân vật n dính Biến socola (của đồng đội / Zinbu con) mà chưa gục: hoá socola NV_SOCOLA_T giây (đứng yên) */
  private nvHoaSocola(n: NguoiChoi): void {
    if (n.het || (n.socola ?? 0) > 0) return;
    n.socola = NV_SOCOLA_T;
    n.comboSoc = false;
    n.dich = null;
    n.dangDi = false;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: '🍫 HOÁ SOCOLA!', mau: '#c98a4b', t: 0 });
  }

  // ─── Mabu con + Zinbu con của Super Bư giả (con-gia.ts) ───

  /** Super Bư giả đẻ 1 Mabu con + 1 Zinbu con: máu và sát thương = CON_GIA_GAP × người thật (người đó vắng / gục thì lấy chỉ số người còn lại) */
  private deConGia(): void {
    const g = this.ginyu;
    const hpThat = (p: number) => Math.max(0, this.hopThe ? this.hopThe.truoc[p]!.hp : this.nguoi[p]!.hp);
    const con = (p: number) => p >= 0 && !this.nguoi[p]!.vang && !this.nguoi[p]!.het && hpThat(p) > 0;
    for (const ki of [0, 1]) {
      let p = this.nguoi.findIndex((n) => n.ki === ki);
      if (!con(p)) p = this.nguoi.findIndex((_, q) => con(q));
      if (p < 0) return;
      const n = this.nguoi[p]!;
      const hpMax = Math.max(1, Math.round(hpThat(p) * CON_GIA_GAP));
      const goc = [...SAT_THUONG.map((v) => v[ki]!), ki === 0 ? SAT_MAY : SAT_SOCOLA];
      const c: ConGia = {
        id: this.id++, ki, x: g.x + (ki ? 1 : -1) * CON_GIA_BAM * 0.6, y: g.y + 40, hp: hpMax, hpMax,
        sat: goc.map((v) => Math.round((v * (n.suc ?? 1) + (n.satDau ?? 0)) * CON_GIA_GAP)),
        nv: new NhanVat(NHAN_VAT[ki]!), cho: this.t + 0.8, choChuong: this.t + 0.8, choRieng: this.t + ngauNhien(2, 4),
        cham: [], dx: 0, dy: 0, doi: 0, cbNguoi: [], day: Math.min(1, hpThat(p) / Math.max(1, n.hpMax, hpThat(p))),
      };
      if (!this.gyDuocDi(c.x, c.y)) { c.x = g.x; c.y = g.y; }
      this.conGiaGiu(c);
      this.conGia.push(c);
      this.vetGa({ id: this.id++, x: c.x, y: c.y - 80, t: 0, loai: 'chay', co: 0.9 });
    }
    this.chuGa({ id: this.id++, x: g.x, y: g.y - 440, text: 'Bư thật? bư giả?', mau: '#c39bff', t: 0 });
  }

  private conGiaGiu(c: ConGia): void {
    giuTrongMap(c, LE_NV, false, this.gyTruy ? vungCua(c) : 'dao');
  }

  private conGiaNga(c: ConGia): void {
    c.hp = 0;
    c.chet = 0;
    c.socola = c.may = undefined;
    // Đang là mây mà hết giờ: hiện lại thành người rồi mới ngã
    if (c.nv.laMay) c.nv = new NhanVat(NHAN_VAT[c.ki]!);
    c.nv.nga();
    this.vetGa({ id: this.id++, x: c.x, y: c.y - 80, t: 0, loai: 'chay', co: 1 });
  }

  /** Điểm (x, y) cách tâm thân con này dưới r; đã ngã hoặc đang là mây thì mọi đòn xuyên qua (như Mabu thật) */
  private conGiaGan(c: ConGia, x: number, y: number, r: number): boolean {
    if (c.chet !== undefined || c.nv.laMay) return false;
    const dx = x - c.x, dy = y - (c.y - GY_SAO_TAM);
    return dx * dx + dy * dy < r * r;
  }

  /** Đạn của người chơi (xuyên / nổ) trúng mọi con trong bán kính r, mỗi đạn một lần mỗi con; trả true nếu có con nằm trong vùng */
  private danTrungConGia(d: Dan, x: number, y: number, r: number, sat = d.sat, soc = false): boolean {
    let trung = false;
    for (const c of this.conGia) {
      if (d.da?.includes(c.id) || !this.conGiaGan(c, x, y, r)) continue;
      (d.da ??= []).push(c.id);
      this.trungConGia(c, d.p, sat, soc);
      trung = true;
    }
    return trung;
  }

  /** Mabu / Zinbu con dính đòn của người chơi p: né / giảm / combo như bản sao bóng ma. Trả true nếu trúng thật */
  private trungConGia(c: ConGia, p: number, sat: number, soc = false): boolean {
    if (c.chet !== undefined || c.nv.laMay) return false;
    if (Math.random() < CON_GIA_NE) {
      this.chu.push({ id: this.id++, x: c.x, y: c.y - 220, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    const n = this.nguoi[p];
    const mat = Math.max(1, Math.round((sat * (n?.suc ?? 1) + (n?.satDau ?? 0)) * this.heCombo(c) * (1 - GIAM_NV)));
    c.hp -= mat;
    this.noiCombo(c, c.x, c.y - GY_SAO_TAM);
    this.chu.push({ id: this.id++, x: c.x, y: c.y - 220, text: `-${mat}`, mau: '#ff9f43', t: 0 });
    if (n) n.banTrung++;
    if (c.hp > 0) {
      if (soc) c.socola = GY_SOCOLA_T;
      return true;
    }
    this.conGiaNga(c);
    this.chu.push({ id: this.id++, x: c.x, y: c.y - 260, text: c.ki ? '💀 HẠ ZINBU CON!' : '💀 HẠ MABU CON!', mau: '#ffd27a', t: 0 });
    if (n) this.congDiem(p, CON_GIA_DIEM * this.heSo(p), c.x, c.y - 220, `+${CON_GIA_DIEM * this.heSo(p)}`);
    return true;
  }

  /** Mỗi khung: Mabu / Zinbu con đuổi đánh người gần nhất; Super Bư giả hết biến hình hoặc bị hạ thì chết theo */
  private capNhatConGia(dt: number): void {
    if (!this.conGia.length) return;
    const g = this.ginyu;
    const conMe = !g.chet && !!g.sao?.sb;
    for (const c of this.conGia) {
      const nv = c.nv;
      if (!conMe && c.chet === undefined) this.conGiaNga(c);
      if (c.chet !== undefined) {
        c.chet += dt;
        c.nv.capNhat(dt, false);
        continue;
      }
      let di = false;
      if ((c.socola ?? 0) > 0) c.socola = Math.max(0, c.socola! - dt);
      else {
        if (hyp(g.x - c.x, g.y - c.y) > CON_GIA_DICH) { c.x = g.x; c.y = g.y; }
        let ke: NguoiChoi | undefined, d = Infinity;
        this.nguoi.forEach((n, q) => {
          if (!this.gyHopLe(q)) return;
          const k = hyp(n.x - c.x, n.y - c.y);
          if (k < d) { d = k; ke = n; }
        });
        if (c.may !== undefined) {
          if ((c.may -= dt) <= 0) { c.may = undefined; nv.raMay(); } else this.conGiaMayQuet(c);
        }
        let tx: number, ty: number;
        if (ke) {
          tx = ke.x; ty = ke.y;
          if (!nv.laMay && c.cho <= this.t) this.conGiaDanh(c, ke, d);
        } else {
          if (c.doi <= this.t) {
            c.doi = this.t + ngauNhien(1.5, 3);
            c.dx = ngauNhien(-CON_GIA_BAM, CON_GIA_BAM);
            c.dy = ngauNhien(-CON_GIA_BAM, CON_GIA_BAM) * 0.6;
          }
          tx = g.x + c.dx; ty = g.y + c.dy;
        }
        const dx = tx - c.x, dy = ty - c.y, xa = hyp(dx, dy);
        if (xa > (ke ? (nv.laMay ? 20 : TAM_DAM_GAN * 0.6) : 20)) {
          const b = Math.min(xa, TOC_DO_DI * (nv.laMay ? MAY_TOC_DO * CON_GIA_GAP : 1) * dt);
          const nx = c.x + (dx / xa) * b, ny = c.y + (dy / xa) * b;
          di = true;
          if (this.gyDuocDi(nx, ny) || !this.gyDuocDi(c.x, c.y)) { c.x = nx; c.y = ny; }
          else if (this.gyDuocDi(nx, c.y)) c.x = nx;
          else if (this.gyDuocDi(c.x, ny)) c.y = ny;
          else di = false;
          if (Math.abs(dy) > Math.abs(dx) * 1.2) nv.huong = dy < 0 ? 'len' : 'xuong';
          else {
            nv.huong = 'ngang';
            nv.lat = dx < 0;
          }
        }
      }
      const truot = nv.capNhat(dt, di);
      // Đòn lao tới: dừng trước mặt người chơi, không đè lên thân họ
      const lao = truot * S_NV;
      if (truot && !this.nguoi.some((n, q) => this.gyHopLe(q) && Math.abs(n.y - c.y) < 90 && Math.abs(n.x - c.x - lao) < 90)) c.x += lao;
      this.conGiaGiu(c);
    }
    this.conGia = this.conGia.filter((c) => (c.chet ?? 0) < CON_GIA_CHET_T);
  }

  /** Chọn chiêu: chiêu riêng (mây / socola) khi đã hồi, rồi chưởng, ở sát thì đấm / đá. Chưởng / chiêu riêng chỉ khi nhân vật nhìn thấy */
  private conGiaDanh(c: ConGia, ke: NguoiChoi, d: number): void {
    const thay = this.nvThay(c.x, c.y - 80, 300, 60);
    let nhom: number;
    if (thay && c.choRieng <= this.t && d <= (c.ki === 0 ? CON_GIA_TAM_MAY : TAM_SOCOLA)) {
      if (c.ki === 0) {
        c.may = MAY_THOI_GIAN;
        c.choRieng = this.t + MAY_THOI_GIAN + MAY_HOI;
        c.nv.vaoMay();
        return;
      }
      nhom = NHOM_MAY;
      c.choRieng = this.t + CON_GIA_HOI_SOCOLA;
    } else if (thay && c.choChuong <= this.t && d <= TAM_CHIEU * 0.85) {
      nhom = 2;
      c.choChuong = this.t + CON_GIA_HOI_CHUONG;
    } else if (d <= TAM_DAM_GAN * 0.85) nhom = Math.random() < 0.5 ? 0 : 1;
    else return;
    c.cho = this.t + ngauNhien(CON_GIA_DANH[0], CON_GIA_DANH[1]);
    const nv = c.nv;
    nv.lat = ke.x < c.x;
    nv.huong = 'ngang';
    nv.datNhom(nhom, this.t);
    nv.raDon(this.t);
    if (thay) this.am.phat(nhom >= 2 ? 'chuong' : nhom === 1 ? 'da' : 'dam');
    const { dx, dy } = nv.diemBan;
    const { k } = this.conGiaViTri(c);
    const x0 = c.x + (nv.lat ? -dx : dx) * k, y0 = c.y + dy * k;
    const x1 = ke.x, y1 = ke.y - 80;
    const to = nhom >= 2;
    const T = hyp(x1 - x0, y1 - y0) / (to ? TOC_DO_DAN * 0.55 : TOC_DO_DAN);
    this.dan.push({ id: this.id++, p: c.ki, x0, y0, x1, y1, t: 0, T, phu: false, to, sat: c.sat[nhom]!, nhom, soc: nhom === NHOM_MAY, gy: true, cbGy: c.cbNguoi });
  }

  /** Mây của Mabu con quét trúng người chơi (mỗi MAY_NHIP giây); người đang hoá socola thì combo socola + mây một lần (CON_GIA_GAP × 30% máu tối đa) */
  private conGiaMayQuet(c: ConGia): void {
    this.nguoi.forEach((n, q) => {
      if (!this.gyHopLe(q) || (c.cham[q] ?? 0) > this.t) return;
      if (((n.x - c.x) / MAY_RX) ** 2 + ((n.y - 80 - (c.y - MAY_NANG)) / MAY_RY) ** 2 >= 1) return;
      c.cham[q] = this.t + MAY_NHIP;
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 80, t: 0, loai: 'no' });
      if ((n.socola ?? 0) > 0 && !n.comboSoc) {
        n.comboSoc = true;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '💥 COMBO SOCOLA + MÂY!', mau: '#ff9f1a', t: 0 });
        this.nhanSatThuong(n, Math.round(n.hpMax * SOCOLA_MAY_MAT * CON_GIA_GAP), true);
        return;
      }
      const m = (c.cbNguoi[q] ??= {});
      const truoc = this.donDang;
      this.donDang = DON_MOI;
      if (this.nhanSatThuong(n, Math.round(c.sat[NHOM_MAY]! * this.heCombo(m)))) this.noiCombo(m, n.x, n.y - 160);
      this.donDang = truoc;
    });
  }

  /** Vị trí chân + hệ số phóng khi vẽ, thanh máu trên đầu, độ mờ, bộ lọc màu của Mabu / Zinbu con */
  conGiaViTri(c: ConGia): { x: number; y: number; k: number } {
    return { x: c.x, y: c.y - (c.nv.cao - c.nv.nhun) * S_NV, k: S_NV * c.nv.heSoTo * (c.nv.sp.toBanDo ?? 1) };
  }

  conGiaThanh(c: ConGia): { x: number; y: number; mau: number } {
    return { x: c.x, y: this.conGiaViTri(c).y - DAU_NV[c.ki]!, mau: Math.max(0, Math.min(1, c.day * c.hp / c.hpMax)) };
  }

  conGiaRo(c: ConGia): number {
    return c.chet === undefined ? 1 : Math.max(0, 1 - c.chet / CON_GIA_CHET_T);
  }

  conGiaLoc(c: ConGia): string | null {
    return (c.socola ?? 0) > 0 ? LOC_SOCOLA : null;
  }

  /** Đạn của bản sao: chưởng xuyên qua mọi nhân vật trên đường bay, chạm đích thì nổ / đánh trúng nhân vật (né / giảm như đòn quái) */
  private danGy(d: Dan, cuoi: boolean): void {
    const vt = cuoi ? { x: d.x1, y: d.y1 } : this.danHienTai(d);
    const r = cuoi ? (d.soc ? BAN_KINH_SOCOLA : d.to ? BAN_KINH_NO + 60 : 110) : CHUONG_XUYEN + 70;
    this.nguoi.forEach((n, q) => {
      if (!this.gyHopLe(q) || d.da?.includes(-10 - q)) return;
      if (hyp(n.x - vt.x, n.y - 80 - vt.y) >= r) return;
      (d.da ??= []).push(-10 - q);
      // Combo của bản sao (mọi dạng, như đòn người chơi COMBO_HE): chuỗi nằm trên người bị đánh, mỗi đạn một bậc
      const m = ((d.cbGy ?? this.gyCb)[q] ??= {});
      this.donDang = d.id;
      const he = this.heCombo(m);
      if (this.nhanSatThuong(n, Math.round(d.sat * he), false, '#ff4d4d')) {
        if (d.to) n.combo = 0;
        this.noiCombo(m, n.x, n.y - 160);
        if (d.soc) this.nvHoaSocola(n);
      }
      this.donDang = null;
    });
    if (!cuoi) return;
    if (d.to) {
      if (d.vg) this.vetGa({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 1, vg: true });
      else {
        this.vetGa({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'no' });
        this.vetGa({ id: this.id++, x: d.x1, y: d.y1, t: 0, loai: 'chay', co: 0.9 });
      }
    }
  }

  /** Mabu / Zinbu đánh trúng nhau ở mọi nơi (đánh nhầm vẫn mất máu): đòn của p trúng người còn lại trong bán kính r quanh thân. Trả về true nếu trúng */
  private danTrungDongDoi(d: Dan, x: number, y: number, r: number, sat = d.sat, soc = false): boolean {
    const a = this.nguoi[d.p];
    if (!a) return false;
    let trung = false;
    this.nguoi.forEach((n, q) => {
      // Người ẩn (gục / mây / cầu / máy bay / bị nhập / nhập rồng) và người trong lưới mê cung bom (1 mạng) không dính
      if (q === d.p || n.vang || this.khuat(n) || this.oMeCung(q) || d.da?.includes(-10 - q)) return;
      if (hyp(n.x - x, n.y - 80 - y) >= r) return;
      (d.da ??= []).push(-10 - q);
      this.nvTrungDongDoi(a, n, sat * (a.suc ?? 1) + (a.satDau ?? 0), soc);
      trung = true;
    });
    return trung;
  }

  /**
   * Đồng đội n dính đòn của a như quái dính đòn: combo nhân sát thương trên chính n (COMBO_HE, cửa 4s, chuỗi `n.cb`),
   * nhận qua `nhanSatThuong()` (né 25%, giảm 50%). `soc`: Biến socola chưa hạ gục thì n hoá socola NV_SOCOLA_T giây (đứng yên)
   */
  private nvTrungDongDoi(a: NguoiChoi, n: NguoiChoi, goc: number, soc: boolean): void {
    const songTruoc = !n.het, hpTruoc = n.hp;
    if (this.nhanSatThuong(n, goc * this.heCombo(n), false, '#ff9f43')) {
      this.noiCombo(n, n.x, n.y - 200);
      if (soc) this.nvHoaSocola(n);
    }
    if (songTruoc && n.het) this.nvBiHaDongDoi(a, n, hpTruoc);
  }

  /**
   * n vừa bị đồng đội a hạ (máu trước đòn `hpTruoc`): như quái bị hạ, xác hoá thanh socola (ăn nhận SOCOLA_AN_TI_LE máu lúc trúng
   * vào cả máu lẫn mana, +CELL_AN_SUC_NV sức mạnh) và chết hẳn: không cứu, không hồi sinh, từ đó coi như vắng (ván chơi tiếp như 1 người)
   */
  private nvBiHaDongDoi(a: NguoiChoi, n: NguoiChoi, hpTruoc: number): void {
    const q = this.nguoi.indexOf(n);
    this.cuu = this.cuu.filter((c) => c.p !== q);
    n.chetHan = true;
    n.vang = true;
    n.hp = 0;
    n.socola = 0;
    n.huyet = 0;
    n.bay = null;
    const v = { x: n.x, y: n.y };
    giuTrongMap(v, LE_VP);
    this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'socola', luong: Math.max(1, Math.round(hpTruoc * SOCOLA_AN_TI_LE)), hpGa: n.hpMax, sucNv: CELL_AN_SUC_NV });
    this.vet.push({ id: this.id++, x: n.x, y: n.y - 80, t: 0, loai: 'chay', co: 1.2 });
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 320, text: `💀 ${a.ten.toUpperCase()} HẠ ${n.ten.toUpperCase()}: HOÁ SOCOLA, KHÔNG HỒI SINH!`, mau: '#ff4d4d', t: 0 });
  }

  /** Mây của a quét qua đồng đội (như mây quét quái): SAT_MAY mỗi MAY_NHIP giây, combo; đang hoá socola thì combo socola + mây một lần: mất 30% máu tối đa */
  private mayQuetDongDoi(a: NguoiChoi, p: number): void {
    this.nguoi.forEach((n, q) => {
      if (q === p || n.vang || this.khuat(n) || this.oMeCung(q) || (n.chamMay ?? 0) > this.t) return;
      if (((n.x - a.x) / (MAY_RX + 40)) ** 2 + ((n.y - 80 - (a.y - MAY_NANG)) / (MAY_RY + 40)) ** 2 >= 1) return;
      n.chamMay = this.t + MAY_NHIP;
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 80, t: 0, loai: 'no' });
      if ((n.socola ?? 0) > 0 && !n.comboSoc) {
        n.comboSoc = true;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '💥 COMBO SOCOLA + MÂY!', mau: '#ff9f1a', t: 0 });
        this.rungMan(0.3, 12);
        this.dungKhung(0.12);
        const songTruoc = !n.het, hpTruoc = n.hp;
        this.nhanSatThuong(n, Math.round(n.hpMax * SOCOLA_MAY_MAT), true, '#ff9f43');
        if (songTruoc && n.het) this.nvBiHaDongDoi(a, n, hpTruoc);
        return;
      }
      this.nvTrungDongDoi(a, n, SAT_MAY * (a.suc ?? 1) + (a.satDau ?? 0), false);
    });
  }

  private gyDiToi(x: number, y: number, dt: number): void {
    const g = this.ginyu;
    const dx = x - g.x, dy = y - g.y, d = hyp(dx, dy);
    if (d < 1) { g.chay = false; return; }
    const b = Math.min(d, GY_TOC * dt);
    const nx = g.x + (dx / d) * b, ny = g.y + (dy / d) * b;
    const ngoai = !trongNui(g.x, g.y);
    if (this.gyTruy || ngoai || trongNui(nx, ny)) { g.x = nx; g.y = ny; }
    else if (trongNui(nx, g.y)) g.x = nx;
    else if (trongNui(g.x, ny)) g.y = ny;
    // Đang ở ngoài núi (bị kéo / lạc ra) thì bay thẳng về, qua vực / tường vườn (kẹp theo đất làm bóng ma kẹt ở mép đất khác)
    this.gyGiu(LE_GY, this.gyTruy || ngoai);
    g.chay = true;
    if (Math.abs(dx) > 5) g.lat = dx > 0;
  }

  /**
   * Bản sao nhận đòn của nhân vật p như Mabu / Zinbu: né 25%, giảm 50% (sát thương nhân `suc` người đánh, cộng đậu thần). Dạng bóng ma thì không ai đánh được.
   * `soc`: Biến socola đủ giết thì thành thanh socola, không thì hoá socola. Trả về true nếu đòn trúng.
   */
  private trungGy(p: number, sat: number, khongNe = false, soc = false): boolean {
    const g = this.ginyu;
    if (g.chet || !g.sao) return false;
    const n = this.nguoi[p];
    const tam = this.tamGy();
    if (!khongNe && Math.random() < NE_NV + (g.sao.sb ? SB_NE_THEM * GY_SB_NE_HUONG : 0) + GY_HOI_NE * (g.hoiSinh ?? 0)) {
      this.chu.push({ id: this.id++, x: g.x, y: g.y - 220, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    const mat = Math.max(1, Math.round((sat * (n?.suc ?? 1) + (n?.satDau ?? 0)) * this.heCombo(g) * (1 - GIAM_NV)));
    g.hp -= mat;
    g.thuongLuc = this.t;
    this.noiCombo(g, tam.x, tam.y);
    // Chữ sát thương giống hệt khi nhân vật thật bị đánh (không lộ là bản sao)
    this.chu.push({ id: this.id++, x: g.x, y: g.y - 220, text: `-${mat}`, mau: '#ff9f43', t: 0 });
    if (n) n.banTrung++;
    if (g.hp > 0) {
      if (soc) g.socola = GY_SOCOLA_T;
      return true;
    }
    g.hp = 0;
    g.chet = true;
    g.tChet = 0;
    g.lao = undefined;
    g.socola = undefined;
    this.gyNv?.nga();
    this.trieuTan();
    // Hai bản sao chung máu: thân kia cũng ngã theo
    this.gyNv2?.nga();
    if (this.gy2) { this.gy2.socola = undefined; this.gy2.lao = undefined; }
    // Còn lượt hồi sinh thì xác mờ hết rồi sống lại (gyHoiSinh); hết lượt mới chết hẳn và hoá viên ngọc rồng GY_NGOC_SAO sao (kể cả chết vì Biến socola)
    const conMang = GY_HOI_SINH - (g.hoiSinh ?? 0);
    if (conMang > 0) g.choHoi = true;
    else if (this.gyRoiNgoc()) this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 300, text: `⭐ BÓNG MA HOÁ NGỌC RỒNG ${GY_NGOC_SAO} SAO!`, mau: '#ffb347', t: 0 });
    for (let i = 0; i < 3; i++) this.vet.push({ id: this.id++, x: g.x + ngauNhien(-80, 80), y: tam.y + ngauNhien(-80, 60), t: 0, loai: 'chay', co: 0.8 + i * 0.2 });
    this.rungMan(0.3, 12);
    this.dungKhung(0.15);
    this.chu.push({ id: this.id++, x: tam.x, y: tam.y - 220, text: conMang > 0 ? `💥 BẢN SAO LÀ BÓNG MA GOKU! CÒN ${conMang} LẦN HỒI SINH` : '💥 BẢN SAO LÀ BÓNG MA GOKU! ĐÃ BỊ HẠ!', mau: '#ffd27a', t: 0 });
    if (n) {
      n.combo++;
      const hs = this.heSo(p);
      const diem = GY_DIEM * hs;
      this.congDiem(p, diem, tam.x, tam.y - 120, `+${diem}${hs > 1 ? ` x${hs}` : ''} Bóng ma`);
    }
    this.nguoi.forEach((_, q) => this.chuongLenTroi(q));
    return true;
  }

  /** Khung hình bóng ma: ngã · lao · khiêu khích (quay người → gồng → bay lượn) · bay lượn · đứng / xoay chậm ở nhà */
  gyKhung(): number {
    const g = this.ginyu;
    if (g.chet) return GY_KHUNG.nga;
    if (g.lao !== undefined || g.danh > 0) return GY_KHUNG.lao;
    if (g.khieu !== undefined) {
      const k = 1 - g.khieu / GY_KHIEU_T;
      if (k < 0.4) return GY_KHUNG.quay[Math.floor(k * 2.5 * GY_KHUNG.quay.length * 2) % GY_KHUNG.quay.length]!;
      if (k < 0.7) return GY_KHUNG.gong;
      return GY_KHUNG.bay[Math.floor(this.t * 6) % GY_KHUNG.bay.length]!;
    }
    if (g.nghi !== undefined) return GY_KHUNG.dung[Math.floor(this.t * 1.5) % GY_KHUNG.dung.length]!;
    if (g.chay) return GY_KHUNG.bay[Math.floor(g.phase * 3) % GY_KHUNG.bay.length]!;
    return GY_KHUNG.quay[Math.floor(this.t * 2) % GY_KHUNG.quay.length]!;
  }

  /** Tiến độ gồng khi khiêu khích (0..1, hào quang) */
  get gyGong(): number {
    const g = this.ginyu;
    if (g.khieu === undefined || g.chet) return 0;
    const k = 1 - g.khieu / GY_KHIEU_T;
    return k < 0.4 ? 0 : k < 0.7 ? (k - 0.4) / 0.3 : 1 - (k - 0.7) / 0.3;
  }

  /** Bộ lọc màu: socola nâu (bản sao không nháy sáng, như nhân vật thật) */
  gyLoc(): string | null {
    const g = this.ginyu;
    return (g.socola ?? 0) > 0 ? LOC_SOCOLA : !g.sao && g.nhay > 0 ? MAU_SANG : null;
  }

  /** Vị trí chân + hệ số phóng của bản sao (vẽ như nhân vật, `nvViTri()`) */
  gyNvViTri(): { x: number; y: number; k: number } {
    const g = this.ginyu, nv = this.gyNv;
    return { x: g.x, y: g.y - ((nv?.cao ?? 0) - (nv?.nhun ?? 0)) * S_NV, k: S_NV * (nv?.heSoTo ?? 1) * (nv?.sp.toBanDo ?? 1) };
  }

  /** Thanh máu xanh trên đầu Frieza (không số); Frieza đỏ thì không có thanh, chỉ chữ "BẤT TỬ - VÔ ĐỊCH" (`do`) */
  fzThanh(): { x: number; y: number; mau: number; do: boolean } {
    const f = this.frieza;
    const cao = fzVang(f) ? 345 : 280;
    // Ra đòn: thân lao về phía trước rồi lùi lại (như `veFrieza()`), thanh đi theo thân cho cân với đầu
    const lech = f.danh > 0 && !f.chet ? (f.lat ? -1 : 1) * Math.sin((1 - f.danh / FZ_DANH_T) * Math.PI) * 50 : 0;
    return { x: f.x + lech, y: f.y - cao - (f.bay ? 82 : 0), mau: Math.max(0, Math.min(1, f.hp / Math.max(1, fzHpMax(f)))), do: fzDo(f) };
  }

  /** Thanh máu bản sao: vị trí và tỉ lệ đầy như của nhân vật thật */
  gyThanh(): { x: number; y: number; mau: number } {
    const g = this.ginyu, nv = this.gyNv;
    return { x: g.x, y: g.y - ((nv?.cao ?? 0) - (nv?.nhun ?? 0)) * S_NV - (g.sao?.sb ? DAU_SB : DAU_NV[g.ki ?? 0] ?? 170), mau: this.gyMauGia() };
  }

  /** Tỉ lệ đầy thanh máu trên đầu bản sao: theo máu "giả" của người bị sao chép khi đang giữ chỉ số cũ (`hpGia`), chỉ để lừa người chơi */
  private gyMauGia(): number {
    const g = this.ginyu;
    const hp = g.hpGia ? Math.max(0, g.hp) * g.hpGia / Math.max(1, g.hpMax) : Math.max(0, g.hp);
    // Bản sao Super Bư: đầy thanh theo máu Super Bư thật lúc hợp thể (như thanh máu Super Bư)
    const day = g.sao?.tu ? g.hpMax : g.sao?.sb ? this.hopThe?.hpMax ?? g.hpMax / GY_SAO_TI_LE : this.nguoi[g.sao?.p ?? 0]?.hpMax ?? HP_NV;
    return Math.min(1, hp / Math.max(day, hp));
  }

  /** Dây buộc của bản sao với cả hai nhân vật (giống hệt dây buộc 2 nhân vật thật): mức căng và 2 đầu trên màn hình của từng dây */
  gyDay(): { tet: number; a: { x: number; y: number }; b: { x: number; y: number } }[] {
    if (!this.gySao) return [];
    const g = this.ginyu;
    const man = (x: number, y: number) => ({ x: this.W / 2 + (x - this.camX) * this.camZ, y: TAM_VIEW_Y + (y - this.camY) * this.camZ });
    return this.nguoi.filter((n, q) => !n.vang && !n.het && !this.trongMb(q)).map((n) => ({
      tet: Math.max(Math.abs(g.x - n.x) / MAX_DX, Math.abs(g.y - n.y) / MAX_DY),
      a: man(g.x, g.y), b: man(n.x, n.y),
    }));
  }

  /** Mũi tên ở mép màn hình chỉ bản sao khi nó ra ngoài khung nhìn (như nhân vật thật), màu của người bị sao chép */
  gyMuiTen(): { x: number; y: number; goc: number; mau: string } | null {
    if (!this.gySao) return null;
    const g = this.ginyu;
    const v = { x: this.W / 2 + (g.x - this.camX) * this.camZ, y: TAM_VIEW_Y + (g.y - this.camY) * this.camZ };
    const x = kep(v.x, 70, this.W - 70);
    const y = kep(v.y, 130, H - 70);
    if (x === v.x && y === v.y) return null;
    return { x, y, goc: (Math.atan2(v.y - y, v.x - x) * 180) / Math.PI, mau: this.nguoi[g.sao!.p]!.mau };
  }

  /** Tên hiển thị (bóng ma; bản sao không có tên để khỏi lộ) */
  get gyTen(): string {
    return GY_TEN;
  }

  // ─── Cell canh đảo ───

  /** Tâm thân Cell (để tính trúng đòn / vẽ số sát thương) */
  tamCell(c: Cell) {
    return { x: c.x, y: c.y - 20 * cellK(c) };
  }

  // Cell nhận đòn: trừ máu, nháy sáng, hết máu thì ngã (tính điểm / combo). Trả về true nếu đòn trúng.
  // Cell bạo nộ (cấp 4) có giáp giảm CELL_GIAP sát thương, trừ khi người đánh đang combo từ CELL_PHA_GIAP đòn hoặc nó đang hoá socola.
  // `xuyenGiap`: bỏ qua giáp (combo socola + mây).
  private trungCell(c: Cell, p: number, sat: number, xuyenGiap = false, soc = false): boolean {
    if (c.chet) return false;
    this.cellBiDanh(c, p);
    const n = this.nguoi[p];
    const tam = this.tamCell(c);
    // Cell đỏ dưới 20% máu sắp ăn / đang ăn đàn Cell con: bất tử, mọi đòn vô hiệu
    if (this.cellBatTu(c)) {
      this.chu.push({ id: this.id++, x: tam.x + ngauNhien(-40, 40), y: tam.y - 80, text: 'BẤT TỬ!', mau: '#ffd23f', t: 0 });
      return false;
    }
    // Né đòn (CELL_NE theo cấp): không mất máu, không tính trúng / trượt, không ngắt combo
    if (!xuyenGiap && Math.random() < CELL_NE[c.cap]!) {
      this.chu.push({ id: this.id++, x: tam.x + ngauNhien(-40, 40), y: tam.y - 40, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    // Sức mạnh nhân vật nhân sát thương, đậu thần cộng thẳng mỗi đòn (giáp Cell bạo nộ vẫn giảm cả phần cộng thêm).
    // Combo socola + mây (xuyenGiap) tính theo % máu tối đa của Cell nên không nhân / cộng
    if (!xuyenGiap) sat = sat * (n?.suc ?? 1) + (n?.satDau ?? 0);
    // Combo trên con Cell này nhân sát thương (combo socola + mây xuyên giáp tính theo % máu, không nhân)
    let he = xuyenGiap ? 1 : this.heCombo(c);
    if (c.cap === SO_CAP - 1 && !xuyenGiap && !((c.socola ?? 0) > 0)) {
      if (this.comboThu(c) >= CELL_PHA_GIAP) {
        if (Math.random() < 0.3) this.chu.push({ id: this.id++, x: tam.x + ngauNhien(-60, 60), y: tam.y - 110, text: 'PHÁ GIÁP!', mau: '#ff9f1a', t: 0 });
      } else {
        he *= 1 - CELL_GIAP;
        if (Math.random() < 0.3) this.chu.push({ id: this.id++, x: tam.x + ngauNhien(-60, 60), y: tam.y - 110, text: '🛡 GIÁP! CẦN COMBO', mau: '#b8c4d6', t: 0 });
      }
    }
    const mat = Math.max(1, Math.round(sat * he));
    c.hp -= mat;
    // Cell đỏ chưa ăn đàn Cell con: đòn mạnh cỡ nào cũng chỉ đưa máu xuống ngay dưới 20%; đang hoá socola cũng giải ngay để ăn liền
    const san = cellHpMax(c) * CELL_HOI_DUOI - 1;
    if (c.hp <= san && this.cellConAn(c)) { c.hp = san; c.socola = 0; }
    c.yen = 0; c.tang = 0;
    c.nhay = CELL_NHAY_T;
    this.chu.push({ id: this.id++, x: tam.x + ngauNhien(-40, 40), y: tam.y - 40, text: `-${mat}`, mau: '#ffffff', t: 0 });
    if (!xuyenGiap) this.noiCombo(c, tam.x, tam.y);
    n.banTrung++;
    if (c.hp > 0) return true;
    c.hp = 0;
    c.chet = true;
    c.tChet = 0;
    c.nap = undefined;
    // Cell đỏ triệu hồi (bóng ma Goku) bị hạ: chỉ tan đi, không thưởng
    if (c.trieu !== undefined) {
      this.vet.push({ id: this.id++, x: c.x, y: tam.y, t: 0, loai: 'chay', co: 1.1 });
      c.tChet = CELL_CHET_T;
      return true;
    }
    // Sức mạnh lúc vừa chết (Super Bư giả triệu hồi lại với sức này)
    if (c.cap === SO_CAP - 1 && !c.banSao) this.cellDoChet = { suc: c.suc, satDau: c.satDau, hpThem: c.hpThem };
    // Cell đỏ gốc bị hạ mà còn Cell con (ván lưu cũ đã dùng lượt hồi máu): cả đàn Cell các đảo về chỗ nó chết để đánh (bản sao chết thì không)
    if (c.cap === SO_CAP - 1 && !c.banSao) this.batDauCellCuu({ x: c.x, y: c.y });
    // Biến socola đủ giết: Cell biến hẳn thành thanh socola (không còn hình Cell), ăn được
    if (soc) {
      const v = { x: c.x, y: c.y };
      giuTrongMap(v, LE_VP);
      // Ăn Cell: nhận 30% máu (tối đa) và 30% sức mạnh của con Cell này
      const luong = Math.max(1, Math.round(CELL_HP[c.cap]! * (c.suc ?? 1) * CELL_AN_TI_LE));
      const sucAn = (CELL_SAT[c.cap]! / CELL_SUC_THAM_CHIEU) * (c.suc ?? 1) * CELL_AN_TI_LE;
      this.vatPham.push({ id: this.id++, x: v.x, y: v.y, t: 0, loai: 'socola', luong, hpGa: CELL_HP[c.cap]!, sucAn, sucNv: CELL_AN_SUC_NV });
      c.tChet = CELL_CHET_T;
    }
    this.vet.push({ id: this.id++, x: c.x, y: tam.y, t: 0, loai: 'chay', co: 0.5 + c.cap * 0.15 });
    n.combo++;
    const hs = this.heSo(p);
    const diem = CELL_DIEM[c.cap]! * hs;
    this.congDiem(p, diem, tam.x, tam.y - 70, `+${diem}${hs > 1 ? ` x${hs}` : ''} ${CELL_TEN[c.cap]}`);
    return true;
  }

  /** Đảo của Cell (ván lưu cũ thiếu `dao` thì lấy theo chỗ sinh) */
  private daoCell(c: Cell): number {
    return c.dao ?? (c.dao = daoCua(c.hx, c.hy));
  }

  /** Cell còn sống cuối cùng của đảo nó (để vẽ thanh máu, `veMauCell()`) */
  cellCuoi(c: Cell): boolean {
    if (c.chet) return false;
    const dao = this.daoCell(c);
    return !this.cell.some((k) => k !== c && !k.chet && this.daoCell(k) === dao);
  }

  /** Nhân vật p là mục tiêu hợp lệ của đội Cell đảo `dao`: đang chơi, không ẩn / gục / mây, đứng trên đảo đó (không ở vườn gà) */
  private cellThay(p: number, dao: number): boolean {
    const n = this.nguoi[p];
    return !!n && !n.vang && !this.khuat(n) && !trongVuon(n.x, n.y) && daoCua(n.x, n.y) === dao && trongVongDao(n.x, n.y, dao, CELL_VONG_LE);
  }

  /** Máy bay có Mabu / Zinbu ngồi (đậu, cất cánh hay đang bay) ở trong / gần vòng tròn đảo `dao`: Cell của đảo bắn rơi nó */
  private mbChoCell(dao: number): boolean {
    // Máy bay (pha 'trung' sắp nổ vẫn tính để đội không giải tán: nổ xong người rơi xuống là đuổi luôn) hoặc phi thuyền đang chở Mabu / Zinbu
    const xe = this.xeQuai();
    if (!xe) return false;
    return !trongVuon(xe.gx, xe.gy) && trongVongDao(xe.gx, xe.gy, dao, CELL_MB_TAM);
  }

  /** Cell bị đánh: cả đội của đảo xuất trận; nếu đang chỉ có 1 người để đánh mà con bị đánh không phải con tách đàn thì nó thành con tách đàn (con cũ về tiệc) */
  private cellBiDanh(c: Cell, p: number): void {
    const dao = this.daoCell(c);
    // Cell đang truy sát khắp nơi (Cell đỏ truy sát, cả đàn đi cứu Cell đỏ) không theo đội của đảo: doiHinhCell() tắt xuất trận ngay
    // khung sau nên mỗi đòn trúng lại in "⚔ CELL XUẤT TRẬN!"
    if (this.cellTruy(c)) return;
    const doi = (this.cellDoi[dao] ??= { chien: false, tach: [], muc: -1, dichDan: 0 });
    if (!doi.chien) this.cellXuatTran(dao);
    doi.chien = true;
    if (!c.vai && this.cellThay(p, dao)) { doi.tach = [c.id, ...doi.tach].slice(0, CELL_TACH_SO[c.cap] ?? 1); doi.muc = p; }
  }

  /** Đội Cell của đảo xuất trận (chữ báo một lần) */
  private cellXuatTran(dao: number): void {
    const tc = this.tiec.find((t) => t.dao === dao);
    const c0 = this.cell.find((c) => !c.chet && this.daoCell(c) === dao);
    const x = tc?.x ?? c0?.x, y = tc?.y ?? c0?.y;
    if (x !== undefined && y !== undefined) this.chuGa({ id: this.id++, x, y: y - 300, text: '⚔ CELL XUẤT TRẬN!', mau: '#ff6b6b', t: 0 });
  }

  /**
   * Đội hình Cell mỗi khung (mỗi đảo một đội, chiến đấu theo đồng đội):
   * - Chưa có ai: dự tiệc. Có nhân vật ở bất kỳ đâu trong vòng đảo (chống câu giờ) hoặc Cell bị đánh thì xuất trận.
   * - Luôn có đúng CELL_TACH_SO con tách đàn ('tach', con gần nhân vật nhất; đảo 4 là 2 con) đuổi một người; cả đàn còn lại ('dan') đuổi người kia — con tách đàn là điểm yếu.
   * - Chỉ có 1 người trên đảo (chơi 1 người, người kia gục / trốn / ở nơi khác): cả đàn cùng đuổi người đó.
   * - Con tách đàn chết thì con gần nhất trong đàn tách ra thay. Hết người trên đảo thì cả đội về vòng tiệc.
   */
  private doiHinhCell(): void {
    for (let dao = 0; dao < SO_DAO; dao++) {
      const doi = (this.cellDoi[dao] ??= { chien: false, tach: [], muc: -1, dichDan: 0 });
      // Cell đi cứu Cell đỏ (truy sát khắp nơi) không theo đội của đảo
      const ds = this.cell.filter((c) => !c.chet && this.daoCell(c) === dao && !this.cellDiCuu(c) && c.trieu === undefined);
      const ke = [0, 1].filter((p) => this.cellThay(p, dao));
      const mb = ds.length > 0 && this.mbChoCell(dao);
      if (doi.chien && (!ds.length || (!ke.length && !mb))) doi.chien = false;
      if (!doi.chien && mb) {
        doi.chien = true;
        this.cellXuatTran(dao);
        const xe = this.xeQuai();
        if (xe) this.chu.push({ id: this.id++, x: xe.gx, y: xe.gy - 420, text: xe.pt ? '🎯 CELL NHẮM BẮN PHI THUYỀN!' : '🎯 CELL NHẮM BẮN MÁY BAY!', mau: '#ff6b6b', t: 0 });
      }
      // Có nhân vật ở bất kỳ đâu trong vòng đảo là xuất trận (chống câu giờ)
      if (!doi.chien && ds.length && ke.length) {
        doi.chien = true;
        this.cellXuatTran(dao);
      }
      if (!doi.chien) {
        doi.tach = [];
        for (const c of ds) {
          // Từ phút 5 (CELL_TRUY_T): Cell mọi đảo (trừ Cell đỏ) rời tiệc đi bắn cây ăn đậu thần chuẩn bị đánh Mabu / Zinbu
          if (this.cellChuanBi(c)) {
            if (c.vai !== 'an') this.chuGa({ id: this.id++, x: c.x, y: c.y - 60 * cellK(c), text: '🫘 ĂN ĐẬU THẦN CHUẨN BỊ ĐÁNH!', mau: '#7be04a', t: 0 });
            this.cellRaTran(c, 'an', undefined, true);
            continue;
          }
          if (c.vai === 'an') this.cellRaTran(c, undefined, undefined);
          c.vai = undefined; c.muc = undefined; c.cay = undefined;
        }
        continue;
      }
      // Con đi ăn đậu (Cell cấp 0–3): còn Cell khác trên đảo thì cả đàn cử 1 con (giữ con cũ; chọn mới thì con xa nhân vật nhất, không phải con tách đàn)
      // trốn đi bắn cây ăn đậu thần; chỉ còn mình nó trên đảo thì nó mới đi đánh (thành con tách đàn)
      let an = ds.length >= 2 && ds[0]!.cap < SO_CAP - 1 ? ds.find((c) => c.id === doi.an) : undefined;
      if (!an && ds.length >= 2 && ds[0]!.cap < SO_CAP - 1) {
        let xa = -1;
        for (const c of ds) {
          if (doi.tach.includes(c.id)) continue;
          let d = Infinity;
          for (const p of ke) d = Math.min(d, hyp(this.nguoi[p].x - c.x, this.nguoi[p].y - c.y));
          if (!ke.length) d = hyp(this.mayBay.x - c.x, this.mayBay.y - c.y);
          if (d > xa) { xa = d; an = c; }
        }
        if (an) this.chuGa({ id: this.id++, x: an.x, y: an.y - 60 * cellK(an), text: '🫘 ĐI ĂN ĐẬU THẦN!', mau: '#7be04a', t: 0 });
      }
      doi.an = an?.id ?? -1;
      if (an) this.cellRaTran(an, 'an', undefined);
      const chien = an ? ds.filter((c) => c !== an) : ds;
      // Chỉ có máy bay (mọi người đều ngồi trên máy bay): cả đội bắn máy bay
      if (!ke.length) {
        doi.tach = [];
        for (const c of chien) this.cellRaTran(c, 'dan', MUC_MB);
        continue;
      }
      const tach = chien.filter((c) => doi.tach.includes(c.id));
      const soTach = Math.min(chien.length, CELL_TACH_SO[ds[0]!.cap] ?? 1);
      if (tach.length && !ke.includes(doi.muc)) doi.muc = ke[0]!;
      while (tach.length < soTach) {
        // Con gần nhân vật nhất (đã có con tách đàn thì gần người con đó đang đuổi) tách đàn đuổi người đó
        let gan = Infinity, chon: Cell | undefined;
        for (const c of chien) {
          if (tach.includes(c)) continue;
          for (const p of tach.length ? [doi.muc] : ke) {
            const d = hyp(this.nguoi[p].x - c.x, this.nguoi[p].y - c.y);
            if (d < gan) { gan = d; chon = c; if (!tach.length) doi.muc = p; }
          }
        }
        if (!chon) break;
        tach.push(chon);
        if (ds.length > 1) this.chuGa({ id: this.id++, x: chon.x, y: chon.y - 60 * cellK(chon), text: '❗ TÁCH ĐÀN', mau: '#ffd166', t: 0 });
        if (chon.cay !== undefined) { chon.cay = undefined; if (!chon.chien) chon.nap = undefined; }
      }
      doi.tach = tach.map((c) => c.id);
      if (!ke.includes(doi.muc)) doi.muc = ke[0]!;
      const khac = ke.find((p) => p !== doi.muc);
      // Người kia ngồi máy bay (đậu chờ): cả đàn bắn máy bay; chỉ 1 người trên đảo thì cả đàn cùng đuổi người đó
      const muc2 = khac ?? (mb ? MUC_MB : doi.muc);
      for (const c of chien) {
        const vai = tach.includes(c) ? 'tach' : muc2 !== undefined ? 'dan' : undefined;
        this.cellRaTran(c, vai, vai === 'tach' ? doi.muc : vai === 'dan' ? muc2 : undefined);
      }
    }
  }

  /** Từ phút 5 (đã chơi tới CELL_TRUY_T), lúc đảo chưa xuất trận: Cell cấp 0–3 đi ăn đậu thần chuẩn bị đánh (không giới hạn số hạt) */
  private cellChuanBi(c: Cell): boolean {
    return this.cellTruyT && !this.cellCuuDo && c.cap < SO_CAP - 1 && !c.ngoi;
  }

  /** Giao vai cho Cell (rời vòng tiệc nếu có vai); `chuanBi`: đi ăn đậu chuẩn bị (từ phút 5) thì không bật thanh máu xanh lá `tungAn` */
  private cellRaTran(c: Cell, vai: 'tach' | 'dan' | 'an' | undefined, muc: number | undefined, chuanBi = false): void {
    // Con đi ăn đậu đổi vai (thành con tách đàn) giữa lúc vận chưởng bắn cây thì bỏ chưởng đó
    if (c.vai === 'an' && vai !== 'an') { c.cay = undefined; if (c.nap !== undefined && c.chien) { c.nap = undefined; c.chien = false; } }
    if (vai && c.tiec) { c.tiec = false; c.nap = undefined; c.choDich ??= 0; c.choChuong ??= this.t + 0.5 + Math.random() * 2; }
    if (c.muc !== muc && c.nap !== undefined && c.chien && (c.muc === MUC_MB || muc === MUC_MB)) { c.nap = undefined; c.chien = false; }
    c.vai = vai;
    if (vai === 'an' && !chuanBi) c.tungAn = true;
    c.muc = muc;
  }

  // Cell: đội hình theo `doiHinhCell()`; có mục tiêu thì đánh (đấm đá, chưởng, dịch chuyển tức thời); không có thì về vòng tiệc (hoặc lang thang nếu đảo không có tiệc)
  private capNhatCell(dt: number): void {
    this.doiHinhCell();
    const dtKhung = dt;
    const doAn = this.cell.find((c) => c.hoi === 'dang' && !c.chet);
    for (const c of this.cell) {
      if (c.chet) { c.tChet += dtKhung; continue; }
      // Cell đỏ triệu hồi hết giờ: tan đi
      if (c.trieu !== undefined && (c.trieu -= dtKhung) <= 0) { this.cellTrieuHet(c); continue; }
      // Tự hồi máu (tới máu tối đa; máu ăn thêm vượt mức thì giữ nguyên)
      const hpMax = cellHpMax(c);
      if (c.hp < hpMax) c.hp = Math.min(hpMax, c.hp + CELL_HOI_MAU * dtKhung);
      // Cell đỏ đầy máu và không bị đánh CELL_DO_TANG_CHO giây: cứ mỗi giây máu tối đa (và máu hiện có) +CELL_DO_TANG, không giới hạn
      if (c.cap === SO_CAP - 1 && c.trieu === undefined) {
        c.yen = (c.yen ?? CELL_DO_TANG_CHO) + dtKhung;
        if (c.hp >= hpMax && c.yen >= CELL_DO_TANG_CHO && !this.chonDat) {
          c.tang = (c.tang ?? 0) + dtKhung;
          while (c.tang >= 1) { c.tang -= 1; c.hpThem = (c.hpThem ?? 0) + CELL_DO_TANG; c.hp += CELL_DO_TANG; }
        } else c.tang = 0;
      }
      // Từ phút 5: Cell đỏ mỗi CELL_DO_SAT_NHIP (1s), Cell khác mỗi CELL_SAT_NHIP (3s) +CELL_SAT_TANG sát thương cộng thẳng mỗi đòn đấm / đá / chưởng, không giới hạn
      if (this.tGame >= CELL_TRUY_T && c.trieu === undefined) {
        const nhip = c.cap === SO_CAP - 1 ? CELL_DO_SAT_NHIP : CELL_SAT_NHIP;
        c.tangSat = (c.tangSat ?? 0) + dtKhung;
        while (c.tangSat >= nhip) { c.tangSat -= nhip; c.satDau = (c.satDau ?? 0) + CELL_SAT_TANG; }
      }
      // Cell ngoài màn hình và xa mọi nhân vật chỉ là "một chấm": cập nhật thưa (mỗi CELL_THUA_NHIP khung, so le theo id) với dt dồn lại
      if (this.cellThua(c)) {
        c.dtThua = (c.dtThua ?? 0) + dtKhung;
        if ((this.khungSo + c.id) % CELL_THUA_NHIP !== 0) continue;
        dt = c.dtThua;
      } else dt = dtKhung + (c.dtThua ?? 0);
      c.dtThua = 0;
      c.phase += dt;
      c.nhay = Math.max(0, c.nhay - dt);
      c.danh = Math.max(0, c.danh - dt);
      // Cell bạo nộ đang hoá socola: đứng yên, không đánh
      if ((c.socola ?? 0) > 0) {
        c.socola = Math.max(0, c.socola! - dt);
        c.chay = false;
        c.nap = undefined;
        continue;
      }
      // Cell đỏ dưới 20% máu (một lần mỗi ván): đứng im bất tử, triệu hồi rồi ăn đàn Cell con
      if (this.cellAnDan(c, dt)) continue;
      // Cell con đã bị triệu hồi: đứng chờ bị ăn, không đánh (vẫn bị người chơi hạ được)
      if (doAn && this.laCellCon(c)) {
        c.chay = c.id === doAn.anCon;
        c.lat = doAn.x < c.x;
        continue;
      }
      // Cell đỏ truy sát: đã mất ngọc 2 sao thì bám theo Mabu / Zinbu khắp nơi tới khi nó chết
      if (this.cellTruy(c)) {
        this.cellTruyChon(c);
        if (c.muc === undefined) { c.chay = false; c.nap = undefined; c.chien = false; continue; }
      }
      // Cell giữ ngọc không có ai để đánh: đi về chỗ ngồi giữa đảo rồi ngồi im trên viên ngọc
      if (c.ngoi && c.muc === undefined) {
        c.nap = undefined;
        c.chien = false;
        if (this.cellDiToi(c, c.hx, c.hy, dt, 0.8) < 20) { c.x = c.hx; c.y = c.hy; c.chay = false; }
        continue;
      }
      const tcc = this.tiecCua(c);
      if (c.tiec && tcc?.on) { this.cellTiec(c, tcc, dt); continue; }
      // Mọi Cell đang đánh nhau / đi ăn đậu mà thấy đậu thần rơi (trong tầm nhìn, chỗ nó được ăn) thì bỏ đánh, chạy tới ăn trước
      if ((c.muc !== undefined || c.vai === 'an') && this.cellChayAnDau(c, dt)) continue;
      if (c.vai === 'an') { this.cellAnDau(c, dt); continue; }
      if (c.muc === MUC_MB) { this.cellBanMb(c, dt); continue; }
      const ke = c.muc !== undefined ? this.nguoi[c.muc] : undefined;
      if (ke) { this.cellChien(c, ke, dt); continue; }
      c.nap = undefined;
      c.chien = false;
      // Hết việc: đi về chỗ của mình trên vòng tiệc rồi ngồi tiệc tiếp
      if (tcc?.on) {
        const p = viTriVong(tcc, c.goc ?? 0);
        if (this.cellDiToi(c, p.x, p.y, dt, 0.8) < 20 * cellK(c)) { c.tiec = true; c.x = p.x; c.y = p.y; }
        continue;
      }
      // Đảo không có tiệc (ván lưu cũ): lang thang, hay tụ tập
      c.doi -= dt;
      if (c.doi <= 0 || hyp(c.dx - c.x, c.dy - c.y) < 30) {
        const k = cellK(c);
        const ban = this.cell.filter((o) => o !== c && !o.chet && hyp(o.x - c.x, o.y - c.y) < CELL_TU_TAM);
        const g = Math.random() * Math.PI * 2;
        if (ban.length && Math.random() < CELL_TU) {
          const o = ban[Math.floor(Math.random() * ban.length)]!;
          const r = (22 + Math.random() * 30) * k;
          c.dx = o.x + Math.cos(g) * r; c.dy = o.y + Math.sin(g) * r;
        } else {
          const r = 100 + Math.random() * 500;
          c.dx = c.hx + Math.cos(g) * r; c.dy = c.hy + Math.sin(g) * r;
        }
        c.doi = 3 + Math.random() * 4;
      }
      const cu = { x: c.x, y: c.y };
      const b = Math.min(hyp(c.dx - c.x, c.dy - c.y), CELL_TOC[c.cap]! * 0.5 * dt);
      this.cellDiToi(c, c.dx, c.dy, dt, 0.5);
      // Bị bờ biển chặn mà không nhích được thì chọn điểm khác
      if (hyp(c.x - cu.x, c.y - cu.y) < b * 0.3) c.doi = 0;
    }
    // Xác nằm đủ lâu thì biến mất
    this.cell = this.cell.filter((c) => !c.chet || c.tChet < CELL_CHET_T);
  }

  /** Đậu thần Cell được ăn: trong vòng đảo của nó (Cell đỏ truy sát thì ở đâu cũng được), khớp với điều kiện ăn trong `capNhatVatPham()` */
  private cellDuocAnDau(c: Cell, v: VatPham): boolean {
    if (this.cellDiCuu(c) || c.trieu !== undefined || c.hoi === 'dang') return false;
    if (this.cellTruy(c)) return true;
    const dao = this.daoCell(c);
    return daoCua(v.x, v.y) === dao && trongVongDao(v.x, v.y, dao);
  }

  /** Táo (đỏ / xanh) Cell được ăn: mọi Cell (trừ con triệu hồi), trong vòng đảo của nó; đang truy sát (kể cả đàn Cell con đi cứu Cell đỏ) thì ở đâu cũng được, kể cả vườn gà */
  private cellAnTao(c: Cell, v: VatPham): boolean {
    if ((v.loai !== 'do' && v.loai !== 'xanh') || c.trieu !== undefined || c.hoi === 'dang') return false;
    if (this.cellTruy(c)) return true;
    const dao = this.daoCell(c);
    return daoCua(v.x, v.y) === dao && trongVongDao(v.x, v.y, dao);
  }

  /** Thấy đậu thần hoặc táo trong TAM_NHIN của Cell, chỗ nó được ăn, thì bỏ chưởng đang vận, chạy tới ăn; trả về true khi đang đi ăn */
  private cellChayAnDau(c: Cell, dt: number): boolean {
    let gan = TAM_NHIN + CELL_BK * cellK(c), dau: VatPham | undefined;
    for (const v of this.vatPham) {
      if (v.loai !== 'dau' && v.loai !== 'do' && v.loai !== 'xanh') continue;
      const d = hyp(v.x - c.x, v.y - c.y);
      if (d < gan && (v.loai === 'dau' ? this.cellDuocAnDau(c, v) : this.cellAnTao(c, v))) { gan = d; dau = v; }
    }
    if (!dau) return false;
    if (c.nap !== undefined && c.chien) { c.nap = undefined; c.chien = false; }
    this.cellDiToi(c, dau.x, dau.y, dt, c.vai === 'an' ? CELL_AN_TOC : 1);
    return true;
  }

  /**
   * Con đi ăn đậu (`vai: 'an'`): có đậu thần trên đảo thì chạy tới ăn (`capNhatVatPham()`); không thì tới gần cây chưa đổ gần nhất trên đảo
   * và bắn chưởng cho cây đổ rơi đậu (không ai nhìn thấy nó thì cây đổ luôn, không tạo chùm / hiệu ứng); hết cây thì trốn ra xa nhân vật.
   */
  private cellAnDau(c: Cell, dt: number): void {
    const dao = this.daoCell(c);
    // Gặp Mabu / Zinbu (lại gần trong CELL_AN_GAP, nhân vật nhìn thấy nó): dịch chuyển tức thời tới chỗ trên đảo xa mọi nhân vật nhất để trốn
    if ((c.choDich ?? 0) <= this.t && this.cellTrenCam(c)) {
      const ke = this.nguoi.filter((m) => !m.vang && !this.khuat(m));
      const xaNhat = (x: number, y: number) => ke.reduce((d, m) => Math.min(d, hyp(m.x - x, m.y - y)), Infinity);
      if (ke.length && xaNhat(c.x, c.y) < CELL_AN_GAP) {
        let tot = -1, cho: { x: number; y: number } | undefined;
        for (let i = 0; i < 16; i++) {
          const p = diemTrenDao(dao, 250);
          if (!trongVongDao(p.x, p.y, dao) || trongVuon(p.x, p.y)) continue;
          const d = xaNhat(p.x, p.y);
          if (d > tot) { tot = d; cho = p; }
        }
        c.choDich = this.t + CELL_AN_DICH_HOI;
        if (cho && tot > CELL_AN_GAP) {
          const k = cellK(c);
          c.nap = undefined; c.chien = false; c.chay = false;
          this.vetGa({ id: this.id++, x: c.x, y: c.y - 25 * k, t: 0, loai: 'no' });
          this.chuGa({ id: this.id++, x: c.x, y: c.y - 55 * k, text: '💨 CELL TRỐN!', mau: '#7be04a', t: 0 });
          c.x = cho.x; c.y = cho.y;
          giuTrongMap(c, leCell(c), false, 'dao');
          this.vetGa({ id: this.id++, x: c.x, y: c.y - 25 * k, t: 0, loai: 'no' });
          return;
        }
      }
    }
    if (c.nap !== undefined && c.chien) { this.cellBanChien(c, dt); return; }
    const trenDao = (x: number, y: number) => daoCua(x, y) === dao && trongVongDao(x, y, dao);
    let gan = Infinity, dau: VatPham | undefined;
    for (const v of this.vatPham) {
      if (v.loai !== 'dau' || !trenDao(v.x, v.y)) continue;
      const d = hyp(v.x - c.x, v.y - c.y);
      if (d < gan) { gan = d; dau = v; }
    }
    if (dau) { this.cellDiToi(c, dau.x, dau.y, dt, CELL_AN_TOC); return; }
    gan = Infinity;
    let iCay = -1;
    this.trangTri.forEach((t, i) => {
      if (!t.sa || t.loai !== 0 || t.doLuc !== undefined || !trenDao(t.x, t.y)) return;
      const d = hyp(t.x - c.x, t.y - c.y);
      if (d < gan) { gan = d; iCay = i; }
    });
    if (iCay >= 0) {
      const cay = this.trangTri[iCay]!;
      c.cay = iCay;
      if (gan < CELL_AN_TAM) {
        c.chay = false;
        c.lat = cay.x < c.x;
        if ((c.choChuong ?? 0) > this.t) return;
        if (this.cellTrenCam(c)) this.cellVanChuong(c);
        else {
          this.doCay(cay, cay.x - c.x);
          c.choChuong = this.t + CELL_CHUONG_HOI[c.cap]!;
        }
        return;
      }
      this.cellDiToi(c, cay.x, cay.y, dt, CELL_AN_TOC);
      return;
    }
    c.cay = undefined;
    // Hết cây (đang mọc lại): trốn ra xa nhân vật gần nhất
    let gn = Infinity, n: NguoiChoi | undefined;
    for (const m of this.nguoi) {
      if (m.vang || this.khuat(m)) continue;
      const d = hyp(m.x - c.x, m.y - c.y);
      if (d < gn) { gn = d; n = m; }
    }
    if (!n || gn > CELL_AN_TRON) { c.chay = false; return; }
    const ux = (c.x - n.x) / (gn || 1), uy = (c.y - n.y) / (gn || 1);
    this.cellDiToi(c, c.x + ux * 400, c.y + uy * 400, dt, CELL_AN_TOC);
  }

  /**
   * Cell đỏ gốc ăn đàn Cell con, một lần mỗi ván (`Cell.hoi`): máu dưới CELL_HOI_DUOI thì đứng im, bất tử, triệu hồi mọi Cell con còn sống tới quanh mình
   * rồi ăn từng con cho tới CELL_AN_DAN_T; hết Cell con (ăn hết hoặc bị người chơi hạ hết) thì đánh tiếp. Trả về true khi đang ăn (capNhatCell() bỏ qua phần đánh).
   */
  private cellAnDan(c: Cell, dt: number): boolean {
    if (c.hoi !== 'dang' && !(this.cellConAn(c) && c.hp < cellHpMax(c) * CELL_HOI_DUOI)) return false;
    const k = cellK(c);
    // Ván lưu cũ đang dở trốn đi ăn đậu (chưa có anT) cũng bắt đầu từ đây
    if (c.hoi === undefined || c.anT === undefined) {
      c.hoi = 'dang';
      c.anT = 0;
      c.anMoc = CELL_AN_DAN_CHO;
      c.nap = undefined; c.chien = false; c.cay = undefined; c.danh = 0;
      this.trieuDanCon(c);
    }
    c.chay = false;
    c.anT += dt;
    for (;;) {
      const con = this.cell.find((o) => o.id === c.anCon && this.laCellCon(o)) ?? this.cell.find((o) => this.laCellCon(o));
      if (!con) break;
      c.anCon = con.id;
      const tCon = c.anMoc! - c.anT;
      if (tCon > 0) {
        // Sắp tới lượt: bị hút vào người Cell đỏ, tới nơi đúng lúc bị ăn
        if (tCon < CELL_AN_DAN_HUT) {
          const f = Math.min(1, dt / (tCon + dt));
          con.x += (c.x - con.x) * f;
          con.y += (c.y - con.y) * f;
        }
        return true;
      }
      this.cellAnCon(c, con);
      const conLai = this.soCellCon;
      if (conLai) c.anMoc! += Math.max(0, CELL_AN_DAN_T - c.anMoc!) / conLai;
    }
    c.hoi = 'xong';
    c.anT = c.anMoc = c.anCon = undefined;
    this.chuGa({ id: this.id++, x: c.x, y: c.y - 70 * k, text: '🔥 CELL ĐỎ ĂN XONG, QUAY LẠI ĐÁNH!', mau: '#ff3b30', t: 0 });
    return false;
  }

  /** Mọi Cell con còn sống dịch chuyển tới quanh Cell đỏ `c`, đứng chờ bị ăn */
  private trieuDanCon(c: Cell): void {
    this.cellCuuDo = true;
    let i = 0;
    for (const o of this.cell) {
      if (!this.laCellCon(o)) continue;
      o.tiec = false; o.vai = undefined; o.muc = undefined; o.cay = undefined; o.nap = undefined; o.chien = false; o.danh = 0;
      this.vetGa({ id: this.id++, x: o.x, y: o.y - 25 * cellK(o), t: 0, loai: 'no' });
      // Rải theo góc vàng trên 3 vòng để các con không đè nhau
      const g = i * 2.399, r = 380 + (i % 3) * 170;
      i++;
      o.x = c.x + Math.cos(g) * r; o.y = c.y + Math.sin(g) * r * 0.6;
      giuTrongMap(o, leCell(o), true, 'dao');
      this.vetGa({ id: this.id++, x: o.x, y: o.y - 25 * cellK(o), t: 0, loai: 'no' });
    }
    this.chuGa({ id: this.id++, x: c.x, y: c.y - 70 * cellK(c), text: '🛡 CELL ĐỎ BẤT TỬ: TRIỆU HỒI ĐÀN CELL CON ĐỂ ĂN!', mau: '#ff3b30', t: 0 });
    this.rungMan(0.4, 6);
  }

  /** Cell đỏ `c` ăn Cell con `con`: +CELL_AN_DAN_TL máu tối đa (cả máu hiện có) và sức mạnh (cộng thẳng mỗi đòn) của con đó; con đó biến mất, không tính điểm */
  private cellAnCon(c: Cell, con: Cell): void {
    const mau = Math.max(1, Math.round(Math.max(cellHpMax(con), con.hp) * CELL_AN_DAN_TL));
    const sat = Math.max(1, Math.round(this.sucCell(con) * CELL_AN_DAN_TL));
    c.hpThem = (c.hpThem ?? 0) + mau;
    c.hp += mau;
    c.satDau = (c.satDau ?? 0) + sat;
    c.anCon = undefined;
    con.chet = true;
    con.tChet = CELL_CHET_T;
    const t = this.tamCell(c);
    this.vetGa({ id: this.id++, x: t.x, y: t.y, t: 0, loai: 'chay', co: 0.8 });
    this.chuGa({ id: this.id++, x: t.x + ngauNhien(-80, 80), y: t.y - 120, text: `😋 ĂN CELL CON +${mau} ❤ +${sat} ⚔`, mau: '#ff9f1a', t: 0 });
  }

  /** Cell đỏ (cấp cao nhất) còn sống mà ngọc 2 sao của nó đã bị lấy, hoặc đã chơi tới CELL_TRUY_T: truy sát tới bất kỳ đâu, bỏ qua vòng đảo */
  private cellTruy(c: Cell): boolean {
    return !c.chet && (c.trieu !== undefined || this.cellDiCuu(c) || (c.cap === SO_CAP - 1 && (this.cellTruyT || this.ngocNhat.includes(NGOC_TIEC_SAO))));
  }

  /** Cell cấp 0–3 đi cứu Cell đỏ (`cellCuuDo`): truy sát khắp nơi như Cell đỏ, không ăn đậu thần */
  private cellDiCuu(c: Cell): boolean {
    return this.cellCuuDo && c.cap < SO_CAP - 1;
  }

  /** Cell đỏ gốc bị hạ mà còn Cell con: cả đàn (cấp 0–3) dịch chuyển tức thời tới quanh chỗ nó chết (`cho`) để đánh, từ đó truy sát khắp nơi */
  private batDauCellCuu(cho: { x: number; y: number }): void {
    if (this.cellCuuDo) return;
    this.cellCuuDo = true;
    for (const c of this.cell) {
      if (c.chet || !this.cellDiCuu(c)) continue;
      c.cay = undefined;
      if (c.nap !== undefined) { c.nap = undefined; c.chien = false; }
      this.cellDichChuyen(c, cho, { r: CELL_CON_GIU, g: c.id * 2.399 });
    }
    this.chu.push({ id: this.id++, x: cho.x, y: cho.y - 300, text: '💀 CELL ĐỎ BỊ HẠ: CẢ ĐÀN CELL DỊCH CHUYỂN TỚI BÁO THÙ!', mau: '#ff3b30', t: 0 });
  }

  /** Chơi tới CELL_TRUY_T: Cell đỏ (còn sống) rời đảo đi truy sát Mabu / Zinbu mọi nơi cả ván (như bóng ma Goku) */
  private kiemTraCellTruy(): void {
    if (this.cellTruyT || this.tGame < CELL_TRUY_T || banDoHt !== 'sa') return;
    this.cellTruyT = true;
    if (!this.cell.some((c) => c.cap === SO_CAP - 1 && !c.chet)) return;
    const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
    if (n) this.chu.push({ id: this.id++, x: n.x, y: n.y - 420, text: '🔥 5 PHÚT: CELL ĐỎ ĐI TRUY SÁT!', mau: '#ff3b30', t: 0 });
    this.rungMan(0.5, 8);
  }

  /** Cell đỏ gốc tạo bản sao khi tới mốc `cellSaoMoc` (đầu ván phút 6, sau đó CELL_SAO_NHIP (1 phút) kể từ lần nhân bản trước) */
  private kiemTraCellSao(): void {
    if (banDoHt !== 'sa' || this.tGame < this.cellSaoMoc) return;
    this.taoCellSao();
  }

  /** Mốc nhân bản: đặt mốc kế tiếp = bây giờ + CELL_SAO_NHIP; Cell đỏ gốc còn sống và chưa đủ CELL_SAO_TOI_DA bản sao còn sống thì đẻ một con
   *  giống y hệt nó (máu hiện có, máu tối đa, sức mạnh, sát thương cộng thêm) đứng cạnh. Gọi ở kiemTraCellSao().
   *  Bản sao đánh / truy sát / tăng sức như Cell đỏ nhưng không ăn đàn Cell con, không giữ ngọc, chết không triệu hồi đàn Cell */
  private taoCellSao(): void {
    if (banDoHt !== 'sa') return;
    this.cellSaoMoc = this.tGame + CELL_SAO_NHIP;
    const g = this.cellDo;
    if (!g) return;
    const so = this.cell.filter((c) => c.banSao && !c.chet).length;
    if (so >= CELL_SAO_TOI_DA) return;
    const k = cellK(g);
    // Thử nhiều hướng quanh Cell đỏ gốc, lấy chỗ xa mọi Cell đỏ còn sống nhất (sau khi kẹp vào đất)
    const doDo = this.cell.filter((c) => !c.chet && c.cap === g.cap);
    const goc0 = Math.random() * Math.PI * 2;
    let v = { x: g.x, y: g.y };
    let tot = -1;
    for (let i = 0; i < CELL_SAO_HUONG; i++) {
      const goc = goc0 + (i / CELL_SAO_HUONG) * Math.PI * 2;
      const u = { x: g.x + Math.cos(goc) * CELL_SAO_CACH * k, y: g.y + Math.sin(goc) * CELL_SAO_CACH * 0.6 * k };
      giuTrongMap(u, leCell(g), false, 'dao');
      if (this.trieuHoi) giamThan(u, false);
      let gan = Infinity;
      for (const c of doDo) gan = Math.min(gan, hyp(c.x - u.x, (c.y - u.y) / 0.6));
      if (gan > tot) { tot = gan; v = u; }
    }
    this.cell.push({
      id: this.id++, cap: g.cap, dao: g.dao, x: v.x, y: v.y, hx: g.hx, hy: g.hy, hp: Math.max(1, g.hp), lat: v.x > g.x, phase: 0, chay: false,
      dx: v.x, dy: v.y, doi: 0, choDanh: 0, danh: 0, nhay: 0, chet: false, tChet: 0,
      suc: g.suc, satDau: g.satDau, hpThem: g.hpThem, hoi: 'xong', banSao: true, choDich: 0, choChuong: this.t + 1,
    });
    this.vetGa({ id: this.id++, x: v.x, y: v.y - 60 * k, t: 0, loai: 'chay', co: 1.6 });
    this.chuGa({ id: this.id++, x: g.x, y: g.y - 80 * k, text: `🧬 CELL ĐỎ TẠO BẢN SAO! (${so + 1}/${CELL_SAO_TOI_DA})`, mau: '#ff3b30', t: 0 });
  }

  /** Ghi nhớ đã có người ra khỏi vườn gà chưa (`daRaVuon`, `cellTruyVuon`, lưu trong ván lưu) */
  private kiemTraOLiVuon(): void {
    if (this.daRaVuon || banDoHt !== 'sa') return;
    if (this.nguoi.some((n) => !n.vang && !trongVuon(n.x, n.y))) { this.daRaVuon = true; return; }
    if (this.tGame < CELL_TRUY_T) return;
    this.daRaVuon = true;
    this.cellTruyVuon = true;
  }

  /** Hệ số tốc độ di chuyển của gà theo thời gian chơi (GA_TOC_MOC): 1 · ×1,5 từ phút 5 · ×2 từ phút 10 · ×3 từ phút 15 */
  private tocGaTheoPhut(): number {
    if (banDoHt !== 'sa') return 1;
    for (const m of GA_TOC_MOC) if (this.tGame >= m.t) return m.k;
    return 1;
  }

  /** Phút 15: gà rời vườn bay đi truy sát Mabu / Zinbu khắp nơi */
  private get gaTruy(): boolean {
    return banDoHt === 'sa' && this.tGame >= GA_TRUY_T;
  }

  /** Vùng kẹp của gà đi bộ: trước phút 15 luôn trong vườn gà; đang truy sát thì theo chỗ đang đứng (vườn hoặc đất đảo / núi / thần điện) */
  private vungGa(g: Ga): 'vuon' | 'dao' | undefined {
    return this.gaTruy ? vungCua(g) : 'vuon';
  }

  /** Vùng kẹp của trứng / gà mới nở: trước phút 15 trong vườn gà; phút 15 vua gà vừa đuổi vừa đẻ nên theo chỗ đất đang đứng */
  private vungTrung(o: { x: number; y: number }): 'vuon' | 'dao' | undefined {
    return this.gaTruy ? vungCua(o) : 'vuon';
  }

  /**
   * Phút 15 (GA_TRUY_T): mọi gà con, tướng gà và vua gà (đang Lao / Bay / trốn chạy nhanh thì làm nốt) nhận Mabu / Zinbu / Super Bư ở bất kỳ đâu.
   * Người gần nhất xa hơn GA_TRUY_GAN (hoặc gà đang ở trên vực) thì bay thẳng tới với tốc độ thật GA_TRUY_TOC (= 1/2 tốc độ lao bóng ma Goku),
   * qua vực / tường vườn như bóng ma Goku; gần và đang trên đất thì hạ xuống đuổi / đánh như thường. Trả về true nếu đang bay.
   */
  private gaBayTruy(g: Ga): boolean {
    // Vua gà đang trốn chạy nhanh (bất tử) thì chạy nốt
    if (!this.gaTruy || g.chieu || g.tron) {
      g.truyBay = false;
      return false;
    }
    let muc: NguoiChoi | null = null;
    let gan = Infinity;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n)) continue;
      const d = hyp(n.x - g.x, n.y - g.y);
      if (d < gan) { gan = d; muc = n; }
    }
    const trenDat = trongVuon(g.x, g.y) || doSau(g.x, g.y) > 0;
    if (trenDat && (!muc || gan <= GA_TRUY_GAN)) {
      g.truyBay = false;
      return false;
    }
    g.nhao = null;
    g.kiet = 0;
    g.truyBay = true;
    g.doiHuong = 0;
    if (!muc) { g.vx = g.vy = 0; return true; }
    // Vị trí cộng vận tốc × HE_SO_TOC_GA × tocGaTheoPhut() nên chia ngược lại cho ra đúng tốc độ thật GA_TRUY_TOC
    const v = GA_TRUY_TOC / (HE_SO_TOC_GA * this.tocGaTheoPhut());
    const d = gan || 1;
    g.vx = ((muc.x - g.x) / d) * v;
    g.vy = ((muc.y - g.y) / d) * v;
    return true;
  }

  /** Báo một lần mỗi mốc tăng tốc độ gà (phút 5 / 10 / 15) */
  private kiemTraGaToc(): void {
    if (banDoHt !== 'sa') return;
    let bac = 0;
    let moc = 0;
    for (const m of GA_TOC_MOC) if (this.tGame >= m.t) { bac++; moc = Math.max(moc, m.t); }
    if (bac <= this.gaTocBac) return;
    this.gaTocBac = bac;
    // Tải ván đã qua mốc từ lâu thì không báo lại
    if (this.tGame - moc > 2) return;
    const text = this.gaTruy ? '🐔 15 PHÚT: GÀ BAY ĐI TRUY SÁT KHẮP NƠI (TỐC ĐỘ x3)!' : `🐔 ${moc / 60} PHÚT: GÀ CHẠY NHANH x${String(this.tocGaTheoPhut()).replace('.', ',')}!`;
    const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
    if (n) this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text, mau: '#ffd23f', t: 0 });
  }

  /** Chơi tới GY_TRUY_T mà bóng ma Goku chưa bị hạ hẳn (còn sống hoặc đang chờ hồi sinh): nó rời núi đá bay đi truy sát Mabu / Zinbu cả ván */
  private kiemTraGyTruy(): void {
    const g = this.ginyu;
    if (this.gyTruy || this.tGame < GY_TRUY_T || (g.chet && !g.choHoi) || banDoHt !== 'sa') return;
    this.gyTruy = true;
    const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
    if (n) this.chu.push({ id: this.id++, x: n.x, y: n.y - 360, text: '👻 15 PHÚT: BÓNG MA GOKU BAY ĐI TRUY SÁT!', mau: '#c39bff', t: 0 });
    this.rungMan(0.5, 8);
  }

  /** Phút 20 (TRIEU_HOI_T) mà còn người chơi sống: người chơi (cả người đang gục) và mọi quái còn sống (Cell mọi cấp, Frieza, bóng ma Goku, vua gà, tướng gà, gà con, trứng) bị triệu hồi về thần điện.
   *  Từ đó không ai ra khỏi thần điện được (giamThan(), cổng / máy bay / phi thuyền khoá), đánh tới khi một bên thua; phút 25 còn sống thì thưởng 4 ngọc rồi sang mê cung bom (kiemTraSangMc()) */
  private kiemTraTrieuHoi(): void {
    if (this.trieuHoi || this.trieuMc || this.tGame < TRIEU_HOI_T || banDoHt !== 'sa' || this.tThang >= 0) return;
    if (!this.nguoi.some((m) => !m.vang && !m.het)) return;
    if (this.hetTrum()) {
      // Đã có cả ngọc 4 sao thì không còn gì để triệu hồi: cả đội cứ tự do đi lấy ngọc còn thiếu (6 sao đua rồng, 7 sao Đảo Sinh Tồn)
      if (!this.ngocNhat.includes(MC_NGOC_SAO)) this.trieuVeMc();
      return;
    }
    this.trieuHoi = true;
    this.cellTruyT = true;
    if (!this.frieza.chet) this.fzTruy = true;
    if (!this.ginyu.chet) this.gyTruy = true;
    this.raKhoiXe();
    // Thần điện trơ trọi: mọi cây cối / vật dụng (điện thờ, chòi, cọ…) nổ tung, chỉ còn nền gạch (mất luôn vật cản); cổng cũng biến mất
    THAN_VAT_TG.forEach((v, k) => {
      if (thanVo[k]) return;
      thanVo[k] = true;
      this.vet.push({ id: this.id++, x: (v.x0 + v.x1) / 2, y: (v.y0 + v.y1) / 2, t: 0, loai: 'chay', co: 1.8 });
    });
    const ds = this.veThanDien();
    // Chỉ triệu hồi trùm còn sống (đã chết, kể cả đang chờ hồi sinh, thì thôi): Cell đỏ giữa sân trên, Frieza trước điện thờ, bóng ma Goku bên cạnh
    const dat = (o: { x: number; y: number }, kx: number, ky: number) => {
      o.x = THAN.x0 + THAN.w * kx;
      o.y = THAN.y0 + THAN.h * ky;
      giamThan(o, false);
      this.vet.push({ id: this.id++, x: o.x, y: o.y - 150, t: 0, loai: 'chay', co: 2 });
    };
    for (const c of this.cell) if (c.cap === SO_CAP - 1 && !c.chet && !c.banSao) { dat(c, 0.25, 0.55); c.cay = undefined; c.choDich = 0; }
    if (!this.frieza.chet) dat(this.frieza, 0.5, 0.5);
    this.gyBoPhu();
    if (!this.ginyu.chet) dat(this.ginyu, 0.75, 0.55);
    // Mọi quái còn sống khác cũng bị triệu hồi: Cell con (cấp 0–3) truy sát khắp nơi như lúc đi cứu Cell đỏ (không ăn đậu thần),
    // vua gà, tướng gà, gà con và trứng rải khắp nửa trên thần điện (cách cổng, chỗ người chơi đứng)
    this.cellCuuDo = true;
    const rai = (o: { x: number; y: number }, no: boolean) => {
      o.x = THAN.x0 + THAN.w * (0.12 + Math.random() * 0.76);
      o.y = THAN.y0 + THAN.h * (0.15 + Math.random() * 0.45);
      giamThan(o, false);
      if (no) this.vet.push({ id: this.id++, x: o.x, y: o.y - 100, t: 0, loai: 'chay', co: 1 });
    };
    for (const c of this.cell) {
      if (c.chet || (c.cap === SO_CAP - 1 && !c.banSao)) continue;
      c.cay = undefined;
      c.tiec = false;
      if (c.nap !== undefined) { c.nap = undefined; c.chien = false; }
      rai(c, true);
    }
    for (const g of this.ga) {
      if (g.chet) continue;
      g.chieu = null;
      g.nhao = null;
      g.truyBay = false;
      g.tron = undefined;
      g.day = undefined;
      rai(g, g.loai === 'boss');
    }
    for (const tr of this.trungDe) rai(tr, false);
    this.vuonNgu = false;
    this.am.phat('chuong');
    this.rungMan(0.8, 14);
    const n = ds.find(({ n }) => !n.het)?.n ?? ds[0]?.n;
    if (n) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 420, text: '🏯 PHÚT 20: MỌI QUÁI VẬT BỊ TRIỆU HỒI VỀ THẦN ĐIỆN!', mau: '#d9b3ff', t: 0 });
      const k = this.ngocThuong().length;
      if (k) this.chu.push({ id: this.id++, x: n.x, y: n.y - 350, text: `⚔ TRỤ VỮNG TỚI PHÚT 25: THƯỞNG ${k} VIÊN NGỌC RỒNG!`, mau: '#ffd23f', t: 0 });
    }
  }

  /** Mọi người chơi ra khỏi máy bay / phi thuyền / quả cầu trốn (lúc bị triệu hồi) */
  private raKhoiXe(): void {
    this.nhapRong = [-1, -1];
    const m = this.mayBay;
    if (m.ngoi.length) { m.ngoi = []; m.pha = 'dau'; m.t = 0; m.z = 0; m.x = m.goc.x; m.y = m.goc.y; }
    const pt = this.phiThuyen;
    if (pt.ngoi.length) { pt.ngoi = []; pt.pha = 'dau'; pt.t = 0; pt.z = 0; pt.mo = 0; pt.noi = 'vuon'; pt.x = pt.vuon.x; pt.y = pt.vuon.y; pt.cho = []; }
    for (const q of this.cauTron) if (q.pha === 'trong' || q.pha === 'vo') { q.pha = 'moc'; q.t = 0; }
  }

  /** 4 trùm (Cell đỏ, Frieza, bóng ma Goku, vua gà) đều đã chết hẳn */
  private hetTrum(): boolean {
    return this.soLanTuong > TUONG_HOI_SINH && this.frieza.chet && this.ginyu.chet && !this.cell.some((c) => c.cap === SO_CAP - 1 && !c.chet && c.trieu === undefined && !c.banSao) && !this.ga.some((g) => g.goc && !g.chet);
  }

  /** Phút 20 mà 4 trùm đều đã chết: cả đội (cả người gục) bị triệu hồi vào đường hầm mê cung bom (đoạn đã ra khỏi đảo 1, sát cửa vào) chơi lượt cuối;
   *  không ai ra khỏi map mê cung bằng đường hầm được (chanMeCung(), hầm sập sau lưng), chỉ ra bằng lối thoát góc dưới trái (mcRaDao() tắt mcCuoi) */
  private trieuVeMc(): void {
    this.trieuMc = true;
    this.mcCuoi = true;
    this.raKhoiXe();
    if (this.hopThe) this.tachHopThe(false);
    const ds = this.nguoi.map((n, p) => ({ n, p })).filter(({ n }) => !n.vang);
    ds.forEach(({ n, p }, i) => {
      n.x = MC.x1 + 180 + i * 300;
      n.y = MC_HAM.y;
      n.dich = null;
      n.dangDi = false;
      n.bay = null;
      const s = this.mc.nv[p]!;
      s.toi = null;
      s.di = null;
      s.nap = null;
      for (const cu of this.cuu) if (cu.p === p) { cu.x = n.x; cu.y = n.y; }
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 120, t: 0, loai: 'chay', co: 1.4 });
    });
    this.congCho = ds.map(({ p }) => p);
    this.camNgay = true;
    this.am.phat('chuong');
    this.rungMan(0.8, 14);
    const n = ds.find(({ n }) => !n.het)?.n ?? ds[0]?.n;
    if (n) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 420, text: '🧨 PHÚT 20: 4 TRÙM ĐÃ BỊ HẠ: TRIỆU HỒI VÀO MÊ CUNG BOM LƯỢT CUỐI!', mau: '#ffb347', t: 0 });
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 350, text: '🚪 CHỈ RA ĐƯỢC BẰNG LỐI THOÁT GÓC DƯỚI TRÁI!', mau: '#ffd23f', t: 0 });
    }
  }

  /** Đưa mọi người chơi (cả người đang gục) tới trước cổng thần điện; trả danh sách người được đưa đi */
  private veThanDien(): { n: NguoiChoi; p: number }[] {
    const ds = this.nguoi.map((n, p) => ({ n, p })).filter(({ n }) => !n.vang);
    ds.forEach(({ n }, i) => {
      n.x = THAN_CONG.x + (ds.length > 1 ? (i === 0 ? -170 : 170) : 0);
      n.y = THAN_CONG.y + CONG_RA_Y;
      n.dich = null;
      n.dangDi = false;
      n.bay = null;
      giamThan(n, false);
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 120, t: 0, loai: 'chay', co: 1.4 });
    });
    this.congCho = ds.map(({ p }) => p);
    this.camNgay = true;
    return ds;
  }

  /** Phút 25 (SANG_MC_T, đã triệu hồi): còn người sống thì cả đội được thưởng 4 viên ngọc rồng của các đảo (1 sao vua gà · 2 sao Cell đỏ ·
   *  3 sao bóng ma Goku · 5 sao Frieza; trùm còn sống cũng vậy), rồi chưa có ngọc 4 sao thì cả đội (cả người gục) bị dịch chuyển vào cửa mê cung bom
   *  chơi lần cuối: không ra khỏi map mê cung được (chanMeCung(), lối thoát khoá) cho tới khi nhặt ngọc 4 sao, sau đó về đảo 1 đi lấy nốt ngọc 6 / 7 sao.
   *  Đã có ngọc 4 sao thì về thẳng đảo 1 */
  private kiemTraSangMc(): void {
    if (!this.trieuHoi || this.sangMc || banDoHt !== 'sa' || this.tThang >= 0) return;
    if (this.hetTrumT < 0 && this.hetTrum()) this.hetTrumT = this.tGame;
    const som = this.hetTrumT >= 0 && this.tGame >= this.hetTrumT + HET_TRUM_MC_T;
    if (this.tGame < SANG_MC_T && !som) return;
    const song = this.nguoi.find((m) => !m.vang && !m.het);
    if (!song) return;
    this.sangMc = true;
    const thuong = this.ngocThuong();
    this.vatPham = this.vatPham.filter((v) => !(v.loai === 'ngoc' && thuong.includes(v.sao ?? 1)));
    for (const s of thuong) this.nhatNgoc(song, song.x, song.y - 150, s);
    // Ngọc đã nhặt rồi thì không thưởng lại; nhặt đủ cả 4 viên thì không có thưởng, không hiện chữ thưởng
    if (thuong.length) {
      const dau = this.tGame < SANG_MC_T ? '🏆 HẠ HẾT TRÙM THẦN ĐIỆN!' : '🏆 PHÚT 25: TRỤ VỮNG!';
      this.chu.push({ id: this.id++, x: song.x, y: song.y - 420, text: `${dau} THƯỞNG ${thuong.length} VIÊN NGỌC RỒNG!`, mau: '#ffd23f', t: 0 });
    }
    if (this.hopThe) this.tachHopThe(false);
    if (this.ngocNhat.includes(MC_NGOC_SAO)) {
      // Đã có ngọc 4 sao: thả cả đội về đảo 1 đi lấy nốt ngọc còn thiếu (trùm vẫn bị giam trên thần điện)
      this.mcRaDao(song, '🏝 RỜI THẦN ĐIỆN: ĐI TÌM NỐT NGỌC RỒNG CÒN THIẾU!');
      return;
    }
    const ds = this.nguoi.map((n, p) => ({ n, p })).filter(({ n }) => !n.vang);
    ds.forEach(({ n, p }, i) => {
      const o = tamO(MC_COT - 1 - i, 0);
      n.x = o.x;
      n.y = o.y;
      n.dich = null;
      n.dangDi = false;
      n.bay = null;
      const s = this.mc.nv[p]!;
      s.toi = null;
      s.di = null;
      s.nap = null;
      for (const cu of this.cuu) if (cu.p === p) { cu.x = n.x; cu.y = n.y; }
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 120, t: 0, loai: 'chay', co: 1.4 });
    });
    this.congCho = ds.map(({ p }) => p);
    this.camNgay = true;
    this.am.phat('chuong');
    this.rungMan(0.8, 14);
    const n = ds.find(({ n }) => !n.het)?.n ?? ds[0]?.n;
    if (n) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 350, text: '🧨 MÊ CUNG BOM LẦN CUỐI: CHƯA LẤY NGỌC 4 SAO THÌ KHÔNG RA ĐƯỢC!', mau: '#ffb347', t: 0 });
    }
  }

  /** Ngọc của 4 trùm (1 sao vua gà · 2 sao Cell đỏ · 3 sao bóng ma Goku · 5 sao Frieza) chưa nhặt: chỉ những viên này được thưởng */
  private ngocThuong(): number[] {
    return [1, NGOC_TIEC_SAO, GY_NGOC_SAO, FZ_NGOC_SAO].filter((s) => !this.ngocNhat.includes(s));
  }

  /** Mê cung bom lần cuối (phút 25): chưa nhặt ngọc 4 sao thì không ai ra khỏi map mê cung được */
  private get giamMc(): boolean {
    return this.sangMc && !this.ngocNhat.includes(MC_NGOC_SAO);
  }

  /** Người chơi đang bị giam trên thần điện (phút 20 → phút 25): không ra được, máy bay / phi thuyền khoá */
  private get biGiam(): boolean {
    return this.trieuHoi && !this.sangMc;
  }

  /** Sau phút 25 trùm vẫn bị giam trên thần điện còn người chơi được đi lấy ngọc 6 / 7 sao: trùm chỉ nhắm người đang ở trên thần điện */
  private ngoaiTamTrum(o: { x: number; y: number }): boolean {
    return this.sangMc && !trongThan(o.x, o.y);
  }

  /** Bị triệu hồi rồi được thả về đảo 1: đưa máy bay (không ai ngồi) tới đậu cạnh đầu đường hầm, không thì máy bay còn nằm trong vườn gà,
   *  đi bộ không tới được nên không bao giờ bay sang Đảo Sinh Tồn lấy ngọc 7 sao được */
  private mayBayVeDao1(): void {
    const m = this.mayBay;
    if (m.ngoi.length) return;
    const g = { x: MC_HAM.x1 + 750, y: MC_HAM.y };
    veDat(g);
    this.mayBay = taoMayBay(g.x, g.y);
  }

  /** Đã triệu hồi: mọi quái còn sống (Cell, Frieza, bóng ma Goku, gà, trứng) không ra khỏi thần điện (dịch chuyển / bay ra thì bị kéo lại) */
  private giamTrumThan(): void {
    if (!this.trieuHoi) return;
    // Frieza đang trốn đi ăn hồi máu (một lần cả ván) được rời thần điện, ăn xong bị giam lại
    for (const c of this.cell) if (!c.chet) giamThan(c, false);
    for (const g of this.ga) if (!g.chet) giamThan(g, !!g.truyBay);
    for (const tr of this.trungDe) giamThan(tr, false);
    if (!this.frieza.chet && !this.frieza.hoi) giamThan(this.frieza, false);
    if (this.fzSao) giamThan(this.fzSao.f, false);
    if (!this.ginyu.chet) giamThan(this.ginyu, true);
  }

  /** Đếm ngược trên thanh đen: phút cuối trước khi triệu hồi, và thời gian còn phải trụ trên thần điện */
  demNguoc(): { chu: string; mau: string } | null {
    if (banDoHt !== 'sa' || this.tThang >= 0) return null;
    const mmss = (s: number) => { const g = Math.max(0, Math.ceil(s)); return `${Math.floor(g / 60)}:${String(g % 60).padStart(2, '0')}`; };
    if (this.trieuHoi) {
      if (this.sangMc) return this.giamMc ? { chu: '🧨 Mê cung bom lần cuối: lấy ngọc 4 sao!', mau: '#ffb347' } : this.chuNgocThieu();
      const toi = this.ngocNhat.includes(MC_NGOC_SAO) ? '🏝 rời thần điện' : '🧨 sang mê cung bom';
      if (this.hetTrumT >= 0 && this.hetTrumT + HET_TRUM_MC_T < SANG_MC_T) return { chu: `Hết trùm: ${toi} sau ${mmss(this.hetTrumT + HET_TRUM_MC_T - this.tGame)}`, mau: '#ffb347' };
      const k = this.ngocThuong().length;
      return { chu: k ? `⭐ Trụ tới thưởng ${k} ngọc: ${mmss(SANG_MC_T - this.tGame)}` : `Trụ tới lúc ${toi}: ${mmss(SANG_MC_T - this.tGame)}`, mau: '#ffb347' };
    }
    if (this.mcCuoi) return { chu: '🧨 Mê cung bom lượt cuối: ra bằng lối thoát!', mau: '#ffb347' };
    if (this.trieuMc) return this.chuNgocThieu();
    if (this.tGame >= TRIEU_HOI_T - TRIEU_HOI_BAO && this.hetTrum()) return this.ngocNhat.includes(MC_NGOC_SAO) ? this.chuNgocThieu() : { chu: `⚠ Triệu hồi vào mê cung bom: ${mmss(TRIEU_HOI_T - this.tGame)}`, mau: '#ffb347' };
    if (this.tGame >= TRIEU_HOI_T - TRIEU_HOI_BAO) return { chu: `⚠ Triệu hồi về thần điện: ${mmss(TRIEU_HOI_T - this.tGame)}`, mau: '#d9b3ff' };
    return null;
  }

  /** Chữ nhắc các viên ngọc còn thiếu (sau khi hết các đợt triệu hồi) */
  private chuNgocThieu(): { chu: string; mau: string } | null {
    const thieu: number[] = [];
    for (let s = 1; s <= NGOC_THANG; s++) if (!this.ngocNhat.includes(s)) thieu.push(s);
    return thieu.length ? { chu: `⭐ Còn thiếu ngọc: ${thieu.join(', ')} sao`, mau: '#ffd23f' } : null;
  }

  /** Đã nhặt đủ NGOC_THANG viên ngọc rồng (1 sao vua gà · 2 sao Cell đỏ · 3 sao bóng ma Goku · 4 sao mê cung bom · 5 sao Frieza · 6 sao đua rồng · 7 sao Đảo Sinh Tồn) chưa */
  private duNgoc(): boolean {
    for (let s = 1; s <= NGOC_THANG; s++) if (!this.ngocNhat.includes(s)) return false;
    return true;
  }

  /** Nhặt đủ NGOC_THANG viên ngọc rồng (hạ 4 trùm, thắng mê cung bom, đua rồng và Đảo Sinh Tồn) thì thắng sau THANG_CHO giây (cho hoạt ảnh chạy xong) */
  private kiemTraThang(dt: number): void {
    if (banDoHt !== 'sa') return;
    if (this.tThang < 0) {
      if (!this.duNgoc()) return;
      this.tThang = 0;
      const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
      if (n) this.chu.push({ id: this.id++, x: n.x, y: n.y - 360, text: `🏆 ĐỦ ${NGOC_THANG} VIÊN NGỌC RỒNG: CHIẾN THẮNG!`, mau: '#ffd23f', t: 0 });
      this.nguoi.forEach((_, q) => this.chuongLenTroi(q));
      return;
    }
    this.tThang += dt;
    if (this.tThang >= THANG_CHO) this.ketThuc(true);
  }

  /** Chơi tới HOP_THE_MO_T: hợp thể Super Bư mở khoá ở mọi nơi; báo một lần ngay lúc qua mốc (tải ván đã quá mốc thì không báo) */
  private kiemTraHopMo(): void {
    if (this.hopMoBao || this.tGame < HOP_THE_MO_T) return;
    this.hopMoBao = true;
    if (this.tGame > HOP_THE_MO_T + 2 || banDoHt !== 'sa') return;
    const doi = this.nguoi.length === 2 && this.nguoi[0]!.ki + this.nguoi[1]!.ki === 1;
    const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
    if (doi && n) this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: '✨ 8 PHÚT: MỞ KHOÁ HỢP THỂ SUPER BƯ Ở MỌI NƠI!', mau: '#ffd23f', t: 0 });
  }

  /** Hợp thể Super Bư được ở mọi nơi: từ phút 8 (HOP_THE_MO_T) hoặc khi Frieza đã bay đi truy sát */
  private hopTheMo(): boolean {
    return this.fzTruy || this.tGame >= HOP_THE_MO_T;
  }

  /** Từ phút 10 (FZ_TRUY_T) Frieza thật còn sống mỗi giây +FZ_TANG_MAU máu (máu tối đa cũng tăng đúng chừng đó ở mọi dạng) và +FZ_TANG_SAT sát thương
   *  mỗi đòn đấm / chưởng, không giới hạn; Frieza triệu hồi không tự tăng (nhận sức của Frieza thật lúc triệu hồi) */
  private fzTangSuc(f: Frieza, dt: number): void {
    if (this.trieuFz || this.tGame < FZ_TRUY_T) return;
    f.tangT = (f.tangT ?? 0) + dt;
    while (f.tangT >= 1) {
      f.tangT -= 1;
      // Đang bị đánh (chưa đủ FZ_HOI_CHO giây không bị đánh): không +máu (cả máu tối đa), sát thương vẫn tăng
      if ((f.biDanh ?? FZ_HOI_CHO) >= FZ_HOI_CHO) {
        f.hpThem = (f.hpThem ?? 0) + FZ_TANG_MAU / fzMauGap(f);
        f.hp += FZ_TANG_MAU;
      }
      f.satThem = (f.satThem ?? 0) + FZ_TANG_SAT;
    }
  }

  /** Chơi tới FZ_TRUY_T: Frieza (còn sống) rời thần điện bay đi truy sát mọi nơi cả ván (như bóng ma Goku) */
  private kiemTraFzTruy(): void {
    if (this.fzTruy || this.tGame < FZ_TRUY_T || this.frieza.chet || banDoHt !== 'sa') return;
    this.fzTruy = true;
    const n = this.nguoi.find((m) => !m.vang && !m.het) ?? this.nguoi.find((m) => !m.vang);
    if (n) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 360, text: '💜 10 PHÚT: FRIEZA BAY ĐI TRUY SÁT!', mau: '#d9b3ff', t: 0 });
    }
    this.rungMan(0.5, 8);
  }

  /** Chọn mục tiêu cho Cell đang truy sát: người đi bộ gần nhất (không ẩn / gục / mây / trong cầu), không thì máy bay có người ngồi, không thì đứng chờ */
  private cellTruyChon(c: Cell): void {
    if (!this.cellTruyBao && c.cap === SO_CAP - 1) {
      this.cellTruyBao = true;
      this.chuGa({ id: this.id++, x: c.x, y: c.y - 300, text: '🔥 CELL ĐỎ TRUY SÁT!', mau: '#ff3b30', t: 0 });
    }
    let gan = Infinity, chon = -1;
    this.nguoi.forEach((n, p) => {
      if (n.vang || this.khuat(n) || this.ngoaiTamTrum(n)) return;
      const d = hyp(n.x - c.x, n.y - c.y);
      if (d < gan) { gan = d; chon = p; }
    });
    const xe = this.xeQuai();
    const mb = !!xe && !this.ngoaiTamTrum({ x: xe.gx, y: xe.gy });
    this.cellRaTran(c, chon >= 0 || mb ? 'tach' : undefined, chon >= 0 ? chon : mb ? MUC_MB : undefined);
  }

  /** Cell đi về (x, y) với tốc độ CELL_TOC × he, quay mặt theo hướng đi; trả về khoảng cách còn lại */
  private cellDiToi(c: Cell, x: number, y: number, dt: number, he: number): number {
    const dd = hyp(x - c.x, y - c.y);
    c.chay = dd > 20 && c.danh <= 0;
    if (!c.chay) return dd;
    const cx = c.x, cy = c.y;
    const b = Math.min(dd, CELL_TOC[c.cap]! * he * dt);
    // Vịnh / biển kín chắn giữa thì đi vòng theo bờ (Cell truy sát bay qua biển nên đi thẳng)
    const toi = dd < 200 || this.cellTruy(c) ? { x, y } : buocToi(cx, cy, x, y, this.daoCell(c));
    const dx = toi.x - cx, dy = toi.y - cy, dt2 = hyp(dx, dy) || 1;
    c.x += (dx / dt2) * b;
    c.y += (dy / dt2) * b;
    c.lat = dx < 0;
    if (this.cellTruy(c)) {
      // Truy sát: đi khắp thế giới (qua biển, vào vườn gà), không bị giữ trong vòng đảo
      giuTrongMap(c, leCell(c), true, 'dao');
      return dd - b;
    }
    giuTrongMap(c, leCell(c), false, 'dao');
    this.cellTrongVong(c, cx, cy);
    return dd - b;
  }

  /** Cell không bao giờ ra khỏi lục địa của mình (lọt ra / sang đảo khác / xuống biển thì đứng lại chỗ cũ (cx, cy)) */
  private cellTrongVong(c: Cell, cx: number, cy: number): void {
    const dao = this.daoCell(c);
    const d = DAO[dao];
    if (!d) return;
    // Đang ở ngoài vòng sẵn (ván lưu cũ): chỉ cho đi vào trong
    const ngoai = !trongVongDao(cx, cy, dao);
    const xa = (x: number, y: number) => hyp(x - d.x, y - d.y);
    if (doSau(c.x, c.y) <= 0 || daoCua(c.x, c.y) !== dao || (!ngoai && !trongVongDao(c.x, c.y, dao)) || (ngoai && xa(c.x, c.y) > xa(cx, cy))) { c.x = cx; c.y = cy; }
  }

  /**
   * Cell bắn máy bay có Mabu / Zinbu ngồi: đứng trong vòng đảo, quay về máy bay, máy bay xa thì đi tới (không ra khỏi vòng),
   * trong tầm thì vận chưởng (chùm dài CELL_MB_CHUONG_TAM, nhắm đón đầu); chùm chạm máy bay là máy bay nổ, người rơi xuống thì cả đội đuổi đánh.
   */
  private cellBanMb(c: Cell, dt: number): void {
    if (c.nap !== undefined && c.chien) { this.cellBanChien(c, dt); return; }
    const xe = this.xeQuai();
    if (!xe) { c.chay = false; return; }
    const d = hyp(xe.x - c.x, xe.y - c.y);
    c.lat = xe.x < c.x;
    if ((c.choChuong ?? 0) <= this.t && d < CELL_MB_CHUONG_TAM && this.cellThayMb(c) && Math.random() < dt * 3) { this.cellVanChuong(c); return; }
    if (d > CELL_MB_CHUONG_TAM * 0.6) this.cellDiToi(c, xe.gx, xe.gy, dt, 1);
    else c.chay = false;
    c.lat = xe.x < c.x;
  }

  /**
   * Cell đánh nhân vật `ke`: đang vận chưởng thì đứng yên tới lúc phóng; xa quá thì dịch chuyển tức thời tới sát bên (con tách đàn theo hồi chiêu riêng,
   * cả đàn chỉ một con mỗi CELL_DICH_DAN giây); trong tầm thì thỉnh thoảng vận chưởng; chạm thì đấm / đá; không thì chạy tới (cả đàn đứng vây quanh, mỗi con một góc).
   */
  private cellChien(c: Cell, ke: NguoiChoi, dt: number): void {
    const to = cellTo(c);
    const cham = CELL_CHAM * to;
    if (c.nap !== undefined && c.chien) { this.cellBanChien(c, dt); return; }
    const d = hyp(ke.x - c.x, ke.y - c.y);
    c.lat = ke.x < c.x;
    const doi = this.cellDoi[this.daoCell(c)];
    // Dịch chuyển tức thời tới sát mục tiêu
    const thay = this.cellThayMuc(c, ke.x, ke.y);
    const thayDich = this.cellThayDich(c, ke.x, ke.y);
    // Từ 2 Cell đỏ (hoặc 2 Cell con được triệu hồi) trở lên: dịch chuyển vây quanh mục tiêu để cùng bắn chưởng combo
    const nhom = this.nhomVay(c);
    const soDo = nhom ? this.soCellVay(nhom) : 0;
    if (nhom && soDo >= 2 && thayDich && this.cellVay(c, ke, nhom)) return;
    const giu = nhom === 'con';
    if (thayDich && d > (giu ? CELL_CON_GIU : cham) + CELL_DICH_XA && (c.choDich ?? 0) <= this.t && (c.vai === 'tach' || (doi?.dichDan ?? 0) <= this.t)) {
      if (c.vai === 'dan' && doi) doi.dichDan = this.t + CELL_DICH_DAN;
      this.cellDichChuyen(c, ke, giu ? { r: CELL_CON_GIU, g: this.gocGiu(c, ke) } : undefined);
      return;
    }
    // Vận chưởng khi mục tiêu trong tầm (không quá sát)
    const doiVay = soDo >= 2 && (c.choDich ?? 0) - this.t < CELL_DO_VAY_CHO;
    if (thay && !doiVay && (c.choChuong ?? 0) <= this.t && d > cham * 0.5 && d < CELL_CHUONG_TAM && Math.random() < dt * 1.5) {
      this.cellVanChuong(c);
      return;
    }
    // Đấm / đá khi chạm
    if (d < cham && c.choDanh <= this.t && !ke.nv.khoa) {
      c.choDanh = this.t + CELL_HOI[c.cap]!;
      c.danh = CELL_DANH_T;
      this.nhanSatThuong(ke, Math.round(CELL_SAT[c.cap]! * (c.suc ?? 1) + (c.satDau ?? 0)));
    }
    // Con Bư đứng sát thì Cell cũng đấm (không phải đứng chờ)
    if (this.conBu.length && c.choDanh <= this.t) {
      const cb = this.conBuGan(c.x, c.y, cham);
      if (cb) { c.choDanh = this.t + CELL_HOI[c.cap]!; c.danh = CELL_DANH_T; this.conBuNhan(cb, Math.round(CELL_SAT[c.cap]! * (c.suc ?? 1) + (c.satDau ?? 0))); }
    }
    // Đàn Cell con được triệu hồi: giữ khoảng cách trên vòng CELL_CON_GIU quanh mục tiêu (đủ tầm bắn chưởng), không co sát người
    if (giu) {
      const g = this.gocGiu(c, ke);
      const tx = ke.x + Math.cos(g) * CELL_CON_GIU, ty = ke.y + Math.sin(g) * CELL_CON_GIU * 0.6;
      if (hyp(tx - c.x, ty - c.y) > CELL_CON_GIU_LE) this.cellDiToi(c, tx, ty, dt, 1);
      else c.chay = false;
      c.lat = ke.x < c.x;
      return;
    }
    // Chạy tới: con tách đàn lao thẳng, cả đàn đứng vây quanh mỗi con một góc
    const vay = c.vai === 'dan' || (doi?.tach.length ?? 0) > 1;
    const g = vay ? c.id * 2.399 : 0;
    const r = vay ? cham * 0.6 : 0;
    const tx = ke.x + Math.cos(g) * r, ty = ke.y + Math.sin(g) * r * 0.6;
    if (hyp(tx - c.x, ty - c.y) > cham * 0.5) this.cellDiToi(c, tx, ty, dt, 1);
    else c.chay = false;
    c.lat = ke.x < c.x;
  }

  /** Góc đứng của Cell con giữ khoảng cách quanh `ke` (vòng dẹt ×0,6 theo y): từ hướng hiện tại xoay dần (tối đa 0,5 rad) về góc riêng theo `id`
   *  để cả đàn tản đều quanh mục tiêu mà không đi xuyên qua người */
  private gocGiu(c: Cell, ke: { x: number; y: number }): number {
    const a = Math.atan2((c.y - ke.y) / 0.6, c.x - ke.x);
    const g = c.id * 2.399;
    const lech = Math.atan2(Math.sin(g - a), Math.cos(g - a));
    return a + Math.max(-0.5, Math.min(0.5, lech));
  }

  /** Bắt đầu vận chưởng chiến đấu: biến hình → hào quang → phóng (cùng hoạt ảnh với tiệc), một trong 3 loại ngẫu nhiên */
  private cellVanChuong(c: Cell): void {
    c.chien = true;
    c.nap = 0;
    c.chay = false;
    c.loaiChuong = Math.floor(Math.random() * CHUONG_LOAI.length);
  }

  /** Đang vận chưởng chiến đấu: quay theo mục tiêu tới lúc phóng; phóng thì chùm bay thẳng về chỗ mục tiêu đang đứng (chạy ngang để né) */
  private cellBanChien(c: Cell, dt: number): void {
    const truoc = c.nap!;
    const nhanh = c.cap === 4 ? CELL_DO_NHANH : 1; // Cell đỏ: tung chưởng nhanh hơn ~30%
    const luc = TIEC_BIEN + TIEC_AURA;
    // Vận chưởng (trước lúc phóng) nhanh gấp CELL_NAP_GAP; phần dt vượt mốc phóng chạy tốc độ thường
    if (truoc < luc) {
      const tVan = (luc - truoc) / (nhanh * CELL_NAP_GAP);
      c.nap = dt <= tVan ? truoc + dt * nhanh * CELL_NAP_GAP : luc + (dt - tVan) * nhanh;
    } else c.nap = truoc + dt * nhanh;
    c.chay = false;
    const banMb = c.muc === MUC_MB;
    // Bắn máy bay: nhắm đón đầu chỗ máy bay sẽ tới khi chùm bay tới (TIEC_CHUONG_T)
    const tMb = banMb ? this.xeQuai() : null;
    // Con đi ăn đậu: bắn vào thân cây đang nhắm
    const cay = c.vai === 'an' && c.cay !== undefined ? this.trangTri[c.cay] : undefined;
    const ke = cay ? { x: cay.x, y: cay.y - 40 } : tMb ? { x: tMb.x + tMb.vx * TIEC_CHUONG_T / nhanh, y: tMb.y + tMb.vy * TIEC_CHUONG_T / nhanh + 70 } : banMb ? undefined : c.muc !== undefined ? this.nguoi[c.muc] : undefined;
    if (ke && truoc < luc) c.lat = ke.x < c.x;
    if (ke && truoc < luc && c.nap >= luc) {
      const k = cellK(c);
      const l = CHUONG_LOAI[c.loaiChuong ?? 0]!;
      const hx = c.x + (c.lat ? -1 : 1) * l.tayX * k, hy = c.y - l.tayY * k;
      const tx = ke.x, ty = ke.y - 70;
      const dd = hyp(tx - hx, ty - hy) || 1;
      const dai = cay ? dd : Math.min(banMb ? CELL_MB_CHUONG_TAM : CELL_CHUONG_TAM, Math.max(dd + 250, 500));
      this.chuongTiec.push({
        id: this.id++, k, loai: c.loaiChuong ?? 0, x0: hx, y0: hy,
        x1: hx + ((tx - hx) / dd) * dai, y1: hy + ((ty - hy) / dd) * dai, t: 0,
        ...(cay ? { cay: c.cay, cap: c.cap } : { sat: Math.round(CELL_CHUONG_SAT[c.cap]! * (c.suc ?? 1) + (c.satDau ?? 0)), cap: c.cap, cid: c.id }),
      });
      this.vetGa({ id: this.id++, x: hx, y: hy, t: 0, loai: 'chay', co: 0.25 + 0.05 * k });
    }
    if (c.nap >= luc + TIEC_PHONG) {
      c.nap = undefined;
      c.chien = false;
      c.choChuong = this.t + CELL_CHUONG_HOI[c.cap]!;
    }
  }

  /** Nhóm vây chưởng của Cell: 'do' = Cell đỏ (gốc / bản sao / triệu hồi), 'con' = Cell cấp 0–3 được triệu hồi (`cellDiCuu`), còn lại không vây */
  private nhomVay(c: Cell): 'do' | 'con' | undefined {
    return c.cap === SO_CAP - 1 ? 'do' : this.cellDiCuu(c) ? 'con' : undefined;
  }

  /** Cell trong nhóm vây còn sống đang đánh được (không đang ăn đàn Cell con, không hoá socola) */
  private cellVayDuoc(o: Cell, nhom: 'do' | 'con'): boolean {
    return !o.chet && this.nhomVay(o) === nhom && o.hoi !== 'dang' && (o.socola ?? 0) <= 0;
  }

  private soCellVay(nhom: 'do' | 'con'): number {
    let n = 0;
    for (const o of this.cell) if (this.cellVayDuoc(o, nhom)) n++;
    return n;
  }

  /**
   * Vây chưởng (Cell đỏ, hoặc đàn Cell con được triệu hồi): con `c` sẵn dịch chuyển + chưởng thì mở (hoặc nhập) một đợt vây quanh `ke`: dịch chuyển tới góc của mình (chia đều quanh mục tiêu,
   * cách CELL_DO_VAY_R) rồi vận chưởng ngay; mở đợt mới thì kéo theo mọi con cùng nhóm đang sẵn sàng. Trả true nếu đã dịch chuyển.
   */
  private cellVay(c: Cell, ke: NguoiChoi, nhom: 'do' | 'con'): boolean {
    const san = (o: Cell) => (o.choDich ?? 0) <= this.t && (o.choChuong ?? 0) <= this.t && (o.nap === undefined || !o.chien);
    if (!san(c)) return false;
    const muc = this.nguoi.indexOf(ke);
    const ds: Cell[] = [];
    for (const o of this.cell) if (this.cellVayDuoc(o, nhom)) ds.push(o);
    const n = ds.length;
    const l = this.cellLoat[nhom];
    const moi = !l || this.t - l.t > CELL_DO_LOAT_CUA || l.muc !== muc;
    if (moi) this.cellLoat[nhom] = { t: this.t, g0: Math.random() * Math.PI * 2, muc };
    const g0 = this.cellLoat[nhom]!.g0;
    const di = (o: Cell) => this.cellDichChuyen(o, ke, { r: CELL_DO_VAY_R, g: g0 + (ds.indexOf(o) / n) * Math.PI * 2 });
    di(c);
    if (moi) {
      const t = this.tamCell(c);
      this.chuGa({ id: this.id++, x: t.x, y: t.y - 120, text: nhom === 'do' ? '🔥 CELL ĐỎ VÂY CHƯỞNG COMBO!' : '⚡ ĐÀN CELL VÂY CHƯỞNG COMBO!', mau: nhom === 'do' ? '#ff6a3a' : '#7fe0ff', t: 0 });
      for (const o of ds) if (o !== c && san(o) && o.muc === muc && this.cellThayDich(o, ke.x, ke.y)) di(o);
    }
    return true;
  }

  /** Dịch chuyển tức thời tới sát nhân vật (một góc trên cát cùng đảo), rồi ngay lập tức đấm đá hoặc vận chưởng sát mặt.
   *  `vay` (vây chưởng Cell đỏ): tới đúng góc `g` cách `r` quanh mục tiêu (lệch dần nếu chỗ đó không đứng được) rồi luôn vận chưởng */
  private cellDichChuyen(c: Cell, ke: { x: number; y: number }, vay?: { r: number; g: number }): void {
    const to = cellTo(c);
    const k = cellK(c);
    const dao = this.daoCell(c);
    const r = vay ? vay.r : CELL_CHAM * to * 0.7;
    const g0 = vay ? vay.g : Math.random() * Math.PI * 2;
    let x = c.x, y = c.y, duoc = false;
    for (let i = 0; i < 10 && !duoc; i++) {
      // Vây: thử góc của mình rồi lệch dần hai bên (±18°, ±36°…), vòng sau gần hơn
      const g = vay ? g0 + Math.ceil(i / 2) * (i % 2 ? 1 : -1) * 0.31 : g0 + (i / 10) * Math.PI * 2;
      const rr = vay && i >= 6 ? r * 0.7 : r;
      x = ke.x + Math.cos(g) * rr; y = ke.y + Math.sin(g) * rr * 0.6;
      duoc = this.cellTruy(c) || (doSau(x, y) > 60 && !trongVuon(x, y) && daoCua(x, y) === dao && trongVongDao(x, y, dao));
    }
    c.choDich = this.t + CELL_DICH_HOI[c.cap]!;
    if (!duoc) return;
    this.vetGa({ id: this.id++, x: c.x, y: c.y - 25 * k, t: 0, loai: 'no' });
    c.x = x; c.y = y;
    giuTrongMap(c, leCell(c), this.cellTruy(c), 'dao');
    c.lat = ke.x < c.x;
    c.chay = false;
    this.vetGa({ id: this.id++, x: c.x, y: c.y - 25 * k, t: 0, loai: 'no' });
    this.chuGa({ id: this.id++, x: c.x, y: c.y - 55 * k, text: '⚡ DỊCH CHUYỂN!', mau: '#7fe0ff', t: 0 });
    if ((c.choChuong ?? 0) <= this.t && (vay || Math.random() < 0.5)) this.cellVanChuong(c);
    else c.choDanh = this.t + 0.3;
  }

  /** Cell (mọi cấp) dính Biến socola mà chưa chết: hoá socola CELL_SOCOLA_T giây (đứng yên, không giáp) */
  private socolaCell(c: Cell): void {
    if (c.chet || this.cellBatTu(c)) return;
    c.socola = CELL_SOCOLA_T;
    c.comboSoc = false;
    c.nap = undefined;
    c.chien = false;
    const t = this.tamCell(c);
    this.chu.push({ id: this.id++, x: t.x, y: t.y - 150, text: c.cap === SO_CAP - 1 ? '🍫 CELL HOÁ SOCOLA! MABU DÙNG MÂY!' : '🍫 CELL HOÁ SOCOLA!', mau: '#c68642', t: 0 });
  }

  // ─── Tiệc sinh nhật của Cell ───

  /** Tiệc của đảo Cell `c` */
  tiecCua(c: Cell): Tiec | undefined {
    return this.tiec.find((t) => t.dao === c.dao);
  }

  /** Một Cell dự tiệc: cả đội đi vòng quanh bánh liên tục (animation chạy); cứ `TIEC_BAN_CACH` = 3s chỉ một con (lần lượt từng con) dừng chạy: biến hình → vận nội công (hào quang) → phóng một loại chưởng ngẫu nhiên vào bánh, rồi lại chạy tiếp */
  private cellTiec(c: Cell, tc: Tiec, dt: number): void {
    const k = cellK(c);
    c.lat = tc.x < c.x;
    c.goc = (c.goc ?? 0) + ((TIEC_TOC * k) / tc.bk) * dt;
    const p = viTriVong(tc, c.goc);
    c.x = p.x; c.y = p.y;
    // Con nào tới lượt bắn: lần lượt theo thứ tự trong đội tiệc của đảo
    const doi = this.cell.filter((q) => q.dao === c.dao && q.tiec && !q.chet);
    const idx = doi.indexOf(c);
    const u = tc.t % TIEC_BAN_CACH;
    const luot = Math.floor(tc.t / TIEC_BAN_CACH) % Math.max(1, doi.length);
    if (idx !== luot || u >= TIEC_BIEN + TIEC_AURA + TIEC_PHONG) {
      c.nap = undefined;
      c.chay = true;
      c.lat = Math.sin(c.goc) > 0;
      return;
    }
    c.chay = false;
    const truoc = c.nap;
    c.nap = u;
    if (truoc === undefined) c.loaiChuong = Math.floor(Math.random() * CHUONG_LOAI.length);
    const luc = TIEC_BIEN + TIEC_AURA;
    // Chưởng vào bánh chỉ để đẹp: không ai nhìn thấy Cell thì không tạo chùm / vụ nổ
    if ((truoc ?? 0) < luc && c.nap >= luc && this.cellTrenCam(c)) {
      const l = CHUONG_LOAI[c.loaiChuong ?? 0]!;
      const hx = c.x + (c.lat ? -1 : 1) * l.tayX * k, hy = c.y - l.tayY * k;
      this.chuongTiec.push({
        id: this.id++, k, loai: c.loaiChuong ?? 0,
        x0: hx, y0: hy,
        x1: tc.x + ngauNhien(-50, 50) * tc.to / 0.6, y1: tc.y - 150 * tc.to + ngauNhien(-60, 60) * tc.to / 0.6, t: 0,
      });
      this.vetGa({ id: this.id++, x: hx, y: hy, t: 0, loai: 'chay', co: 0.25 + 0.05 * k });
    }
  }

  /** Khung trong hàng của cấp Cell ở atlas `SP_CELL_TIEC`: biến hình · hào quang (xoay 3 khung) · phóng theo loại chưởng; null nếu không trong chu trình */
  cellTiecKhung(c: Cell): number | null {
    // Cell đỏ đang ăn đàn Cell con: đứng vận hào quang
    if (c.hoi === 'dang' && !c.chet) return TIEC_KHUNG.hao[Math.floor(this.t * 14) % 3]!;
    if (c.nap === undefined || c.chet) return null;
    if (c.nap < TIEC_BIEN) return TIEC_KHUNG.bien;
    if (c.nap < TIEC_BIEN + TIEC_AURA) return TIEC_KHUNG.hao[Math.floor(c.nap * 14) % 3]!;
    return TIEC_KHUNG.phong[c.loaiChuong ?? 0]!;
  }

  /** Chưởng của tiệc bay tới bánh thì nổ; đếm giờ tiệc */
  private capNhatTiec(dt: number): void {
    for (const q of this.chuongTiec) {
      q.t += dt * (q.cap === 4 ? CELL_DO_NHANH : 1);
      if (q.t < TIEC_CHUONG_T) continue;
      this.vetGa({ id: this.id++, x: q.x1, y: q.y1, t: 0, loai: 'chay', co: q.sat ? 0.6 : 0.35 });
      if (q.sat) { if (q.fz) this.chuongFzTrung(q); else { this.chuongCellTrung(q); this.chuongCellDoCay(q); } }
      else if (q.xe) this.chumTrungXe(q, CELL_CHUONG_RONG * q.k, 'BÓNG MA GOKU', false);
      // Chưởng của con đi ăn đậu tới cây: cây đổ, rơi đậu thần
      const cay = q.cay !== undefined ? this.trangTri[q.cay] : undefined;
      if (cay && cay.doLuc === undefined) this.doCay(cay, q.x1 - q.x0);
    }
    this.chuongTiec = this.chuongTiec.filter((q) => q.t < TIEC_CHUONG_T);
    for (const tc of this.tiec) if (tc.on) tc.t += dt;
  }

  /**
   * Chưởng chiến đấu của Cell tới nơi cũng quét đổ cây trên đường chùm (như chưởng Mabu / Zinbu): cây vườn gà rơi táo, cây đảo cát rơi đậu thần
   * (`doCay()`); tảng đá núi / vật thần điện không vỡ. Cây chắn trước xe dưới đất thì không đổ.
   */
  private chuongCellDoCay(q: ChuongTiec): void {
    const ax = q.x0, ay = q.y0, ex = q.x1 - q.x0, ey = q.y1 - q.y0;
    const rg = CAY_DO_KINH + CELL_CHUONG_RONG * q.k * 0.5;
    const buoc = Math.max(1, Math.ceil(hyp(ex, ey) / 30));
    const leX = rg * CAY_TO_HE_SO + 10, leY = CAY_DO_CAO * CAY_TO_HE_SO + 10;
    const xe = this.xeDuoiDat();
    for (const c of this.ttTrong(Math.min(ax, q.x1) - leX, Math.min(ay, q.y1) - 50, Math.max(ax, q.x1) + leX, Math.max(ay, q.y1) + leY, this.ttTamDan)) {
      if (c.nui || (c.loai !== 0 && c.loai !== LOAI_CANH_CAY) || c.doLuc !== undefined || this.cayCheXe(c, xe)) continue;
      const hs = c.to ? CAY_TO_HE_SO : 1, r = rg * hs;
      for (let i = 0; i <= buoc; i++) {
        const px = ax + (ex * i) / buoc, py = ay + (ey * i) / buoc;
        if (Math.abs(px - c.x) > r || py < c.y - CAY_DO_CAO * hs || py > c.y + 40) continue;
        this.doCay(c, ex);
        break;
      }
    }
  }

  /**
   * Chưởng chiến đấu của Cell tới nơi: ai (không ẩn / gục / mây) nằm trên chùm thì trúng (vẫn né / giảm 50%); chưởng Cell bạo nộ còn phá combo người trúng.
   * Combo chưởng: chưởng trúng cùng một người trong CELL_COMBO_CUA giây kể từ phát trúng trước thì nối chuỗi; Cell cấp 0–3 từ đòn 2 × CELL_COMBO_CHUONG, Cell bạo nộ × CELL_DO_COMBO theo thứ tự đòn.
   */
  private chuongCellTrung(q: ChuongTiec): void {
    const rong = CELL_CHUONG_RONG * q.k;
    const vx = q.x1 - q.x0, vy = q.y1 - q.y0, L2 = vx * vx + vy * vy || 1;
    // Chùm chạm máy bay (có người ngồi hay không) thì máy bay trúng rồi nổ: người trên máy bay rơi xuống (trên cát đứng dậy, xuống biển thì chết);
    // chạm phi thuyền đang chở người thì nổ ngay
    this.chumTrungXe(q, rong, 'CELL', true);
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n)) continue;
      const px = n.x, py = n.y - 70;
      const u = Math.max(0, Math.min(1, ((px - q.x0) * vx + (py - q.y0) * vy) / L2));
      if (hyp(px - (q.x0 + vx * u), py - (q.y0 + vy * u)) > rong) continue;
      const p = this.nguoi.indexOf(n);
      const cap = q.cap ?? 0;
      const combo = this.t - (this.cellChuongLuc[p] ?? -99) <= (CELL_COMBO_CUA[cap] ?? 0.5);
      // Cell bạo nộ: hệ số theo thứ tự đòn trong chuỗi (đòn 2 ×1,5 · đòn 3 ×2 · từ đòn 4 ×3); Cell khác: từ đòn 2 ×CELL_COMBO_CHUONG
      const thu = combo ? (cap === SO_CAP - 1 ? (this.cellComboDem[p] ?? 1) + 1 : 2) : 1;
      const tr = this.cellDoDoiLuc[p];
      const laCon = cap !== SO_CAP - 1;
      const doi = !!tr && tr.cid !== undefined && tr.cid !== q.cid && !!tr.con === laCon && this.t - tr.t <= CELL_DO_DOI_CUA;
      const he1 = cap === SO_CAP - 1
        ? CELL_DO_COMBO[Math.min(thu, CELL_DO_COMBO.length) - 1]!
        : (thu > 1 ? CELL_COMBO_CHUONG[cap] ?? 1 : 1);
      const gapDoi = laCon ? CELL_CON_DOI_GAP : CELL_DO_DOI_GAP;
      const he = laCon ? Math.min(CELL_CON_COMBO_MAX, he1 * (doi ? gapDoi : 1)) : he1 * (doi ? gapDoi : 1);
      if (doi) this.chu.push({ id: this.id++, x: n.x, y: n.y - 340, text: `💥 COMBO 2 CELL${laCon ? '' : ' ĐỎ'} x${gapDoi}!`, mau: '#ff3b30', t: 0 });
      if (he1 > 1) this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `💥 COMBO CHƯỞNG CELL x${String(he1).replace('.', ',')}!`, mau: '#ff9f1a', t: 0 });
      const hpTruoc = n.hp;
      if (this.nhanSatThuong(n, q.sat! * he)) {
        this.cellHutMau(q.cid, hpTruoc - n.hp);
        this.cellChuongLuc[p] = this.t;
        if (cap === SO_CAP - 1) this.cellComboDem[p] = thu;
        this.cellDoDoiLuc[p] = doi ? { t: -99 } : { t: this.t, cid: q.cid, con: laCon };
      }
      if (q.cap === SO_CAP - 1 && n.combo > 0) {
        n.combo = 0;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 270, text: 'MẤT COMBO!', mau: '#ff6b6b', t: 0 });
      }
    }
    this.conBuTrungChum(q.x0, q.y0, vx, vy, L2, rong, q.sat!);
  }

  /** Chưởng Cell làm Mabu / Zinbu (kể cả thân Super Bư) mất bao nhiêu máu thì con Cell bắn phát đó hút đúng bấy nhiêu máu (không giới hạn, như ăn đậu) */
  private cellHutMau(cid: number | undefined, mat: number): void {
    if (cid === undefined || mat <= 0) return;
    const c = this.cell.find((x) => x.id === cid);
    if (!c || c.chet) return;
    c.hp += mat;
    this.chuGa({ id: this.id++, x: c.x, y: c.y - 120 * cellK(c), text: `🩸 HÚT +${Math.round(mat)}`, mau: '#ff4d6d', t: 0 });
  }

  /** Bộ lọc màu của Cell: Cell bạo nộ đang hoá socola thì nhuộm nâu */
  cellLoc(c: Cell): string | null {
    return (c.socola ?? 0) > 0 ? LOC_SOCOLA : null;
  }

  // Khung hình Cell: ngã · trúng đòn · đánh · chạy · đứng
  cellKhung(c: Cell): number {
    if (c.chet) return CELL_KHUNG.chet;
    if (c.nhay > 0) return CELL_KHUNG.thuong;
    if (c.danh > 0) return CELL_KHUNG.danh[c.danh > CELL_DANH_T / 2 ? 0 : 1];
    if (c.chay) return CELL_KHUNG.chay[Math.floor(c.phase * 9) % CELL_KHUNG.chay.length];
    return CELL_KHUNG.dung[Math.floor(c.phase * 2.5) % CELL_KHUNG.dung.length];
  }

  // Quái chạm nhân vật thì đánh (mỗi con có thời gian chờ riêng). Nhân vật dạng mây, đang ngã hoặc đã hết máu thì bỏ qua.
  private gaDanhNguoi(): void {
    // Nhân vật đánh được tính một lần cho cả khung (không gọi khuat() cho từng con gà)
    const muc = this.nguoi.filter((n) => !this.khuat(n) && !n.nv.khoa);
    if (!muc.length) return;
    for (const g of this.ga) {
      // Vua gà đang trốn chạy nhanh (bất tử) thì không đánh; gà mẹ đang là socola thì đứng yên không đánh; gà đang cập nhật thưa (dtThua) ở xa mọi nhân vật nên bỏ qua
      if (g.chet || g.chieu || g.tron || g.dtThua || (g.socola ?? 0) > 0 || (g.choang ?? 0) > 0 || (g.choDanh ?? 0) > this.t) continue;
      let danh = false;
      for (const n of muc) {
        if (n.het) continue;
        if (hyp(n.x - g.x, n.y - g.y) >= CHAM_GA[g.loai] * (g.to ?? 1)) continue;
        g.choDanh = this.t + hoiDanhGa(g);
        g.mo = MO_THOI_GIAN;
        if (g.loai === 'boss') g.kieuMo = ((g.kieuMo ?? 0) + 1) % 2;
        g.lat = n.x < g.x;
        this.nhanSatThuong(n, satGa(g));
        danh = true;
        break;
      }
      // Không có nhân vật nào trong tầm mà có con Bư đứng sát thì mổ con Bư
      if (!danh && this.conBu.length) this.conBuBiGaDanh(g);
    }
  }

  // khongNe: đòn phản / đốt cháy không né được; mauChu: màu chữ bay
  // Trả về true nếu thật sự trúng (không né, không trong cầu / máy bay)
  // mcKieu: trong mê cung bom gục vì lửa (chờ xô nước) hay vì nước / quái (bong bóng, chờ kiếm / kim châm)
  private nhanSatThuong(n: NguoiChoi, sat: number, khongNe = false, mauChu = '#ff4d4d', mcKieu: 'chay' | 'bong' = 'bong'): boolean {
    if (this.trongCau(this.nguoi.indexOf(n)) || this.trongMb(this.nguoi.indexOf(n)) || this.biNhap(this.nguoi.indexOf(n)) || this.nhapRong[this.nguoi.indexOf(n)]! >= 0) return false;
    if (!khongNe && Math.random() < NE_NV + (this.hopThe?.chu === this.nguoi.indexOf(n) ? SB_NE_THEM : 0)) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    // Mê cung bom: chỉ 1 mạng, dính đòn là gục (máu trả lại khi ra khỏi mê cung)
    const motMang = this.motMang(this.nguoi.indexOf(n)) && this.hopThe?.chu !== this.nguoi.indexOf(n);
    // Mê cung bom: gục không hoá mây / socola, nằm tại chỗ chờ đồng đội cứu bằng đúng đồ (mạng dự phòng thì đứng dậy ngay)
    if (motMang) { this.mcChet(this.nguoi.indexOf(n), mcKieu); return true; }
    const nhan = motMang ? Math.max(1, Math.ceil(n.hp)) : Math.round(sat * (1 - GIAM_NV));
    n.thuongLuc = this.tGame;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: motMang ? '💀 MẤT MẠNG!' : `-${nhan}`, mau: mauChu, t: 0 });
    n.hp = Math.max(0, n.hp - nhan);
    this.rung = Math.max(this.rung, 0.15);
    if (n.hp > 0) this.rungTayCam(this.nguoi.indexOf(n), 180, 0.6);
    if (n.hp > 0) return true;
    // Super Bư bị hạ: không gục, tách ra sớm (mỗi người còn ít máu)
    if (this.hopThe?.chu === this.nguoi.indexOf(n)) {
      this.tachHopThe(true);
      return true;
    }
    n.het = true;
    this.rungChet(this.nguoi.indexOf(n));
    this.am.phat('nvChet');
    n.dich = null;
    n.dangDi = false;
    n.bay = null;
    n.nv.tuKhi(false);
    n.nv.nga();
    if (this.nguoi.every((m) => m.het)) this.ketThuc(false);
    else this.batDauCuu(n);
    return true;
  }

  // Một nhân vật ngã mà người kia còn sống: bắt đầu cứu (Mabu phủ mây lên Zinbu, Zinbu phủ socola lên Mabu)
  private batDauCuu(n: NguoiChoi): void {
    const p = this.nguoi.indexOf(n);
    const b = this.nguoi[1 - p];
    if (b.vang || b.het || this.cuu.some((c) => c.p === p)) return;
    // Hết lượt hồi sinh: chết hẳn, từ đó coi như vắng (ván chơi tiếp như 1 người)
    if ((n.hoiSinhLan ?? 0) >= HOI_SINH_TOI_DA) {
      n.chetHan = true;
      n.vang = true;
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 320, text: `💀 ${n.ten.toUpperCase()} HẾT MẠNG: KHÔNG HỒI SINH ĐƯỢC NỮA!`, mau: '#ff4d4d', t: 0 });
      return;
    }
    // Người cứu là Mabu thì phủ mây, Zinbu / Vegeta thì phủ socola
    this.cuu.push({ p, kieu: b.ki === 0 ? 'may' : 'socola', x: n.x, y: n.y, cho: CUU_CHO, t: 0, tach: 0 });
  }

  // Đếm giờ cứu: sau CUU_CHO giây thì mây / socola xuất hiện (tách ra từ người cứu), mây / socola bám theo người cứu (nối bằng dây), đếm ngược CUU_THOI_GIAN giây khi người cứu còn sống, hết giờ thì hồi sinh
  private capNhatCuu(dt: number): void {
    const conLai: Cuu[] = [];
    for (const c of this.cuu) {
      const n = this.nguoi[c.p];
      const s = this.nguoi[1 - c.p];
      if (!n.het) continue;
      if (c.cho > 0) {
        c.cho = Math.max(0, c.cho - dt);
        if (c.cho === 0 && !s.het) {
          this.vet.push({ id: this.id++, x: s.x, y: s.y - 40, t: 0, loai: 'no' });
          this.vet.push({ id: this.id++, x: c.x, y: c.y - 40, t: 0, loai: 'no' });
          this.chu.push({ id: this.id++, x: c.x, y: c.y - 230, text: `Bạn sống được ${CUU_THOI_GIAN}s thì đồng đội sẽ sống lại`, mau: '#9be7ff', t: 0 });
        }
        conLai.push(c);
        continue;
      }
      c.tach = Math.min(1, c.tach + dt / CUU_TACH);
      if (!s.het && !s.vang) {
        c.t += dt;
        // Bám theo người còn sống: trôi tới điểm cách CUU_BAM, đứng cùng phía với lúc đầu
        const dx = c.x - s.x;
        const dy = c.y - s.y;
        const d = hyp(dx, dy) || 1;
        if (d > CUU_BAM) {
          const b = Math.min(d - CUU_BAM, Math.max(CUU_TOC_BAM * dt, (d - CUU_BAM) * Math.min(1, dt * 6)));
          c.x -= (dx / d) * b;
          c.y -= (dy / d) * b;
          giuTrongMap(c, leNhanVat(n.nv.heSoTo), false, vungCua(s));
        }
        n.x = c.x;
        n.y = c.y;
      }
      if (c.t < CUU_THOI_GIAN) {
        conLai.push(c);
        continue;
      }
      // Hồi sinh tại chỗ
      n.het = false;
      n.hoiSinhLan = (n.hoiSinhLan ?? 0) + 1;
      n.hpMax = Math.max(CUU_MAU, Math.round(n.hpMax * CUU_MAU_TI_LE));
      n.hp = n.hpMax;
      n.thuongLuc = this.tGame;
      n.x = c.x;
      n.y = c.y;
      n.dich = null;
      n.hoiChieu = 0.5;
      n.nv.hoiSinh();
      this.vet.push({ id: this.id++, x: c.x, y: c.y - 60, t: 0, loai: 'chay', co: 1.2 });
      this.chu.push({ id: this.id++, x: c.x, y: c.y - 230, text: `${n.ten} HỒI SINH! +${n.hp} ❤ (còn ${HOI_SINH_TOI_DA - n.hoiSinhLan} lượt)`, mau: '#7ee787', t: 0 });
    }
    this.cuu = conLai;
  }

  /** Nhân vật p đang được mây / socola phủ lên (đã hiện ra): thân và thanh máu của người ngã được thay bằng mây / socola */
  // ─── Máy bay ───

  /** Nhân vật p đang ngồi trên máy bay (ẩn, gà không thấy, không bị đánh; chỉ bắn được chưởng) */
  trongMb(p: number): boolean {
    return p >= 0 && (this.mayBay.ngoi.includes(p) || this.phiThuyen.ngoi.includes(p));
  }

  /** Nhân vật p đang ngồi trong phi thuyền (cũng tính là trongMb: ẩn, không bị đánh; nhưng không ra đòn được) */
  trongPt(p: number): boolean {
    return p >= 0 && this.phiThuyen.ngoi.includes(p);
  }

  /** Tâm thân máy bay (toạ độ thế giới, chỗ để tính trúng chưởng) */
  private tamMb(): { x: number; y: number } {
    const m = this.mayBay;
    return { x: m.x, y: m.y - MB_CENTRO - MB_NANG * m.z };
  }

  /**
   * Xe đang chở Mabu / Zinbu mà quái (Cell, Frieza, bóng ma Goku) chưởng được: máy bay có người ngồi (chưa nổ) hoặc phi thuyền có người bên trong
   * (đậu chờ, cất cánh, đang bay, hạ cánh). x / y = tâm thân xe (trên cao), gx / gy = chỗ dưới đất, vx / vy = vận tốc để nhắm đón đầu. Không có thì null.
   */
  private xeQuai(): { x: number; y: number; gx: number; gy: number; vx: number; vy: number; pt: boolean } | null {
    const m = this.mayBay;
    // Đầu ván đang chọn lục địa: không quái nào nhắm bắn
    if (this.chonDat) return null;
    // Trong vùng an toàn quanh Đảo Sinh Tồn: không quái nào nhắm bắn máy bay
    if (m.pha !== 'no' && !trongVungSt(m.x, m.y) && m.ngoi.some((p) => !this.nguoi[p]?.het)) {
      const t = this.tamMb();
      return { x: t.x, y: t.y, gx: m.x, gy: m.y, vx: this.mbVx, vy: this.mbVy, pt: false };
    }
    const q = this.phiThuyen;
    if (q.ngoi.length && (q.pha === 'dau' || q.pha === 'cat' || q.pha === 'bay' || q.pha === 'ha')) {
      let vx = 0, vy = 0;
      if (q.pha === 'bay') {
        const den = q[q.noi === 'vuon' ? 'nui' : 'vuon'];
        const dx = den.x - q.x, dy = den.y - q.y, d = hyp(dx, dy) || 1;
        vx = (dx / d) * PT_TOC; vy = (dy / d) * PT_TOC;
      }
      return { x: q.x, y: q.y - PT_TAM - PT_NANG * q.z, gx: q.x, gy: q.y, vx, vy, pt: true };
    }
    return null;
  }

  /**
   * Chùm chưởng của quái (q.x0, q.y0 → q.x1, q.y1, nửa rộng `rong`) quét qua thân xe: máy bay trúng rồi nổ (mbTrong: cả máy bay trống, như Cell xưa nay),
   * phi thuyền có người bên trong nổ ngay (đang bay thì người rơi xuống: đất liền đứng dậy, vực thì chết). `ai` = tên quái cho chữ báo.
   */
  private chumTrungXe(q: ChuongTiec, rong: number, ai: string, mbTrong: boolean): void {
    const vx = q.x1 - q.x0, vy = q.y1 - q.y0, L2 = vx * vx + vy * vy || 1;
    const gan = (x: number, y: number, r: number) => {
      const u = Math.max(0, Math.min(1, ((x - q.x0) * vx + (y - q.y0) * vy) / L2));
      return hyp(x - (q.x0 + vx * u), y - (q.y0 + vy * u)) < r;
    };
    const m = this.mayBay;
    if (m.pha !== 'trung' && m.pha !== 'no' && !this.chonDat && !trongVungSt(m.x, m.y) && (mbTrong || m.ngoi.length)) {
      const t = this.tamMb();
      if (gan(t.x, t.y, rong + MB_TRUNG_BK * 0.7)) {
        if (m.ngoi.length) this.chu.push({ id: this.id++, x: t.x, y: t.y - 260, text: `🎯 ${ai} BẮN RƠI MÁY BAY!`, mau: '#ff6b6b', t: 0 });
        this.trungMb();
      }
    }
    const p = this.phiThuyen;
    if (p.ngoi.length && (p.pha === 'dau' || p.pha === 'cat' || p.pha === 'bay' || p.pha === 'ha')) {
      const cy = p.y - PT_TAM - PT_NANG * p.z;
      if (gan(p.x, cy, rong + PT_TRUNG_Y)) {
        this.chu.push({ id: this.id++, x: p.x, y: cy - 320, text: `🎯 ${ai} BẮN NỔ PHI THUYỀN!`, mau: '#ff6b6b', t: 0 });
        this.noPt();
      }
    }
  }

  // Đậu: nhân vật đi vào là lên (người lên trước là phi công); đủ người chơi thì cất cánh. Bay: phi công lái bằng điều khiển di chuyển bình thường.
  // Máy bay chỉ nổ khi trúng chưởng (danTrungMb); nổ thì mọi người rơi xuống đúng chỗ đó: trên đất liền (vườn / đảo) thì đứng dậy, rơi xuống biển thì chết.
  private capNhatMb(dt: number): void {
    const m = this.mayBay;
    m.t += dt;
    const co = this.nguoi.filter((n) => !n.vang).length;
    if (m.pha === 'dau') {
      this.nguoi.forEach((n, p) => {
        if (this.biGiam || n.vang || this.hopThe || m.ngoi.includes(p) || this.trongPt(p) || n.het || n.nv.laMay || n.bay || n.nv.khoa || this.trongCau(p) || this.dangCuu(p)) return;
        if (hyp(n.x - m.x, (n.y - m.y) / EP_GA) >= MB_BK) return;
        m.ngoi.push(p);
        n.dich = null;
        n.dangDi = false;
        n.combo = 0;
        this.am.phat('anTao');
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 330, text: m.ngoi.length === 1 ? `✈ ${n.ten} LÀ PHI CÔNG!` : `✈ ${n.ten} LÊN MÁY BAY!`, mau: n.mau, t: 0 });
      });
      if (m.ngoi.length >= co && m.ngoi.length > 0) {
        m.pha = 'cat';
        m.t = 0;
        this.am.phat('chuong');
        this.rungMan(0.4, 5);
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 330, text: '✈ CẤT CÁNH!', mau: '#ffd23f', t: 0 });
      }
    }
    if (m.pha === 'cat') {
      const k = Math.min(1, m.t / MB_CAT);
      m.z = k * k * (3 - 2 * k);
      if (m.t >= MB_CAT) { m.pha = 'bay'; m.t = 0; m.z = 1; }
    } else if (m.pha === 'bay') {
      const pl = this.nguoi[m.ngoi[0]];
      m.chay = false;
      let x0 = m.x;
      const y0 = m.y;
      if (this.tuLai && pl) {
        if (pl.cuaCan) this.tuLai = false;
        else {
          const i = CHON_VONG[this.chonToi]!, t = i === UC ? NUI : DAO[i]!, ngang = TG.x1 - TG.x0 - 2 * MB_LE;
          // Trái Đất tròn: đi đường ngắn hơn, có thể qua mép đông / tây
          let tx = t.x;
          if (tx - m.x > ngang / 2) tx -= ngang;
          else if (m.x - tx > ngang / 2) tx += ngang;
          pl.dich = { x: tx, y: t.y };
          if (hyp(tx - m.x, t.y - m.y) < 300) this.chonToi = (this.chonToi + 1) % CHON_VONG.length;
        }
      }
      if (pl?.dich) {
        const dx = pl.dich.x - m.x;
        const dy = pl.dich.y - m.y;
        const d = hyp(dx, dy);
        if (d < 10) pl.dich = null;
        else {
          const b = Math.min(MB_TOC * (this.chonDat ? CHON_TOC : 1) * dt, d);
          m.x += (dx / d) * b;
          m.y += (dy / d) * b;
          m.chay = true;
          if (Math.abs(dx) > d * 0.2) m.lat = dx < 0;
        }
      }
      // Máy bay bay được khắp thế giới (qua biển, qua tường vườn), chỉ không ra khỏi bản đồ
      // Trái Đất tròn: bay quá mép đông / tây thì sang mép bên kia (hai mép đều là biển)
      const vong = TG.x1 - TG.x0 - 2 * MB_LE, lui = m.x > TG.x1 - MB_LE ? -vong : m.x < TG.x0 + MB_LE ? vong : 0;
      if (lui) {
        m.x += lui; x0 += lui; this.mbCu.x += lui; this.camX += lui;
        if (pl?.dich) pl.dich.x += lui;
      }
      m.y = kep(m.y, TG.y0 + MB_LE, TG.y1 - MB_LE);
      // Thần điện (khu vực của Frieza) chỉ bay vào được khi mọi người chơi đang có mặt (chơi 1 người: 1 người; 2 người: cả hai, chưa gục) cùng ngồi trên máy bay
      if (m.ngoi.filter((p) => !this.nguoi[p]?.het).length < Math.min(2, this.nguoi.filter((n) => !n.vang).length) && trongThan(m.x, m.y, MB_THAN_LE) && !trongThan(x0, y0, MB_THAN_LE)) {
        m.x = x0;
        m.y = y0;
        if (pl) pl.dich = null;
        if (this.t - this.thanBaoLuc > 3) {
          this.thanBaoLuc = this.t;
          this.chu.push({ id: this.id++, x: m.x, y: m.y - 420, text: '✈ THẦN ĐIỆN: CHỜ ĐỦ ĐỒNG ĐỘI LÊN MÁY BAY!', mau: '#c9a2ff', t: 0 });
        }
      }
      // Mê cung bom (lưới mê cung + đường hầm ngoài đảo 1) không bay vào được: bị chặn lại ở mép (đang ở trong sẵn thì bay ra được)
      if (this.mcCamMb(m.x, m.y) && !this.mcCamMb(x0, y0)) {
        m.x = x0;
        m.y = y0;
        if (pl) pl.dich = null;
        if (this.t - this.thanBaoLuc > 3) {
          this.thanBaoLuc = this.t;
          this.chu.push({ id: this.id++, x: m.x, y: m.y - 420, text: '✈ MÁY BAY KHÔNG BAY VÀO ĐƯỢC MÊ CUNG BOM!', mau: '#ff9f43', t: 0 });
        }
      }
      // Đảo Sinh Tồn đã đóng (đã thắng): không bay vào được nữa, chỉ bay ra
      const kcSt = hyp(m.x - DAO_ST.x, m.y - DAO_ST.y);
      if (this.stDong && kcSt < DAO_ST.chan && kcSt < hyp(x0 - DAO_ST.x, y0 - DAO_ST.y)) {
        m.x = x0;
        m.y = y0;
        if (pl) pl.dich = null;
        if (this.t - this.thanBaoLuc > 3) {
          this.thanBaoLuc = this.t;
          this.chu.push({ id: this.id++, x: m.x, y: m.y - 420, text: '🪂 ĐÃ THẮNG ĐẢO SINH TỒN: KHÔNG VÀO LẠI ĐƯỢC NỮA!', mau: '#ffd23f', t: 0 });
        }
      }
      if (dt > 0) { this.mbVx = (m.x - x0) / dt; this.mbVy = (m.y - y0) / dt; }
    } else if (m.pha === 'ha') {
      const con = MB_HA - m.t;
      const k = con > 0 ? Math.min(1, dt / (con + dt)) : 1;
      m.x += (m.goc.x - m.x) * k;
      m.y += (m.goc.y - m.y) * k;
      const u = Math.max(0, con / MB_HA);
      m.z = u * u * (3 - 2 * u);
      if (con <= 0) this.xuongMb();
    } else if (m.pha === 'trung') {
      if (m.t >= MB_LUNG) this.noMb();
    } else if (m.pha === 'no' && m.t >= MB_HOI) {
      m.pha = 'dau';
      m.t = 0;
      m.z = 0;
      m.x = m.goc.x;
      m.y = m.goc.y;
      m.ngoi = [];
      m.chay = false;
      this.vet.push({ id: this.id++, x: m.x, y: m.y - MB_CENTRO, t: 0, loai: 'no' });
      this.chu.push({ id: this.id++, x: m.x, y: m.y - 330, text: '✈ MÁY BAY ĐÃ HỒI PHỤC!', mau: '#ffd23f', t: 0 });
    }
    // Người ngồi trên máy bay đi theo máy bay (chưởng bắn ra từ thân máy bay)
    for (const p of m.ngoi) {
      const n = this.nguoi[p];
      n.x = m.x;
      n.y = m.y - MB_NANG * m.z;
      n.dangDi = false;
      n.nv.lat = m.lat;
      if (p !== m.ngoi[0] || m.pha !== 'bay') n.dich = null;
    }
  }

  /** Vùng máy bay không được bay vào: mê cung bom (cộng lề) và đoạn đường hầm đã ra khỏi đảo 1 */
  private mcCamMb(x: number, y: number): boolean {
    if (banDoHt !== 'sa') return false;
    if (trongMeCung(x, y, MB_MC_LE)) return true;
    return trongHam(x, y, MB_MC_LE) && x < hamBo();
  }

  // Chưởng (Chiêu đặc biệt / socola, không tính chưởng tự bắn lên trời) bay qua thân máy bay thì máy bay trúng (người ngồi trên máy bay bắn chưởng thì máy bay nổ ngay, xem ban())
  /**
   * Chưởng (Chiêu đặc biệt / socola) của nhân vật quét qua bánh sinh nhật. Còn Cell sống thì bánh không hề hấn (chữ "CÒN n CELL!").
   * Hạ hết sạch Cell rồi: mỗi phát làm nổ một bánh (ngọc 2 sao không còn từ bánh mà nằm dưới Cell giữ ngọc ở đảo 0).
   */
  private danTrungBanh(d: Dan, t0: number): void {
    const k0 = Math.min(1, t0 / d.T), k1 = Math.min(1, d.t / d.T);
    const dx = d.x1 - d.x0, dy = d.y1 - d.y0;
    const buoc = Math.max(1, Math.ceil((hyp(dx, dy) * (k1 - k0)) / 40));
    for (const tc of this.tiec) {
      if (tc.vo || tc.ngoc || d.da?.includes(-1000 - tc.dao)) continue;
      const rx = 90 * tc.to + 50, tren = 480 * tc.to + 40;
      let trung = false;
      for (let i = 0; i <= buoc && !trung; i++) {
        const k = k0 + ((k1 - k0) * i) / buoc;
        const px = d.x0 + dx * k, py = d.y0 + dy * k;
        trung = Math.abs(px - tc.x) < rx && py > tc.y - tren && py < tc.y + 60;
      }
      if (!trung) continue;
      (d.da ??= []).push(-1000 - tc.dao);
      const yTam = tc.y - 200 * tc.to;
      const conCell = this.cell.filter((c) => !c.chet).length;
      if (conCell > 0) {
        this.chu.push({ id: this.id++, x: tc.x, y: yTam - 120, text: `🎂 CÒN ${conCell} CELL! HẠ HẾT CELL ĐÃ`, mau: '#ffd166', t: 0 });
        continue;
      }
      const conBanh = this.tiec.filter((t) => !t.vo && !t.ngoc).length;
      this.vet.push({ id: this.id++, x: tc.x, y: yTam, t: 0, loai: 'chay', co: 1.4 });
      this.rungMan(0.2, 10);
      // Ngọc 2 sao giờ do Cell giữ ngọc ngồi lên (đảo 0): bánh nào (kể cả bánh cuối) cũng chỉ nổ
      tc.vo = true;
      this.chu.push({ id: this.id++, x: tc.x, y: yTam - 120, text: conBanh > 1 ? `🎂 BÙM! CÒN ${conBanh - 1} BÁNH` : '🎂 BÙM!', mau: '#ffd166', t: 0 });
    }
  }

  private danTrungMb(d: Dan, t0: number): void {
    const m = this.mayBay;
    if (m.pha === 'trung' || m.pha === 'no') return;
    const c = this.tamMb();
    const k0 = Math.min(1, t0 / d.T), k1 = Math.min(1, d.t / d.T);
    const dx = d.x1 - d.x0, dy = d.y1 - d.y0;
    const buoc = Math.max(1, Math.ceil((hyp(dx, dy) * (k1 - k0)) / 40));
    for (let i = 0; i <= buoc; i++) {
      const k = k0 + ((k1 - k0) * i) / buoc;
      const px = d.x0 + dx * k, py = d.y0 + dy * k;
      if (Math.abs(px - c.x) < MB_TRUNG_BK && Math.abs(py - c.y) < MB_TRUNG_BK * 0.75) {
        this.trungMb();
        return;
      }
    }
  }

  private trungMb(): void {
    const m = this.mayBay;
    if (m.pha === 'trung' || m.pha === 'no' || this.chonDat) return;
    // Vùng an toàn quanh Đảo Sinh Tồn: máy bay không nổ (kể cả do người ngồi trên tự bắn chưởng, bên dưới là vực)
    if (trongVungSt(m.x, m.y)) return;
    m.pha = 'trung';
    m.t = 0;
    m.chay = false;
    const c = this.tamMb();
    this.chu.push({ id: this.id++, x: c.x, y: c.y - 200, text: '💥 TRÚNG CHƯỞNG!', mau: '#ff9f43', t: 0 });
    this.rungMan(0.3, 8);
  }

  // Máy bay nổ: ba vụ nổ, mọi người rơi xuống đúng chỗ đó (đất liền: đứng dậy, biển: chết); trên đất liền thì máy bay hồi phục ở đó sau MB_HOI giây
  private noMb(): void {
    const m = this.mayBay;
    const c = this.tamMb();
    const dat = trongVuon(m.x, m.y) || doSau(m.x, m.y) > 0;
    for (let i = 0; i < 3; i++) this.vet.push({ id: this.id++, x: c.x + ngauNhien(-60, 60), y: c.y + ngauNhien(-40, 40), t: 0, loai: 'chay', co: 1.4 + i * 0.3 });
    this.am.noMayBay();
    this.rungMan(0.5, 14);
    this.dungKhung(0.12);
    m.pha = 'no';
    m.t = 0;
    m.chay = false;
    const roi = m.ngoi;
    m.ngoi = [];
    roi.forEach((p, i) => {
      const n = this.nguoi[p];
      n.x = m.x + (i === 0 ? -70 : 70);
      n.y = m.y + 25;
      n.dich = null;
      n.dangDi = false;
      n.combo = 0;
      if (dat) {
        giuTrongMap(n, leNhanVat(n.nv.heSoTo));
        n.nv.tiepDat();
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: '🪂 RƠI XUỐNG!', mau: '#9be7ff', t: 0 });
      } else {
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: '🌊 RƠI XUỐNG BIỂN!', mau: '#5ab8ff', t: 0 });
        this.chetNv(n);
      }
    });
    if (dat) {
      const g = { x: m.x, y: m.y };
      if (trongVuon(g.x, g.y)) {
        g.x = kep(g.x, TUONG + MB_LE, MAP - TUONG - MB_LE);
        g.y = kep(g.y, TUONG + MB_LE, MAP - TUONG - MB_LE);
      } else veDat(g);
      m.goc = g;
    } else if (this.nguoi.every((q) => q.het)) this.ketThuc(false);
  }

  // Nhân vật chết ngay (rơi xuống biển): giống lúc hết máu trong nhanSatThuong()
  private chetNv(n: NguoiChoi): void {
    n.hp = 0;
    n.het = true;
    this.rungChet(this.nguoi.indexOf(n));
    this.am.phat('nvChet');
    n.dich = null;
    n.dangDi = false;
    n.bay = null;
    n.nv.tuKhi(false);
    n.nv.nga();
  }

  /** Hình máy bay để vẽ (null = không hiện: đã nổ xong, chờ hồi phục) */
  private mbHinh(): MbHinh | null {
    const m = this.mayBay;
    const co = this.nguoi.filter((n) => !n.vang).length;
    const nang = MB_CENTRO + MB_NANG * m.z;
    const h: MbHinh = { x: m.x, y: m.y, nang, khung: 0, a: 1, to: MB_TO, lat: m.lat, rung: 0, bong: m.z > 0 ? 1 : 0.6, nhan: null };
    if (m.pha === 'dau') {
      h.nang += Math.sin(this.t * 2.2) * 3;
      h.nhan = `✈ ${m.ngoi.length}/${co}`;
    } else if (m.pha === 'cat') h.khung = m.t < MB_CAT * 0.7 ? 3 : 1;
    else if (m.pha === 'bay') h.khung = m.chay ? 2 : 1;
    else if (m.pha === 'ha') h.khung = m.z < 0.25 ? 3 : 1;
    else if (m.pha === 'trung') {
      h.khung = 4;
      h.rung = Math.sin(this.t * 60) * 8;
    } else {
      if (m.t >= MB_NO_HINH) return null;
      const k = m.t / MB_NO_HINH;
      h.khung = 5;
      h.to = MB_TO * (0.5 + 0.9 * Math.min(1, k * 2.5));
      h.a = dongHe01((1 - k) * 2.5);
      h.bong = 0;
    }
    return h;
  }

  /** Số giây còn lại tới lúc máy bay hồi phục, và chỗ nó sẽ xuất hiện lại */
  private mbDem(): { x: number; y: number; con: number } | null {
    const m = this.mayBay;
    return m.pha === 'no' ? { x: m.goc.x, y: m.goc.y, con: Math.max(1, Math.ceil(MB_HOI - m.t)) } : null;
  }

  /** Chỗ máy bay / phi thuyền đang ở dưới đất (đậu, cất / hạ cánh, máy bay chờ hồi phục) */
  private xeDuoiDat(): { x: number; y: number }[] {
    const mb = this.mayBay, pt = this.phiThuyen;
    const kq: { x: number; y: number }[] = [];
    if (mb.pha === 'no') kq.push(mb.goc);
    else if (mb.z < 0.5) kq.push(mb);
    if (pt.z < 0.5) kq.push(pt);
    return kq;
  }

  /** Cây / vật trang trí đứng chắn trước máy bay / phi thuyền dưới đất: không vẽ, không đánh đổ (chỗ xe đậu coi như trống) */
  private cayCheXe(t: TrangTri, xe: { x: number; y: number }[]): boolean {
    const r = XE_CHE_X * (t.to ? CAY_TO_HE_SO : 1);
    return xe.some((v) => Math.abs(t.x - v.x) < r && t.y > v.y - XE_CHE_SAU && t.y < v.y + XE_CHE_TRUOC * (t.to ? CAY_TO_HE_SO : 1));
  }

  // ─── Phi thuyền ───

  // Đậu: có người lại gần thì mở cửa, đi vào là lên; mọi người chơi đang có mặt (chơi 1 người: 1 người) đã vào thì tự cất cánh bay thẳng tới bến kia (vườn gà ↔ núi đá), hạ cánh, mở cửa cho mọi người bước ra.
  // Còn dưới đất (đậu / cất cánh) mà trúng chưởng của Mabu / Zinbu thì nổ (danTrungPt), hồi phục sau MB_HOI giây ở chỗ đó. Đang chở người thì Cell / Frieza / bóng ma Goku
  // chưởng vào được cả lúc bay (`chumTrungXe()`): nổ giữa trời thì người rơi xuống (vực là chết), hồi phục ở đúng chỗ nổ (nổ trên vực: ở bến vừa rời).
  // Người bên trong không ra đòn và không lái được.
  private capNhatPt(dt: number): void {
    const m = this.phiThuyen;
    m.t += dt;
    if (m.pha === 'no') {
      m.mo = 0;
      if (m.t >= MB_HOI) {
        m.pha = 'dau';
        m.t = 0;
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 560, text: '🛸 PHI THUYỀN ĐÃ HỒI PHỤC!', mau: '#9be7ff', t: 0 });
      }
      return;
    }
    // Chơi 1 người cũng lên được: đủ mọi người chơi đang có mặt (không vang) ngồi vào là cất cánh
    const dung = this.nguoi.filter((n) => !n.vang);
    const coNguoi = dung.length > 0;
    const lenDuoc = (n: NguoiChoi, p: number) => !this.biGiam && !n.vang && !this.hopThe && !n.het && !n.nv.laMay && !n.bay && !n.nv.khoa && !this.trongMb(p) && !this.trongCau(p) && !this.dangCuu(p);
    const cach = (n: NguoiChoi) => hyp(n.x - m.x, (n.y - m.y) / EP_GA);
    m.cho = m.cho.filter((p) => !this.nguoi[p] || cach(this.nguoi[p]) < PT_BK * 1.5);
    if (m.pha === 'dau') {
      if (coNguoi) {
        this.nguoi.forEach((n, p) => {
          if (!lenDuoc(n, p) || m.cho.includes(p) || cach(n) >= PT_BK) return;
          m.ngoi.push(p);
          n.dich = null;
          n.dangDi = false;
          n.combo = 0;
          this.am.phat('anTao');
          this.chu.push({ id: this.id++, x: m.x, y: m.y - 560, text: `🛸 ${n.ten} VÀO PHI THUYỀN!`, mau: n.mau, t: 0 });
        });
      }
      // Người còn ở ngoài bị gục: mọi người trong phi thuyền ra để cứu
      if (m.ngoi.length && dung.some((n) => n.het)) this.ptXuong();
      const gan = this.nguoi.some((n, p) => lenDuoc(n, p) && cach(n) < PT_MO_BK);
      const mo = m.ngoi.length > 0 || (coNguoi && gan);
      m.mo = kep(m.mo + (mo ? dt : -dt) / 0.5, 0, 1);
      if (coNguoi && m.ngoi.length >= dung.length) {
        m.pha = 'cat';
        m.t = 0;
        this.am.phat('chuong');
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 560, text: m.noi === 'vuon' ? '🛸 PHI THUYỀN BAY TỚI CHÂU ÚC!' : '🛸 PHI THUYỀN BAY VỀ VƯỜN GÀ!', mau: '#9be7ff', t: 0 });
      }
    } else if (m.pha === 'cat') {
      m.mo = kep(m.mo - dt / 0.4, 0, 1);
      const k = kep((m.t - 1.1) / (PT_CAT - 1.1), 0, 1);
      m.z = k * k * (3 - 2 * k);
      if (m.t >= 0.5 && m.t - dt < 0.5) this.rungMan(0.4, 5);
      if (m.t >= PT_CAT) { m.pha = 'bay'; m.t = 0; m.z = 1; }
    } else if (m.pha === 'bay') {
      const den = m[m.noi === 'vuon' ? 'nui' : 'vuon'];
      const dx = den.x - m.x, dy = den.y - m.y;
      const d = hyp(dx, dy);
      const b = PT_TOC * dt;
      if (Math.abs(dx) > d * 0.2) m.lat = dx < 0;
      if (d <= b) {
        m.x = den.x;
        m.y = den.y;
        m.noi = m.noi === 'vuon' ? 'nui' : 'vuon';
        m.pha = 'ha';
        m.t = 0;
      } else {
        m.x += (dx / d) * b;
        m.y += (dy / d) * b;
      }
    } else if (m.pha === 'ha') {
      const k = kep(m.t / 0.7, 0, 1);
      m.z = 1 - k * k * (3 - 2 * k);
      if (m.t >= 0.7 && m.t - dt < 0.7) {
        m.lat = false;
        this.rungMan(0.4, 10);
        for (let i = 0; i < 4; i++) this.vet.push({ id: this.id++, x: m.x + ngauNhien(-160, 160), y: m.y + ngauNhien(-30, 30), t: 0, loai: 'bui' });
      }
      if (m.t >= PT_HA) { m.pha = 'ra'; m.t = 0; m.z = 0; }
    } else if (m.pha === 'ra') {
      m.mo = kep(m.t / (PT_RA * 0.8), 0, 1);
      if (m.t >= PT_RA) {
        this.ptXuong();
        this.chu.push({ id: this.id++, x: m.x, y: m.y - 560, text: m.noi === 'nui' ? '🛸 ĐÃ TỚI CHÂU ÚC!' : '🛸 ĐÃ VỀ VƯỜN GÀ!', mau: '#9be7ff', t: 0 });
      }
    }
    for (const p of m.ngoi) {
      const n = this.nguoi[p];
      n.x = m.x;
      n.y = m.y - PT_NANG * m.z;
      n.dangDi = false;
      n.dich = null;
      n.nv.lat = m.lat;
    }
  }

  /** Cổng dịch chuyển: giữa đảo 4 (`cong`) ↔ thần điện (`THAN_CONG`). Nhân vật (chưa gục, không bay, không trong máy bay / cầu)
   *  bước vào CONG_BK thì mọi người chơi đang đi bộ cùng được đưa sang cổng bên kia (giữ dây buộc), ra đứng phía trước cổng.
   *  Đồng đội đang gục / trốn trong cầu / đang bay thì cổng không mở. Người vừa ra phải đi khỏi CONG_RA mới vào lại được. */
  private capNhatCong(dt: number): void {
    if (banDoHt !== 'sa' || this.trieuHoi) return;
    this.congBao = Math.max(0, this.congBao - dt);
    const cap = [
      { a: this.cong, b: THAN_CONG, chu: '🌀 DỊCH CHUYỂN TỚI THẦN ĐIỆN!' },
      { a: THAN_CONG, b: this.cong, chu: '🌀 DỊCH CHUYỂN VỀ CHÂU ÂU!' },
    ];
    const cach = (n: { x: number; y: number }, c: { x: number; y: number }) => hyp(n.x - c.x, n.y - c.y);
    // Lần đầu (vào / tải ván): ai đang đứng sẵn trong cổng thì coi như vừa ra
    if (!this.congCho) this.congCho = this.nguoi.map((n, p) => (cap.some((c) => cach(n, c.a) < CONG_RA) ? p : -1)).filter((p) => p >= 0);
    this.congCho = this.congCho.filter((p) => cap.some((c) => cach(this.nguoi[p]!, c.a) < CONG_RA));
    const dung = this.nguoi.map((n, p) => ({ n, p })).filter(({ n, p }) => !n.vang && !this.trongMb(p));
    for (const c of cap) {
      const vao = dung.find(({ n, p }) => !n.het && !n.bay && !this.trongCau(p) && !this.congCho!.includes(p) && cach(n, c.a) < CONG_BK);
      if (!vao) continue;
      // Vào thần điện (khu vực của Frieza): chơi 2 người thì cả hai cùng đứng trong cổng; chơi 1 người vào tự do
      if (c.a === this.cong) {
        if (dung.some(({ n }) => cach(n, c.a) >= CONG_BK)) {
          if (this.congBao <= 0) {
            this.congBao = 2;
            this.chu.push({ id: this.id++, x: c.a.x, y: c.a.y - 700, text: '🌀 CẢ 2 NGƯỜI CÙNG VÀO CỔNG MỚI SANG THẦN ĐIỆN!', mau: '#c9a2ff', t: 0 });
          }
          return;
        }
      }
      if (dung.some(({ n, p }) => n.het || n.bay || this.trongCau(p))) {
        if (this.congBao <= 0) {
          this.congBao = 2;
          this.chu.push({ id: this.id++, x: c.a.x, y: c.a.y - 700, text: '🌀 CỔNG CHƯA MỞ: CHỜ ĐỒNG ĐỘI!', mau: '#c9a2ff', t: 0 });
        }
        return;
      }
      this.vet.push({ id: this.id++, x: c.a.x, y: c.a.y - 200, t: 0, loai: 'chay', co: 1.6 });
      dung.forEach(({ n }, i) => {
        n.x = c.b.x + (dung.length > 1 ? (i === 0 ? -170 : 170) : 0);
        n.y = c.b.y + CONG_RA_Y;
        n.dich = null;
        n.dangDi = false;
        giuTrongMap(n, leNhanVat(n.nv.heSoTo), false, 'dao');
      });
      this.congCho = dung.map(({ p }) => p);
      this.vet.push({ id: this.id++, x: c.b.x, y: c.b.y - 200, t: 0, loai: 'chay', co: 1.6 });
      this.chu.push({ id: this.id++, x: c.b.x, y: c.b.y - 700, text: c.chu, mau: '#c9a2ff', t: 0 });
      this.am.phat('chuong');
      this.rungMan(0.3, 8);
      this.camNgay = true;
      return;
    }
  }

  // Mọi người trong phi thuyền bước ra cửa rồi đi thêm một đoạn (ở núi đá: vào phía bóng ma Goku)
  private ptXuong(): void {
    const m = this.phiThuyen;
    const ra = m.ngoi;
    m.ngoi = [];
    m.pha = 'dau';
    m.t = 0;
    m.z = 0;
    m.mo = 1;
    m.cho = [...ra];
    const nui = m.noi === 'nui';
    const hx = nui ? NUI.x - m.x : 0, hy = nui ? NUI.y - m.y : 1;
    const hd = hyp(hx, hy) || 1;
    ra.forEach((p, i) => {
      const n = this.nguoi[p];
      n.x = m.x + 70 * PT_TO + (i === 0 ? -40 : 40);
      n.y = m.y + 40 + i * 50;
      giuTrongMap(n, leNhanVat(n.nv.heSoTo));
      n.dich = { x: n.x + (hx / hd) * 420 + (i === 0 ? -80 : 80), y: n.y + (hy / hd) * 420 };
      n.dangDi = true;
      n.combo = 0;
    });
  }

  /** Chưởng (Chiêu đặc biệt / socola) của Mabu / Zinbu quét qua thân phi thuyền lúc còn dưới đất (đậu / cất cánh) thì phi thuyền nổ */
  private danTrungPt(d: Dan, t0: number): void {
    const m = this.phiThuyen;
    if (m.pha !== 'dau' && m.pha !== 'cat') return;
    const cx = m.x, cy = m.y - PT_TAM - PT_NANG * m.z;
    const k0 = Math.min(1, t0 / d.T), k1 = Math.min(1, d.t / d.T);
    const dx = d.x1 - d.x0, dy = d.y1 - d.y0;
    const buoc = Math.max(1, Math.ceil((hyp(dx, dy) * (k1 - k0)) / 40));
    for (let i = 0; i <= buoc; i++) {
      const k = k0 + ((k1 - k0) * i) / buoc;
      if (Math.abs(d.x0 + dx * k - cx) < PT_TRUNG_X && Math.abs(d.y0 + dy * k - cy) < PT_TRUNG_Y) {
        this.noPt();
        return;
      }
    }
  }

  // Phi thuyền nổ (dưới đất): ba vụ nổ, mọi người bên trong văng ra đứng dậy tại chỗ; hồi phục ở đúng chỗ đó sau MB_HOI giây
  private noPt(): void {
    const m = this.phiThuyen;
    const cy = m.y - PT_TAM - PT_NANG * m.z;
    for (let i = 0; i < 3; i++) this.vet.push({ id: this.id++, x: m.x + ngauNhien(-120, 120), y: cy + ngauNhien(-60, 60), t: 0, loai: 'chay', co: 1.8 + i * 0.3 });
    this.am.noMayBay();
    this.rungMan(0.5, 14);
    this.dungKhung(0.12);
    this.chu.push({ id: this.id++, x: m.x, y: cy - 260, text: '💥 PHI THUYỀN NỔ TUNG!', mau: '#ff9f43', t: 0 });
    const ra = m.ngoi;
    if (m.pha === 'bay') {
      // Nổ giữa đường bay (quái bắn): người bên trong rơi xuống đúng chỗ dưới phi thuyền: đất liền thì đứng dậy, vực thì chết;
      // nổ trên đất liền thì phi thuyền hồi phục ngay ở đó (rồi bay tiếp tới bến đang đi tới), trên vực thì về bến vừa rời đi (không hiện xác mờ giữa trời)
      const dat = trongVuon(m.x, m.y) || doSau(m.x, m.y) > 0;
      m.ngoi = [];
      ra.forEach((p, i) => {
        const n = this.nguoi[p];
        n.x = m.x + (i === 0 ? -70 : 70);
        n.y = m.y + 25;
        n.dich = null;
        n.dangDi = false;
        n.combo = 0;
        if (dat) {
          giuTrongMap(n, leNhanVat(n.nv.heSoTo));
          n.nv.tiepDat();
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: '🪂 RƠI XUỐNG!', mau: '#9be7ff', t: 0 });
        } else {
          this.chu.push({ id: this.id++, x: n.x, y: n.y - 220, text: '🕳 RƠI XUỐNG BIỂN!', mau: '#5ab8ff', t: 0 });
          this.chetNv(n);
        }
      });
      if (dat) {
        if (trongVuon(m.x, m.y)) {
          m.x = kep(m.x, TUONG + MB_LE, MAP - TUONG - MB_LE);
          m.y = kep(m.y, TUONG + MB_LE, MAP - TUONG - MB_LE);
          m.noi = 'vuon';
        } else {
          veDat(m);
          if (trongNui(m.x, m.y)) m.noi = 'nui';
        }
      } else {
        m.x = m[m.noi].x;
        m.y = m[m.noi].y;
      }
      m.pha = 'no';
      m.t = dat ? 0 : MB_NO_HINH;
      m.z = 0;
      m.mo = 0;
      m.lat = false;
      if (!dat && this.nguoi.every((q) => q.het)) this.ketThuc(false);
      return;
    }
    if (ra.length) this.ptXuong();
    for (const p of ra) this.nguoi[p].nv.tiepDat();
    m.pha = 'no';
    m.t = 0;
    m.z = 0;
    m.mo = 0;
    m.lat = false;
  }

  /** Hình phi thuyền để vẽ (cùng kiểu với máy bay; khung theo atlas SP_PT); null = đã nổ, chờ hồi phục */
  private ptHinh(): MbHinh | null {
    const m = this.phiThuyen;
    if (m.pha === 'no') {
      if (m.t >= MB_NO_HINH) return null;
      const k = m.t / MB_NO_HINH;
      return { x: m.x, y: m.y, nang: 0, khung: 0, a: dongHe01((1 - k) * 2.5), to: PT_TO, lat: m.lat, rung: Math.sin(this.t * 60) * 10, bong: 0, nhan: null };
    }
    const h: MbHinh = { x: m.x, y: m.y, nang: PT_NANG * m.z, khung: 0, a: 1, to: PT_TO, lat: m.lat, rung: 0, bong: 0, nhan: null, nhanCao: 470 };
    const cua = m.mo <= 0 ? 0 : m.mo < 0.4 ? 1 : m.mo < 0.75 ? 2 : 3;
    if (m.pha === 'dau') {
      h.khung = cua;
      const co = this.nguoi.filter((n) => !n.vang).length;
      h.nhan = `🛸 ${m.ngoi.length}/${co}`;
    } else if (m.pha === 'cat') {
      h.khung = m.t < 0.5 ? cua : m.t < 1.1 ? 4 : m.t < 1.5 ? 5 : 6;
      h.rung = m.t >= 0.5 && m.t < 1.5 ? Math.sin(this.t * 50) * 3 : 0;
      h.bong = m.z;
    } else if (m.pha === 'bay') {
      h.khung = 7;
      h.nang += Math.sin(this.t * 6) * 8;
      h.bong = 1;
    } else if (m.pha === 'ha') {
      h.khung = m.t < 0.7 ? 8 : m.t < 1 ? 9 : m.t < 1.3 ? 10 : 11;
      h.bong = m.t < 0.7 ? m.z : 0;
    } else h.khung = cua;
    return h;
  }

  // ─── Quả cầu trốn ───

  /** Nhân vật p đang ở trong quả cầu (trốn hoặc đang vỡ ra): ẩn, không điều khiển, gà không thấy, không bị đánh */
  trongCau(p: number): boolean {
    return p >= 0 && this.cauTron.some((q) => q.p === p && (q.pha === 'trong' || q.pha === 'vo'));
  }

  /** Gà không thấy / không đánh được nhân vật này: đã gục, đang là mây hoặc đang trốn trong quả cầu */
  private khuat(n: NguoiChoi): boolean {
    const p = this.nguoi.indexOf(n);
    return n.het || n.nv.laMay || this.trongCau(p) || this.trongMb(p) || this.biNhap(p) || this.nhapRong[p]! >= 0;
  }

  // Chạm quả cầu thì chui vào; trong cầu hồi máu tới đầy bình, đầy mana; hết CAU_TRON giây thì vỡ ra (hoạt ảnh) và thả nhân vật ra đúng chỗ đó
  private capNhatCau(dt: number): void {
    for (const q of this.cauTron) {
      q.t += dt;
      if (q.pha === 'san') {
        const p = this.nguoi.findIndex((n, i) => i === q.cua && !this.hopThe && !n.vang && !n.het && !n.nv.laMay && !n.bay && !n.nv.khoa && !this.trongCau(i) && !this.trongMb(i)
          && hyp(n.x - q.x, (n.y - q.y) / EP_GA) < CAU_BAN_KINH);
        if (p < 0) continue;
        const n = this.nguoi[p];
        q.pha = 'trong';
        q.p = p;
        q.t = 0;
        n.dich = null;
        n.dangDi = false;
        n.combo = 0;
        this.am.phat('anTao');
        this.chu.push({ id: this.id++, x: q.x, y: q.y - 380, text: '🛡 TRỐN VÀO QUẢ CẦU!', mau: '#ff9fd0', t: 0 });
      }
      if (q.pha === 'trong' || q.pha === 'vo') {
        const n = this.nguoi[q.p];
        n.x = q.x;
        n.y = q.y + 4;
        n.dich = null;
        n.dangDi = false;
        if (n.hp < n.hpMax) n.hp = Math.min(n.hpMax, n.hp + CAU_HOI_MAU * dt);
        if (n.mana < MANA_TOI_DA) n.mana = MANA_TOI_DA;
        n.bayKhoa = 0;
        if (q.pha === 'trong' && q.t >= CAU_TRON) {
          q.pha = 'vo';
          q.t = 0;
          this.am.phat('chuong');
          this.rungMan(0.25, 8);
        } else if (q.pha === 'vo' && q.t >= CAU_VO) {
          // Thoát ra: nhân vật đứng đúng chỗ quả cầu, quả cầu tan thành khói hồng
          q.pha = 'moc';
          q.t = 0;
          q.p = -1;
          n.nv.tiepDat();
          this.vet.push({ id: this.id++, x: q.x, y: q.y - 60, t: 0, loai: 'no' });
          this.chu.push({ id: this.id++, x: q.x, y: q.y - 380, text: `${n.ten} THOÁT RA!`, mau: '#ff9fd0', t: 0 });
        }
      } else if (q.pha === 'moc' && q.t >= CAU_MOC) {
        q.pha = 'san';
        q.t = 0;
      }
    }
  }

  /** Hình quả cầu để vẽ: khung atlas (hàng 0 Mabu · hàng 1 Zinbu), độ mờ, độ lắc (độ) và số giây còn trốn (null = không hiện) */
  /** Hàng atlas quả cầu theo nhân vật chủ quả cầu: 0 Mabu · 1 Zinbu (Vegeta dùng vỏ hàng 0) */
  cauHang(q: CauTron): number {
    const ki = this.nguoi[q.cua]?.ki ?? q.cua;
    return ki === 1 ? 1 : 0;
  }

  cauHinh(q: CauTron): { khung: number; a: number; lac: number; rungX: number; con: number | null } {
    const hang = this.cauHang(q) * 6;
    // Vegeta không có hàng riêng trong atlas quả cầu: dùng vỏ quả cầu hàng 0, lúc vỡ dừng ở khung khói (khung 2) thay vì hiện Mabu bước ra
    const vg = this.nguoi[q.cua]?.ki === 2;
    if (q.pha === 'vo' && vg) return { khung: hang + 2, a: 1, lac: 0, rungX: 0, con: null };
    if (q.pha === 'moc') return { khung: hang, a: dongHe01(q.t - (CAU_MOC - 1)), lac: 0, rungX: 0, con: null };
    if (q.pha === 'vo') return { khung: hang + 2 + Math.min(3, Math.floor((q.t / CAU_VO) * 4)), a: 1, lac: 0, rungX: 0, con: null };
    if (q.pha === 'trong') {
      const con = CAU_TRON - q.t;
      // 3 giây cuối: nứt ra và rung mạnh dần
      if (con < 3) return { khung: hang + 1, a: 1, lac: 0, rungX: Math.sin(this.t * 55) * (2 + (3 - con) * 2), con: Math.ceil(con) };
      return { khung: hang, a: 1, lac: Math.sin(this.t * 5) * 3, rungX: 0, con: Math.ceil(con) };
    }
    return { khung: hang, a: 1, lac: 0, rungX: 0, con: null };
  }

  dangCuu(p: number): boolean {
    return this.cuu.some((c) => c.p === p && c.cho <= 0);
  }

  readonly COMBO_GIAM_HOI = COMBO_GIAM_HOI;
  readonly CUU_THOI_GIAN = CUU_THOI_GIAN;

  private congDiem(p: number, diem: number, x: number, y: number, text: string): void {
    this.nguoi[p].diem += diem;
    this.chu.push({ id: this.id++, x, y, text, mau: this.nguoi[p].mau, t: 0 });
  }

  // nguoiThang: true = đã nhặt đủ NGOC_THANG viên ngọc rồng; false = cả hai nhân vật cùng gục, quái vật thắng
  private ketThuc(nguoiThang: boolean): void {
    this.nguoiThangTran = nguoiThang;
    this.man = 'over';
    this.nguoi.forEach((n) => {
      n.dich = null;
      n.dangDi = false;
      n.nv.tuKhi(false);
    });
    this.onKetThuc({ diem: this.tongDiem, diemMabu: this.nguoi[0].diem, diemZinbu: this.nguoi[1].diem, thoiGian: Math.round(this.tGame) });
    if (this.tongDiem > this.kyLuc) {
      this.kyLuc = this.tongDiem;
      this.kyLucMoi = true;
      try {
        localStorage.setItem(KHOA_KY_LUC, String(this.kyLuc));
      } catch { /* trình duyệt chặn localStorage */ }
    }
  }

  // Phép chiếu từ khung nhìn (toạ độ -SIDE.., -BAR..) ra điểm ảnh CSS của canvas; dùng cho vẽ
  phepChieu(): { s: number; ox: number; oy: number } {
    const s = Math.min(this.cssW / (this.W + 2 * SIDE), this.cssH / (H + BAR));
    return { s, ox: (this.cssW - s * (this.W + 2 * SIDE)) / 2 + SIDE * s, oy: (this.cssH - s * (H + BAR)) / 2 + BAR * s };
  }

  /** Bàn phím (link test đua rồng): nút đang giữ theo chỉ số nút tay cầm, Shift đang giữ */
  private phimBam: boolean[] = new Array(16).fill(false);
  private phimShift = false;
  /** Tay cầm giả từ bàn phím (link test đua rồng): mũi tên = chữ thập, Shift + mũi tên = cần trái gạt mạnh (bay) */
  private taoTayCamPhim(): Gamepad {
    const b = this.phimBam;
    const x = (b[15] ? 1 : 0) - (b[14] ? 1 : 0);
    const y = (b[13] ? 1 : 0) - (b[12] ? 1 : 0);
    const bay = this.phimShift && (x || y);
    const k = x && y ? Math.SQRT1_2 : 1;
    const nut = b.map((v) => ({ pressed: v, touched: v, value: v ? 1 : 0 }));
    // Shift: mũi tên thành cần trái (bay), thả chữ thập để khỏi chạy bộ cùng lúc
    if (bay) for (const i of [12, 13, 14, 15]) nut[i] = { pressed: false, touched: false, value: 0 };
    return {
      id: 'Bàn phím laptop', index: PHIM_CHI_SO, connected: true, mapping: 'standard', timestamp: performance.now(),
      axes: bay ? [x * k, y * k, 0, 0] : [0, 0, 0, 0], buttons: nut, hapticActuators: [], vibrationActuator: null,
    } as unknown as Gamepad;
  }

  private phimXuong(e: KeyboardEvent): void {
    // Link test đua rồng: phím Y đã là nút Y của tay cầm giả (thoát game ở màn kết thúc)
    if (LINK_THU) return;
    if (this.man === 'over' && (e.key === 'y' || e.key === 'Y') && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const t = e.target as HTMLElement | null;
      if (!t || (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA')) { this.onDong(); return; }
    }
  }

  // ─── Điều khiển bằng tay cầm (Gamepad API, bố cục kiểu Xbox; mapping "standard") ───
  // Dành cho trẻ em, chỉ các nút đơn giản: Chữ thập: chạy · Cần trái: bay · A đấm · X đá · Y chưởng · B / Cần phải: chiêu riêng
  // Menu: bắt đầu / tạm dừng · View: khi chỉ có 1 tay cầm thì đổi sang điều khiển nhân vật kia

  // ─── Đua rồng (tượng rồng trên thần điện → map Long Mạch) ───

  /** Báo chữ trên đầu nhân vật (không lặp dày) */
  private baoTuong(n: NguoiChoi, text: string): void {
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text, mau: '#ffd23f', t: 0 });
  }

  /**
   * 6 tượng rồng trên đảo Cell đỏ (sau khi lấy ngọc 2 sao): nhân vật (chưa gục, không bay / mây / máy bay / quả cầu, không hợp thể) bước vào TUONG_BK quanh chân tượng
   * thì nhập vào con rồng đó (ẩn, không bị đánh, đứng yên ở tượng; B thoát, Y phá vỡ tượng). Mọi người có mặt đã nhập (mỗi người một tượng) thì bay sang
   * map đua rồng. Đã lấy ngọc 6 sao thì đường đua đóng, tượng không nhận nữa.
   */
  private capNhatTuongRong(dt: number): void {
    for (let i = 0; i < this.tuongVo.length; i++) if (this.tuongVo[i]! > 0) this.tuongVo[i] = Math.max(0, this.tuongVo[i]! - dt);
    // Đang bị giam trên thần điện / trong mê cung bom lần cuối: không còn ai ở trong tượng
    if (this.biGiam || this.giamMc || !this.tuongRongHien) { this.nhapRong = [-1, -1]; return; }
    for (let p = 0; p < this.nguoi.length; p++) {
      const n = this.nguoi[p]!;
      if (n.vang) continue;
      const i = this.nhapRong[p]!;
      if (i >= 0) {
        const tg = TUONG_RONG[i]!;
        n.x = tg.x;
        n.y = tg.y + 20;
        n.dich = null;
        n.dangDi = false;
        continue;
      }
      const gan = TUONG_RONG.findIndex((tg) => hyp(n.x - tg.x, (n.y - tg.y) / EP_GA) < TUONG_BK);
      if (gan < 0) { this.choTuong[p] = false; continue; }
      if (this.choTuong[p]) continue;
      this.choTuong[p] = true;
      if (this.duaDong) { this.baoTuong(n, '🐉 ĐÃ LẤY NGỌC 6 SAO: ĐƯỜNG ĐUA RỒNG ĐÃ ĐÓNG!'); continue; }
      if (this.hopThe) { this.baoTuong(n, '🐉 TÁCH HỢP THỂ MỚI NHẬP RỒNG ĐƯỢC!'); continue; }
      if (n.het || n.bay || n.nv.laMay || this.trongMb(p) || this.trongCau(p)) continue;
      if (this.tuongVo[gan]! > 0) { this.baoTuong(n, `🐉 TƯỢNG ĐÃ VỠ: CHỜ ${Math.ceil(this.tuongVo[gan]!)}s MỌC LẠI!`); continue; }
      if (this.nhapRong.includes(gan)) { this.baoTuong(n, '🐉 ĐỒNG ĐỘI ĐÃ NHẬP TƯỢNG NÀY!'); continue; }
      this.nhapRong[p] = gan;
      this.vet.push({ id: this.id++, x: TUONG_RONG[gan]!.x, y: TUONG_RONG[gan]!.y - 120, t: 0, loai: 'chay', co: 0.8 });
      const conCho = this.nguoi.some((m, q) => q !== p && !m.vang && this.nhapRong[q]! < 0);
      this.baoTuong(n, `🐉 NHẬP VÀO ${RONG[gan]!.ten.toUpperCase()}!${conCho ? ' CHỜ ĐỒNG ĐỘI (B: THOÁT · Y: PHÁ TƯỢNG)' : ''}`);
    }
    const coMat = this.nguoi.map((n, p) => (n.vang ? -1 : p)).filter((p) => p >= 0);
    if (!this.dua && coMat.length && coMat.every((p) => this.nhapRong[p]! >= 0)) {
      const chon = this.nguoi.map((n, p) => (n.vang ? -1 : this.nhapRong[p]!));
      const ten = this.nguoi.map((n) => NHAN_VAT[n.ki]?.ten ?? '');
      this.dua = { d: new DuaRong(chon, ten), pha: 'vao', t: 0 };
      this.duaNhap = [null, null];
      this.duaSan = [false, false];
    }
  }

  /** Người p thoát khỏi tượng rồng (đang chờ đồng đội): bước ra trước tượng */
  private thoatTuong(p: number): void {
    const i = this.nhapRong[p]!;
    if (i < 0 || this.dua) return;
    const n = this.nguoi[p]!;
    this.nhapRong[p] = -1;
    this.choTuong[p] = true;
    this.choNha[p] = true;
    n.x = TUONG_RONG[i]!.x;
    n.y = TUONG_RONG[i]!.y + 200;
  }

  /** Người p đang nhập tượng (chờ đồng đội) phá vỡ tượng để thoát ra: nổ như máy bay, đứng dậy trước tượng, tượng mọc lại sau TUONG_HOI giây */
  private phaTuong(p: number): void {
    const i = this.nhapRong[p]!;
    if (i < 0 || this.dua) return;
    const tg = TUONG_RONG[i]!;
    this.thoatTuong(p);
    this.tuongVo[i] = TUONG_HOI;
    for (let k = 0; k < 3; k++) this.vet.push({ id: this.id++, x: tg.x + ngauNhien(-80, 80), y: tg.y - 130 + ngauNhien(-70, 70), t: 0, loai: 'chay', co: 1.4 + k * 0.3 });
    this.am.noMayBay();
    this.rungMan(0.5, 14);
    this.dungKhung(0.12);
    const n = this.nguoi[p]!;
    n.combo = 0;
    n.nv.tiepDat();
    this.baoTuong(n, '💥 PHÁ VỠ TƯỢNG RỒNG!');
  }

  /** Cuộc đua: bay lên từ tượng → đua (tới khi một rồng bất kỳ về đích, hoặc cả 2 rồng người chơi cùng chết) → bay về đảo; rồng người chơi về đích đầu tiên thì người đó nhận ngọc 6 sao,
   *  rồng máy về trước thì thua (không ngọc, đua lại được), cả 2 cùng chết thì thua cả ván */
  private capNhatDua(dt: number): void {
    const du = this.dua!;
    du.t += dt;
    if (du.pha === 'vao') {
      if (du.t >= DUA_VAO_T) { du.pha = 'huongDan'; du.t = 0; }
      return;
    }
    // Bảng hướng dẫn: đứng yên tới khi mọi người có mặt (có tay cầm) đã bấm A; người không có tay cầm (rồng máy lái) coi như sẵn sàng
    if (du.pha === 'huongDan') {
      if (this.nguoi.every((n, p) => n.vang || this.duaSan[p] || (this.dangGan[p] ?? -1) < 0)) { du.pha = 'dua'; du.t = 0; }
      this.duaNhap = [null, null];
      return;
    }
    if (du.pha === 'dua') {
      du.d.capNhat(dt, this.duaNhap);
      this.duaNhap = [null, null];
      for (const r of du.d.rung) this.rungTayCam(r.p, r.ms, r.manh);
      du.d.rung.length = 0;
      if (du.d.ketQua !== 'chua') { du.pha = 'ra'; du.t = 0; }
      return;
    }
    if (du.t < DUA_RA_T) return;
    // Bay về đúng chỗ tượng đã nhập, đứng trước tượng; người về đích trước nhận ngọc 6 sao (đường đua đóng lại)
    const thang = du.d.nguoiVe;
    const ketQua = du.d.ketQua;
    this.dua = null;
    this.nguoi.forEach((n, p) => {
      const i = this.nhapRong[p]!;
      if (i < 0) return;
      n.x = TUONG_RONG[i]!.x;
      n.y = TUONG_RONG[i]!.y + 200;
      n.dich = null;
      this.nhapRong[p] = -1;
      this.choTuong[p] = true;
    });
    this.camNgay = true;
    if (ketQua === 'thang') {
      const m = this.nguoi[thang];
      if (m && !this.ngocNhat.includes(DUA_NGOC_SAO)) this.nhatNgoc(m, m.x, m.y - 120, DUA_NGOC_SAO);
    } else if (ketQua === 'thua') {
      // Rồng máy về đích trước: thua cuộc, không có ngọc 6 sao, vẫn nhập tượng đua lại được
      for (const n of this.nguoi) if (!n.vang) this.baoTuong(n, '🐉 RỒNG MÁY VỀ ĐÍCH TRƯỚC: THUA CUỘC, KHÔNG CÓ NGỌC! NHẬP TƯỢNG ĐỂ ĐUA LẠI');
    } else if (ketQua === 'chet') {
      // Rồng người chơi hết tim (bị loại) / cả hai cùng chết trong đua rồng: thua cả ván
      for (const n of this.nguoi) if (!n.vang) this.baoTuong(n, '💀 RỒNG HẾT TIM / CÙNG CHẾT TRONG ĐUA RỒNG: THUA CUỘC!');
      this.ketThuc(false);
    }
  }

  /** Độ trắng màn hình lúc bay sang / bay về map đua (0..1) */
  duaChuyen(): number {
    const du = this.dua;
    if (!du) return 0;
    if (du.pha === 'vao') return Math.min(1, du.t / DUA_VAO_T);
    if (du.pha === 'ra') return Math.min(1, du.t / DUA_RA_T);
    return 0;
  }

  // ─── Hợp thể Super Bư ───

  /** p đang bị nhập vào Super Bư (ẩn, không bị đánh, không tự ra đòn) */
  biNhap(p: number): boolean {
    return !!this.hopThe && !this.hopThe.solo && this.hopThe.nhap === p;
  }

  /** Sát thương gốc mỗi đòn của p theo nhóm đòn; Super Bư = HOP_THE_SAT_GAP × (Mabu + Zinbu) */
  private satNv(p: number, nhom: number): number {
    if (this.hopThe?.chu === p) {
      if (this.hopThe.solo) {
        // Chơi 1 người: HOP_THE_SAT_GAP × đòn của chính người đó (chiêu riêng: Biến mây Mabu / Biến socola Zinbu, Vegeta dùng chưởng)
        const ki = this.nguoi[p].ki;
        const goc1 = nhom === NHOM_MAY ? (ki === 0 ? SAT_MAY : ki === 1 ? SAT_SOCOLA : SAT_THUONG[2]![ki]!) : SAT_THUONG[nhom]![ki]!;
        return HOP_THE_SAT_GAP * goc1;
      }
      const goc = nhom === NHOM_MAY ? SAT_MAY + SAT_SOCOLA : SAT_THUONG[nhom]![0]! + SAT_THUONG[nhom]![1]!;
      return HOP_THE_SAT_GAP * goc;
    }
    return SAT_THUONG[nhom]![this.nguoi[p].ki]!;
  }

  /** Đội Mabu + Zinbu, cả hai đang đứng bình thường (không gục / mây / bay / máy bay / cầu / đang bị khoá) và cách nhau trong HOP_THE_GAN */
  private hopTheDuoc(): boolean {
    const [a, b] = this.nguoi;
    if (!a || !b || this.hopThe || a.ki + b.ki !== 1 || a.ki === b.ki) return false;
    const tot = (n: NguoiChoi, p: number) => !n.vang && !n.het && !n.bay && !n.nv.laMay && !n.may.dang && !n.nv.khoa && !this.trongMb(p) && !this.trongCau(p);
    // Chỉ hợp thể được trên thần điện (tháp của Frieza): cả hai phải đứng trên thần điện
    // Đã bước vào đường hầm / mê cung bom thì không hợp thể được
    if (this.quanhMc(a) || this.quanhMc(b)) return false;
    return tot(a, 0) && tot(b, 1) && this.hopTheCho(a, b) && hyp(a.x - b.x, a.y - b.y) <= HOP_THE_GAN;
  }

  /** Chơi 1 người: người đang chơi (chỉ số) nếu đứng bình thường ở chỗ được hợp thể, không thì -1 */
  private hopTheSolo(): number {
    if (this.soNguoi !== 1 || this.hopThe) return -1;
    const p = this.nguoi.findIndex((n) => !n.vang);
    const n = this.nguoi[p];
    if (!n || n.het || n.bay || n.nv.laMay || n.may.dang || n.nv.khoa || this.trongMb(p) || this.trongCau(p) || this.quanhMc(n)) return -1;
    // Như hợp thể 2 người: chỉ trên thần điện hoặc từ phút 8 (hopTheMo())
    return this.hopTheCho(n, n) ? p : -1;
  }

  /** Chỗ được hợp thể: cả hai trên thần điện, hoặc ở bất kỳ đâu từ phút 8 / khi Frieza đã bay đi truy sát (hopTheMo()) */
  private hopTheCho(a: NguoiChoi, b: NguoiChoi): boolean {
    return this.hopTheMo() || (trongThan(a.x, a.y) && trongThan(b.x, b.y));
  }

  /** Chữ gợi ý (chỉ trên đầu người còn đứng đầu tiên): đang chờ hồi hợp thể, hoặc đã sẵn sàng (đứng gần nhau) */
  hopTheGoiY(p: number): string | null {
    if (this.hopThe) return null;
    if (this.soNguoi === 1) {
      const n = this.nguoi[p];
      if (!n || n.vang || n.het || !this.hopTheCho(n, n)) return null;
      if (this.hopTheHoi > 0) return `🔄 Hợp thể sau ${Math.ceil(this.hopTheHoi)}s`;
      return this.hopTheSolo() === p ? '✨ Bấm A + B: SUPER BƯ!' : null;
    }
    const [a, b] = this.nguoi;
    if (!a || !b || a.ki + b.ki !== 1 || a.ki === b.ki || a.vang || b.vang) return null;
    if (p !== this.nguoi.findIndex((n) => !n.het)) return null;
    if (!this.hopTheCho(a, b)) return null;
    if (this.hopTheHoi > 0) return `🔄 Hợp thể sau ${Math.ceil(this.hopTheHoi)}s`;
    return this.hopTheDuoc() ? '✨ Cùng bấm A: HỢP THỂ!' : null;
  }

  private xoaHopNut(): void {
    for (const ds of this.hopNut) ds.fill(-1e9);
  }

  /** Chơi 2 người: cùng bấm A (cách nhau ≤ HOP_THE_CUA giây) khi đứng gần nhau thì hợp thể; đang hợp thể mà cùng bấm Y thì tách ra */
  private thuHopThe(): void {
    if (this.soNguoi === 1) { this.thuHopTheSolo(); return; }
    const h = this.hopThe;
    if (h) {
      // Đang giữ Y cũng tính là đang bấm; phải có ít nhất một người bấm Y mới (sau lúc hợp thể) trong HOP_THE_CUA giây
      const bam = (p: number) => this.t - this.hopNut[p]![3]! <= HOP_THE_CUA;
      const tach = (bam(0) || bam(1)) && (bam(0) || this.giuY[0]) && (bam(1) || this.giuY[1]);
      if (h.solo || !tach) return;
      this.xoaHopNut();
      const C = this.nguoi[h.chu]!;
      this.tachHopThe(false);
      this.chu.push({ id: this.id++, x: C.x, y: C.y - 440, text: '🤝 CÙNG BẤM Y: TÁCH HỢP THỂ!', mau: '#9be7ff', t: 0 });
      return;
    }
    // Cả hai cùng bấm A trong HOP_THE_CUA giây
    if (this.t - Math.min(this.hopNut[0]![0]!, this.hopNut[1]![0]!) > HOP_THE_CUA) return;
    this.xoaHopNut();
    if (this.hopTheHoi > 0) {
      const [m, n] = this.nguoi;
      if (m && n && this.hopTheCho(m, n) && hyp(m.x - n.x, m.y - n.y) <= HOP_THE_GAN) this.chu.push({ id: this.id++, x: (m.x + n.x) / 2, y: (m.y + n.y) / 2 - 300, text: `⏳ CHƯA HỢP THỂ ĐƯỢC: CHỜ ${Math.ceil(this.hopTheHoi)}s`, mau: '#ffd23f', t: 0 });
      return;
    }
    if (this.hopTheDuoc()) this.batDauHopThe();
  }

  /** Chơi 1 người: bấm A và B cùng lúc (cách nhau ≤ HOP_SOLO_CUA giây) thì biến Super Bư */
  private thuHopTheSolo(): void {
    const p = this.nguoi.findIndex((n) => !n.vang);
    const nut = this.hopNutSolo;
    if (p < 0 || !nut || nut[0] === undefined || nut[1] === undefined || Math.abs(nut[0] - nut[1]) > HOP_SOLO_CUA) return;
    this.hopNutSolo = null;
    if (this.hopThe) return;
    const n = this.nguoi[p]!;
    if (this.hopTheHoi > 0) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `⏳ CHƯA HỢP THỂ ĐƯỢC: CHỜ ${Math.ceil(this.hopTheHoi)}s`, mau: '#ffd23f', t: 0 });
      return;
    }
    if (this.hopTheSolo() === p) this.batDauHopThe(p);
    else if (!this.hopTheCho(n, n)) this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `⏳ PHÚT ${HOP_THE_MO_T / 60} MỚI BIẾN SUPER BƯ ĐƯỢC`, mau: '#ffd23f', t: 0 });
  }

  /** Hợp thể: người nhiều máu hơn (bằng nhau thì Mabu) mang thân Super Bư và ra đòn, người kia bị nhập và lái đi lại / bay */
  private batDauHopThe(soloP = -1): void {
    const solo = soloP >= 0;
    const [a, b] = this.nguoi as [NguoiChoi, NguoiChoi];
    const chu = solo ? soloP : a.hp > b.hp ? 0 : b.hp > a.hp ? 1 : a.ki === 0 ? 0 : 1;
    const C = this.nguoi[chu]!;
    const N = this.nguoi[1 - chu]!;
    // Chơi 1 người: hệ số như hợp thể nhưng chỉ tính máu / mana của chính người đó
    const hpMax = Math.round(HOP_THE_GAP * (solo ? C.hp : a.hp + b.hp));
    const manaMax = Math.round(solo ? C.mana : a.mana + b.mana);
    this.conBu = [];
    this.conBuLan = 0;
    this.conBuHoi = 0;
    this.hopThe = { chu, nhap: 1 - chu, solo, con: HOP_THE_T, nvCu: C.nv, truoc: this.nguoi.map((n) => ({ hp: n.hp, mana: n.mana })), hpMax, manaMax };
    const nv = new NhanVat(SUPER_BU);
    nv.lat = C.nv.lat;
    C.nv = nv;
    if (!solo) {
      C.x = (a.x + b.x) / 2;
      C.y = (a.y + b.y) / 2;
    }
    giuTrongMap(C, leNhanVat(1), false, vungCua(C));
    C.hp = hpMax;
    C.mana = manaMax;
    C.hoiChieu = 0.4;
    C.hoiSoc = 0;
    for (const n of solo ? [C] : [C, N]) {
      n.dich = null;
      n.bay = null;
      n.dangDi = false;
      n.cuaCan = false;
    }
    if (!solo) {
      N.x = C.x;
      N.y = C.y;
    }
    this.vet.push({ id: this.id++, x: C.x, y: C.y - 120, t: 0, loai: 'chay', co: 2.4 });
    this.vet.push({ id: this.id++, x: C.x, y: C.y - 60, t: 0, loai: 'bui', co: 2 });
    this.chu.push({ id: this.id++, x: C.x, y: C.y - 780, text: '✨ HỢP THỂ: SUPER BƯ!', mau: '#ff7ac8', t: 0 });
    if (!solo) this.chu.push({ id: this.id++, x: C.x, y: C.y - 720, text: `🕹 ${N.ten}: đi lại / bay · 🎯 ${C.ten}: ra đòn`, mau: '#ffffff', t: 0 });
    this.chu.push({ id: this.id++, x: C.x, y: C.y - 660, text: `👶 ${C.ten}: bấm X để đẻ con Bư (mỗi lần ${CON_BU_SO} con, tối đa ${CON_BU_SO * CON_BU_LAN} con)`, mau: '#ffb3e6', t: 0 });
    this.am.phat('chuong');
    this.rungMan(0.4, 12);
    if (solo) this.rungTayCam(chu, 400, 0.8);
    else {
      this.rungTayCam(0, 400, 0.8);
      this.rungTayCam(1, 400, 0.8);
    }
  }

  /** Máu / mana của từng người khi tách ra: theo tỉ lệ còn lại của Super Bư (bị hạ thì mỗi người còn HOP_THE_CON_MAU máu lúc hợp thể) */
  private chiaHopThe(chet: boolean): { hp: number; mana: number }[] {
    const h = this.hopThe!;
    const C = this.nguoi[h.chu]!;
    const rHp = chet ? HOP_THE_CON_MAU : Math.max(0, C.hp) / Math.max(1, h.hpMax);
    const rMana = Math.max(0, C.mana) / Math.max(1, h.manaMax);
    return h.truoc.map((t) => ({ hp: Math.max(1, Math.round(t.hp * rHp)), mana: Math.round(t.mana * rMana) }));
  }

  /** Hết giờ (hoặc Super Bư bị hạ): tách lại thành Mabu và Zinbu đứng hai bên, chờ HOP_THE_HOI giây mới hợp thể lại */
  private tachHopThe(chet: boolean): void {
    const h = this.hopThe;
    if (!h) return;
    const chia = this.chiaHopThe(chet);
    const C = this.nguoi[h.chu]!;
    const N = this.nguoi[h.nhap]!;
    h.nvCu.lat = C.nv.lat;
    h.nvCu.datNhom(Math.min(C.nv.nhom, h.nvCu.sp.nhomDon.length - 1), this.t);
    C.nv = h.nvCu;
    this.hopThe = null;
    this.conBuChetHet();
    this.hopTheHoi = HOP_THE_HOI;
    this.nguoi.forEach((n, p) => {
      if (h.solo && p !== h.chu) return;
      n.hp = chia[p]!.hp;
      n.mana = chia[p]!.mana;
      n.het = false;
      n.dich = null;
      n.bay = null;
      n.dangDi = false;
      n.thuongLuc = this.tGame;
    });
    C.hoiChieu = 0.4;
    if (!h.solo) {
      N.x = C.x + 90;
      C.x -= 90;
      N.y = C.y;
      N.nv.lat = true;
      C.nv.lat = false;
      for (const n of [C, N]) giuTrongMap(n, leNhanVat(1), false, vungCua(n));
    }
    const xg = h.solo ? C.x : (C.x + N.x) / 2;
    this.vet.push({ id: this.id++, x: xg, y: C.y - 100, t: 0, loai: 'chay', co: 1.8 });
    this.chu.push({ id: this.id++, x: xg, y: C.y - 380, text: chet ? '💥 SUPER BƯ BỊ HẠ: TÁCH RA!' : `💨 TÁCH RA! HỢP THỂ LẠI SAU ${HOP_THE_HOI}s`, mau: chet ? '#ff4d4d' : '#9be7ff', t: 0 });
    this.rungMan(0.25, 8);
  }

  /** Mỗi khung: đếm ngược thời gian hợp thể / thời gian hồi; người bị nhập luôn đứng đúng chỗ Super Bư */
  private capNhatHopThe(dt: number, dung = false): void {
    this.hopTheHoi = Math.max(0, this.hopTheHoi - dt);
    const h = this.hopThe;
    if (!h) return;
    h.con -= dt;
    const C = this.nguoi[h.chu]!;
    if (!h.solo) {
      const N = this.nguoi[h.nhap]!;
      N.x = C.x;
      N.y = C.y;
      N.dich = null;
      N.bay = null;
      N.dangDi = false;
    }
    // Bước vào đường hầm / mê cung bom thì tách hợp thể ngay (cả khi mê cung đang dừng thế giới)
    if (this.quanhMc(C)) {
      this.tachHopThe(false);
      this.chu.push({ id: this.id++, x: C.x, y: C.y - 440, text: '🧨 VÀO ĐƯỜNG HẦM: TÁCH HỢP THỂ!', mau: '#9be7ff', t: 0 });
      return;
    }
    if (dung) return;
    if (h.con <= 0 || C.het) { this.tachHopThe(C.het); return; }
    // Hợp thể chỉ có trên thần điện: ra khỏi thần điện (đi qua cổng, đáp xuống ngoài) thì tự tách luôn; đang bay thì chờ hạ xuống
    if (!this.hopTheMo() && !C.bay && !trongThan(C.x, C.y)) {
      this.tachHopThe(false);
      this.chu.push({ id: this.id++, x: C.x, y: C.y - 440, text: '🏯 RA KHỎI THẦN ĐIỆN: TÁCH HỢP THỂ!', mau: '#9be7ff', t: 0 });
    }
  }

  // ─── Con của Super Bư ───

  /** Con Bư gần (x, y) nhất trong bán kính r (null nếu không có) */
  private conBuGan(x: number, y: number, r: number): ConBu | null {
    let kq: ConBu | null = null, dMin = r * r;
    for (const cb of this.conBu) {
      if (cb.chet !== undefined) continue;
      const dx = cb.x - x, dy = cb.y - y, d2 = dx * dx + dy * dy;
      if (d2 < dMin) { dMin = d2; kq = cb; }
    }
    return kq;
  }

  /** Người ra đòn lúc hợp thể bấm X: Super Bư đẻ CON_BU_SO con quanh mình, tối đa CON_BU_LAN lần mỗi lần hợp thể */
  private deConBu(): void {
    const h = this.hopThe;
    if (!h || this.conBuHoi > 0) return;
    const C = this.nguoi[h.chu]!;
    if (C.het || C.vang) return;
    this.conBuHoi = CON_BU_HOI_DE;
    if (this.conBuLan >= CON_BU_LAN) {
      this.chu.push({ id: this.id++, x: C.x, y: C.y - 480, text: `👶 ĐÃ ĐẺ ĐỦ ${CON_BU_SO * CON_BU_LAN} CON!`, mau: '#ff7ac8', t: 0 });
      return;
    }
    this.conBuLan++;
    const hpMax = Math.max(CON_BU_MAU_SAN, Math.round(h.hpMax * CON_BU_GAP));
    for (let i = 0; i < CON_BU_SO; i++) {
      // Xuất hiện ở chỗ ngẫu nhiên quanh Super Bư
      const goc = Math.random() * Math.PI * 2;
      const r = ngauNhien(CON_BU_BAM_MIN, CON_BU_BAM_MAX);
      const nv = new NhanVat(SUPER_BU);
      nv.lat = C.nv.lat;
      const cb: ConBu = { id: this.id++, x: C.x + Math.cos(goc) * CON_BU_BAM * r, y: C.y + Math.sin(goc) * CON_BU_BAM * r * 0.6, hp: hpMax, hpMax, nv, cho: this.t + 0.5, choChuong: this.t + 1, goc, r, doi: this.t + ngauNhien(CON_BU_DOI[0], CON_BU_DOI[1]), nhay: 0 };
      giuTrongMap(cb, leNhanVat(1), !!C.bay, vungCua(C));
      this.conBu.push(cb);
      this.vet.push({ id: this.id++, x: cb.x, y: cb.y - 80, t: 0, loai: 'chay', co: 0.9 });
      this.vet.push({ id: this.id++, x: cb.x, y: cb.y, t: 0, loai: 'bui' });
    }
    this.chu.push({ id: this.id++, x: C.x, y: C.y - 480, text: `👶 ĐẺ ${CON_BU_SO} CON BƯ! (${this.conBuLan}/${CON_BU_LAN})`, mau: '#ff7ac8', t: 0 });
    this.am.phat('chuong');
    this.rungMan(0.2, 8);
  }

  /** Super Bư tách ra (hết giờ hoặc bị hạ): mọi con Bư còn sống chết theo (ngã rồi mờ dần như bị hạ) */
  private conBuChetHet(): void {
    const song = this.conBu.filter((cb) => cb.chet === undefined);
    if (!song.length) return;
    for (const cb of song) {
      cb.chet = 0;
      cb.nhay = 0;
      cb.nv.nga();
      this.vetGa({ id: this.id++, x: cb.x, y: cb.y - 80, t: 0, loai: 'chay', co: 1 });
      this.vetGa({ id: this.id++, x: cb.x, y: cb.y, t: 0, loai: 'bui' });
    }
    const a = song[0]!;
    this.chuGa({ id: this.id++, x: a.x, y: a.y - 260, text: '💨 CON BƯ BIẾN MẤT THEO SUPER BƯ!', mau: '#ffb3e6', t: 0 });
  }

  /** Con Bư dính sát thương gốc `sat` (né NE_NV, giảm GIAM_NV như Super Bư); hết máu thì chết. Trả true nếu mất máu */
  private conBuNhan(cb: ConBu, sat: number): boolean {
    if (cb.hp <= 0) return false;
    if (Math.random() < NE_NV) {
      this.chuGa({ id: this.id++, x: cb.x, y: cb.y - 200, text: 'NÉ!', mau: '#9be7ff', t: 0 });
      return false;
    }
    const nhan = Math.max(1, Math.round(sat * (1 - GIAM_NV)));
    cb.hp -= nhan;
    cb.nhay = 0.15;
    this.chuGa({ id: this.id++, x: cb.x, y: cb.y - 200, text: `-${nhan}`, mau: '#ff4d4d', t: 0 });
    if (cb.hp <= 0) {
      // Ngã xuống rồi mờ dần (capNhatConBu xoá sau CON_BU_CHET_T), không biến mất ngay
      cb.chet = 0;
      cb.nhay = 0;
      cb.nv.nga();
      this.vetGa({ id: this.id++, x: cb.x, y: cb.y - 80, t: 0, loai: 'chay', co: 1.2 });
      this.vetGa({ id: this.id++, x: cb.x, y: cb.y, t: 0, loai: 'bui' });
      this.chuGa({ id: this.id++, x: cb.x, y: cb.y - 260, text: '💀 CON BƯ BỊ HẠ!', mau: '#ff6b6b', t: 0 });
    }
    return true;
  }

  /** Gà g mổ con Bư đứng sát (khi không có nhân vật nào trong tầm) */
  private conBuBiGaDanh(g: Ga): boolean {
    const cb = this.conBuGan(g.x, g.y, CHAM_GA[g.loai] * (g.to ?? 1));
    if (!cb) return false;
    g.choDanh = this.t + hoiDanhGa(g);
    g.mo = MO_THOI_GIAN;
    if (g.loai === 'boss') g.kieuMo = ((g.kieuMo ?? 0) + 1) % 2;
    g.lat = cb.x < g.x;
    this.conBuNhan(cb, satGa(g));
    return true;
  }

  /** Chùm chưởng của quái (Cell / Frieza) quét qua con Bư nào thì con đó trúng */
  private conBuTrungChum(x0: number, y0: number, vx: number, vy: number, L2: number, rong: number, sat: number): void {
    for (const cb of [...this.conBu]) {
      const py = cb.y - 70;
      const u = Math.max(0, Math.min(1, ((cb.x - x0) * vx + (py - y0) * vy) / L2));
      if (hyp(cb.x - (x0 + vx * u), py - (y0 + vy * u)) > rong) continue;
      this.conBuNhan(cb, sat);
    }
  }

  /** Quái gần nhất con Bư (trong CON_BU_TAM): toạ độ tâm thân + bán kính nửa thân (cộng vào tầm đấm). Gà, Cell, Frieza, bản sao bóng ma Goku */
  private conBuMuc(cb: ConBu): { x: number; y: number; r: number } | null {
    let kq: { x: number; y: number; r: number } | null = null;
    let dMin = CON_BU_TAM * CON_BU_TAM;
    const xet = (x: number, y: number, r: number) => {
      const dx = x - cb.x, dy = y - cb.y, d2 = dx * dx + dy * dy;
      if (d2 < dMin) { dMin = d2; kq = { x, y, r }; }
    };
    for (const g of this.ga) {
      if (g.chet) continue;
      const t = this.tamGa(g);
      xet(t.x, t.y, g.loai === 'boss' ? 90 : 40);
    }
    for (const c of this.cell) {
      if (c.chet) continue;
      const t = this.tamCell(c);
      xet(t.x, t.y, CELL_BK * cellK(c));
    }
    this.fzMoiThan(() => {
      if (this.frieza.chet) return;
      const t = this.tamFz();
      xet(t.x, t.y, FZ_BK * 0.8);
    });
    this.gyMoiThan(() => {
      if (this.ginyu.chet || !this.ginyu.sao) return;
      const t = this.tamGy();
      xet(t.x, t.y, GY_BK * 0.8);
    });
    for (const c of this.conGia) if (c.chet === undefined && !c.nv.laMay) xet(c.x, c.y - GY_SAO_TAM, GY_BK * 0.8);
    return kq;
  }

  /** Mỗi khung: con Bư đi theo Super Bư, thấy quái gần thì đánh (đấm / đá khi sát, bắn chưởng khi xa) */
  private capNhatConBu(dt: number): void {
    this.conBuHoi = Math.max(0, this.conBuHoi - dt);
    const h = this.hopThe;
    if (!h) this.conBuChetHet();
    if (!this.conBu.length) return;
    for (const cb of [...this.conBu]) {
      const nv = cb.nv;
      if (cb.chet !== undefined) {
        // Đã bị hạ: ngã rồi mờ dần, hết CON_BU_CHET_T mới xoá khỏi màn hình
        cb.chet += dt;
        nv.capNhat(dt, false);
        if (cb.chet >= CON_BU_CHET_T) this.conBu = this.conBu.filter((v) => v !== cb);
        continue;
      }
      if (!h) continue;
      const C = this.nguoi[h.chu]!;
      cb.nhay = Math.max(0, cb.nhay - dt);
      let dangDi = false;
      let dC = hyp(C.x - cb.x, C.y - cb.y);
      // Bị bỏ quá xa thì dịch chuyển về cạnh Super Bư
      if (dC > CON_BU_DICH) {
        cb.x = C.x + Math.cos(cb.goc) * CON_BU_BAM * cb.r;
        cb.y = C.y + Math.sin(cb.goc) * CON_BU_BAM * cb.r * 0.6;
        this.vetGa({ id: this.id++, x: cb.x, y: cb.y - 80, t: 0, loai: 'no' });
        dC = hyp(C.x - cb.x, C.y - cb.y);
      }
      if (!nv.khoa) {
        const muc = dC < CON_BU_XA ? this.conBuMuc(cb) : null;
        let tx: number | undefined, ty: number | undefined, toc = CON_BU_TOC;
        if (muc) {
          const dx = muc.x - cb.x, dy = muc.y - cb.y, d = hyp(dx, dy);
          const tamDam = CON_BU_TAM_DAM + muc.r;
          if (d <= tamDam && cb.cho <= this.t) {
            // Sát thì đấm / đá, thỉnh thoảng bắn chưởng sát mặt
            this.conBuRaDon(cb, h.chu, muc, cb.choChuong <= this.t && Math.random() < 0.25);
          } else if (d > CON_BU_TAM_CHUONG + muc.r && cb.choChuong <= this.t && cb.cho <= this.t) {
            this.conBuRaDon(cb, h.chu, muc, true);
          } else if (d > tamDam) { tx = muc.x; ty = muc.y; }
          else if (Math.abs(dx) > 5) nv.lat = dx < 0;
        } else {
          // Đi loanh quanh Super Bư: cứ vài giây chọn chỗ ngẫu nhiên mới quanh Super Bư rồi đi dạo tới; bị bỏ xa thì chạy nhanh để bắt kịp
          if (cb.doi <= this.t) {
            cb.goc += ngauNhien(-1.4, 1.4);
            cb.r = ngauNhien(CON_BU_BAM_MIN, CON_BU_BAM_MAX);
            cb.doi = this.t + ngauNhien(CON_BU_DOI[0], CON_BU_DOI[1]);
          }
          const gx = C.x + Math.cos(cb.goc) * CON_BU_BAM * cb.r, gy = C.y + Math.sin(cb.goc) * CON_BU_BAM * cb.r * 0.6;
          if (hyp(gx - cb.x, gy - cb.y) > 40) {
            tx = gx; ty = gy;
            if (dC > CON_BU_BAM * CON_BU_BAM_MAX * 1.6) toc *= 2.2;
            else if (dC > CON_BU_BAM * CON_BU_BAM_MAX * 1.15) toc *= 1.2;
            else toc *= CON_BU_DAO;
          }
        }
        if (tx !== undefined && ty !== undefined) {
          const dx = tx - cb.x, dy = ty - cb.y, d = hyp(dx, dy);
          if (d > 6) {
            dangDi = true;
            const b = Math.min(d, toc * dt);
            cb.x += (dx / d) * b;
            cb.y += (dy / d) * b;
            if (Math.abs(dy) > Math.abs(dx) * 1.2) nv.huong = dy < 0 ? 'len' : 'xuong';
            else {
              nv.huong = 'ngang';
              if (Math.abs(dx) > d * 0.2) nv.lat = dx < 0;
            }
          }
        }
      }
      const truot = nv.capNhat(dt, dangDi);
      if (truot) cb.x += truot * S_NV * CON_BU_TO;
      giuTrongMap(cb, leNhanVat(1), !!C.bay, vungCua(C));
    }
  }

  /** Con Bư ra đòn vào quái `muc`: animation của Super Bư, đạn thật mang tên người ra đòn (p) nên trúng quái đúng như đòn Super Bư nhưng sát thương × CON_BU_GAP */
  private conBuRaDon(cb: ConBu, p: number, muc: { x: number; y: number }, chuong: boolean): void {
    const nv = cb.nv;
    const C = this.nguoi[p]!;
    nv.lat = muc.x < cb.x;
    nv.huong = 'ngang';
    const ma = chuong && Math.random() < CON_BU_TI_LE_MA;
    const nhom = chuong ? (ma ? NHOM_MAY : 2) : Math.random() < 0.6 ? 0 : 1;
    nv.datNhom(nhom, this.t);
    nv.raDon(this.t);
    cb.cho = this.t + (chuong ? 0.5 : CON_BU_HOI_DON);
    if (chuong) cb.choChuong = this.t + CON_BU_HOI_CHUONG;
    if (this.nvThay(cb.x, cb.y - 120, 300, 150)) this.am.phat(chuong ? 'chuong' : nhom === 1 ? 'da' : 'dam');
    const { dx, dy } = nv.diemBan;
    const k = S_NV * nv.heSoTo * (nv.sp.toBanDo ?? 1) * CON_BU_TO;
    const tay = { x: cb.x + (nv.lat ? -dx : dx) * k, y: cb.y + dy * k - nv.cao * S_NV };
    // Sát thương gốc = CON_BU_GAP × đòn Super Bư (cả phần sức mạnh / đậu thần của người ra đòn); trungGa() / trungCell() / trungGy() / trungFz() sẽ nhân lại suc + cộng satDau.
    // Không kẹp tối thiểu 1: đậu thần nhiều thì số gốc có thể âm, sau khi cộng lại satDau vẫn đúng CON_BU_GAP × đòn Super Bư (kẹp 1 làm con Bư đánh mạnh hơn cả Super Bư)
    const suc = Math.max(0.01, C.suc);
    const sat = (CON_BU_GAP * (this.satNv(p, nhom) * suc + C.satDau) - C.satDau) / suc;
    const T = hyp(muc.x - tay.x, muc.y - tay.y) / (chuong ? TOC_DO_DAN * 0.55 : TOC_DO_DAN);
    this.dan.push({ id: this.id++, p, x0: tay.x, y0: tay.y, x1: muc.x, y1: muc.y, t: 0, T, phu: false, to: chuong, sat, nhom, sb: chuong && !ma, ma, con: true, conId: cb.id });
  }

  /** Vị trí chân + hệ số phóng khi vẽ con Bư (như `nvViTri()`, thu nhỏ CON_BU_TO) */
  conBuViTri(cb: ConBu): { x: number; y: number; k: number } {
    const nv = cb.nv;
    return { x: cb.x, y: cb.y - (nv.cao - nv.nhun) * S_NV, k: S_NV * nv.heSoTo * (nv.sp.toBanDo ?? 1) * CON_BU_TO };
  }

  /** Thanh máu trên đầu con Bư: vị trí và tỉ lệ đầy */
  conBuThanh(cb: ConBu): { x: number; y: number; mau: number } {
    const nv = cb.nv;
    return { x: cb.x, y: cb.y - (nv.cao - nv.nhun) * S_NV - DAU_SB * CON_BU_TO, mau: Math.max(0, Math.min(1, cb.hp / Math.max(1, cb.hpMax))) };
  }

  /** Độ rõ khi vẽ con Bư: bị hạ thì mờ dần */
  conBuRo(cb: ConBu): number {
    return cb.chet === undefined ? 1 : Math.max(0, 1 - cb.chet / CON_BU_CHET_T);
  }

  /** Con Bư vừa trúng đòn thì nháy sáng */
  conBuLoc(cb: ConBu): string | null {
    return cb.nhay > 0 ? MAU_SANG : null;
  }

  private docTayCam(): void {
    const ds = this.dsTayCam;
    ds.length = 0;
    if (typeof navigator !== 'undefined' && navigator.getGamepads) {
      for (const g of navigator.getGamepads()) if (g && g.connected) ds.push(g);
    }
    // Link test: bàn phím laptop thay tay cầm còn thiếu, luôn xếp sau tay cầm thật; đủ 2 tay cầm thật thì không dùng bàn phím
    if (LINK_THU && ds.length < 2) {
      ds.push(this.taoTayCamPhim());
      // Bàn phím đang giữ người chơi 1 mà vừa cắm tay cầm thật: chia lại, tay cầm thật là người chơi 1
      if (ds.length > 1 && this.tayCamGan[0] === PHIM_CHI_SO) this.tayCamGan = [-1, -1];
    }
    const ten = ds.map((g) => g.id.replace(/\s*\(.*$/, '').slice(0, 40) + (g.mapping === 'standard' ? '' : ' [không chuẩn]') + (laNintendo(g) ? ' [đã chỉnh nút]' : ''));
    if (ten.join('|') !== this.tayCamTen.join('|')) this.tayCamTen = ten;
    const cu = (g: Gamepad) => this.nutCu.get(g.index) ?? [];
    // Tay cầm mã Nintendo trên Firefox: đổi 0↔1, 2↔3 để nút theo đúng vị trí kiểu Xbox (A dưới · B phải · X trái · Y trên)
    const doi = (g: Gamepad, i: number) => (i < 4 && laNintendo(g) ? i ^ 1 : i);
    const duoc = (g: Gamepad, i: number) => !!g.buttons[doi(g, i)]?.pressed;
    const moi = (g: Gamepad, i: number) => duoc(g, i) && !cu(g)[doi(g, i)];

    // Nút bất kỳ vừa bấm (hiện ở màn bắt đầu để biết tay cầm lạ gửi nút số mấy)
    for (const g of ds) {
      const i = g.buttons.findIndex((_, k) => moi(g, k));
      if (i >= 0) this.tayCamNut = `nút ${i}${i < 4 ? ` (${'ABXY'[i]})` : ''}`;
    }

    // Nút chung cho cả hai tay cầm: bắt đầu / chơi lại / tạm dừng
    for (const g of ds) {
      if (this.man === 'start' || this.man === 'over') {
        if (this.man === 'start') {
          // Chọn thẻ (trái / phải) chỉ tay cầm 1 (người chơi 1); X / A / B xác nhận thì tay cầm nào cũng được (kể cả màn hướng dẫn)
          if (g.index === ds[0]!.index) {
            const cx = g.axes[0] ?? 0;
            const canMoi = Math.abs(cx) > 0.6 ? Math.sign(cx) : 0;
            const sang = (moi(g, 15) ? 1 : 0) - (moi(g, 14) ? 1 : 0) || (canMoi && canMoi !== this.menuCanCu ? canMoi : 0);
            this.menuCanCu = canMoi;
            if (sang) this.menuChon = Math.max(0, Math.min(THE_CHON.length - 1, this.menuChon + sang));
          }
          // X: đánh dấu thẻ ở màn chọn chế độ · A / Menu: Tiếp / Vào chơi ở màn hướng dẫn · B: xác nhận / quay lại
          if (moi(g, 2)) this.onNutX();
          else if (moi(g, 0) || moi(g, 9)) this.onNutBatDau();
          else if (moi(g, 1)) this.onNutQuay();
        } else {
          // Màn kết thúc: bấm X trước rồi bấm B mới chơi lại, tránh lỡ tay chơi lại ngay
          if (moi(g, 2)) this.choiLaiChoB = true;
          else if (moi(g, 1) && this.choiLaiChoB) { this.choiLaiChoB = false; this.batDau(); }
          else if (moi(g, 3)) this.onDong();
        }
      } else if (moi(g, 9) && ![0, 1, 2, 3].some((i) => duoc(g, i))) this.tamDung('bấm nút Menu (nút 9)');
      else if (this.man === 'pause' && moi(g, 1)) this.tamDung();
      else if (this.man === 'pause') {
        // Màn tạm dừng: chữ thập / cần trái lên-xuống chọn nút, A bấm nút đang chọn; Menu / B tiếp tục chơi
        const cy = g.axes[1] ?? 0;
        const canMoi = Math.abs(cy) > 0.6 ? Math.sign(cy) : 0;
        const xuong = (moi(g, 13) ? 1 : 0) - (moi(g, 12) ? 1 : 0) || (canMoi && canMoi !== this.menuCanCu ? canMoi : 0);
        this.menuCanCu = canMoi;
        if (xuong) this.menuTamDung = Math.max(0, Math.min(1, this.menuTamDung + xuong));
        if (moi(g, 0)) this.onNutTamDung();
      }
      else if (moi(g, 8) && ds.length === 1 && this.man === 'play') this.doiTayCam();
    }

    // Tay cầm nào điều khiển nhân vật nào: giữ cố định theo chỉ số tay cầm, tay cầm 1 rút ra thì tay cầm 2 vẫn là Zinbu
    const gan: (Gamepad | undefined)[] = [undefined, undefined];
    const coMat = (i: number) => ds.find((g) => g.index === i);
    if (ds.length >= 2 && this.soNguoi === 2) {
      for (const p of [0, 1]) {
        if (!coMat(this.tayCamGan[p]) || this.tayCamGan[p] === this.tayCamGan[1 - p] && p === 1) this.tayCamGan[p] = -1;
      }
      for (const p of [0, 1]) {
        if (this.tayCamGan[p] < 0) this.tayCamGan[p] = ds.find((g) => g.index !== this.tayCamGan[1 - p])?.index ?? -1;
        gan[p] = coMat(this.tayCamGan[p]);
      }
    } else if (ds.length) {
      // Chơi 2 người mà một người chết hẳn (vang): tay cầm chuyển hẳn về người còn lại, giữ tay cầm vốn của người đó
      // (nhờ vậy bấm A + B biến Super Bư như chơi 1 người, thuHopTheSolo())
      if (this.nguoi[this.tayCam]?.vang) {
        const song = this.nguoi.findIndex((n) => !n.vang);
        if (song >= 0) this.tayCam = song;
      }
      const dau = coMat(this.tayCamGan[this.tayCam]) ?? ds[0];
      this.tayCamGan = [-1, -1];
      this.tayCamGan[this.tayCam] = dau.index;
      gan[this.tayCam] = dau;
    }
    // Tay cầm bị rút / mất kết nối giữa trận thì không tạm dừng: nhân vật đó chỉ đứng yên tới khi cắm lại
    this.dangGan = gan.map((g) => g?.index ?? -1);
    for (const p of [0, 1]) {
      const n = this.nguoi[p];
      const g = gan[p];
      this.giuY[p] = false;
      if (this.man !== 'play' || !g) {
        if (n.cuaCan) n.dich = null;
        n.cuaCan = false;
        // Đảo Sinh Tồn: không có tay cầm thì máy đánh thay
        this.stNhap[p] = null;
        continue;
      }
      // Đảo Sinh Tồn (góc nhìn thứ nhất): cần trái tiến / lùi / bước ngang · cần phải xoay người, ngước / cúi · chữ thập tiến / lùi, trái / phải xoay người · A bắn (giữ, tự ngắm) / nhảy dù · X búa · Y đổi súng (giữ rồi thả: ném lựu đạn) · B lên / xuống xe hoặc hộp y tế
      if (this.st) {
        const can = this.canGat(g, 0, 1);
        const ngam = g.mapping === 'standard' ? this.canGat(g, 2, 3, 0.2) : { x: 0, y: 0, m: 0 };
        const dx = (duoc(g, 15) ? 1 : 0) - (duoc(g, 14) ? 1 : 0), dy = (duoc(g, 13) ? 1 : 0) - (duoc(g, 12) ? 1 : 0);
        const cu = this.stNhap[p];
        this.stNhap[p] = {
          x: can.x, y: can.y || dy, quay: ngam.x || dx, nguoc: Math.abs(ngam.y) > 0.35 ? -ngam.y : 0, ban: duoc(g, 0),
          a: moi(g, 0) || !!cu?.a, bua: moi(g, 2) || !!cu?.bua, y2: duoc(g, 3), b: moi(g, 1) || !!cu?.b,
        };
        n.dich = null;
        n.cuaCan = false;
        continue;
      }
      // Đua rồng: chữ thập / cần trái lái (lên tăng tốc, xuống giảm tốc, trái / phải đổi luồng), A vật phẩm, X / Y / B skill 1 / 2 / 3
      if (this.dua) {
        // Bảng hướng dẫn trước khi đua: chỉ đọc nút A (sẵn sàng)
        if (this.dua.pha === 'huongDan') {
          if (moi(g, 0)) this.duaSan[p] = true;
          n.dich = null;
          n.cuaCan = false;
          continue;
        }
        const can = this.canGat(g, 0, 1);
        this.duaNhap[p] = {
          x: can.x, y: can.y, dx: (duoc(g, 15) ? 1 : 0) - (duoc(g, 14) ? 1 : 0), dy: (duoc(g, 13) ? 1 : 0) - (duoc(g, 12) ? 1 : 0),
          a: moi(g, 0) || !!this.duaNhap[p]?.a, xBam: moi(g, 2) || !!this.duaNhap[p]?.xBam, yBam: moi(g, 3) || !!this.duaNhap[p]?.yBam, b: moi(g, 1) || !!this.duaNhap[p]?.b,
        };
        n.dich = null;
        n.cuaCan = false;
        continue;
      }
      // Đang nhập vào tượng rồng chờ đồng đội: B thoát ra, Y phá vỡ tượng mà ra
      if (this.nhapRong[p]! >= 0) {
        if (moi(g, 1)) this.thoatTuong(p);
        else if (moi(g, 3)) this.phaTuong(p);
        n.dich = null;
        n.cuaCan = false;
        continue;
      }
      // Đầu ván chọn lục địa: phi công lái, A hạ cánh, không ra đòn (chỉ có 1 tay cầm thì luôn là phi công)
      if (this.chonDat) {
        const pl = this.mayBay.ngoi[0] ?? p;
        if (p === pl || ds.length === 1) {
          this.dieuKhienDi(pl, g);
          if (moi(g, 0)) this.haCanh();
        }
        continue;
      }
      // Bị Frieza trắng / đỏ điểm huyệt: không đi / bay / ra đòn / hợp thể (lúc hợp thể cả người lái lẫn người ra đòn)
      if (this.biHuyet(p)) {
        n.dich = null;
        n.cuaCan = false;
        continue;
      }
      // Nút đánh vừa bấm (A / B / X / Y): hai người cùng bấm A khi đứng gần nhau thì hợp thể Super Bư, đang hợp thể cùng bấm Y thì tách (thuHopThe)
      for (let i = 0; i < 4; i++) if (moi(g, i)) this.hopNut[p]![i] = this.t;
      this.giuY[p] = duoc(g, 3);
      // Chơi 1 người: nhớ lúc bấm A (0) / B (1) để bấm A + B thì biến Super Bư (thuHopTheSolo)
      if (this.soNguoi === 1 && !this.hopThe && (moi(g, 0) || moi(g, 1))) {
        const s2 = this.hopNutSolo ?? [undefined, undefined];
        if (moi(g, 0)) s2[0] = this.t;
        if (moi(g, 1)) s2[1] = this.t;
        this.hopNutSolo = s2;
      }
      // Bấm A + B để biến Super Bư: xét trước khi ra đòn (không thì B biến mây / socola luôn, đang là mây thì không hợp thể được);
      // vừa bấm B thì chờ HOP_SOLO_DOI xem có bấm A không rồi mới ra chiêu riêng
      if (this.soNguoi === 1 && this.hopTheHoi <= 0 && this.hopTheSolo() === p) {
        this.thuHopTheSolo();
        if (this.hopThe) continue;
        if (duoc(g, 1) && this.t - (this.hopNutSolo?.[1] ?? -1e9) < HOP_SOLO_DOI) continue;
      }
      // Đang hợp thể: người bị nhập chỉ đi lại / bay (điều khiển thân Super Bư), người mang thân chỉ ra đòn
      const h = this.hopThe;
      const diDuoc = !h || h.solo || p === h.nhap;
      const danhDuoc = !h || p === h.chu;
      if (diDuoc) this.dieuKhienDi(h ? h.chu : p, g);
      // Cần phải chỉ đọc ở tay cầm chuẩn (trục 2, 3), gạt mạnh mới tính (cần trôi nhẹ không tự ra chiêu); tay cầm không chuẩn
      // thường báo cò LT / RT ở trục 2 / 5 (nằm yên = -1) nên bỏ qua, dùng B / R3
      const phai = g.mapping === 'standard' ? this.canGat(g, 2, 3, VUNG_CAN_PHAI) : { m: 0 };
      if (!danhDuoc) continue;
      // Mê cung bom: A / X ném bom (giữ càng lâu ném càng xa, loại bom tự chọn), B / Y cứu đồng đội (đồ tự chọn)
      if (this.oMeCung(p)) { this.mcTayCam(p, (i) => moi(g, i), (i) => duoc(g, i)); continue; }
      // Người ra đòn lúc hợp thể (Super Bư): A đấm hoặc đá ngẫu nhiên · X đẻ con Bư · Y chưởng · B bóng ma
      if (h && p === h.chu) {
        if (moi(g, 2)) this.deConBu();
        const nhomSb = duoc(g, 1) ? NHOM_MAY : duoc(g, 3) ? 2 : duoc(g, 0) ? this.sbDamDa(p) : phai.m > 0 || duoc(g, 11) ? NHOM_MAY : -1;
        if (nhomSb >= 0) this.dungChieu(p, nhomSb);
        continue;
      }
      // Ra đòn: giữ nút thì đánh liên tục theo thời gian hồi chiêu. A đấm · X đá · Y chưởng · B: chiêu riêng.
      // Nút A / B / X / Y luôn được ưu tiên; cần phải / R3 (chiêu riêng) chỉ tính khi không bấm nút nào
      if (this.choNha[p]) {
        if (duoc(g, 1) || duoc(g, 3)) continue;
        this.choNha[p] = false;
      }
      const nhom = duoc(g, 1) ? NHOM_MAY : duoc(g, 3) ? 2 : duoc(g, 2) ? 1 : duoc(g, 0) ? 0 : phai.m > 0 || duoc(g, 11) ? NHOM_MAY : -1;
      if (nhom >= 0) this.dungChieu(p, nhom);
    }
    if (this.man === 'play') this.thuHopThe();
    // Lưu trạng thái nút ở khung này để lần sau biết nút nào mới bấm
    const luu = new Map<number, boolean[]>();
    for (const g of ds) luu.set(g.index, g.buttons.map((b, i) => b.pressed || (i === 6 || i === 7) && b.value > 0.5));
    this.nutCu = luu;
  }

  /** Tay cầm g điều khiển đi lại / bay của nhân vật p (khi hợp thể: người bị nhập lái thân Super Bư) */
  private dieuKhienDi(p: number, g: Gamepad): void {
    const n = this.nguoi[p];
    const duoc = (i: number) => !!g.buttons[i]?.pressed;
    // Chữ thập: chạy. Cần trái: bay (gạt hướng nào bay hướng đó)
    const dx = (duoc(15) ? 1 : 0) - (duoc(14) ? 1 : 0);
    const dy = (duoc(13) ? 1 : 0) - (duoc(12) ? 1 : 0);
    // Mê cung bom: chữ thập / cần trái chỉ chọn 1 trong 4 hướng (không chéo, không bay), giữ thì đi tiếp từng ô
    if (this.oMeCung(p)) {
      const s = this.mc.nv[p]!;
      if (n.het) { s.di = null; return; }
      let hx = dx, hy = dy;
      if (!hx && !hy) {
        const can = this.canGat(g, 0, 1);
        if (can.m > 0) { if (Math.abs(can.x) >= Math.abs(can.y)) hx = Math.sign(can.x); else hy = Math.sign(can.y); }
      }
      // Bấm chéo: giữ trục đang đi (nếu còn bấm), không thì ưu tiên ngang
      if (hx && hy) { if (s.di?.y && s.di.y === hy) hx = 0; else hy = 0; }
      // Vừa bấm hướng mới (hướng nào cũng vậy): nhảy ngay một ô ở khung kế tiếp
      if ((hx || hy) && (!s.di || s.di.x !== hx || s.di.y !== hy)) s.diT0 = this.t;
      s.di = hx || hy ? { x: hx, y: hy } : null;
      if (s.di) n.nhin = { x: hx, y: hy };
      n.dich = null;
      n.cuaCan = false;
      return;
    }
    const bay = this.canGat(g, 0, 1, VUNG_BAY_CAN);
    // Cần trái gạt nhẹ (chưa tới ngưỡng bay) thì chạy theo hướng gạt; chữ thập vẫn ưu tiên
    const canNhe = this.canGat(g, 0, 1);
    const chay = dx || dy ? { x: dx, y: dy, m: hyp(dx, dy) } : canNhe;
    // Hướng nhìn theo hướng đang bay / chạy; không có điều khiển nào thì giữ nguyên
    const huong = bay.m > 0 ? bay : chay;
    if (huong.m > 0) n.nhin = { x: huong.x / huong.m, y: huong.y / huong.m };

    if (bay.m > 0) {
      // Gạt cần trái: bay một đoạn theo hướng gạt; đang khoá bay hoặc hết mana thì chỉ chạy
      this.datDichThe(p, n.x + (bay.x / bay.m) * BAY_CAN, n.y + (bay.y / bay.m) * BAY_CAN);
      n.cuaCan = true;
    } else if (chay.m > 0) {
      this.datDichThe(p, n.x + (chay.x / chay.m) * 200, n.y + (chay.y / chay.m) * 200);
      n.cuaCan = true;
    } else if (n.cuaCan) {
      n.dich = null;
      n.cuaCan = false;
    }
  }

  // Cần analog có vùng chết; trả hướng (đã co giãn) và độ lớn m (0 = đang nằm yên)
  private canGat(g: Gamepad, ax: number, ay: number, vung = VUNG_CHET_CAN): { x: number; y: number; m: number } {
    const x = g.axes[ax] ?? 0;
    const y = g.axes[ay] ?? 0;
    const m = hyp(x, y);
    return m < vung ? { x: 0, y: 0, m: 0 } : { x, y, m };
  }

  /** Rung tay cầm của nhân vật p (bị đánh / gục); bỏ qua nếu tay cầm không hỗ trợ, không đè nhau */
  private rungTayCam(p: number, ms: number, manh: number): void {
    if (p < 0 || this.t < this.rungLan[p]) return;
    const g = this.dangGan[p] >= 0 ? navigator.getGamepads?.()[this.dangGan[p]] : null;
    const rungDc = (g as any)?.vibrationActuator;
    if (!rungDc?.playEffect) return;
    this.rungLan[p] = this.t + ms / 1000;
    rungDc.playEffect('dual-rumble', { duration: ms, strongMagnitude: manh, weakMagnitude: manh * 0.7 }).catch(() => {});
  }

  /** Nhân vật p gục / chết: rung mạnh RUNG_CHET_MS rồi 2 nhịp ngắn (dứt khoát hơn rung bị đánh); đè lên rung đang chạy */
  private rungChet(p: number): void {
    const g = p >= 0 && this.dangGan[p] >= 0 ? navigator.getGamepads?.()[this.dangGan[p]] : null;
    const rungDc = (g as any)?.vibrationActuator;
    if (!rungDc?.playEffect) return;
    this.rungLan[p] = this.t + 1.6;
    const choi = (ms: number, manh: number) => rungDc.playEffect('dual-rumble', { duration: ms, strongMagnitude: manh, weakMagnitude: manh }).catch(() => {});
    Promise.resolve(rungDc.reset?.()).catch(() => {}).finally(() => {
      choi(RUNG_CHET_MS, 1);
      setTimeout(() => choi(150, 0.8), RUNG_CHET_MS + 150);
      setTimeout(() => choi(150, 0.6), RUNG_CHET_MS + 450);
    });
  }

  private doiTayCam(): void {
    if (this.soNguoi < 2) return;
    this.nguoi[this.tayCam].dich = null;
    this.nguoi[this.tayCam].cuaCan = false;
    this.tayCam = 1 - this.tayCam;
  }

  // Dùng thẳng nhóm đòn k (chọn chiêu và ra đòn cùng lúc, tự ngắm); chiêu đang hồi / khoá thì bỏ qua
  /** Super Bư giữ A: mỗi lần ra đòn mới chọn ngẫu nhiên đấm (0) hoặc đá (1); giữ nguyên lựa chọn cho tới khi đòn đó ra xong (hết hồi chiêu) */
  private sbDamDa(p: number): number {
    const n = this.nguoi[p];
    if (n.hoiChieu > 0 && (n.nv.nhom === 0 || n.nv.nhom === 1)) return n.nv.nhom;
    return Math.random() < 0.5 ? 0 : 1;
  }

  private dungChieu(p: number, k: number): void {
    const n = this.nguoi[p];
    if (n.het || n.may.dang || this.trongCau(p) || this.trongPt(p) || this.oMeCung(p) || this.biDung(p)) return;
    // Trên máy bay không đấm / đá / biến mây (chỉ bắn chưởng / socola, máy bay nổ)
    if (this.trongMb(p) && (k < 2 || (k === NHOM_MAY && !!n.nv.sp.nhomDon[k]?.may))) return;
    // Chiêu riêng (mây / socola) hết mana hoặc đang hồi thì dùng chiêu kế tiếp còn dùng được: chưởng → đá
    if (k === NHOM_MAY && this.hetMana(p, k)) k = [2, 1].find((j) => !this.hetMana(p, j)) ?? 1;
    if (this.hetMana(p, k) || n.nv.sp.nhomDon.length <= k) return;
    if (n.nv.nhom !== k) n.nv.datNhom(k, this.t);
    const m = this.diemHuong(p);
    this.ban(p, kepX(m.x), kepY(m.y));
  }

  // Tay cầm: đánh theo hướng đang quay mặt (hướng chạy / bay gần nhất). Có gà trong tầm và trong góc ~45° phía trước thì đòn trúng con gần nhất đó, không thì đánh thẳng về phía trước
  private diemHuong(p: number): { x: number; y: number } {
    const n = this.nguoi[p];
    const len = hyp(n.nhin.x, n.nhin.y) || 1;
    const ux = n.nhin.x / len;
    const uy = n.nhin.y / len;
    const nhomSoc = n.nv.nhom === NHOM_MAY && !n.nv.sp.nhomDon[NHOM_MAY]?.may;
    const sbChuong = n.nv.nhom === 2 && this.hopThe?.chu === p;
    const tam = nhomSoc ? TAM_SOCOLA : n.nv.nhom === 2 ? 800 * (sbChuong ? SB_TAM_GAP : 1) : n.nv.nhom === 1 ? 480 : 380;
    // Nhắm tâm thân quái gần nhất phía trước (gà, Cell, Frieza): không nhắm thì chưởng bắn từ tay (Super Bư tay rất cao) bay thẳng phía trước, lướt qua đầu / dưới chân quái to
    let tot: { x: number; y: number } | null = null;
    let dm = tam;
    const xet = (t: { x: number; y: number }, bk: number) => {
      const dx = t.x - n.x;
      const dy = t.y - n.y;
      const d = hyp(dx, dy) - bk;
      if (d >= dm || (dx * ux + dy * uy) / (hyp(dx, dy) || 1) < 0.7) return;
      dm = d;
      tot = t;
    };
    for (const g of this.ga) if (!g.chet) xet(this.tamGa(g), g.loai === 'boss' ? 125 : 0);
    for (const c of this.cell) {
      if (c.chet || Math.abs(c.x - n.x) > tam + 600 || Math.abs(c.y - n.y) > tam + 600) continue;
      xet(this.tamCell(c), CELL_BK * cellK(c));
    }
    this.fzMoiThan(() => { if (!this.frieza.chet) xet(this.tamFz(), FZ_BK); });
    if (tot) return tot;
    const xa = nhomSoc ? 500 : n.nv.nhom === 2 ? 600 * (this.hopThe?.chu === p ? SB_TAM_GAP : 1) : 250;
    return { x: n.x + ux * xa, y: n.y + uy * xa - 60 };
  }

  // Chỉ xa thì bay theo vòng cung, gần thì chạy
  /** Bay được khi không bị khoá và còn đủ thể lực */
  coTheBay(n: NguoiChoi): boolean {
    // Mê cung bom và đường hầm: không bay (không bay qua tường mê cung)
    return n.bayKhoa <= 0 && n.mana >= MANA_TOI_THIEU && !this.quanhMc(n);
  }

  /** Mana hiện có (số hiển thị giữa bình mana) */
  manaNv(p: number): number {
    return Math.floor(this.nguoi[p].mana);
  }

  /** 0..1: độ đầy của bình mana (so với max(MANA_TOI_DA, mana hiện có)) */
  nlBay(p: number): number {
    const day = this.hopThe?.chu === p ? this.hopThe.manaMax : MANA_TOI_DA;
    return Math.min(1, this.nguoi[p].mana / Math.max(day, this.nguoi[p].mana));
  }

  private datDichThe(p: number, x: number, y: number): void {
    const n = this.nguoi[p];
    if (this.biDung(p)) return;
    // Trên máy bay: chỉ phi công (người lên trước) lái, điều khiển di chuyển bình thường đặt điểm đến của máy bay; hành khách không lái được
    if (this.trongMb(p)) {
      const m = this.mayBay;
      // Người ngồi được vẽ cao hơn máy bay MB_NANG: cộng lại, không thì chữ thập (đích chỉ cách 200) xuống / ngang đều thành bay lên
      if (m.ngoi[0] === p && m.pha === 'bay') n.dich = { x, y: kep(y + MB_NANG * m.z, TG.y0 + MB_LE, TG.y1 - MB_LE) };
      return;
    }
    if (n.nv.khoa || n.bay || n.het || this.trongCau(p)) return;
    const o = this.nguoi[1 - p];
    const le = leNhanVat(n.nv.heSoTo);
    // Dây buộc chỉ áp khi người kia có mặt (chơi 1 người thì không bị giữ quanh nhân vật vắng mặt)
    let dich = o.vang || this.khongDayMc() ? { x, y } : {
      x: kep(x, o.x - MAX_DX, o.x + MAX_DX),
      y: kep(y, o.y - MAX_DY, o.y + MAX_DY),
    };
    giuTrongMap(dich, le, false, vungCua(n));
    let d = hyp(dich.x - n.x, dich.y - n.y);
    if (d > BAY_TOI_DA) {
      // Chỉ xa hơn tầm bay tối đa thì bay tới mép tầm theo hướng điều khiển
      dich = { x: n.x + ((dich.x - n.x) / d) * BAY_TOI_DA, y: n.y + ((dich.y - n.y) / d) * BAY_TOI_DA };
      d = BAY_TOI_DA;
    }
    // Dạng mây không bay, chỉ trôi tới nơi; đang khoá hoặc hết thể lực thì chỉ chạy bộ
    if (d <= BAY_KHI_XA || n.may.dang || !this.coTheBay(n)) {
      n.dich = dich;
      return;
    }
    // Thể lực không đủ bay hết quãng thì bay ngắn lại đúng bằng quãng thể lực cho phép
    const toiDa = (n.mana / MANA_BAY) * TOC_DO_BAY;
    if (d > toiDa) {
      dich = { x: n.x + ((dich.x - n.x) / d) * toiDa, y: n.y + ((dich.y - n.y) / d) * toiDa };
      d = toiDa;
    }
    n.dich = null;
    n.nv.lat = dich.x < n.x;
    n.bay = { x0: n.x, y0: n.y, x1: dich.x, y1: dich.y, t: 0, T: d / TOC_DO_BAY };
  }

  private gocView() {
    return { x: this.W / 2 - this.camX * this.camZ, y: TAM_VIEW_Y - this.camY * this.camZ };
  }

  // ─── Hỗ trợ vẽ ───

  // Camera đã kẹp trong map: gốc toạ độ thế giới trên màn hình (cộng rung khi nổ / trúng đòn) và mức zoom
  gocCamera(): { x: number; y: number; k: number } {
    const o = this.gocView();
    const rx = this.rung > 0 ? ngauNhien(-this.rungBien, this.rungBien) : 0;
    return { x: o.x + rx, y: o.y, k: this.camZ };
  }

  // Thanh máu trên đầu nhân vật (toạ độ thế giới của điểm giữa thanh)
  thanhTrenDau(p: number): { x: number; y: number } {
    const n = this.nguoi[p];
    const dau = this.hopThe?.chu === p ? DAU_SB : DAU_NV[n.ki] ?? 170;
    return { x: n.x, y: this.nvChanY(p) - (n.nv.cao - n.nv.nhun) * S_NV - dau * this.toMc[p]! };
  }

  // Thanh máu trên đầu gà tướng (to hơn của nhân vật vì gà tướng cao gấp nhiều lần)
  thanhTuong(g: Ga): { x: number; y: number } {
    // Gà mẹ đang bay (g.h) thì thanh máu nâng theo, vẫn nằm trên đầu
    return { x: g.x, y: g.y - 155 * (g.to ?? 1) - g.h * EP_GA };
  }

  hpNv(p: number): number {
    return Math.max(0, Math.ceil(this.nguoi[p].hp));
  }

  /** Hệ số to của sprite nhân vật trên map (Super Bư to sẵn, mê cung bom to thêm) */
  private toNv(p: number): number {
    const n = this.nguoi[p];
    const tm = this.toMc[p] ?? 1;
    // Zinbu (sprite nhỏ) to thêm MC_TO_ZINBU trong mê cung, tăng dần cùng toMc
    const zb = n.ki === 1 && this.hopThe?.chu !== p ? 1 + (MC_TO_ZINBU - 1) * Math.max(0, (tm - 1) / (MC_TO_NV - 1)) : 1;
    return (n.nv.sp.toBanDo ?? 1) * tm * zb;
  }

  /** Trong mê cung bom chỉ có 1 mạng: không tính máu (thanh / bình máu đầy, chữ "1 mạng") */
  motMang(p: number): boolean {
    return this.oMeCung(p) && !this.nguoi[p].het;
  }

  mauNv(p: number): number {
    if (this.motMang(p)) return 1;
    const day = this.hopThe?.chu === p ? this.hopThe.hpMax : this.nguoi[p].hpMax;
    return Math.min(1, Math.max(0, this.nguoi[p].hp) / Math.max(day, this.nguoi[p].hp));
  }


  // Vị trí điểm neo (chân) của sprite nhân vật trên map và hệ số phóng
  nvViTri(p: number): { x: number; y: number; k: number } {
    const n = this.nguoi[p];
    return { x: n.x, y: this.nvChanY(p) - (n.nv.cao - n.nv.nhun) * S_NV, k: S_NV * n.nv.heSoTo * this.toNv(p) };
  }

  /** Chỗ chân nhân vật khi vẽ: trong mê cung / đường hầm hạ xuống dần tới MC_HA_Y (theo độ to toMc) cho người nằm gọn trong ô */
  nvChanY(p: number): number {
    return this.nguoi[p].y + MC_HA_Y * Math.max(0, (this.toMc[p]! - 1) / (MC_TO_NV - 1));
  }

  // Bảng chiêu của gà mẹ (thanh đen phía trên): 0 Mổ + đá · 1 Lao · 2 Bay · 3 Đen · 4 Vàng · 5 Đỏ · 6 Gọi gà con.
  // tien 0..1 là vòng tiến độ (hồi chiêu, hoặc thời gian còn lại khi màu đang chạy); không bấm được, chỉ để xem
  bangTuong(): { k: number; x: number; y: number; dung: boolean; tien: number; op: number }[] {
    const g = this.tuongBang;
    return [0, 1, 2, 3, 4, 5, 6].map((k) => {
      let dung = false;
      let tien = 0;
      let san = false;
      let co = true;
      if (g) {
        if (k === 0) { dung = !g.chieu; tien = 1; san = true; }
        else if (k <= 2) {
          const loai = k === 1 ? 'lao' : 'bay';
          const hoi = (k === 1 ? g.hoiLao : g.hoiBay) ?? 0;
          co = k === 1 ? duocLao(g) : duocBay(g);
          dung = g.chieu?.loai === loai;
          tien = 1 - hoi / (k === 1 ? hoiLaoCua(g) : hoiBayCua(g));
          san = hoi <= 0;
        } else if (k === 6) {
          // Gọi gà con: sẵn sàng khi hết hồi (chỉ dùng khi máu dưới GOI_MAU)
          dung = (g.dangGoi ?? 0) > 0;
          tien = 1 - (g.hoiGoi ?? 0) / GOI_HOI;
          san = (g.hoiGoi ?? 0) <= 0;
        } else {
          const m = MAU_TUONG[k - 3];
          const ds = dsMauCua(g);
          co = ds.includes(m);
          dung = g.mau === m;
          if (dung) tien = (g.conMau ?? 0) / MAU_KEO_DAI;
          else if (co && ds[(g.luotMau ?? 0) % ds.length] === m) tien = 1 - (g.hoiMau ?? 0) / chuKyMau(g, ds);
          san = dung || tien > 0;
        }
      }
      return { k, x: this.GIUA + (k - 3) * 44, y: -BAR / 2, dung, tien: kep(tien, 0, 1), op: !g ? 0.15 : !co ? 0.1 : dung ? 1 : san ? 0.55 : 0.25 };
    });
  }

  // Bộ lọc màu của gà: nháy sáng khi trúng đòn, báo hiệu trước khi lao / bay, đổi màu đen / vàng / đỏ
  locGa(g: Ga): string | null {
    if (g.loai === 'boss') {
      if ((g.socola ?? 0) > 0) return LOC_SOCOLA;
      if (g.chet) return null;
      const c = g.chieu;
      if (c && c.pha !== 'nghi') {
        // Báo hiệu: nháy trắng xen màu chiêu sắp dùng · đang Lao cam · đang Bay xanh lá
        if (c.pha === 'bao' && Math.floor(c.t * 14) % 2 === 0) return LOC_BAO;
        return c.loai === 'bay' ? LOC_BAY : LOC_LAO;
      }
      if (g.mau === 'den') return LOC_DEN;
      if (g.mau === 'vang') return LOC_VANG;
      if (g.mau === 'do') return LOC_DO;
      if ((g.the ?? 0) > 0) return LOC_THE;
      if ((g.tron ?? 0) > 0) return LOC_TRON;
      if ((g.soHo ?? 0) > 0) return LOC_SO_HO;
      return g.nhay > 0 ? MAU_SANG : null;
    }
    if ((g.socola ?? 0) > 0) return g.hong ? LOC_SOCOLA_HONG : LOC_SOCOLA;
    return g.nhay > 0 ? MAU_SANG : null;
  }

  /** Màu thanh máu: gà mẹ gốc vàng, gà mẹ phụ theo màu riêng của kiểu, còn lại đỏ */
  mauThanh(g: Ga): string {
    return g.goc ? '#ffd23f' : laMePhu(g) && g.kieuPhu !== undefined ? MAU_PHU[g.kieuPhu] : '#ff4d4d';
  }

  // Nhóm đòn hiện biểu tượng dưới chân, theo thứ tự: Đấm → Chiêu đặc biệt → Đá → (Mabu) Mây
  dsBieuTuong(p: number): number[] {
    // Mê cung bom: 3 nút bom (0 lửa · 1 nước · 2 nổ, từ dưới lên) thay cho chiêu, trên cùng thêm 2 ô kho: 3 kim châm · 4 xô nước (chỉ để xem số còn lại)
    if (this.oMeCung(p)) return [0, 1, 2, 3, 4];
    return this.nguoi[p].nv.sp.nhomDon.length > NHOM_MAY ? [0, 2, 1, NHOM_MAY] : [0, 2, 1];
  }

  private viTriTay(p: number) {
    const n = this.nguoi[p];
    const { dx, dy } = n.nv.diemBan;
    const to = this.toNv(p);
    return { x: n.x + (n.nv.lat ? -dx : dx) * S_NV * to, y: n.y + (dy * to - n.nv.cao) * S_NV };
  }

  tamGa(g: Ga) {
    return { x: g.x, y: g.y - (CHAN_GA * tlGa(g) * S_GA + g.h) * EP_GA };
  }

  // Hình dạng vẽ của gà: vị trí chân, hệ số phóng ngang / dọc (dọc bị ép dẹt EP_GA), độ dời dy lên tâm thân và góc xoay (độ) quanh tâm thân
  // (mổ, đá, ngã, chúi khi Lao); sprite vẽ lùi xuống tới chân.
  gaHinh(g: Ga): { x: number; y: number; kx: number; ky: number; dy: number; xoay: number } {
    const k = S_GA * tlGa(g);
    let xoay = g.chet && g.loai !== 'boss' ? g.tChet * 540 : 0;
    const bay = g.h / (S_GA * tlGa(g));
    let nang = 0;
    // Mổ: gật mạnh về phía trước; gà tướng đá thì ngửa người và nhảy lên
    if (!g.chet && (g.mo ?? 0) > 0) {
      const k = Math.sin((1 - (g.mo ?? 0) / MO_THOI_GIAN) * Math.PI);
      const dau = g.lat ? -1 : 1;
      if (g.loai === 'boss' && g.kieuMo === 1) {
        xoay -= dau * 16 * k;
        nang = 22 * k;
      } else xoay += dau * 30 * k;
    }
    // Chiêu Lao: chúi người về phía trước
    if (g.chieu && g.chieu.loai === 'lao' && g.chieu.pha === 'chay') xoay += (g.lat ? -1 : 1) * 14;
    return { x: g.x, y: g.y, kx: k, ky: k * EP_GA, dy: -CHAN_GA - bay - nang, xoay };
  }

  gaSprite(g: Ga): KhungSprite {
    return MAU_GA[g.loai];
  }

  gaKhung(g: Ga): number {
    if (g.chet) return KHUNG_CHET;
    if ((g.socola ?? 0) > 0) return KHUNG_DUNG[0];
    if (g.loai === 'flyer' || (g.chieu?.loai === 'bay' && g.chieu.pha !== 'nghi')) return KHUNG_BAY[Math.floor(g.phase * 14) % KHUNG_BAY.length];
    const nhip = g.loai === 'boss' ? 0.5 : 1;
    if (g.vx || g.vy) return KHUNG_CHAY[Math.floor(g.phase * 10 * nhip) % KHUNG_CHAY.length];
    return KHUNG_DUNG[Math.floor(g.phase * 3 * nhip) % KHUNG_DUNG.length];
  }

  // Thanh máu gà tướng
  maxHpTuong(g: Ga): number {
    return Math.max(hpToiDa(g), g.hp);
  }

  danHienTai(d: Dan) {
    const k = Math.min(1, d.t / d.T);
    const k0 = Math.max(0, k - 0.12);
    return {
      x: d.x0 + (d.x1 - d.x0) * k, y: d.y0 + (d.y1 - d.y0) * k,
      xs: d.x0 + (d.x1 - d.x0) * k0, ys: d.y0 + (d.y1 - d.y0) * k0,
    };
  }

  // ─── Mê cung bom (phía tây đảo 1, qua đường hầm; xem me-cung.ts) ───

  /** p đang đứng trong lưới mê cung bom: chỉ dùng bom, không có đòn thường */
  oMeCung(p: number): boolean {
    const n = this.nguoi[p];
    return !!n && banDoHt === 'sa' && !n.vang && !this.trongMb(p) && trongMeCung(n.x, n.y);
  }

  /** Ở trong / sát mê cung hoặc trên đường hầm: không bay được */
  private quanhMc(n: { x: number; y: number }): boolean {
    return banDoHt === 'sa' && (trongMeCung(n.x, n.y, 300) || trongHam(n.x, n.y, 200));
  }

  /** Đang ở chính map mê cung bom (lưới mê cung, hoặc đoạn đường hầm đã ra khỏi đảo 1): chỉ ở đây nhân vật mới to hơn / camera mới lùi xa */
  vungMc(n: { x: number; y: number }): boolean {
    if (banDoHt !== 'sa') return false;
    if (trongMeCung(n.x, n.y, 300)) return true;
    return trongHam(n.x, n.y, 200) && n.x < hamBo();
  }

  /** Camera lùi xa (thấy rộng hơn) khi mọi nhân vật có mặt, không ngồi xe, đều ở mê cung / đường hầm */
  private camMc(): boolean {
    let co = false;
    for (let p = 0; p < this.nguoi.length; p++) {
      const n = this.nguoi[p]!;
      if (n.vang) continue;
      if (this.trongMb(p) || !this.vungMc(n)) return false;
      co = true;
    }
    return co;
  }

  /** Mọi nhân vật có mặt (không ngồi xe) đều ở lưới mê cung hoặc bất kỳ đoạn nào của đường hầm: camera lùi cao như trong mê cung, thấy toàn bộ */
  private camMcToan(): boolean {
    let co = false;
    for (let p = 0; p < this.nguoi.length; p++) {
      const n = this.nguoi[p]!;
      if (n.vang) continue;
      if (this.trongMb(p) || banDoHt !== 'sa' || (!trongMeCung(n.x, n.y) && !trongHam(n.x, n.y, 200))) return false;
      co = true;
    }
    return co;
  }

  /** Mọi nhân vật còn sống đều ở mê cung bom hoặc phần đường hầm ngoài đảo 1: thanh đen ghi "Mê cung bom", avatar quái ăn thịt, nhạc nền u ám */
  get trenMeCung(): boolean {
    return this.moiNguoiSong((n) => trongMeCung(n.x, n.y, 200) || (trongHam(n.x, n.y, 100) && n.x < MC_HAM.x1 - 900));
  }

  /** Số quái ăn thịt đang sống trong mê cung */
  get soQuaiMc(): number {
    let k = 0;
    for (const q of this.mc.quai) if (q.chet === undefined) k++;
    return k;
  }

  /** Mức nạp hiện tại của p (0 = không giữ nút, 1..BOM_MUC = số ô sẽ ném xa) */
  mucNapNv(p: number): number {
    const nap = this.mc.nv[p]?.nap;
    return nap ? Math.min(BOM_MUC, 1 + Math.floor((this.t - nap.t0) / BOM_NAP_BUOC)) : 0;
  }

  /** Loại bom p đang giữ nạp (ngẫu nhiên khi bắt đầu giữ nút; null = không giữ nút), để sáng nút bom trên thanh đen */
  bomDangNap(p: number): LoaiBom | null {
    return this.mc.nv[p]?.nap?.loai ?? null;
  }

  /** Số bom loại `loai` p còn */
  bomCon(p: number, loai: LoaiBom): number {
    return this.mc.nv[p]?.bom[loai] ?? 0;
  }

  /** Tầm nổ (số ô mỗi hướng) của bom lửa / nước: cố định từ lúc ném, tách riêng với giờ nổ; đang bay thì 0 */
  tamBom(b: BomMc): number {
    return b.t < bayBom(b) ? 0 : b.tam;
  }

  /** Ngọc rồng 4 sao nằm ở ô cuối mê cung (chưa nhặt mà chưa có thì đặt lại; gọi lúc tạo / tải ván) */
  private datNgocMeCung(): void {
    if (this.ngocNhat.includes(MC_NGOC_SAO)) { this.mc.ba.chet = true; this.mc.ba.tChet = BA_CHET_T; }
    if (banDoHt !== 'sa' || this.ngocNhat.includes(MC_NGOC_SAO) || this.vatPham.some((v) => v.loai === 'ngoc' && v.sao === MC_NGOC_SAO)) return;
    const t = tamO(O_NGOC_MC.i, O_NGOC_MC.j);
    this.vatPham.push({ id: this.id++, x: t.x, y: t.y + 60, t: 0, loai: 'ngoc', sao: MC_NGOC_SAO, to: 0.75 });
  }

  /** Ô (i, j) bước vào được: trong lưới thì không phải ô chắn / ô bà phù thuỷ / bom đã chạm đất; ngoài lưới chỉ đường hầm (ra khỏi mê cung) */
  /** Ô (i, j) đang có người (trừ boP) hoặc quái (trừ boQ) đứng / đang đi tới. Mỗi ô mê cung chỉ chứa MỘT thứ:
   *  một người, hoặc một quái, hoặc thùng / ô bí ẩn / gạch; đang đi giữa 2 ô thì giữ cả ô đi tới */
  /** Đi từ ngoài lưới mê cung (đường hầm) vào ô cửa (cột cuối) mà ô đó đang có người / quái khác */
  private chanCuaMc(p: number, x0: number, y0: number, x1: number, y1: number): boolean {
    if (trongMeCung(x0, y0) || !trongMeCung(x1, y1)) return false;
    const o = oCua(x1, y1);
    return o.i === MC_COT - 1 && this.mcChiem(o.i, o.j, p);
  }

  private mcChiem(i: number, j: number, boP = -1, boQ: QuaiMc | null = null): boolean {
    for (let k = 0; k < this.nguoi.length; k++) {
      const n = this.nguoi[k]!;
      if (k === boP || n.vang || this.trongMb(k) || !trongMeCung(n.x, n.y)) continue;
      const o = oCua(n.x, n.y);
      if (o.i === i && o.j === j) return true;
      const t = this.mc.nv[k]?.toi;
      if (t && t.i === i && t.j === j) return true;
    }
    for (const q of this.mc.quai) {
      if (q === boQ || q.chet !== undefined) continue;
      if (q.ti === i && q.tj === j) return true;
      const o = oCua(q.x, q.y);
      if (o.i === i && o.j === j) return true;
    }
    return false;
  }

  private mcVao(i: number, j: number): boolean {
    if (i < 0 || j < 0 || i >= MC_COT || j >= MC_HANG) { const t = tamO(i, j); return trongHam(t.x, t.y) && t.x < this.hamCat - 60; }
    return !oCung(oMc(i, j)) && !this.oBa(i, j) && !this.mc.bom.some((b) => b.i === i && b.j === j && b.t >= bayBom(b));
  }

  /** Quay mặt theo hướng ô (lên / xuống / trái / phải) */
  private mcQuay(n: NguoiChoi, hx: number, hy: number): void {
    if (hy) n.nv.huong = hy < 0 ? 'len' : 'xuong';
    else if (hx) { n.nv.huong = 'ngang'; n.nv.lat = hx < 0; }
  }

  /** Đi theo ô trong lưới mê cung: mỗi bước đúng một ô theo 1 trong 4 hướng, luôn dừng ở tâm ô (không đứng trên vạch / giữa 2 ô).
   *  Trả false khi p không ở trong lưới (đi bộ thường) */
  private mcDi(p: number, dt: number): boolean {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p];
    if (!s || !this.oMeCung(p)) {
      if (s) s.toi = null;
      return false;
    }
    n.dich = null;
    // Đã gục (nằm cháy / trong bong bóng chờ cứu): không đi được
    if (n.het) {
      if (s.toi) { const o = oCua(n.x, n.y); const t = tamO(o.i, o.j); n.x = t.x; n.y = t.y; }
      s.toi = null; s.di = null; n.dangDi = false;
      return true;
    }
    // Đi theo ô tức thời: mỗi lần bấm hướng nhảy ngay sang tâm ô kế bên (không đi từng điểm ảnh), giữ thì lặp mỗi MC_BUOC_LAP giây
    s.toi = null;
    const o = oCua(n.x, n.y);
    const t = tamO(o.i, o.j);
    if (Math.abs(n.x - t.x) + Math.abs(n.y - t.y) > 0.5) {
      // Vừa bước từ đường hầm vào ô cửa mà ô đó đã có người / quái: lùi lại ra đường hầm, chờ ô trống
      // Trả true (dừng khung này) để đoạn đi bộ thường không kéo người đó vào lại, ra / vào lặp mỗi khung
      if (this.mcChiem(o.i, o.j, p) && o.i === MC_COT - 1) {
        n.x = MC.x1 + 2;
        n.dangDi = false;
        n.nv.capNhat(dt, false);
        return true;
      }
      n.x = t.x;
      n.y = t.y;
    }
    let buoc = false;
    if (s.di) {
      this.mcQuay(n, s.di.x, s.di.y);
      if ((s.buocT ?? -1) < (s.diT0 ?? 0) || this.t - (s.buocT ?? 0) >= MC_BUOC_LAP) {
        const ke = { i: o.i + s.di.x, j: o.j + s.di.y };
        if (this.mcVao(ke.i, ke.j) && !this.mcChiem(ke.i, ke.j, p)) {
          const k = tamO(ke.i, ke.j);
          n.x = k.x;
          n.y = k.y;
          s.buocT = this.t;
          buoc = true;
        }
      }
    }
    n.dangDi = buoc || !!s.di;
    // Không trượt theo động tác đòn (ném bom) để luôn đứng đúng tâm ô
    n.nv.capNhat(dt, n.dangDi);
    return true;
  }

  /** p còn bom lửa / nước chưa nổ (mỗi người một quả lửa / nước và một quả bom nổ cùng lúc) */
  private mcBomCho(p: number): BomMc | undefined {
    return this.mc.bom.find((b) => b.p === p && b.loai !== 'no');
  }

  /** Bấm nút ném bom: bắt đầu giữ nạp một quả bom NGẪU NHIÊN trong các loại còn bom
   *  (đang có bom lửa / nước chờ nổ thì chỉ còn bom nổ; bom chỉ bị trừ lúc ném ra thật) */
  private mcBam(p: number): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    if (n.het || s.trang || s.nap) return;
    if (!LOAI_BOM.some((l) => s.bom[l] > 0)) {
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: `💣 HẾT BOM! CHỜ ${String(MC_HET_BOM_HOI).replace('.', ',')}s ĐƯỢC TẶNG BOM`, mau: '#ff6b6b', t: 0 });
      return;
    }
    const duoc = LOAI_BOM.filter((l) => s.bom[l] > 0 && (l === 'no' ? !this.mc.bom.some((b) => b.p === p && b.loai === 'no') : !this.mcBomCho(p)));
    if (!duoc.length) return;
    s.nap = { loai: duoc[Math.floor(Math.random() * duoc.length)]!, t0: this.t };
  }

  /** Tay cầm trong mê cung: A hoặc X ném bom (giữ để nạp, thả ra thì ném theo hướng đang nhìn; loại bom tự chọn ngẫu nhiên;
   *  bom tự nổ ngẫu nhiên sau 1 / 2 giây, không kích nổ bằng tay) · B hoặc Y cứu đồng đội ở ô bên cạnh
   *  (tự dùng đúng đồ: đang cháy thì đổ xô nước, sặc trong bong bóng thì chọc kim châm) */
  private mcTayCam(p: number, moi: (i: number) => boolean, giu: (i: number) => boolean): void {
    const s = this.mc.nv[p]!;
    const n = this.nguoi[p]!;
    if (moi(1) || moi(3)) this.mcBamCuu(p);
    if (moi(0) || moi(2)) this.mcBam(p);
    if (s.nap && !giu(0) && !giu(2)) {
      this.mcNem(p, n.nhin.x, n.nhin.y);
    }
  }

  /** Bấm nút cứu (B / Y): ghi lúc bấm; đồ cần dùng (xô nước / kim châm) tự chọn theo trạng thái đồng đội ở ô bên cạnh lúc cứu.
   *  Có đồng đội cần cứu ở bên cạnh mà hết đúng đồ thì báo */
  private mcBamCuu(p: number): void {
    const s = this.mc.nv[p]!;
    const n = this.nguoi[p]!;
    s.cuuNut = { t: this.t };
    const ban = this.nguoi.findIndex((m, k) => {
      const sk = this.mc.nv[k]!;
      return k !== p && !m.vang && !!(sk.guc ?? sk.trang?.loai) && hyp(m.x - n.x, m.y - n.y) < CUU_MC_BK;
    });
    if (ban < 0) return;
    const sk = this.mc.nv[ban]!;
    const chay = (sk.guc ?? sk.trang?.loai) === 'chay';
    if ((chay ? s.xo : s.kim) > 0) return;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: chay ? '🪣 HẾT XÔ NƯỚC!' : '📍 HẾT KIM CHÂM!', mau: '#ff6b6b', t: 0 });
  }

  /** Ném bom đang nạp theo hướng (dx, dy) (làm tròn về 4 hướng): bay xa đúng số mức nạp, bay qua được gạch / thùng gỗ / ô bí ẩn / bom khác;
   *  đáp lên được thùng gỗ / ô bí ẩn (nổ là phá luôn thùng đó), ô đích là gạch / hang / ngoài lưới / có bom / bà phù thuỷ thì lùi về ô hợp lệ gần nhất */
  private mcNem(p: number, dx: number, dy: number): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    const nap = s.nap;
    const muc = this.mucNapNv(p);
    s.nap = null;
    if (!nap || n.het || s.trang || !this.oMeCung(p) || s.bom[nap.loai] <= 0) return;
    if (nap.loai === 'no' ? this.mc.bom.some((b) => b.p === p && b.loai === 'no') : this.mcBomCho(p)) return;
    let hx = 0, hy = 0;
    if (!dx && !dy) hx = n.nv.lat ? -1 : 1;
    else if (Math.abs(dx) >= Math.abs(dy)) hx = dx < 0 ? -1 : 1;
    else hy = dy < 0 ? -1 : 1;
    const o = oCua(n.x, n.y);
    const coBom = (a: number, b: number) => this.mc.bom.some((q) => q.i === a && q.j === b);
    const dat = (a: number, b: number) => !oTuongMc(oMc(a, b)) && !coBom(a, b) && !this.oBa(a, b);
    let k = muc;
    while (k >= 0 && !dat(o.i + hx * k, o.j + hy * k)) k--;
    if (k < 0) return;
    const i = o.i + hx * k, j = o.j + hy * k;
    const tay = this.viTriTay(p);
    this.mc.bom.push({ id: this.id++, p, loai: nap.loai, i, j, x0: tay.x, y0: tay.y, t: 0, ngoi: ngoiNgauNhien(), tam: tamNgauNhien() });
    s.bom[nap.loai]--;
    if (hx) n.nv.lat = hx < 0;
    n.nv.nemBom();
    this.am.phat('da');
  }

  /** Bom nổ: lửa / nước chữ thập dài theo thời gian chờ (bị gạch / hang chặn, phá thùng / ô bí ẩn đầu tiên rồi dừng);
   *  bom nổ là mọi ô quanh nó trong bán kính BOM_NO_BK (3 × 3, trừ gạch / hang). Bom khác trong vùng nổ theo. */
  private mcNo(b: BomMc): void {
    const k = this.mc.bom.indexOf(b);
    if (k < 0) return;
    this.mc.bom.splice(k, 1);
    const noi: BomMc[] = [];
    const dat = (i: number, j: number) => {
      this.mc.lua.push({ i, j, loai: b.loai, con: LUA_T, p: b.p, da: [], bom: b.id });
      // Bom khác đã chạm đất trong vùng nổ thì nổ theo (bom còn bay trên không thì không)
      const o = this.mc.bom.find((q) => q.i === i && q.j === j && q.t >= bayBom(q));
      if (o && !noi.includes(o)) noi.push(o);
    };
    if (b.loai === 'no') {
      for (let dj = -BOM_NO_BK; dj <= BOM_NO_BK; dj++) for (let di = -BOM_NO_BK; di <= BOM_NO_BK; di++) {
        const i = b.i + di, j = b.j + dj, c = oMc(i, j);
        if (c === '#' || c === 'H') continue;
        if (c === 'w' || c === '?') this.mcPha(i, j);
        dat(i, j);
      }
    } else {
      const tam = this.tamBom(b);
      const goc = oMc(b.i, b.j);
      if (goc === 'w' || goc === '?') this.mcPha(b.i, b.j);
      dat(b.i, b.j);
      for (const [hx, hy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        for (let s = 1; s <= tam; s++) {
          const i = b.i + hx * s, j = b.j + hy * s, c = oMc(i, j);
          if (c === '#' || c === 'H') break;
          if (c === 'w' || c === '?') { this.mcPha(i, j); dat(i, j); break; }
          dat(i, j);
        }
      }
    }
    const t = tamO(b.i, b.j);
    this.vet.push({ id: this.id++, x: t.x, y: t.y, t: 0, loai: b.loai === 'nuoc' ? 'bui' : 'chay', co: b.loai === 'no' ? 1.8 : 1.1 });
    this.am.phat('chuong');
    this.rungMan(0.15, b.loai === 'no' ? 10 : 6);
    for (const o of noi) this.mcNo(o);
  }

  /** Phá thùng gỗ / ô bí ẩn; ô bí ẩn ra ngẫu nhiên: quái nhảy ra, bom bẫy (tự nổ), xô nước, kim châm hoặc mạng */
  private mcPha(i: number, j: number): void {
    const c = mcO[j]![i]!;
    mcO[j]![i] = '.';
    if (c === '?') this.mc.oHoi.push({ i, j, t: O_BI_AN_HOI });
    const t = tamO(i, j);
    this.vet.push({ id: this.id++, x: t.x, y: t.y, t: 0, loai: 'bui', co: 1.6 });
    if (c !== '?') return;
    let r = Math.random();
    let loai = TI_LE_O_BI_AN.find(([, x]) => (r -= x) < 0)?.[0] ?? 'mang';
    // Bà phù thuỷ đang bay trên ô này: quái không chui ra được, thành bom bẫy
    if (loai === 'quai' && this.oBa(i, j)) loai = 'bom';
    // Đã đủ QUAI_TONG_TOI_DA quái còn sống (tính cả quái từ hang): thành túi bom
    if (loai === 'quai' && this.mcSoQuai() >= QUAI_TONG_TOI_DA) loai = 'tui';
    // Mọi hang đã hết lượt hồi sinh quái: ô bí ẩn cũng không ra quái nữa (để diệt hết được)
    if (loai === 'quai' && this.mc.hangDem.every((d) => d >= QUAI_HANG_TONG)) loai = 'tui';
    if (loai === 'quai') {
      const q = this.mcSinhQuai(i, j, -1, QUAI_RA * 1.5);
      this.chu.push({ id: this.id++, x: t.x, y: t.y - 160, text: `👾 ${QUAI_DL[q.loai].ten.toUpperCase()} NHẢY RA!`, mau: '#b46bff', t: 0 });
    } else if (loai === 'bom') {
      // Bom bẫy (không của ai): nảy lên từ ô vỡ rồi rơi xuống chính ô đó, tự nổ sau 1 / 2 giây
      const lb = LOAI_BOM[Math.floor(Math.random() * LOAI_BOM.length)]!;
      this.mc.bom.push({ id: this.id++, p: -3, loai: lb, i, j, x0: t.x, y0: t.y, t: 0, bay: BAY_BAY, tam: BAY_TAM, ngoi: ngoiNgauNhien() });
      this.chu.push({ id: this.id++, x: t.x, y: t.y - 160, text: '💣 BOM BẪY!', mau: '#ff6b6b', t: 0 });
    } else this.mc.vp.push({ id: this.id++, i, j, loai });
  }

  /** Số quái mê cung còn sống (từ hang và từ ô bí ẩn) */
  private mcSoQuai(): number {
    let n = 0;
    for (const q of this.mc.quai) if (q.chet === undefined) n++;
    return n;
  }

  private mcSinhQuai(i: number, j: number, hang: number, ra = QUAI_RA): QuaiMc {
    const t = tamO(i, j);
    const loai: LoaiQuai = LOAI_QUAI[Math.floor(Math.random() * LOAI_QUAI.length)]!;
    const q: QuaiMc = {
      id: this.id++, loai, x: t.x, y: t.y, ti: i, tj: j, dang: false, huong: 0, hang, ra, choCan: 0, ph: Math.random() * 6,
      lat: Math.random() < 0.5, nap: 0, tia: [], ban: 0, hoiChieu: QUAI_DL[loai].hoi / 2, danh: 0,
    };
    this.mc.quai.push(q);
    this.vetGa({ id: this.id++, x: t.x, y: t.y, t: 0, loai: 'bui', co: 1.4 });
    return q;
  }

  /** Quái bị hạ: xác nằm mờ dần QUAI_CHET_T giây; người ném bom (p ≥ 0) được điểm theo loài */
  private mcQuaiChet(q: QuaiMc, p: number): void {
    q.chet = 0;
    q.nap = 0;
    this.vetGa({ id: this.id++, x: q.x, y: q.y - 80, t: 0, loai: 'chay', co: 1 });
    const d = QUAI_DL[q.loai].diem;
    if (p >= 0 && !this.nguoi[p]!.vang) this.congDiem(p, d, q.x, q.y - 260, `👾 +${d}`);
  }

  /** p dính lửa / nước / bom nổ: bom nổ là gục (nằm cháy, chờ xô nước); lửa → bốc cháy, nước → sặc trong bong bóng (chờ đồng đội cứu) */
  private mcTrung(p: number, loai: LoaiBom): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    if (loai === 'no') { this.nhanSatThuong(n, BOM_NO_SAT, true, '#ffb347', 'chay'); return; }
    if (s.trang) return;
    // Còn 1 người: không ai cứu (xô / kim đã đổi thành bom) nên dính lửa / nước là mất tim ngay
    if (this.soNguoi < 2) { this.mcChet(p, loai === 'lua' ? 'chay' : 'bong'); return; }
    const max = loai === 'lua' ? TRANG_CHAY : TRANG_BONG;
    s.trang = { loai: loai === 'lua' ? 'chay' : 'bong', con: max, max };
    s.nap = null;
    n.dich = null;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: loai === 'lua' ? `🔥 ${n.ten} BỐC CHÁY! CẦN XÔ NƯỚC` : `🫧 ${n.ten} SẶC NƯỚC! CẦN KIM CHÂM`, mau: loai === 'lua' ? '#ff6a2a' : '#5ab4ff', t: 0 });
  }

  /** Gục trong mê cung (hết giờ cháy / bong bóng, bom nổ, tia, quái cắn): có mạng dự phòng thì dùng một mạng, đứng dậy ngay;
   *  không thì gục nhưng KHÔNG hoá mây / socola: nằm tại chỗ, vẫn cháy (kieu 'chay', cần xô nước) hoặc trong bong bóng ('bong', cần kiếm / kim châm)
   *  chờ đồng đội cứu trong GUC_MC_T giây, quá giờ thì chết hẳn (mcChetHan()); hetGio (hết giờ cháy / bong bóng mà chưa được cứu) thì chết hẳn ngay.
   *  Cả hai gục là thua */
  private mcChet(p: number, kieu: 'chay' | 'bong', hetGio = false): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    if (n.het) return;
    s.trang = null;
    s.nap = null;
    n.dich = null;
    if (s.mang > 0) {
      s.mang--;
      this.vet.push({ id: this.id++, x: n.x, y: n.y - 100, t: 0, loai: 'chay', co: 1 });
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `❤ ${n.ten} DÙNG MẠNG DỰ PHÒNG! (còn ${s.mang})`, mau: '#ff7aa8', t: 0 });
      return;
    }
    this.chetNv(n);
    if (this.nguoi.every((m) => m.het)) { this.ketThuc(false); return; }
    if (hetGio) { this.mcChetHan(p); return; }
    s.guc = kieu;
    s.gucCon = GUC_MC_T;
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: kieu === 'chay' ? `💀 ${n.ten} GỤC: CẦN XÔ NƯỚC DẬP LỬA!` : `💀 ${n.ten} GỤC TRONG BONG BÓNG: CẦN KIM CHÂM!`, mau: '#ff4d4d', t: 0 });
  }

  /** Hết mạng trong mê cung mà không được cứu kịp: chết hẳn (không cứu, không hồi sinh, từ đó coi như vắng: ván chơi tiếp như 1 người) */
  private mcChetHan(p: number): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    s.guc = null;
    s.gucCon = 0;
    s.trang = null;
    this.cuu = this.cuu.filter((c) => c.p !== p);
    n.chetHan = true;
    n.vang = true;
    n.chetMc = this.mauVaoMc(p);
    this.vet.push({ id: this.id++, x: n.x, y: n.y - 100, t: 0, loai: 'chay', co: 1.4 });
  }

  /** Máu / mana của p lúc bước vào mê cung */
  private mauVaoMc(p: number): { hp: number; mana: number } {
    const n = this.nguoi[p]!;
    return this.mc.nv[p]!.luu ?? { hp: Math.max(CUU_MAU, n.hpMax), mana: n.mana };
  }

  /** Đã lấy ngọc 4 sao, cả đội sắp ra khỏi mê cung: người đã chết / đang gục trong mê cung sống lại với máu / mana lúc bước vào,
   *  không tốn lượt hồi sinh */
  private mcSongLai(): void {
    this.nguoi.forEach((n, p) => {
      const s = this.mc.nv[p]!;
      if (!n.chetMc && !(n.het && s.guc)) return;
      const luu = n.chetMc ?? this.mauVaoMc(p);
      delete n.chetMc;
      n.chetHan = false;
      n.vang = false;
      n.het = false;
      n.hp = Math.max(1, luu.hp);
      n.mana = luu.mana;
      n.thuongLuc = this.tGame;
      n.hoiChieu = 0.5;
      n.nv.hoiSinh();
      s.luu = null;
      s.guc = null;
      s.gucCon = 0;
      this.chu.push({ id: this.id++, x: MC_HAM.x1 + 260, y: MC_HAM.y - 480, text: `✨ ${n.ten.toUpperCase()} SỐNG LẠI, CÙNG CHƠI TIẾP!`, mau: '#7ee787', t: 0 });
    });
  }

  /** Đồng đội cứu được p (đang cháy / bong bóng, hoặc đã gục chờ cứu): người gục đứng dậy tại chỗ */
  private mcDuocCuu(p: number, q: number): void {
    const n = this.nguoi[p]!;
    const s = this.mc.nv[p]!;
    const dl = s.guc;
    s.trang = null;
    s.guc = null;
    if (dl) {
      n.het = false;
      n.hp = Math.max(1, s.luu?.hp ?? CUU_MAU);
      n.thuongLuc = this.tGame;
      n.hoiChieu = 0.5;
      n.nv.hoiSinh();
    }
    this.vet.push({ id: this.id++, x: n.x, y: n.y - 100, t: 0, loai: 'bui', co: 1.5 });
    this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `✨ ${this.nguoi[q]!.ten} ĐÃ CỨU ${n.ten}${dl ? ' SỐNG LẠI' : ''}!`, mau: '#7be04a', t: 0 });
  }

  /** Lối ra mê cung: mọi người đang đi bộ (kể cả người gục) dịch chuyển tới núi đá, chỗ bóng ma Goku; ra khỏi lưới mê cung
   *  nên máu / mana trả lại đúng như lúc bước vào (người gục thì trả lại khi được cứu sống) */
  private mcRaDao(raT: { x: number; y: number }, chu?: string): void {
    this.mcCuoi = false;
    if (this.sangMc || this.trieuMc) this.mayBayVeDao1();
    const daLay = this.ngocNhat.includes(MC_NGOC_SAO);
    if (daLay) this.mcSongLai();
    const dung = this.nguoi.map((n, p) => ({ n, p })).filter(({ n, p }) => !n.vang && !this.trongMb(p) && !this.trongCau(p));
    this.vet.push({ id: this.id++, x: raT.x, y: raT.y - 120, t: 0, loai: 'chay', co: 1.2 });
    // Về đảo 1 (đảo Cell), ngay ngoài đầu đường hầm như lúc mới vào
    const dx = MC_HAM.x1 + 260, dy = MC_HAM.y;
    dung.forEach(({ n, p }, i) => {
      n.x = dx;
      n.y = dy + (dung.length > 1 ? (i === 0 ? -170 : 170) : 0);
      n.bay = null;
      n.dich = null;
      n.dangDi = false;
      giuTrongMap(n, leNhanVat(n.nv.heSoTo), false, 'dao');
      const s = this.mc.nv[p]!;
      s.toi = null;
      s.di = null;
      s.nap = null;
      s.trang = null;
      for (const cu of this.cuu) if (cu.p === p) { cu.x = n.x; cu.y = n.y; }
    });
    // Người đang gục chờ cứu trong mê cung: ra ngoài thì cứu đồng đội như thường (mây / socola)
    dung.forEach(({ n, p }) => {
      const s = this.mc.nv[p]!;
      if (!s.guc) return;
      s.guc = null;
      if (n.het) this.batDauCuu(n);
      // Hết lượt hồi sinh nên chết hẳn vì gục trong mê cung: đồng đội quay lại lấy được ngọc 4 sao thì vẫn sống lại
      if (n.chetHan) n.chetMc = this.mauVaoMc(p);
    });
    this.vet.push({ id: this.id++, x: dx, y: dy - 200, t: 0, loai: 'chay', co: 1.6 });
    this.chu.push({ id: this.id++, x: dx, y: dy - 600, text: chu ?? (daLay ? '🧨 ĐÃ LẤY NGỌC 4 SAO: MÊ CUNG BOM KẾT THÚC, VỀ CHÂU PHI!' : '🧨 RA KHỎI MÊ CUNG: VỀ CHÂU PHI!'), mau: '#ffd23f', t: 0 });
    this.am.phat('chuong');
    this.rungMan(0.3, 8);
    this.camNgay = true;
  }

  /** Làm mới mê cung bom như lúc mới tạo ván: bố cục gạch / thùng / ô bí ẩn, quái, bà phù thuỷ (kèm viên ngọc 4 sao quay về chỗ bà), bom, đồ, kho của từng người */
  private lamMoiMeCung(): void {
    datLaiMeCung();
    this.mc = taoMeCung();
    this.vatPham = this.vatPham.filter((v) => !(v.loai === 'ngoc' && v.sao === MC_NGOC_SAO));
    this.datNgocMeCung();
  }

  /** Mỗi khung: bom, lửa / nước, trạng thái cháy / bong bóng / lưới, cứu người, nhặt đồ, quái ăn thịt.
   *  Không ai ở mê cung / đường hầm thì quái đứng im ("một chấm"), chỉ bom / lửa còn dở chạy nốt */
  private capNhatMeCung(dt: number): void {
    if (banDoHt !== 'sa') return;
    // Mỗi lần cả đội bước vào mê cung / đường hầm (từ lúc không còn ai ở đó) thì mọi thứ làm mới lại (bố cục, quái, bà phù thuỷ, đồ, kho xô / kim / bom),
    // trừ khi đã nhặt ngọc rồng 4 sao, hoặc bà phù thuỷ đã bị hạ hẳn mà ngọc còn nằm trên đất (ra rồi vào lại vẫn nhặt được): giữ nguyên hiện trạng
    const coNguoi = this.nguoi.some((n, p) => !n.vang && !this.trongMb(p) && this.vungMc(n));
    if (coNguoi && !this.mcCoNguoi && !this.ngocNhat.includes(MC_NGOC_SAO) && !this.mc.ba.chet) this.lamMoiMeCung();
    this.mcCoNguoi = coNguoi;
    // Đã nhặt ngọc 4 sao (hạ bà phù thuỷ lần cuối): kết thúc map mê cung bom, chờ MC_XONG_CHO giây cho thấy ngọc bay lên rồi cả đội về đảo 1
    // đúng chỗ đầu đường hầm như lúc mới vào (đủ NGOC_THANG viên thì để màn thắng chạy, không dịch chuyển)
    if (coNguoi && this.ngocNhat.includes(MC_NGOC_SAO) && this.tThang < 0) {
      this.mcXong += dt;
      if (this.mcXong >= MC_XONG_CHO) { this.mcXong = 0; this.mcRaDao(tamO(O_RA_MC.i, O_RA_MC.j)); return; }
    } else this.mcXong = 0;
    const mc = this.mc;
    for (const d of mc.doCuu) d.cho = Math.max(0, d.cho - dt);
    // Ô bí ẩn đã vỡ mọc lại sau O_BI_AN_HOI giây (chờ ô trống: không người / quái / bom / bà phù thuỷ / đồ)
    for (let k = mc.oHoi.length - 1; k >= 0; k--) {
      const o = mc.oHoi[k]!;
      o.t -= dt;
      if (o.t > 0) continue;
      if (mcO[o.j]![o.i] !== '.' || this.mcChiem(o.i, o.j) || this.oBa(o.i, o.j) || mc.bom.some((b) => b.i === o.i && b.j === o.j) || mc.vp.some((v) => v.i === o.i && v.j === o.j)) { o.t = 1; continue; }
      mcO[o.j]![o.i] = '?';
      mc.oHoi.splice(k, 1);
    }
    // Chống kẹt: hết sạch bom (không còn bom của mình trên map) thì sau MC_HET_BOM_HOI giây tặng thêm; xô nước / kim châm không hồi, phải nhặt
    this.nguoi.forEach((n, p) => {
      const s = mc.nv[p];
      if (!s || n.vang || !this.oMeCung(p)) return;
      if (!LOAI_BOM.some((l) => s.bom[l] > 0) && !s.nap && !mc.bom.some((b) => b.p === p)) {
        s.hetBom = (s.hetBom ?? 0) + dt;
        if (s.hetBom >= MC_HET_BOM_HOI) { s.hetBom = 0; for (const l of LOAI_BOM) s.bom[l] += 1; }
      } else s.hetBom = 0;
      // Còn 1 người (không ai cứu): xô nước / kim châm (kể cả vừa nhặt) đổi hết thành bom, mỗi cái +1 quả xoay vòng lửa → nước → nổ
      if (this.soNguoi < 2) {
        const doi = s.xo + s.kim;
        for (let k = 0; k < doi; k++) s.bom[LOAI_BOM[k % LOAI_BOM.length]!] += 1;
        s.xo = 0;
        s.kim = 0;
      }
    });
    // Nhân vật to dần khi vào mê cung / đường hầm, nhỏ lại khi ra
    this.nguoi.forEach((n, p) => {
      const dich = !n.vang && !this.trongMb(p) && (this.vungMc(n) || trongHam(n.x, n.y, 200)) ? MC_TO_NV : 1;
      this.toMc[p] = this.toMc[p]! + (dich - this.toMc[p]!) * Math.min(1, dt * 4);
    });
    // Lối ra góc dưới trái: ai (còn sống, không bị cháy / bong bóng / lưới) tới tâm ô lối ra thì cả đội dịch chuyển về đảo 1, đầu đường hầm
    const raT = tamO(O_RA_MC.i, O_RA_MC.j);
    if (this.nguoi.some((n, p) => this.oMeCung(p) && !n.het && !mc.nv[p]!.trang && hyp(n.x - raT.x, n.y - raT.y) < MC_O * 0.3)) {
      // Mê cung bom lần cuối: lối thoát khoá tới khi nhặt được ngọc 4 sao
      if (!this.giamMc) this.mcRaDao(raT);
      else if (this.t - this.mcBaoLuc > 3) {
        this.mcBaoLuc = this.t;
        this.chu.push({ id: this.id++, x: raT.x, y: raT.y - 300, text: '🧨 LỐI THOÁT KHOÁ: LẤY NGỌC 4 SAO ĐÃ!', mau: '#ffd27a', t: 0 });
      }
    }
    // 1 mạng trong mê cung: nhớ máu / mana lúc bước vào, ra khỏi mê cung (còn sống) thì trả lại đúng như cũ
    this.nguoi.forEach((n, p) => {
      const s = mc.nv[p]!;
      const o = this.oMeCung(p);
      if (o && !s.luu && !n.het) s.luu = { hp: n.hp, mana: n.mana };
      else if (!o && s.luu && !n.het && !n.vang) {
        n.hp = s.luu.hp;
        n.mana = s.luu.mana;
        s.luu = null;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 300, text: `↩ ${n.ten} RA KHỎI MÊ CUNG: MÁU ${Math.ceil(n.hp)} · MANA ${Math.ceil(n.mana)}`, mau: n.mau, t: 0 });
      }
    });
    this.nguoi.forEach((n, p) => {
      const s = mc.nv[p]!;
      if (n.vang || n.het) {
        s.trang = null;
        s.nap = null;
        if (!n.het) s.guc = null;
        // Gục hết mạng: quá GUC_MC_T giây không được cứu thì chết hẳn
        else if (s.guc && !n.vang && (s.gucCon -= dt) <= 0) this.mcChetHan(p);
        return;
      }
      s.guc = null;
      if (s.nap && !this.oMeCung(p)) s.nap = null;
      if (!s.trang) return;
      s.trang.con -= dt;
      if (s.trang.con > 0) return;
      this.mcChet(p, s.trang.loai, true);
    });
    const hoat = this.nguoi.some((n) => !n.vang && !n.het && (trongMeCung(n.x, n.y, 400) || trongHam(n.x, n.y)));
    if (!hoat && !mc.bom.length && !mc.lua.length) return;
    for (const b of [...mc.bom]) {
      b.t += dt;
      const dat = b.t - bayBom(b);
      if (dat < 0) continue;
      // Mọi quả bom (người chơi, bà phù thuỷ, bom bẫy) tự nổ sau 1 / 2 giây ngẫu nhiên
      if (dat >= ngoiBom(b)) this.mcNo(b);
    }
    // Lửa / nước còn trên ô: ai (người, quái) đứng trong ô đó thì dính
    for (const t of mc.tia) t.t += dt;
    mc.tia = mc.tia.filter((t) => t.t < QUAI_TIA_T);
    for (const q of mc.quai) if (q.chet !== undefined) q.chet += dt;
    mc.quai = mc.quai.filter((q) => q.chet === undefined || q.chet < QUAI_CHET_T);
    for (const f of mc.lua) {
      f.con -= dt;
      this.nguoi.forEach((n, p) => {
        if (n.vang || n.het || f.da.includes(p) || this.trongMb(p)) return;
        const o = oCua(n.x, n.y);
        if (o.i !== f.i || o.j !== f.j) return;
        f.da.push(p);
        this.mcTrung(p, f.loai);
      });
      // Lửa quỷ canh cổng phun ra không hại quái; mọi quái dính 1 quả bom (ngọn lửa / nước / nổ bất kỳ) là chết
      if (f.p === -2) continue;
      for (const q of mc.quai) {
        if (q.ra > 0 || q.chet !== undefined || f.quaiDa?.includes(q.id)) continue;
        const o = oCua(q.x, q.y);
        if (o.i !== f.i || o.j !== f.j) continue;
        // Quái đang đi giữa 2 ô có thể chạm nhiều ngọn của cùng quả bom: chỉ tính một lần mỗi quả
        for (const g of mc.lua) if (g === f || f.bom !== undefined && g.bom === f.bom) (g.quaiDa ??= []).push(q.id);
        this.mcQuaiChet(q, f.p);
      }
    }
    // Bà đang bay giữa 2 ô có thể chạm nhiều ngọn của cùng quả bom: mỗi quả bom chỉ trừ máu bà một lần
    for (const f of mc.lua) {
      if (f.p < 0 || f.baDa || !this.oCuaBa(mc.ba, f.i, f.j)) continue;
      for (const g of mc.lua) if (g === f || f.bom !== undefined && g.bom === f.bom) g.baDa = true;
      this.mcTrungBa(f);
    }
    // Bản sao của bà: cùng luật (mỗi quả bom trúng một lần), chạy bằng cách đổi chỗ tạm với bà thật (baDoi())
    for (const f of mc.lua) {
      if (f.p < 0 || f.saoDa || !this.oCuaBa(mc.baSao, f.i, f.j)) continue;
      for (const g of mc.lua) if (g === f || f.bom !== undefined && g.bom === f.bom) g.saoDa = true;
      this.baDoi(() => this.mcTrungBa(f));
    }
    mc.lua = mc.lua.filter((f) => f.con > 0);
    if (!hoat) return;
    // Hang sinh quái theo đợt
    HANG_MC.forEach((h, k) => {
      if (mc.hangDem[k]! >= QUAI_HANG_TONG) return;
      mc.hang[k]! -= dt;
      if (mc.hang[k]! > 0) return;
      mc.hang[k] = QUAI_CACH;
      if (mc.quai.filter((q) => q.hang === k && q.chet === undefined).length >= QUAI_TOI_DA) return;
      if (this.mcSoQuai() >= QUAI_TONG_TOI_DA) return;
      // Quái chui ra ô trống cạnh hang (ô đó không có người / quái / bom)
      const ra = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).map(([x, y]) => ({ i: h.i + x, j: h.j + y }))
        .filter((o) => !oCung(oMc(o.i, o.j)) && !oTrongVao(o.i, o.j) && !this.oBa(o.i, o.j) && !this.mcChiem(o.i, o.j) && !mc.bom.some((b) => b.i === o.i && b.j === o.j));
      if (ra.length) { const o = ra[Math.floor(Math.random() * ra.length)]!; this.mcSinhQuai(o.i, o.j, k); mc.hangDem[k]!++; }
      else mc.hang[k] = 1;
    });
    for (const q of [...mc.quai]) if (q.chet === undefined) this.mcQuai(q, dt);
    this.mcBa(dt);
    // Cứu người (đang cháy / trong bong bóng, hoặc đã gục chờ cứu): đồng đội cầm xô nước (dập lửa) / kiếm, kim châm (chọc bong bóng) đứng ở ô bên cạnh
    this.nguoi.forEach((n, p) => {
      const s = mc.nv[p]!;
      const kieu = s.guc ?? s.trang?.loai;
      if (!kieu) return;
      const q = this.nguoi.findIndex((m, k) => {
        const sk = mc.nv[k]!;
        if (k === p || m.vang || m.het || sk.trang || hyp(m.x - n.x, m.y - n.y) >= CUU_MC_BK) return false;
        if ((kieu === 'chay' ? sk.xo : sk.kim) <= 0) return false;
        // Phải bấm B / Y mới cứu (đồ tự chọn theo kiểu: cháy → xô nước, bong bóng → kim châm)
        const c = mc.nv[k]!.cuuNut;
        return !!c && this.t - c.t <= 0.3;
      });
      if (q < 0) return;
      if (kieu === 'chay') mc.nv[q]!.xo--;
      else mc.nv[q]!.kim--;
      this.mcDuocCuu(p, q);
    });
    // Nhặt kiếm / xô nước và vật phẩm rơi từ ô bí ẩn
    this.nguoi.forEach((n, p) => {
      const s = mc.nv[p]!;
      if (n.vang || n.het || s.trang || n.bay || !trongMeCung(n.x, n.y)) return;
      for (const d of mc.doCuu) {
        const t = tamO(d.i, d.j);
        if (d.cho > 0 || hyp(n.x - t.x, n.y - t.y) >= VP_MC_BK) continue;
        s[d.loai] += MC_DO_THEM;
        d.cho = DO_MC_HOI;
        this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text: d.loai === 'kim' ? `📍 ${n.ten} +${MC_DO_THEM} KIM CHÂM (${s.kim})` : `🪣 ${n.ten} +${MC_DO_THEM} XÔ NƯỚC (${s.xo})`, mau: n.mau, t: 0 });
      }
      const k = mc.vp.findIndex((v) => { const t = tamO(v.i, v.j); return hyp(n.x - t.x, n.y - t.y) < VP_MC_BK; });
      if (k < 0) return;
      // Mạng đã đủ thì để lại trên ô
      if (mc.vp[k]!.loai === 'mang' && s.mang >= MANG_TOI_DA) return;
      const v = mc.vp.splice(k, 1)[0]!;
      let text: string;
      if (v.loai === 'mang') { s.mang++; text = `❤ ${n.ten} +1 MẠNG (${1 + s.mang}♥)`; }
      else if (v.loai === 'tui') { for (const l of LOAI_BOM) s.bom[l] += MC_BOM_THEM; text = `💣 ${n.ten} NHẶT TÚI BOM: +${MC_BOM_THEM} MỖI LOẠI`; }
      else { s[v.loai] += MC_DO_THEM; text = v.loai === 'xo' ? `🪣 ${n.ten} +${MC_DO_THEM} XÔ NƯỚC (${s.xo})` : `📍 ${n.ten} +${MC_DO_THEM} KIM CHÂM (${s.kim})`; }
      this.am.phat('anTao');
      this.chu.push({ id: this.id++, x: n.x, y: n.y - 260, text, mau: v.loai === 'mang' ? '#ff7aa8' : '#ffd23f', t: 0 });
    });
  }

  // ─── Bà phù thuỷ (quái chính mê cung bom): cưỡi ngọc 4 sao bay khắp mê cung, ném bom vào người chơi, hồi sinh 2 lần ───

  /** Bà phù thuỷ chưa bị hạ hẳn (còn mang viên ngọc 4 sao, kể cả lúc đang chờ hồi sinh) */
  get baSong(): boolean {
    return banDoHt === 'sa' && !this.mc.ba.chet;
  }

  /** Tâm viên ngọc bà cưỡi, chiếu xuống mặt đất (bà vẽ cao hơn BA_BAY_CAO) */
  viTriBa(ba = this.mc.ba): { x: number; y: number } {
    return { x: ba.x, y: ba.y - 10 };
  }

  /** Hệ số nhanh của bà: mỗi lần hồi sinh bay và ném nhanh thêm BA_HOI_TANG; lần hồi sinh cuối giữ như lần trước rồi nhân riêng (bay BA_CUOI_TOC, ném BA_CUOI_NEM, xem baCuoi()) */
  heSoBa(): number {
    if (this.mc.ba.sao) return BA_SAO_NEM;
    return BA_HOI_TANG ** Math.min(this.mc.ba.hoiSinh, BA_HOI_SINH - 1);
  }

  /** Bà đang ở mạng cuối (đã hồi sinh đủ BA_HOI_SINH lần): chỉ lượn quanh lối ra để canh lối ra, bay nhanh gấp BA_CUOI_TOC, ném nhanh gấp BA_CUOI_NEM */
  baCuoi(): boolean {
    return !this.mc.ba.sao && this.mc.ba.hoiSinh >= BA_HOI_SINH;
  }

  /** Nhân vật nhìn thấy bà: trên camera, cùng khối đất, trong tầm nhìn cộng BA_SANG (viên ngọc bà cưỡi phát sáng) */
  private baThay(ba = this.mc.ba): boolean {
    const v = this.viTriBa(ba);
    return this.nvThay(v.x, v.y - 300, 500, BA_SANG);
  }

  /** Ô (i, j) là ô bà đang bay trên / đang bay tới (khi bà chưa bị hạ hẳn): người, quái không vào, bom không đáp vào được, ngọn lửa trên ô này trúng bà */
  private oBa(i: number, j: number): boolean {
    if (banDoHt !== 'sa') return false;
    return this.oCuaBa(this.mc.ba, i, j) || this.oCuaBa(this.mc.baSao, i, j);
  }

  /** Ô (i, j) là ô bà `ba` (bà thật hoặc bản sao, chưa bị hạ hẳn) đang bay trên / đang bay tới */
  private oCuaBa(ba: BaMc | null, i: number, j: number): boolean {
    if (!ba || ba.chet) return false;
    if (i === ba.ti && j === ba.tj) return true;
    const o = oCua(ba.x, ba.y);
    return i === o.i && j === o.j;
  }

  /** Khung sprite hiện tại của bà: 0 ngồi · 1 giơ bom · 2 nâng bom · 3 ném */
  khungBa(ba = this.mc.ba): number {
    const pha = ba.pha;
    return pha < 0 ? 0 : pha < BA_PHA[0]! ? 1 : pha < BA_PHA[1]! ? 2 : 3;
  }

  /** Số người chơi còn đứng (chưa gục) trong lưới mê cung */
  private soSongMc(): number {
    let k = 0;
    this.nguoi.forEach((n, p) => { if (!n.vang && !n.het && this.oMeCung(p)) k++; });
    return k;
  }

  /** Ô (i, j) sắp dính bom của người chơi (bom đã chạm đất: lửa / nước dọc hàng / cột tới tầm tia, bom nổ vùng 3 × 3): bà né */
  private mcNguyBa(i: number, j: number): boolean {
    for (const b of this.mc.bom) {
      if (b.p < 0 || b.t < bayBom(b)) continue;
      if (b.loai === 'no') { if (Math.max(Math.abs(i - b.i), Math.abs(j - b.j)) <= BOM_NO_BK) return true; continue; }
      if (i !== b.i && j !== b.j) continue;
      const d = Math.abs(i - b.i) + Math.abs(j - b.j);
      if (d > b.tam) continue;
      const hi = Math.sign(i - b.i), hj = Math.sign(j - b.j);
      let chan = false;
      for (let k = 1; k < d; k++) if (oCung(oMc(b.i + hi * k, b.j + hj * k))) { chan = true; break; }
      if (!chan) return true;
    }
    return false;
  }

  /** Bà bay vào được ô (i, j): bay xuyên thùng gỗ / ô bí ẩn (và bom), không xuyên gạch / hang; không vào ô có người / quái */
  private baDiDuoc(i: number, j: number): boolean {
    if (i < 0 || j < 0 || i >= MC_COT || j >= MC_HANG) return false;
    const c = oMc(i, j);
    return c !== '#' && c !== 'H' && !this.mcChiem(i, j) && !this.oCuaBa(this.mc.baSao, i, j);
  }

  /** Ngọn lửa / nước / nổ của người chơi trên ô bà: lửa / nước trừ 1, bom nổ trừ 2; hết máu thì ngã, còn lượt thì hồi sinh tại chỗ
   *  (nhanh thêm BA_HOI_TANG), hết lượt thì bị hạ hẳn, viên ngọc 4 sao rơi xuống ô đó */
  private mcTrungBa(f: LuaMc): void {
    const ba = this.mc.ba;
    if (ba.hp <= 0) return;
    const v = this.viTriBa();
    const mat = f.loai === 'no' ? 2 : 1;
    ba.hp = Math.max(0, ba.hp - mat);
    ba.trung = 0.4;
    this.chu.push({ id: this.id++, x: v.x, y: v.y - 560, text: `-${mat} ❤`, mau: '#ff6b6b', t: 0 });
    if (ba.hp > 0) return;
    ba.tChet = 0;
    ba.pha = -1;
    for (const [dx, dy] of [[0, -200], [-120, -400], [120, -320]] as const) this.vet.push({ id: this.id++, x: v.x + dx, y: v.y + dy, t: 0, loai: 'chay', co: 1.6 });
    this.rungMan(0.4, 14);
    this.am.phat('meChet');
    if (ba.sao) {
      // Bản sao chỉ có 1 mạng: bị hạ hẳn, không rơi ngọc; BA_SAO_CHO giây sau bà mới đẻ được bản sao mới
      ba.chet = true;
      this.mc.baSaoCho = BA_SAO_CHO;
      if (!this.nguoi[f.p]!.vang) this.congDiem(f.p, Math.round(BA_DIEM / 2), v.x, v.y - 800, `🧙 +${Math.round(BA_DIEM / 2)}`);
      return;
    }
    if (!this.nguoi[f.p]!.vang) this.congDiem(f.p, BA_DIEM, v.x, v.y - 800, `🧙 +${BA_DIEM}`);
    const con = BA_HOI_SINH - ba.hoiSinh;
    if (con > 0) {
      // Còn lượt: nằm chờ tại chỗ (vẫn giữ ngọc), hết giờ thì bay lên lại ở góc dưới trái
      ba.hoi = BA_HOI_T;
      this.chu.push({ id: this.id++, x: v.x, y: v.y - 700, text: `💥 BÀ PHÙ THUỶ NGÃ! CÒN ${con} LẦN HỒI SINH`, mau: '#ffd23f', t: 0 });
      return;
    }
    ba.chet = true;
    // Bà thật bị hạ hẳn: bản sao (nếu còn) tan theo
    const sao = this.mc.baSao;
    if (sao && !sao.chet) {
      sao.chet = true; sao.tChet = 0;
      const w = this.viTriBa(sao);
      this.vet.push({ id: this.id++, x: w.x, y: w.y - 300, t: 0, loai: 'chay', co: 1.4 });
    }
    // Viên ngọc 4 sao rơi xuống ô bà bị hạ (ô lối ra thì sang ô kế bên)
    const o = this.oRoiNgocMc(), t = tamO(o.i, o.j);
    // Bà bị hạ khi đang bay trên thùng / ô bí ẩn: ô đó vỡ luôn để nhặt được ngọc
    const c = oMc(o.i, o.j);
    if (c === 'w' || c === '?') this.mcPha(o.i, o.j);
    const ng = this.vatPham.find((x) => x.loai === 'ngoc' && x.sao === MC_NGOC_SAO);
    if (ng) { ng.x = t.x; ng.y = t.y + 60; }
    this.chu.push({ id: this.id++, x: v.x, y: v.y - 700, text: '💥 BÀ PHÙ THUỶ ĐÃ BỊ HẠ! NHẶT NGỌC 4 SAO!', mau: '#ffd23f', t: 0 });
    this.nguoi.forEach((_, q) => this.chuongLenTroi(q));
  }

  /** Ô viên ngọc 4 sao rơi xuống khi bà bị hạ hẳn: ô bà đang bay; bà ở ngay ô lối ra (mạng cuối canh lối ra) thì lấy ô gần nhất không phải gạch / hang,
   *  ưu tiên ô trống. Ngọc nằm ở ô lối ra thì bị cổng xoáy che mất, bước tới nhặt lại bị dịch chuyển ra ngoài trước khi nhặt được */
  private oRoiNgocMc(): { i: number; j: number } {
    const o = oCua(this.mc.ba.x, this.mc.ba.y);
    if (o.i !== O_RA_MC.i || o.j !== O_RA_MC.j) return o;
    let kq = o, gan = Infinity;
    for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
      const c = oMc(i, j);
      if (c === '#' || c === 'H' || (i === o.i && j === o.j)) continue;
      const d = Math.abs(i - o.i) + Math.abs(j - o.j) + (oCung(c) ? 0.5 : 0);
      if (d < gan) { gan = d; kq = { i, j }; }
    }
    return kq;
  }

  /** Mỗi khung (khi có người ở mê cung): bay theo ô (xuyên thùng, không xuyên gạch) đuổi người gần nhất tới khi cách ≤ BA_GAN ô, né bom người chơi;
   *  nhìn thấy người trong BA_TAM ô thì dừng lại giơ bom → nâng bom → ném vào ô người đó (1 trong 3 loại bom như người chơi) */
  private mcBa(dt: number): void {
    const mc = this.mc;
    this.mcBaMot(dt);
    // Mạng cuối (canh lối ra): cứ BA_SAO_CHO giây đẻ 1 bản sao (chỉ 1 bản sao cùng lúc), bản sao đi tìm đánh người chơi
    if (mc.baSao?.chet && mc.baSao.tChet >= BA_CHET_T) mc.baSao = null;
    if (this.baCuoi() && !mc.ba.chet && mc.ba.hp > 0 && !mc.baSao) {
      mc.baSaoCho -= dt;
      if (mc.baSaoCho <= 0) this.deBaSao();
    }
    if (mc.baSao) this.baDoi(() => this.mcBaMot(dt));
  }

  /** Chạy `f` với bản sao đứng ở chỗ bà thật (this.mc.ba = bản sao, this.mc.baSao = bà thật) rồi đổi lại */
  private baDoi(f: () => void): void {
    const mc = this.mc;
    if (!mc.baSao) return;
    const goc = mc.ba;
    mc.ba = mc.baSao; mc.baSao = goc;
    try { f(); } finally { mc.baSao = mc.ba; mc.ba = goc; }
  }

  /** Bà (mạng cuối) đẻ bản sao ở ô bay được kề bên (không có thì thử lại sau 1s): 1 mạng, không cưỡi ngọc, bay nhanh gấp BA_SAO_TOC, ném nhanh gấp BA_SAO_NEM (1/3 bà thật ở lần hồi sinh thứ 2), đi tìm đánh người chơi */
  private deBaSao(): void {
    const mc = this.mc, ba = mc.ba;
    const ke = ([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]] as const)
      .map(([x, y]) => ({ i: ba.ti + x, j: ba.tj + y }))
      .filter((o) => this.baDiDuoc(o.i, o.j) && !this.oCuaBa(ba, o.i, o.j));
    if (!ke.length) { mc.baSaoCho = 1; return; }
    const o = ke[Math.floor(Math.random() * ke.length)]!, t = tamO(o.i, o.j);
    mc.baSao = { ...taoBa(), x: t.x, y: t.y, ti: o.i, tj: o.j, hoiSinh: 0, nem: 2, lat: ba.lat, sao: true };
    mc.baSaoCho = BA_SAO_CHO;
    const v = this.viTriBa(mc.baSao);
    this.vet.push({ id: this.id++, x: v.x, y: v.y - 300, t: 0, loai: 'chay', co: 1.6 });
    this.rungMan(0.25, 8);
  }

  private mcBaMot(dt: number): void {
    const ba = this.mc.ba;
    if (ba.chet) { ba.tChet += dt; return; }
    ba.trung = Math.max(0, ba.trung - dt);
    const nhanh = this.heSoBa();
    if (ba.hp <= 0) {
      ba.tChet += dt;
      ba.hoi -= dt;
      if (ba.hoi > 0) return;
      ba.hoiSinh++;
      ba.hp = BA_HP;
      if (this.baCuoi()) this.mc.baSaoCho = BA_SAO_CHO;
      ba.nem = 1;
      ba.pha = -1;
      // Hồi sinh ở góc dưới trái (ô lối ra); ô đó đang có người / quái thì ô bay được gần nhất
      const cu = this.viTriBa();
      this.vetGa({ id: this.id++, x: cu.x, y: cu.y - 200, t: 0, loai: 'bui', co: 1.6 });
      let o = O_RA_MC;
      if (!this.baDiDuoc(o.i, o.j)) {
        let gan = Infinity;
        for (let j = 0; j < MC_HANG; j++) for (let i = 0; i < MC_COT; i++) {
          const d = Math.abs(i - O_RA_MC.i) + Math.abs(j - O_RA_MC.j);
          if (d < gan && this.baDiDuoc(i, j)) { gan = d; o = { i, j }; }
        }
      }
      const t = tamO(o.i, o.j);
      ba.x = t.x; ba.y = t.y; ba.ti = o.i; ba.tj = o.j; ba.dang = false;
      const v = this.viTriBa();
      this.vet.push({ id: this.id++, x: v.x, y: v.y - 300, t: 0, loai: 'chay', co: 1.8 });
      this.rungMan(0.3, 10);
      const xN = (k: number) => k.toFixed(2).replace(/\.?0+$/, '');
      this.chu.push({ id: this.id++, x: v.x, y: v.y - 700, text: this.baCuoi()
        ? `🧙 BÀ PHÙ THUỶ HỒI SINH LẦN CUỐI! CANH LỐI RA · BAY NHANH x${xN(this.heSoBa() * BA_CUOI_TOC)} · NÉM NHANH x${xN(this.heSoBa() * BA_CUOI_NEM)}`
        : `🧙 BÀ PHÙ THUỶ HỒI SINH! (${ba.hoiSinh}/${BA_HOI_SINH}) · BAY & NÉM NHANH x${xN(this.heSoBa())}`, mau: '#c9a2ff', t: 0 });
      return;
    }
    const v = this.viTriBa();
    // Người chơi gần nhất trong mê cung (không ẩn / gục), tính theo số ô
    let muc: NguoiChoi | null = null;
    let gan = Infinity;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n) || !trongMeCung(n.x, n.y)) continue;
      const o = oCua(n.x, n.y);
      const d = Math.abs(o.i - ba.ti) + Math.abs(o.j - ba.tj);
      if (d < gan) { gan = d; muc = n; }
    }
    // Sẵn sàng ném (chỉ ra chiêu khi nhân vật nhìn thấy bà, người trong BA_TAM ô): tới tâm ô thì dừng lại ném
    if (ba.pha < 0) ba.nem -= dt;
    const nemDuoc = ba.pha < 0 && ba.nem <= 0 && !!muc && gan <= BA_TAM && this.baThay();
    // Bay: tới tâm ô đang bay tới rồi chọn ô kế (né ô sắp dính bom; đuổi người khi xa hơn BA_GAN ô); đang ném thì đứng yên
    if (ba.dang || ba.pha < 0) {
      const cuoi = this.baCuoi();
      // Mạng cuối: khoảng cách (số ô) tới ô lối ra; bà chỉ lượn trong BA_CUOI_BK ô quanh lối ra
      const dRa = (i: number, j: number) => Math.abs(i - O_RA_MC.i) + Math.abs(j - O_RA_MC.j);
      let con = BA_TOC * (ba.sao ? BA_SAO_TOC : nhanh * (cuoi ? BA_CUOI_TOC : 1)) * dt;
      for (let g = 0; g < 3 && con > 0; g++) {
        if (!ba.dang) {
          if (nemDuoc && !this.mcNguyBa(ba.ti, ba.tj)) break;
          const HUONG = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
          let mo = [0, 1, 2, 3].filter((h) => this.baDiDuoc(ba.ti + HUONG[h]![0], ba.tj + HUONG[h]![1]));
          // Mạng cuối: chỉ bước vào ô trong vùng canh lối ra (đang ở ngoài vùng thì chỉ bước lại gần lối ra)
          if (cuoi) {
            const d0 = dRa(ba.ti, ba.tj);
            mo = mo.filter((x) => { const d = dRa(ba.ti + HUONG[x]![0], ba.tj + HUONG[x]![1]); return d <= BA_CUOI_BK || d < d0; });
          }
          let h = -1;
          if (cuoi && !this.mcNguyBa(ba.ti, ba.tj)) {
            // Canh lối ra: người lại gần lối ra thì bay chặn sát người đó; ở ngoài vùng thì bay về lối ra; không thì lượn ngẫu nhiên quanh lối ra
            const o = muc ? oCua(muc.x, muc.y) : null;
            let buoc = -1;
            if (o && dRa(o.i, o.j) <= BA_CUOI_BK + 1 && gan > 1) buoc = this.baDuong(ba.ti, ba.tj, o.i, o.j, 1);
            else if (dRa(ba.ti, ba.tj) > BA_CUOI_BK) buoc = this.baDuong(ba.ti, ba.tj, O_RA_MC.i, O_RA_MC.j, 1);
            if (buoc >= 0 && mo.includes(buoc) && !this.mcNguyBa(ba.ti + HUONG[buoc]![0], ba.tj + HUONG[buoc]![1])) h = buoc;
            else if (!(o && dRa(o.i, o.j) <= BA_CUOI_BK + 1)) {
              const an = mo.filter((x) => !this.mcNguyBa(ba.ti + HUONG[x]![0], ba.tj + HUONG[x]![1]));
              if (an.length && Math.random() < 0.6) h = an[Math.floor(Math.random() * an.length)]!;
            }
          } else if (this.mcNguyBa(ba.ti, ba.tj)) {
            const an = mo.filter((x) => !this.mcNguyBa(ba.ti + HUONG[x]![0], ba.tj + HUONG[x]![1]));
            const ds = an.length ? an : mo;
            if (ds.length) h = ds[Math.floor(Math.random() * ds.length)]!;
          } else if (muc && gan > BA_GAN) {
            const o = oCua(muc.x, muc.y);
            const buoc = this.baDuong(ba.ti, ba.tj, o.i, o.j);
            if (buoc >= 0 && mo.includes(buoc) && !this.mcNguyBa(ba.ti + HUONG[buoc]![0], ba.tj + HUONG[buoc]![1])) h = buoc;
          }
          if (h < 0) break;
          ba.huong = h;
          if (HUONG[h]![0]) ba.lat = HUONG[h]![0] < 0;
          ba.ti += HUONG[h]![0];
          ba.tj += HUONG[h]![1];
          ba.dang = true;
        }
        const t = tamO(ba.ti, ba.tj);
        const dx = t.x - ba.x, dy = t.y - ba.y, d = Math.abs(dx) + Math.abs(dy);
        if (d <= con) { ba.x = t.x; ba.y = t.y; con -= d; ba.dang = false; }
        else { ba.x += Math.sign(dx) * con; ba.y += Math.sign(dy) * con; con = 0; }
      }
    }
    if (ba.pha < 0) {
      if (!nemDuoc || ba.dang || !muc) return;
      ba.pha = 0;
      ba.loai = LOAI_BOM[Math.floor(Math.random() * LOAI_BOM.length)]!;
      ba.lat = muc.x < v.x;
      return;
    }
    const truoc = ba.pha;
    const nhanhNem = nhanh * (this.baCuoi() ? BA_CUOI_NEM : 1);
    ba.pha += dt * nhanhNem;
    if (muc) ba.lat = muc.x < v.x;
    // Vừa sang khung ném: bom rời tay, bay tới ô người chơi (ô chắn / đã có bom thì thôi)
    if (truoc < BA_PHA[1]! && ba.pha >= BA_PHA[1]! && muc) {
      const o = oCua(muc.x, muc.y);
      if (!oCung(oMc(o.i, o.j)) && !this.mc.bom.some((b) => b.i === o.i && b.j === o.j) && !this.oBa(o.i, o.j)) {
        // Bom nổ (vùng 3 × 3) mà trùm cả hai người đang đứng (chơi 2 người) thì đổi sang lửa / nước: một quả bom không hạ cả đội
        if (ba.loai === 'no' && this.soSongMc() >= 2 && this.nguoi.every((n, p) => {
          if (n.vang || n.het || !this.oMeCung(p)) return true;
          const c = oCua(n.x, n.y);
          return Math.max(Math.abs(c.i - o.i), Math.abs(c.j - o.j)) <= BOM_NO_BK;
        })) ba.loai = Math.random() < 0.5 ? 'lua' : 'nuoc';
        const tay = BA_TAY[3]!;
        this.mc.bom.push({ id: this.id++, p: -1, loai: ba.loai, i: o.i, j: o.j, x0: v.x + tay[0] * BA_TO * (ba.lat ? -1 : 1), y0: v.y - BA_BAY_CAO + tay[1] * BA_TO, t: 0, bay: BA_BOM_BAY, ngoi: ngoiNgauNhien(), tam: tamNgauNhien() });
        this.am.phat('da');
      }
    }
    if (ba.pha >= BA_PHA[2]!) { ba.pha = -1; ba.nem = BA_NEM_CACH / nhanhNem; }
  }

  /** Hướng bước đầu (0 phải · 1 trái · 2 xuống · 3 lên) trên đường bay ngắn nhất của bà từ ô (ai, aj) tới cách ô (bi, bj) ≤ `toi` ô (BFS, xuyên thùng); -1 = không có */
  private baDuong(ai: number, aj: number, bi: number, bj: number, toi = BA_GAN): number {
    const HUONG = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
    const dau = new Map<number, number>();
    const k0 = aj * MC_COT + ai;
    dau.set(k0, -1);
    const hang = [k0];
    for (let h = 0; h < hang.length; h++) {
      const k = hang[h]!, i = k % MC_COT, j = (k - i) / MC_COT;
      if (Math.abs(i - bi) + Math.abs(j - bj) <= toi && k !== k0) return dau.get(k)!;
      for (let x = 0; x < 4; x++) {
        const ni = i + HUONG[x]![0], nj = j + HUONG[x]![1], nk = nj * MC_COT + ni;
        if (dau.has(nk) || !this.baDiDuoc(ni, nj)) continue;
        dau.set(nk, k === k0 ? x : dau.get(k)!);
        hang.push(nk);
      }
    }
    return -1;
  }

  /** Quái mê cung (Số 19, Khỉ đột, Quỷ canh cổng): đi từng ô (không qua ô chắn / bom đã chạm đất; quỷ bay qua thùng / ô bí ẩn),
   *  đánh hơi người thì hay đi về phía đó; đứng thẳng hàng / cột với người trong tầm thì vận chiêu rồi bắn dọc hàng / cột; chạm thì đánh */
  private mcQuai(q: QuaiMc, dt: number): void {
    const dl = QUAI_DL[q.loai];
    q.ph += dt * 6;
    q.choCan = Math.max(0, q.choCan - dt);
    q.hoiChieu = Math.max(0, q.hoiChieu - dt);
    q.danh = Math.max(0, q.danh - dt);
    q.ban = Math.max(0, q.ban - dt);
    if (q.ra > 0) { q.ra -= dt; return; }
    if (q.nap > 0) {
      q.nap -= dt;
      if (q.nap <= 0) this.mcQuaiBan(q);
      return;
    }
    if (q.ban > 0) return;
    const HUONG = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
    const diDuoc = (i: number, j: number) => {
      return !oCung(oMc(i, j)) && !oTrongVao(i, j) && !this.oBa(i, j) && !this.mcChiem(i, j, -1, q) && !this.mc.bom.some((b) => b.i === i && b.j === j && b.t >= bayBom(b));
    };
    // Người trong mê cung (không ẩn / gục) gần nhất theo ô
    let muc: { i: number; j: number } | null = null;
    let gan = dl.ngui + 1;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n) || !trongMeCung(n.x, n.y)) continue;
      const o = oCua(n.x, n.y);
      const d = Math.abs(o.i - q.ti) + Math.abs(o.j - q.tj);
      if (d < gan) { gan = d; muc = o; }
    }
    // Đứng ở tâm ô, thẳng hàng / cột với người trong tầm, đường không bị chắn: vận chiêu
    const thuChieu = (): boolean => {
      if (q.hoiChieu > 0 || q.danh > 0) return false;
      for (const n of this.nguoi) {
        if (n.vang || this.khuat(n) || !trongMeCung(n.x, n.y)) continue;
        const o = oCua(n.x, n.y);
        if (o.i !== q.ti && o.j !== q.tj) continue;
        const d = Math.abs(o.i - q.ti) + Math.abs(o.j - q.tj);
        if (d < 1 || d > dl.tam) continue;
        const hi = Math.sign(o.i - q.ti), hj = Math.sign(o.j - q.tj);
        let thong = true;
        for (let k = 1; k < d; k++) if (oCung(oMc(q.ti + hi * k, q.tj + hj * k))) { thong = false; break; }
        if (!thong) continue;
        // Các ô chiêu bay qua: tới hết tầm hoặc tới trước ô chắn
        q.tia = [];
        for (let k = 1; k <= dl.tam; k++) {
          const i = q.ti + hi * k, j = q.tj + hj * k;
          if (oCung(oMc(i, j))) break;
          q.tia.push({ i, j });
        }
        if (hi) q.lat = hi < 0;
        q.nap = dl.nap;
        return true;
      }
      return false;
    };
    if (!q.dang && thuChieu()) return;
    let con = dl.toc * dt;
    for (let g = 0; g < 4 && con > 0; g++) {
      if (!q.dang) {
        const mo = [0, 1, 2, 3].filter((h) => diDuoc(q.ti + HUONG[h]![0], q.tj + HUONG[h]![1]));
        if (!mo.length) break;
        let h: number;
        if (muc && Math.random() < dl.duoi) {
          h = mo.reduce((a, b) => {
            const da = Math.abs(q.ti + HUONG[a]![0] - muc!.i) + Math.abs(q.tj + HUONG[a]![1] - muc!.j);
            const db = Math.abs(q.ti + HUONG[b]![0] - muc!.i) + Math.abs(q.tj + HUONG[b]![1] - muc!.j);
            return db < da ? b : a;
          });
        } else if (mo.includes(q.huong) && Math.random() < 0.7) h = q.huong;
        else {
          const khongLui = mo.filter((x) => x !== (q.huong ^ 1));
          const ds = khongLui.length ? khongLui : mo;
          h = ds[Math.floor(Math.random() * ds.length)]!;
        }
        q.huong = h;
        if (HUONG[h]![0]) q.lat = HUONG[h]![0] < 0;
        q.ti += HUONG[h]![0];
        q.tj += HUONG[h]![1];
        q.dang = true;
      }
      const t = tamO(q.ti, q.tj);
      const dx = t.x - q.x, dy = t.y - q.y, d = Math.abs(dx) + Math.abs(dy);
      if (d <= con) { q.x = t.x; q.y = t.y; con -= d; q.dang = false; if (thuChieu()) return; }
      else { q.x += Math.sign(dx) * con; q.y += Math.sign(dy) * con; con = 0; }
    }
    if (q.choCan > 0) return;
    for (const n of this.nguoi) {
      if (n.vang || this.khuat(n) || !trongMeCung(n.x, n.y) || hyp(n.x - q.x, n.y - q.y) >= QUAI_CHAM) continue;
      q.choCan = QUAI_HOI;
      q.danh = 0.35;
      if (n.x !== q.x) q.lat = n.x < q.x;
      this.nhanSatThuong(n, QUAI_SAT);
      break;
    }
  }

  /** Hết vận chiêu: Số 19 / Khỉ đột bắn tia dọc các ô đã chọn (ai đứng trên đó trúng, khiên đỡ); quỷ phun cầu lửa: các ô thành lửa (bốc cháy như bom lửa) */
  private mcQuaiBan(q: QuaiMc): void {
    const dl = QUAI_DL[q.loai];
    q.nap = 0;
    q.ban = QUAI_TIA_T;
    q.hoiChieu = dl.hoi;
    const cuoi = q.tia[q.tia.length - 1];
    if (!cuoi) return;
    const t1 = tamO(cuoi.i, cuoi.j);
    const hi = Math.sign(cuoi.i - q.ti), hj = Math.sign(cuoi.j - q.tj);
    const nua = 180;
    this.mc.tia.push({ loai: q.loai, x0: q.x + hi * 70, y0: q.y, x1: t1.x + hi * nua, y1: t1.y + hj * nua, t: 0 });
    if (q.loai === 'quy') {
      for (const o of q.tia) this.mc.lua.push({ i: o.i, j: o.j, loai: 'lua', con: 0.6, p: -2, da: [] });
      this.am.phat('chuong');
      return;
    }
    this.am.phat('chuong');
    this.rungMan(0.12, q.loai === 'khi' ? 8 : 5);
    this.nguoi.forEach((n, p) => {
      if (n.vang || this.khuat(n) || this.trongMb(p)) return;
      const o = oCua(n.x, n.y);
      if (!q.tia.some((x) => x.i === o.i && x.j === o.j)) return;
      this.nhanSatThuong(n, QUAI_TIA_SAT, true, q.loai === 'khi' ? '#c77dff' : '#ff4d4d');
    });
  }

  // ─── Khởi tạo ───

  private taoNguoiChoi(): NguoiChoi[] {
    const dh = DOI_HINH[this.cheNguoi] ?? DOI_HINH.ca2;
    const mot = dh[0] === null || dh[1] === null;
    return [0, 1].map((p) => {
      const vang = dh[p] === null;
      const ki = dh[p] ?? p;
      return {
        vang, ki,
        ten: NHAN_VAT[ki]!.ten, mau: MAU_NV[ki]!,
        hp: vang ? 0 : HP_KHOI_DAU, het: vang, diem: 0, combo: 0, hoiChieu: 0, chumDen: 0, banTrung: 0, banTruot: 0,
        x: MAP / 2 + (mot ? 0 : p === 0 ? -160 : 160), y: MAP / 2 + 120, dich: null, dangDi: false,
        nv: this.taoNhanVat(p, ki), bay: null, mana: MANA_BAN_DAU, bayKhoa: 0, thuongLuc: -999, hoiSoc: 0,
        nhin: { x: p === 0 ? 1 : -1, y: 0 }, cuaCan: false, may: { dang: false, con: 0, hoi: 0 }, suc: 1, satDau: 0, hpMax: HP_NV,
      };
    });
  }

  private taoNhanVat(p: number, ki: number): NhanVat {
    const nv = new NhanVat(NHAN_VAT[ki]!);
    nv.lat = p === 0;
    return nv;
  }

  private docKyLuc(): void {
    try {
      this.kyLuc = Number(localStorage.getItem(KHOA_KY_LUC)) || 0;
    } catch {
      this.kyLuc = 0;
    }
  }
}

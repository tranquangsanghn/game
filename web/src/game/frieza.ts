// Frieza: quái của thần điện (map `THAN` trong ban-do.ts). Không có ai thì đi loanh quanh điện thờ; nhân vật ở bất kỳ đâu trên thần điện thì Frieza đuổi đánh (đấm, chưởng; logic trong Game `capNhatFz()`)
// và cứ ~10s biến thành Golden Frieza 15s (mọi chỉ số ×2). Chỉ Super Bư (hợp thể) đánh Frieza mất máu.
// Đường đi: chuỗi điểm hình chữ U ôm điện thờ (hông trái → sân trước → hông phải), đều nằm ngoài vật cản thần điện (THAN_VAT) nên đi thẳng giữa hai điểm liền nhau.
// Mỗi lượt: đứng thở FZ_NGHI giây rồi chọn ngẫu nhiên một điểm khác trên chuỗi, đi lần lượt qua các điểm ở giữa tới đó.
// File này chỉ có dữ liệu + hàm thuần; Game gọi `capNhatFrieza()` mỗi khung, vẽ ở ve-canvas.ts (`veFrieza()`). Không lưu ván (tải lại thì đứng ở sân trước).
// Sprite: web/public/assets/game/frieza_atlas.png (dựng bằng tools/tao-atlas-frieza.py từ sheet người dùng gửi), 6 khung 80×84, neo đáy giữa, quay mặt PHẢI.
import { hyp, type ChuoiCombo } from './toan';
import type { KhungSprite } from './sprite';
import { THAN, THAN_TL } from './ban-do';

export const SP_FRIEZA: KhungSprite = { atlas: 'assets/game/frieza_atlas.png', atlasW: 480, atlasH: 84, w: 80, h: 84, cot: 6, neoX: 40, neoY: 82 };
export const FZ_KHUNG = { dung: [0, 1], di: [2, 3, 4, 5] } as const;
export const FZ_TEN = 'Frieza';
export const FZ_TEN_VANG = 'Golden Frieza';
export const FZ_TEN_DO = 'Frieza đỏ';

/**
 * Frieza đỏ: máu xuống dưới mỗi mốc FZ_DO_MOC (tỉ lệ máu tối đa của dạng đang có) thì biến thành Frieza đỏ FZ_DO_T giây (sprite Frieza trắng nhuộm đỏ,
 * dùng chiêu của Frieza trắng): không nhận sát thương, mọi đòn đánh vào bị phản lại 100% cho người đánh, FZ_DO_HUT = 60% sát thương được dồn lại (`doHut`), hết dạng đỏ thì cộng vào máu (không giới hạn), sức tấn công gấp FZ_DO_SAT lần Golden Frieza;
 * hết giờ thì về lại dạng trước đó (đang Golden Frieza thì đồng hồ dạng vàng tạm dừng trong lúc đỏ; đang dở biến hình Golden thì biến đỏ được, biến hình tạm dừng rồi chạy tiếp). Mỗi mốc chỉ dùng một lần cả ván, máu hồi lên rồi tụt lại cũng không tính nữa.
 */
/** Mốc biến đỏ: `an` false = trước khi trốn đi ăn hồi máu, true = sau khi ăn xong; tổng cộng 5 lần cả ván */
export const FZ_DO_MOC = [{ m: 0.8, an: false }, { m: 0.4, an: false }, { m: 0.8, an: true }, { m: 0.4, an: true }, { m: 0.2, an: true }];
export const FZ_DO_T = 5;
const FZ_DO_SAT = 3;
/** Frieza đỏ: tỉ lệ sát thương trúng được chuyển thành máu */
export const FZ_DO_HUT = 0.6;
/** Frieza đỏ: tốc độ tấn công (hồi đấm / chưởng, vận chưởng nhanh hơn) gấp FZ_DO_TOC_DANH lần Golden Frieza, tầm chưởng gấp FZ_DO_TAM lần dạng thường (2000, giữ nguyên khi nâng Golden Frieza) */
const FZ_DO_TOC_DANH = 2;
const FZ_DO_TAM = 4;
/** Frieza đỏ: tốc độ chạy / đi gấp FZ_DO_TOC_CHAY lần Golden Frieza */
const FZ_DO_TOC_CHAY = 1.5;
/** Bộ lọc nhuộm đỏ sprite Frieza trắng (ve-canvas `nguon()`, kiểu 'do:') */
export const LOC_FZ_DO = 'do:fz';

/**
 * Chiêu đặc biệt: biến thành Golden Frieza. Sprite web/public/assets/game/golden_frieza.png (tools/tao-atlas-golden-frieza.py từ sheet người dùng gửi),
 * 7 khung 512×768 ngang, chân ở y = 750, ảnh vẽ tay (vẽ có làm mịn), quay mặt TRÁI (ngược pixel Frieza).
 * Khung: 0 đứng thủ thế · 1 khoanh tay tập trung · 2 bùng hào quang · 3 tụ lực trong tay · 4 nâng cầu năng lượng · 5 cầu cực đại · 6 phóng chưởng.
 * Nhân vật nhìn thấy Frieza (`thay`) mà chiêu đã hồi thì đứng yên biến hình (chạy lần lượt khung 0 → 6 theo FZ_VANG_NHIP),
 * xong thì ở dạng vàng FZ_VANG_T giây (đứng / đi dùng khung 0, đi nhanh hơn ×FZ_VANG_TOC), rồi trở lại dạng thường và hồi FZ_VANG_HOI giây.
 */
export const SP_FRIEZA_VANG: KhungSprite = { atlas: 'assets/game/golden_frieza.png', atlasW: 3584, atlasH: 768, w: 512, h: 768, cot: 7, neoX: 256, neoY: 750 };
/** Độ to dạng vàng (thân cao ~520 điểm ảnh nguồn → ~310, to hơn dạng thường ~245) */
export const FZ_VANG_TO = 0.6;
/** Thời gian từng khung biến hình (giây, theo animation.json của sheet) */
const FZ_VANG_NHIP = [0.4, 0.35, 0.3, 0.3, 0.3, 0.45, 0.6];
const FZ_VANG_BIEN_T = FZ_VANG_NHIP.reduce((a, b) => a + b, 0);
/** Khung bùng hào quang / phóng chưởng (Game nổ, rung màn ở các khung này) */
export const FZ_VANG_AURA = 2;
const FZ_VANG_PHONG = 6;
/** Ở dạng vàng bao lâu (giây), hồi chiêu sau khi trở lại dạng thường (nghỉ 15s giữa 2 lần, tồn tại 30s) */
export const FZ_VANG_T = 30;
const FZ_VANG_HOI = 15;
/** Dạng vàng: phòng thủ (nhận ÷FZ_VANG_GAP) và tự hồi máu gấp FZ_VANG_GAP; riêng máu gấp FZ_VANG_MAU, sát thương đấm / chưởng riêng (FZ_SAT_VANG / FZ_CHUONG_SAT_VANG), tốc độ đi / chạy / đánh / hồi chưởng gấp FZ_VANG_TOC */
export const FZ_VANG_GAP = 2.5;
/** Dạng vàng: máu (tối đa và hiện có theo tỉ lệ) gấp FZ_VANG_MAU (= 2,5 giảm 30%) */
const FZ_VANG_MAU = 1.75;
/** Dạng vàng: cộng thêm FZ_VANG_THEM máu (tối đa và hiện có) sau khi nhân FZ_VANG_MAU (7000 × 1,75 + 4750 = 17000 máu tối đa) */
const FZ_VANG_THEM = 4750;
/** Dạng vàng: tốc độ (đi / chạy, đánh, hồi chưởng) chỉ gấp FZ_VANG_TOC (thấp hơn FZ_VANG_GAP để Super Bư còn trụ được) */
const FZ_VANG_TOC = 1.3;
/** Frieza trắng (dạng thường): tốc độ đi / chạy / bay gấp FZ_TRANG_TOC lần bản cũ (tốc độ đánh không đổi) */
const FZ_TRANG_TOC = 2;
/** Độ to (nhân khung 80 điểm ảnh; thân cao ~70 → ~245, nhỉnh hơn Mabu / Zinbu) */
export const FZ_TO = 3.5;
/** Tốc độ đi bộ thật (px/s; nhân vật đi bộ 460) */
const FZ_TOC = 170;
/** Đứng thở giữa hai lượt đi (giây, ngẫu nhiên trong khoảng) */
const FZ_NGHI: [number, number] = [1.5, 4];
/** Nhịp animation (khung / giây) */
const FZ_FPS_DI = 7;
const FZ_FPS_DUNG = 1.5;

/**
 * Chỉ số chiến đấu của Frieza (dạng thường; dạng vàng nhân FZ_VANG_GAP qua `fzGap()`).
 * Mabu / Zinbu (kể cả chưa hợp thể) và Super Bư đánh Frieza đều mất máu (Game `trungFz()`), qua giáp FZ_GIAP. Máu / mana mang vào thần điện giữ nguyên (không đặt lại), trung bình mỗi người ~3000 máu ⇒ Super Bư ~18000 máu (3 × tổng).
 * Đấm 450 (Super Bư ×4,5) mỗi 0,4s qua giáp 50% ≈ 560 sát thương / giây: dạng thường 7000 máu mất ~13s đánh liên tục (trừ hồi 10 / s);
 * Mabu / Zinbu chưa hợp thể đấm 50 qua giáp ≈ 62 / giây ⇒ ~110s. Dạng vàng (30s): máu tối đa 17000, phòng thủ / hồi máu ×2,5 (đấm thường chỉ ngang hồi 25 / s,
 * Super Bư vẫn ~225 / s), tốc độ ×1,3 để Super Bư còn né được.
 * Frieza đánh Mabu / Zinbu: dạng thường Đấm 300 (nhận 150), chưởng 1100 (nhận 550); Golden Frieza Đấm 700 (nhận 350), chưởng 2500 (nhận 1250).
 */
export const FZ_HP = 7000;
/** Tỉ lệ máu tối đa dạng vàng / dạng thường (= (FZ_HP × FZ_VANG_MAU + FZ_VANG_THEM) / FZ_HP) */
const FZ_VANG_TL = FZ_VANG_MAU + FZ_VANG_THEM / FZ_HP;
const FZ_SAT = 300;
const FZ_CHUONG_SAT = 1100;
/** Golden Frieza: đấm / chưởng (sát thương gốc, nhân vật nhận 50%) */
const FZ_SAT_VANG = 700;
const FZ_CHUONG_SAT_VANG = 2500;
/** Hệ số combo theo thứ tự đòn (đòn n dùng phần tử n − 1, quá cuối mảng thì giữ phần tử cuối): dạng thường tới ×5, dạng vàng tới ×3 */
export const FZ_COMBO = [1, 1.5, 2, 3, 4, 5];
export const FZ_COMBO_VANG = [1, 1.5, 2, 3];
/** Combo đấm + chưởng (chung một chuỗi, hệ số `FZ_COMBO` / `FZ_COMBO_VANG`): đòn trúng cùng người trong ngần này giây kể từ phát trúng trước thì nối chuỗi */
export const FZ_COMBO_CUA = 4;
/** Tốc độ chạy khi đánh (px/s; nhân vật chạy 460, dạng vàng ×2 = 520 nhanh hơn chạy bộ, phải bay để né) */
export const FZ_TOC_DANH = 260;
/** Giây giữa 2 đòn đấm / đá, hồi chưởng */
export const FZ_HOI = 0.9;
export const FZ_CHUONG_HOI = 2;
export const FZ_HOI_MAU = 10;
/** Bị đánh thì ngừng tự hồi máu và ngừng +máu theo thời gian, chỉ hồi lại khi không bị đánh chừng này giây */
export const FZ_HOI_CHO = 2;
/** Máu dưới FZ_HOI_DUOI (cả trên thần điện lẫn lúc truy sát) (tỉ lệ máu tối đa) thì Frieza bỏ đánh đi kiếm táo / đậu thần ăn, tới khi máu đạt FZ_HOI_TREN (150% máu tối đa) thì quay lại đánh.
 *  Mỗi lần ăn hồi một phần máu tối đa: đậu thần FZ_AN_DAU, táo FZ_AN_TAO (không giới hạn). Như Cell đỏ: không có táo / đậu thì bay tới cây, vận chưởng bắn đổ cây cho rơi đậu, nhân vật lại gần thì dịch chuyển sang cây khác */
export const FZ_HOI_DUOI = 0.2;
export const FZ_HOI_TREN = 1.5;
/** Cả ván Frieza chỉ trốn đi ăn hồi máu tối đa FZ_HOI_LAN lần (`Frieza.hoiLan`, lưu ván) */
export const FZ_HOI_LAN = 1;
/** Frieza trắng máu dưới FZ_TRON_DUOI (tỉ lệ máu tối đa) mà chưa hồi xong biến hình thì bỏ chạy câu giờ (chạy ra xa người gần nhất, không đi ăn)
 *  tới khi hồi xong thì biến Golden Frieza ngay, hoặc tới khi hoá Frieza đỏ; cả ván chỉ FZ_TRON_LAN lần (`Frieza.tronLan`, lưu ván) */
export const FZ_TRON_DUOI = 0.3;
export const FZ_TRON_LAN = 1;
export const FZ_AN_DAU = 0.2;
export const FZ_AN_TAO = 0.1;
/** Đang trốn đi ăn hồi máu thì mỗi táo / đậu thần hồi gấp FZ_AN_GAP lần (như Cell đỏ được gấp khi trốn đi ăn) */
export const FZ_AN_GAP = 3;
export const FZ_AN_BK = 130;
export const FZ_CAY_TAM = 450;
/** Giáp: Super Bư đánh chỉ lọt (1 − FZ_GIAP) */
export const FZ_GIAP = 0.5;
/** Tỉ lệ MISS (đòn trượt, không mất máu): Frieza thường FZ_MISS, Golden Frieza FZ_MISS_VANG */
export const FZ_MISS = 0.5;
export const FZ_MISS_VANG = 0.25;
/** Tầm đấm (chạm thân), chưởng: xa hơn FZ_CHUONG_XA mới bắn, tầm FZ_CHUONG_TAM, vận FZ_CHUONG_NAP giây (đứng yên, báo hiệu) */
export const FZ_CHAM = 150;
export const FZ_CHUONG_XA = 350;
const FZ_CHUONG_TAM = 500;
export const FZ_CHUONG_NAP = 0.8;
/** Golden Frieza vận chưởng nhanh hơn: thời gian vận = FZ_CHUONG_NAP × FZ_VANG_NAP (0,2s) */
export const FZ_VANG_NAP = 0.25;
/** Golden Frieza: tầm chưởng gấp FZ_VANG_TAM_GAP, hồi chưởng như dạng thường ÷ FZ_VANG_TOC, bắn liên tục bất kể gần / xa (không cần xa hơn FZ_CHUONG_XA) */
const FZ_VANG_TAM_GAP = 4;
/** Bán kính thân (trúng đòn), tâm thân cao (dạng thường / vàng) */
export const FZ_BK = 110;
export const FZ_TAM_CAO = 120;
export const FZ_TAM_CAO_VANG = 190;
/** Điểm khi hạ Frieza, thời gian xác mờ dần */
export const FZ_DIEM = 1000;
export const FZ_CHET_T = 2;
/** Frieza bị hạ thì rơi viên ngọc rồng này (số sao) */
export const FZ_NGOC_SAO = 5;
/** Thời gian ra một đòn (lao người tới) */
export const FZ_DANH_T = 0.3;

/** Chuỗi điểm quanh điện thờ (điểm ảnh của than_dien.png) */
const DUONG_ANH: [number, number][] = [
  [135, 90], [135, 170], [150, 250], [262, 256], [360, 262], [458, 256], [570, 250], [585, 170], [585, 90],
];
const FZ_DUONG = DUONG_ANH.map(([x, y]) => ({ x: THAN.x0 + x * THAN_TL, y: THAN.y0 + y * THAN_TL }));

export interface Frieza {
  x: number; y: number;
  /** chuỗi combo đòn người chơi đang tính trên Frieza */
  cb?: ChuoiCombo;
  /** Quay mặt trái (sprite gốc quay phải) */
  lat: boolean;
  /** Điểm đang đứng / vừa qua trên chuỗi, điểm đích của lượt đi */
  i: number; dich: number;
  /** Còn đứng thở bao lâu (> 0 là đang đứng) */
  nghi: number;
  /** Đồng hồ animation */
  t: number;
  /** Máu (khởi đầu FZ_HP) */
  hp: number;
  /** Đang biến hình: giây đã chạy (< 0 là không biến hình) */
  bien: number;
  /** Giây còn ở dạng Golden Frieza (> 0 là đang vàng) */
  vang: number;
  /** Giây còn hồi chiêu biến hình */
  hoiVang: number;
  /** Giây còn ở dạng Frieza đỏ (> 0 là đang đỏ, không lưu ván); mốc máu đã dùng (bit k = FZ_DO_MOC[k], lưu ván) */
  doT?: number;
  doMoc?: number;
  /** Máu đang dồn trong lượt Frieza đỏ này (FZ_DO_HUT sát thương đã trúng): hết dạng đỏ thì cộng vào máu (`capNhatFrieza()`) */
  doHut?: number;
  /** Chiến đấu (không lưu ván trừ hp / chet): đang ra đòn (giây còn lại), chờ đòn / chưởng kế tiếp (giây), đang vận chưởng (giây đã vận, mục tiêu) */
  danh: number; choDanh: number; choChuong: number;
  /** Đang vận chưởng: t = giây đã vận, (x, y) = chỗ nhắm; xe = nhắm máy bay / phi thuyền (lúc phóng nhắm lại đón đầu) */
  nap?: { t: number; x: number; y: number; xe?: boolean };
  /** Đang đánh nhau (rời đường đi); hết trận thì đi về điểm gần nhất trên chuỗi rồi đi tuần tiếp */
  chien: boolean;
  /** Trúng đòn nháy sáng (giây) */
  nhay: number;
  chet: boolean; tChet: number;
  /** Đang bay lơ lửng (truy sát ngoài thần điện, Game đặt mỗi khung) */
  bay?: boolean;
  /** Đang đi ăn táo / đậu thần hồi máu (không lưu ván) */
  hoi?: boolean;
  /** Số lần đã trốn đi ăn hồi máu (tối đa FZ_HOI_LAN, lưu ván) */
  hoiLan?: number;
  /** Đang bỏ chạy: giây đã chạy (không lưu ván); số lần đã bỏ chạy (tối đa FZ_TRON_LAN, lưu ván); điểm đang chạy tới, giờ chọn lại điểm */
  tron?: number;
  tronLan?: number;
  tronX?: number; tronY?: number; tronDoi?: number;
  /** Đang đi ăn: cây đang nhắm (chỉ số `trangTri`), giờ được dịch chuyển lần kế (`t` của Game) */
  cayI?: number; choDich?: number;
  /** Mây của Mabu chạm lần kế tiếp sau thời điểm này */
  chamMay?: number;
  /** Từ phút 10 (FZ_TRUY_T): máu tối đa cộng thêm (đơn vị dạng thường) và sát thương cộng thẳng mỗi đòn, không giới hạn (lưu ván); giây dồn chưa cộng */
  hpThem?: number;
  satThem?: number;
  tangT?: number;
  /** Giây kể từ lần bị đánh trúng gần nhất (kể cả MISS / phản đòn; thiếu = lâu rồi): dưới FZ_HOI_CHO thì không tự hồi máu, không +máu theo thời gian (không lưu ván) */
  biDanh?: number;
}

/** Sự kiện của chiêu biến hình trong khung vừa cập nhật (Game hiện chữ, nổ, rung màn) */
export type SuKienFz = 'batDau' | 'aura' | 'phong' | 'xong' | 'het' | 'hetDo' | null;

export function taoFrieza(): Frieza {
  const i = 4;
  const p = FZ_DUONG[i]!;
  return { x: p.x, y: p.y, lat: false, i, dich: i, nghi: 2, t: 0, hp: FZ_HP, bien: -1, vang: 0, hoiVang: 0, danh: 0, choDanh: 0, choChuong: 1, chien: false, nhay: 0, chet: false, tChet: 0 };
}

/** Khung biến hình ứng với số giây đã chạy */
function khungBien(t: number): number {
  let c = 0;
  for (let k = 0; k < FZ_VANG_NHIP.length; k++) {
    c += FZ_VANG_NHIP[k]!;
    if (t < c) return k;
  }
  return FZ_VANG_NHIP.length - 1;
}

/**
 * Đi loanh quanh điện thờ; `thay` = nhân vật đang nhìn thấy Frieza, `huongX` = x của nhân vật gần nhất (quay mặt về đó lúc biến hình).
 * Trả sự kiện của chiêu biến hình (nếu có) để Game làm hiệu ứng.
 */
export function capNhatFrieza(f: Frieza, dt: number, thay = false, huongX?: number): SuKienFz {
  f.t += dt;
  let su: SuKienFz = null;
  // Frieza đỏ: đếm giờ, đồng hồ dạng vàng / hồi biến hình tạm dừng; hết giờ thì sát thương đã trúng chuyển hết thành máu (không giới hạn) rồi về dạng trước
  if (fzDo(f)) {
    f.doT! -= dt;
    if (f.doT! <= 0) { f.doT = 0; f.hp += f.doHut ?? 0; f.doHut = 0; su = 'hetDo'; }
  } else if (f.hoiVang > 0) f.hoiVang -= dt;
  // Đang biến hình: đứng yên chạy hết các khung (đang Frieza đỏ thì biến hình tạm dừng, hết đỏ chạy tiếp)
  if (f.bien >= 0 && !fzDo(f)) {
    const k0 = khungBien(f.bien);
    f.bien += dt;
    const k1 = khungBien(f.bien);
    if (k0 < FZ_VANG_AURA && k1 >= FZ_VANG_AURA) su = 'aura';
    if (k0 < FZ_VANG_PHONG && k1 >= FZ_VANG_PHONG) su = 'phong';
    if (f.bien >= FZ_VANG_BIEN_T) { f.bien = -1; f.vang = FZ_VANG_T; f.nghi = 1; f.hp = f.hp * FZ_VANG_MAU + FZ_VANG_THEM * fzHpGoc(f) / FZ_HP; su = 'xong'; }
    return su;
  }
  if (fzDo(f)) { /* đang đỏ: không biến hình vàng */ }
  else if (f.vang > 0) {
    f.vang -= dt;
    if (f.vang <= 0) { f.vang = 0; f.hoiVang = FZ_VANG_HOI; f.hp = Math.max(1, f.hp / FZ_VANG_TL); su = 'het'; }
  } else if (thay && f.hoiVang <= 0 && su !== 'hetDo') {
    // Chiêu đặc biệt: thấy nhân vật thì biến thành Golden Frieza
    f.bien = 0;
    if (huongX !== undefined && Math.abs(huongX - f.x) > 1) f.lat = huongX < f.x;
    return 'batDau';
  }
  // Đang đánh nhau: Game tự lái (`fzDuoi()`, đi vòng vật cản), ở đây chỉ chạy chiêu biến hình
  if (f.chien) return su;
  const toc = FZ_TOC * fzToc(f);
  // Vừa hết trận: đi thẳng về điểm f.i trên chuỗi rồi mới đi tuần tiếp
  const ve = FZ_DUONG[f.i]!;
  if (hyp(ve.x - f.x, ve.y - f.y) > 2 && f.nghi <= 0 && f.dich === f.i) {
    fzDiToi(f, ve.x, ve.y, toc, dt);
    return su;
  }
  if (f.nghi > 0) {
    f.nghi -= dt;
    if (f.nghi <= 0) {
      // Chọn đích khác chỗ đang đứng, cách ít nhất 2 điểm cho đi được một quãng
      let d = f.i;
      while (Math.abs(d - f.i) < 2) d = Math.floor(Math.random() * FZ_DUONG.length);
      f.dich = d;
    }
    return su;
  }
  let con = toc * dt;
  while (con > 0) {
    if (f.i === f.dich) {
      f.nghi = FZ_NGHI[0] + Math.random() * (FZ_NGHI[1] - FZ_NGHI[0]);
      return su;
    }
    const tiep = f.i + Math.sign(f.dich - f.i);
    const p = FZ_DUONG[tiep]!;
    const dx = p.x - f.x, dy = p.y - f.y, d = hyp(dx, dy);
    if (Math.abs(dx) > 1) f.lat = dx < 0;
    if (d <= con) { f.x = p.x; f.y = p.y; f.i = tiep; con -= d; }
    else { f.x += (dx / d) * con; f.y += (dy / d) * con; con = 0; }
  }
  return su;
}

/** Hệ số chỉ số: dạng vàng (sau khi biến hình xong) gấp FZ_VANG_GAP */
/** Sát thương gốc đấm theo dạng (thường FZ_SAT, vàng FZ_SAT_VANG) */
export function fzSatDam(f: Frieza): number {
  return (fzDo(f) ? FZ_SAT_VANG * FZ_DO_SAT : f.vang > 0 ? FZ_SAT_VANG : FZ_SAT) + (f.satThem ?? 0);
}

/** Sát thương gốc chưởng theo dạng (thường FZ_CHUONG_SAT, vàng FZ_CHUONG_SAT_VANG) */
export function fzSatChuong(f: Frieza): number {
  return (fzDo(f) ? FZ_CHUONG_SAT_VANG * FZ_DO_SAT : f.vang > 0 ? FZ_CHUONG_SAT_VANG : FZ_CHUONG_SAT) + (f.satThem ?? 0);
}

/** Hệ số tốc độ đi / chạy: Frieza trắng FZ_TRANG_TOC, dạng vàng FZ_VANG_TOC, Frieza đỏ chạy gấp FZ_DO_TOC_CHAY lần dạng vàng (đánh theo `fzTocDanh()`) */
export function fzToc(f: Frieza): number {
  return fzDo(f) ? FZ_VANG_TOC * FZ_DO_TOC_CHAY : fzVangChien(f) ? FZ_VANG_TOC : FZ_TRANG_TOC;
}

export function fzGap(f: Frieza): number {
  return fzVangChien(f) ? FZ_VANG_GAP : 1;
}

/** Hệ số tốc độ tấn công (chia thời gian hồi đấm / chưởng): dạng vàng FZ_VANG_TOC, Frieza đỏ gấp FZ_DO_TOC_DANH lần dạng vàng */
export function fzTocDanh(f: Frieza): number {
  return fzDo(f) ? FZ_VANG_TOC * FZ_DO_TOC_DANH : fzVangChien(f) ? FZ_VANG_TOC : 1;
}

/** Thời gian vận chưởng: Frieza đỏ nhanh gấp FZ_DO_TOC_DANH (Golden Frieza vận như dạng thường) */
export function fzNap(f: Frieza): number {
  return fzDo(f) ? FZ_CHUONG_NAP / FZ_DO_TOC_DANH : fzVangChien(f) ? FZ_CHUONG_NAP * FZ_VANG_NAP : FZ_CHUONG_NAP;
}

/** Tầm chưởng: dạng thường FZ_CHUONG_TAM, Golden Frieza gấp FZ_VANG_TAM_GAP, Frieza đỏ gấp FZ_DO_TAM lần dạng thường */
export function fzTamChuong(f: Frieza): number {
  return FZ_CHUONG_TAM * (fzDo(f) ? FZ_DO_TAM : fzVangChien(f) ? FZ_VANG_TAM_GAP : 1);
}

/** Đang ở dạng Frieza đỏ */
export function fzDo(f: Frieza): boolean {
  return (f.doT ?? 0) > 0;
}

/** Đang đánh bằng chiêu Golden Frieza (dạng vàng và không đang đỏ; Frieza đỏ dùng chiêu Frieza trắng) */
export function fzVangChien(f: Frieza): boolean {
  return f.vang > 0 && !fzDo(f);
}

/** Hệ số máu tối đa: dạng vàng = (FZ_HP × FZ_VANG_MAU + FZ_VANG_THEM) / FZ_HP */
export function fzMauGap(f: Frieza): number {
  return f.vang > 0 ? FZ_VANG_TL : 1;
}

/** Máu tối đa dạng thường (FZ_HP + phần tăng từ phút 10) */
export function fzHpGoc(f: Frieza): number {
  return FZ_HP + (f.hpThem ?? 0);
}

/** Máu tối đa hiện tại (dạng vàng: (FZ_HP + hpThem) × FZ_VANG_TL) */
export function fzHpMax(f: Frieza): number {
  return fzHpGoc(f) * fzMauGap(f);
}

/** Đi thẳng tới (x, y) tốc độ `toc` (Game kẹp lại trong thần điện / ra khỏi vật cản sau đó) */
function fzDiToi(f: Frieza, x: number, y: number, toc: number, dt: number): void {
  const dx = x - f.x, dy = y - f.y, d = hyp(dx, dy);
  if (d < 1) return;
  const b = Math.min(d, toc * dt);
  f.x += (dx / d) * b;
  f.y += (dy / d) * b;
  if (Math.abs(dx) > 1) f.lat = dx < 0;
}

/** Hết trận: về điểm gần nhất trên chuỗi đường đi */
export function fzVeDuong(f: Frieza): void {
  let iMin = 0, dMin = Infinity;
  FZ_DUONG.forEach((p, i) => { const d = hyp(p.x - f.x, p.y - f.y); if (d < dMin) { dMin = d; iMin = i; } });
  f.chien = false;
  f.nap = undefined;
  f.i = f.dich = iMin;
  f.nghi = 0;
}

/** Ăn hồi máu xong ở ngoài thần điện (không truy sát): dịch chuyển về một điểm ngẫu nhiên trên chuỗi đi tuần của thần điện rồi đánh tiếp */
export function fzVeThan(f: Frieza): void {
  const i = Math.floor(Math.random() * FZ_DUONG.length);
  const p = FZ_DUONG[i]!;
  f.x = p.x; f.y = p.y;
  f.i = f.dich = i;
  f.nghi = 0;
}

/** Đang vẽ bằng sprite Golden Frieza (đang biến hình hoặc đang ở dạng vàng) */
export function fzVang(f: Frieza): boolean {
  return !fzDo(f) && (f.bien >= 0 || f.vang > 0);
}

/** Điểm huyệt (Frieza trắng và Frieza đỏ, `fzBietHuyet()`): mỗi đòn đấm trúng có FZ_HUYET_TI_LE khả năng làm Mabu / Zinbu / Super Bư đứng yên FZ_HUYET_T giây (Frieza đỏ: FZ_DO_HUYET_T) */
export const FZ_HUYET_TI_LE = 0.3;
export const FZ_HUYET_T = 4;
/** Frieza đỏ điểm huyệt ngắn hơn (giây) */
export const FZ_DO_HUYET_T = 2;

/** Frieza trắng: dạng thường, không đang biến hình Golden, không vàng, không đỏ */
export function fzTrang(f: Frieza): boolean {
  return !fzDo(f) && !fzVang(f);
}

/** Dạng biết điểm huyệt khi đấm trúng: Frieza trắng và Frieza đỏ (Golden Frieza thì không) */
export function fzBietHuyet(f: Frieza): boolean {
  return fzTrang(f) || fzDo(f);
}

/** Khung Golden Frieza hiện tại: đang biến hình thì theo thời gian, dạng vàng thì đứng thủ thế (khung 0) */
export function fzKhungVang(f: Frieza): number {
  return f.bien >= 0 ? khungBien(f.bien) : 0;
}

/** Khung sprite hiện tại */
export function fzKhung(f: Frieza): number {
  if (f.nghi > 0) return FZ_KHUNG.dung[Math.floor(f.t * FZ_FPS_DUNG) % FZ_KHUNG.dung.length]!;
  return FZ_KHUNG.di[Math.floor(f.t * FZ_FPS_DI) % FZ_KHUNG.di.length]!;
}

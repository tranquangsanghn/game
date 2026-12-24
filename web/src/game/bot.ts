// Bot đồng đội (link test `&bot` / `?bot`): bấm một tay cầm giả thay người chơi thứ 2 (Zinbu), nên mọi luật vẫn y như người thật.
// Game (`nhinBot()`) đưa vào những gì bot cần biết, bot trả về nút + cần trái. Không đụng canvas, không đổi trạng thái game.
import { MC_COT, MC_HANG } from './ban-do';
import { hyp } from './toan';

export interface Diem { x: number; y: number }
export interface OBot { i: number; j: number }
/** Bot nhìn thấy gì ngoài thế giới mở */
export interface NhinBot {
  t: number;
  toi: Diem & { hp: number; hpMax: number; mana: number; nhin: Diem; hoiSoc: number; bayDuoc: boolean };
  ban: Diem & { het: boolean };
  /** Quái còn sống ở gần (bk = nửa thân); rieng = Biến socola có tác dụng */
  quai: (Diem & { bk: number })[];
  /** Đồ hồi máu / mana trên đất */
  doAn: Diem[];
  /** Nơi phải tới cùng đồng đội (xe đồng đội đang ngồi, cổng đồng đội đang đứng); null = không có */
  den: Diem | null;
  /** Vùng không được tự bước vào (cổng, tượng ngựa, xe đang đậu, quả cầu) */
  tranh: (Diem & { r: number })[];
  /** Xe đậu: không bắn chưởng về phía này */
  xe: Diem[];
  /** Đồng đội vừa bấm A mà hợp thể được: bấm A theo */
  hopThe: boolean;
}
/** Bot nhìn thấy gì trong mê cung bom (theo ô) */
export interface NhinBotMc {
  t: number;
  toi: OBot; nhin: Diem; ban: OBot | null;
  /** Mức nạp bom hiện tại (0 = không giữ nút), còn ném được bom mới */
  muc: number; nemDuoc: boolean;
  /** Đồng đội đang cháy / bong bóng mà mình còn đúng đồ */
  canCuu: boolean;
  diDuoc: (i: number, j: number) => boolean;
  /** Bom nằm được trên ô này; ô này là thùng / rương; ô chắn tia nổ */
  datBom: (i: number, j: number) => boolean; thung: (i: number, j: number) => boolean; chan: (i: number, j: number) => boolean;
  bom: (OBot & { tam: number; no: boolean })[];
  /** Ô đang có lửa / sắp bị tia bắn */
  xau: OBot[];
  quai: OBot[]; ba: OBot | null;
  /** Đồ nhặt được (gồm ngọc 4 sao) và lối ra (không tự bước vào) */
  doAn: OBot[]; loiRa: OBot;
}
export interface BamBot { nut: number[]; x: number; y: number }

const HUONG = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
/** Bot thấy quái cách mình / cách đồng đội trong chừng này thì đánh */
const BOT_TAM = 700;
const BOT_TAM_BAN = 1000;
/** Đứng cạnh đồng đội; xa hơn BOT_XA thì bỏ đánh chạy theo */
const BOT_CANH = 230;
const BOT_XA = 1400;
const BOT_BUOC = 0.28;
const khoa = (i: number, j: number) => j * MC_COT + i;

export class BotDongDoi {
  private ketT = 0;
  private truoc: Diem = { x: 0, y: 0 };
  private le = 0;
  private leToi = 0;
  private dangTheo = false;
  private buocToi = 0;
  private cuuToi = 0;

  // ─── Thế giới mở ───

  nghi(b: NhinBot): BamBot {
    const { toi, ban } = b;
    const cach = (q: Diem) => hyp(q.x - toi.x, q.y - toi.y);
    const dBan = cach(ban);
    if (b.den) return this.di(b, b.den, 25);
    let muc: (Diem & { bk: number }) | null = null, dm = 1e9;
    for (const q of b.quai) {
      const d = cach(q) - q.bk;
      if (d < dm && (d < BOT_TAM || hyp(q.x - ban.x, q.y - ban.y) - q.bk < BOT_TAM_BAN && d < BOT_XA)) { dm = d; muc = q; }
    }
    const nut: number[] = b.hopThe ? [0] : [];
    if (!ban.het && dBan > BOT_XA) return { ...this.di(b, ban, BOT_CANH), nut };
    const yeu = toi.hp < Math.max(60, toi.hpMax * 0.25);
    // Ăn đồ khi cần, hoặc ngay cạnh lúc không có quái
    let an: Diem | null = null, da = yeu || toi.mana < 40 ? 900 : muc ? 0 : 300;
    for (const v of b.doAn) if (cach(v) < da) { da = cach(v); an = v; }
    if (an) return { ...this.di(b, an, 10), nut };
    if (muc) {
      const dx = muc.x - toi.x, dy = muc.y - toi.y, d = hyp(dx, dy) || 1;
      const dung = (toi.nhin.x * dx + toi.nhin.y * dy) / (d * (hyp(toi.nhin.x, toi.nhin.y) || 1)) > 0.92;
      // Chưởng không được quét qua xe đang đậu
      const thong = !b.xe.some((x) => {
        const k = Math.max(0, Math.min(1000, ((x.x - toi.x) * dx + (x.y - toi.y) * dy) / d));
        return hyp(toi.x + (dx / d) * k - x.x, toi.y + (dy / d) * k - x.y) < 350;
      });
      if (dung && dm < 600 && thong && toi.mana >= 30) nut.push(toi.hoiSoc <= 0 && toi.mana >= 70 ? 1 : 3);
      else if (dung && dm < 260) nut.push(Math.floor(b.t / 1.2) % 2 ? 2 : 0);
      // Yếu máu hoặc đang cần sống để cứu đồng đội: quay mặt bắn rồi lùi
      if ((yeu || ban.het) && dm < 650) {
        if (Math.floor(b.t / 0.7) % 3 === 0 && toi.mana >= 30) return { nut, x: (dx / d) * 0.4, y: (dy / d) * 0.4 };
        return this.di(b, { x: toi.x - dx / d * 500, y: toi.y - dy / d * 500 }, 0);
      }
      if (dm < 150 && dung) return { nut, x: 0, y: 0 };
      if (dm < 150) return { nut, x: (dx / d) * 0.4, y: (dy / d) * 0.4 };
      return { ...this.di(b, muc, 0, false), nut };
    }
    if (ban.het) return { nut, x: 0, y: 0 };
    this.dangTheo = dBan > BOT_CANH + (this.dangTheo ? 20 : 170);
    return this.dangTheo ? { ...this.di(b, ban, BOT_CANH), nut } : { nut, x: 0, y: 0 };
  }

  /** Đi tới q (dừng cách `toi`): xa thì bay, kẹt thì lách sang bên, vòng qua các vùng phải tránh */
  private di(b: NhinBot, q: Diem, gan: number, bay = true): BamBot {
    const t = b.toi;
    const d = hyp(q.x - t.x, q.y - t.y);
    if (d <= Math.max(1, gan)) { this.ketT = b.t; this.truoc = { x: t.x, y: t.y }; return { nut: [], x: 0, y: 0 }; }
    let x = (q.x - t.x) / d, y = (q.y - t.y) / d;
    // 0,6s mà gần như không nhích: lách sang một bên, lần sau đổi bên
    if (b.t - this.ketT > 0.6) {
      if (hyp(t.x - this.truoc.x, t.y - this.truoc.y) < 60 && b.t - this.ketT < 1.2) { this.le = this.le === 1 ? -1 : 1; this.leToi = b.t + 0.7; }
      this.ketT = b.t;
      this.truoc = { x: t.x, y: t.y };
    }
    if (b.t < this.leToi) [x, y] = [-y * this.le + x * 0.2, x * this.le + y * 0.2];
    for (const z of b.tranh) {
      const zx = z.x - t.x, zy = z.y - t.y, zd = hyp(zx, zy) || 1;
      const v = (x * zx + y * zy) / zd;
      if (zd > z.r + 90 || v <= 0) continue;
      const ben = x * zy - y * zx > 0 ? 1 : -1;
      const day = zd < z.r + 40 ? 0.8 : 0.1;
      x = (zy / zd) * ben - (zx / zd) * day;
      y = (-zx / zd) * ben - (zy / zd) * day;
    }
    const l = hyp(x, y) || 1;
    // Cần trái gạt nhẹ = chạy, gạt hết = bay một đoạn 1200
    const luc = bay && d > 1250 && b.toi.bayDuoc ? 1 : 0.5;
    return { nut: [], x: (x / l) * luc, y: (y / l) * luc };
  }

  // ─── Mê cung bom ───

  nghiMc(b: NhinBotMc): BamBot {
    const o = b.toi, nut: number[] = [];
    const nguy = this.oNguy(b, b.bom);
    const giu = b.muc > 0;
    if (giu) nut.push(0);
    const buoc = (h: number): BamBot => {
      if (h < 0 || b.t < this.buocToi) return { nut, x: 0, y: 0 };
      this.buocToi = b.t + (nguy.has(khoa(o.i, o.j)) ? 0.1 : BOT_BUOC);
      return { nut, x: HUONG[h]![0], y: HUONG[h]![1] };
    };
    // Đang giữ bom: đủ mức thì thả
    if (giu && b.muc >= this.mucCan) return { nut: [], x: 0, y: 0 };
    if (nguy.has(khoa(o.i, o.j))) return buoc(this.duong(b, (i, j) => !nguy.has(khoa(i, j)), new Set()));
    if (giu) return { nut, x: 0, y: 0 };
    if (b.canCuu && b.ban) {
      const c = b.ban;
      if (Math.abs(c.i - o.i) + Math.abs(c.j - o.j) <= 1) {
        if (b.t < this.cuuToi) return { nut: [], x: 0, y: 0 };
        this.cuuToi = b.t + 0.25;
        return { nut: [1], x: 0, y: 0 };
      }
      const h = this.duong(b, (i, j) => Math.abs(c.i - i) + Math.abs(c.j - j) === 1, nguy);
      if (h >= 0) return buoc(h);
    }
    const nhat = this.duong(b, (i, j) => b.doAn.some((v) => v.i === i && v.j === j), nguy, 9);
    if (nhat >= 0) return buoc(nhat);
    if (b.nemDuoc) {
      const dich = [...b.quai, ...(b.ba ? [b.ba] : [])];
      const trung = (i: number, j: number) => dich.some((q) => q.i === i && q.j === j);
      for (const [canDich, xa] of [[true, 14], [false, 30]] as const) {
        const dat = canDich ? (i: number, j: number) => trung(i, j) || HUONG.some(([x, y]) => trung(i + x, j + y)) : b.thung;
        if (canDich && !dich.length) continue;
        const tai = this.nemHuong(b, o.i, o.j, dat);
        if (tai) {
          const [h, k] = tai;
          const dung = b.nhin.x === HUONG[h]![0] && b.nhin.y === HUONG[h]![1];
          if (!dung) return buoc(h);
          this.mucCan = k;
          return { nut: [0], x: 0, y: 0 };
        }
        const h = this.duong(b, (i, j) => !!this.nemHuong(b, i, j, dat), nguy, xa);
        if (h >= 0) return buoc(h);
      }
    }
    return { nut: [], x: 0, y: 0 };
  }
  private mucCan = 1;

  /** Đứng ở (i, j) ném hướng nào, xa mấy ô thì bom rơi đúng chỗ `dat`, không nổ trúng đồng đội mà mình vẫn còn chỗ chạy */
  private nemHuong(b: NhinBotMc, i: number, j: number, dat: (i: number, j: number) => boolean): [number, number] | null {
    for (let k = 2; k <= 4; k++) for (let h = 0; h < 4; h++) {
      const a = i + HUONG[h]![0] * k, c = j + HUONG[h]![1] * k;
      if (!b.datBom(a, c) || !dat(a, c)) continue;
      const sau = this.oNguy(b, [...b.bom, { i: a, j: c, tam: 4, no: false }, { i: a, j: c, tam: 1, no: true }]);
      if (b.ban && sau.has(khoa(b.ban.i, b.ban.j))) continue;
      if (sau.has(khoa(i, j)) && this.duong({ ...b, toi: { i, j } }, (x, y) => !sau.has(khoa(x, y)), new Set(), 4) < 0) continue;
      return [h, k];
    }
    return null;
  }

  /** Các ô sẽ dính nổ / lửa / tia, sát quái, và ô lối ra */
  private oNguy(b: NhinBotMc, bom: NhinBotMc['bom']): Set<number> {
    const s = new Set<number>([khoa(b.loiRa.i, b.loiRa.j)]);
    for (const q of b.xau) s.add(khoa(q.i, q.j));
    for (const q of b.quai) { s.add(khoa(q.i, q.j)); for (const [x, y] of HUONG) s.add(khoa(q.i + x, q.j + y)); }
    for (const q of bom) {
      if (q.no) { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) s.add(khoa(q.i + x, q.j + y)); continue; }
      s.add(khoa(q.i, q.j));
      for (const [x, y] of HUONG) for (let k = 1; k <= q.tam; k++) {
        if (b.chan(q.i + x * k, q.j + y * k)) break;
        s.add(khoa(q.i + x * k, q.j + y * k));
      }
    }
    return s;
  }

  /** Hướng bước đầu trên đường ngắn nhất tới ô đạt `dich` (không đi qua ô `cam`); -1 = không có */
  private duong(b: Pick<NhinBotMc, 'toi' | 'diDuoc'>, dich: (i: number, j: number) => boolean, cam: Set<number>, xa = 40): number {
    const k0 = khoa(b.toi.i, b.toi.j);
    const dau = new Map<number, [number, number]>([[k0, [-1, 0]]]);
    const hang = [k0];
    for (let q = 0; q < hang.length; q++) {
      const k = hang[q]!, i = k % MC_COT, j = (k - i) / MC_COT, [h0, d] = dau.get(k)!;
      if (k !== k0 && dich(i, j)) return h0;
      if (d >= xa) continue;
      for (let h = 0; h < 4; h++) {
        const a = i + HUONG[h]![0], c = j + HUONG[h]![1], kk = khoa(a, c);
        if (a < 0 || c < 0 || a >= MC_COT || c >= MC_HANG || dau.has(kk) || cam.has(kk) || !b.diDuoc(a, c)) continue;
        dau.set(kk, [k === k0 ? h : h0, d + 1]);
        hang.push(kk);
      }
    }
    return -1;
  }
}

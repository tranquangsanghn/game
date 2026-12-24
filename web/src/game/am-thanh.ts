// Âm thanh game: hiệu ứng ngắn phát chồng được (nhân bản thẻ Audio), nhạc nền lặp vô hạn.
// Trình duyệt chỉ cho phát tiếng sau lần bấm / nhấn phím đầu tiên, nên mọi lệnh phát lỗi đều bị nuốt và nhạc nền tự thử lại.

export type TenAm = 'dam' | 'da' | 'chuong' | 'anTao' | 'deTrung' | 'meChet' | 'nvChet' | 'gokuMa';

const FILE: Record<TenAm, string> = {
  dam: 'dam.wav',
  da: 'da.wav',
  chuong: 'ban-chuong.mp3',
  anTao: 'an-tao.mp3',
  deTrung: 'ga-de-trung.mp3',
  meChet: 'ga-me-chet.mp3',
  nvChet: 'nv-chet.mp3',
  gokuMa: 'goku-ma-het.mp3',
};
const DUONG_DAN = 'assets/am-thanh/';
const AM_LUONG: Record<TenAm, number> = { dam: 0.7, da: 0.7, chuong: 0.7, anTao: 0.8, deTrung: 0.6, meChet: 0.9, nvChet: 0.9, gokuMa: 0.9 };

/** Nhạc nền theo vùng: thường (vườn gà) · đảo Cell (sinh nhật) · núi đá bóng ma Goku + thần điện Frieza (piano u buồn) · mê cung bom · Đảo Sinh Tồn */
export type VungNhac = 'thuong' | 'dao' | 'ma' | 'meCung' | 'sinhTon';
/** File và âm lượng nhạc từng vùng (âm lượng bù độ to của file để các bài nghe ngang nhau) */
const NHAC: Record<VungNhac, { file: string; am: number }> = {
  thuong: { file: 'nhac-nen.mp3', am: 0.12 },
  dao: { file: 'happy-birthday.mp3', am: 0.3 },
  ma: { file: 'nhac-ma.mp3', am: 0.35 },
  meCung: { file: 'me-cung-bom.mp3', am: 0.14 },
  sinhTon: { file: 'dao-sinh-ton.mp3', am: 0.18 },
};
const GIAN_CACH = 0.06; // giây: cùng một tiếng không phát lại dày hơn mức này
const TOI_DA_CHONG = 4; // số bản phát chồng tối đa của một tiếng

export class AmThanh {
  private mau = new Map<TenAm, HTMLAudioElement[]>();
  private lanCuoi = new Map<TenAm, number>();
  private nhac = new Map<VungNhac, HTMLAudioElement>();
  private muonNhac = false;
  private tat = false;
  private ac: AudioContext | null = null;
  private vung: VungNhac = 'thuong';

  constructor() {
    if (typeof Audio === 'undefined') return;
    for (const ten of Object.keys(FILE) as TenAm[]) {
      const a = new Audio(DUONG_DAN + FILE[ten]);
      a.preload = 'auto';
      this.mau.set(ten, [a]);
    }
    for (const vung of Object.keys(NHAC) as VungNhac[]) {
      const a = new Audio();
      // Nhạc mê cung bom / Đảo Sinh Tồn nặng và không phải ván nào cũng tới: chỉ tải khi vào map đó
      a.preload = vung === 'meCung' || vung === 'sinhTon' ? 'none' : 'auto';
      a.src = DUONG_DAN + NHAC[vung].file;
      a.loop = true;
      a.volume = NHAC[vung].am;
      this.nhac.set(vung, a);
    }
    // Sau cú bấm đầu tiên của người chơi, thử lại nhạc nền nếu trước đó bị chặn
    const mo = () => { if (this.muonNhac) this.nhacNen(true, this.vung); this.ac?.resume().catch(() => { /* chưa được phép */ }); };
    for (const s of ['pointerdown', 'keydown']) window.addEventListener(s, mo, { capture: true });
  }

  phat(ten: TenAm): void {
    if (this.tat) return;
    const ds = this.mau.get(ten);
    if (!ds) return;
    const bay = performance.now() / 1000;
    if (bay - (this.lanCuoi.get(ten) ?? -1) < GIAN_CACH) return;
    this.lanCuoi.set(ten, bay);
    let a = ds.find((x) => x.paused || x.ended);
    if (!a) {
      if (ds.length >= TOI_DA_CHONG) { a = ds[0]; a.currentTime = 0; } else { a = ds[0].cloneNode() as HTMLAudioElement; ds.push(a); }
    }
    a.volume = AM_LUONG[ten];
    a.currentTime = 0;
    a.play().catch(() => { /* chưa được phép phát tiếng */ });
  }

  /** Nhiễu trắng dùng chung cho tiếng súng (tạo một lần) */
  private nhieuSung: AudioBuffer | null = null;
  /** Lần phát tiếng súng gần nhất (giới hạn số tiếng mỗi giây cho khỏi rè) */
  private sungLan = 0;
  /**
   * Tiếng súng ở Đảo Sinh Tồn (tổng hợp bằng Web Audio, không cần file): nhiễu trắng ngắn lọc theo loại súng, `to` 0..1 theo khoảng cách
   * tới người chơi. Súng bắn nhanh / ở xa nhỏ hơn; 'dam' = tiếng đấm, 'chet' = tiếng gục ngã trầm.
   */
  sung(loai: string, to: number): void {
    if (this.tat || to <= 0.02 || typeof AudioContext === 'undefined') return;
    if (!this.ac) this.ac = new AudioContext();
    const ac = this.ac;
    if (ac.state === 'suspended') return;
    const now = ac.currentTime;
    if (now - this.sungLan < 0.03) return;
    this.sungLan = now;
    if (!this.nhieuSung) {
      this.nhieuSung = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.5), ac.sampleRate);
      const d = this.nhieuSung.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const kieu: Record<string, [number, number, number]> = {
      // [tần số lọc, độ dài (s), âm lượng]
      luc: [2600, 0.12, 0.5], tieuLien: [3200, 0.07, 0.32], san: [1300, 0.28, 0.7], truong: [2200, 0.11, 0.45],
      lienThanh: [1900, 0.1, 0.4], tia: [900, 0.45, 0.85], dam: [700, 0.08, 0.35], chet: [260, 0.35, 0.5],
      no: [700, 0.8, 1], bua: [1500, 0.16, 0.6], nhat: [4200, 0.05, 0.25], nap: [3000, 0.06, 0.25],
      // Đua ngựa: tiếng vó · bật nhảy · lội nước · va vấp
      vo: [420, 0.07, 0.55], nhay: [900, 0.16, 0.3], loi: [2600, 0.14, 0.3], va: [500, 0.3, 0.9],
    };
    const [f, dai, am] = kieu[loai] ?? [2000, 0.1, 0.4];
    const out = ac.createGain();
    out.gain.setValueAtTime(am * to * to, now);
    out.gain.exponentialRampToValueAtTime(0.0001, now + dai);
    out.connect(ac.destination);
    const src = ac.createBufferSource();
    src.buffer = this.nhieuSung;
    const loc = ac.createBiquadFilter();
    loc.type = 'lowpass';
    loc.frequency.setValueAtTime(f, now);
    loc.frequency.exponentialRampToValueAtTime(Math.max(80, f * 0.15), now + dai);
    src.connect(loc);
    loc.connect(out);
    src.start(now, Math.random() * 0.2, dai);
  }

  /** Tiếng nổ máy bay (tổng hợp bằng Web Audio, không cần file): nhiễu trắng lọc thấp tắt dần + tiếng "bùm" trầm */
  noMayBay(): void {
    if (this.tat || typeof AudioContext === 'undefined') return;
    if (!this.ac) this.ac = new AudioContext();
    const ac = this.ac;
    if (ac.state === 'suspended') { ac.resume().catch(() => { /* chờ lần bấm đầu tiên */ }); return; }
    const now = ac.currentTime;
    const dai = 1.1;
    const out = ac.createGain();
    out.gain.setValueAtTime(0.9, now);
    out.gain.exponentialRampToValueAtTime(0.0001, now + dai);
    out.connect(ac.destination);
    const nhieu = ac.createBuffer(1, Math.floor(ac.sampleRate * dai), ac.sampleRate);
    const d = nhieu.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = nhieu;
    const loc = ac.createBiquadFilter();
    loc.type = 'lowpass';
    loc.frequency.setValueAtTime(2400, now);
    loc.frequency.exponentialRampToValueAtTime(120, now + dai);
    src.connect(loc);
    loc.connect(out);
    src.start(now);
    const bum = ac.createOscillator();
    const bumG = ac.createGain();
    bum.type = 'sine';
    bum.frequency.setValueAtTime(110, now);
    bum.frequency.exponentialRampToValueAtTime(30, now + 0.5);
    bumG.gain.setValueAtTime(1, now);
    bumG.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    bum.connect(bumG);
    bumG.connect(out);
    bum.start(now);
    bum.stop(now + 0.65);
  }

  /** Bật / dừng nhạc nền theo trạng thái ván (gọi mỗi khung hình đều được). `vung`: vùng đang đứng, mỗi vùng một bài (`NHAC`) */
  nhacNen(bat: boolean, vung: VungNhac = 'thuong'): void {
    this.muonNhac = bat;
    this.vung = vung;
    const dung = this.nhac.get(vung);
    for (const tat of this.nhac.values()) if (tat !== dung && !tat.paused) tat.pause();
    if (!dung) return;
    if (bat && !this.tat) {
      if (dung.paused) dung.play().catch(() => { /* chờ lần bấm đầu tiên */ });
    } else if (!dung.paused) dung.pause();
  }
}

import { HANG_DAT, HINH_KHOI, type Dat, type TenHinh } from './game/khoi-hinh';

const taiAnh = (src: string) => new Promise<HTMLImageElement>((ok, loi) => {
  const a = new Image();
  a.onload = () => ok(a);
  a.onerror = loi;
  a.src = src;
});

/** Ảnh nền các màn chọn / mục tiêu: trời, mây khối, biển và các kỳ quan khối vuông đứng trên từng loại đất; vẽ một lần từ atlas của game, trả đường dẫn ảnh */
export async function nenKhoi(): Promise<string> {
  const [canh, dat] = await Promise.all([taiAnh('assets/game/khoi/canh.webp'), taiAnh('assets/game/khoi/dat.png')]);
  const W = 1920, H = 1080, O = 48, bo = H - 5 * O;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const x = cv.getContext('2d')!;
  // Trời chuyển màu theo bậc
  for (let i = 0; i < 18; i++) {
    x.fillStyle = `hsl(204 ${78 - i}% ${50 + i * 2}%)`;
    x.fillRect(0, i * O, W, O);
  }
  for (const [cx, cy, n] of [[120, 130, 6], [620, 70, 4], [1100, 170, 7], [1560, 90, 5], [380, 290, 4], [1390, 320, 5]] as const) {
    x.fillStyle = 'rgba(255,255,255,0.85)';
    x.fillRect(cx, cy, n * O * 0.8, O * 0.7);
    x.fillRect(cx + O * 0.8, cy - O * 0.6, (n - 2.4) * O * 0.8, O * 0.6);
    x.fillStyle = 'rgba(160,200,235,0.7)';
    x.fillRect(cx, cy + O * 0.7, n * O * 0.8, O * 0.2);
  }
  x.imageSmoothingEnabled = false;
  const vung: [Dat, number][] = [['cat', 10], ['co', 9], ['vuon', 7], ['tuyet', 7], ['uc', 7]];
  let cot = 0;
  for (const [d, n] of vung) for (let i = 0; i < n; i++, cot++) for (let j = 0; j < 5; j++) {
    const o = j < 3 ? (cot * 7 + j * 3) % 6 : 5 + j;
    x.drawImage(dat, o * 16, HANG_DAT[d] * 16, 16, 16, cot * O, bo + j * O, O, O);
  }
  x.imageSmoothingEnabled = true;
  const ve = (t: TenHinh, cx: number, cy: number, k: number) => {
    const o = HINH_KHOI[t];
    x.drawImage(canh, o.sx, o.sy, o.w, o.h, cx - o.ax * k, cy - o.ay * k, o.w * k, o.h * k);
  };
  const ds: [TenHinh, number, number, number][] = [
    ['kimTuCua', 190, bo + 70, 0.62], ['eiffel', 690, bo + 40, 0.55], ['taj', 1290, bo + 40, 0.42], ['nhaHat', 1650, bo + 60, 0.5],
    ['tao', 560, bo + 90, 0.7], ['tao', 880, bo + 100, 0.8], ['khoThoc', 1010, bo + 70, 0.6], ['thong', 1210, bo + 110, 0.8],
  ];
  for (const [t, cx, cy, k] of ds) if (HINH_KHOI[t]) ve(t, cx, cy, k);
  return cv.toDataURL('image/webp', 0.85);
}

"""Dựng atlas rồng (tượng rồng trên đảo Cell đỏ + rồng trong map đua) từ ảnh người dùng gửi (tools/rong-goc.jpg, 1408×768,
19 tư thế rồng đen nhìn từ trên xuống trên nền trắng: bay thẳng · bay lên · rẽ trái · rẽ phải).
Mỗi tư thế tách bằng thành phần liên thông (bỏ chữ nhãn, vệt gió), căn theo đầu rồng (đỉnh sừng), rồi nhuộm theo màu 6 con rồng
(RONG trong web/src/game/dua-rong.ts: tối → mau → mau2 theo độ sáng ảnh gốc) + một hàng đá xám (đường đua đã đóng).
Dùng: python3 tools/tao-atlas-rong.py tools/rong-goc.jpg   (cần Pillow + numpy + scipy)
Ra: web/public/assets/game/rong_atlas.webp (WebP cho nhẹ, PNG ~4,5MB): 7 hàng (6 rồng theo thứ tự RONG + đá) × 15 khung FW×FH, đầu rồng ở (NX, NY - DAU):
  0–1 bay thẳng (nhìn ngực) · 2–4 vỗ cánh bay lên (nhìn lưng) · 5–9 rẽ trái · 10–14 rẽ phải."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

src = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
TL = 0.8                       # thu nhỏ ảnh gốc
CW, CH, NX, NY = 400, 262, 200, 90   # khung theo điểm ảnh gốc, neo (tâm thân) ở (NX, NY); đỉnh sừng ở NY - DAU
DAU = 80
# Chỉ số thành phần liên thông (sau binary_closing 2 lần, ngưỡng min RGB < 200) theo thứ tự khung
THU_TU = [18, 46, 19, 45, 42, 83, 81, 85, 82, 84, 134, 135, 136, 132, 137]
MAU = [('#e8412c', '#ffb347'), ('#22c3a0', '#c8fff0'), ('#a8e4ff', '#ffffff'), ('#9b5cff', '#fff27a'),
       ('#a0703f', '#e0c090'), ('#2b7bff', '#9fe8ff'), ('#6f6f6f', '#bdbdbd')]

mn = src.min(2)
lab, _ = nd.label(nd.binary_closing(mn < 200, iterations=2))
objs = nd.find_objects(lab)
lum = (0.299 * src[..., 0] + 0.587 * src[..., 1] + 0.114 * src[..., 2]) / 255

khung = []  # (alpha, lum) mỗi khung, cỡ CH × CW
for i in THU_TU:
    sy, sx = objs[i - 1]
    vung = nd.binary_dilation(lab == i, iterations=2)[sy, sx]
    a = np.clip((248 - mn[sy, sx]) / 45, 0, 1) * vung
    h, w = a.shape
    # Đầu rồng: tâm x các điểm của 25% hàng trên cùng, nằm trong 40% bề ngang giữa
    tren = a[: max(4, h // 4), int(w * 0.3): int(w * 0.7)] > 0.5
    ys, xs = np.nonzero(tren)
    cx = xs.mean() + int(w * 0.3)
    top = np.nonzero(a.max(1) > 0.5)[0][0]
    ox, oy = int(round(NX - cx)), NY - DAU - top
    A = np.zeros((CH, CW)); L = np.zeros((CH, CW))
    y0, x0 = max(0, oy), max(0, ox)
    y1, x1 = min(CH, oy + h), min(CW, ox + w)
    A[y0:y1, x0:x1] = a[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    L[y0:y1, x0:x1] = lum[sy, sx][y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    khung.append((A, L))

tat = np.concatenate([L[A > 0.9] for A, L in khung])
lo, hi = np.percentile(tat, 2), np.percentile(tat, 99)

def hex2(c):
    return np.array([int(c[k:k + 2], 16) for k in (1, 3, 5)], float)

cw, ch = round(CW * TL), round(CH * TL)
out = np.zeros((ch * len(MAU), cw * len(THU_TU), 4), np.uint8)
for r, (m1, m2) in enumerate(MAU):
    c1, c2 = hex2(m1), hex2(m2)
    c0 = c1 * 0.12
    for k, (A, L) in enumerate(khung):
        t = np.clip((L - lo) / (hi - lo), 0, 1)[..., None]
        p = 0.5
        rgb = np.where(t < p, c0 + (c1 - c0) * (t / p), c1 + (c2 - c1) * ((t - p) / (1 - p)))
        o = np.dstack([np.clip(rgb, 0, 255), A[..., None] * 255]).astype(np.uint8)
        # Thu nhỏ với alpha nhân trước để mép không ám trắng
        pm = o.astype(float); pm[..., :3] *= pm[..., 3:] / 255
        im = Image.fromarray(pm.astype(np.uint8), 'RGBA').resize((cw, ch), Image.LANCZOS)
        q = np.asarray(im).astype(float)
        al = q[..., 3:]
        q[..., :3] = np.where(al > 0, q[..., :3] * 255 / np.maximum(al, 1), 0)
        out[r * ch:(r + 1) * ch, k * cw:(k + 1) * cw] = np.clip(q, 0, 255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save('web/public/assets/game/rong_atlas.webp', quality=88, method=6)
print('khung', cw, ch, 'neo', round(NX * TL), round(NY * TL), 'atlas', out.shape[1], out.shape[0])

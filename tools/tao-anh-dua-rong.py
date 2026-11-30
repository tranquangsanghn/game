"""Dựng ảnh nền 10 chặng map đua rồng (Long Mạch) từ ảnh người dùng gửi (bản đồ nhỏ: tools/tao-ban-do-dua-rong.py):
  - tools/dua-rong-chang-goc.webp (848×1264): bảng 10 khung cảnh "SEGMENT 01 (đầu rồng) … SEGMENT 10 (đuôi rồng)".
    Cắt từng khung, xoá viền / biểu tượng camera / nhãn "CAM …" (tô lấp bằng cv2.inpaint), phóng ×3.
    Đường đua bay từ đuôi lên đầu nên chặng 1 = SEGMENT 10, …, chặng 10 = SEGMENT 01.
Dùng: python3 tools/tao-anh-dua-rong.py   (cần Pillow + numpy + opencv-python-headless)
Ra: web/public/assets/game/dua_rong/chang_01.webp … chang_10.webp (nền từng chặng, theo thứ tự đua)."""
import os
import numpy as np
import cv2
from PIL import Image

GOC = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.join(GOC, '..', 'web')
RA = os.path.join(WEB, 'public', 'assets', 'game', 'dua_rong')
os.makedirs(RA, exist_ok=True)

# ─── 10 khung cảnh ───
src = np.asarray(Image.open(os.path.join(GOC, 'dua-rong-chang-goc.webp')).convert('RGB'))
# Khung SEGMENT 01..10 (x0, y0, x1, y1) trên ảnh gốc
BOX = [(19, 35, 415, 257), (433, 35, 830, 257), (19, 291, 310, 505), (433, 291, 830, 505), (19, 538, 416, 752),
       (434, 538, 830, 752), (19, 785, 415, 999), (434, 785, 830, 999), (19, 1033, 415, 1246), (434, 1033, 830, 1246)]
I = 3  # bỏ viền khung


def comp_lon(mask):
    n, _, st, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8))
    if n < 2:
        return None
    i = 1 + np.argmax(st[1:, 4])
    return st[i] if st[i][4] > 60 else None


def lam_sach(a):
    h, w = a.shape[:2]
    r, g, b = [a[:, :, i].astype(int) for i in range(3)]
    m = np.zeros((h, w), np.uint8)
    # Biểu tượng camera vàng / xanh ở góc phải
    vang = (r > 200) & (g > 160) & (b < 110) & (r - b > 110)
    xanh = (b > 180) & (g > 150) & (r < 130)
    for col in (vang, xanh):
        for oy, oh in ((0, 60), (h - 62, 62)):
            sub = np.zeros((h, w), bool)
            sub[oy:oy + oh, w - 70:] = col[oy:oy + oh, w - 70:]
            s = comp_lon(sub)
            if s is None:
                continue
            X, Y, W, H, _ = s
            if W > 40 or H > 40:
                continue
            m[max(0, Y - 15):Y + H + 7, max(0, X - 7):X + W + 8] = 1
    # Nhãn đen "CAM …" góc dưới phải
    toi = a.max(2) < 40
    vung = np.zeros((h, w), bool)
    vung[h - 34:, w - 150:] = True
    ys, xs = np.where(toi & vung)
    if len(xs) > 80:
        m[ys.min() - 2:h, xs.min() - 3:w] = 1
    # Vạch khung góc: sáng hơn nền, ít màu, mảnh, thẳng, sát mép
    xam = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY)
    mo = cv2.GaussianBlur(xam, (9, 9), 0).astype(int)
    bh = a.max(2).astype(int) - a.min(2)
    vach = ((xam.astype(int) - mo > 8) & (bh < 45)).astype(np.uint8)
    ngang = cv2.morphologyEx(vach, cv2.MORPH_OPEN, np.ones((1, 10), np.uint8))
    doc = cv2.morphologyEx(vach, cv2.MORPH_OPEN, np.ones((10, 1), np.uint8))
    mep = np.zeros((h, w), bool)
    mep[:22, :] = mep[-22:, :] = True
    mep[:, :22] = mep[:, -22:] = True
    m |= (((ngang | doc) > 0) & mep).astype(np.uint8)
    m = cv2.dilate(m, np.ones((3, 3), np.uint8))
    return cv2.inpaint(a, m * 255, 4, cv2.INPAINT_TELEA)


for k, (x0, y0, x1, y1) in enumerate(BOX):
    a = lam_sach(src[y0 + I:y1 - I, x0 + I:x1 - I].copy())
    h, w = a.shape[:2]
    im = Image.fromarray(a).resize((w * 3, h * 3), Image.LANCZOS)
    chang = 10 - k  # SEGMENT 01 (đầu) = chặng 10
    im.save(os.path.join(RA, f'chang_{chang:02d}.webp'), quality=82)

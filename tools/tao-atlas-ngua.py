"""Dựng atlas map đua ngựa Mông Cổ bằng khối hộp 3D (tự vẽ bằng code, không dùng ảnh ngoài; cần Pillow + numpy).
Chạy: python3 tools/tao-atlas-ngua.py  →  web/public/assets/game/ngua_atlas.webp (SP_NGUA trong ve-dua-ngua.ts)
Nhìn từ phía sau hơi trên xuống, đầu hướng lên màn hình. 15 cột × 10 hàng khung 200 × 230, neo = mặt đất giữa thân (100, 165):
  hàng 0–5: 6 con ngựa theo thứ tự NGUA · hàng 6: ngựa đá xám · khung 0 đứng, 1–6 phi, 7–10 rẽ trái, 11–14 rẽ phải
  hàng 7: kỵ sĩ máy ngồi trên ngựa (cột = con ngựa) · hàng 8: kỵ sĩ máy chạy bộ (cột = 2 × con ngựa + 0 / 1)
  hàng 9: cừu 0–1 (quay phải) · sói 2–4 (quay phải) · ngựa hoang 5–8 (chạy xuống) · đại bàng 9–10 (bay xuống) · lính cung 11–12 (nhìn xuống)"""
import math, os
from multiprocessing import Pool
import numpy as np
from PIL import Image

W, H, NX, NY, TL, SS = 200, 230, 100, 165, 1.95, 3
PITCH = math.radians(47)
SP, CP = math.sin(PITCH), math.cos(PITCH)
RA = os.path.join(os.path.dirname(__file__), '..', 'web', 'public', 'assets', 'game', 'ngua_atlas.webp')
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)


class Hinh:
    """Danh sách hộp: tâm mặt đáy trục (x phải, f tới trước, z lên), quay quanh trục x (lắc chân) rồi quay cả hình theo yaw"""
    def __init__(self): self.h = []

    def hop(self, x, f, z, mau, lac=0.0, goc=None, nghieng=0.0):
        """x, f, z = (đầu, cuối); lac = góc quay quanh trục x tại goc = (f, z); nghieng = quay quanh trục f"""
        self.h.append((x, f, z, hexa(mau), lac, goc, nghieng))

    def ve(self, yaw=0.0, bong=(20, 30)):
        w, h = W * SS, H * SS
        zb = np.full((h, w), -1e9)
        im = np.zeros((h, w, 3))
        co = np.zeros((h, w), bool)
        cy, sy = math.cos(yaw), math.sin(yaw)
        k = TL * SS
        for n, (x, f, z, mau, lac, goc, ng) in enumerate(self.h):
            for truc in range(3):
                for dau in (0, 1):
                    a = [x, f, z]
                    u, v = [t for t in range(3) if t != truc]
                    nu = max(2, int((a[u][1] - a[u][0]) * k * 1.6)); nv = max(2, int((a[v][1] - a[v][0]) * k * 1.6))
                    gu, gv = np.meshgrid(np.linspace(*a[u], nu), np.linspace(*a[v], nv))
                    p = [None] * 3
                    p[u], p[v], p[truc] = gu, gv, np.full_like(gu, a[truc][dau])
                    N = [0.0, 0.0, 0.0]; N[truc] = 1.0 if dau else -1.0
                    # Vân ô vuông 3 đơn vị
                    ou = np.floor((gu - a[u][0]) / 3).astype(int); ov = np.floor((gv - a[v][0]) / 3).astype(int)
                    nhieu = 1 + (((ou * 73 + ov * 151 + n * 37 + truc * 11) * 2654435 >> 7) % 100 / 100 - 0.5) * 0.13
                    X, F, Z = p
                    if ng:
                        c, s = math.cos(ng), math.sin(ng)
                        zg = goc[1] if goc and not lac else 0
                        X, Z = X * c - (Z - zg) * s, X * s + (Z - zg) * c + zg
                        N = [N[0] * c - N[2] * s, N[1], N[0] * s + N[2] * c]
                    if lac:
                        c, s = math.cos(lac), math.sin(lac)
                        F0, Z0 = F - goc[0], Z - goc[1]
                        F, Z = F0 * c - Z0 * s + goc[0], F0 * s + Z0 * c + goc[1]
                        N = [N[0], N[1] * c - N[2] * s, N[1] * s + N[2] * c]
                    X, F = X * cy + F * sy, -X * sy + F * cy
                    N = [N[0] * cy + N[1] * sy, -N[0] * sy + N[1] * cy, N[2]]
                    if -N[1] * CP + N[2] * SP <= 0.01: continue
                    sang = 0.56 + 0.5 * max(0, N[2]) + 0.24 * max(0, -N[1]) + 0.12 * max(0, -N[0])
                    px = np.round(NX * SS + X * k).astype(int); py = np.round(NY * SS - (F * SP + Z * CP) * k).astype(int)
                    d = -F * CP + Z * SP
                    ok = (px >= 0) & (px < w) & (py >= 0) & (py < h)
                    px, py, d, cc = px[ok], py[ok], d[ok], nhieu[ok]
                    tt = np.argsort(d, kind='stable')
                    px, py, d, cc = px[tt], py[tt], d[tt], cc[tt]
                    tr = d > zb[py, px]
                    px, py, d, cc = px[tr], py[tr], d[tr], cc[tr]
                    zb[py, px] = d
                    im[py, px] = np.clip(mau * sang * cc[:, None], 0, 255)
                    co[py, px] = True
        # Viền sẫm quanh hình cho nổi trên nền
        v = co.copy()
        for _ in range(5):
            q = v.copy(); q[1:] |= v[:-1]; q[:-1] |= v[1:]; q[:, 1:] |= v[:, :-1]; q[:, :-1] |= v[:, 1:]; v = q
        out = np.zeros((h, w, 4))
        if bong:
            yy, xx = np.mgrid[0:h, 0:w]
            q = ((xx - NX * SS) / (bong[0] * k)) ** 2 + ((yy - NY * SS) / (bong[1] * k * SP)) ** 2 < 1
            out[q] = (0, 0, 0, 85)
        out[v] = (28, 20, 16, 255)
        out[co, :3] = im[co]; out[co, 3] = 255
        return Image.fromarray(out.astype('uint8'), 'RGBA').resize((W, H), Image.LANCZOS)


def ngua(m, pha=None, yen=True):
    """m = (thân, bụng/chân, bờm, thảm yên); pha 0..1 = nhịp phi, None = đứng"""
    than, chan, bom, tham = m
    K = Hinh()
    s = lambda d: 0 if pha is None else math.sin(2 * math.pi * (pha + d))
    n = 0 if pha is None else 2.5 * abs(s(0))
    for x, f, d in ((-7.5, -15, 0), (7.5, -15, 0.12), (-7.5, 13, 0.5), (7.5, 13, 0.62)):
        g, l = (f, 22 + n), s(d) * 0.85
        K.hop((x - 3, x + 3), (f - 3.5, f + 3.5), (9 + n, 24 + n), than, l, g)
        K.hop((x - 2.5, x + 2.5), (f - 3, f + 3), (3 + n, 10 + n), chan, l, g)
        K.hop((x - 3, x + 3), (f - 3.2, f + 3.6), (n, 4 + n), '#2b211b', l, g)
    K.hop((-11, 11), (-21, 18), (20 + n, 37 + n), than)
    K.hop((-12, 12), (-21, -9), (24 + n, 39 + n), than)
    K.hop((-6, 6), (13, 23), (30 + n, 50 + n), than, -0.35, (14, 32 + n))
    K.hop((-1.8, 1.8), (10, 14), (34 + n, 56 + n), bom, -0.35, (14, 32 + n))
    c = 1.5 * s(0.3)
    K.hop((-5.6, 5.6), (20, 36), (46 + n + c, 56 + n + c), than, -0.25, (22, 50 + n))
    K.hop((-4.6, 4.6), (35, 40), (46 + n + c, 53 + n + c), chan, -0.25, (22, 50 + n))
    for x in (-4.2, 4.2): K.hop((x - 1.6, x + 1.6), (20, 23), (55 + n + c, 61 + n + c), than, -0.25, (22, 50 + n))
    K.hop((-1.6, 1.6), (21, 27), (55 + n + c, 58.5 + n + c), bom, -0.25, (22, 50 + n))
    K.hop((-2.6, 2.6), (-26, -21), (12 + n, 35 + n), bom, -0.45 + 0.3 * s(0.25), (-21, 35 + n), 0.05 * s(0.4))
    for x in (-5.8, 5.8): K.hop((x - 0.5, x + 0.5), (29, 32), (51 + n + c, 54 + n + c), '#101014', -0.25, (22, 50 + n))
    if yen:
        K.hop((-12.6, 12.6), (-7, 8), (27 + n, 39.6 + n), tham)
        K.hop((-12.8, 12.8), (-7.3, -5.4), (26 + n, 39.9 + n), '#ffd86b')
        K.hop((-6, 6), (-5, 6), (39 + n, 41.5 + n), '#5a3420')
        K.hop((-6, 6), (-6.5, -4.5), (39 + n, 45 + n), '#7a4a2c')
    return K


NGUA = [  # thân, chân, bờm, thảm: Hỏa Vân · Thanh Phong · Bạch Tuyết · Tử Lôi · Thạch Mã · Lam Giang
    ('#c8452a', '#7c2416', '#ffb347', '#ffd23f'), ('#2fae8f', '#14705c', '#d8fff2', '#ffffff'), ('#f1f3f6', '#b9c6d2', '#8fd4f5', '#5aa9e6'),
    ('#7d55c4', '#3f2670', '#fff27a', '#ffd23f'), ('#9a6a3c', '#57381d', '#2e2019', '#d94f3a'), ('#3f78d8', '#1f3f86', '#aeeaff', '#ff9f43'),
    ('#9a9a9a', '#767676', '#6a6a6a', '#858585')]
AO = ['#b3261e', '#17806a', '#5f8fb0', '#5b2fa0', '#7a5230', '#1f55b5']


def nguoi(ao, z=0.0, ngoi=True, pha=0.0, cung=False):
    """Kỵ sĩ Mông Cổ: áo deel, đai vàng, mũ nhọn"""
    K = Hinh()
    s = math.sin(2 * math.pi * pha)
    if ngoi:
        for x in (-10, 10): K.hop((x - 2.5, x + 2.5), (-1, 5), (z - 10, z + 4), '#3b2a20')
    else:
        for x, d in ((-3.5, 1), (3.5, -1)):
            K.hop((x - 3, x + 3), (-3, 3), (3, 16), '#3b2a20', d * s * 0.8, (0, 16)); K.hop((x - 3, x + 3), (-3, 4), (0, 4), '#1e1512', d * s * 0.8, (0, 16))
        z = 14
    K.hop((-7.5, 7.5), (-4.5, 4.5), (z, z + 17), ao)
    K.hop((-7.9, 7.9), (-4.9, 4.9), (z + 4, z + 7), '#ffcf4a')
    for x, d in ((-9.5, -1), (9.5, 1)): K.hop((x - 2.4, x + 2.4), (-2.5, 3), (z + 4, z + 16), ao, 0.9 if ngoi else d * s * 0.9, (0, z + 15))
    K.hop((-5, 5), (-4.5, 4.5), (z + 17, z + 26), '#d99a6c')
    K.hop((-6, 6), (-5.5, 5.5), (z + 23, z + 27), '#4a2d1c')
    K.hop((-4, 4), (-3.6, 3.6), (z + 27, z + 31), ao); K.hop((-1.4, 1.4), (-1.4, 1.4), (z + 31, z + 36), '#ffcf4a')
    if cung:
        K.hop((-11, 11), (9, 11), (z + 9, z + 11), '#8a5a2c'); K.hop((-1, 1), (3, 20), (z + 9.3, z + 10.7), '#e8d9b0')
        for x in (-11, 11): K.hop((x - 1.5, x + 1.5), (4, 10), (z + 9, z + 11), '#8a5a2c')
    return K


def cuu(p):
    K = Hinh(); s = math.sin(2 * math.pi * p)
    for x, f, d in ((-5, -8, 1), (5, -8, -1), (-5, 8, -1), (5, 8, 1)): K.hop((x - 2, x + 2), (f - 2, f + 2), (0, 11), '#3a322c', d * s * 0.5, (f, 11))
    K.hop((-9, 9), (-14, 13), (8, 25), '#f3efe4'); K.hop((-7, 7), (-11, 10), (25, 28), '#fffdf5')
    K.hop((-4.5, 4.5), (12, 21), (18, 29), '#3a322c'); K.hop((-5.2, 5.2), (11, 16), (26, 31), '#f3efe4')
    for x in (-6.5, 6.5): K.hop((x - 2, x + 2), (13, 15.5), (24, 27), '#3a322c')
    return K


def soi(p):
    K = Hinh(); s = math.sin(2 * math.pi * p); n = 3 * abs(s)
    for x, f, d in ((-4.5, -13, 1), (4.5, -13, 1), (-4.5, 11, -1), (4.5, 11, -1)): K.hop((x - 2.2, x + 2.2), (f - 2.4, f + 2.4), (n, 16 + n), '#565b66', d * s, (f, 15 + n))
    K.hop((-6.5, 6.5), (-17, 8), (13 + n, 25 + n), '#6d7380'); K.hop((-8, 8), (2, 15), (13 + n, 29 + n), '#8a909c')
    K.hop((-5.5, 5.5), (14, 25), (20 + n, 32 + n), '#7b818d'); K.hop((-3, 3), (24, 33), (20 + n, 26 + n), '#c9ccd2'); K.hop((-1.5, 1.5), (32, 34.5), (24 + n, 27 + n), '#15151a')
    for x in (-3.8, 3.8): K.hop((x - 1.6, x + 1.6), (15, 18), (31 + n, 37 + n), '#4a4e58')
    for x in (-5.6, 5.6): K.hop((x - 0.5, x + 0.5), (20, 23), (27 + n, 30 + n), '#ffd23f')
    K.hop((-2.6, 2.6), (-32, -16), (20 + n, 26 + n), '#565b66', 0.3, (-16, 23 + n))
    return K


def ung(v):
    K = Hinh(); z = 34
    K.hop((-5.5, 5.5), (-14, 12), (z, z + 9), '#5a3a22'); K.hop((-4, 4), (11, 20), (z + 3, z + 11), '#f2ead8'); K.hop((-1.6, 1.6), (19, 25), (z + 3, z + 7), '#ffb02e')
    K.hop((-6, 6), (-25, -13), (z + 2, z + 5), '#e8dcc0')
    for b in (-1, 1):
        K.hop(tuple(sorted((b * 5, b * 24))), (-7, 9), (z + 5, z + 8), '#7a4f2e', goc=(0, z + 6), nghieng=b * v)
        K.hop(tuple(sorted((b * 24, b * 40))), (-11, 5), (z + 5, z + 7.5), '#3e2816', goc=(0, z + 6), nghieng=b * v)
    return K


def main():
    A = Image.new('RGBA', (W * 15, H * 10))
    viec = []
    dan = lambda k, t, c, h: viec.append((k, t, c, h))
    for h, m in enumerate(NGUA):
        dan(ngua(m, yen=h < 6), (), 0, h)
        for i in range(6): dan(ngua(m, i / 6, h < 6), (), 1 + i, h)
        for i in range(4):
            dan(ngua(m, i / 4, h < 6), (-0.4,), 7 + i, h); dan(ngua(m, i / 4, h < 6), (0.4,), 11 + i, h)
    for i, ao in enumerate(AO):
        dan(nguoi(ao, 41), (0, None), i, 7)
        for q in range(2): dan(nguoi(ao, ngoi=False, pha=0.25 + q / 2), (0, (12, 10)), 2 * i + q, 8)
    P = math.pi
    for i in range(2): dan(cuu(0.25 + i / 2), (P / 2, (24, 14)), i, 9)
    for i in range(3): dan(soi(i / 3 + 0.1), (P / 2, (30, 11)), 2 + i, 9)
    hoang = ('#8a5a34', '#4a2f1c', '#231812', '#000000')
    for i in range(4): dan(ngua(hoang, i / 4, False), (P,), 5 + i, 9)
    for i in range(2): dan(ung((0.35, -0.3)[i]), (P, (22, 14)), 9 + i, 9)
    for i in range(2): dan(nguoi('#7d2f2a', ngoi=False, pha=i * 0.08, cung=True), (P, (13, 11)), 11 + i, 9)
    with Pool() as pool:
        for (_, _, c, h), im in zip(viec, pool.starmap(Hinh.ve, [(k, *t) for k, t, _, _ in viec])): A.paste(im, (c * W, h * H))
    A.save(RA, quality=88, method=6)
    print(A.size, os.path.getsize(RA) // 1024, 'KB')


if __name__ == '__main__': main()

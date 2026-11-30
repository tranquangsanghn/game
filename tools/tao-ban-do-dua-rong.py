"""Dựng bản đồ nhỏ (minimap) map đua rồng từ ảnh rồng nét vẽ người dùng gửi (tools/dua-rong-minimap-goc.jpg, 1070×2000, nét đen nền trắng).
  - Nền trắng thành trong suốt, nét đen thành nét sáng màu kem (vẽ trên dải đen giữa hai nửa màn hình), thu ½.
  - Đường tâm thân rồng chấm tay theo ảnh (DIEM, từ chóp đuôi lên sau đầu), làm mịn Catmull-Rom.
Dùng: python3 tools/tao-ban-do-dua-rong.py   (cần Pillow + numpy)
Ra: web/public/assets/game/dua_rong/ban_do.webp,
    web/src/game/dua-rong-duong.ts (đường tâm theo toạ độ ảnh gốc, từ đuôi lên đầu; không sửa tay)."""
import os
import numpy as np
from PIL import Image

GOC = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.join(GOC, '..', 'web')
RA = os.path.join(WEB, 'public', 'assets', 'game', 'dua_rong')
os.makedirs(RA, exist_ok=True)

anh = Image.open(os.path.join(GOC, 'dua-rong-minimap-goc.jpg')).convert('L')
BW, BH = anh.size
xam = np.asarray(anh).astype(float)
a = np.clip((235 - xam) / 175, 0, 1)  # tối = nét
rgba = np.zeros((BH, BW, 4), np.uint8)
rgba[..., 0], rgba[..., 1], rgba[..., 2] = 236, 222, 186
rgba[..., 3] = (a * 255).astype(np.uint8)
Image.fromarray(rgba, 'RGBA').resize((BW // 2, BH // 2), Image.LANCZOS).save(os.path.join(RA, 'ban_do.webp'), quality=88)

# Đường tâm thân rồng từ chóp đuôi lên sau đầu (toạ độ ảnh 1070×2000)
DIEM = [(600, 1680), (450, 1712), (300, 1715), (180, 1660), (100, 1560), (85, 1460), (140, 1370), (260, 1330), (400, 1345),
        (540, 1400), (680, 1470), (820, 1460), (910, 1380), (930, 1260), (920, 1140), (860, 1065), (720, 1040), (560, 1050),
        (420, 1100), (320, 1080), (260, 1000), (300, 920), (420, 870), (580, 840), (720, 800), (800, 700), (790, 560),
        (720, 440), (600, 360), (470, 300)]
P = np.array(DIEM, float)
Q = np.vstack([P[0], P, P[-1]])
pts = []
for i in range(1, len(Q) - 2):
    p0, p1, p2, p3 = Q[i - 1:i + 3]
    for t in np.linspace(0, 1, 12, endpoint=False):
        pts.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
pts.append(P[-1])
so = ', '.join(f'{x:.1f}, {y:.1f}' for x, y in pts)
with open(os.path.join(WEB, 'src', 'game', 'dua-rong-duong.ts'), 'w', encoding='utf-8') as f:
    f.write('// Sinh bằng tools/tao-ban-do-dua-rong.py, không sửa tay.\n')
    f.write('// Đường tâm đường đua trên ảnh bản đồ rồng (assets/game/dua_rong/ban_do.webp, toạ độ ảnh gốc), từ chóp đuôi lên sau đầu.\n')
    f.write(f'export const BAN_DO_W = {BW};\nexport const BAN_DO_H = {BH};\n')
    f.write(f'/** x0, y0, x1, y1, … */\nexport const DUONG_ANH: number[] = [{so}];\n')
print('xong', len(pts), 'điểm')

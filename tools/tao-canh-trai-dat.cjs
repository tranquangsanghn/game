// Vẽ cảnh vật các lục địa (cây, công trình nổi tiếng, vật nhỏ) và mẫu đất lặp của bản đồ Trái Đất, bằng canvas trong Chromium (Playwright).
// Chạy: node tools/tao-canh-trai-dat.cjs  → web/public/assets/game/trai_dat/{canh.webp, dat_*.webp} + web/src/game/trai-dat-hinh.ts (không sửa tay)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..', 'web');

function ve() {
  const TAU = Math.PI * 2, V = '#2b1d14';
  let c; // canvas đang vẽ: gốc ở giữa đáy, đơn vị thế giới
  let hat = 1;
  const r = () => ((hat = (hat * 16807) % 2147483647) / 2147483647);
  const to = (mau, vien = 6) => { if (mau) { c.fillStyle = mau; c.fill(); } if (vien) { c.lineWidth = vien; c.strokeStyle = V; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
  const P = (mau, d, vien = 6) => { c.beginPath(); for (let i = 0; i < d.length; i += 2) i ? c.lineTo(d[i], d[i + 1]) : c.moveTo(d[0], d[1]); c.closePath(); to(mau, vien); };
  const R = (mau, x, y, w, h, vien = 6) => { c.beginPath(); c.rect(x, y, w, h); to(mau, vien); };
  const E = (mau, x, y, a, b = a, vien = 6, g = 0) => { c.beginPath(); c.ellipse(x, y, a, b, g, 0, TAU); to(mau, vien); };
  const L = (mau, w, ...d) => { c.beginPath(); for (let i = 0; i < d.length; i += 2) i ? c.lineTo(d[i], d[i + 1]) : c.moveTo(d[0], d[1]); c.lineWidth = w; c.strokeStyle = mau; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
  const Q = (mau, w, x0, y0, cx, cy, x1, y1) => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.lineWidth = w; c.strokeStyle = mau; c.lineCap = 'round'; c.stroke(); };
  const bong = (a, b = a * 0.28) => { c.beginPath(); c.ellipse(0, -b * 0.4, a, b, 0, 0, TAU); c.fillStyle = 'rgba(20,20,30,0.22)'; c.fill(); };
  /** Tán lá: chùm hình tròn có viền chung, sáng phía trên trái */
  const tan = (ds, dam, vua, sang) => {
    for (const [x, y, a] of ds) E(V, x, y, a + 6, a + 6, 0);
    for (const [x, y, a] of ds) E(dam, x, y, a, a, 0);
    for (const [x, y, a] of ds) E(vua, x - a * 0.12, y - a * 0.16, a * 0.82, a * 0.8, 0);
    for (const [x, y, a] of ds) E(sang, x - a * 0.3, y - a * 0.38, a * 0.42, a * 0.36, 0);
  };
  const than = (mau, sang, w, h, xoe = 1.7) => { P(mau, [-w * xoe, 0, -w, -h * 0.25, -w * 0.8, -h, w * 0.8, -h, w, -h * 0.25, w * xoe, 0]); L(sang, w * 0.35, -w * 0.35, -h * 0.2, -w * 0.3, -h * 0.9); };
  const thong = (h, dam, sang, tuyet) => {
    bong(h * 0.28); than('#6b4326', '#8a5a34', 16, h * 0.25);
    for (let i = 0; i < 4; i++) {
      const y = -h * (0.16 + i * 0.2), w = h * (0.31 - i * 0.055), t = h * 0.36;
      const d = [0, y - t, w * 0.55, y - t * 0.42, w * 0.4, y - t * 0.4, w, y, w * 0.45, y + 10, 0, y - 4, -w * 0.45, y + 10, -w, y, -w * 0.4, y - t * 0.4, -w * 0.55, y - t * 0.42];
      P(dam, d); P(sang, [0, y - t + 14, -w * 0.45, y - t * 0.42, -w * 0.34, y - t * 0.38, -w * 0.82, y - 8, -w * 0.3, y - 6], 0);
      if (tuyet) { P('#f6fbff', [0, y - t + 4, w * 0.5, y - t * 0.45, w * 0.18, y - t * 0.5, 0, y - t * 0.36, -w * 0.2, y - t * 0.5, -w * 0.5, y - t * 0.45], 0); P('#f6fbff', [w, y, w * 0.6, y - t * 0.2, w * 0.45, y - 8], 0); P('#f6fbff', [-w, y, -w * 0.6, y - t * 0.2, -w * 0.45, y - 8], 0); }
    }
  };
  const co = (h, dam, sang) => { // cây cọ
    bong(90); Q(V, 38, 0, 0, 30, -h * 0.5, -10, -h); Q('#a9753f', 27, 0, 0, 30, -h * 0.5, -10, -h);
    for (let i = 1; i < 11; i++) { const t = i / 11, x = 2 * t * (1 - t) * 30 - t * t * 10, y = -h * t; L('#7b4f28', 5, x - 13, y + 4, x + 13, y); }
    for (const [mau, w] of [[V, 1.35], [dam, 1], [sang, 0.4]]) for (let i = 0; i < 9; i++) {
      const g = -Math.PI * (0.02 + (i / 8) * 0.96), lx = Math.cos(g) * 165, ly = Math.sin(g) * 70;
      c.beginPath(); c.moveTo(-10, -h); c.quadraticCurveTo(-10 + lx * 0.6, -h + ly - 62, -10 + lx, -h + ly + 62);
      c.quadraticCurveTo(-10 + lx * 0.5, -h + ly * 0.6 - 62 + 48 * w, -10, -h + 14 * w); c.closePath(); c.fillStyle = mau; if (w > 1) { c.lineWidth = 11; c.strokeStyle = V; c.stroke(); } c.fill();
    }
    E('#6d4423', -24, -h + 14, 15, 16, 5); E('#6d4423', 8, -h + 18, 15, 16, 5);
  };
  const thap = (x, y, w, h, mau, toi) => { R(mau, x - w / 2, y - h, w, h); c.fillStyle = toi; c.fillRect(x + w * 0.12, y - h + 3, w * 0.38 - 3, h - 6); };
  const cua = (x, y, w, h, mau = '#3a2a20') => { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h * 0.55); c.arc(x, y - h * 0.55, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); to(mau, 4); };

  const H = {};
  const T = (ten, w, h, f, tl = 0.5) => { H[ten] = { w, h, f, tl }; };
  // ─── Cây ───
  T('keo', 460, 400, () => { bong(110); P('#7a5130', [-26, 0, -14, -120, -110, -250, -90, -258, 0, -160, 95, -262, 116, -252, 18, -120, 26, 0]); tan([[-140, -270, 62], [-55, -300, 76], [45, -306, 80], [140, -272, 64], [0, -262, 62], [-90, -258, 52], [95, -256, 52]].map(([x, y, a]) => [x, y, a]), '#5d7c25', '#83a437', '#b4cc58'); });
  T('baobab', 420, 430, () => { bong(130); P('#93705a', [-105, 0, -84, -60, -78, -230, -160, -330, -140, -340, -60, -275, -30, -370, -12, -370, -10, -280, 50, -365, 66, -358, 40, -270, 140, -335, 156, -322, 78, -230, 84, -60, 108, 0]); L('#b5917a', 14, -45, -30, -42, -220); L('#745341', 10, 40, -20, 38, -220); tan([[-155, -345, 38], [-30, -385, 42], [68, -375, 40], [150, -338, 38]], '#57772c', '#7fa03c', '#acc65c'); });
  T('co', 400, 420, () => co(330, '#2f8a3a', '#7ccf55'));
  T('rung', 420, 520, () => { bong(120); than('#5d3b22', '#80553a', 28, 300, 2.4); tan([[-105, -300, 78], [100, -310, 82], [0, -290, 74], [-70, -390, 84], [68, -400, 82], [0, -440, 68]], '#14592c', '#23813a', '#5fbf4b'); for (const [x, y, d] of [[-120, -245, 90], [-60, -232, 120], [70, -240, 100], [128, -250, 75]]) Q('#2f9440', 8, x, y, x + 12, y + d * 0.5, x - 4, y + d); E('#ff5f8a', -95, -330, 13, 13, 4); E('#ffd447', 88, -350, 13, 13, 4); E('#ff5f8a', 25, -420, 12, 12, 4); });
  T('soi', 400, 410, () => { bong(110); than('#75492a', '#97663f', 26, 200, 2); tan([[-95, -220, 72], [95, -225, 74], [0, -205, 66], [-55, -300, 80], [60, -305, 78], [0, -340, 58]], '#2c7a34', '#4aa544', '#93d65c'); });
  T('phong', 400, 410, () => { bong(110); than('#6b452b', '#8f6340', 24, 200, 2); tan([[-95, -220, 72], [95, -225, 74], [0, -205, 66], [-55, -300, 80], [60, -305, 78], [0, -340, 58]], '#a5361d', '#d95a26', '#ffab3d'); });
  T('dao', 420, 400, () => { bong(110); P('#5a3a33', [-24, 0, -18, -100, -110, -230, -92, -238, 0, -150, 80, -240, 98, -230, 20, -100, 26, 0]); tan([[-120, -240, 66], [115, -245, 66], [-50, -290, 78], [50, -295, 76], [0, -235, 62], [0, -340, 52]], '#d76c9a', '#f59bc0', '#ffd6e6'); for (let i = 0; i < 9; i++) E('#ffb6d2', -120 + i * 30, -6 + (i % 3) * 5 - 8, 6, 4, 0); });
  T('tre', 300, 430, () => { bong(90); [[-70, 330, -14], [-38, 395, -5], [-4, 360, 4], [30, 405, 10], [66, 340, 22]].forEach(([x, h, n], k) => { Q(V, 24, x, 0, x, -h * 0.5, x + n, -h); Q(k % 2 ? '#7cc04a' : '#5ea83c', 15, x, 0, x, -h * 0.5, x + n, -h); for (let i = 1; i < 7; i++) L('#3c7a2a', 5, x - 8 + n * (i / 7) ** 2, (-h * i) / 7, x + 8 + n * (i / 7) ** 2, (-h * i) / 7); for (let i = 3; i < 8; i++) for (const s of [-1, 1]) { const y = (-h * i) / 7.4, a = x + n * (i / 7) ** 2; P('#4f9d37', [a, y, a + s * 26, y - 20, a + s * 62, y + 8, a + s * 30, y - 2], 3); } }); });
  T('thong', 330, 500, () => thong(440, '#1f5f3a', '#3f8f52', false));
  T('thongTuyet', 330, 500, () => thong(440, '#2a5a55', '#4c857a', true));
  T('bachDan', 360, 470, () => { bong(95); P('#e6ded0', [-22, 0, -14, -160, -80, -300, -66, -308, 2, -200, 40, -340, 56, -336, 16, -160, 24, 0]); L('#b8a58c', 8, 4, -20, 2, -150); L('#c98f6a', 6, -10, -60, -6, -110); tan([[-95, -320, 58], [-30, -365, 66], [55, -375, 70], [100, -310, 50], [10, -300, 46]], '#4f7a58', '#78a377', '#b2cf9a'); });
  // ─── Vật nhỏ ───
  T('xuongRong', 220, 300, () => { bong(60); for (const [m, w] of [[V, 74], ['#2f8f45', 62]]) { L(m, w, 0, -20, 0, -240); L(m, w * 0.68, -4, -110, -74, -118, -76, -185); L(m, w * 0.68, 4, -80, 72, -90, 74, -165); } for (const x of [-16, 0, 16]) L('#6cc765', 5, x, -24, x, -240); E('#ff6f91', 0, -276, 16, 13, 5); });
  T('duongXi', 240, 130, () => { for (const [m, w] of [[V, 1.25], ['#2f9a3f', 1], ['#7bd35a', 0.35]]) for (let i = 0; i < 9; i++) { const g = -Math.PI * (0.06 + (i / 8) * 0.88); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(Math.cos(g) * 60, Math.sin(g) * 100, Math.cos(g) * 112, Math.sin(g) * 80 - 10); c.lineWidth = 17 * w; c.strokeStyle = m; c.lineCap = 'round'; c.stroke(); } });
  T('hoa', 220, 110, () => { for (let i = 0; i < 9; i++) { const x = -88 + i * 22, y = -(30 + ((i * 37) % 40)); L('#3f8f35', 6, x, 0, x, y); E(['#ff5d5d', '#ffd23f', '#ff8bd0', '#fff'][i % 4], x, y - 10, 14, 14, 4); E('#ffb52e', x, y - 10, 5, 5, 0); } });
  T('coKho', 200, 120, () => { for (let i = 0; i < 13; i++) { const g = (i - 6) * 11; Q(i % 2 ? '#d9b653' : '#b48f36', 9, i - 6, 0, g * 0.5, -60, g * 1.3, -74 - ((i * 29) % 34)); } });
  T('luongTuyet', 300, 110, () => { P('#dcecf7', [-140, 0, -110, -50, -50, -86, 10, -70, 60, -94, 116, -48, 142, 0]); P('#fff', [-126, -8, -100, -46, -48, -74, 6, -60, -30, -34, -70, -20], 0); });
  T('tangBang', 330, 330, () => { P('#a9dcf2', [-150, 0, -120, -120, -70, -150, -50, -290, 10, -230, 50, -300, 90, -150, 140, -110, 154, 0]); P('#e6f8ff', [-50, -284, 6, -226, -20, -110, -70, -60, -110, -110, -66, -146], 0); P('#6fb7da', [50, -290, 86, -148, 136, -106, 146, -6, 60, -6, 30, -130], 0); L('#fff', 6, 10, -225, -14, -110, 20, -40); });
  T('chimCanhCut', 260, 150, () => { [[-80, 0.85], [0, 1], [82, 0.75]].forEach(([x, k]) => { c.save(); c.translate(x, 0); c.scale(k, k); E('#2b3244', 0, -66, 38, 60); E('#fff', 4, -56, 25, 44, 0); E('#2b3244', 0, -116, 27, 25); E('#fff', 6, -114, 15, 14, 0); E('#111', 9, -118, 4, 4, 0); P('#ffa726', [16, -112, 38, -106, 16, -102], 4); E('#ffa726', -14, -4, 14, 7, 4); E('#ffa726', 14, -4, 14, 7, 4); c.restore(); }); });
  T('leuCo', 360, 230, () => { bong(170); P('#f3ead6', [-150, 0, -150, -96, 150, -96, 150, 0]); P('#e3d3b2', [-168, -92, -40, -196, 40, -196, 168, -92]); R('#c0392b', -150, -92, 300, 16, 4); R('#c0392b', -150, -26, 300, 12, 4); P('#8d6b45', [-40, -194, 0, -216, 40, -194], 5); R('#b5482f', -34, -78, 68, 78); L('#ffd36b', 5, 0, -74, 0, -4); });
  T('mesa', 560, 380, () => { bong(260); P('#b9572f', [-250, 0, -200, -110, -160, -130, -150, -330, 150, -340, 166, -140, 214, -110, 256, 0]); P('#e58a4e', [-150, -326, 146, -336, 120, -300, -120, -292], 0); c.save(); c.globalAlpha = 0.5; for (const y of [-250, -200, -150]) L('#7f3218', 10, -146, y, 150, y - 6); c.restore(); L('#8d3b1d', 8, -80, -290, -84, -140); L('#8d3b1d', 8, 50, -296, 44, -150); L('#8d3b1d', 8, -190, -100, -226, -10); L('#8d3b1d', 8, 190, -100, 216, -10); });
  T('igloo', 320, 190, () => { bong(150); c.beginPath(); c.arc(0, -6, 140, Math.PI, 0); c.closePath(); to('#e9f6fd'); c.save(); c.beginPath(); c.arc(0, -6, 136, Math.PI, 0); c.clip(); for (const y of [-40, -76, -110]) L('#a8cfe2', 5, -140, y, 140, y); for (let i = 0; i < 9; i++) for (const [y, l] of [[-40, 0], [-76, 16]]) L('#a8cfe2', 5, -130 + i * 34 + l, y, -130 + i * 34 + l, y + 34); c.restore(); cua(40, -2, 82, 88, '#27455a'); });
  T('luaMach', 260, 120, () => { for (let i = 0; i < 15; i++) { const x = -112 + i * 16, y = -64 - ((i * 23) % 34); L('#c79a2f', 6, x, 0, x, y); E('#f3cd52', x, y - 8, 7, 18, 3); } });
  // ─── Công trình / kỳ quan ───
  const kimTu = (w, h) => { P('#e9c274', [-w, 0, 0, -h, w, 0]); P('#bd8f45', [0, -h, w, 0, w * 0.28, 0], 0); c.save(); c.beginPath(); c.moveTo(-w, 0); c.lineTo(0, -h); c.lineTo(w, 0); c.clip(); for (let y = -36, k = 0; y > -h; y -= 36, k++) { L('rgba(110,70,20,0.35)', 4, -w, y, w, y); for (let x = -w + (k % 2) * 40; x < w; x += 80) L('rgba(110,70,20,0.25)', 4, x, y, x, y + 36); } c.restore(); P(null, [-w, 0, 0, -h, w, 0]); };
  T('kimTuThap', 1250, 760, () => { c.save(); c.translate(330, 0); kimTu(280, 390); c.restore(); c.save(); c.translate(-120, 0); kimTu(480, 720); c.restore(); cua(-170, 0, 90, 110); }, 0.4);
  T('nhanSu', 560, 360, () => { bong(250); P('#dcb164', [-250, 0, -250, -46, -130, -60, -110, -130, 60, -150, 210, -120, 246, -40, 246, 0]); P('#c79a4d', [60, -146, 206, -118, 240, -40, 240, -6, 120, -6], 0); P('#3c79b8', [-150, -90, -130, -270, -80, -320, -20, -320, 26, -270, 44, -90]); for (let i = 0; i < 5; i++) { L('#ffd35c', 8, -138 + i, -130 - i * 32, -112 + i * 3, -130 - i * 32); L('#ffd35c', 8, 12 - i * 2, -130 - i * 32, 36 - i * 3, -130 - i * 32); } P('#ecc67c', [-104, -100, -108, -270, 2, -270, -2, -100, -52, -76]); E('#3a2a20', -76, -204, 9, 7, 0); E('#3a2a20', -28, -204, 9, 7, 0); L('#a57732', 6, -52, -196, -56, -164, -46, -162); L('#a57732', 6, -70, -138, -34, -138); }, 0.45);
  T('eiffel', 560, 1180, () => { bong(250); const m = '#8b6a4c'; const ch = (s) => { c.beginPath(); c.moveTo(s * 250, 0); c.quadraticCurveTo(s * 80, -380, s * 22, -1000); c.lineTo(0, -1000); c.lineTo(0, -560); c.quadraticCurveTo(s * 40, -330, s * 150, 0); c.closePath(); to(m); }; ch(-1); ch(1); for (const [s] of [[-1], [1]]) for (let i = 0; i < 8; i++) { const t = i / 8, a = s * (240 - 168 * t), b = s * (158 - 118 * t), y = -20 - 520 * t; L('#5f4630', 6, a, y, b, y - 62); L('#5f4630', 6, b, y, a - s * 18, y - 62); } for (let i = 0; i < 9; i++) { const y = -590 - i * 44, w = 58 - i * 4; L('#5f4630', 5, -w, y, w, y - 40); L('#5f4630', 5, w, y, -w, y - 40); } c.beginPath(); c.moveTo(-152, -190); c.quadraticCurveTo(0, -330, 152, -190); c.lineWidth = 16; c.strokeStyle = V; c.stroke(); c.lineWidth = 8; c.strokeStyle = '#b08a64'; c.stroke(); R('#a5815d', -176, -276, 352, 34); R('#a5815d', -96, -560, 192, 28); R('#a5815d', -36, -1022, 72, 34); L(V, 14, 0, -1022, 0, -1150); L('#d9b48a', 5, 0, -1026, 0, -1146); }, 0.4);
  T('coiXayGio', 460, 560, () => { bong(150); P('#f2e6d0', [-110, 0, -72, -290, 72, -290, 110, 0]); P('#d6c4a0', [20, -288, 70, -288, 106, -4, 40, -4], 0); P('#b7412f', [-88, -288, 0, -380, 88, -288]); cua(0, 0, 58, 92, '#7a4a2a'); R('#8fd0ea', -20, -210, 40, 46, 5); for (let i = 0; i < 4; i++) { c.save(); c.translate(0, -320); c.rotate(i * Math.PI / 2 + 0.5); L(V, 13, 0, 0, 0, -205); R('#fff7e6', 4, -200, 46, 150, 5); for (let k = 1; k < 5; k++) L('#a98a63', 4, 4, -200 + k * 30, 50, -200 + k * 30); c.restore(); } E('#7a4a2a', 0, -320, 15); });
  T('dauTruong', 900, 420, () => { bong(420); P('#dcc096', [-420, 0, -420, -230, -300, -250, -290, -350, 200, -350, 250, -260, 420, -230, 420, 0]); c.fillStyle = '#b99a6c'; c.fillRect(240, -228, 176, 224); for (const [y, n0, n1] of [[-20, 0, 12], [-130, 0, 12], [-236, 2, 9]]) for (let i = n0; i < n1; i++) cua(-385 + i * 70, y, 44, 82, '#5a4430'); for (const y of [-116, -226]) L('#f3dfb8', 12, -414, y, 414, y); }, 0.45);
  T('dongHo', 330, 820, () => { bong(120); thap(0, 0, 150, 560, '#d9b36c', '#b58d4a'); for (const x of [-48, 0, 48]) for (let y = -60; y > -520; y -= 92) R('#7b5c30', x - 9, y - 58, 18, 58, 0); thap(0, -556, 178, 150, '#e3c07c', '#c09a55'); E('#fffbe8', 0, -632, 56); L(V, 8, 0, -632, 0, -672); L(V, 8, 0, -632, 28, -616); P('#4a6b5c', [-92, -704, 0, -800, 92, -704]); L('#ffd35c', 8, 0, -798, 0, -816); });
  T('vuongMien', 720, 640, () => { bong(330); R('#e8dcc4', -300, -230, 600, 230); for (let i = 0; i < 7; i++) cua(-252 + i * 84, 0, 46, 110, i === 3 ? '#7a3b22' : '#6d7f96'); [[-240, 330, '#3a9b5c', '#fff'], [-120, 390, '#e0483c', '#ffd35c'], [0, 520, '#2f7fd0', '#ffd35c'], [124, 400, '#f0a52c', '#e0483c'], [240, 330, '#8c4fc4', '#fff']].forEach(([x, h, a, b]) => { thap(x, -220, 74, h - 250, '#d9573f', '#a93c2b'); const y = -h + 30; c.beginPath(); c.moveTo(x, y - 128); c.bezierCurveTo(x + 14, y - 80, x + 64, y - 70, x + 54, y - 22); c.quadraticCurveTo(x + 44, y + 4, x + 30, y + 4); c.lineTo(x - 30, y + 4); c.quadraticCurveTo(x - 44, y + 4, x - 54, y - 22); c.bezierCurveTo(x - 64, y - 70, x - 14, y - 80, x, y - 128); c.closePath(); to(a); c.save(); c.clip(); for (let k = -2; k < 4; k++) L(b, 9, x - 70, y - 10 - k * 30, x + 70, y - 60 - k * 30); c.restore(); L('#ffd35c', 7, x, y - 126, x, y - 154); }); }, 0.45);
  T('truongThanh', 1300, 420, () => { const t = (x, h) => { thap(x, 0, 190, h, '#b7a48a', '#93816a'); for (let i = 0; i < 5; i++) R('#b7a48a', x - 95 + i * 40, -h - 30, 28, 34, 5); cua(x - 20, -h + 130, 46, 70); }; P('#c4b298', [-600, 0, -600, -150, -330, -190, 0, -150, 330, -200, 600, -150, 600, 0]); for (let i = 0; i < 22; i++) { const x = -590 + i * 55, y = -150 - 45 * Math.sin(((x + 600) / 600) * Math.PI) ** 2; R('#c4b298', x, y - 34, 34, 40, 5); } c.save(); c.globalAlpha = 0.45; for (const y of [-36, -76, -116]) for (let i = 0; i < 19; i++) L('#7d6b55', 4, -580 + i * 64 + (y / 36) * 12, y, -540 + i * 64 + (y / 36) * 12, y); c.restore(); t(-440, 270); t(10, 330); t(450, 280); }, 0.4);
  T('chuaThap', 520, 900, () => { bong(210); for (let i = 0; i < 5; i++) { const y = -i * 150, w = 170 - i * 24; R('#c9402e', -w, y - 110, 2 * w, 110); for (let k = -2; k <= 2; k++) if (Math.abs(k) * 62 < w - 20) (i || k ? R('#ffdf8a', k * 62 - 15, y - 82, 30, 48, 4) : cua(0, y, 62, 92, '#5a2418')); c.beginPath(); c.moveTo(-w - 78, y - 122); c.quadraticCurveTo(-w - 10, y - 116, -w + 24, y - 176); c.lineTo(w - 24, y - 176); c.quadraticCurveTo(w + 10, y - 116, w + 78, y - 122); c.lineTo(w + 40, y - 98); c.lineTo(-w - 40, y - 98); c.closePath(); to('#2f6b5b'); L('#5fae93', 6, -w + 20, y - 164, w - 20, y - 164); } L(V, 16, 0, -776, 0, -880); L('#ffd35c', 8, 0, -776, 0, -876); E('#ffd35c', 0, -820, 16, 12, 4); }, 0.45);
  T('chuaMotCot', 420, 420, () => { E('#4b9fc4', 0, -34, 200, 60); E('#8fd3e8', -30, -44, 120, 26, 0); for (const [x, y] of [[-130, -30], [120, -26], [80, -54], [-70, -62]]) { E('#3f9a48', x, y, 24, 10, 4); E('#ff8bbd', x + 4, y - 10, 9, 9, 3); } thap(0, -40, 52, 120, '#b9a78c', '#94836a'); P('#7d4a2b', [-24, -110, -110, -168, 110, -168, 24, -110]); R('#a8452f', -112, -262, 224, 94); cua(0, -170, 56, 80, '#4a2114'); for (const x of [-76, 76]) R('#ffdf8a', x - 16, -238, 32, 44, 4); c.beginPath(); c.moveTo(-180, -276); c.quadraticCurveTo(-110, -276, -84, -350); c.lineTo(84, -350); c.quadraticCurveTo(110, -276, 180, -276); c.lineTo(150, -252); c.lineTo(-150, -252); c.closePath(); to('#a65a34'); c.save(); c.globalAlpha = 0.6; for (let i = -4; i < 5; i++) L('#6f3219', 5, i * 18, -344, i * 30, -260); c.restore(); L('#ffd35c', 9, -84, -354, -96, -378); L('#ffd35c', 9, 84, -354, 96, -378); });
  T('taj', 980, 760, () => { bong(460); const vom = (x, y, k, m) => { c.beginPath(); c.moveTo(x, y - 190 * k); c.bezierCurveTo(x + 20 * k, y - 140 * k, x + 130 * k, y - 130 * k, x + 100 * k, y); c.lineTo(x - 100 * k, y); c.bezierCurveTo(x - 130 * k, y - 130 * k, x - 20 * k, y - 140 * k, x, y - 190 * k); c.closePath(); to(m); E('#fff', x - 40 * k, y - 80 * k, 18 * k, 40 * k, 0, 0.3); L('#e8b94a', 8 * k + 2, x, y - 190 * k, x, y - 226 * k); }; R('#e6e0d6', -450, -50, 900, 50); for (const x of [-410, 410]) { thap(x, -50, 48, 480, '#f7f3ea', '#d5ccbd'); for (const y of [-200, -350]) R('#e6dccb', x - 34, y, 68, 14, 4); vom(x, -528, 0.3, '#f7f3ea'); } R('#fbf8f1', -270, -330, 540, 280); vom(-180, -330, 0.5, '#f1ece1'); vom(180, -330, 0.5, '#f1ece1'); R('#f1ece1', -96, -400, 192, 70); vom(0, -400, 1.15, '#fbf8f1'); for (const x of [-196, 196]) for (const y of [-54, -190]) cua(x, y, 74, 110, '#b7ab99'); R('#f1ece1', -100, -350, 200, 300); cua(0, -52, 140, 240, '#a89c8a'); }, 0.42);
  T('phuSi', 1300, 720, () => { c.beginPath(); c.moveTo(-630, 0); c.quadraticCurveTo(-260, -120, -110, -660); c.lineTo(-60, -640); c.lineTo(0, -664); c.lineTo(60, -642); c.lineTo(110, -660); c.quadraticCurveTo(260, -120, 630, 0); c.closePath(); to('#5b7ba8'); c.save(); c.clip(); P('#48658f', [60, -660, 700, 0, 160, 0, 90, -340], 0); P('#fff', [-190, -430, -110, -680, 110, -680, 192, -424, 130, -470, 96, -380, 50, -450, 0, -360, -46, -450, -96, -384, -130, -468], 0); P('#d5e4f2', [60, -660, 110, -680, 192, -424, 130, -470, 104, -400], 0); c.restore(); }, 0.35);
  T('nuThan', 460, 1080, () => { bong(200); P('#b9a68a', [-200, 0, -180, -70, 180, -70, 200, 0]); P('#d2c0a2', [-120, -68, -100, -330, 100, -330, 120, -68]); R('#b9a68a', -120, -356, 240, 30); const x = '#6fb3a0', d = '#4f8f7e'; P(x, [-86, -354, -70, -700, -40, -760, 44, -760, 74, -690, 92, -354]); for (const k of [-46, -14, 20, 54]) L(d, 9, k, -366, k * 0.6, -690); P(x, [-50, -740, -104, -930, -76, -942, -10, -760]); P('#c8a24a', [-118, -930, -62, -950, -78, -980, -108, -970]); P('#ffb52e', [-112, -974, -98, -1050, -76, -982], 5); P(x, [60, -720, 104, -600, 70, -560, 30, -640]); P('#e4d7b8', [52, -640, 108, -652, 120, -560, 64, -550]); E(x, 4, -792, 36, 42); for (let i = 0; i < 7; i++) { const g = -Math.PI * (0.1 + (i / 6) * 0.8); P(x, [4 + Math.cos(g - 0.12) * 34, -812 + Math.sin(g - 0.12) * 30, 4 + Math.cos(g) * 78, -812 + Math.sin(g) * 72, 4 + Math.cos(g + 0.12) * 34, -812 + Math.sin(g + 0.12) * 30], 4); } R(d, -36, -824, 80, 14, 4); }, 0.42);
  T('nhaChocTroi', 760, 1100, () => { bong(350); const n = (x, w, h, m, t) => { thap(x, 0, w, h, m, t); for (let y = -h + 30; y < -40; y += 46) for (let k = 0; k < Math.floor((w - 20) / 34); k++) { c.fillStyle = (k * 7 + Math.round(y)) % 3 ? '#ffe9a3' : '#5f7a96'; c.fillRect(x - w / 2 + 16 + k * 34, y, 18, 26); } }; n(-250, 170, 520, '#8aa4bd', '#6b859f'); n(250, 180, 620, '#c49a72', '#a07a55'); n(-90, 170, 720, '#a9b7c4', '#8493a3'); n(90, 200, 760, '#9f8e80', '#7f7064'); n(90, 140, 880, '#ab9a8b', '#897a6d'); P('#8f7f72', [40, -880, 90, -960, 140, -880]); L(V, 14, 90, -950, 90, -1080); L('#cfd8e0', 6, 90, -950, 90, -1076); }, 0.4);
  T('maya', 860, 560, () => { bong(410); for (let i = 0; i < 6; i++) { const w = 400 - i * 52; R(i % 2 ? '#b7aa8a' : '#c8bb9a', -w, -(i + 1) * 66, 2 * w, 66); c.fillStyle = '#8f8466'; c.fillRect(w * 0.5, -(i + 1) * 66 + 4, w * 0.5 - 4, 58); L('#6fae4c', 7, -w + 6, -(i + 1) * 66 + 2, -w + 70, -(i + 1) * 66 + 2); } P('#e3d8ba', [-78, 0, -54, -396, 54, -396, 78, 0]); for (let y = -20; y > -390; y -= 24) L('#8f8466', 5, -72 + -y * 0.05, y, 72 + y * 0.05, y); R('#d5c9a8', -110, -506, 220, 110); cua(0, -396, 60, 86); R('#b7aa8a', -128, -536, 256, 34); }, 0.42);
  T('chuaCuuThe', 760, 1000, () => { P('#5d8a4a', [-330, 0, -240, -130, -130, -210, 130, -215, 250, -120, 340, 0]); P('#7fb25e', [-300, -10, -220, -120, -120, -196, 20, -200, -60, -90], 0); R('#a9a194', -70, -340, 140, 136); const m = '#eee9df', d = '#c4bcac'; P(m, [-62, -336, -50, -700, -40, -770, 40, -770, 50, -700, 62, -336]); P(m, [-44, -768, -340, -776, -352, -740, -330, -724, -180, -690, -50, -640, 50, -640, 180, -690, 330, -724, 352, -740, 340, -776, 44, -768]); for (const x of [-30, 0, 30]) L(d, 8, x, -350, x * 0.6, -630); L(d, 7, -180, -700, -70, -660); L(d, 7, 180, -700, 70, -660); E(m, 0, -818, 34, 44); P(d, [-34, -826, -38, -770, -16, -776, -20, -812], 0); P(d, [34, -826, 38, -770, 16, -776, 20, -812], 0); L('#8f8574', 4, -12, -820, -6, -820); L('#8f8574', 4, 6, -820, 12, -820); }, 0.42);
  T('nhaHat', 1130, 470, () => { R('#c99a78', -460, -70, 920, 70); R('#8a5b42', -400, -110, 800, 42); const v = (x, w, h, s) => { c.beginPath(); c.moveTo(x, -108); c.quadraticCurveTo(x + s * w * 0.1, -108 - h * 0.8, x + s * w, -108 - h); c.quadraticCurveTo(x + s * w * 1.05, -108 - h * 0.35, x + s * w * 0.75, -108); c.closePath(); to('#fdfcf7'); L('#c9d3da', 6, x + s * w * 0.3, -116, x + s * w * 0.86, -108 - h * 0.76); L('#c9d3da', 6, x + s * w * 0.52, -116, x + s * w * 0.95, -108 - h * 0.5); }; v(330, 190, 160, 1); v(230, 210, 230, 1); v(90, 260, 310, 1); v(150, 220, 190, -1); v(-40, 250, 330, -1); v(-200, 200, 220, -1); }, 0.42);
  T('uluru', 1500, 420, () => { P('#c2512a', [-730, 0, -690, -160, -600, -270, -380, -330, -60, -345, 260, -320, 520, -250, 650, -150, 730, 0]); P('#e67a45', [-660, -150, -590, -250, -370, -312, -60, -328, 250, -304, 200, -270, -100, -280, -400, -250], 0); for (let i = 0; i < 15; i++) { const x = -600 + i * 86; Q('rgba(110,35,15,0.55)', 12, x, -40, x + 20, -140, x + (i % 2 ? 6 : 34), -210 - ((i * 31) % 60) + Math.abs(x) * 0.14); } }, 0.33);
  T('moai', 380, 330, () => { [[-110, 0.9], [6, 1.1], [118, 0.85]].forEach(([x, k]) => { c.save(); c.translate(x, 0); c.scale(k, k); P('#8b8a82', [-46, 0, -52, -120, -44, -250, 40, -250, 50, -120, 44, 0]); P('#a7a69c', [-44, -190, -44, -244, 32, -244, 34, -196], 0); P('#4b4a45', [-36, -190, 34, -190, 28, -172, -30, -172], 0); P('#9a998f', [-10, -190, 8, -190, 16, -120, -18, -120], 4); L('#4b4a45', 7, -24, -92, 24, -92); c.restore(); }); });
  // ─── Trên biển ───
  const nuoc = (a) => { c.save(); c.globalAlpha = 0.6; E('#8fd0ee', 0, -10, a, a * 0.16, 0); c.restore(); };
  T('thuyenBuom', 420, 440, () => { nuoc(190); L(V, 18, 0, -80, 0, -420); L('#9a6a3c', 9, 0, -80, 0, -416); P('#fff8e8', [14, -400, 160, -130, 14, -120]); P('#ff7043', [14, -250, 95, -250, 126, -190, 14, -190], 0); P('#f3e3c0', [-14, -370, -130, -130, -14, -120]); P('#a5613a', [-170, -90, 178, -90, 120, -14, -120, -14]); L('#d99a63', 9, -150, -72, 156, -72); });
  T('caVoi', 460, 260, () => { nuoc(210); c.beginPath(); c.moveTo(-190, -16); c.bezierCurveTo(-190, -170, 60, -190, 120, -70); c.quadraticCurveTo(150, -30, 190, -96); c.lineTo(214, -150); c.lineTo(150, -120); c.quadraticCurveTo(110, -120, 100, -50); c.lineTo(120, -16); c.closePath(); to('#3f78a8'); P('#cfe6f4', [-186, -18, -176, -50, -60, -36, 40, -18], 0); E('#101820', -128, -70, 8, 9, 0); Q('#bfe9ff', 12, -70, -140, -80, -220, -124, -214); Q('#bfe9ff', 12, -70, -140, -60, -224, -18, -210); });
  T('nuiBangTroi', 560, 440, () => { nuoc(260); P('#cfeaf7', [-230, -16, -190, -170, -120, -190, -60, -380, 10, -320, 60, -410, 130, -210, 200, -150, 240, -16]); P('#fff', [-60, -374, 6, -314, -30, -180, -110, -90, -180, -160, -116, -184], 0); P('#8cc7e2', [60, -400, 126, -206, 194, -146, 228, -22, 110, -22, 40, -190], 0); }, 0.45);

  // Xếp atlas theo kệ
  const ds = Object.entries(H).map(([ten, h]) => ({ ten, ...h, pw: Math.ceil(h.w * h.tl) + 6, ph: Math.ceil((h.h + 24) * h.tl) + 6 })).sort((a, b) => b.ph - a.ph);
  const AW = 2048; let x = 0, y = 0, cao = 0;
  for (const d of ds) { if (x + d.pw > AW) { x = 0; y += cao; cao = 0; } d.x = x; d.y = y; x += d.pw; cao = Math.max(cao, d.ph); }
  const cv = document.createElement('canvas'); cv.width = AW; cv.height = y + cao; c = cv.getContext('2d');
  const meta = {};
  for (const d of ds) {
    c.save(); c.beginPath(); c.rect(d.x + 1, d.y + 1, d.pw - 2, d.ph - 2); c.clip();
    c.translate(d.x + d.pw / 2, d.y + d.ph - 3 - 16 * d.tl); c.scale(d.tl, d.tl); hat = 77; d.f(); c.restore();
    meta[d.ten] = { sx: d.x, sy: d.y, w: d.pw, h: d.ph, k: +(1 / d.tl).toFixed(4) };
  }

  // ─── Mẫu đất lặp (256 px, dán 1024 đơn vị) ───
  const DAT = {
    cat: ['#ecca82', '#e2ba6c', '#f5dba0'], xavan: ['#cdb556', '#bda343', '#dfcb74'], rung: ['#3f9a45', '#2f8539', '#5bb653'], co: ['#76c152', '#66b144', '#92d56a'],
    tuyet: ['#eef6fb', '#dcebf5', '#ffffff'], thao: ['#a9be5e', '#98ad4d', '#c2d47c'], hem: ['#d08550', '#bf7340', '#e29e68'], uc: ['#d5703a', '#c45f2c', '#e88c52'],
  };
  const dat = {};
  for (const [ten, [g, t, s]] of Object.entries(DAT)) {
    const S = 256, k = document.createElement('canvas'); k.width = k.height = S; c = k.getContext('2d'); hat = 4242;
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    const lap = (px, py, f) => { for (const a of [-S, 0, S]) for (const b of [-S, 0, S]) { c.save(); c.translate(px + a, py + b); f(); c.restore(); } };
    for (let i = 0; i < 26; i++) { const px = r() * S, py = r() * S, a = 14 + r() * 30, m = i % 2 ? t : s; c.globalAlpha = 0.28; lap(px, py, () => { c.beginPath(); c.ellipse(0, 0, a, a * 0.55, 0, 0, TAU); c.fillStyle = m; c.fill(); }); }
    c.globalAlpha = 0.75;
    for (let i = 0; i < 34; i++) {
      const px = r() * S, py = r() * S, q = r();
      lap(px, py, () => {
        if (ten === 'cat' || ten === 'tuyet') Q(i % 2 ? t : s, 2, -10, 0, 0, -5 * q - 2, 11, 0);
        else if (ten === 'hem' || ten === 'uc') { c.beginPath(); c.ellipse(0, 0, 2 + 3 * q, 1.5 + 2 * q, 0, 0, TAU); c.fillStyle = i % 3 ? t : s; c.fill(); }
        else { L(i % 2 ? t : s, 2, -4, 0, -6, -6); L(i % 2 ? t : s, 2, 0, 0, 0, -8); L(i % 2 ? t : s, 2, 4, 0, 6, -6); }
      });
    }
    c.globalAlpha = 1; dat[ten] = k.toDataURL('image/webp', 0.95);
  }
  return { meta, canh: cv.toDataURL('image/webp', 0.92), h: cv.height, dat, png: cv.toDataURL() };
}

(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const kq = await p.evaluate(ve); await b.close();
  const ra = path.join(GOC, 'public/assets/game/trai_dat'); fs.mkdirSync(ra, { recursive: true });
  const ghi = (f, d) => fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  ghi(path.join(ra, 'canh.webp'), kq.canh);
  for (const [t, d] of Object.entries(kq.dat)) ghi(path.join(ra, `dat_${t}.webp`), d);
  if (process.argv[2]) ghi(process.argv[2], kq.png);
  const dong = Object.entries(kq.meta).map(([t, m]) => `  ${t}: ${JSON.stringify(m).replace(/"/g, '').replace(/,/g, ', ').replace(/:/g, ': ')},`).join('\n');
  fs.writeFileSync(path.join(GOC, 'src/game/trai-dat-hinh.ts'), `// Sinh bởi tools/tao-canh-trai-dat.cjs (không sửa tay): khung từng cảnh vật trong canh.webp, neo giữa đáy (đáy khung cách chân 16 đơn vị), k = đơn vị thế giới mỗi điểm ảnh\nexport interface KhungHinh { sx: number; sy: number; w: number; h: number; k: number }\nexport const HINH_TD = {\n${dong}\n} satisfies Record<string, KhungHinh>;\nexport type TenHinh = keyof typeof HINH_TD;\n`);
  console.log(Object.keys(kq.meta).length, 'hình, cao', kq.h);
})();

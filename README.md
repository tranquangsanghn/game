# Dragon Ball

Game 2 nhân vật, chơi bằng tay cầm kiểu Xbox, viết bằng TypeScript thuần (Vite), chỉ có giao diện (không có máy chủ), chạy trên GitHub Pages.

- Chơi online: https://tranquangsanghn.github.io/game/
- Mỗi lần push lên `main`, GitHub Actions tự build `web/` và deploy lên GitHub Pages.

## Chạy trên máy

Cần Node 20+. Chỉ có giao diện (`web/`), không có máy chủ. Không có chức năng lưu ván: mỗi lần vào là ván mới.

```bash
cd web
npm install
npm run dev
```

Mở http://localhost:5173.

## Đưa lên GitHub Pages

Mỗi lần push lên `main`, GitHub Actions (`.github/workflows/deploy.yml`) tự build `web/` và deploy lên GitHub Pages. Lần đầu cần bật: GitHub → repo → **Settings → Pages → Source: GitHub Actions**.

## Điều khiển

Hai người chơi chung một khung hình. Camera bám trung điểm hai nhân vật và tự zoom ra khi họ xa nhau;
hai người không đi xa nhau quá mức camera chứa nổi (màn hình hiện cảnh báo khi gần chạm giới hạn).

**🎮 Tay cầm** (Gamepad API, mapping "standard" kiểu Xbox; dành cho trẻ em nên chỉ dùng các nút đơn giản). Tay cầm thứ nhất điều khiển Mabu (thanh đen bên trái), tay cầm thứ hai điều khiển Zinbu (bên phải). Nối tay cầm rồi bấm một nút bất kỳ để trình duyệt nhận ra nó:
- **Mũi tên (chữ thập)**: chạy
- **Cần trái**: bay (gạt hướng nào bay hướng đó, tốn mana, bay xong nghỉ 2 giây; hết mana hoặc đang nghỉ thì chạy)
- **A**: đấm · **X**: đá · **Y**: chưởng (chiêu đặc biệt) — giữ để đánh liên tục, đánh theo hướng đang quay mặt (không có tâm ngắm)
- **B hoặc cần phải** (đẩy đâu cũng được): chiêu riêng — Mabu biến thành mây, Zinbu biến gà thành socola
- **Menu**: bắt đầu / tạm dừng / tiếp tục · **View**: khi chỉ có 1 tay cầm, chuyển tay cầm sang nhân vật kia
- Tay cầm rung khi nhân vật bị đánh / gục; chuyển sang cửa sổ khác thì ván tự tạm dừng (rút tay cầm thì không); 2 tay cầm giữ cố định vai (rút / cắm lại không đổi người)

Màn chọn có 3 thẻ (Mabu · Zinbu · Mabu + Zinbu): ◀ ▶ chọn, bấm **X** (viền thẻ thành vàng) rồi **B** để vào chơi luôn.

## Mục tiêu

Khám phá một thế giới mở duy nhất và nhặt đủ **7 viên ngọc rồng**. Cả hai nhân vật cùng gục là thua.

| Ngọc | Ở đâu |
| --- | --- |
| 1 sao | Vua gà rơi ra (Lục địa Gà) |
| 2 sao | Giấu trong 1 trong 4 bánh sinh nhật của Cell (Phi, Âu, Bắc Mỹ, Nam Mỹ): hạ hết Cell canh rồi chưởng vỡ bánh |
| 3 sao | Bóng ma Goku hoá thành khi chết (châu Úc) |
| 4 sao | Bà phù thuỷ trong mê cung bom (kim tự tháp ở Ai Cập) |
| 5 sao | Frieza rơi ra (thần điện, qua cổng dịch chuyển ở châu Âu) |
| 6 sao | Về đích đầu tiên ở đua ngựa (6 tượng ngựa ở Mông Cổ, châu Á, hiện sau khi lấy ngọc 2 sao) |
| 7 sao | Đội sống sót cuối cùng ở Đảo Sinh Tồn (bay máy bay tới) |

Càng chơi lâu trùm càng nguy hiểm: phút 5 Cell bạo nộ, phút 10 Frieza, phút 15 bóng ma Goku và đàn gà bay đi truy sát. **Phút 20** quái còn sống và cả đội bị triệu hồi về thần điện (4 trùm đã chết thì vào mê cung bom lượt cuối; đã có cả ngọc 4 sao thì chơi tự do). Trụ tới **phút 25** thì được thưởng các viên 1 / 2 / 3 / 5 sao còn thiếu.

## Các vùng

Bản đồ là Trái Đất vẽ bằng khối vuông: mỗi châu lục có nền đất, cây cối, nhà cửa và kỳ quan riêng, độ rộng tương đối như thật. Chưởng phá được mọi nhà cửa, cây cối.

- **Lục địa Gà** (giữa Đại Tây Dương): vua gà, tướng gà, gà con; có 2 quả cầu trốn (10 giây, hồi máu và mana).
- **5 châu lục có Cell**: Á – Âu – Phi liền nhau, Bắc Mỹ – Nam Mỹ liền nhau; sang nơi khác phải đi máy bay hoặc phi thuyền. Cây có hạt đậu xanh sáng thì rơi 2 hạt đậu thần.
- **Máy bay**: mọi người lên đủ mới cất cánh, người lên trước lái; bị chưởng trúng thì nổ, rơi xuống biển là chết. **Phi thuyền** tự bay vòng qua mọi châu lục, mỗi lần lên là tới châu lục kế tiếp.
- **Mê cung bom** (bước vào cửa kim tự tháp ở Ai Cập, ra bằng lối thoát góc dưới trái): không có chiêu thường, chỉ có bom lửa / nước / nổ (chọn ngẫu nhiên). Giữ **A hoặc X** càng lâu ném càng xa (1–4 ô), bom tự nổ sau 1 / 2 giây. **B hoặc Y** cứu đồng đội ở ô bên cạnh (bình nước khi cháy, kim châm khi trong bong bóng). Trong lúc này thế giới bên ngoài đứng yên.
- **Đua ngựa Mông Cổ**: mỗi người đi vào một tượng (**B** thoát, **Y** phá tượng) để chọn ngựa, rồi đua trên một con đường ngoằn ngoèo qua cồn cát, hẻm núi, thảo nguyên, sông, đèo, rừng, hồ băng. Cần trái / chữ thập: trái / phải lái, lên phi nhanh, xuống ghì cương · **A** giữ = nước rút (tốn sức bền) · **X** nhảy · **B** giữ = ôm cua gấp. Chạy qua cỏ, nước, mana, tăng tốc, giáp để ngựa khoẻ, nhanh, khéo hơn. Phải có người về nhất trong 5 phút; cả game chỉ được đua 2 ván, thua cả 2 là thua cả game.
- **Đảo Sinh Tồn**: 2 người đấu 15 quái, mỗi người 4 mạng. **A** nhảy dù / giữ để bắn · **X** dựng tường · **Y** đổi súng, giữ rồi thả để ném lựu đạn · **B** lên xuống xe / dùng hộp y tế. Cả đội bị loại là thua cả ván.

## Máu, mana và chiêu

- **Máu**: vào ván 150, tự hồi tới 150 khi 5 giây không bị đánh. Táo đỏ +100 (từ phút 10: +300). Cộng không giới hạn.
- **Mana**: vào ván 200, tự hồi tới 100. Bay tốn 15 / giây, chưởng 30, Biến mây / Biến socola 40; Đấm / Đá trúng hồi 5. Táo xanh +80.
- **Đậu thần**: +300 máu, +240 mana, +5 sát thương mỗi đòn.
- **Combo**: đánh liên tiếp vào cùng một con (cách nhau không quá 4 giây) thì sát thương nhân dần tới ×10.
- **Biến mây** (Mabu): 7 giây không nhận sát thương, quét trúng quái; hồi 25 giây. **Biến socola** (Zinbu): chưởng nổ, quái bị hạ thành thanh socola (ăn nhận một phần máu của nó vào cả máu lẫn mana, thêm sức mạnh), chưa chết thì đứng yên vài giây; quái đang hoá socola mà dính mây thì mất thêm 30% máu. Hồi 3 giây.
- **Đánh trúng nhau vẫn mất máu**; bị đồng đội hạ thì chết hẳn.
- **Cứu đồng đội**: người còn lại sống đủ 15 giây thì người ngã hồi sinh với một nửa máu tối đa, mỗi người 2 lần cả ván.
- **Hợp thể Super Bư** (trên thần điện, hoặc mọi nơi từ phút 8): hai người đứng gần nhau **cùng bấm A**; còn một người thì bấm **A + B**. Kéo dài 40 giây, máu gấp 3, sát thương gấp 4,5; người ít máu hơn lái, người nhiều máu hơn ra đòn (**A** đấm / đá · **X** đẻ con Bư · **Y** chưởng · **B** bóng ma). Cùng bấm **Y** để tách; chờ 20 giây mới hợp thể lại.

Luật và số liệu đầy đủ nằm trong `CLAUDE.md`.

## Đo hiệu năng

Mở game với `?doHieuNang` ở cuối đường dẫn (ví dụ `…/game/?doHieuNang`). Góc trên phải hiện bảng đo (bấm để thu gọn): FPS, thời gian từng phần logic / vẽ, số vật, RAM, cảnh báo bất thường. Log mỗi giây được giữ khoảng 10 phút gần nhất (còn cả khi tải lại trang); bấm **Tải log** để lấy file JSON.

## Nhúng vào trang khác (iframe)

Khi người chơi bấm Đóng, game gửi `postMessage('chicken-shooting-game:dong')` lên trang cha để trang cha tự đóng khung iframe.

## Cấu trúc

- `web/src/game/`: toàn bộ game (`game.ts` logic, `ve-canvas.ts` vẽ bằng Canvas 2D, dữ liệu nhân vật / quái / bản đồ)
- `web/src/giao-dien.ts`: các màn phủ (chọn nhân vật, tạm dừng, kết thúc)
- `web/public/assets/`: ảnh và âm thanh
- `tools/`: ảnh gốc và script dựng atlas (cần Python, Pillow, numpy); cảnh vật khối vuông dựng bằng `node tools/tao-canh-khoi.cjs`

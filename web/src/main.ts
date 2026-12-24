import './styles.css';
import { GiaoDien } from './giao-dien';

const goc = document.getElementById('app')!;
const gd = new GiaoDien(goc);
// Chờ phông điểm ảnh (tối đa 3s): chữ trên canvas vẽ sẵn thành ảnh nên phải có phông từ đầu
void Promise.race([
  Promise.all(['A', 'ạ'].map((c) => document.fonts.load('20px Khoi', c))),
  new Promise((ok) => setTimeout(ok, 3000)),
]).catch(() => undefined).then(() => gd.khoiDong());

// Bấm Đóng: trong iframe thì báo trang cha đóng khung game; chạy độc lập (không có trang cha) thì quay về màn bắt đầu
gd.onDong = () => {
  if (window.parent !== window) window.parent.postMessage('chicken-shooting-game:dong', '*');
  else window.location.reload();
};

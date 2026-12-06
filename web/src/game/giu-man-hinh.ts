/**
 * Giữ màn hình sáng khi đang chơi (Screen Wake Lock API).
 * Chơi bằng tay cầm thì hệ điều hành (Ubuntu / GNOME…) không coi là có thao tác nên tự làm tối,
 * khoá màn hình. Giữ wake lock thì trình duyệt báo cho hệ điều hành (Chrome / Firefox trên Linux
 * dùng D-Bus inhibit) là đang có chương trình chạy, không làm tối / khoá màn hình.
 * Trình duyệt tự nhả khoá khi tab bị ẩn / thu nhỏ; `capNhat()` gọi mỗi khung sẽ xin lại khi tab hiện lại.
 */
type KhoaMan = { released: boolean; release(): Promise<void>; addEventListener(t: 'release', fn: () => void): void };

export class GiuManHinh {
  private khoa: KhoaMan | null = null;
  private dangXin = false;
  private thuLai = 0;

  /** Gọi mỗi khung: `can` = có cần giữ màn hình sáng không */
  capNhat(can: boolean, now: number): void {
    const wl = (navigator as unknown as { wakeLock?: { request(t: 'screen'): Promise<KhoaMan> } }).wakeLock;
    if (!wl) return;
    const dangGiu = !!this.khoa && !this.khoa.released;
    if (!can) {
      if (dangGiu) this.nha();
      return;
    }
    if (dangGiu || this.dangXin || document.hidden || now < this.thuLai) return;
    this.dangXin = true;
    // Xin bị từ chối (cửa sổ chưa focus, pin yếu…) thì 2s sau thử lại
    this.thuLai = now + 2000;
    wl.request('screen').then((k) => {
      this.khoa = k;
      k.addEventListener('release', () => { if (this.khoa === k) this.khoa = null; });
    }).catch(() => { /* thử lại sau */ }).finally(() => { this.dangXin = false; });
  }

  nha(): void {
    const k = this.khoa;
    this.khoa = null;
    if (k && !k.released) k.release().catch(() => { /* bỏ qua */ });
  }
}

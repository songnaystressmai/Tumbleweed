# 🌵 Tumbleweed

Website tin tức điện ảnh: phim, TV Shows, tin tức, tạp chí và cửa hàng đồ lưu niệm — viết bằng **HTML + CSS + JavaScript thuần**, không cần build, không cần backend. Dữ liệu người dùng (tài khoản, watchlist, đơn hàng...) lưu trong `localStorage` của trình duyệt.

---

## 1. Chạy website

Cách nhanh nhất: mở `index.html` bằng trình duyệt (Chrome / Edge / Firefox).

Khuyến nghị chạy qua một server nhỏ để hành vi giống khi đưa lên hosting:

```bash
# Python
python -m http.server 8080          # rồi mở http://localhost:8080

# hoặc VS Code: cài extension "Live Server" -> chuột phải index.html -> Open with Live Server
```

> Website **không cần internet**: FontAwesome và Chart.js đã được lưu sẵn trong thư mục `vendor/`.

### Tài khoản mặc định
| Tài khoản | Mật khẩu | Quyền |
|---|---|---|
| `admin` | `admin123` | Quản trị viên |

Tài khoản này được tạo tự động ở lần chạy đầu tiên (chỉ khi trình duyệt chưa có admin nào). **Hãy đăng nhập → Tài khoản → Đổi mật khẩu ngay.**
Đăng ký mới luôn là `user`; muốn cấp quyền admin, đăng nhập admin → *Quản lý người dùng* → *Phong admin*.

---

## 2. Cấu trúc thư mục

```
tumbleweed/
├── index.html      Trang chủ
├── phim.html       Danh sách phim (lọc, tìm, like, tim, watchlist, bình luận)
├── shows.html      TV Shows (tương tự trang Phim)
├── store.html      Cửa hàng (xem, lọc, đặt mua, xuất hoá đơn)
├── tintuc.html     Tin tức (lọc, tìm, phân trang)
├── tapchi.html     Tạp chí (băng ảnh cuộn ngang)
├── login.html      Đăng nhập / Đăng ký
├── user.html       Tài khoản cá nhân (thông tin, đổi mật khẩu, danh sách, đơn hàng)
├── admin.html      Trang quản trị
├── css/
│   └── style.css   Toàn bộ giao diện (có mục lục ở đầu file)
├── js/
│   ├── data.js         ★ Dữ liệu phim / show / tin tức / sản phẩm mặc định (SỬA DỮ LIỆU Ở ĐÂY)
│   ├── core.js         Dùng chung: tiện ích, tài khoản, header/footer, dark mode, carousel
│   ├── shop-model.js   Kho hàng + đơn hàng (store / user / admin cùng dùng)
│   ├── social.js       Like / tim / watchlist / bình luận (Phim + Shows dùng chung)
│   ├── home.js  phim.js  shows.js  store.js  tintuc.js  tapchi.js  login.js  user.js  admin.js
│                       → mỗi file chỉ lo MỘT trang
├── images/   icons/    Ảnh
└── vendor/             Thư viện bên thứ ba (FontAwesome, Chart.js) — chạy offline
```

**Mỗi trang chỉ nạp đúng script của nó.** Thứ tự nạp luôn là `data.js → core.js → (shop-model / social) → script trang`.

---

## 3. Các lỗi đã sửa

### 🛒 Store không hiển thị sản phẩm dù đã có ảnh
**Nguyên nhân:** `admin.js` được nạp ở *mọi* trang (kể cả `store.html`) và định nghĩa lại hàm `readShopData()` — bản của admin trả về mảng rỗng `[]` khi localStorage chưa có dữ liệu, nên nó ghi đè bản của `store.js` (vốn trả dữ liệu mặc định) → cửa hàng trống. Trên `admin.html` thứ tự nạp ngược lại nên chạy được "do may mắn".
**Cách sửa:** kho hàng chỉ còn **một** nơi đọc/ghi là `TW.shop` (`js/shop-model.js`); mỗi trang chỉ nạp script của mình; mọi biến/hàm nằm trong một namespace `TW` nên không thể đè nhau nữa. Ngoài ra: đã sửa đoạn `${...}` bị đặt nhầm trong HTML tĩnh của nút "Xuất hóa đơn", ảnh sản phẩm lỗi tự thay bằng ảnh placeholder, và tự sửa đường dẫn ảnh cũ đã lưu trong trình duyệt (`.jpg_large` → `.jpg`).

### 📱 Responsive
- **Trước:** mọi trang bị **tràn ngang** (+645px trên desktop, đến +1292px trên điện thoại). CSS dài 4.112 dòng, có hàng trăm chỗ căn bằng `left: 366px`, `left: 548px`... theo màn hình ~1920px và chỉ có 22 media query.
- **Sau:** CSS viết lại hoàn toàn (~810 dòng) bằng CSS Grid/Flexbox, `clamp()`, `aspect-ratio` và các container chung (phần thân luôn căn đúng bằng chiều rộng khung header, tối đa 1160px), **giữ nguyên thiết kế gốc** (màu, bo góc, đổ bóng, bố cục) — xem mục *Giữ nguyên thiết kế* bên dưới. Đã kiểm tra tự động **9 trang × 4 độ rộng (1440 / 1024 / 768 / 390px): không còn tràn ngang**.
- Header có **menu hamburger** trên tablet/điện thoại; ô tìm kiếm trên header giờ hoạt động (chuyển sang trang Phim).
- 8 carousel viết tay bằng `translateX` được thay bằng **một** hàm `TW.carousel()` dùng cuộn ngang của trình duyệt → **vuốt tay** mượt trên điện thoại.
- Bảng admin chuyển thành dạng thẻ trên điện thoại; hộp bình luận thành bảng trượt từ đáy màn hình.
- Dark mode viết lại bằng biến CSS (bật sớm, không bị nháy sáng khi tải trang).

### 🎨 Giữ nguyên thiết kế gốc
Chỉ cấu trúc code được viết lại, **diện mạo giữ như bản của bạn**; phần thêm vào chỉ là khả năng co giãn:
- **Header:** khung đen bo góc chứa logo lớn, ô tìm kiếm tím, About Us, nút dark mode, menu và thanh "Đang thịnh hành". Trên điện thoại gọn lại thành logo + hamburger. **Footer** là thẻ tối bo góc.
- **Tin tức:** thanh lọc kem-vàng, chip đen chữ vàng, thẻ **2 cột** bo góc lệch có hiệu ứng nghiêng khi rê chuột (1 cột trên điện thoại).
- **TV Shows:** thẻ 2 cột ảnh ngang, huy hiệu xanh "Biên tập viên", nhấn cam `#ff9100`, sidebar trắng (thành dải cuộn ngang trên tablet/điện thoại).
- **Tạp chí:** **coverflow** nền kem — bìa giữa to có viền vàng, hai bên nghiêng. Màn hình hẹp hiện 5 bìa thay vì 8; có vuốt tay, phím ← →, bấm vào bìa bên cạnh để đưa vào giữa.
- **Trang chủ:** thẻ "Top news" nằm ngang (ảnh nhỏ bên trái, tiêu đề đỏ sẫm, chip đen), "Phòng vé" 2 cột, "Truyền thông đại chúng" nhãn xám đậm, "Coming Soon" thẻ nền tối, nhãn ảnh "Đề xuất hôm nay" nằm ở đáy ảnh.
- **Phim:** sidebar trắng, huy hiệu đỏ "Top 1" + xanh "Biên tập viên" xếp dọc, nhấn cam `#F28B20`.
- **Cửa hàng:** khung trắng bo 24px, thẻ sản phẩm nền `#fafbfc`, giá `#D2691E`, nút "Đặt mua" cam.
- **Đăng nhập / Tài khoản / Admin:** vàng `#e7a90a`, chữ cam `#d86c10`, tab vàng `#ffe066`, bảng admin tiêu đề vàng.
- Dark mode dùng đúng bảng màu cũ (nền `#232323`, chữ vàng `#f7c325`).

### ⚠️ Lỗi JavaScript
- Mỗi trang nạp *tất cả* script nên liên tục báo `Cannot set properties of null`. Giờ **0 lỗi** trên cả 9 trang.
- `shows.html` và `tintuc.html` có **hai phần tử trùng id** (`tvs-list`, `nfeed-list`) làm mất vùng phân trang → trang crash. Đã sửa.
- `index.html` nạp `recently-viewed.js` (không tồn tại), kit FontAwesome dùng key giả, gọi `AOS` chưa cài; `user.html` fetch `header.html`/`footer.html` không có. Đã bỏ.
- FontAwesome bị nạp 2 lần ở mỗi trang → còn 1 bản cục bộ.
- `default-avatar.png`, `poster-placeholder.png` được gọi nhưng không tồn tại → đã tạo bản `.svg`.
- "Vừa mới xem" lưu URL tuyệt đối nên hỏng khi đổi domain/thư mục → nay lưu đường dẫn tương đối.

### 🔒 Bảo mật & dữ liệu
- **Ai cũng tự đăng ký được quyền Admin** (form có ô chọn "Admin") → đã bỏ; đăng ký luôn là `user`.
- `admin.html` không kiểm tra quyền → giờ chặn người không phải admin.
- Mật khẩu chỉ mã hoá base64 → nay **SHA-256 + salt**. Tài khoản cũ vẫn đăng nhập được và tự nâng cấp lên hash mới.
- Mỗi lần có người đăng ký, `writeAccounts()` cũ **làm mất avatar** của mọi tài khoản (ghi thiếu trường) → đã sửa.
- Bình luận / tên sản phẩm chèn thẳng bằng `innerHTML` (lỗ hổng XSS) → mọi dữ liệu người dùng đều được escape.
- Like / watchlist của TV Shows không yêu cầu đăng nhập (lưu vào key rỗng) → giờ bắt buộc đăng nhập.
- Tên tài khoản được kiểm tra (3–20 ký tự), ký tự `|` / xuống dòng bị loại để không làm hỏng dữ liệu.

### 🧹 Code thừa đã dọn
- Danh sách 27 phim + 22 show bị chép **trùng y hệt** ở `user.js` → gom vào `data.js` (một nguồn duy nhất).
- `list.js` gộp vào `home.js`/`user.js`; `script.js` → `home.js`; logic like/tim/bình luận của Phim & Shows (viết trùng) gộp thành `social.js`.
- Xoá `hoadon.txt`, `tk.txt` (file rỗng — dữ liệu thật nằm trong localStorage), `.vscode/launch.json`, section rỗng trong `index.html`, `onclick=""` inline, hằng số không dùng.

### 🖼️ Tối ưu ảnh
- Dung lượng ảnh **103 MB → ~49 MB** (có file `shows/s17.jpg` nặng 8,7 MB nay còn ~0,1 MB). Ảnh nặng được nén & giới hạn cạnh dài 1400px.
- Đổi tên thư mục có dấu/khoảng trắng sang ASCII để không lỗi khi deploy: `slide đầu→slides`, `đề xuất→featured`, `banner btv→editor`, `top 10→top10`. Đổi đuôi `.jpg_large → .jpg`.

---

## 4. Chức năng mới / cải tiến

**Cửa hàng:** lọc theo danh mục, tìm kiếm, hiện "Hết hàng" khi hết kho, chặn đặt quá tồn kho, hoá đơn có **thành tiền + tổng cộng** (gồm cả đơn đã giao), gợi ý đăng nhập.
**Tài khoản:** **huỷ đơn** đang chờ (hoàn lại kho), xem đơn đã giao, ảnh đại diện được nén tự động, đổi mật khẩu có kiểm tra.
**Admin:** thu hồi quyền admin (không thể tự xoá/hạ quyền mình, luôn còn ≥ 1 admin); xoá tài khoản kèm toàn bộ dữ liệu của họ; **sửa giá / tồn kho** ngay trên bảng; thêm sản phẩm (ảnh không bắt buộc, danh mục có gợi ý); **huỷ đơn**; nút *Khôi phục dữ liệu mẫu*; xoá nhật ký; biểu đồ đăng nhập 14 ngày gần nhất.
**Chung:** thông báo (toast) thay cho `alert()`, nút "Trở Lại" lên đầu trang, menu mobile, tìm kiếm toàn trang từ header, tô sáng mục menu hiện tại, `aria-label` cho các nút icon.

---

## 5. Cách chỉnh sửa nội dung

| Muốn... | Làm |
|---|---|
| Thêm phim / show / tin tức | Thêm một object vào mảng tương ứng trong `js/data.js` (copy theo object có sẵn), ảnh bỏ vào `images/` |
| Thêm sản phẩm cửa hàng | Dùng trang **Admin → Sản phẩm** (hoặc sửa `shop` trong `data.js` cho dữ liệu mặc định) |
| Đổi màu chủ đạo | Sửa biến ở đầu `css/style.css` (`--accent`, `--gold`...) |
| Đổi mật khẩu admin | Đăng nhập → Tài khoản → Đổi mật khẩu |
| Xoá toàn bộ dữ liệu thử | F12 → Application → Local Storage → Clear |

Điểm ngắt responsive: `1100px` (laptop nhỏ) · `860px` (tablet, hiện menu hamburger) · `600px` (điện thoại).

---

## 6. Giới hạn cần biết ⚠️

Đây là website **chạy hoàn toàn ở trình duyệt** (không có server), nên:
- Phân quyền admin và hash mật khẩu chỉ ở mức **demo/học tập**: người rành kỹ thuật có thể mở DevTools sửa `localStorage` để vượt qua. Muốn triển khai thật cần backend (Node/PHP/Python...) + cơ sở dữ liệu + HTTPS.
- Dữ liệu nằm trong từng trình duyệt: đổi trình duyệt/máy là không thấy tài khoản, đơn hàng cũ. Dung lượng ~5 MB (ảnh sản phẩm admin tải lên được nén xuống ~600px để tiết kiệm).
- Số lượt like/tim chỉ đếm trong trình duyệt hiện tại.
- Một số liên kết trong footer / thanh "Đang thịnh hành" vẫn là placeholder (`#`), và nút Trailer / "+ Watchlist" ở trang chủ là demo.

---

## 7. Đã loại bỏ khỏi bản này (ảnh không được trang nào dùng)

Các file dưới đây không được tham chiếu bởi HTML/CSS/JS nào nên đã bỏ để giảm dung lượng. Chúng **vẫn còn trong file gốc `tumbleweed.rar`** của bạn nếu cần:

- `icons/`: `bell.png`, `bell.svg`, `qr.svg`, `user.svg`, `watchlist.png`, `watchlist.svg`
- `images/celeb/`: `celeb1.jpg`, `celeb1.png`, `celeb2.avif`, `celeb3.jpg`
- `images/lẻ/`: `scare1.jpg`
- `images/mergeanh/`: 25 ảnh (toàn bộ thư mục)
- `images/phim/`: `p24.jpg`, `p24.webp`
- `images/shows/`: `s13.jpg`
- `images/slide đầu/`: `slide11.jpg`, `slide3.jpg`, `slide7.jpg`
- `images/tc/`: `tc28.jpeg`, `tc30.jpg`, `tc59.jpg`
- `images/test/`: `s2.jpg`
- `images/tt/`: `t5.webp`
- `images/đề xuất/`: `sot2.png`, `sot4.webp`, `sot6.jpg`

---

## 8. Giấy phép thư viện

- [Font Awesome Free 6.5.1](https://fontawesome.com/license/free) (CC BY 4.0 / SIL OFL / MIT) — `vendor/fontawesome/`
- [Chart.js 4.4.1](https://www.chartjs.org/) (MIT) — `vendor/chartjs/`

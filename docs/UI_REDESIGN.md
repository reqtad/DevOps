# Thiết kế lại cổng tin VIMARU

Ngày kiểm thử 27/12/2026 · [Website cục bộ](http://localhost:3000) · [Ảnh so sánh trước và sau](evidence/ui-redesign/index.html) · [Danh mục tài nguyên](ASSETS.md)

## Đối chiếu với Lumina

[Figma Lumina, canvas 0:1](https://www.figma.com/design/xg9MpmVpYyz371MmPwVbI3/Lumina?node-id=0-1) được truy cập qua Figma MCP ở chế độ đọc. Chỉ yêu cầu metadata của các frame và thư viện cần thiết. Các mã section cha do người dùng cung cấp.

| Tham chiếu | Section / frame | Phạm vi đã đọc |
| --- | --- | --- |
| Trang chủ | 2:4482 / [2:3851](https://www.figma.com/design/xg9MpmVpYyz371MmPwVbI3/Lumina?node-id=2-3851) | Metadata gồm điều hướng 2:4452, hero 2:3969, dải chủ đề 2:3852, gallery 2:3989, giới thiệu 2:4119, chân dung 2:4153, sự kiện 2:4217, khám phá 2:4339, liên hệ 2:4398 và footer 2:3880 |
| Giới thiệu | 2:5990 / 2:1785 | Metadata của khối nhận diện 2:1913, tiểu sử 2:1817, video 2:1980, dòng thời gian 2:2084, bộ sưu tập 2:2212 và các khối chung |
| Quản trị | 2:3850 / 2:3428 | Metadata của khung 2:3478, hai cột 2:3487 và 2:3721, nhãn, ô nhập và nút |
| Thư viện | 2:1514 | Cấu trúc component, kích thước và biến thể mặc định, hover của nút |
| Tin tức và chi tiết | 2:3427 / 2:3185 và 2:5938 / 2:5749 | Yêu cầu đọc metadata bị giới hạn lượt. Dựng theo mô tả Blog và Artwork Detail trong đề bài |

Gói Starter hết lượt khi truy vấn hai frame tin tức. Các lệnh `get_design_context`, `get_screenshot` và `get_variable_defs` cũng bị từ chối. Theo xác nhận của người dùng, phần còn lại dùng metadata đã nhận và yêu cầu bằng văn bản. Không có ảnh gốc để chồng lớp so sánh. Font, màu, đường viền và hiệu ứng là lựa chọn triển khai, chưa xác nhận bằng style Figma.

### Số đo trên Chrome ở 1920 px

| Thành phần trang chủ | Metadata | Kết quả |
| --- | --- | --- |
| Điều hướng | 72 px | 72 px |
| Ảnh hero | x 1284, y 150, 520 × 900 | x 1284,81, y 150, 520 × 900 |
| Lề và vùng nội dung | 134,39 và 1651,22 px | 134,39 và 1651,22 px |
| Nút chính | 233 × 44 | 230,83 × 44 |
| Dải thông tin | y 1200, cao 53 | y 1200, cao 53 |
| Ảnh nhóm tin | 411 × 548 | 410,55 × 547,39 |
| Tiêu đề hero | Khung 565 × 216 | 452,47 × 246,5 với chữ tiếng Việt và font đã chọn |
| Chiều cao toàn trang | 8479,72 | 7424 với bốn bài mẫu |

Trang chủ dùng hai cột rộng hẹp xen kẽ cho bốn tin, thay đổi theo số kết quả. Gallery gốc có ba cột, khe 20 px. Danh mục lấy từ API. Một bài chỉ xuất hiện một lần trong gallery. Danh sách sự kiện và bài hợp tác được tuyển từ cùng nguồn. Ngày đăng không được suy diễn thành lịch tổ chức. Trang giới thiệu dùng khoa, viện và nội dung được cung cấp, lược bỏ video, thống kê và dòng thời gian thiếu dữ liệu. Form quản trị theo tỷ lệ 671/400 với khoảng cách tối đa 60 px. Trên màn hình nhỏ các cột xếp dọc.

## Thiết kế và tổ chức mã

- `styles/base.css` tập trung các biến màu, kiểu chữ, lề và tương tác. Màu nền #F7F5F0, bề mặt #FFFFFF, nền tối #081827, navy #102B46, đỏ #9B1026, vàng #D9BA83, chữ #161E25, chữ phụ #555F67 và footer #090D12.
- Cormorant Garamond 400–600 cho tiêu đề. Hero dùng 6,55vw với trần 126 px và chiều cao dòng 0,98. Inter cho văn bản 16 px, nhãn 11–13 px với giãn chữ 0,13–0,18em. FontTools đã kiểm tra ă â ê ô ơ ư đ Ắ Ấ Ế Ố Ớ Ứ Đ ở cả ba kiểu chữ.
- Các tệp CSS còn lại chia theo bố cục, trang chủ, tin tức, quản trị và responsive. Khối nội dung cách nhau tối đa 120 px. Ảnh phóng 1,04 khi rê chuột. Intersection Observer kích hoạt chuyển động nhẹ. Chế độ giảm chuyển động tắt animation và transition.
- `Navbar`, `Footer`, `Contact`, `Common` dùng chung. `HomeSections` chứa các phần trang chủ. `NewsCard`, `Filters`, `Pagination` kết hợp với query string để giữ trạng thái danh sách. `AdminForms` chứa form đăng nhập, bài viết và hộp thoại xóa. Nội dung bài viết là văn bản React.
- `services/data.js` quản lý dữ liệu, thử lại và bỏ qua phản hồi cũ. API không có endpoint riêng cho danh mục nên danh sách nhóm tin đọc theo từng trang 100 bài. Với kho tin lớn, chi phí tải tăng theo tổng số bài.
- Giữ ba service, API, JWT và tuyến proxy. Dockerfile frontend bổ sung bước sao chép `public`. Không thêm phụ thuộc runtime. Công cụ kiểm thử, định dạng và font được tải tạm trong `tmp/ui-check`.

## Dữ liệu và phương án cập nhật

Thư mục cục bộ `backups/ui-20261227-130333/` chứa bản nguồn trước sửa và hai tệp sao chép từ volume. Bản nguồn mới rút gọn phần tóm tắt của tin 1–4 và chỉnh địa chỉ, website trường. Giữ ID, tác giả, ngày đăng, nội dung và cấu trúc. Đây là dữ liệu mẫu của đồ án.

Volume `vmu_devops_news` vẫn giữ bốn bản ghi ban đầu. Website lấy tóm tắt từ volume và chuẩn hóa tên phường cũ khi hiển thị. Build lại frontend không nhập JSON mới. Để kiểm tra bản mẫu mới có thể build backend từ nguồn mới và chạy project Compose tách biệt với cổng và volume riêng. Nếu cần cập nhật dữ liệu thật, sao lưu lại, so sánh từng trường với bản trước sửa, bỏ qua mọi trường đã được người dùng sửa và chỉ cập nhật các tóm tắt được duyệt qua quản trị. Với pages.json cần có kế hoạch riêng vì API chỉ hỗ trợ đọc. Không chép nguyên tệp mẫu vào volume đang dùng.

## Kiểm thử

| Hạng mục | Kết quả |
| --- | --- |
| Vite và Docker | `npm run build` đạt, 35 module. Compose config, build frontend, up -d --wait, ps và nginx -t đạt. Ba dịch vụ healthy. Đã kiểm tra logs --tail 50, không thấy lỗi máy chủ trong phần log kiểm tra |
| Smoke qua Nginx | `node --env-file=.env smoke.mjs` đạt 16 kiểm tra API và các tuyến SPA. Có kiểm tra thiếu JWT, JWT sai, mật khẩu sai, đăng nhập đúng, thiếu trường, CRUD và 404 sau xóa |
| Chrome | Tải lại năm route trên 1920, 1440, 1366, 1024, 768, 430, 390 và 375 px. 40/40 lượt không tràn ngang, lỗi giải mã ảnh, lỗi console hay ngoại lệ trang |
| Tương tác | Menu mobile, lọc trang chủ, liên kết danh mục, tìm kiếm, quay lại, trạng thái rỗng, thử lại với 503 mô phỏng, xác thực, tải lại phiên, kiểm tra bắt buộc, CRUD mobile, hủy xóa, hiển thị HTML như chữ, phân trang 7 bài và đăng xuất đều đạt |
| Dữ liệu | Chỉ xóa bài kiểm thử có dấu nhận diện riêng. SHA-256 sau thử khớp bản sao ban đầu của cả hai JSON |

[Phép đo](evidence/ui-redesign/layout.json) và [kết quả smoke, Chrome](evidence/ui-redesign/test.txt) lưu cùng 10 ảnh trước, 40 ảnh sau và 4 ảnh quản trị bổ sung. Thư mục minh chứng và bản sao lưu được bỏ qua theo .gitignore của dự án. Kết quả áp dụng cho Chrome trên Windows và Docker Desktop tại máy này. Chưa chạy lại GitHub Actions, WSL hoặc trình duyệt khác trong đợt thay giao diện này.

## Kiểm tra trên nhánh GitHub

Các số đo và kiểm thử Docker ở trên thực hiện tại workspace Windows dùng Vite 8 và React Router 7. Nhánh giao diện giữ nguyên lockfile từ main tại a0bc19a. Đã chạy npm ci và npm run build thành công với Vite 5.4.21 và React Router 6, 47 module. Ảnh và log trong thư mục evidence chỉ có ở máy kiểm thử.

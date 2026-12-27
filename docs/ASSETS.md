# Hình ảnh và phông chữ VIMARU

## Ảnh minh họa

Các tệp dưới đây nằm trong `frontend/public/images/`. Ảnh đã tải từ CDN của Unsplash ở kích thước phù hợp với vị trí hiển thị. Trang không cần truy cập CDN để hiển thị bộ ảnh này.

[Giấy phép Unsplash](https://unsplash.com/license) cho phép dùng và chỉnh sửa ảnh miễn phí, kể cả cho mục đích thương mại. Không bán lại ảnh nguyên bản hoặc tập hợp ảnh để tạo dịch vụ cạnh tranh. Các liên kết ghi công trỏ đến trang của từng ảnh miễn phí. Quyền đối với nhãn hiệu, người và địa điểm trong ảnh có thể cần được xem xét riêng khi xuất bản.

| Tệp | Nguồn và tác giả | Chiều rộng |
| --- | --- | --- |
| `hero/canh-buom.webp` | [Saru Robert](https://unsplash.com/photos/sailing-ship-on-blue-water-F6DhuR1ugkU) | 1280 px |
| `about/van-tai.webp` | [Tomas Williams](https://unsplash.com/photos/sailing-ship-p-_RJY6hN3E) | 1600 px |
| `about/hai-dang.webp` | [Diwei Zhu](https://unsplash.com/photos/a-lighthouse-stands-by-the-ocean-with-waves-crashing-nDZT-N80mcg) | 1100 px |
| `about/cang-bien.webp` | [Low Angle](https://unsplash.com/photos/port-with-cranes-and-ship-at-sunset-mUVDxHMpQGY) | 1550 px |
| `news/khai-giang-2026.jpg` | [Miguel A Amutio](https://unsplash.com/photos/sea-foam-in-blue-ocean-wave-Dn9bL_zyQUI) | 1500 px |
| `news/tuyen-sinh-2026.jpg` | [Zoshua Colah](https://unsplash.com/photos/student-studies-at-a-library-with-books-klbApl9mxr0) | 1500 px |
| `news/giai-thuong-sinh-vien.jpg` | [Winston Chen](https://unsplash.com/photos/industrial-port-with-cranes-and-ships-at-dusk-ZAk0UY8xYh0) | 1500 px |
| `news/hop-tac-quoc-te.jpg` | [Andreas Dittberner](https://unsplash.com/photos/blue-cargo-ship-on-sea-under-cloudy-sky-during-daytime-XZnBoEQ46NY) | 1400 px |
| `categories/su-kien.webp` | [Jason Leung](https://unsplash.com/photos/breaking-ocean-wave-with-white-foam-W4ymJVWPB5w/) | 800 px |
| `categories/tuyen-sinh.webp` | [Zoshua Colah](https://unsplash.com/photos/students-study-in-a-library-with-bookshelves-LR1-jJ5XgoI) | 800 px |
| `categories/sinh-vien.webp` | [Patryk Jasiński](https://unsplash.com/photos/busy-shipping-port-with-cranes-and-containers-at-dusk-BQSsGu0he24) | 1100 px |
| `categories/quoc-te.webp` | [engin akyurt](https://unsplash.com/photos/container-vessel-transporting-cargo-at-sea-IMmq9FYMa5o) | 1100 px |

Ảnh tàu, biển, thư viện và cảng là minh họa chủ đề. Không dùng làm bằng chứng về khuôn viên, nhân sự hoặc sự kiện có thật tại trường. Bốn ảnh JPG giữ đúng đường dẫn thumbnail có trong API và volume cũ. Các ảnh còn lại dùng WebP. Tin do quản trị viên thêm vẫn dùng đường dẫn riêng nếu có. Khi không có ảnh hợp lệ, thẻ tin hiển thị phần chữ.

Chưa có tệp logo hoặc ảnh khuôn viên đã xác nhận quyền sử dụng. Thư mục `branding` và `campus` được để trống. Tên VIMARU được dàn chữ bằng CSS. Họa tiết đường sóng và mũi tên là SVG trong mã React.

## Phông chữ

[Inter](https://fontsource.org/fonts/inter) dùng cho nội dung và điều hướng. [Cormorant Garamond](https://fontsource.org/fonts/cormorant-garamond) dùng cho tiêu đề, gồm kiểu đứng và nghiêng. Bản WOFF2 từ các gói Fontsource Variable nằm trong `frontend/public/fonts`, chia theo Latin, Latin mở rộng và tiếng Việt. Các tệp giấy phép [Inter](../frontend/public/fonts/inter-LICENSE.txt) và [Cormorant Garamond](../frontend/public/fonts/cormorant-garamond-LICENSE.txt) đi cùng phông theo SIL Open Font License. Giữ các thông báo bản quyền khi phân phối.

## Nguồn nội dung

- [Cổng thông tin Trường Đại học Hàng hải Việt Nam](https://www.vimaru.edu.vn/) dùng để đối chiếu địa chỉ 484 Lạch Tray, phường Lê Chân, TP. Hải Phòng, điện thoại (+84) 225 3829 109 và email info@vimaru.edu.vn.
- API `/api/pages` cung cấp lịch sử, sứ mệnh, tầm nhìn, các khoa, viện và trung tâm từ dữ liệu có sẵn.
- API `/api/news` cung cấp bốn bài mẫu của đồ án và các bản ghi quản trị. Các bài mẫu chưa được xác minh độc lập như bản tin chính thức. Ngày hiển thị là ngày đăng ở múi giờ Việt Nam.

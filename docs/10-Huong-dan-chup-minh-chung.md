# 10 · Danh sách màn hình cần chụp

## Mốc 0

1. Ba terminal chạy Node trực tiếp. Thấy thư mục service, lệnh chạy và các cổng 4000, 5000, 3000. Thêm ảnh npm run build hiển thị số module và dòng built.
2. Trang chủ và /tin-tuc cạnh GET localhost:4000/api/news. Chọn Network → Fetch/XHR → news, để lộ URL, mã 200 và tiêu đề khớp. Chỉ mở Response của GET công khai.
3. /admin trước khi nhập mật khẩu, sau khi đăng nhập, lúc thêm một tin có tên riêng, sau khi sửa và sau khi xóa. Giữ tiêu đề tin thử dễ nhận biết.
4. Terminal chạy smoke --native với các mã 201, 200 và 404 sau xóa. Ảnh trang chủ (bản nội bộ), ảnh sau sửa (bản nội bộ) và log (bản nội bộ) đã có.

## Mốc 1–4 và bảo vệ

| Mốc | Khung hình nên thu |
|---|---|
| 1 | Danh sách commit theo phần việc, URL PR, reviewer, Approve trước Merge, Actions thật |
| 2 | Ba lần build/run độc lập, health, nginx -t, compose ps, bridge, volume, cùng tin trước và sau down/up |
| 3 | PowerShell với phiên bản Windows, context, ps, stats, hai tuyến API và trình duyệt Windows |
| 4 | Ubuntu với pwd, uname -r, phiên bản Docker, tên CLI thực dùng, ps, stats, kết quả test và bảng đối chiếu |
| Bảo vệ | Demo trực tiếp đăng nhập, CRUD, tạo lại container, xem tin, xóa tin thử và đăng xuất |

Mỗi hình ghi môi trường, ngày, thao tác và kết quả quan sát. Không chụp .env, token, header Authorization, Request Payload hoặc Response đăng nhập. Chèn minh chứng vào cùng BAO_CAO.md. Nếu xuất báo cáo, kiểm tra ảnh đã nhúng và các liên kết trước khi nộp.

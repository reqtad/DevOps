# 09 · Chẩn đoán và xử lý

## Đã gặp trong lần chạy

| Triệu chứng | Nguyên nhân và cách xử lý | Xác nhận |
|---|---|---|
| PowerShell không tìm thấy node, npm | PATH thiếu công cụ. Dùng runtime Node đã có và gọi npm CLI tạm bằng Node sau khi kiểm tra integrity gói | npm ci ba service, build và smoke đạt |
| Chrome báo 404 khi tải trang | Thiếu favicon. Thêm biểu tượng nội tuyến | Kiểm tra lại không có lỗi console |
| Không tìm thấy pipe Docker Engine | Docker Desktop đang dừng. Khởi động ứng dụng hiện có, kiểm tra context | docker info trả thông tin Server |
| Ubuntu báo thiếu docker | Lượt đầu dùng docker.exe. Đợi Docker Desktop sẵn sàng rồi kiểm tra lại tích hợp Ubuntu và file -L /usr/bin/docker | Ba container healthy, xem log Linux |
| ECONNRESET ngay sau thay proxy | Kết nối cũ bị ngắt. Đóng kết nối và chỉ thử lại GET khi có lỗi mạng tạm thời | Hai vòng persistence đạt |
| Git báo not a git repository | Bản thư mục không có .git | Giữ nguyên thư mục, clone reqtad/DevOps vào thư mục mới khi được phép |

## Khi demo

- **Cổng bận**. Xem `docker compose ls` và `netstat -ano -p tcp`. Dừng bản dự án đang dùng cổng. Vite đã bật strictPort nên sẽ báo lỗi nếu 3000 bận.
- **401 bất ngờ**. Đăng nhập bằng đúng mật khẩu của bản đang chạy, kiểm tra khóa khớp mà không in giá trị, kiểm tra thời hạn token. Sau khi đổi .env, tạo lại container qua start và đăng nhập lại.
- **404 khi refresh**. Xem try_files trong nginx.conf, build lại frontend và kiểm tra /admin. 404 sau xóa trong smoke là kết quả đúng.
- **502 hoặc unhealthy**. Xem `docker compose ps`, `docker compose logs --tail 100` và `docker compose exec -T frontend nginx -t`. Kiểm tra tên backend, auth-service trên mạng mặc định và hai URL health.
- **500 hoặc lỗi ghi JSON**. Kiểm tra logs và quyền của user node trong /app/data. Sao lưu dữ liệu hiện tại trước khi sửa. Kiểm tra JSON có hợp lệ và volume thuộc đúng project. Tránh cấp quyền ghi rộng hoặc xóa volume.
- **Tin khác giữa hai môi trường**. Kiểm tra tên project và volume. Chỉ volume mới rỗng nhận dữ liệu ban đầu từ image.

Không đăng nội dung .env, Authorization, Payload đăng nhập, kết quả inspect đầy đủ hay Compose config đã nội suy.

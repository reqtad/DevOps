# 06 · Windows và Docker Desktop

Đã thử trên Windows 26H2 build 26300.9974, Docker Desktop ở context desktop-linux, Docker 29.6.1 và Compose v5.2.0. Mở PowerShell tại thư mục chứa docker-compose.yml, kiểm tra Docker Desktop đang chạy Linux containers và dừng bản Ubuntu nếu cùng cổng.

```powershell
docker context show
docker info --format '{{.OperatingSystem}} {{.ServerVersion}}'
.\scripts\start.ps1
.\scripts\test.ps1
.\scripts\backup.ps1
docker stats --no-stream
```

Mở [trang chủ](http://localhost:3000/) và [trang quản trị](http://localhost:3000/admin). Dùng ADMIN_PASSWORD trong .env ở gốc Windows. Không sao chép mật khẩu lên báo cáo. Nếu Windows chặn chạy script, dùng chính sách theo phiên được máy cho phép hoặc dùng các lệnh Compose ở [mục 05](05-Docker-DockerCompose.md).

- start.ps1 khởi tạo cấu hình khi thiếu .env gốc, kiểm tra Compose, build và chờ dịch vụ. Không có Node trên PATH thì dùng container Node cho khởi tạo.
- test.ps1 kiểm tra HTTP trên host. Nếu thiếu Node, nó chạy smoke bên trong auth-service qua Nginx. Smoke ghi tạm một tin, hãy chạy khi không có người khác chỉnh sửa.
- backup.ps1 sao chép hai JSON từ container đang chạy vào backups có dấu thời gian rồi kiểm tra cú pháp. Xác nhận dòng Backup OK trước khi dùng bản sao.
- Chỉ chạy `.\scripts\stop.ps1` khi cần dừng và giải phóng cổng. Script giữ volume.

Lần thực hành đầu build 15,30 s, khởi động 3,84 s. Log lần xác minh lại (bản nội bộ) có trạng thái, mã HTTP, SHA-256 và mẫu tài nguyên.

## Chạy nhiều bản

Từ PR #4, ngay trong cùng cửa sổ PowerShell, đặt `$env:COMPOSE_PROJECT_NAME = 'portal_review_win'` và `$env:PORTAL_TEST_PORT = '13831'` trước các lệnh script. Chỉ dùng tên mới, cổng còn trống và giữ nguyên hai biến đến khi stop xong. test.ps1 xác định cổng thật bằng docker compose port frontend 80. Lượt thử Windows dùng cổng 49673, backup trùng hai JSON mẫu và đã dừng đúng project.

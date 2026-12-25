# VIMARU News Portal

Kho GitHub của nhóm · [reqtad/DevOps](https://github.com/reqtad/DevOps)

Ứng dụng tin tức của Trường Đại học Hàng hải Việt Nam gồm React/Vite, backend Express dùng JSON và auth-service cấp JWT. Nginx phục vụ React và chuyển tiếp hai nhóm API. Trong Docker chỉ công bố cổng 3000 trên loopback.

## Phiên bản và kết quả kiểm tra

[PR #4](https://github.com/reqtad/DevOps/pull/4) chứa script PowerShell và Bash. [PR #5](https://github.com/reqtad/DevOps/pull/5) chứa CI/CD, bản vá phụ thuộc và image. Nếu nhánh hiện tại chưa có script thì dùng lệnh Compose bên dưới. Kiểm tra trạng thái từng PR trước khi làm theo hướng dẫn dành cho phiên bản mới.

[CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR.

## Chạy nhanh bằng Docker trên Windows

Mở Docker Desktop ở chế độ Linux containers, mở PowerShell tại thư mục có docker-compose.yml.

```powershell
.\scripts\start.ps1
.\scripts\test.ps1
```

Khi chưa có script, dùng Node.js 22.12 trở lên trong dòng 22 hoặc Node 24. Chỉ khởi tạo khi chưa có bộ .env. Không chạy smoke có ghi dữ liệu trên volume đang phục vụ người dùng.

```powershell
node init.mjs
docker compose config --quiet
docker compose up -d --build --wait --wait-timeout 120
docker compose ps
node --env-file=.env smoke.mjs
```

Truy cập [trang chủ](http://localhost:3000), [tin tức](http://localhost:3000/tin-tuc) hoặc [quản trị](http://localhost:3000/admin). Xem riêng ADMIN_PASSWORD trong .env ở gốc của bản đang chạy. Khi khởi tạo mới, script sinh mật khẩu và khóa ngẫu nhiên, không ghi đè cấu hình. Nếu bộ .env đã có một phần, đối chiếu trước khi tiếp tục.

Sao lưu bằng `.\scripts\backup.ps1` khi backend đang chạy và không có người ghi dữ liệu. Dừng bằng `.\scripts\stop.ps1`. Hai JSON nằm trong volume news. Giữ volume khi tạo lại container.

## Ubuntu WSL2

Dừng bản Windows trước khi dùng chung cổng 3000. Trong Ubuntu đã triển khai trên máy này, chạy lần lượt

```bash
cd ~/VIMARU_DevOps
bash scripts/start.sh
bash scripts/test.sh
bash scripts/backup.sh
# Khi cần giải phóng cổng
bash scripts/stop.sh
```

Đã kiểm tra Docker CLI Linux /usr/bin/docker qua WSL Integration. Lần đầu dùng docker.exe từ Bash. Cả hai dùng cùng Docker Desktop. Mỗi bản có .env và volume riêng. Các script test có tạo, sửa và xóa một tin tạm, chỉ chạy với dữ liệu demo.

## Chạy trực tiếp và kiểm thử

Với Vite 8, dùng Node 22.12 trở lên trong dòng 22 hoặc Node 24 và npm. Tại gốc mới chưa có .env, chạy `node init.mjs` một lần. Trong ba terminal riêng chạy npm ci tại từng service, sau đó npm start ở backend và auth-service, npm run build rồi npm run dev ở frontend. Xem [hướng dẫn dùng bản sao JSON](docs/03-Chay-khong-Docker.md) trước khi thử CRUD.

```sh
# Khi chạy trực tiếp
node --env-file=.env smoke.mjs --native
# Khi chạy Docker
node --env-file=.env smoke.mjs
```

Sau đăng nhập, backend xác minh JWT bằng khóa chung với auth-service. Không đưa .env, mật khẩu, token hoặc backup vào Git. Không dùng biến VITE_ để lưu bí mật.

## Tài liệu và kết quả

- [Báo cáo](BAO_CAO.md) · [Tiến độ](PROGRESS.md) · [Checklist điểm](CHECKLIST.md)
- [01 Đề bài](docs/01-Phan-tich-de-bai.md) · [02 Kiến trúc](docs/02-Kien-truc-he-thong.md) · [03 Chạy trực tiếp](docs/03-Chay-khong-Docker.md)
- [04 GitHub](docs/04-GitHub-Workflow.md) · [Đóng góp](CONTRIBUTING.md) · [05 Docker](docs/05-Docker-DockerCompose.md)
- [06 Windows](docs/06-Trien-khai-Windows.md) · [07 Linux](docs/07-Trien-khai-Linux.md) · [08 Kiểm thử](docs/08-Kiem-thu.md)
- [09 Khắc phục lỗi](docs/09-Loi-va-cach-khac-phuc.md) · [10 Chụp minh chứng](docs/10-Huong-dan-chup-minh-chung.md)

- [11 GitHub Flow](docs/11-GitHub-Implementation.md) · [12 CI](docs/12-CI-Pipeline.md) · [13 GHCR và rollback](docs/13-Container-Registry.md)
- [14 Bảo mật](docs/14-Security.md) · [15 Minh chứng GitHub](docs/15-GitHub-Evidence.md)

Khi cần chạy song song, đặt COMPOSE_PROJECT_NAME khác nhau và PORTAL_TEST_PORT là cổng loopback còn trống trước khi start, test, backup và stop. Các script kiểm thử của PR #4 đọc cổng frontend từ đúng project.

Ba PR đầu đã merge nhưng thiếu review độc lập. Các PR tiếp theo cần Approve trước khi merge. GHCR khóa mặc định. Chưa triển khai VPS, HTTPS hoặc giám sát. Đề PDF, ảnh và log được giữ riêng cho báo cáo nội bộ.

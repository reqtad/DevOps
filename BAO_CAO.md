# Báo cáo DevOps · VIMARU News Portal

Ảnh và bản ghi gốc được lưu trong bản nộp nội bộ. Các liên kết dưới đây yêu cầu quyền truy cập kho.

**Ngày thực hành 25/12/2026** · Windows và Ubuntu WSL2 trên cùng một máy

| Thông tin | Ghi nhận |
|---|---|
| Thành viên và phân công | Lưu riêng trong bản nộp nội bộ |
| Repository, PR và SHA kiểm thử | [reqtad/DevOps](https://github.com/reqtad/DevOps) · [PR #1](https://github.com/reqtad/DevOps/pull/1) · SHA kiểm thử [61c75a2](https://github.com/reqtad/DevOps/commit/61c75a24f4a5e7f9d64a3ecd19d38d7c6c32bb8a) · merge [29e5f64](https://github.com/reqtad/DevOps/commit/29e5f648b3a5185c193451bce3092cd59aa046a1) |
| Demo cục bộ | [Trang chủ](http://localhost:3000/) · [Quản trị](http://localhost:3000/admin) |
| Demo online | Chưa triển khai Mốc 5 |

## 1. Kiến trúc

Trình duyệt chạy React. Khi chạy trực tiếp, Vite dùng cổng 3000, trình duyệt gọi API tin ở 4000 và xác thực ở 5000. Trong Compose, Nginx nhận truy cập tại 127.0.0.1:3000 và chuyển tiếp qua bridge của project.

```text
Trình duyệt → Nginx :80 ┬─ /api/*      → backend:4000/api/* → /app/data
                        └─ /auth-api/* → auth-service:5000/api/*
```

Auth nhận mật khẩu, trả JWT có thời hạn mặc định hai giờ. React giữ token trong sessionStorage và gửi Bearer khi thay đổi tin. Backend xác minh chữ ký và quyền admin bằng khóa chung. Chỉ backend đọc pages.json và cập nhật news.json. Named volume giữ dữ liệu khi tạo lại container. React Router nhận index.html từ Nginx khi tải lại trang con.

## 2. Nhật ký và minh chứng

### Mốc 0 · Node trực tiếp

Dùng Node 24.24.0, npm 11.6.2. Cài bằng npm ci theo ba lockfile. Hai API và Vite chạy cùng lúc. Vite 5.4.21 build 43 module trong 519 ms ở lượt lưu log. Backend dùng DATA_DIR trỏ tới bản sao để bảo vệ dữ liệu ban đầu.

Chrome xác nhận tiêu đề tin đầu tiên khớp API, tải được giới thiệu và chi tiết, đăng nhập, tạo, sửa, tải lại, xóa và đăng xuất. Sau lần chạy cuối không còn lỗi console. Log Mốc 0 (bản nội bộ) có đủ cổng, build và mã HTTP.

*Mốc 0, trang chủ React nhận ba tin từ API · ảnh trong bản nộp nội bộ*

*Mốc 0, bảng quản trị hiển thị tin thử vừa sửa trước khi dọn · ảnh trong bản nộp nội bộ*

### Mốc 1 · GitHub

Kho nhóm có README ban đầu. Commit [5763ec9](https://github.com/reqtad/DevOps/commit/5763ec94a83765283fabda961eaab31a8bf2aedb) bổ sung 5 tệp quản lý trên main. [Bốn commit ứng dụng](https://github.com/reqtad/DevOps/pull/1/commits) trên feature/base-application lần lượt đưa vào backend, xác thực và cấu hình, React và smoke. [PR #1](https://github.com/reqtad/DevOps/pull/1) gồm 38 tệp, mở lúc 18:47:55 và merge lúc 18:48:13 ngày 25/12/2026 (giờ Việt Nam). GitHub ghi nhận 0 review. PR này thiếu bước duyệt trước merge. Cần thành viên khác review và Approve bản cuối trước khi merge các PR tiếp theo.

Trên bản xuất từ [61c75a2](https://github.com/reqtad/DevOps/commit/61c75a24f4a5e7f9d64a3ecd19d38d7c6c32bb8a), Node 24.24.0 và npm 11.6.2 cài offline theo ba lockfile. Kiểm tra cú pháp đạt, Vite build 43 module trong 597 ms. Smoke native chạy trên cổng 13828, 4000 và 5000 với dữ liệu riêng. Sau kiểm tra JWT, sai mật khẩu và CRUD còn 4 tin, SHA-256 cả hai JSON khớp dữ liệu mẫu. Nội dung cây Git tại [29e5f64](https://github.com/reqtad/DevOps/commit/29e5f648b3a5185c193451bce3092cd59aa046a1) trùng bản kiểm thử. Đây là kết quả cục bộ. Chưa có workflow CI trong PR này.

### Mốc 2 · Docker

Đã chạy config --quiet, build, docker run riêng từng image, up --wait, ps, logs --tail 100, smoke và kiểm tra volume. Các tag dưới đây do Compose tạo.

| Image | Phép thử riêng | Quan sát |
|---|---|---|
| vmu_devops-backend | GET :4000/api/health | 200, UID 1000, đọc pages và ghi được news |
| vmu_devops-auth-service | GET :5000/api/health | 200, chạy bằng user node |
| vmu_devops-frontend | GET :3000/admin, nginx -t | 200 HTML, cấu hình hợp lệ |

Trong Compose, ba container trên bridge vmu_devops_default cùng healthy và restart 0. Thiếu token, token sai và mật khẩu sai đều trả 401 theo dự kiến. Đăng nhập đúng trả 200, tạo thiếu dữ liệu trả 400. Tạo tin hợp lệ trả 201, sửa và xóa trả 200, GET sau xóa trả 404.

Đã tạo tin ID 5 có dấu nhận diện riêng, chạy down rồi up --wait trong 3,75 s và kiểm tra lại ID lẫn tiêu đề. Tin giữ nguyên. Sau khi xóa tin thử, SHA-256 hai tệp trên volume khớp tệp gốc. Dữ liệu mẫu trở về bốn tin.

### Mốc 3 · Windows

PowerShell điều khiển Docker Desktop với context desktop-linux. Đã chạy bốn script kể cả đường chạy khi PATH không có Node. Backup của news.json và pages.json trùng SHA-256 bản gốc. Log Windows (bản nội bộ) ghi nhận ba service, kiểm thử và mức dùng tài nguyên.

*Mốc 3, Nginx trả giao diện và dữ liệu từ hai API · ảnh trong bản nộp nội bộ*

*Mốc 3, sửa tin trên stack Windows · ảnh trong bản nộp nội bộ*

### Mốc 4 · Ubuntu WSL2

Bản mới tại ~/VIMARU_DevOps dùng hệ thống tệp Linux và bộ .env riêng quyền 600. Docker CLI Linux báo WSL Integration chưa bật. Đã chạy Compose từ Bash qua docker.exe, dùng curl và Python trong Ubuntu để kiểm tra HTTP, đăng nhập và độ bền dữ liệu. Smoke chạy bằng Node trong auth-service, qua Nginx. Chrome trên Windows truy cập stack Ubuntu. Đã chạy bốn script Bash và xác minh lại tin ID 5 có tiêu đề riêng sau stop/start. Log Ubuntu (bản nội bộ) ghi CLI thực dùng. Ảnh dưới đây thuộc lượt docker.exe ban đầu.

**Lượt bổ sung dùng CLI Linux ngày 25/12/2026.** Khi Docker Desktop sẵn sàng, command -v trả /usr/bin/docker, file -L nhận diện ELF 64-bit x86-64, context default, Docker 29.6.1 và Compose v5.2.0. Đối chiếu cùng engine Windows. Dùng image Ubuntu đã build, tạo volume riêng vimaru_linux_1798196882_news qua override để giữ nguyên vimaru_devops_news. Project vimaru_devops khởi động trong 3,629 s, ba healthy, nginx -t đạt. Curl từ Ubuntu tới /, /admin, hai health và news đều 200. Smoke qua Nginx xác nhận JWT, sai mật khẩu, CRUD và hai SHA-256 không đổi. Đã dừng stack Linux và khởi động lại Windows tại 3000. Log CLI Linux (bản nội bộ). Không đo lại build hoặc trình duyệt cho lượt bổ sung.

*Mốc 4, Chrome Windows mở stack được chạy từ Ubuntu · ảnh trong bản nộp nội bộ*

*Mốc 4, tin thử sau khi cập nhật trên stack Ubuntu · ảnh trong bản nộp nội bộ*

## 3. Đối chiếu thực tế

| Tiêu chí | Windows | Ubuntu WSL2 lượt đầu (docker.exe) |
|---|---|---|
| Hệ điều hành | 26H2 build 26300.9974 | 26.04.1 LTS, kernel 6.18.58.1-microsoft-standard-WSL2 |
| Nguồn | Ổ E, thư mục VMU_DevOps | ~/VIMARU_DevOps |
| CLI | PowerShell, docker | Bash, docker.exe qua WSL |
| Engine và Compose | Docker Desktop 29.6.1, v5.2.0 | Cùng ID engine và cùng phiên bản |
| Volume | vmu_devops_news | vimaru_devops_news |
| Build | 15,30 s lần đầu | 4,896 s build lại có cache |
| up -d --wait | 3,84 s lần đầu | 4,128 s |
| Trạng thái | 3 healthy, 0 restart | 3 healthy, 0 restart |
| Đọc, JWT, CRUD, refresh, lưu tin, backup | Đạt | Đạt qua docker.exe |
| Frontend CPU / RAM | 1,76% / 15,45 MiB | 0,00% / 15,27 MiB |
| Backend CPU / RAM | 9,94% / 25,42 MiB | 0,00% / 20,00 MiB |
| Auth CPU / RAM | 0,02% / 21,98 MiB | 0,02% / 17,96 MiB |

Các số CPU và RAM là mẫu tức thời của docker stats --no-stream trong hai log, ở hai thời điểm khác nhau. Docker báo giới hạn 7,611 GiB. Cả hai dùng chung Docker Engine, hai stack lần lượt chiếm cổng 3000. Cache và tải khác nhau nên các số đo không đủ để kết luận hệ điều hành nào nhanh hơn.

## 4. Khó khăn và giải pháp

- PATH thiếu Node và npm. Dùng Node sẵn có trong runtime Codex và npm CLI tạm đã kiểm tra integrity. Docker Desktop ban đầu dừng, đã khởi động lại bằng CLI.
- Mã ban đầu có khóa và mật khẩu dự phòng. Đã bỏ giá trị dự phòng, kiểm tra vai trò admin và chặn khởi tạo dở khi có sẵn tệp cấu hình.
- Browser báo thiếu favicon. Đã thêm biểu tượng nội tuyến và chạy lại kiểm tra trên Chrome. Hai tuyến proxy và cách ghép header đã có trong bản nhận, được kiểm chứng qua CRUD.
- Ở lượt đầu dùng docker.exe. Lượt sau kiểm tra lại đường dẫn khi engine đã khởi động và chạy Bash trực tiếp bằng wsl --exec để tránh lỗi diễn giải biến. Đã xác nhận WSL Integration với CLI Linux, dùng volume mới và giữ Windows hoạt động.

## 5. Trước khi nộp và bảo vệ

Bổ sung thông tin nhóm, bằng chứng GitHub và ảnh terminal theo [hướng dẫn](docs/10-Huong-dan-chup-minh-chung.md). Đưa tất cả vào cùng báo cáo. Kịch bản demo gồm xem API công khai, đăng nhập, tạo tin riêng, down/up, tìm đúng tin, sửa và xóa, đối chiếu volume và giải thích vai trò JWT. Giảng viên chấm trực tiếp phần bảo vệ. Chưa triển khai VPS, HTTPS, CD hoặc giám sát nâng cao.

## 6. CI, phát hành và bảo mật

So với BTL.zip, trước phiên bổ sung có 27/39 tệp giống sau chuẩn hóa xuống dòng. Đã lên kế hoạch [sáu PR](docs/11-GitHub-Implementation.md) và [minh chứng](docs/15-GitHub-Evidence.md). Đã xác nhận [PR #1](https://github.com/reqtad/DevOps/pull/1) trên GitHub. Xem Mốc 1 về phần review còn thiếu.

[CI](docs/12-CI-Pipeline.md) đã kiểm tra cục bộ trên Windows với Node 24 và Docker Desktop. npm ci từ cache đạt cả ba, Vite build 43 module trong 527 ms. Stack riêng trên 13827 có ba healthy, nginx -t, JWT và CRUD đạt. Lần đầu kết nối bị reset sau khi thay proxy. Sau khi đóng kết nối và chỉ thử lại GET khi gặp lỗi mạng tạm thời, hai lần tạo lại liên tiếp đều đổi ID backend và giữ đúng tin, dọn tin xong hai JSON khớp gốc. actionlint 1.7.9 trả 0 cho cả ba workflow. Các lượt chạy Ubuntu trên GitHub được ghi tại mục 7.

[Kiểm tra bảo mật](docs/14-Security.md) xác nhận hai API chạy UID 1000 và Nginx worker dùng nginx, master là root. Đã bật bốn header HTTP và thử lại cổng Windows. npm audit báo mỗi API 1 cao, 2 trung bình. Frontend 1 nghiêm trọng, 2 cao, 3 trung bình. Đây là kết quả trước khi vá, xem mục 7 để đối chiếu. [GHCR](docs/13-Container-Registry.md) mới kiểm tra cấu hình, chưa có phát hành, pull hoặc rollback thật.

### Cập nhật minh chứng Mốc 1–2 ngày 25/12/2026

[PR #2](https://github.com/reqtad/DevOps/pull/2) đóng gói hai API đã merge thành af78299, không có lượt review. [PR #3](https://github.com/reqtad/DevOps/pull/3) đưa frontend, Nginx và Compose vào nhánh feature/reverse-proxy, đã merge tại 8b951e0, 0 review. Ở [f8b29d7](https://github.com/reqtad/DevOps/commit/f8b29d71a65fdeb051f4c0d657d0a41a46c04dae), frontend chạy riêng và stack ba dịch vụ chạy trên cổng riêng đều đạt. Đã kiểm tra nginx -t, bốn header, hai tuyến proxy, đăng nhập, JWT, CRUD và khả năng giữ tin sau tạo lại container. Hai SHA-256 khớp mẫu sau khi dọn tin thử. Đây là kiểm thử cục bộ. Cả ba PR đầu đều chưa có bằng chứng Approve trước merge.

## 7. Kết quả bổ sung trên GitHub và trên máy

| Phạm vi | Bằng chứng | Kết quả xác minh |
|---|---|---|
| Tự động hóa Windows và Ubuntu | [PR #4](https://github.com/reqtad/DevOps/pull/4) · 395ac85 | 9 script, 2 commit. Cả hai bộ start, test, backup, stop đạt |
| CI và bảo mật | [PR #5](https://github.com/reqtad/DevOps/pull/5) · [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113) | 5 commit, gồm 2 commit xử lý cảnh báo sau quét |
| CI push và PR | [CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437) · [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) | 4 job đạt ở mỗi lượt, tải được báo cáo source và integration |
| Quét image | [Trivy lần đầu](https://github.com/reqtad/DevOps/actions/runs/51784183527) · [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) | Sau vá, cả 3 job đạt, giữ ngưỡng HIGH và CRITICAL |

Các liên kết kho riêng yêu cầu quyền truy cập. Cần bổ sung minh chứng review và Approve độc lập trước khi merge các PR còn mở. Không dùng kết quả Actions thay cho review của thành viên.

### Đối chiếu đa nền tảng

Bản thử Windows dùng cổng 49673, Ubuntu WSL2 dùng CLI Linux và cổng 49699. Mỗi project có cấu hình và volume riêng. Mỗi lượt đều có ba healthy, JWT và CRUD đạt, hai JSON backup trùng mẫu. Dừng các project thử đã giữ nguyên volume. Máy Windows đã cài Node 22.24.0, npm 10.9.9 và GitHub CLI 2.108.0 theo tài khoản.

### Bảo mật và kiểm thử hồi quy

| Service | npm audit trước → sau | Trivy HIGH trước → sau | Trivy CRITICAL trước → sau |
|---|---:|---:|---:|
| backend | 3 → 0 | 40 → 0 | 1 → 0 |
| auth-service | 3 → 0 | 40 → 0 | 1 → 0 |
| frontend | 6 → 0 | 9 → 0 | 0 → 0 |

Lượt đầu phát hiện vấn đề trong gói ứng dụng, công cụ cài gói và BusyBox. Đã cập nhật lockfile, tách npm khỏi runtime API và vá BusyBox. Với Vite 8.4.6 và React Router DOM 7.18.8, đã kiểm tra phiên bản Node, build và chạy Chrome headless. Cả năm trang, đăng nhập, CRUD, tải lại và đăng xuất đạt, không có lỗi console. Sau khi tạo lại backend, ID container thay đổi, tin thử giữ nguyên ID và tiêu đề. Sau khi dọn tin, hai JSON khớp mẫu. Kết quả phản ánh phạm vi kiểm tra tại ngày chạy.

*Chrome kiểm tra trang chủ sau nâng cấp · ảnh trong bản nộp nội bộ*

*Bản thử riêng hiển thị tin đã sửa trước khi dọn · ảnh trong bản nộp nội bộ*

### Trạng thái máy demo

Đã sao lưu trước khi cập nhật Windows. Sau khi cập nhật, frontend tại 127.0.0.1:3000, hai API nội bộ, ba container healthy. Nginx kiểm tra cú pháp đạt. Trang chủ, /admin, /api/news và hai health đều HTTP 200. Dữ liệu còn 4 tin, hai mã băm SHA-256 và ba tệp .env giữ nguyên. GHCR khóa mặc định, chưa publish hay triển khai VPS.

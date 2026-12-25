# 08 · Kịch bản kiểm thử

Chỉ chạy trên dữ liệu demo hoặc bản sao, một người thử tại một thời điểm. Ghi số lượng và tiêu đề gốc. Kiểm thử có ghi dữ liệu và xóa tin vừa tạo.

| Phép thử | Điều kiện đạt | Đã quan sát |
|---|---|---|
| Trang chủ, giới thiệu, danh sách, chi tiết | Có dữ liệu, tiêu đề khớp API | Đạt cả ba chế độ |
| Refresh /admin và /tin-tuc/:id | Hiển thị đúng sau reload | Đạt trên Chrome |
| Health hai dịch vụ và pages | HTTP 200, status ok, có school.name | Đạt |
| Thiếu JWT, JWT sai cấu trúc, sai mật khẩu | HTTP 401 | Đạt |
| Đăng nhập đúng, tạo thiếu trường | 200 rồi 400 | Đạt |
| Tin có tiêu đề duy nhất | Tạo 201, đọc 200, sửa 200 và đọc lại đúng | Đạt |
| Xóa tin vừa tạo rồi đọc lại | 200 rồi 404 | Đạt |
| Chrome đăng xuất | Hiện form đăng nhập | Đạt |
| Dừng và tạo lại container | Tin còn đúng ID và tiêu đề | Đạt Windows và Ubuntu qua docker.exe |
| Backup | Hai tệp parse được, SHA-256 khớp sau dọn tin | Đạt cả hai |

Chạy `node --env-file=.env smoke.mjs --native` khi chạy trực tiếp, bỏ --native khi dùng Nginx. Script test theo nền tảng xử lý trường hợp host thiếu Node. Lần kiểm thử giao diện dùng Playwright với Chrome headless trên Windows. Smoke chỉ đọc HTML ở các route SPA. Kiểm tra kết quả React cần trình duyệt.

Đối chiếu volume bằng `docker compose exec -T backend sha256sum data/news.json data/pages.json`. So với `Get-FileHash backend/data/*.json` trên Windows hoặc `sha256sum backend/data/*.json` trên Linux. Nếu volume đã có dữ liệu riêng, so với bản sao trước khi thử của chính volume đó.

Chưa thử tải đồng thời, khôi phục backup, token hết hạn theo thời gian thực hoặc khả năng chịu tải dài hạn. Không suy ra các kết quả này từ smoke.

Lượt bổ sung trên CLI Linux (bản nội bộ) đạt HTTP, Nginx, JWT và CRUD. Phép thử tạo lại hai vòng trong [CI cục bộ](12-CI-Pipeline.md) dùng stack riêng tại 13827. Không dùng ảnh trình duyệt cũ làm kết quả của lượt mới.

[CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR.

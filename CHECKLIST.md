# Checklist theo phổ điểm giảng viên

Dấu chọn thể hiện việc đã xác nhận, không phải điểm số tự chấm. Xem đề gốc (đề lưu nội bộ) và [báo cáo](BAO_CAO.md).

## Mốc 0 · 1,0 điểm
- [x] Backend và auth-service chạy trực tiếp bằng Node.
- [x] Chạy Vite và build frontend.
- [x] Tiêu đề trên giao diện khớp API, login và CRUD đạt. Log (bản nội bộ)

## Mốc 1 · 1,0 điểm
- [x] Có cấu trúc ba thư mục, ignore, mẫu PR và Issue, quy trình review.
- [x] Đã nhận địa chỉ kho [reqtad/DevOps](https://github.com/reqtad/DevOps).
- [x] Tài khoản đang dùng clone và push được, nhánh mặc định là main.
- [ ] Xác nhận quyền truy cập của từng thành viên còn lại.
- [x] [PR #1](https://github.com/reqtad/DevOps/pull/1) đưa mã nguồn vào main qua 4 commit theo phần việc, 38 tệp.
- [ ] Người khác review và Approve trước khi merge. PR #1, #2, #3 đều có 0 review. Lưu bằng chứng của các PR sau theo đúng lịch sử.

## Mốc 2 · 1,0 điểm
- [x] Ba Dockerfile, build và chạy độc lập từng image.
- [x] Compose chạy đồng thời ba service và healthcheck đạt.
- [x] Giao tiếp qua Nginx, JWT, CRUD và volume giữ tin qua down/up.

## Mốc 3 · 1,0 điểm
- [x] Chạy Docker Desktop Windows, xác minh giao diện, API và dữ liệu. Log (bản nội bộ)

## Mốc 4 · 1,0 điểm
- [x] Chạy Compose từ Ubuntu WSL2 qua docker.exe, xác minh ứng dụng. Log (bản nội bộ)
- [x] Đối chiếu hệ điều hành, cache, thời gian, tài nguyên, volume và cùng ID engine.
- [x] Ubuntu WSL2 dùng CLI ELF /usr/bin/docker qua WSL Integration, chạy lại smoke và so mã băm trên volume mới. Log (bản nội bộ)

## Báo cáo · 2,0 điểm
- [x] Đã có liên kết kho và trạng thái demo online.
- [ ] Hoàn thiện thông tin nhóm, MSSV và phân công trong bản nộp nội bộ.
- [x] Mô tả kiến trúc, giao tiếp, khó khăn và cách khắc phục.
- [x] Có ảnh giao diện, log và bảng so sánh thực nghiệm.
- [ ] Gộp đủ minh chứng Mốc 0–4 trong một bản nộp, đặc biệt GitHub, terminal và Network.

## Bảo vệ · 3,0 điểm
- [ ] Demo trực tiếp theo kịch bản cuối báo cáo.
- [ ] Trả lời câu hỏi về các bước thực hiện, JWT, proxy, network và volume.

## Tùy chọn và điểm cộng
- [ ] Mốc 5 (+1,0) gồm VPS, tên miền, truy cập từ bên ngoài và duy trì đến bảo vệ. Đang hoãn.
- [x] Reverse proxy HTTP hoạt động, có cấu hình CI.
- [x] actionlint kiểm tra ba workflow. Thử riêng npm ci, build, ba healthy, JWT, CRUD, tạo lại container và bốn header HTTP.
- [x] [PR #4](https://github.com/reqtad/DevOps/pull/4) đã chạy start, test, backup, stop trên Windows và Ubuntu với project riêng.
- [x] [PR #5](https://github.com/reqtad/DevOps/pull/5) có [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560), [CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Đã lưu artifact cục bộ.
- [x] Sau khi vá, npm audit cả ba service đều 0. Trivy không báo HIGH hoặc CRITICAL ở ba image. Cần kiểm tra lại trước khi phát hành.
- [ ] Publish, pull và rollback thực khi được phép. HTTPS và giám sát chưa triển khai.

Điểm cộng nâng cao tối đa +2,0. Tổng điểm giới hạn 10,0.

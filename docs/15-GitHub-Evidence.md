# 15 · Minh chứng GitHub

Kho nhóm [reqtad/DevOps](https://github.com/reqtad/DevOps) · [Pull requests](https://github.com/reqtad/DevOps/pulls) · [Actions](https://github.com/reqtad/DevOps/actions). Đã xác minh [PR #1](https://github.com/reqtad/DevOps/pull/1), [danh sách commit](https://github.com/reqtad/DevOps/pull/1/commits), [38 tệp](https://github.com/reqtad/DevOps/pull/1/files) và merge [29e5f64](https://github.com/reqtad/DevOps/commit/29e5f648b3a5185c193451bce3092cd59aa046a1). Có mô tả, mục kiểm thử và checklist, 0 review. Chưa có kết quả Actions cho PR này. Dùng bảng này để ghi nhận kết quả sau khi nhóm thao tác. Lưu bản gốc riêng trong docs/evidence và đưa bản đã rà soát vào báo cáo duy nhất. Không đánh dấu đạt nếu chỉ có YAML hoặc lệnh chạy tại máy.

| Khung hình | Phải thấy | Liên kết cần lưu |
|---|---|---|
| Repo và main ban đầu | Tên kho, main, README giới thiệu, tệp quản lý, chưa có mã ứng dụng | URL và SHA khởi tạo |
| PR ứng dụng | Base main, nhánh nguồn, Issue, mô tả, checklist và ba thư mục | URL PR và Files changed |
| Commit | Phạm vi từng commit, tác giả thật, ngày và SHA | Permalink từng commit |
| Review | Reviewer khác tác giả, trao đổi, bản cuối và Approve trước merge | URL review và SHA duyệt |
| Kiểm thử | Đúng event, branch, SHA, scope, source, integration, gate, thời lượng | Run URL và attempt |
| Artifacts | Health, mã HTTP, xác nhận thay backend và giữ tin, kết quả cuối | Tên tệp và thời hạn, lưu bản đã lọc |
| Merge | Dòng thời gian duyệt rồi merge, SHA trên main và run sau merge | URL merge commit |
| Bảo mật | Trivy của ba image và mức cảnh báo thực sau khi chạy | Run URL và báo cáo |
| GHCR nếu mở phát hành | Release, phiên bản và SHA, đủ ba package và digest | Release URL và package URL |

Với PR chưa có CI, đính kèm kết quả thủ công và ghi rõ phạm vi. Lặp lại cho từng PR. Không tự duyệt hoặc tạo lại lịch sử. Ảnh che email cá nhân, địa chỉ máy, tab tài khoản, token, cookie và payload. Không chụp màn hình Secrets, tệp .env hoặc phản hồi đăng nhập.

## Chú thích cho mỗi hình

```text
Mốc / PR / thao tác
Ngày giờ và múi giờ
Nhánh và SHA được kiểm thử
Kết quả quan sát, bước chưa chạy và lý do
Liên kết PR, review, run hoặc commit
```

Bổ sung ảnh terminal native, build và Network GET news, các lần docker run riêng, Compose healthy, Nginx và volume. Với Mốc 4, chụp `command -v docker`, `file -L "$(command -v docker)"`, context, info rút gọn và màn hình test của lần chạy thật. Không dùng ảnh cũ docker.exe để minh họa CLI Linux. Xem [danh sách theo mốc](10-Huong-dan-chup-minh-chung.md).

## Đóng gói hai API
[PR #2](https://github.com/reqtad/DevOps/pull/2) mở lúc 25/12/2026 18:58:01 giờ Việt Nam, nhánh feature/dockerization vào main, commit [9e650b6](https://github.com/reqtad/DevOps/commit/9e650b6f696b8084f5381d2d380e06ddc00f9205). Đã đối chiếu [5 tệp thay đổi](https://github.com/reqtad/DevOps/pull/2/files) và kết quả kiểm tra cục bộ trong mô tả PR. Tại thời điểm xác minh PR còn mở. Cần chụp review độc lập cho commit cuối và thời điểm Approve trước khi merge. Không dùng kết quả cục bộ làm bằng chứng Actions.

## Nginx và Compose
PR #2 đã merge thành [af78299](https://github.com/reqtad/DevOps/commit/af78299d4efc72f2e4c83e9d888602428783838c) với 0 review. [PR #3](https://github.com/reqtad/DevOps/pull/3) mở lúc 25/12/2026 19:08:27 giờ Việt Nam. Lưu [hai commit](https://github.com/reqtad/DevOps/pull/3/commits), [bốn tệp](https://github.com/reqtad/DevOps/pull/3/files), kết quả chạy lại từ commit [f8b29d7](https://github.com/reqtad/DevOps/commit/f8b29d71a65fdeb051f4c0d657d0a41a46c04dae) và bằng chứng duyệt độc lập trước merge. Chưa có kết quả GitHub Actions cho PR này.

## Bằng chứng GitHub đã xác minh

- [PR #3](https://github.com/reqtad/DevOps/pull/3) đã merge tại [8b951e0](https://github.com/reqtad/DevOps/commit/8b951e0fc756c11994fb0ac7591b3e86f4b069ee). Cả ba PR đầu đều thiếu review, không đánh dấu Approve.
- [PR #4](https://github.com/reqtad/DevOps/pull/4) có [hai commit](https://github.com/reqtad/DevOps/pull/4/commits) cho 9 script Windows và Ubuntu. [PR #5](https://github.com/reqtad/DevOps/pull/5) có [năm commit](https://github.com/reqtad/DevOps/pull/5/commits) gồm CI, quét image, cấu hình phát hành và bản vá.
- [CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR.
- Lưu bằng chứng trước và sau vá gồm [Trivy lần đầu](https://github.com/reqtad/DevOps/actions/runs/51784183527), [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) và tên artifact. Ghi đúng trạng thái tại thời điểm chụp. Lưu review thật của thành viên khác trước khi merge.

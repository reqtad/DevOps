# Nhật ký triển khai

## Ngày 25/12/2026

| Nhánh | Bằng chứng | Kết quả đã kiểm tra |
|---|---|---|
| feature/base-application | [PR #1](https://github.com/reqtad/DevOps/pull/1) | 4 commit, smoke native đạt, đã merge |
| feature/dockerization | [PR #2](https://github.com/reqtad/DevOps/pull/2) | Hai API độc lập, UID 1000 và JWT đạt, đã merge |
| feature/reverse-proxy | [PR #3](https://github.com/reqtad/DevOps/pull/3) | Nginx, Compose, volume và ba healthy đạt, đã merge |
| feature/cross-platform | [PR #4](https://github.com/reqtad/DevOps/pull/4) | Đã kiểm tra 9 script trên Windows và Ubuntu |
| feature/ci-cd | [PR #5](https://github.com/reqtad/DevOps/pull/5) | CI, Trivy và kiểm thử hồi quy đạt tại 16fea9c |
| feature/documentation | [Danh sách PR](https://github.com/reqtad/DevOps/pulls) | Hướng dẫn, kết quả thực tế và danh sách minh chứng |

Ba PR đầu có 0 review trước merge. Cần thành viên khác duyệt các PR còn mở trước khi merge.

### Phát hiện và khắc phục

[Trivy ban đầu](https://github.com/reqtad/DevOps/actions/runs/51784183527) báo mức cao và nghiêm trọng trên image API và mức cao trên frontend. Đã cập nhật dependency, tách npm khỏi runtime API và cập nhật BusyBox trong ba image. [CI PR](https://github.com/reqtad/DevOps/actions/runs/51785232560), [CI push](https://github.com/reqtad/DevOps/actions/runs/51785228437) và [Trivy sau vá](https://github.com/reqtad/DevOps/actions/runs/51785232694) thành công. Chưa publish GHCR.

### Còn lại

- Xác minh người duyệt, SHA và thời gian duyệt trước merge cho từng PR tiếp theo.
- Hoàn thiện thông tin thành viên và minh chứng trong bản nộp nội bộ. Không tải thông tin riêng, bản sao lưu và log thô lên Git.
- Demo trực tiếp theo [báo cáo](BAO_CAO.md). Theo dõi [checklist](CHECKLIST.md) và [bằng chứng](docs/15-GitHub-Evidence.md).
- Monitoring, triển khai VPS và phát hành GHCR chưa thực hiện.

## Giao diện · Khảo sát ngày 27/12/2026

Đã đọc đề PDF, tài liệu, mã nguồn, API và metadata Lumina cho 2:3851, 2:1785, 2:3428, 2:1514. Figma Starter hết lượt trước khi trả ảnh và style. Tiếp tục theo số đo và mô tả theo xác nhận của người dùng. Bản sao tại backups/ui-20261227-130333 chứa mã nguồn và hai JSON từ volume vmu_devops_news trùng SHA-256 bản mẫu. Đã chụp 10 ảnh trước khi sửa bằng Chrome tại docs/evidence/ui-redesign/before.

## Giao diện · Tài nguyên và trang công khai

Đã lưu 12 ảnh minh họa có nguồn, font Inter và Cormorant Garamond kèm OFL. FontTools xác nhận đủ ký tự tiếng Việt đã yêu cầu. Đã thêm public vào Dockerfile, dùng lại API cho trang chủ, giới thiệu, danh sách và chi tiết. Chỉ biên tập tóm tắt của bốn bài mẫu và địa chỉ, website trong bản nguồn sau khi đối chiếu SHA-256. Không đồng bộ đè volume.

## Giao diện · Quản trị

Đã tách form đăng nhập, trình biên tập và hộp thoại xác nhận. Giữ nguyên khóa JWT và các request. Bổ sung mã trạng thái HTTP vào lỗi phía client để yêu cầu đăng nhập lại khi thao tác gặp 401.

## Giao diện · Bố cục và hiệu ứng

Đã thêm CSS theo từng nhóm, điều chỉnh màn hình nhỏ, menu bàn phím, hiệu ứng cuộn và chế độ giảm chuyển động. Bắt đầu kiểm thử Vite và Docker.

## Giao diện · Kiểm tra vòng đầu

Vite, Compose và kiểm tra nginx -t đạt. Smoke chạy đủ 16 tình huống API. Chrome kiểm tra tìm kiếm, danh mục, lỗi 503 mô phỏng, đăng nhập, phân trang và CRUD. Hai JSON trên volume trùng bản sao trước test. Chrome gặp lỗi khi chụp trang dài, chuyển sang kết xuất phần mềm và thu đủ 40 ảnh. Đã chỉnh điểm cắt hải đăng, cân dòng mô tả và căn hero theo số đo 1920 px.

## Giao diện · Kết quả ngày 27/12/2026

Đã kiểm tra bản cuối tại http://localhost:3000. Cả ba container healthy. Vite, config, build frontend, up --wait, nginx -t, smoke và kiểm thử Chrome đạt. Đã đọc logs --tail 50. Chrome tải lại đủ năm route trên tám chiều rộng, không phát hiện tràn ngang hoặc lỗi console. Hai tệp volume giữ nguyên SHA-256. Có 54 ảnh, trang [so sánh](docs/evidence/ui-redesign/index.html), [tài liệu triển khai](docs/UI_REDESIGN.md) và [nguồn tài nguyên](docs/ASSETS.md). Chưa có screenshot hoặc style từ Figma để kiểm chứng trùng khớp toàn bộ. Không commit, push hay thay đổi cấu hình môi trường.

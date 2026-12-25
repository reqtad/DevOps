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

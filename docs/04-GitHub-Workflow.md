# 04 · GitHub và review

Kho [reqtad/DevOps](https://github.com/reqtad/DevOps) dùng main. Ba PR đầu đã merge, chưa có lượt duyệt độc lập ở các PR đó. [PR #4](https://github.com/reqtad/DevOps/pull/4) và [PR #5](https://github.com/reqtad/DevOps/pull/5) được tạo độc lập từ main sau PR #3. Xem [minh chứng](15-GitHub-Evidence.md).

1. Khi được phép, kiểm tra quyền truy cập và lịch sử của [reqtad/DevOps](https://github.com/reqtad/DevOps). Clone về thư mục mới, giữ nguyên metadata Git. Chỉ chép mã nguồn, dữ liệu mẫu đã duyệt và tài liệu công khai.
2. Chia nhánh và commit theo [CONTRIBUTING](../CONTRIBUTING.md). PR hạ tầng cần mã dịch vụ. PR kiểm thử cần hạ tầng đã merge. Tách tài liệu thành PR sau khi có số đo.
3. Trong repo, chạy `git check-ignore .env backend/.env auth-service/.env backups/demo/news.json`. Xem `git status --short` và `git diff --cached --stat`. Kiểm tra nội dung định commit trước khi push.
4. [Portal CI](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/.github/workflows/ci.yml) được cấu hình cho push và pull_request. Job tạo cấu hình tạm, kiểm tra Compose, build và chờ healthy, liệt kê container, chạy smoke. Khi lỗi, đọc log giới hạn. Cuối job dừng stack.
5. Đề xuất đặt quy tắc main cần một Approve và job gate thành công sau khi đã có workflow. Người khác review, yêu cầu sửa nếu có, duyệt thay đổi cuối, sau đó merge. Lưu PR, commit, người duyệt, thời gian duyệt trước merge và lượt chạy Actions.

[CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR.

Xem [kế hoạch chuyển từng nhóm tệp](11-GitHub-Implementation.md), [pipeline](12-CI-Pipeline.md) và [minh chứng](15-GitHub-Evidence.md).

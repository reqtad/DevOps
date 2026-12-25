# Cộng tác trong nhóm

Khi được nhóm cho phép, clone [reqtad/DevOps](https://github.com/reqtad/DevOps) vào thư mục mới và giữ nguyên .git. Một thành viên phụ trách một nhánh ngắn từ main mới nhất. Không chép .env, tmp, bản sao lưu hay node_modules vào repo. Chỉ đưa dữ liệu mẫu đã duyệt vào backend/data.

Thứ tự sau mỗi lần cập nhật main là feature/base-application → feature/dockerization → feature/reverse-proxy → feature/cross-platform → feature/ci-cd → feature/documentation. Hoãn feature/monitoring. Dùng Conventional Commits. Xem docs/11-GitHub-Implementation.md sau khi có PR tài liệu. Các PR trước khi có CI ghi rõ kiểm thử thủ công.

1. Mở Issue có tiêu chí nghiệm thu. Chạy `git switch main`, `git pull --ff-only`, rồi `git switch -c feature/base-application` với tên nhánh phù hợp.
2. Kiểm tra `git status --short`, stage theo đường dẫn cụ thể, xem `git diff --cached --stat` rồi đọc diff riêng tư. Loại khóa, mật khẩu, token, backup và ảnh lộ thông tin.
3. Chạy kiểm thử liên quan. Commit theo phạm vi, push nhánh sau khi được phép. Mở PR vào main, gắn Issue, mô tả cách tái hiện và kết quả.
4. Thành viên khác đọc diff, chạy thử, kiểm tra dữ liệu và CI. Chọn Request changes nếu cần sửa. Tác giả cập nhật cùng nhánh và yêu cầu review lại.
5. Khi kiểm thử đạt (CI xanh nếu đã cấu hình), còn ít nhất một Approve cho bản mới nhất và đã giải quyết trao đổi, người phụ trách dùng Create a merge commit để giữ lịch sử. Kéo main và chạy lại smoke. Lưu liên kết PR, review, SHA và Actions cho báo cáo.
6. Nếu cần hoàn tác thay đổi đã merge, mở PR revert, kiểm tra lại với volume cũ. Không xóa volume để khắc phục lỗi code.

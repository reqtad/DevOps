# 02 · Kiến trúc hệ thống

```mermaid
flowchart LR
  B[Trình duyệt React] -->|localhost 3000| N[Nginx 80]
  N -->|/api/| D[backend 4000]
  N -->|/auth-api/ đổi thành /api/| A[auth-service 5000]
  D -->|đọc và ghi| V[(news volume)]
  A -->|JWT qua Nginx| B
```

Ở Mốc 0, Vite phục vụ React trên cổng 3000. JavaScript chạy trong trình duyệt gọi thẳng localhost cổng 4000 và 5000. Khi build image, Vite nhận hai đường dẫn tương đối. Tên DNS nội bộ chỉ được Nginx sử dụng.

| Trình duyệt trong Compose | Đích của Nginx | Mục đích |
|---|---|---|
| GET /api/pages | backend:4000/api/pages | Thông tin nhà trường |
| GET /api/news?limit=3 | backend:4000/api/news?limit=3 | Tin mới |
| POST /auth-api/auth/login | auth-service:5000/api/auth/login | Kiểm tra mật khẩu và cấp JWT |
| POST, PUT, DELETE /api/news… | backend:4000/api/news… | Thay đổi tin khi có quyền admin |

Auth ký JWT HS256 theo thời hạn mặc định 2 giờ. React giữ token trong sessionStorage của tab, gửi dưới dạng Bearer. Backend kiểm tra chữ ký, thời hạn và vai trò bằng khóa chung. Hai service không cần gọi nhau mỗi lần ghi. Đăng xuất xóa token trong tab.

Backend là dịch vụ duy nhất thao tác với news.json và pages.json. Volume được khởi tạo từ image khi còn rỗng. Thay image không tự cập nhật volume đã có. Dữ liệu native, Windows và Ubuntu tách riêng. Ứng dụng dùng tệp JSON, vì vậy chỉ chạy một backend và tránh sửa đồng thời trong lúc kiểm thử hoặc sao lưu.

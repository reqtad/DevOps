# 01 · Phân tích đề bài

Đề gốc nhiem-vu-sinh-vien.pdf (đề lưu nội bộ) gồm bốn trang. Trang 1 mô tả ranh giới dịch vụ và sơ đồ HTTP. Trang 2 quy định công việc từng mốc. Trang 3–4 nêu báo cáo, bảo vệ, phổ điểm và cơ chế JWT.

| Hạng mục | Điểm | Cách xác nhận |
|---|---:|---|
| Mốc 0 | 1 | Chạy trực tiếp Node, build React và đối chiếu giao diện với JSON từ API |
| Mốc 1 | 1 | Repo chung, ignore, commit theo việc, PR được người khác duyệt trước merge |
| Mốc 2 | 1 | Ba image chạy độc lập, ba service hoạt động cùng nhau qua Compose |
| Mốc 3 | 1 | Demo ứng dụng Docker trên Windows |
| Mốc 4 | 1 | Demo từ Linux hoặc WSL2, đối chiếu với Windows và nêu khác biệt |
| Báo cáo | 2 | Một báo cáo tổng hợp thành viên, liên kết, kiến trúc, minh chứng và cách xử lý lỗi |
| Bảo vệ | 3 | Demo trực tiếp và trả lời câu hỏi |
| Mốc 5 tùy chọn | +1 | VPS, DNS, truy cập từ bên ngoài, duy trì tới buổi bảo vệ |
| Nâng cao | tối đa +2 | CI/CD, reverse proxy/HTTPS, giám sát và logging |

Trần điểm là 10. Đây là trọng số, điểm do giảng viên quyết định. Đề chỉ tóm tắt phổ điểm. Thư mục ban đầu không có tài liệu trừ điểm chi tiết.

Giữ ba thư mục độc lập, giao diện, nghiệp vụ và dữ liệu JSON. Đã chạy CI và Trivy. CD mới có cấu hình phát hành GHCR khóa mặc định. Chưa triển khai VPS, tên miền, HTTPS, Prometheus hay Grafana. Xem [checklist](../CHECKLIST.md).

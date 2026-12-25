# 12 · Kiểm thử liên tục

[Portal CI](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/.github/workflows/ci.yml) chạy trên Ubuntu 24.04 khi push main hoặc feature/** và khi mở hay cập nhật PR vào main. Quyền contents: read, checkout không lưu credentials. Cả push và PR có thể phát sinh run cho cùng một nhánh. Khi review, xem đúng SHA của PR.

```mermaid
flowchart TD
  P[Push hoặc PR] --> S[scope]
  S -->|Có bộ nguồn| N[Node 22 và npm ci]
  N --> B[Kiểm tra cú pháp và build Vite]
  B --> C{Có Compose?}
  C -->|Có| D[Build ba image và chờ healthy]
  D --> T[nginx -t, smoke và tạo lại container]
  T -->|Lỗi| L[Lọc log theo service và HTTP]
  L --> A[Dừng stack và lưu artifact]
  T -->|Đạt| A
  S -->|Chỉ quản trị| G[gate]
  C -->|Chưa có| G
  A --> G
```

## Điều kiện và kết quả

| Job | Giới hạn | Điều kiện đạt |
|---|---|---|
| scope | 3 phút | Nhận diện init, bộ nguồn và Compose. Kiểm tra file bắt buộc và phát hiện mất init hoặc Compose so với cha thứ nhất |
| source | 12 phút | Node 22 theo Dockerfile, cache npm từ ba lockfile, npm ci, npm ls, node --check cho JS và MJS, Vite biên dịch JSX. Kiểm tra cổng và bộ .env ngẫu nhiên |
| integration | 20 phút | Khởi tạo bộ mới, config --quiet, build, up --wait tối đa 120 s, 3 healthy, nginx -t, smoke và tạo lại stack |
| gate | 2 phút | Đối chiếu trạng thái thực với phạm vi. Không chấp nhận job bắt buộc lỗi, bị hủy hoặc bị bỏ qua |

Workflow ban đầu chạy Compose ngay trên mọi sự kiện, in log thô khi lỗi, thiếu build native, kiểm tra lưu tin và artifact. Theo [kế hoạch PR](11-GitHub-Implementation.md), workflow vào repo tại PR 5. PR 1–4 ghi kết quả thử thủ công. Nếu có workflow sớm hơn, main quản trị được bỏ qua hai job, PR ứng dụng cần đủ ba service và smoke, chỉ bật tích hợp khi có docker-compose.yml. Khi Compose đã có, thiếu Dockerfile là lỗi. Đừng ghi skipped thành đã kiểm thử.

## Kiểm thử và chẩn đoán

- `init.mjs` tạo khóa 32 byte và mật khẩu 12 byte ngẫu nhiên dạng hex, từ chối ghi đè. [check-env](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/scripts/ci/check-env.mjs) chỉ thông báo trạng thái. npm ci thực hiện trước khi tạo cấu hình trong source. Không dùng secrets máy cá nhân.
- Smoke đi qua proxy, kiểm tra SPA, hai health, pages và news. Không token, token sai và sai mật khẩu phải trả 401. Login đúng cấp JWT. Tin thiếu trường trả 400. Tạo 201, đọc/sửa 200, xóa 200 rồi đọc 404. Không kiểm thử token hết hạn theo thời gian thực.
- [persistence](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/scripts/ci/persistence.mjs) chỉ chạy với project dạng ci_số_số và cổng loopback trùng Compose. Tạo tin UUID, xác minh tin, tạo lại ba container không build, so ID backend trước/sau, kiểm tra ID và tiêu đề. Chỉ xóa nếu tin vẫn khớp. GET được thử lại tối đa 5 lượt khi có lỗi kết nối tạm thời. HTTP sai hoặc dữ liệu khác sẽ làm job thất bại.
- Khi lỗi, [bộ lọc](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/scripts/ci/filter-logs.mjs) thu tối đa 100 dòng cuối mỗi service, chỉ giữ tên dịch vụ, mã HTTP hoặc nhóm sự kiện. Không lưu raw logs, header, form, JWT hay .env. Kiểm tra lần lượt scope, cài gói, build, health, status và ID backend.
- Actions → run → Artifacts. Tải source và integration theo run ID và attempt. Job tích hợp lưu status, SHA, health, smoke, persistence và chẩn đoán nếu có. Giữ 7 ngày. Job bị bỏ qua không tạo artifact. Mỗi job chạy trên máy ảo GitHub riêng. Cuối job dùng `docker compose down --rmi local --remove-orphans` cho project ci riêng, giữ volume cho tới khi runner dùng một lần được thu hồi. Không dùng trên runner tự quản dùng chung dữ liệu. Xem [Compose down](https://docs.docker.com/reference/cli/docker/compose/down/) và [upload-artifact](https://github.com/actions/upload-artifact).

## Kết quả tại máy ngày 25/12/2026

actionlint 1.7.9 kiểm tra 3 workflow, exit 0. Trong thư mục tạm Windows, Node 24.24.0 và npm 11.6.2 cài offline theo lockfile, kiểm tra cú pháp và Vite build 43 module trong 527 ms. Docker build ba image, stack riêng 13827 đạt healthy, nginx -t và smoke. Lượt đầu gặp ECONNRESET sau thay proxy. Đã đóng kết nối sau mỗi yêu cầu persistence và giới hạn thử lại GET. Hai vòng sau đạt, hai JSON khớp mã băm ban đầu, kiểm tra bộ lọc trên 38 dòng. Đã dừng stack thử, giữ volume. Kết quả trên máy và lượt chạy GitHub được ghi riêng bên dưới.

```sh
actionlint .github/workflows/ci.yml .github/workflows/publish.yml .github/workflows/trivy.yml
docker compose config --quiet
docker compose ps
docker compose exec -T frontend nginx -t
```

## Xác minh trên GitHub ngày 25/12/2026

[CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR.

| Sự kiện | Run | Kết quả |
|---|---|---|
| Push vào feature/ci-cd | [CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437) | scope, source, integration, gate đều thành công |
| Pull request vào main | [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) | Bốn job thành công, ba healthy, smoke và persistence đạt |
| Trivy trên PR | [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) | frontend, backend và auth-service đạt ngưỡng HIGH/CRITICAL |

Báo cáo integration của push ghi SHA 16fea9c. PR dùng SHA 3b7d807 của bản ghép tạm để kiểm tra với main. Không dùng SHA ghép thử để kết luận PR đã merge. Đã lưu 7 ZIP của ba run vào docs/evidence/github theo ID run. Không đưa artifact hoặc log thô vào Git. Các action được ghim theo SHA.

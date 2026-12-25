# 13 · Phát hành và quay lại phiên bản trước

[Workflow publish](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/.github/workflows/publish.yml) đang khóa mặc định. Chưa có image GHCR của dự án, chưa đăng nhập, chưa publish, chưa triển khai VPS. Lệnh dưới đây dành cho lần phát hành được cho phép.

```mermaid
flowchart LR
  M[SHA trên main đã duyệt] --> R[Release chính thức vX.Y.Z]
  R --> V{ENABLE_GHCR bằng true?}
  V -->|Không| S[Bỏ qua]
  V -->|Có| B[Buildx linux/amd64]
  B --> G[GHCR với tag phiên bản và SHA]
  G --> D[Đối chiếu đủ ba digest]
```

1. Chỉ chọn SHA đã được review, CI và quét image đạt. Bảo vệ main và quyền tạo tag v*. Xem lại thay đổi workflow. Không sử dụng lại tag đã phát hành.
2. Khi nhóm quyết định mở phát hành, đặt **repository variable** ENABLE_GHCR thành true trong Settings → Secrets and variables → Actions → Variables. Dùng Releases → Draft a new release, chọn đúng SHA và tag như v1.2.0, xuất bản bản chính thức. Không chạy từ PR, push tag đơn lẻ hay prerelease. Đặt lại biến về false sau đợt phát hành.
3. Job kiểm tra tag, SHA và lịch sử main, build đủ ba image trước khi đăng nhập. GITHUB_TOKEN chỉ được chuyển vào bước push bằng stdin. Chỉ cấp contents: read và packages: write trong job. Không truyền .env, JWT hay mật khẩu qua ARG. Các URL Vite là đường dẫn công khai.
4. Xác nhận Packages có frontend, backend, auth-service, mỗi image có cả vX.Y.Z và sha-<40 ký tự>. Đối chiếu digest trong Summary. Push có thể dở dang, chỉ dùng khi đủ cả bộ. Xem [hướng dẫn GHCR](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) và [phát hành Docker image](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images).

## Pull và kiểm tra

Ví dụ Bash, dùng namespace của reqtad/DevOps, thay tag và tên project bằng giá trị đã xác minh. Dùng thư mục triển khai có .env riêng và hai tệp Compose. Với package công khai bỏ bước login. Package riêng dùng tài khoản được cấp quyền và PAT classic tối thiểu read:packages, nhập ẩn. Không ghi token vào script hay bật shell trace.

```bash
read -rp 'GitHub user ' GH_USER
read -rsp 'Token ' GH_PAT
printf '%s' "$GH_PAT" | docker login ghcr.io -u "$GH_USER" --password-stdin
unset GH_PAT
```

```bash
export REGISTRY_PATH=ghcr.io/reqtad/devops
export RELEASE_TAG=v1.2.0
export COMPOSE_PROJECT_NAME=portal_demo
dc() { docker compose -f docker-compose.yml -f compose.ghcr.yml "$@"; }
dc config --quiet && dc config --images
dc pull
# Chỉ chuyển phiên bản sau khi đối chiếu cả ba digest với Summary
for svc in backend auth-service frontend; do
  docker image inspect --format '{{json .RepoDigests}}' "$REGISTRY_PATH/$svc:$RELEASE_TAG"
done
```

Ghi lại bộ đang chạy và sao lưu JSON khi không có người ghi. Đảm bảo cổng loopback trống nếu tạo project mới. [Overlay](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/compose.ghcr.yml) giữ nguyên healthcheck, network, biến runtime và volume. Luôn dùng --no-build để chạy image vừa kéo.

```bash
dc up -d --no-build --pull never --wait --wait-timeout 120
dc ps
dc exec -T frontend nginx -t
curl -fsS http://127.0.0.1:3000/api/health
curl -fsS http://127.0.0.1:3000/auth-api/health
docker logout ghcr.io
```

## Rollback

```mermaid
flowchart TD
  F[Lỗi sau phát hành] --> P[Dừng ghi và sao lưu JSON]
  P --> C{Bản trước đọc được JSON hiện tại?}
  C -->|Có| R[Chọn tag SHA cũ và kiểm tra digest]
  R --> U[Thay ba container cùng project và volume]
  U --> H[Kiểm tra health và đối chiếu dữ liệu]
  C -->|Chưa rõ| T[Thử trên bản sao riêng trước khi quyết định]
```

Giữ nguyên COMPOSE_PROJECT_NAME, .env và volume. Dùng SHA đầy đủ đã lưu, đăng nhập lại nếu cần và kiểm tra digest như trên. Nếu chưa xác minh được dữ liệu hoặc thiếu image, dừng trước khi đổi container.

```bash
export RELEASE_TAG="sha-${PREVIOUS_SHA:?Set previous full SHA}"
dc pull
# Sau khi xác nhận ba digest
dc up -d --no-build --pull never --force-recreate --wait --wait-timeout 120
dc ps
dc exec -T backend sha256sum data/news.json data/pages.json
```

Chạy lại các GET, đối chiếu dữ liệu với bản sao trước chuyển đổi và ghi lại phiên bản, thời gian, nguyên nhân. Rollback image không hoàn tác thay đổi dữ liệu. Không ghi đè volume. Chỉ chạy smoke có ghi tin trên môi trường demo. Đã kiểm tra nội suy ba tên image và config --quiet tại máy. Chưa thử pull hoặc rollback thực.

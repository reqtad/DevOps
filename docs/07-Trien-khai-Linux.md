# 07 · Ubuntu WSL2

Windows chạy `wsl -l -v` để kiểm tra Ubuntu ở phiên bản WSL 2. Ubuntu thực tế là 26.04.1 LTS. Lượt đầu Docker CLI Linux báo chưa bật WSL Integration. Lượt bổ sung đã xác nhận tích hợp hoạt động với binary Linux. Từ Bash trong Ubuntu, scripts/common.sh dùng docker.exe qua cơ chế tương tác với Windows khi `docker --version` thất bại. Đối chiếu `docker info --format '{{.ID}}'` trên Windows và `docker.exe info --format '{{.ID}}'` từ WSL cho cùng kết quả.

## Chạy lại

Dừng bản Windows bằng stop.ps1. Trong Ubuntu, dùng thư mục đã có.

```bash
cd ~/VIMARU_DevOps
uname -r
source scripts/common.sh
"$engine" info --format '{{.OperatingSystem}} {{.ServerVersion}}'
bash scripts/start.sh
bash scripts/test.sh
bash scripts/backup.sh
compose ps
"$engine" stats --no-stream
```

Mở localhost:3000 trong trình duyệt Windows. Đăng nhập bằng cấu hình riêng của bản Ubuntu. Khi chuyển lại, dùng `bash scripts/stop.sh` rồi chạy start.ps1 tại Windows. Hai project dùng chung cổng 3000, có hai volume riêng.

## Xác nhận CLI Linux

Chờ Docker Desktop khởi động xong, kiểm tra Settings → Resources → WSL Integration → Ubuntu. Trước khi chạy kiểm tra đường dẫn và định dạng. Nếu chỉ thấy wrapper trong /mnt/c, chưa thể kết luận CLI Linux hoạt động.

```bash
command -v docker
file -L "$(command -v docker)"
docker context show
docker info --format '{{.OperatingSystem}} {{.ServerVersion}}'
docker compose version
```

Lượt đạt (bản nội bộ) dùng /usr/bin/docker ELF, context default, cùng Docker Desktop 29.6.1. Không build lại, không dùng docker.exe cho Compose. docker.exe chỉ để đối chiếu ID engine. Để tránh ghi vào volume cũ, dừng Windows khi dùng chung cổng 3000, xác nhận không còn container thuộc vimaru_devops và dùng override cho toàn bộ vòng thử sau trong Ubuntu.

```bash
(
  set -euo pipefail
  cd ~/VIMARU_DevOps
  test -z "$(docker compose -p vimaru_devops ps -aq)"
  vol="vimaru_linux_$(date +%s)_news"
  if docker volume inspect "$vol" >/dev/null 2>&1; then exit 1; fi
  override=$(mktemp)
  printf 'volumes:\n  news:\n    name: %s\n' "$vol" > "$override"
  dc() { docker compose -p vimaru_devops -f docker-compose.yml -f "$override" "$@"; }
  dc config --quiet
  trap 'dc down' EXIT
  time dc up -d --no-build --pull never --wait --wait-timeout 90
  dc ps
  dc exec -T frontend nginx -t
  dc exec -T backend sha256sum data/news.json data/pages.json
  for route in / /admin /api/health /auth-api/health /api/news; do
    curl -fsS -o /dev/null -w "$route %{http_code}\\n" "http://127.0.0.1:3000$route"
  done
  dc exec -T auth-service node --input-type=module - --compose-internal < smoke.mjs
  dc exec -T backend sha256sum data/news.json data/pages.json
)
```

Cần có sẵn image của project này. Sau khi thoát, chạy `docker compose -p vmu_devops up -d --no-build --wait` ở thư mục Windows gốc và kiểm tra `docker compose ps`. Lần bổ sung ghi nhận 3,629 s, Nginx và smoke đạt, hai mã băm không đổi.

## Chuẩn bị lần đầu trên một máy khác

Từ Ubuntu, chuyển vào thư mục nguồn trên /mnt. Chỉ tạo thư mục đích khi chưa tồn tại. Có thể clone repo nhóm khi nhánh đã có đủ mã ứng dụng, Compose và script.

```bash
(
  set -euo pipefail
  umask 077
  mkdir "$HOME/VIMARU_DevOps"
  tar --exclude=node_modules --exclude=dist --exclude='.env*' --exclude='*.log' --exclude='*.tmp' --exclude='.npmrc' \
    -cf - backend auth-service frontend docker-compose.yml scripts init.mjs smoke.mjs |
    tar --keep-old-files -C "$HOME/VIMARU_DevOps" -xf -
)
```

start.sh tạo cấu hình trong bản mới. Khi không có Node trên host, script chạy init trong container tạm và chỉ trích xuất ba tệp cấu hình mới. Không ghi đè .env. Log Ubuntu (bản nội bộ) và [bảng so sánh](../BAO_CAO.md) ghi lại cách triển khai.

Từ PR #4, có thể thay cách dùng chung cổng 3000 bằng `export COMPOSE_PROJECT_NAME=portal_review_linux PORTAL_TEST_PORT=13832` trong cùng phiên Bash, với tên mới và cổng trống trước khi chạy các script. test.sh lấy cổng từ frontend của project. Lượt thử Ubuntu WSL2 dùng CLI Linux và cổng 49699. Backup khớp hai JSON mẫu, stop giữ volume.

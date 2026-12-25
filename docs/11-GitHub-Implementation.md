# 11 · Đưa dự án lên GitHub

## Bảo toàn bản thực hành

**Trạng thái ngày 25/12/2026.** Các PR [#1](https://github.com/reqtad/DevOps/pull/1), [#2](https://github.com/reqtad/DevOps/pull/2), [#3](https://github.com/reqtad/DevOps/pull/3) đã merge với 0 review. [PR #4](https://github.com/reqtad/DevOps/pull/4) và [PR #5](https://github.com/reqtad/DevOps/pull/5) được mở độc lập từ 8b951e0. PR tài liệu có thể mở song song, vì không sửa tệp mã nguồn của hai nhánh này. Kiểm tra [PR hiện có](https://github.com/reqtad/DevOps/pulls) trước khi chạy bất kỳ bước nào. Không lặp lại phần đã hoàn thành.

Các lệnh dưới đây là hướng dẫn cho từng giai đoạn. Chỉ thực hiện các bước chưa hoàn tất sau khi nhóm cho phép. Giữ nguyên VMU_DevOps và ~/VIMARU_DevOps. Mở PowerShell trong VMU_DevOps, giữ biến `$src` trong suốt phiên. Mỗi lượt chỉ chép các tệp của PR đó. Không dùng git clean, reset, force push, chép đè toàn thư mục hay git add tổng quát. Chạy thử trong bản clone với cấu hình riêng và tránh trùng cổng 3000.

1. Dùng kho [reqtad/DevOps](https://github.com/reqtad/DevOps) do chủ dự án cung cấp. Không tạo thêm kho. Khi được phép truy cập, kiểm tra nhánh mặc định, lịch sử và quyền của nhóm trước khi chọn bước tiếp theo.
2. Settings → Collaborators hoặc Manage access → Add people. Mời đúng tài khoản, cấp Write cho người cần push/review. Đợi chấp nhận. Dùng Git Credential Manager hoặc `gh auth login` khi được phép, không đưa token vào URL.
3. Kiểm tra tên/email tác giả của chính mình trong cấu hình riêng tư. Chỉ khởi tạo main tối thiểu nếu kho trống. Đặt main làm mặc định, yêu cầu PR và một duyệt độc lập, hủy duyệt cũ khi có thay đổi, giải quyết hội thoại. Bật required check `gate` sau khi workflow đã chạy và tên check xuất hiện, tránh khóa các PR đầu.

```powershell
$src = (Get-Location).Path
$destRepo = Join-Path (Split-Path -Parent $src) 'reqtad-DevOps'
if (Test-Path -LiteralPath $destRepo) { throw 'Thư mục đích đã tồn tại. Kiểm tra bản clone trước khi tiếp tục.' }
git clone https://github.com/reqtad/DevOps.git $destRepo
if ($LASTEXITCODE -ne 0) { throw 'Clone không thành công.' }
Set-Location -LiteralPath $destRepo -ErrorAction Stop
git status --short --branch
git branch --all
git log --all -5 --oneline
function Copy-PortalFiles([string[]]$Paths) {
  foreach ($relative in $Paths) {
    $source = Join-Path $src $relative
    $dest = Join-Path $PWD $relative
    if (Test-Path -LiteralPath $dest) { throw "Already present $relative" }
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
    Copy-Item -LiteralPath $source -Destination $dest -Recurse -ErrorAction Stop
  }
}
```

**Nếu đã có commit**, giữ nguyên lịch sử và nhánh mặc định. Kiểm tra nội dung hiện có với nhóm. Nếu đã có main, tạo nhánh từ main cho các tệp còn thiếu và gửi PR. Nếu nhánh mặc định khác main, thống nhất với nhóm trước khi đổi đích PR hoặc cấu hình workflow. Bỏ qua toàn bộ khối khởi tạo dưới đây.

**Chỉ khi kho trống** và đã được phép tạo commit đầu tiên, chạy tiếp trong cùng phiên PowerShell. Kiểm tra lại nhánh và tag trên origin trước khi tạo README.

```powershell
$refs = git ls-remote --heads --tags origin
if ($LASTEXITCODE -ne 0 -or $refs) { throw 'Không xác nhận được kho trống. Dừng khởi tạo.' }
if ((git branch --show-current) -ne 'main') {
  git switch --orphan main
  if ($LASTEXITCODE -ne 0) { throw 'Không thể tạo main.' }
}
Copy-PortalFiles @('.gitignore','.gitattributes','CONTRIBUTING.md','.github/ISSUE_TEMPLATE','.github/pull_request_template.md')
Set-Content README.md "# VIMARU News Portal — DevOps" -Encoding utf8
git add -- README.md .gitignore .gitattributes CONTRIBUTING.md .github/ISSUE_TEMPLATE/task.md .github/pull_request_template.md
git diff --cached --stat
git commit -m "chore: bootstrap repository and contribution rules"
git push -u origin main
```

Các thành viên còn lại clone sau khi main đã sẵn sàng. Tiếp tục làm việc trong thư mục `reqtad-DevOps`, giữ `VMU_DevOps` làm nguồn đối chiếu.

## Trình tự review

```mermaid
flowchart LR
  M[main tối thiểu] --> A[feature/base-application] --> R[PR được duyệt]
  R --> B[main mới] --> C[Nhánh kế tiếp từ main]
  C --> D[PR hạ tầng hoặc tài liệu] --> E[main sau merge]
```

```mermaid
flowchart TD
  I[Issue] --> F[Nhánh và commit] --> P[PR vào main]
  P --> T[Kiểm thử và review độc lập]
  T -->|Cần sửa| F
  T -->|Đạt và Approve| M[Create a merge commit]
  M --> L[Lưu SHA và liên kết]
```

Với phần có phụ thuộc, tạo nhánh sau khi PR cần thiết đã merge. Các nhóm độc lập có thể cùng xuất phát từ main mới nhất. Chạy đoạn mở nhánh này mỗi lần với tên tương ứng. Sau mỗi `git add`, xem `git status --short`, `git diff --cached --stat`, `git diff --cached --check` và đọc diff riêng tư trong IDE. Dừng nếu có dữ liệu ngoài danh sách. Chạy `git check-ignore -v .env backend/.env auth-service/.env frontend/dist/index.html backend/node_modules/demo backups/demo/news.json docs/evidence/windows.txt`. Các mẫu .env.example phải được Git cho phép.

```powershell
$branch = 'feature/base-application'
git switch main
git pull --ff-only origin main
git switch -c $branch
```

### PR 1 · feature/base-application

Nhập nguồn ba dịch vụ đã rà soát và cấu hình mẫu. Chạy theo hướng dẫn native, npm ci từng thư mục, npm run build ở frontend, `node --env-file=.env smoke.mjs --native` trên bản sao JSON. Đối chiếu tin từ API với giao diện.

```powershell
Copy-PortalFiles @('init.mjs','smoke.mjs','.env.example','backend/data/news.json','backend/data/pages.json','frontend/index.html','frontend/vite.config.js')
foreach ($svc in 'backend','auth-service','frontend') {
  Copy-PortalFiles @("$svc/src","$svc/package.json","$svc/package-lock.json","$svc/.env.example")
}
git add -- backend/src backend/data/news.json backend/data/pages.json backend/package*.json backend/.env.example
git commit -m "feat: import news API and sample data"
git add -- auth-service/src auth-service/package*.json auth-service/.env.example .env.example init.mjs
git commit -m "feat: import JWT service and configuration bootstrap"
git add -- frontend/src frontend/index.html frontend/vite.config.js frontend/package*.json frontend/.env.example
git commit -m "feat: import React portal and admin interface"
git add -- smoke.mjs
git commit -m "test: cover login and protected news operations"
```

### PR 2 · feature/dockerization

Đóng gói hai API, giới hạn build context. Build và chạy từng API, kiểm tra HTTP health, UID và quyền ghi dữ liệu như mục 05. Dockerfile frontend phụ thuộc nginx.conf nên đi cùng PR 3.

```powershell
Copy-PortalFiles @('.dockerignore','backend/Dockerfile','backend/.dockerignore','auth-service/Dockerfile','auth-service/.dockerignore')
git add -- .dockerignore backend/Dockerfile backend/.dockerignore auth-service/Dockerfile auth-service/.dockerignore
git commit -m "build: package both APIs with restricted contexts"
```

### PR 3 · feature/reverse-proxy

Đóng gói Vite/Nginx, nối hai API và volume. Thử frontend độc lập, `docker compose config --quiet`, `docker compose up -d --build --wait`, nginx -t, smoke và kiểm tra tin còn sau tạo lại.

```powershell
Copy-PortalFiles @('frontend/Dockerfile','frontend/.dockerignore','frontend/nginx.conf','docker-compose.yml')
git add -- frontend/Dockerfile frontend/.dockerignore frontend/nginx.conf
git commit -m "build: serve the portal and proxy both APIs"
git add -- docker-compose.yml
git commit -m "build: orchestrate health checks and persistent news"
```

### PR 4 · feature/cross-platform

Đưa script PowerShell/Bash vào repo. Kiểm tra start, test, backup, stop trên từng hệ, ghi rõ CLI và tên volume. Chỉ dùng tệp đích mới cho backup.

```powershell
Copy-PortalFiles @('scripts/start.ps1','scripts/test.ps1','scripts/backup.ps1','scripts/stop.ps1','scripts/common.sh','scripts/start.sh','scripts/test.sh','scripts/backup.sh','scripts/stop.sh')
git add -- scripts/*.ps1
git commit -m "build: automate Windows lifecycle and backup"
git add -- scripts/*.sh
git commit -m "build: support Linux and WSL lifecycle"
```

### PR 5 · feature/ci-cd

Kiểm thử trên Ubuntu, xuất artifact, chuẩn bị quét và phát hành. Chạy actionlint, CI trên PR và kiểm tra không có job đẩy image trên PR. Không tạo release thử.

```powershell
Copy-PortalFiles @('.github/workflows/ci.yml','scripts/ci','.github/workflows/publish.yml','.github/workflows/trivy.yml','compose.ghcr.yml')
git add -- .github/workflows/ci.yml scripts/ci
git commit -m "ci: test Node services and Compose persistence"
git add -- .github/workflows/trivy.yml
git commit -m "ci: scan service images with Trivy"
git add -- .github/workflows/publish.yml compose.ghcr.yml
git commit -m "ci: prepare gated GHCR releases and rollback"
```

Sau ba commit CI ban đầu, Trivy đã phát hiện vấn đề trong image. Hai commit bổ sung của PR #5 cập nhật phụ thuộc và Dockerfile. Nếu đang dựng lại từ bản nguồn mới, cần đối chiếu lịch sử trước. Không lặp lại nếu tệp đã có cùng nội dung.

```powershell
git add -- backend/package-lock.json auth-service/package-lock.json frontend/package.json frontend/package-lock.json
git commit -m "fix(deps): patch API dependencies and upgrade Vite and React Router"
git add -- backend/Dockerfile auth-service/Dockerfile frontend/Dockerfile
git commit -m "build: isolate Node runtime and patch BusyBox in service images"
```

### PR dự kiến · feature/monitoring

Hoãn. Chỉ tạo nhánh khi có yêu cầu triển khai và tiêu chí đo cụ thể. Không tạo commit rỗng hay PR giữ chỗ. Có thể làm tài liệu ngay sau PR 5.

### PR 6 · feature/documentation

Cập nhật hướng dẫn, kết quả cục bộ và phần còn thiếu. Xem trước Markdown/Mermaid, kiểm tra link trong clone. Các link chứng cứ và đề chỉ có ở bản nộp nội bộ. Thay bằng ghi chú nội bộ ở bản công khai, kiểm tra thông tin thành viên trước khi đưa báo cáo lên repo. Chỉ thay README giới thiệu trong clone sạch sau khi đối chiếu.

```powershell
Copy-PortalFiles @('CHECKLIST.md','BAO_CAO.md','PROGRESS.md')
Get-ChildItem -LiteralPath (Join-Path $src 'docs') -File -Filter '*.md' | ForEach-Object { Copy-PortalFiles @("docs/$($_.Name)") }
Copy-Item -LiteralPath (Join-Path $src README.md) -Destination ./README.md
# Duyệt và xử lý link nội bộ trong bản công khai trước khi stage
git add -- README.md docs/*.md
git commit -m "docs: explain deployment and delivery workflows"
git add -- BAO_CAO.md CHECKLIST.md PROGRESS.md
git commit -m "docs: record verified results and remaining evidence"
```

## Nội dung và kết thúc từng PR

Khi được phép, `git push -u origin $branch`. Chọn Compare & pull request vào main. Dùng tiêu đề và đoạn mô tả của từng PR ở trên, kèm mẫu sau và [checklist](../.github/pull_request_template.md).

```text
Liên quan #<issue>. Phạm vi và ảnh hưởng dữ liệu <ghi theo PR>.
Kiểm tra <hệ điều hành, lệnh ở mục tương ứng, kết quả thật, phần chưa chạy>.
Hoàn tác <revert qua PR hoặc dùng bộ image cũ, giữ volume>.
- [ ] Đã soát diff và loại bí mật
- [ ] Có kết quả kiểm thử phù hợp với phạm vi
- [ ] CI đạt hoặc ghi rõ chưa có workflow ở PR đầu
- [ ] Thành viên khác Approve bản mới nhất trước Merge
```

Reviewer kiểm tra Files changed, chạy lại lệnh và gửi Request changes hoặc Approve. Tác giả sửa qua commit mới rồi xin duyệt lại. Người phụ trách kiểm tra SHA đã duyệt, check bắt buộc và thời điểm trước khi merge. Chụp danh sách commit, PR, review, kết quả test, thời điểm merge và main theo [mục 15](15-GitHub-Evidence.md).

## Đối chiếu BTL.zip

Trước đợt chỉnh này 27/39 tệp giống sau chuẩn hóa CRLF, 12 khác. Auth khác .dockerignore, .env.example, app.js, auth.controller.js. Backend khác .env.example, app.js, middleware/auth.js. Frontend khác Dockerfile, index.html, nginx.conf, services/api.js và vite.config.js. ZIP đã có Dockerfile và Nginx. Dùng làm mốc đối chiếu, không dựng lại tiến trình phát triển, không đưa bí mật mặc định trở lại. Giữ nguyên ngày và tác giả thực của từng commit.

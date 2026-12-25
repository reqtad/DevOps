# 03 · Chạy trực tiếp để minh chứng Mốc 0

Dừng stack đang chiếm cổng 3000 bằng script stop của đúng môi trường. Kiểm tra 3000, 4000, 5000 bằng `netstat -ano -p tcp`. Xác minh PID trước khi dừng bất kỳ tiến trình nào.

Bản đã nâng Vite 8 dùng Node 22.12 trở lên trong dòng 22 hoặc Node 24. Kiểm tra bằng `node -v` và `npm.cmd -v`. Windows đã xác nhận Node 22.24.0, npm 10.9.9 trên PATH của tài khoản sau khi cài. Mở lại terminal nếu phiên cũ chưa nhận PATH. Lượt thử ban đầu dùng Node 24.24.0 và npm 11.6.2.

Chỉ chạy `node init.mjs` khi chưa có cả ba tệp .env. Nếu đã có cấu hình, giữ nguyên và kiểm tra khóa trong gốc, backend và auth-service khớp nhau. ADMIN_PASSWORD tại gốc phải khớp auth-service. Frontend không cần tệp .env khi dùng mặc định.

## Terminal 1 · Backend và bản sao dữ liệu

```powershell
$env:DATA_DIR = Join-Path $PWD ("tmp/native-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $env:DATA_DIR -Force
Copy-Item backend/data/*.json -Destination $env:DATA_DIR
Set-Location backend
npm ci
npm start
```

## Terminal 2 · Xác thực

```powershell
Set-Location auth-service
npm ci
npm start
```

## Terminal 3 · Giao diện

```powershell
Set-Location frontend
npm ci
npm run build
npm run dev
```

## Terminal 4 · Kiểm thử từ gốc

```powershell
node --env-file=.env smoke.mjs --native
```

So sánh tiêu đề trên [trang tin](http://localhost:3000/tin-tuc) với [API](http://localhost:4000/api/news). Đăng nhập tại /admin, tạo một tin có tên duy nhất, sửa, tải lại rồi xóa chính tin đó. Chụp theo [mục 10](10-Huong-dan-chup-minh-chung.md). Dùng Ctrl+C trong ba terminal dịch vụ trước khi trở lại Docker.

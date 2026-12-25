# 14 · Kiểm tra bảo mật ngày 25/12/2026

## Tệp và thông tin riêng tư

| Phân loại | Phạm vi |
|---|---|
| Được đề xuất commit | Mã nguồn, package.json, lockfile, .env.example không có giá trị bí mật, Dockerfile, ignore, cấu hình Nginx/Compose, workflow, script và mẫu PR/Issue |
| Cần duyệt trước | backend/data/news.json và pages.json đúng bản mẫu, tài liệu Markdown đã soát thông tin cá nhân và liên kết nội bộ |
| Chỉ lưu local | Mọi .env thật, .npmrc, khóa, chứng thư riêng, node_modules, dist, tmp, backup, logs, reports, ZIP, PDF đề, docs/evidence và thông tin cá nhân chưa được phép chia sẻ |

Bản nguồn VMU_DevOps tách khỏi clone reqtad-DevOps. Git 2.56.0.windows.2 dùng Git Credential Manager. GitHub CLI 2.108.0 đã có trên PATH người dùng. gh auth status xác thực được trong tiến trình dùng phiên Git hiện có. Chưa lưu đăng nhập riêng cho gh. Không hiển thị hoặc ghi token vào tệp.

- Quét sơ bộ 102 tệp ngoài .env, cache, npm tạm, node_modules và dist trước khi sửa. Không thấy hai giá trị bí mật đã tạo hoặc mẫu token phổ biến trong phạm vi này. Lượt cuối rà 167 tệp, gồm cả log, dist và bản thử, không thấy giá trị bí mật đã sinh hoặc mẫu token chỉ định. Kiểm tra 24 đường dẫn bằng pathspec cho kết quả đúng với .gitignore. Đây là kiểm tra theo mẫu, vẫn cần đọc diff và chạy git check-ignore trong clone thật trước khi push.
- Hai JSON backup khớp mẫu. pages.json và chân trang có thông tin liên hệ công khai của trường. Dấu @ trong log native là dòng phiên bản npm. Sáu PNG không thấy mật khẩu hoặc JWT. Ba ảnh home trùng nội dung, dùng log để phân biệt môi trường. Giữ nguyên chứng cứ, chỉ cung cấp bản đã duyệt trong báo cáo nội bộ.
- .dockerignore ở từng service quyết định nội dung context khi build. Dockerfile chép package, mã, hai JSON mẫu hoặc cấu hình Nginx. Thử trong ba container mới không thấy .env tại /app và web root. Chưa quét mọi layer. Không dùng VITE_ cho dữ liệu riêng tư.
- Cấu hình gốc và hai API dùng chung JWT_SECRET, dài ít nhất 64 ký tự trong bản thử. Mật khẩu gốc trùng auth-service. init sinh bằng randomBytes, không ghi đè. Backend chỉ nhận HS256 và vai trò admin, thời hạn mặc định 2h do auth cấp. Nếu lộ khóa, thay khóa và mật khẩu trên các môi trường liên quan, tạo lại container và đăng nhập lại. Không in .env, config đã nội suy hay inspect đầy đủ.

## Phụ thuộc trước khi vá

npm 11.6.2, npm ls --depth=0 trả 0 cả ba. npm audit gồm devDependencies trả 1 cả ba, kết quả tại thời điểm chạy theo từng cây phụ thuộc.

| Service | Trung bình | Cao | Nghiêm trọng | Gói được báo |
|---|---:|---:|---:|---|
| backend | 2 | 1 | 0 | qs, semver, body-parser (cao) |
| auth-service | 2 | 1 | 0 | qs, semver, body-parser (cao) |
| frontend | 3 | 2 | 1 | esbuild, react-router-dom, semver, react-router và source-map-js (cao), vite (nghiêm trọng) |

Hai API dùng Express 4.22.3, cors 2.8.6, dotenv 16.6.1, jsonwebtoken 9.0.3. Giao diện dùng React và React DOM 18.3.1, react-router-dom 6.30.6, plugin React 4.7.0 và Vite 5.4.21. Vite chạy ở bước build/dev. Kết quả audit không xác nhận mức phơi nhiễm của từng image runtime.

Đã thử trên bản sao trước khi thay đổi. Hai API nâng body-parser từ 1.20.8 lên 1.20.9, qs từ 6.16.0 lên 6.16.3 và semver từ 7.8.5 lên 7.8.6. Chỉ thay lockfile. Frontend dùng Vite 8.4.6, plugin React 6.4.0 và react-router-dom 7.18.8. Giữ React và React DOM 18.3.1. Đã kiểm tra engines và peer dependency, thử build trên Node 22.24.0 và kiểm tra Chrome. Không chạy audit fix ép buộc. Tham khảo [npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/), [chuyển sang Vite 8](https://vite.dev/guide/migration) và [React Router 7](https://reactrouter.com/upgrading/v6).

## Kết quả sau khi vá

[Trivy lần đầu](https://github.com/reqtad/DevOps/actions/runs/51784183527) tại bb39b22 báo 40 HIGH và 1 CRITICAL trên mỗi API, 9 HIGH trên frontend. Các số này là phát hiện theo gói trong từng image, có thể trùng CVE. Tách npm khỏi runtime bằng [build nhiều giai đoạn](https://docs.docker.com/build/building/multi-stage/) và cập nhật BusyBox. Trên bản thử, hai API dùng busybox 1.38.0-r13, Nginx dùng 1.37.0-r35.

| Dịch vụ | npm audit cả dev sau vá | Trivy HIGH | Trivy CRITICAL |
|---|---:|---:|---:|
| backend | 0 | 0 | 0 |
| auth-service | 0 | 0 | 0 |
| frontend | 0 | 0 | 0 |

[CI trên push](https://github.com/reqtad/DevOps/actions/runs/51785228437), [CI trên PR](https://github.com/reqtad/DevOps/actions/runs/51785232560) và [Trivy](https://github.com/reqtad/DevOps/actions/runs/51785232694) đều thành công tại [16fea9c](https://github.com/reqtad/DevOps/commit/16fea9ceabe90bb06bdc523a8d1938181889b113). Có ba image được quét và không còn phát hiện HIGH hoặc CRITICAL trong lần quét này. Chưa phát hành image lên GHCR. Trivy quét image chạy thật với scanners=vuln. Kết quả chỉ áp dụng cho thời điểm chạy và phạm vi đã quét. Cần quét lại trước phát hành. npm audit kiểm tra cả công cụ build nằm ngoài image Nginx.

```powershell
foreach ($svc in 'backend','auth-service','frontend') {
  npm.cmd ls --prefix $svc --depth=0
  npm.cmd audit --prefix $svc
}
```

## Container và HTTP

- Hai API chạy user node UID 1000. Nginx có master root và worker nginx. Chưa chuyển toàn bộ frontend sang non-root. Muốn đổi cần thử cổng, healthcheck và quyền ghi PID/cache trước.
- Compose chỉ công bố 127.0.0.1:3000, hai API dùng mạng nội bộ. Kiểm tra `docker compose ps`, `docker compose exec -T frontend ps -o user,comm` và `curl.exe -I http://127.0.0.1:3000/`.
- Đã bổ sung X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy strict-origin-when-cross-origin và Permissions-Policy tắt camera, microphone, geolocation. Xác nhận trên trang chủ Windows và bốn tuyến của stack thử. Chưa bật HTTPS hay HSTS. Cần kiểm thử CSP với tài nguyên giao diện trước khi áp dụng. Xem [OWASP HTTP Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).
- [Trivy](https://github.com/reqtad/DevOps/blob/16fea9ceabe90bb06bdc523a8d1938181889b113/.github/workflows/trivy.yml) dùng matrix ba image trên PR chạm service hoặc workflow quét, hoặc chạy thủ công. Job build tại runner, không push, quét gói OS và ứng dụng, xuất báo cáo riêng trong 7 ngày, trả lỗi khi có HIGH hoặc CRITICAL. Đã chạy và ghim action theo SHA. Lưu artifact theo từng dịch vụ. Xem [Trivy Action](https://github.com/aquasecurity/trivy-action).

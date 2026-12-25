# 05 · Docker, Nginx và Compose

Dùng Linux containers, Compose hỗ trợ --wait và start_interval. Các Dockerfile dùng BuildKit, tách layer phụ thuộc theo lockfile và cache npm. Hai API chạy bằng user node. Backend chép data với chủ sở hữu node. Frontend dùng Vite ở giai đoạn build, đưa dist và cấu hình Nginx vào image phục vụ.

## Chạy riêng khi cổng trống

Sau khi có .env, chạy từng cặp rồi dừng bằng Ctrl+C trước cặp tiếp theo.

```sh
docker build -t portal-news ./backend
docker run --init --rm --env-file backend/.env -p 127.0.0.1:4000:4000 portal-news
docker build -t portal-auth ./auth-service
docker run --init --rm --env-file auth-service/.env -p 127.0.0.1:5000:5000 portal-auth
docker build -t portal-web ./frontend
docker run --rm -p 127.0.0.1:3000:80 portal-web
```

Kiểm tra /api/health tại 4000 và 5000. Khi chạy riêng frontend, kiểm tra HTML /admin bằng curl. Dữ liệu cần đủ hai upstream. Lần thực hành dùng ba tag do Compose build và chạy riêng từng tag bằng docker run.

## Kiểm tra tích hợp

```sh
docker compose config --quiet
docker compose build
docker compose up -d --wait
docker compose ps
docker compose logs --tail 100
docker compose exec -T frontend nginx -t
docker compose exec -T backend sh -c 'id && ls -l /app/data && test -w /app/data/news.json'
node --env-file=.env smoke.mjs
```

Thiếu Node trên host thì dùng script test tương ứng. Compose tạo bridge mặc định. Nginx tra DNS qua 127.0.0.11. Hai API có healthcheck /api/health. Frontend đợi cả hai healthy và tự kiểm tra HTML. try_files trả index.html khi refresh route React. Healthcheck HTML không kiểm chứng được API, vì vậy cần smoke.

Tạo một tin thử, ghi ID và tiêu đề. Chạy `docker compose down` rồi `docker compose up -d --wait`. Đối chiếu ID và tiêu đề, sau đó xóa đúng tin. Volume news gắn vào /app/data. Giữ volume và sao lưu trước các thay đổi dữ liệu. Xem [kết quả](../BAO_CAO.md).

## Thay đổi sau quét image

Ở [PR #5](https://github.com/reqtad/DevOps/pull/5), hai API cài dependency bằng npm ci trong giai đoạn build. Giai đoạn runtime dùng Alpine 3.25, libstdc++, Node 22, dependency production và user node UID 1000. Không cần npm trong container chạy API. Cả hai API và Nginx cập nhật nhóm gói BusyBox. Đã thử cả ba healthcheck, quyền ghi dữ liệu, smoke và tạo lại backend. Xem [kiểm tra bảo mật](14-Security.md).

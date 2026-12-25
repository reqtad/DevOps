# Stage 1: build ứng dụng React (Vite)
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

COPY index.html vite.config.js ./
COPY src ./src
ARG VITE_API_BASE_URL=/api
ARG VITE_AUTH_BASE_URL=/auth-api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_AUTH_BASE_URL=$VITE_AUTH_BASE_URL
RUN npm run build

# Stage 2: serve file tĩnh bằng Nginx
FROM nginx:alpine
RUN apk --no-cache upgrade busybox busybox-binsh ssl_client
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

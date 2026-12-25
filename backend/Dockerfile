FROM node:22-alpine3.25 AS dependencies
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev --no-audit --no-fund

FROM alpine:3.25
RUN apk --no-cache upgrade busybox busybox-binsh ssl_client \
    && apk add --no-cache libstdc++ \
    && addgroup -g 1000 node \
    && adduser -D -u 1000 -G node node
COPY --from=dependencies /usr/local/bin/node /usr/local/bin/node
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY package.json ./
ENV NODE_ENV=production PORT=4000
COPY src ./src
COPY --chown=node:node data ./data
EXPOSE 4000
USER node
CMD ["node","src/app.js"]

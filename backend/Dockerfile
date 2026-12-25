FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev --no-audit --no-fund
ENV NODE_ENV=production PORT=4000
COPY src ./src
COPY --chown=node:node data ./data
EXPOSE 4000
USER node
CMD ["node","src/app.js"]

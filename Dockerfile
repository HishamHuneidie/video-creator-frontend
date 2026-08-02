# syntax=docker/dockerfile:1.7
ARG NODE_IMAGE=node:24.15.0-bookworm-slim
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.29.4-alpine

FROM ${NODE_IMAGE} AS dependencies
WORKDIR /app
COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts && npm cache clean --force

FROM dependencies AS development
ENV NODE_ENV=development
COPY --chown=node:node . .
USER node
EXPOSE 4200
CMD ["npm", "start"]

FROM dependencies AS build
COPY . .
RUN npm run build:production

FROM ${NGINX_IMAGE} AS production
LABEL org.opencontainers.image.title="video-ai-web" \
      org.opencontainers.image.description="Video AI Factory Angular SPA" \
      org.opencontainers.image.version="0.1.0"
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 docker/40-runtime-config.sh /docker-entrypoint.d/40-runtime-config.sh
COPY --from=build --chown=101:101 /app/dist/video-ai-web/browser /usr/share/nginx/html
USER 101
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=5 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/health"]

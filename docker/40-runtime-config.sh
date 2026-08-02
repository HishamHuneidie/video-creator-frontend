#!/bin/sh
set -eu

api_base_url=${API_BASE_URL:-http://localhost:3000/api/v1}
runtime_environment=${RUNTIME_ENVIRONMENT:-local}

case "$api_base_url$runtime_environment" in
  *'"'*|*'\'*)
    printf 'runtime configuration contains unsupported characters\n' >&2
    exit 1
    ;;
esac

mkdir -p /usr/share/nginx/html/config
printf '{"apiBaseUrl":"%s","environment":"%s"}\n' "$api_base_url" "$runtime_environment" \
  > /usr/share/nginx/html/config/runtime-config.json

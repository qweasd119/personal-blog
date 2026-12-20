#!/bin/sh
# 启动本地博客（默认 3000 端口）
cd "$(dirname "$0")"
PORT=${PORT:-3000} exec node server.js

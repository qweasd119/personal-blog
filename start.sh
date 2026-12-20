#!/bin/sh
# 启动本地博客（默认 3000 端口）
cd "$(dirname "$0")" || exit 1

# 有些终端里 PATH 很精简，这里多找几个 node 的常见位置
find_node() {
  if command -v node >/dev/null 2>&1; then command -v node; return 0; fi
  for p in /usr/local/bin/node /usr/bin/node /opt/node/bin/node \
           "${PREFIX:-/nonexistent}/bin/node" \
           /data/data/com.termux/files/usr/bin/node \
           "$HOME"/.nvm/versions/node/*/bin/node; do
    [ -x "$p" ] && { echo "$p"; return 0; }
  done
  return 1
}

NODE_BIN=$(find_node)
if [ -z "$NODE_BIN" ]; then
  echo "未找到 node，请先安装 Node.js 18 或更高版本："
  echo "  Ubuntu/Debian: sudo apt-get install -y nodejs"
  echo "  Termux:        pkg install nodejs"
  echo "  官网下载:      https://nodejs.org/"
  exit 1
fi

echo "使用 Node: $($NODE_BIN -v)"
PORT=${PORT:-3000} exec "$NODE_BIN" server.js

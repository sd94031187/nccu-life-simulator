#!/bin/zsh
cd "$(dirname "$0")"
export PATH="$PWD/.node/bin:$PATH"

echo "=========================================="
echo "  🎓 正在啟動《政大人的一生》本機遊戲伺服器"
echo "  啟動完成後請打開瀏覽器：http://localhost:3000"
echo "  按 Ctrl + C 可關閉伺服器"
echo "=========================================="

(sleep 2 && open "http://localhost:3000") &
npm run dev

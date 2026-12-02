#!/usr/bin/env bash
# КОД//КВЕСТ — локальный запуск
cd "$(dirname "$0")"
PORT="${PORT:-8000}"
echo "КОД//КВЕСТ запускается на http://localhost:$PORT"
echo "Откройте эту ссылку в браузере. Ctrl+C — остановить."
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  python -m http.server "$PORT"
else
  echo "Не найден Python. Установите Python 3 или используйте любой статический сервер."
  exit 1
fi

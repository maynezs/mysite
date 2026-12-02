@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=8000
echo КОД//КВЕСТ запускается на http://localhost:%PORT%
echo Откройте эту ссылку в браузере.
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT%
) else (
  where py >nul 2>nul
  if %errorlevel%==0 (
    py -m http.server %PORT%
  ) else (
    echo Не найден Python. Установите Python 3 с python.org или используйте любой статический сервер.
    pause
  )
)

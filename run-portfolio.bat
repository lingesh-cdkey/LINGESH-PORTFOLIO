@echo off
cd /d "%~dp0"
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo Portfolio is already running at http://localhost:8080
  start http://localhost:8080
  echo.
  echo If you want to restart it, close the terminal that is running it or use restart-portfolio.bat.
  pause
  exit /b 0
)

if not exist node_modules (
  echo Installing dependencies...
  C:\Progra~1\nodejs\npm.cmd install
)
echo Starting Lingesh portfolio on http://localhost:8080
echo.
C:\Progra~1\nodejs\npm.cmd run dev
pause

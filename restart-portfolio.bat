@echo off
cd /d "%~dp0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do (
  echo Stopping old portfolio server process %%a...
  taskkill /PID %%a /F >nul 2>nul
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":24678" ^| findstr "LISTENING"') do (
  echo Stopping old Vite websocket process %%a...
  taskkill /PID %%a /F >nul 2>nul
)
echo Starting Lingesh portfolio on http://localhost:8080
echo.
C:\Progra~1\nodejs\npm.cmd run dev
pause

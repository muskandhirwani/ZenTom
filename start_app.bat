@echo off
cd /d "%~dp0"
echo ==========================================
echo       Starting ZenTom (2026 Edition)
echo ==========================================

echo [1/3] Checking environment...
set PATH=%PATH%;C:\Program Files\nodejs
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH.
    pause
    exit /b
)

echo [2/3] Starting Backend Server...
start "ZenTom Backend" cmd /k "npm run server"

echo [3/3] Starting Frontend...
start "ZenTom Frontend" cmd /k "npm run dev"

echo.
echo Success! The app should open in your browser shortly.
echo If it doesn't, navigate to: http://localhost:5173
echo.
pause

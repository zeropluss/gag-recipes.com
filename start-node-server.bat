@echo off
echo 🍪 GAG Recipes Node.js Server Launcher
echo =====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org
    echo.
    echo Trying Python server instead...
    echo.
    call start-server.bat
    exit /b
)

echo ✅ Node.js found
echo 🚀 Starting GAG Recipes server...
echo.
echo 📱 The website will open automatically in your browser
echo 🔗 Manual URL: http://localhost:8000
echo 🛑 Press Ctrl+C to stop the server
echo.

REM Start the Node.js server
node server.js

pause
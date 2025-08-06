@echo off
echo 🍪 GAG Recipes Local Server Launcher
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python from https://python.org
    pause
    exit /b 1
)

echo ✅ Python found
echo 🚀 Starting GAG Recipes server...
echo.
echo 📱 The website will open automatically in your browser
echo 🔗 Manual URL: http://localhost:8000
echo 🛑 Press Ctrl+C to stop the server
echo.

REM Start the Python server
python server.py

pause
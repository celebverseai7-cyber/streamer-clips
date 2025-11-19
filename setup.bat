@echo off
REM Installation script for Streamer Clips

echo.
echo ====================================
echo   Streamer Clips - Setup Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install it first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Python is not installed. AI features may not work.
)

REM Check if FFmpeg is installed
ffmpeg -version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] FFmpeg is not installed. Install it for video processing.
    echo Download from: https://ffmpeg.org/download.html
)

echo [✓] Checking dependencies...

REM Install backend
echo.
echo [1/3] Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)

cd ..

REM Install frontend
echo.
echo [2/3] Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

REM Install Python dependencies
echo.
echo [3/3] Installing Python dependencies...
pip install -r backend/requirements.txt >nul 2>&1

echo.
echo ====================================
echo   Setup Complete!
echo ====================================
echo.
echo To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm start
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then open http://localhost:3000
echo.
pause

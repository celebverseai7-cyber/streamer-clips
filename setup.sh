#!/bin/bash

# Installation script for Streamer Clips (Mac/Linux)

echo ""
echo "===================================="
echo "  Streamer Clips - Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed. Please install it first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "[WARNING] Python3 is not installed. AI features may not work."
fi

# Check if FFmpeg is installed
if ! command -v ffmpeg &> /dev/null; then
    echo "[WARNING] FFmpeg is not installed. Install it for video processing."
    echo "For Mac: brew install ffmpeg"
    echo "For Linux: sudo apt-get install ffmpeg"
fi

echo "[✓] Checking dependencies..."

# Install backend
echo ""
echo "[1/3] Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install backend dependencies"
    exit 1
fi

cd ..

# Install frontend
echo ""
echo "[2/3] Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install frontend dependencies"
    exit 1
fi

cd ..

# Install Python dependencies
echo ""
echo "[3/3] Installing Python dependencies..."
pip3 install -r backend/requirements.txt

echo ""
echo "===================================="
echo "  Setup Complete!"
echo "===================================="
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm start"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then open http://localhost:3000"
echo ""

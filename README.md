# 🎬 Streamer Clips - AI Highlight Generator

A powerful web application that automatically extracts epic highlight clips from YouTube streams using AI-powered clutch moment detection.

## Features

✨ **AI-Powered Clutch Detection** - Uses motion analysis and optical flow to detect high-action moments  
📹 **YouTube Integration** - Direct stream URL input  
⚡ **Fast Processing** - Generates 30-60 second clips automatically  
📥 **Easy Download** - One-click clip download  
🎨 **Beautiful UI** - Modern React interface with smooth animations  
📊 **Clip Management** - View, manage, and delete generated clips  

## Project Structure

```
streamer-clips/
├── frontend/                 # React web application
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── styles/           # CSS stylesheets
│   │   ├── App.js            # Main app component
│   │   └── index.js          # Entry point
│   ├── public/               # Static files
│   └── package.json
├── backend/                  # Node.js Express API
│   ├── controllers/          # Request handlers
│   ├── routes/               # API routes
│   ├── services/             # Business logic
│   ├── ai_models/            # Python ML scripts
│   ├── uploads/              # Generated clips storage
│   ├── server.js             # Express server
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8+) - [Download](https://www.python.org/)
- **FFmpeg** - [Download](https://ffmpeg.org/download.html)
- **yt-dlp** - For YouTube video downloading

### Installation Steps

#### 1. Install FFmpeg

**Windows (with Chocolatey):**
```powershell
choco install ffmpeg
```

**Windows (Manual):**
- Download from https://ffmpeg.org/download.html
- Extract and add to PATH

**Mac:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install ffmpeg
```

#### 2. Install yt-dlp

```bash
pip install yt-dlp
```

#### 3. Install Python Dependencies

```bash
pip install opencv-python numpy opencv-contrib-python
```

## Setup Instructions

### Backend Setup

1. **Navigate to backend directory:**
```powershell
cd backend
```

2. **Install dependencies:**
```powershell
npm install
```

3. **Create uploads directory (if not exists):**
```powershell
New-Item -ItemType Directory -Force -Path uploads
```

4. **Start the backend server:**
```powershell
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Open new terminal, navigate to frontend directory:**
```powershell
cd frontend
```

2. **Install dependencies:**
```powershell
npm install
```

3. **Create .env file:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start the frontend:**
```powershell
npm start
```

Frontend will run on `http://localhost:3000`

## How to Use

1. **Open the application** - Navigate to `http://localhost:3000`
2. **Paste YouTube URL** - Paste your YouTube stream URL in the input field
3. **Generate Clip** - Click "Generate Clip" and wait for processing
4. **Download** - Once generated, download your highlight clip
5. **Manage Clips** - View all your clips and delete as needed

## API Endpoints

### Analyze Stream
```
POST /api/clips/analyze
Body: { "youtubeUrl": "https://youtube.com/..." }
Response: { "success": true, "clipId": "...", "downloadUrl": "..." }
```

### Get All Clips
```
GET /api/clips/list
Response: { "clips": [...] }
```

### Download Clip
```
GET /api/clips/download/:clipId
```

### Delete Clip
```
DELETE /api/clips/:clipId
```

## AI Model Details

The application uses **Optical Flow Analysis** for clutch detection:

1. **Frame Extraction** - Extracts frames at 2 FPS
2. **Motion Analysis** - Calculates optical flow between frames
3. **Peak Detection** - Identifies high-motion regions
4. **Moment Selection** - Selects top clutch moments
5. **Clip Generation** - Creates 30-60 second clips

### For Production: Advanced ML Models

For better accuracy, consider integrating:
- **YOLO v8** - Object detection for player/item movements
- **MediaPipe Pose** - Skeleton tracking for intense gestures
- **ResNet-based Models** - Action recognition
- **Custom Fine-tuned Models** - Gaming-specific clutch detection

## Configuration

### Backend (.env)
```
PORT=5000
NODE_ENV=development
FFMPEG_PATH=ffmpeg
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### FFmpeg not found
- Ensure FFmpeg is installed and in PATH
- Run `ffmpeg -version` to verify

### YouTube download fails
- Check internet connection
- Verify yt-dlp is installed: `yt-dlp --version`
- YouTube URL might be invalid

### Python script not working
- Ensure Python dependencies installed: `pip install -r requirements.txt`
- Check Python version: `python --version` (should be 3.8+)

### No clips generated
- Check backend logs for errors
- Ensure uploads directory exists and is writable
- Try with different YouTube URL

## Performance Optimization

- **Video Caching** - Download videos only once
- **Async Processing** - Use message queues (Redis, RabbitMQ)
- **GPU Acceleration** - Use CUDA for ML models
- **Clip Quality** - Adjust FFmpeg settings for speed/quality tradeoff

## Future Enhancements

- 🔐 User authentication and clip history
- 📊 Advanced analytics dashboard
- 🎯 Custom clip duration settings
- 🤖 Multiple AI model selection
- ☁️ Cloud deployment (AWS, Google Cloud)
- 🔄 Batch processing multiple streams
- 📱 Mobile app (React Native)
- 💾 Database integration (MongoDB, PostgreSQL)

## License

MIT License - Feel free to use for personal and commercial projects

## Support

For issues and questions:
- Check the troubleshooting section
- Review backend logs
- Test endpoints with curl or Postman
- Verify all prerequisites are installed

---

Built with ❤️ for streamers everywhere!

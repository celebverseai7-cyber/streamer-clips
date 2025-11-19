# QUICK START GUIDE - Streamer Clips

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Prerequisites

**Windows:**
```powershell
# Install Chocolatey first (run as admin)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Then install dependencies
choco install nodejs ffmpeg python -y
pip install yt-dlp opencv-python numpy
```

**Mac:**
```bash
brew install node ffmpeg python3
pip3 install yt-dlp opencv-python numpy
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install nodejs ffmpeg python3-pip -y
pip3 install yt-dlp opencv-python numpy
```

### Step 2: Run Setup Script

**Windows:**
```powershell
cd streamer-clips
.\setup.bat
```

**Mac/Linux:**
```bash
cd streamer-clips
bash setup.sh
```

### Step 3: Start Servers

**Terminal 1 - Backend:**
```powershell
cd backend
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```

### Step 4: Open in Browser
```
http://localhost:3000
```

---

## 🐳 Docker Setup

If you have Docker installed:

```powershell
# Build and run
docker-compose up --build

# Visit http://localhost:3000
```

---

## 🎯 How It Works

1. **Input** → Paste YouTube stream URL
2. **Download** → Backend downloads video using yt-dlp
3. **Analyze** → Python AI detects high-action moments using optical flow
4. **Extract** → FFmpeg creates 30-60 second clip
5. **Download** → Download your highlight clip

---

## 🔧 Troubleshooting

### Backend won't start
```powershell
# Make sure port 5000 is free
netstat -ano | findstr :5000

# If port is in use, kill the process
taskkill /PID <PID> /F
```

### Frontend won't start
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -r frontend/node_modules
cd frontend
npm install
npm start
```

### FFmpeg not found
```powershell
# Verify installation
ffmpeg -version

# If not working, add to PATH or specify in backend/.env
# FFMPEG_PATH=C:\path\to\ffmpeg.exe
```

### YouTube download fails
```powershell
# Update yt-dlp
pip install --upgrade yt-dlp

# Test download
yt-dlp "YOUTUBE_URL" -o "test.mp4"
```

---

## 📊 Performance Tips

- **Use latest FFmpeg** for best performance
- **Process shorter videos** (under 1 hour)
- **Allocate 4GB+ RAM** for ML processing
- **SSD storage** for faster video I/O

---

## 🚀 Deployment

### Deploy to Heroku

```bash
heroku login
heroku create your-app-name
git push heroku main
heroku open
```

### Deploy to AWS

- Build Docker image
- Push to ECR
- Deploy with ECS or Elastic Beanstalk

### Deploy to Railway/Render

```bash
# Connect GitHub repo and auto-deploy
```

---

## 📝 API Testing

Test API endpoints with curl:

```powershell
# Analyze stream
curl -X POST http://localhost:5000/api/clips/analyze `
  -H "Content-Type: application/json" `
  -d '{\"youtubeUrl\": \"https://youtube.com/...\"}'

# Get clips list
curl http://localhost:5000/api/clips/list

# Download clip
curl http://localhost:5000/api/clips/download/CLIP_ID -o clip.mp4
```

---

## 🎓 Advanced Configuration

### Using GPU for AI (CUDA)

```python
# In ai_models/detect_clutch.py
import torch
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
```

### Multi-Model Detection

Implement multiple detectors:
- Optical Flow (current)
- YOLO object detection
- MediaPipe pose tracking
- Custom classifier

### Webhook Integration

Add webhooks when clips are ready:

```javascript
// In clipController.js
await notifyWebhook(clipId, downloadUrl);
```

---

## 📞 Support

For issues:
1. Check logs: `backend/` or browser console
2. Verify all prerequisites installed
3. Test individual components
4. Open an issue with error details

---

Happy clip making! 🎬✨

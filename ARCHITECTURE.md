# Architecture & Technical Deep Dive

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                              │
│                    (http://localhost:3000)                       │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │           REACT FRONTEND (React 18)                        │ │
│  │  ├─ ClipUploader: YouTube URL input form                   │ │
│  │  ├─ ClipsList: View & manage generated clips              │ │
│  │  └─ API Client: Axios for HTTP requests                  │ │
│  └────────────────────────────────────────────────────────────┘ │
└────────────────────────────┬──────────────────────────────────────┘
                             │ HTTP REST API
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS BACKEND (Node.js)                     │
│                  (http://localhost:5000/api)                     │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Routes:  /clips/analyze  →  clipController               │ │
│  │           /clips/list     →  getClips()                   │ │
│  │           /clips/download →  downloadClip()               │ │
│  │           /clips/:id      →  deleteClip()                 │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Controllers:                                               │ │
│  │  ├─ analyzeStream(): Orchestrates entire flow             │ │
│  │  ├─ getClips(): Returns clip metadata                     │ │
│  │  ├─ downloadClip(): Serves clip file                      │ │
│  │  └─ deleteClip(): Removes clip                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Services:                                                  │ │
│  │  ├─ videoService.js:                                      │ │
│  │  │  ├─ downloadYouTubeVideo(): Uses yt-dlp               │ │
│  │  │  ├─ generateClip(): FFmpeg video cutting              │ │
│  │  │  ├─ extractFrames(): Frame extraction                 │ │
│  │  │  └─ getVideoDuration(): Metadata                      │ │
│  │  │                                                         │ │
│  │  └─ aiService.js:                                         │ │
│  │     ├─ detectClutchMoments(): ML inference               │ │
│  │     └─ generateFallbackClutchMoments(): Fallback         │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────┬────────────────────┘
                       │                      │
       ┌───────────────▼──────┐    ┌──────────▼────────────────┐
       │   EXTERNAL TOOLS     │    │  PYTHON AI MODELS         │
       │                      │    │                           │
       ├─ yt-dlp: Download   │    ├─ detect_clutch.py:       │
       │   YouTube videos    │    │  ├─ Optical Flow          │
       │                      │    │  ├─ Motion Analysis       │
       ├─ FFmpeg: Video      │    │  └─ Peak Detection        │
       │   processing        │    │                           │
       │   (cut, convert)    │    └────────────────────────────┘
       │                      │
       └──────────────────────┘
                       │
       ┌───────────────▼────────────────┐
       │   FILE SYSTEM (uploads/)       │
       │                                │
       ├─ video_<id>.mp4               │
       ├─ frames_<id>/                 │
       └─ clip_<id>.mp4                │
       └────────────────────────────────┘
```

## Data Flow

### 1. Clip Generation Flow

```
User Input (YouTube URL)
         │
         ▼
   [Frontend]
   POST /api/clips/analyze
         │
         ▼
   [Backend Controller]
   analyzeStream()
         │
    ┌────┴────┐
    │          │
    ▼          ▼
[Video Service]  [AI Service]
    │              │
    │ 1. Download  │ 3. Detect
    │ YouTube      │ Clutch
    │ video        │ Moments
    │              │
    ├──────┬───────┤
    │      │       │
    │   4. Generate Clip
    │   (FFmpeg)
    │      │
    ▼      ▼
  Clip File (MP4)
         │
    ┌────┴────────┐
    │             │
    ▼             ▼
  Storage    Response
  (uploads/) to Client
         │
    ┌────┴────────┐
    │             │
    ▼             ▼
  Download  Display in UI
  by User
```

### 2. Clutch Detection Process

```
Video File (MP4)
    │
    ▼
Extract Frames (2 FPS)
    │
    ▼
frames/frame_0001.jpg
frames/frame_0002.jpg
...
frames/frame_NNNN.jpg
    │
    ▼
[Python Script: detect_clutch.py]
    │
    ├─ For each consecutive frame pair:
    │  ├─ Compute Optical Flow
    │  ├─ Calculate Motion Magnitude
    │  ├─ Store intensity value
    │
    ├─ Analyze Motion History:
    │  ├─ Calculate mean & std-dev
    │  ├─ Find peaks above threshold
    │  ├─ Identify continuous regions
    │
    └─ Output Clutch Moments:
       ├─ startTime: X seconds
       ├─ endTime: Y seconds
       ├─ duration: 45 seconds
       ├─ intensity: 0-1 score
       └─ confidence: 0-1 score
    │
    ▼
JSON Array of Moments
    │
    ▼
Generate 30-60s Clip
    │
    ▼
Final MP4 Clip
```

## Technology Stack

### Frontend
- **React 18.2** - UI library
- **Axios 1.4** - HTTP client
- **React Router** - Navigation
- **Lucide React** - Icons
- **React Toastify** - Notifications
- **CSS3** - Styling with gradients & animations

### Backend
- **Express 4.18** - Web framework
- **Node.js 18+** - Runtime
- **FFmpeg** - Video processing
- **yt-dlp** - YouTube downloader
- **Python 3.8+** - AI/ML scripts

### AI/ML
- **OpenCV (cv2)** - Computer vision
- **NumPy** - Numerical computing
- **Optical Flow** - Motion detection

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Orchestration
- **Nodemon** - Development auto-reload

## Key Algorithms

### Optical Flow (Motion Detection)

```python
# Frame-by-frame motion calculation
for frame_t in video_frames:
    frame_t_plus_1 = next_frame()
    
    # Calculate optical flow
    flow = cv2.calcOpticalFlowFarneback(
        frame_t, frame_t_plus_1,
        pyr_scale=0.5,
        levels=3,
        winsize=15,
        iterations=3,
        poly_n=5,
        poly_sigma=1.2
    )
    
    # Get magnitude (speed) of motion
    magnitude = sqrt(flow[x]^2 + flow[y]^2)
    
    # Store intensity
    intensities.append(mean(magnitude))

# Find peaks
threshold = mean(intensities) + std_dev(intensities) * sensitivity
clutch_moments = find_peaks_above(threshold)
```

### Peak Detection

```python
# Identify high-motion regions
above_threshold = intensities > threshold

in_clutch = False
for i, is_high in enumerate(above_threshold):
    if is_high and not in_clutch:
        clutch_start = i  # Start of clutch moment
        in_clutch = True
    elif not is_high and in_clutch:
        clutch_end = i    # End of clutch moment
        clutch_moments.append({
            'start': clutch_start / fps,
            'end': clutch_end / fps,
            'intensity': mean(intensities[clutch_start:clutch_end])
        })
        in_clutch = False
```

## Performance Metrics

| Operation | Time | Resource |
|-----------|------|----------|
| Download Video | 30-120s | Network I/O |
| Extract Frames (2 FPS) | 10-30s | CPU + Disk I/O |
| Detect Clutch Moments | 20-60s | CPU + RAM |
| Generate Clip (FFmpeg) | 5-15s | CPU + Disk I/O |
| **Total Average** | **65-225s** | **Multi-core CPU** |

## Scalability Improvements

### Current (Single-threaded)
- Sequential processing
- Single server instance
- In-memory clip storage

### Recommended (Production)

1. **Message Queue** (Redis/RabbitMQ)
   - Queue video processing jobs
   - Distribute across workers

2. **Cloud Storage** (S3/GCS)
   - Store clips in cloud
   - Scale horizontally

3. **Database** (MongoDB/PostgreSQL)
   - Persistent clip metadata
   - User management

4. **Load Balancer** (Nginx)
   - Distribute frontend requests
   - Sticky sessions for uploads

5. **Worker Processes**
   - Separate video processing
   - GPU-accelerated AI
   - Parallel clip generation

### Example Production Architecture

```
┌─────────────────────────────────────┐
│     Nginx Load Balancer             │
└────────┬─────────────┬──────────────┘
         │             │
    ┌────▼──┐     ┌────▼──┐
    │Node 1 │     │Node 2 │    (Frontend)
    └────┬──┘     └────┬──┘
         │             │
         └────┬────────┘
              │
         ┌────▼──────────┐
         │ Redis Queue   │
         └────┬──────────┘
              │
    ┌─────────┼─────────┐
    │         │         │
┌───▼──┐  ┌──▼──┐  ┌──▼──┐
│Work 1│  │Work 2│  │Work 3│  (Video Processing)
└──────┘  └──────┘  └──────┘
    │         │         │
    └─────────┼─────────┘
              │
         ┌────▼──────────┐
         │  S3/GCS       │  (Cloud Storage)
         │  MongoDB      │  (Database)
         └───────────────┘
```

## Error Handling

```
1. Validation Layer
   ├─ URL validation
   ├─ Video format check
   └─ File size validation

2. Download Layer
   ├─ Network error retry
   ├─ Timeout handling
   └─ Fallback CDN

3. Processing Layer
   ├─ FFmpeg error handling
   ├─ Python script exceptions
   └─ Resource limits

4. Storage Layer
   ├─ Disk space check
   ├─ Permission errors
   └─ Cleanup on failure

5. Response Layer
   ├─ Graceful error messages
   ├─ User-friendly notifications
   └─ Detailed logging
```

## Security Considerations

1. **Input Validation**
   - Verify YouTube URL format
   - Limit URL length
   - Check for malicious URLs

2. **File Operations**
   - Sanitize filenames
   - Restrict directory access
   - Clean up temp files

3. **Resource Limits**
   - Timeout on long videos
   - Memory limits
   - Disk space quotas

4. **API Security**
   - Rate limiting
   - CORS configuration
   - Input sanitization

## Future Enhancements

### ML Model Improvements
- [ ] Train on gaming clips dataset
- [ ] Multi-model ensemble
- [ ] Real-time stream processing
- [ ] YOLO for object detection
- [ ] MediaPipe for pose analysis

### Feature Additions
- [ ] User authentication
- [ ] Clip library/history
- [ ] Batch processing
- [ ] Custom clip duration
- [ ] Audio extraction
- [ ] Watermarking

### Infrastructure
- [ ] Auto-scaling workers
- [ ] CDN integration
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] API documentation (Swagger)

---

**Built for maximum performance and scalability!**

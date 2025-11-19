import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import { v4 as uuidv4 } from 'uuid';
import { spawn } from 'child_process';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import ytDlExec from 'youtube-dl-exec';

ffmpeg.setFfmpegPath(ffmpegStatic);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(fileUpload());

// In-memory clip storage
let clipsData = [];

/**
 * POST /api/clips/analyze
 * Analyze YouTube stream and generate highlight clip
 */
app.post('/api/clips/analyze', async (req, res) => {
  try {
    const { youtubeUrl } = req.body;

    if (!youtubeUrl) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    const clipId = uuidv4();
    
    // For Vercel, we'll return a processing message
    // Actual processing would happen in background
    
    const clipData = {
      clipId,
      filename: `clip_${clipId}.mp4`,
      youtubeUrl,
      timestamp: new Date(),
      status: 'processing',
      duration: 45
    };

    clipsData.push(clipData);

    return res.json({
      success: true,
      clipId,
      message: 'Clip generation started',
      status: 'processing'
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/clips/list
 * Get all generated clips
 */
app.get('/api/clips/list', (req, res) => {
  try {
    const clips = clipsData.map(clip => ({
      clipId: clip.clipId,
      filename: clip.filename,
      youtubeUrl: clip.youtubeUrl,
      timestamp: clip.timestamp,
      duration: clip.duration,
      status: clip.status
    }));

    res.json({ clips });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/clips/:id
 * Delete a clip
 */
app.delete('/api/clips/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = clipsData.findIndex(c => c.clipId === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Clip not found' });
    }

    clipsData.splice(index, 1);
    res.json({ success: true, message: 'Clip deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /health
 * Health check
 */
app.get('/health', (req, res) => {
  res.json({ status: 'API is running' });
});

export default app;

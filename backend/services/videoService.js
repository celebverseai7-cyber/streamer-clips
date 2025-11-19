const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');

// Set ffmpeg path
ffmpeg.setFfmpegPath(ffmpegStatic);

const UPLOADS_DIR = path.join(__dirname, '../uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

/**
 * Download YouTube video using yt-dlp (requires yt-dlp to be installed)
 */
exports.downloadYouTubeVideo = async (youtubeUrl, clipId) => {
  return new Promise((resolve, reject) => {
    try {
      const outputPath = path.join(UPLOADS_DIR, `video_${clipId}.mp4`);
      
      // Using youtube-dl-exec for downloading
      const ytDlExec = require('youtube-dl-exec');
      
      ytDlExec(youtubeUrl, {
        output: outputPath,
        format: 'best[ext=mp4]',
      })
        .then(() => {
          console.log(`Downloaded video to: ${outputPath}`);
          resolve(outputPath);
        })
        .catch((err) => {
          reject(new Error(`Failed to download video: ${err.message}`));
        });
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Generate a 30-60 second clip from the video at specified timestamp
 */
exports.generateClip = (videoPath, clipId, clutchMoment) => {
  return new Promise((resolve, reject) => {
    try {
      const startTime = Math.max(0, clutchMoment.startTime - 5); // Start 5 seconds before
      const duration = clutchMoment.duration || 45; // Default 45 seconds
      const outputPath = path.join(UPLOADS_DIR, `clip_${clipId}.mp4`);

      ffmpeg(videoPath)
        .setStartTime(startTime)
        .duration(duration)
        .videoCodec('libx264')
        .audioCodec('aac')
        .outputOptions([
          '-preset fast',
          '-crf 23',
          '-maxrate 5000k',
          '-bufsize 10000k'
        ])
        .on('end', () => {
          console.log(`Generated clip: ${outputPath}`);
          resolve(outputPath);
        })
        .on('error', (err) => {
          reject(new Error(`FFmpeg error: ${err.message}`));
        })
        .save(outputPath);
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Extract frames from video for AI analysis
 */
exports.extractFrames = (videoPath, outputDir, fps = 2) => {
  return new Promise((resolve, reject) => {
    try {
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      ffmpeg(videoPath)
        .fps(fps)
        .on('end', () => {
          console.log(`Extracted frames to: ${outputDir}`);
          resolve(outputDir);
        })
        .on('error', (err) => {
          reject(new Error(`Frame extraction error: ${err.message}`));
        })
        .save(path.join(outputDir, 'frame_%04d.jpg'));
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Get video duration in seconds
 */
exports.getVideoDuration = (videoPath) => {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(videoPath, (err, metadata) => {
      if (err) {
        reject(err);
      } else {
        resolve(metadata.format.duration);
      }
    });
  });
};

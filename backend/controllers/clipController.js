const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');
const videoService = require('../services/videoService');
const aiService = require('../services/aiService');

// Store clips metadata in memory (use database in production)
let clipsData = [];

exports.analyzeStream = async (req, res) => {
  try {
    const { youtubeUrl } = req.body;

    if (!youtubeUrl) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    const clipId = uuidv4();
    
    // Download video from YouTube
    console.log('Downloading video from YouTube...');
    const videoPath = await videoService.downloadYouTubeVideo(youtubeUrl, clipId);
    
    // Analyze video for clutch moments
    console.log('Analyzing video for clutch moments...');
    const clutchMoments = await aiService.detectClutchMoments(videoPath);
    
    if (!clutchMoments || clutchMoments.length === 0) {
      return res.status(400).json({ 
        error: 'No clutch moments detected in the stream' 
      });
    }

    // Generate clip from the best clutch moment
    console.log('Generating highlight clip...');
    const clipPath = await videoService.generateClip(
      videoPath, 
      clipId, 
      clutchMoments[0]
    );

    const clipData = {
      clipId,
      filename: `clip_${clipId}.mp4`,
      filepath: clipPath,
      youtubeUrl,
      timestamp: new Date(),
      clutchMoments,
      duration: clutchMoments[0].duration
    };

    clipsData.push(clipData);

    res.json({
      success: true,
      clipId,
      message: 'Clip generated successfully',
      clutchMoments,
      downloadUrl: `/api/clips/download/${clipId}`
    });

  } catch (error) {
    console.error('Error analyzing stream:', error);
    res.status(500).json({ 
      error: 'Error processing stream: ' + error.message 
    });
  }
};

exports.getClips = (req, res) => {
  const clips = clipsData.map(clip => ({
    clipId: clip.clipId,
    filename: clip.filename,
    youtubeUrl: clip.youtubeUrl,
    timestamp: clip.timestamp,
    duration: clip.duration,
    downloadUrl: `/api/clips/download/${clip.clipId}`
  }));

  res.json({ clips });
};

exports.downloadClip = (req, res) => {
  try {
    const { clipId } = req.params;
    const clip = clipsData.find(c => c.clipId === clipId);

    if (!clip) {
      return res.status(404).json({ error: 'Clip not found' });
    }

    const filepath = clip.filepath;
    
    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'Clip file not found' });
    }

    res.download(filepath, clip.filename);
  } catch (error) {
    res.status(500).json({ error: 'Error downloading clip: ' + error.message });
  }
};

exports.deleteClip = (req, res) => {
  try {
    const { clipId } = req.params;
    const clipIndex = clipsData.findIndex(c => c.clipId === clipId);

    if (clipIndex === -1) {
      return res.status(404).json({ error: 'Clip not found' });
    }

    const clip = clipsData[clipIndex];
    
    // Delete file
    if (fs.existsSync(clip.filepath)) {
      fs.unlinkSync(clip.filepath);
    }

    clipsData.splice(clipIndex, 1);
    res.json({ success: true, message: 'Clip deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting clip: ' + error.message });
  }
};

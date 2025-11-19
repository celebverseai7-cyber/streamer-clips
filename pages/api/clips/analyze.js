// pages/api/clips/analyze.js
import { v4 as uuidv4 } from 'uuid';

const clipsData = [];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { youtubeUrl } = req.body;

    if (!youtubeUrl) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    const clipId = uuidv4();
    
    const clipData = {
      clipId,
      filename: `clip_${clipId}.mp4`,
      youtubeUrl,
      timestamp: new Date(),
      status: 'processing',
      duration: 45
    };

    clipsData.push(clipData);

    res.status(200).json({
      success: true,
      clipId,
      message: 'Clip generation started',
      downloadUrl: `/api/clips/download/${clipId}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

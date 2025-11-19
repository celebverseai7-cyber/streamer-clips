// pages/api/clips/list.js
let clipsData = [];

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const clips = clipsData.map(clip => ({
      clipId: clip.clipId,
      filename: clip.filename,
      youtubeUrl: clip.youtubeUrl,
      timestamp: clip.timestamp,
      duration: clip.duration,
      status: clip.status
    }));

    res.status(200).json({ clips });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

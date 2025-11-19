const express = require('express');
const router = express.Router();
const clipController = require('../controllers/clipController');

// Post a YouTube URL for processing
router.post('/analyze', clipController.analyzeStream);

// Get list of generated clips
router.get('/list', clipController.getClips);

// Download a clip
router.get('/download/:clipId', clipController.downloadClip);

// Delete a clip
router.delete('/:clipId', clipController.deleteClip);

module.exports = router;

import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Upload, Loader } from 'lucide-react';
import '../styles/ClipUploader.css';

const ClipUploader = ({ onClipGenerated }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!youtubeUrl.trim()) {
      toast.error('Please enter a YouTube URL');
      return;
    }

    if (!youtubeUrl.includes('youtube.com') && !youtubeUrl.includes('youtu.be')) {
      toast.error('Please enter a valid YouTube URL');
      return;
    }

    try {
      setLoading(true);
      setProgress('Processing stream...');

      const response = await axios.post(`${API_BASE}/clips/analyze`, {
        youtubeUrl: youtubeUrl.trim()
      }, {
        timeout: 600000 // 10 minutes timeout for processing
      });

      if (response.data.success) {
        setProgress('');
        toast.success('Clip generated successfully!');
        setYoutubeUrl('');
        onClipGenerated(response.data.clipId);
      }
    } catch (error) {
      setProgress('');
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else if (error.message === 'Network Error') {
        toast.error('Connection error. Make sure backend is running on port 5000');
      } else {
        toast.error('Error processing stream: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="clip-uploader">
      <div className="input-group">
        <input
          type="url"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          placeholder="Paste your YouTube stream link here..."
          disabled={loading}
          className="url-input"
        />
        <button 
          type="submit" 
          disabled={loading}
          className="submit-btn"
        >
          {loading ? (
            <>
              <Loader size={20} className="spinner" />
              Processing...
            </>
          ) : (
            <>
              <Upload size={20} />
              Generate Clip
            </>
          )}
        </button>
      </div>

      {progress && (
        <div className="progress-message">
          <Loader size={16} className="spinner" />
          {progress}
        </div>
      )}

      <div className="info-box">
        <h4>How it works:</h4>
        <ol>
          <li>Paste a YouTube stream URL</li>
          <li>Our AI analyzes the stream for clutch moments</li>
          <li>We extract a 30-60 second highlight clip</li>
          <li>Download your clip instantly!</li>
        </ol>
      </div>
    </form>
  );
};

export default ClipUploader;

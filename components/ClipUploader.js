import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import styles from '../styles/ClipUploader.module.css';

const ClipUploader = ({ onClipGenerated }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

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
        timeout: 600000
      });

      if (response.data.success) {
        setProgress('');
        toast.success('Clip generation started!');
        setYoutubeUrl('');
        onClipGenerated(response.data.clipId);
      }
    } catch (error) {
      setProgress('');
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else {
        toast.error('Error processing stream: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.uploader}>
      <div className={styles.inputGroup}>
        <input
          type="url"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          placeholder="Paste your YouTube stream link here..."
          disabled={loading}
          className={styles.input}
        />
        <button 
          type="submit" 
          disabled={loading}
          className={styles.button}
        >
          {loading ? 'Processing...' : 'Generate Clip'}
        </button>
      </div>

      {progress && (
        <div className={styles.progress}>
          {progress}
        </div>
      )}

      <div className={styles.infoBox}>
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

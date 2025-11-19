import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ClipUploader from './components/ClipUploader';
import ClipsList from './components/ClipsList';
import './App.css';

function App() {
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const handleClipGenerated = async (clipId) => {
    toast.success('Clip generated successfully!');
    fetchClips();
  };

  const fetchClips = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/clips/list`);
      setClips(response.data.clips);
    } catch (error) {
      toast.error('Failed to fetch clips');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClip = async (clipId) => {
    try {
      await axios.delete(`${API_BASE}/clips/${clipId}`);
      toast.success('Clip deleted successfully');
      fetchClips();
    } catch (error) {
      toast.error('Failed to delete clip');
    }
  };

  React.useEffect(() => {
    fetchClips();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🎬 Streamer Clips</h1>
          <p>Convert YouTube streams into epic highlight clips automatically</p>
        </div>
      </header>

      <div className="container">
        <section className="uploader-section">
          <h2>Upload Stream</h2>
          <ClipUploader onClipGenerated={handleClipGenerated} />
        </section>

        <section className="clips-section">
          <h2>Generated Clips</h2>
          {loading ? (
            <div className="loading">Loading clips...</div>
          ) : (
            <ClipsList clips={clips} onDelete={handleDeleteClip} />
          )}
        </section>
      </div>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

export default App;

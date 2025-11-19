import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ClipUploader from '../components/ClipUploader';
import ClipsList from '../components/ClipsList';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

  const handleClipGenerated = async (clipId) => {
    toast.success('Clip generation started!');
    fetchClips();
  };

  const fetchClips = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/clips/list`);
      setClips(response.data.clips);
    } catch (error) {
      toast.error('Failed to fetch clips');
      console.error(error);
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

  useEffect(() => {
    fetchClips();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>🎬 Streamer Clips</h1>
          <p>Convert YouTube streams into epic highlight clips automatically</p>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2>Upload Stream</h2>
          <ClipUploader onClipGenerated={handleClipGenerated} />
        </section>

        <section className={styles.section}>
          <h2>Generated Clips</h2>
          {loading ? (
            <div className={styles.loading}>Loading clips...</div>
          ) : (
            <ClipsList clips={clips} onDelete={handleDeleteClip} />
          )}
        </section>
      </main>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

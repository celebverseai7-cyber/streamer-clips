import React from 'react';
import styles from '../styles/ClipsList.module.css';

const ClipsList = ({ clips, onDelete }) => {
  if (!clips || clips.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>No clips yet</h3>
        <p>Upload a YouTube stream to generate your first highlight clip!</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={styles.grid}>
      {clips.map((clip) => (
        <div key={clip.clipId} className={styles.card}>
          <div className={styles.header}>
            <h3>{clip.filename}</h3>
            <span className={styles.duration}>{clip.duration}s</span>
          </div>

          <div className={styles.details}>
            <div className={styles.row}>
              <span>{formatDate(clip.timestamp)}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.url}>{clip.youtubeUrl.substring(0, 50)}...</span>
            </div>
            <div className={styles.row}>
              <span className={styles.status}>{clip.status}</span>
            </div>
          </div>

          <div className={styles.actions}>
            <button 
              className={styles.deleteBtn}
              onClick={() => {
                if (window.confirm('Delete this clip?')) {
                  onDelete(clip.clipId);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClipsList;

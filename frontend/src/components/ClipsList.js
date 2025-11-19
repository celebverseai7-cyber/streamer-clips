import React from 'react';
import { Download, Trash2, Calendar } from 'lucide-react';
import '../styles/ClipsList.css';

const ClipsList = ({ clips, onDelete }) => {
  if (!clips || clips.length === 0) {
    return (
      <div className="empty-state">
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
    <div className="clips-grid">
      {clips.map((clip) => (
        <div key={clip.clipId} className="clip-card">
          <div className="clip-header">
            <h3>{clip.filename}</h3>
            <span className="duration">{clip.duration}s</span>
          </div>

          <div className="clip-details">
            <div className="detail-row">
              <Calendar size={16} />
              <span>{formatDate(clip.timestamp)}</span>
            </div>
            <div className="detail-row">
              <span className="url-preview">{clip.youtubeUrl.substring(0, 50)}...</span>
            </div>
          </div>

          <div className="clip-actions">
            <a 
              href={clip.downloadUrl}
              className="btn-download"
              download
            >
              <Download size={18} />
              Download
            </a>
            <button 
              className="btn-delete"
              onClick={() => {
                if (window.confirm('Delete this clip?')) {
                  onDelete(clip.clipId);
                }
              }}
            >
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClipsList;

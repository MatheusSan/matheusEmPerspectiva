import React, { useEffect } from 'react';
import './style.css';

export function ReportModal({ report, onClose }) {
  useEffect(() => {
    if (!report) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [report, onClose]);

  if (!report) return null;

  return (
    <div className="modal">
      <button
        className="modal-backdrop"
        type="button"
        aria-label="Fechar relato"
        onClick={onClose}
      />
      <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Fechar modal" onClick={onClose}>×</button>
        <div className="modal-image-wrap">
          <img src={report.image} alt={report.title} />
        </div>
        <div className="modal-content">
          <p className="modal-meta">{report.location} • {report.date}</p>
          <h3 id="modal-title">{report.title}</h3>
          <p className="modal-excerpt">{report.excerpt}</p>
          <div className="modal-body">
            {(report.body || []).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          {report.quote && <div className="modal-quote">{report.quote}</div>}
          <div className="modal-actions">
            {report.videoUrl && (
              <a className="watch-link" href={report.videoUrl} target="_blank" rel="noopener noreferrer">
                Assistir ao vídeo
              </a>
            )}
            <button type="button" className="btn close-link" onClick={onClose}>Fechar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

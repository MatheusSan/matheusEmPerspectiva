import React, { useEffect, useRef, useState } from 'react';
import './style.css';

export function ReportModal({ report, onClose }) {
  const panelRef = useRef(null);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    if (!report) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [report, onClose]);

  useEffect(() => {
    if (!report) {
      setReadingProgress(0);
      return undefined;
    }

    const panel = panelRef.current;
    if (!panel) return undefined;

    function updateReadingProgress() {
      const scrollableDistance = panel.scrollHeight - panel.clientHeight;
      const progress = scrollableDistance > 0
        ? (panel.scrollTop / scrollableDistance) * 100
        : 100;
      setReadingProgress(Math.min(100, Math.max(0, Math.round(progress))));
    }

    panel.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress);

    const resizeObserver = 'ResizeObserver' in window
      ? new ResizeObserver(updateReadingProgress)
      : null;
    if (resizeObserver) resizeObserver.observe(panel);

    updateReadingProgress();

    return () => {
      panel.removeEventListener('scroll', updateReadingProgress);
      window.removeEventListener('resize', updateReadingProgress);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [report]);

  if (!report) return null;

  return (
    <div className="modal">
      <button
        className="modal-backdrop"
        type="button"
        aria-label="Fechar relato"
        onClick={onClose}
      />
      <div ref={panelRef} className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div
          className="reading-progress"
          role="progressbar"
          aria-label="Progresso de leitura"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={readingProgress}
          aria-valuetext={`${readingProgress}% lido`}
        >
          <span className="reading-progress-fill" style={{ width: `${readingProgress}%` }} />
        </div>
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

import React from 'react';
import './style.css';

export function ReportCard({ report, onSelect }) {
  return (
    <article className="report-card">
      <button
        type="button"
        onClick={() => onSelect(report)}
        aria-label={`Abrir relato: ${report.title}`}
      >
        <div className="report-media">
          <img src={report.image} alt={report.title} />
        </div>
        <div className="report-content">
          <div className="report-meta">
            <span>{report.location}</span>
            <span>{report.date}</span>
          </div>
          <h3>{report.title}</h3>
          <p className="report-excerpt">{report.excerpt}</p>
          <div className="report-tag-list">
            {report.tags.map((tag) => <span className="report-tag" key={tag}>{tag}</span>)}
          </div>
        </div>
      </button>
    </article>
  );
}

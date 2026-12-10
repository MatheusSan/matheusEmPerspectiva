import React from 'react';
import './style.css';

export function QuotesSection({ quotes }) {
  return (
    <section id="citacoes" className="quotes-section">
      <div className="section-heading compact">
        <div>
          <p className="section-label">Citações</p>
          <h2>Frases que acompanham minha jornada</h2>
        </div>
      </div>
      <div className="quotes-list">
        {quotes.map((quote, index) => (
          <article className="quote-card" key={`${quote.author}-${index}`}>
            <p>“{quote.text}”</p>
            <footer>{quote.author}</footer>
          </article>
        ))}
      </div>
    </section>
  );
}

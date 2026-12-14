import React from 'react';
import './style.css';

export function Hero() {
  return (
    <section className="hero" data-reveal>
      <div className="hero-copy">
        <p className="section-label">Reflexões da vida no cotidiano</p>
        <h2>Conhecer para compreender. Investigar para contar.</h2>
        <p className="hero-text">
          Acompanhe meus registros, reflexões, encontros inesperados e olhares
          que despertam novas formas de viver o mundo.
        </p>
        <div className="hero-actions">
          <a href="#relatos" className="btn btn-primary">Ver relatos</a>
          <a href="#sobre" className="btn btn-secondary">Conhecer a proposta</a>
        </div>
      </div>
      <div className="hero-card" aria-label="Destaque do canal">
        <div className="glass-panel">
          <p className="mini-label">Projeto em eterno desenvolvimento</p>
          <h3>A arte de pensar sobre cotidianos diferentes</h3>
          <ul>
            <li>Experiências locais e viagens</li>
            <li>Histórias de encontros e cultura</li>
            <li>Observações que expandem o olhar</li>
            <li>Reflexões sobre o que carregamos internamente</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

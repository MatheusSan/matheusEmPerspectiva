import React from 'react';
import './style.css';

export function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <>
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-mark">
            <span className="material-symbols-outlined" aria-hidden="true">travel_explore</span>
          </div>
          <div>
            <p className="eyebrow">Blog de relatos</p>
            <h1>Matheus — Em Perspectiva</h1>
          </div>
        </div>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#relatos">Relatos</a>
          <a href="#citacoes">Citações</a>
          <a href="#sobre">Sobre</a>
          <a
            className="youtube-link"
            href="https://www.youtube.com/@MatheusEmPerspectiva"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Canal no YouTube"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="3" y="5" width="18" height="14" rx="4" />
              <path d="M10 9v6l5-3z" />
            </svg>
          </a>
          <a
            className="instagram-link"
            href="https://www.instagram.com/matheussan08/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="instagram-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
        </nav>
      </header>
      <div className="style-dock" aria-label="Opções de estilo">
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          title={isDark ? 'Tema claro' : 'Tema escuro'}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>
    </>
  );
}

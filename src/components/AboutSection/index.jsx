import React from 'react';
import './style.css';

export function AboutSection() {
  return (
    <section id="sobre" className="about-section" data-reveal>
      <div className="about-card">
        <p className="section-label">Sobre o projeto</p>
        <h2>Um espaço para contar histórias que transformam a visão.</h2>
        <p>
          Este blog reúne relatos, citações e escrita aprofundada que complementam as reflexões do canal. A ideia é transformar experiências em memória, permitindo que cada encontro vire uma narrativa mais profunda e compartilhável.
        </p>
        <p>
          Aqui, você encontrará textos do que foi exibido no canal, além de registros inéditos, seja por esquecimento ou por não atender a proposta do vídeo. A intenção é que tu possas mergulhar um pouco mais fundo na minha mente, por meio das palavras. Seja bem vindo(a) a este espaço de reflexão e compartilhamento de experiências.
        </p>
      </div>
    </section>
  );
}

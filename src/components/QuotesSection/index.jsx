import React, { useCallback, useEffect, useRef, useState } from 'react';
import './style.css';

const DRAG_SCROLL_THRESHOLD = 64;

function shuffleQuotes(quotes) {
  const shuffled = [...quotes];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

export function QuotesSection({ quotes }) {
  const [shuffledQuotes] = useState(() => shuffleQuotes(quotes));
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);

  const updateScrollControls = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    setCanScrollPrevious(viewport.scrollLeft > 1);
    setCanScrollNext(maxScroll - viewport.scrollLeft > 1);
  }, []);

  useEffect(() => {
    updateScrollControls();
    window.addEventListener('resize', updateScrollControls);
    return () => window.removeEventListener('resize', updateScrollControls);
  }, [updateScrollControls]);

  function scrollByCard(direction) {
    const viewport = viewportRef.current;
    const firstCard = viewport?.querySelector('.quote-card');
    if (!viewport || !firstCard) return;

    const track = firstCard.parentElement;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    viewport.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  function handlePointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      hasScrolled: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (drag.hasScrolled || Math.abs(distance) < DRAG_SCROLL_THRESHOLD) return;

    dragRef.current.startX = event.clientX;
    setIsDragging(true);
    scrollByCard(distance < 0 ? 1 : -1);
  }

  function handlePointerUp(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <section id="citacoes" className="quotes-section" data-reveal>
      <div className="section-heading compact">
        <div>
          <p className="section-label">Citações</p>
          <h2>Frases que acompanham minha jornada</h2>
        </div>
        <div className="quotes-controls" aria-label="Controles do carrossel">
          <button
            type="button"
            className="quotes-control"
            aria-label="Citações anteriores"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollPrevious}
          >
            <span className="material-symbols-outlined" aria-hidden="true">keyboard_arrow_left</span>
          </button>
          <button
            type="button"
            className="quotes-control"
            aria-label="Próximas citações"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollNext}
          >
            <span className="material-symbols-outlined" aria-hidden="true">keyboard_arrow_right</span>
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        className={`quotes-list${isDragging ? ' is-dragging' : ''}`}
        role="region"
        aria-label="Carrossel de citações"
        tabIndex={0}
        onScroll={updateScrollControls}
        // onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {shuffledQuotes.map((quote, index) => (
          <article className="quote-card" key={`${quote.author}-${index}`}>
            <p>“{quote.text}”</p>
            <footer>{quote.author}</footer>
          </article>
        ))}
      </div>
    </section>
  );
}

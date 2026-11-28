import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MACHINERY_GALLERY_ITEMS,
  PUBLICITY_GALLERY_ITEMS,
} from '../../data/galleryItems.js';

const CarouselBlock = ({
  title,
  subtitle,
  badgeLabel,
  badgeTone = 'agro',
  items,
  carouselAriaLabel,
  onExpand,
  prefersReducedMotion,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const trackRef = useRef(null);
  const scrollRafRef = useRef(null);

  const scrollToSlide = useCallback(
    (index, announceChange = true) => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;

      const safeIndex = ((index % items.length) + items.length) % items.length;
      const targetSlide = track.children[safeIndex];
      if (!targetSlide) return;

      track.scrollTo({
        left: targetSlide.offsetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      setCurrentIndex(safeIndex);
      if (announceChange) {
        const item = items[safeIndex];
        setAnnouncement(`Diapositiva ${safeIndex + 1} de ${items.length}: ${item.title}`);
      }
    },
    [items, prefersReducedMotion]
  );

  const handleTrackScroll = () => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track || track.clientWidth === 0) return;
      const nearest = Math.round(track.scrollLeft / track.clientWidth);
      const bounded = Math.max(0, Math.min(nearest, items.length - 1));
      setCurrentIndex((prev) => (prev !== bounded ? bounded : prev));
    });
  };

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPaused || userPaused || prefersReducedMotion || items.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollToSlide(currentIndex + 1, false);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, userPaused, prefersReducedMotion, items.length, currentIndex, scrollToSlide]);

  const activeItem = items[currentIndex] || items[0];

  const badgeClasses =
    badgeTone === 'harvest'
      ? 'bg-[var(--accent-harvest-soft)] text-[var(--accent-harvest-text)]'
      : 'bg-[var(--accent-agro-soft)] text-[var(--accent-agro-text)]';

  return (
    <div className="space-y-4">
      {/* Cabecera del bloque */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span
            className={`inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 ${badgeClasses}`}
          >
            {badgeLabel}
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)] tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{subtitle}</p>
        </div>
        <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums shrink-0">
          {items.length} {items.length === 1 ? 'imagen' : 'imágenes'}
        </span>
      </div>

      {/* Carrusel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={carouselAriaLabel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsPaused(false);
          }
        }}
        className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] shadow-sm overflow-hidden"
      >
        {/* Barra superior de estado */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[var(--border-color)] bg-[var(--bg-subtle)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                activeItem?.group === 'publicidad'
                  ? 'bg-[var(--accent-harvest-soft)] text-[var(--accent-harvest-text)]'
                  : 'bg-[var(--accent-agro-soft)] text-[var(--accent-agro-text)]'
              }`}
            >
              {activeItem?.categoryLabel}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] truncate hidden sm:inline">
              {activeItem?.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-agro-text)] transition-colors min-h-[32px]"
              aria-label={
                userPaused ? 'Reanudar reproducción automática' : 'Pausar reproducción automática'
              }
            >
              {userPaused ? 'Reanudar' : 'Pausar'}
            </button>
          </div>
        </div>

        {/* Controles Anterior / Siguiente + Track */}
        <div className="relative">
          {items.length > 1 && (
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-3 sm:px-4">
              <button
                type="button"
                onClick={() => scrollToSlide(currentIndex - 1)}
                className="pointer-events-auto w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--accent-agro)] hover:text-white hover:border-[var(--accent-agro)] shadow-md transition-all flex items-center justify-center"
                aria-label="Imagen anterior"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scrollToSlide(currentIndex + 1)}
                className="pointer-events-auto w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--accent-agro)] hover:text-white hover:border-[var(--accent-agro)] shadow-md transition-all flex items-center justify-center"
                aria-label="Imagen siguiente"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            tabIndex={0}
            role="group"
            aria-label={`Diapositivas de ${title}`}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollToSlide(currentIndex + 1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollToSlide(currentIndex - 1);
              }
            }}
            className="carousel-track focus-visible:outline-none"
          >
            {items.map((item, idx) => {
              const isAd = item.fit === 'contain';
              return (
                <article
                  key={item.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${items.length}: ${item.title}`}
                  className="carousel-slide flex flex-col"
                >
                  <div
                    className={`relative w-full h-[280px] sm:h-[400px] lg:h-[480px] flex items-center justify-center overflow-hidden ${
                      isAd ? 'bg-[var(--bg-subtle)] p-2 sm:p-4' : 'bg-slate-900'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={`w-full h-full select-none ${
                        isAd ? 'object-contain rounded-lg' : 'object-cover object-center'
                      }`}
                    />
                  </div>

                  <div className="px-4 sm:px-6 py-4 bg-[var(--bg-surface)] border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-base sm:text-lg font-display font-bold text-[var(--text-primary)] truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onExpand(item)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-agro-text)] hover:text-[var(--accent-agro-text)] transition-colors min-h-[40px]"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                      </svg>
                      Ampliar vista
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {announcement}
        </p>

        {/* Indicadores y miniaturas */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--bg-subtle)] border-t border-[var(--border-color)] flex flex-col gap-3">
          <nav
            aria-label={`Seleccionar diapositiva de ${title}`}
            className="flex items-center justify-center flex-wrap gap-1"
          >
            {items.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Ir a imagen ${idx + 1}: ${item.title}`}
                  className="p-2 flex items-center justify-center min-w-[28px] min-h-[28px] group"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[var(--accent-agro-text)] ring-2 ring-[var(--accent-agro-soft)]'
                        : 'w-2.5 bg-[var(--border-strong)] group-hover:bg-[var(--text-muted)]'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2 overflow-x-auto pb-1 justify-start lg:justify-center">
            {items.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Ver ${item.title}`}
                  className={`relative shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    isActive
                      ? 'border-[var(--accent-agro-text)] scale-105 shadow-sm'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${
                      item.fit === 'contain' ? 'object-contain bg-[var(--bg-surface)]' : 'object-cover'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const GalleryCarousel = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxItem && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxItem && dialog.open) {
      dialog.close();
    }
  }, [lightboxItem]);

  return (
    <section
      id="galeria"
      className="py-20 lg:py-28 bg-[var(--bg-surface)] border-y border-[var(--border-color)] relative overflow-hidden transition-colors duration-300"
      aria-labelledby="galeria-titulo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado Principal de Galería */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="badge-editorial mb-4 inline-flex">
            Flota en Campo &amp; Campañas
          </span>
          <h2
            id="galeria-titulo"
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-3"
          >
            Galería de <span className="italic text-[var(--accent-agro-text)]">Maquinaria</span> y Publicidad
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
            Dos recorridos visuales independientes: fotografías reales de nuestros equipos trabajando en la Zona Núcleo y nuestras piezas publicitarias oficiales.
          </p>
          <div className="section-divider mx-auto mt-6" aria-hidden="true" />
        </div>

        {/* Dos Carruseles Separados */}
        <div className="space-y-16">
          <CarouselBlock
            title="Maquinaria y Trabajo en Campo"
            subtitle="Cosechadoras, sembradoras neumáticas y equipos de corte capilar operando en lote."
            badgeLabel="Flota Propia"
            badgeTone="agro"
            items={MACHINERY_GALLERY_ITEMS}
            carouselAriaLabel="Carrusel de maquinaria y trabajo en campo"
            onExpand={setLightboxItem}
            prefersReducedMotion={prefersReducedMotion}
          />

          <CarouselBlock
            title="Publicidad y Servicios"
            subtitle="Piezas gráficas institucionales de Dario Borri con prestaciones y líneas directas de contacto."
            badgeLabel="Publicidad Oficial"
            badgeTone="harvest"
            items={PUBLICITY_GALLERY_ITEMS}
            carouselAriaLabel="Carrusel de piezas publicitarias"
            onExpand={setLightboxItem}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>

      {/* Modal nativo <dialog> para vista ampliada */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxItem(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxItem(null);
        }}
        className="backdrop:bg-slate-950/85 bg-transparent p-2 sm:p-4 max-w-5xl w-full rounded-2xl"
        aria-label={lightboxItem ? lightboxItem.title : 'Vista ampliada'}
      >
        {lightboxItem && (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border-color)]">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-agro-text)] block">
                  {lightboxItem.categoryLabel}
                </span>
                <h3 className="text-base sm:text-lg font-display font-bold text-[var(--text-primary)] truncate">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-2 rounded-xl border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-agro-text)] min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Cerrar vista ampliada"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh]">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-[var(--bg-subtle)] text-xs sm:text-sm text-[var(--text-secondary)]">
              {lightboxItem.description}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

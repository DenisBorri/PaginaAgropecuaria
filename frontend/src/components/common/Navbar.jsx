import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ThemeToggle } from './ThemeToggle.jsx';

export const Navbar = ({ embedded = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and close on Escape when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setIsOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [isOpen]);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#galeria', label: 'Galería' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const mobileMenuOverlay = (
    <div
      id="mobile-menu"
      className={`md:hidden fixed inset-0 z-[100] flex flex-col bg-[#F8F9FA] dark:bg-[#0F172A] transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Menú de navegación móvil"
    >
      {/* Cabecera propia del drawer móvil */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-[var(--border-color)] bg-[var(--bg-surface)] shrink-0">
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2.5"
          aria-label="AgroServicios - Ir al inicio"
        >
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-agro)] flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M12 3c-1.5 4-4 6-7 7 3 1 5.5 3 7 7 1.5-4 4-6 7-7-3-1-5.5-3-7-7z" />
            </svg>
          </div>
          <span className="text-base font-display font-bold text-[var(--text-primary)]">
            Agro<span className="text-[var(--accent-agro-text)]">Servicios</span>
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="p-2.5 rounded-xl text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] bg-[var(--bg-page)] border border-[var(--border-color)] min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Cerrar menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Enlaces centrados verticalmente con buena separación */}
      <nav
        className="flex-1 overflow-y-auto flex flex-col justify-center px-6 py-8 gap-2"
        aria-label="Menú móvil"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="w-full py-3.5 px-4 rounded-xl text-center text-xl font-display font-semibold text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] hover:bg-[var(--bg-surface)] transition-colors min-h-[48px] flex items-center justify-center"
          >
            {link.label}
          </a>
        ))}

        <div className="my-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-[var(--accent-agro)] to-[var(--accent-harvest)] rounded-full" />

        <a
          href="#contacto"
          onClick={() => setIsOpen(false)}
          className="btn-primary w-full max-w-xs mx-auto text-sm"
        >
          Solicitar Presupuesto
        </a>
      </nav>
    </div>
  );

  return (
    <>
      <nav
        className={`${
          embedded ? 'relative w-full' : 'fixed top-0 left-0 right-0 z-50'
        } transition-all duration-300 ${
          scrolled
            ? 'bg-[#F8F9FA]/95 dark:bg-[#0F172A]/95 backdrop-blur-md shadow-sm border-b border-[var(--border-color)]'
            : 'bg-[#F8F9FA]/90 dark:bg-[#0F172A]/90 backdrop-blur-sm border-b border-transparent'
        }`}
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo / Brand */}
            <a href="#inicio" className="flex items-center gap-3 group" aria-label="AgroServicios - Ir al inicio">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[var(--accent-agro)] flex items-center justify-center shadow-sm group-hover:opacity-95 transition-opacity">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M12 3c-1.5 4-4 6-7 7 3 1 5.5 3 7 7 1.5-4 4-6 7-7-3-1-5.5-3-7-7z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-display font-bold tracking-tight text-[var(--text-primary)] leading-none">
                  Agro<span className="text-[var(--accent-agro-text)]">Servicios</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-body font-semibold mt-0.5">
                  Arequito · Santa Fe
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-agro-text)] transition-colors link-underline"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop Actions: Theme Toggle + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <a href="#contacto" className="btn-primary text-xs">
                Solicitar Presupuesto
              </a>
            </div>

            {/* Mobile Actions: Theme Toggle + Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle compact />
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="p-2.5 rounded-xl text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] hover:bg-[var(--bg-surface)] border border-[var(--border-color)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Portal directo a document.body para evitar el containing block de backdrop-blur */}
      {mounted && typeof document !== 'undefined' && createPortal(mobileMenuOverlay, document.body)}
    </>
  );
};

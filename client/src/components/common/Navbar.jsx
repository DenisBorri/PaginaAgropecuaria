import React, { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-agro-dark-bg/85 backdrop-blur-md border-b border-agro-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Marca */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-agro-green flex items-center justify-center shadow-green-glow group-hover:scale-105 transition-transform">
              {/* Ícono estilizado de tractor/brote */}
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold font-display tracking-tight text-white block leading-none">
                AGRO<span className="text-agro-green-light">SERVICIOS</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-agro-text-muted">
                Tecnología en Campo
              </span>
            </div>
          </a>

          {/* Menú Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm font-medium text-agro-text-secondary hover:text-white transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-sm font-medium text-agro-text-secondary hover:text-white transition-colors">
              Servicios & Maquinaria
            </a>
            <a href="#nosotros" className="text-sm font-medium text-agro-text-secondary hover:text-white transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-sm font-medium text-agro-text-secondary hover:text-white transition-colors">
              Contacto
            </a>
          </div>

          {/* CTA Header Desktop */}
          <div className="hidden md:block">
            <a
              href="#contacto"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-agro-green hover:bg-agro-green-light text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-green-glow hover:shadow-lg hover:-translate-y-0.5"
            >
              Solicitar Presupuesto
            </a>
          </div>

          {/* Botón menú móvil */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-lg text-agro-text-secondary hover:text-white hover:bg-agro-dark-card focus:outline-none"
              aria-label="Abrir menú de navegación"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* Menú Móvil Desplegable */}
      {isOpen && (
        <div className="md:hidden bg-agro-dark-surface border-b border-agro-dark-border px-4 pt-3 pb-6 space-y-3">
          <a
            href="#inicio"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-white hover:bg-agro-dark-card"
          >
            Inicio
          </a>
          <a
            href="#servicios"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-agro-text-secondary hover:text-white hover:bg-agro-dark-card"
          >
            Servicios & Maquinaria
          </a>
          <a
            href="#nosotros"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-agro-text-secondary hover:text-white hover:bg-agro-dark-card"
          >
            Nosotros
          </a>
          <a
            href="#contacto"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-agro-text-secondary hover:text-white hover:bg-agro-dark-card"
          >
            Contacto
          </a>
          <div className="pt-2">
            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-agro-green text-white font-semibold text-sm shadow-green-glow"
            >
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

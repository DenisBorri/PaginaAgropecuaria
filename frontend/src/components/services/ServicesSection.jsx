import React, { useEffect, useRef } from 'react';

const servicesData = [
  {
    id: 'cosecha',
    title: 'Cosecha de Precisión',
    tagline: 'Mapeo de rinde satelital y mínimas pérdidas por hectárea.',
    description:
      'Optimizamos la recolección de granos gruesos y finos con telemetría en tiempo real. Reducimos el porcentaje de quebrado y pérdidas por cola, garantizando la máxima entrega en tolva.',
    image: './imagenes/Cosechadora%202.jpeg',
    imageAlt: 'Vista aérea de cosechadora axial trabajando en lote de soja junto a tractor con tolva autodescargable',
    stats: 'Pérdida estimada < 0.5%',
    machinery: [
      'Cosechadoras John Deere con telemetría y sensores de humedad',
      'Plataformas Draper de 40 y 45 pies con copiador de terreno',
      'Tolvas autodescargables de 35.000 L con balanza integrada',
      'Control de rinde por hectárea y kilos',
    ],
  },
  {
    id: 'siembra',
    title: 'Siembra Inteligente',
    tagline: 'Dosificación variable y distribución micrométrica de semilla.',
    description:
      'Implantación precisa con dosificación variable para optimizar la densidad según la zona ambiental del lote. Máxima uniformidad en emergencia para maíz, soja, girasol y trigo.',
    image: './imagenes/Sembradora%203.jpeg',
    imageAlt: 'Tractor agrícola traccionando sembradora neumática de tolvas amarillas sobre rastrojo',
    stats: 'Monitoreo SeedStar y corte automático',
    machinery: [
      'Sembradoras neumáticas con corte eléctrico surco por surco',
      'Tractores articulados de alta tracción y baja compactación',
      'Corte por secciones y tasa variable',
    ],
  },
  {
    id: 'corte-capilar',
    title: 'Corte Capilar y Desmalezado',
    tagline: 'Conservación del agua del perfil sin dependencia de químicos.',
    description:
      'Labranza conservacionista ultra-superficial (2 a 4 cm). Interrumpe la evaporación ascendente para retener milímetros de humedad clave en el barbecho y elimina mecánicamente malezas resistentes.',
    image: './imagenes/Corte%20Capilar%202.jpeg',
    imageAlt: 'Tractor con equipo azul de corte capilar COR CAP 13000 trabajando sobre rastrojo seco',
    stats: 'Hasta 40mm de agua conservada',
    machinery: [
      'Acondicionadores de suelo / Rastras Diamante de alta velocidad',
      'Discos planos escotados con rodillos desterronadores',
      'Piloto automático',
    ],
  },
];

export const ServicesSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[var(--bg-page)] relative overflow-hidden transition-colors duration-300"
      aria-labelledby="servicios-titulo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 reveal">
          <span className="badge-editorial mb-6 inline-flex">
            Nuestras Soluciones
          </span>
          <h2
            id="servicios-titulo"
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-4"
          >
            Servicios de <span className="italic text-[var(--accent-agro-text)]">Alto Rendimiento</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
            Potencia de maquinaria con tecnología satelital para asegurar la rentabilidad de cada hectárea de su campo.
          </p>
          <div className="section-divider mx-auto mt-8" aria-hidden="true" />
        </div>

        {/* Services — Alternating Layout */}
        <div className="space-y-20 lg:space-y-28">
          {servicesData.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                aria-labelledby={`service-${service.id}`}
              >
                {/* Image */}
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''} ${
                    isReversed ? 'reveal-right' : 'reveal-left'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative group">
                    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-color)]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width="1280"
                        height="960"
                        className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    {/* Stats badge overlay (alto contraste en Claro y Oscuro) */}
                    <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-auto">
                      <span className="inline-flex items-center gap-2.5 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-[#2E7D32]/30 dark:border-emerald-400/40 text-[#14532D] dark:text-slate-50 text-xs sm:text-sm font-bold tracking-tight px-4 py-2.5 rounded-xl shadow-lg dark:shadow-black/50">
                        <span className="w-6 h-6 rounded-full bg-[#2E7D32]/15 dark:bg-emerald-400/20 text-[#2E7D32] dark:text-emerald-300 flex items-center justify-center shrink-0" aria-hidden="true">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{service.stats}</span>
                      </span>
                    </div>
                    {/* Decorative offset border */}
                    <div
                      className={`absolute -z-10 top-4 ${isReversed ? '-left-4' : '-right-4'} bottom-4 w-full rounded-2xl border-2 border-[var(--border-color)]`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''} reveal`}
                  style={{ transitionDelay: `${index * 100 + 150}ms` }}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-harvest-text)] mb-3 block">
                    {service.tagline}
                  </span>
                  <h3
                    id={`service-${service.id}`}
                    className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-4"
                  >
                    {service.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Machinery List */}
                  <div className="border-t border-[var(--border-color)] pt-6 mb-8">
                    <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-agro-text)]" aria-hidden="true" />
                      Maquinaria y Tecnología
                    </h4>
                    <ul className="space-y-3" role="list">
                      {service.machinery.map((item, idx) => (
                        <li key={idx} className="flex items-start text-sm text-[var(--text-secondary)]">
                          <svg
                            className="w-4 h-4 text-[var(--accent-agro-text)] shrink-0 mr-3 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-agro-text)] link-underline transition-colors"
                  >
                    Consultar disponibilidad
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

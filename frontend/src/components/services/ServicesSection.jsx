import React from 'react';

const servicesData = [
  {
    id: 'cosecha',
    title: 'Cosecha de Precisión',
    tagline: 'Mapeo de rinde satelital y mínimas pérdidas por hectárea.',
    description:
      'Optimizamos la recolección de granos gruesos y finos con telemetría en tiempo real. Reducimos el porcentaje de quebrado y pérdidas por cola, garantizando la máxima entrega en tolva.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80',
    stats: 'Pérdida estimada < 0.5%',
    machinery: [
      { name: 'Cosechadoras Axiales de última generación con telemetría y sensores de humedad' },
      { name: 'Plataformas Draper de 40 y 45 pies con copiador de terreno flexible' },
      { name: 'Tolvas autodescargables de 35.000 L con balanza y descarga ultra rápida' },
    ],
  },
  {
    id: 'siembra',
    title: 'Siembra Directa Inteligente',
    tagline: 'Corte línea a línea y distribución micrométrica de semilla.',
    description:
      'Implantación precisa con dosificación variable para optimizar la densidad según la zona ambiental del lote. Máxima uniformidad en emergencia para maíz, soja, girasol y trigo.',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
    stats: 'Monitoreo SeedStar y corte automático',
    machinery: [
      { name: 'Sembradoras neumáticas de tiro de punta con corte eléctrico surco por surco' },
      { name: 'Tractores articulados de alta tracción y baja compactación (rodado dual)' },
      { name: 'Cisternas de fertilización líquida dirigida al surco de siembra' },
    ],
  },
  {
    id: 'corte-capilar',
    title: 'Corte Capilar y Desmalezado Mecánico',
    tagline: 'Conservación del agua del perfil sin dependencia de químicos.',
    description:
      'Labranza conservacionista ultra-superficial (2 a 4 cm). Interrumpe la evaporación ascendente para retener milímetros de humedad clave en el barbecho y elimina mecánicamente malezas resistentes (rama negra, yuyo colorado) sin fitotoxicidad residual.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    stats: 'Hasta 40mm de agua conservada',
    machinery: [
      { name: 'Acondicionadores de suelo / Rastras Diamante de alta velocidad (12-16 km/h)' },
      { name: 'Discos planos escotados con rodillos desterronadores de sellado' },
      { name: 'Piloto automático hidráulico RTK con repetibilidad de 2.5 cm' },
    ],
  },
];

export const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 bg-agro-dark-bg text-agro-text-primary relative overflow-hidden">
      {/* Luces sutiles de fondo */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-agro-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-agro-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agro-green-surface border border-agro-green/30 text-agro-green-light text-xs font-semibold uppercase tracking-wider mb-4">
            Tecnología y Operatividad en Campo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white mb-4">
            Servicios Agrícolas de <span className="text-agro-green-light">Alto Rendimiento</span>
          </h2>
          <p className="text-agro-text-secondary text-base sm:text-lg">
            Combinamos potencia de parque de maquinarias con telemetría satelital para asegurar la rentabilidad de cada hectárea de su campo.
          </p>
        </div>

        {/* Grilla de 3 Servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="flex flex-col bg-agro-dark-surface border border-agro-dark-border rounded-2xl overflow-hidden hover:border-agro-green/50 transition-all duration-300 group hover:shadow-card-hover"
            >
              {/* Imagen panorámica con overlay y badge */}
              <div className="relative aspect-video overflow-hidden bg-agro-dark-card">
                <img
                  src={service.image}
                  alt={`${service.title} - Maquinaria agrícola`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-agro-dark-surface via-transparent to-black/30" />
                <span className="absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-agro-green/40 text-agro-green-light text-xs font-semibold px-2.5 py-1 rounded-md">
                  {service.stats}
                </span>
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-agro-green-light transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-agro-yellow font-medium mb-3">
                    {service.tagline}
                  </p>
                  <p className="text-agro-text-secondary text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Detalle del Parque de Maquinarias */}
                  <div className="border-t border-agro-dark-border pt-4 mb-6">
                    <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-agro-green animate-pulse" />
                      Maquinaria y Tecnología Aplicada:
                    </h4>
                    <ul className="space-y-2.5">
                      {service.machinery.map((item, index) => (
                        <li key={index} className="flex items-start text-xs text-agro-text-secondary">
                          <svg
                            className="w-4 h-4 text-agro-green-light shrink-0 mr-2 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Botón de Cotización Directa */}
                <a
                  href="#contacto"
                  className="w-full mt-2 inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-agro-dark-card hover:bg-agro-green text-agro-text-primary hover:text-white text-xs font-semibold transition-all duration-200 border border-agro-dark-border hover:border-agro-green"
                >
                  Consultar disponibilidad de {service.title.split(' ')[0]}
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

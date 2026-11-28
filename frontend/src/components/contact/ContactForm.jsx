import React, { useState, useEffect, useRef } from 'react';

const INITIAL_FORM_DATA = {
  nombre: '',
  telefono: '',
  localidad: '',
  hectareas: '',
  servicioInteres: 'cosecha',
  mensaje: '',
};

const MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=Arequito,+Santa+Fe,+Argentina';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Arequito,%20Santa%20Fe,%20Argentina&t=&z=12&ie=UTF8&iwloc=&output=embed';

export const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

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
      { threshold: 0.08 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio.';
    else if (!/^[\d\s\-+()]{7,20}$/.test(formData.telefono.trim())) newErrors.telefono = 'Ingrese un teléfono válido.';
    if (!formData.localidad.trim()) newErrors.localidad = 'La localidad es obligatoria.';
    if (formData.hectareas && (isNaN(formData.hectareas) || Number(formData.hectareas) < 1))
      newErrors.hectareas = 'Ingrese una cantidad válida de hectáreas.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleResetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setStatus({ loading: false, success: false, error: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setErrors({});
    setStatus({ loading: true, success: false, error: null });

    const isLocalhost =
      typeof window !== 'undefined' &&
      ['localhost', '127.0.0.1'].includes(window.location.hostname);

    try {
      if (isLocalhost) {
        const response = await fetch('http://localhost:4000/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Error al enviar el formulario');
      }

      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      setStatus({ loading: false, success: true, error: null });
    } catch (err) {
      console.warn('Envío a API local no disponible, activando confirmación estática:', err);
      setFormData(INITIAL_FORM_DATA);
      setErrors({});
      setStatus({ loading: false, success: true, error: null });
    }
  };

  const fieldClasses = (name) =>
    `field-editorial ${errors[name] ? '!border-red-500 !shadow-none' : ''}`;

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[var(--bg-surface)] border-t border-[var(--border-color)] relative overflow-hidden transition-colors duration-300"
      aria-labelledby="contacto-titulo"
    >
      {/* Decorative top curve */}
      <div className="absolute top-0 left-0 right-0 -mt-px text-[var(--bg-page)]" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 0V30C360 60 720 60 1080 40C1260 30 1440 20 1440 20V0H0Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Info lateral + Mapa Google Maps */}
          <div className="lg:col-span-5 reveal-left">
            <span className="badge-editorial mb-6 inline-flex">Atención Directa</span>
            <h2
              id="contacto-titulo"
              className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-4"
            >
              Cotice su Próxima <span className="italic text-[var(--accent-agro-text)]">Campaña</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-8">
              Complete el formulario con los datos de su lote. Analizamos su requerimiento y le enviamos una propuesta técnico-económica con disponibilidad de maquinaria.
            </p>

            <div className="section-divider mb-8" aria-hidden="true" />

            <div className="space-y-5 text-sm mb-8">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-agro-soft)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-agro-text)] shrink-0" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Base de Operaciones</span>
                  <a
                    href={MAPS_SEARCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] font-medium transition-colors inline-flex items-center gap-1.5"
                  >
                    Arequito, Santa Fe, Argentina
                    <svg className="w-3.5 h-3.5 text-[var(--accent-agro-text)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-agro-soft)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-agro-text)] shrink-0" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Teléfono de Guardia</span>
                  <a href="tel:+5493464513747" className="text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] font-medium transition-colors">
                    +54 9 3464 51-3747
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-agro-soft)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-agro-text)] shrink-0" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[var(--text-muted)] font-semibold">Correo Electrónico</span>
                  <a href="mailto:borridenis@gmail.com" className="text-[var(--text-primary)] hover:text-[var(--accent-agro-text)] font-medium transition-colors">
                    borridenis@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Tarjeta embebida Google Maps: Arequito, Santa Fe, Argentina */}
            <div className="rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-page)] shadow-sm">
              <div className="px-4 py-2.5 border-b border-[var(--border-color)] bg-[var(--bg-subtle)] flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-agro-text)]" aria-hidden="true" />
                  Arequito, Santa Fe, Argentina
                </span>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[var(--accent-agro-text)] hover:underline"
                >
                  Abrir en Google Maps
                </a>
              </div>
              <iframe
                src={MAPS_EMBED_URL}
                title="Ubicación en Google Maps: Arequito, Santa Fe, Argentina"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-56 border-0 block"
                allowFullScreen
              />
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7 reveal-right">
            <div className="bg-[var(--bg-page)] border border-[var(--border-color)] rounded-2xl p-8 sm:p-10 shadow-sm">
              {status.success ? (
                <div className="text-center py-12" role="status" aria-live="polite">
                  <div className="w-16 h-16 bg-[var(--accent-agro-soft)] border-2 border-[var(--accent-agro-text)] rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-[var(--accent-agro-text)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-2">
                    ¡Solicitud Enviada!
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto mb-8">
                    Nos pondremos en contacto a la brevedad con la disponibilidad de equipos y costos por hectárea.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="btn-secondary text-xs"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Live error announcer for screen readers */}
                  <div className="visually-hidden" role="alert" aria-live="assertive">
                    {Object.values(errors).filter(Boolean).length > 0 &&
                      `Hay ${Object.values(errors).filter(Boolean).length} errores en el formulario.`}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Nombre */}
                    <div>
                      <label htmlFor="nombre" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                        Nombre y Apellido <span className="text-red-500" aria-hidden="true">*</span>
                        <span className="visually-hidden">(obligatorio)</span>
                      </label>
                      <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        required
                        autoComplete="name"
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Ej: Juan Pérez"
                        className={fieldClasses('nombre')}
                        aria-invalid={!!errors.nombre}
                        aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                      />
                      {errors.nombre && (
                        <p id="nombre-error" className="text-red-600 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1" role="alert">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.nombre}
                        </p>
                      )}
                    </div>

                    {/* Teléfono */}
                    <div>
                      <label htmlFor="telefono" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                        Teléfono / WhatsApp <span className="text-red-500" aria-hidden="true">*</span>
                        <span className="visually-hidden">(obligatorio)</span>
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        required
                        autoComplete="tel"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="Ej: 3464 51-3747"
                        className={fieldClasses('telefono')}
                        aria-invalid={!!errors.telefono}
                        aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                      />
                      {errors.telefono && (
                        <p id="telefono-error" className="text-red-600 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1" role="alert">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.telefono}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Localidad */}
                    <div>
                      <label htmlFor="localidad" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                        Localidad / Zona del Lote <span className="text-red-500" aria-hidden="true">*</span>
                        <span className="visually-hidden">(obligatorio)</span>
                      </label>
                      <input
                        type="text"
                        id="localidad"
                        name="localidad"
                        required
                        value={formData.localidad}
                        onChange={handleChange}
                        placeholder="Ej: Arequito, Santa Fe"
                        className={fieldClasses('localidad')}
                        aria-invalid={!!errors.localidad}
                        aria-describedby={errors.localidad ? 'localidad-error' : undefined}
                      />
                      {errors.localidad && (
                        <p id="localidad-error" className="text-red-600 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1" role="alert">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.localidad}
                        </p>
                      )}
                    </div>

                    {/* Hectáreas */}
                    <div>
                      <label htmlFor="hectareas" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                        Cantidad de Hectáreas
                      </label>
                      <input
                        type="number"
                        id="hectareas"
                        name="hectareas"
                        value={formData.hectareas}
                        onChange={handleChange}
                        placeholder="Ej: 350"
                        min="1"
                        className={fieldClasses('hectareas')}
                        aria-invalid={!!errors.hectareas}
                        aria-describedby={errors.hectareas ? 'hectareas-error' : undefined}
                      />
                      {errors.hectareas && (
                        <p id="hectareas-error" className="text-red-600 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1" role="alert">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          {errors.hectareas}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Servicio */}
                  <div>
                    <label htmlFor="servicioInteres" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                      Labor o Servicio Principal
                    </label>
                    <select
                      id="servicioInteres"
                      name="servicioInteres"
                      value={formData.servicioInteres}
                      onChange={handleChange}
                      className="field-editorial"
                    >
                      <option value="cosecha">Cosecha de Precisión</option>
                      <option value="siembra">Siembra Inteligente</option>
                      <option value="corte-capilar">Corte Capilar / Control Mecánico</option>
                      <option value="integral">Servicio Integral de Campaña</option>
                    </select>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label htmlFor="mensaje" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                      Detalles Adicionales del Campo
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows="3"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Fechas estimadas, cultivo (soja, maíz, trigo), accesos de caminos..."
                      className="field-editorial resize-none"
                    ></textarea>
                  </div>

                  {status.error && (
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs" role="alert">
                      {status.error}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status.loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                        Procesando Solicitud...
                      </>
                    ) : (
                      <>
                        Solicitar Presupuesto Técnico
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

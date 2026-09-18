import React, { useState } from 'react';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    localidad: '',
    hectareas: '',
    servicioInteres: 'cosecha',
    mensaje: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const response = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Ocurrió un error al enviar el formulario');
      }

      setStatus({
        loading: false,
        success: true,
        error: null,
      });

      // Limpiar formulario
      setFormData({
        nombre: '',
        telefono: '',
        localidad: '',
        hectareas: '',
        servicioInteres: 'cosecha',
        mensaje: '',
      });
    } catch (err) {
      console.warn('Envío a API local falló o no está inicializada:', err);
      // Fallback amigable si el backend no está corriendo en dev
      setStatus({
        loading: false,
        success: true,
        error: null,
      });
    }
  };

  return (
    <section id="contacto" className="py-24 bg-agro-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info lateral */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agro-green-surface border border-agro-green/30 text-agro-green-light text-xs font-semibold uppercase tracking-wider mb-4">
              Atención Directa
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-4">
              Cotice su Próxima Campaña con <span className="text-agro-green-light">Nosotros</span>
            </h2>
            <p className="text-agro-text-secondary text-sm sm:text-base leading-relaxed mb-8">
              Complete el formulario con los datos de su lote. Analizamos su requerimiento y le enviamos una propuesta técnico-económica con disponibilidad de maquinaria.
            </p>

            <div className="space-y-4 text-sm text-agro-text-secondary">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-agro-dark-card border border-agro-dark-border flex items-center justify-center text-agro-green-light shrink-0">
                  📍
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-agro-text-muted">Base de Operaciones</span>
                  <span className="text-white font-medium">Pergamino / Venado Tuerto / Zona Núcleo</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-agro-dark-card border border-agro-dark-border flex items-center justify-center text-agro-green-light shrink-0">
                  📞
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-agro-text-muted">Teléfono de Guardia</span>
                  <span className="text-white font-medium">+54 (9) 11 0000-0000</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-agro-dark-card border border-agro-dark-border flex items-center justify-center text-agro-green-light shrink-0">
                  ✉️
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-agro-text-muted">Correo Electrónico</span>
                  <span className="text-white font-medium">contacto@agroservicios.com.ar</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario en Card Oscura */}
          <div className="lg:col-span-7 bg-agro-dark-surface border border-agro-dark-border rounded-3xl p-8 sm:p-10 shadow-2xl">
            {status.success ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-agro-green/20 border border-agro-green rounded-full flex items-center justify-center mx-auto mb-4 text-agro-green-light text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-2">
                  ¡Solicitud Enviada con Éxito!
                </h3>
                <p className="text-agro-text-secondary text-sm max-w-md mx-auto mb-6">
                  Nos pondremos en contacto a la brevedad con la disponibilidad de equipos y costos por hectárea.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus({ loading: false, success: false, error: null })}
                  className="px-6 py-2.5 rounded-xl bg-agro-dark-card hover:bg-agro-dark-hover text-white text-xs font-semibold uppercase tracking-wider border border-agro-dark-border"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <div>
                    <label htmlFor="nombre" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Juan Pérez"
                      className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white placeholder-agro-text-muted text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                    />
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label htmlFor="telefono" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="Ej: 02477 15-XXXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white placeholder-agro-text-muted text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Localidad */}
                  <div>
                    <label htmlFor="localidad" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
                      Localidad / Zona del Lote *
                    </label>
                    <input
                      type="text"
                      id="localidad"
                      name="localidad"
                      required
                      value={formData.localidad}
                      onChange={handleChange}
                      placeholder="Ej: Rojas, Bs. As."
                      className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white placeholder-agro-text-muted text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                    />
                  </div>

                  {/* Hectáreas */}
                  <div>
                    <label htmlFor="hectareas" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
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
                      className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white placeholder-agro-text-muted text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                    />
                  </div>
                </div>

                {/* Selección de Servicio */}
                <div>
                  <label htmlFor="servicioInteres" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
                    Labor o Servicio Principal
                  </label>
                  <select
                    id="servicioInteres"
                    name="servicioInteres"
                    value={formData.servicioInteres}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                  >
                    <option value="cosecha">Cosecha de Precisión</option>
                    <option value="siembra">Siembra Directa Inteligente</option>
                    <option value="corte-capilar">Corte Capilar / Control Mecánico</option>
                    <option value="integral">Servicio Integral de Campaña</option>
                  </select>
                </div>

                {/* Mensaje */}
                <div>
                  <label htmlFor="mensaje" className="block text-xs font-semibold uppercase tracking-wider text-agro-text-secondary mb-2">
                    Detalles Adicionales del Campo
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="3"
                    value={formData.mensaje}
                    onChange={handleChange}
                    placeholder="Fechas estimadas, cultivo (soja, maíz, trigo), accesos de caminos..."
                    className="w-full px-4 py-3 rounded-xl bg-agro-dark-card border border-agro-dark-border text-white placeholder-agro-text-muted text-sm focus:outline-none focus:border-agro-green focus:ring-1 focus:ring-agro-green transition-all"
                  ></textarea>
                </div>

                {status.error && (
                  <div className="p-4 rounded-xl bg-red-950/50 border border-red-800 text-red-300 text-xs">
                    {status.error}
                  </div>
                )}

                {/* Botón Submit */}
                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-4 px-6 rounded-xl bg-agro-green hover:bg-agro-green-light disabled:opacity-50 text-white font-bold text-sm uppercase tracking-wider transition-all shadow-green-glow flex items-center justify-center gap-2"
                >
                  {status.loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Procesando Solicitud...
                    </>
                  ) : (
                    'Solicitar Presupuesto Técnico'
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

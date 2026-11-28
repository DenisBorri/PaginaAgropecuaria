/**
 * Controlador para la gestión de solicitudes de contacto de productores agrícolas
 * Separación de responsabilidades: la validación se maneja en middleware
 * (Skill: nodejs-backend-patterns — controller solo maneja HTTP request/response)
 */
export const handleContactForm = async (req, res, next) => {
  try {
    const { nombre, telefono, localidad, hectareas, servicioInteres, mensaje } = req.body;

    // Construir lead data (en producción: persistir en DB o enviar a CRM)
    const newLead = {
      id: Date.now().toString(),
      nombre,
      telefono,
      localidad,
      hectareas: hectareas ? Number(hectareas) : null,
      servicioInteres: servicioInteres || 'no especificado',
      mensaje: mensaje || '',
      fecha: new Date().toISOString(),
      estado: 'Pendiente de contacto comercial',
    };

    // Logging estructurado (Skill: nodejs-best-practices)
    console.log(JSON.stringify({
      event: 'NUEVA_SOLICITUD_CONTACTO',
      timestamp: newLead.fecha,
      leadId: newLead.id,
      localidad: newLead.localidad,
      hectareas: newLead.hectareas,
      servicio: newLead.servicioInteres,
    }));

    return res.status(201).json({
      success: true,
      message: '¡Solicitud recibida correctamente! Un asesor técnico se comunicará a la brevedad.',
      leadId: newLead.id,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Controlador para la gestión de solicitudes de contacto de productores agrícolas
 */
export const handleContactForm = async (req, res, next) => {
  try {
    const { nombre, telefono, localidad, hectareas, mensaje } = req.body;

    // Validación básica de campos requeridos
    if (!nombre || !telefono || !localidad) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, teléfono y localidad son campos obligatorios.',
      });
    }

    // Registro o envío por correo (En producción: integración con Nodemailer, Resend o CRM rural)
    const newLead = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      localidad: localidad.trim(),
      hectareas: hectareas ? Number(hectareas) : 'No especificado',
      mensaje: mensaje ? mensaje.trim() : '',
      fecha: new Date().toISOString(),
      estado: 'Pendiente de contacto comercial',
    };

    console.log('--------------------------------------------------');
    console.log('[NUEVA SOLICITUD DE CONTACTO / PRESUPUESTO RECIBIDA]');
    console.log(JSON.stringify(newLead, null, 2));
    console.log('--------------------------------------------------');

    return res.status(201).json({
      success: true,
      message: '¡Solicitud recibida correctamente! Un asesor técnico se comunicará a la brevedad.',
      leadId: newLead.id,
    });
  } catch (error) {
    next(error);
  }
};

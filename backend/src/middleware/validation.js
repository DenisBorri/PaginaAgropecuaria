/**
 * Middleware de validación reutilizable para endpoints de la API
 * Sigue el patrón de validación en boundaries (Skill: nodejs-best-practices)
 */

/**
 * Sanitiza un string: trim + elimina tags HTML básicos
 * @param {string} value
 * @returns {string}
 */
export const sanitize = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/<[^>]*>/g, '');
};

/**
 * Reglas de validación para el formulario de contacto
 */
const contactRules = {
  nombre: {
    required: true,
    label: 'Nombre y Apellido',
    minLength: 2,
    maxLength: 100,
  },
  telefono: {
    required: true,
    label: 'Teléfono',
    pattern: /^[\d\s\-+()]{7,20}$/,
    patternMessage: 'Formato de teléfono inválido.',
  },
  localidad: {
    required: true,
    label: 'Localidad',
    minLength: 2,
    maxLength: 100,
  },
  hectareas: {
    required: false,
    label: 'Hectáreas',
    isNumber: true,
    min: 1,
    max: 100000,
  },
  servicioInteres: {
    required: false,
    label: 'Servicio de Interés',
    enum: ['cosecha', 'siembra', 'corte-capilar', 'integral'],
  },
  mensaje: {
    required: false,
    label: 'Mensaje',
    maxLength: 1000,
  },
};

/**
 * Valida un objeto de datos contra un conjunto de reglas
 * @param {object} data - Datos a validar
 * @param {object} rules - Reglas de validación
 * @returns {{ isValid: boolean, errors: object }}
 */
export const validateData = (data, rules) => {
  const errors = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = data[field];
    const sanitizedValue = typeof value === 'string' ? sanitize(value) : value;

    // Required check
    if (rule.required && (!sanitizedValue || String(sanitizedValue).trim() === '')) {
      errors[field] = `${rule.label} es obligatorio.`;
      continue;
    }

    // Skip further validation if field is empty and not required
    if (!sanitizedValue && !rule.required) continue;

    // Min length
    if (rule.minLength && String(sanitizedValue).length < rule.minLength) {
      errors[field] = `${rule.label} debe tener al menos ${rule.minLength} caracteres.`;
      continue;
    }

    // Max length
    if (rule.maxLength && String(sanitizedValue).length > rule.maxLength) {
      errors[field] = `${rule.label} no puede exceder ${rule.maxLength} caracteres.`;
      continue;
    }

    // Pattern
    if (rule.pattern && !rule.pattern.test(String(sanitizedValue))) {
      errors[field] = rule.patternMessage || `${rule.label} tiene un formato inválido.`;
      continue;
    }

    // Numeric validation
    if (rule.isNumber && sanitizedValue) {
      const num = Number(sanitizedValue);
      if (isNaN(num)) {
        errors[field] = `${rule.label} debe ser un número válido.`;
        continue;
      }
      if (rule.min !== undefined && num < rule.min) {
        errors[field] = `${rule.label} debe ser al menos ${rule.min}.`;
        continue;
      }
      if (rule.max !== undefined && num > rule.max) {
        errors[field] = `${rule.label} no puede exceder ${rule.max}.`;
        continue;
      }
    }

    // Enum validation
    if (rule.enum && sanitizedValue && !rule.enum.includes(sanitizedValue)) {
      errors[field] = `${rule.label}: valor no válido. Opciones: ${rule.enum.join(', ')}.`;
      continue;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Middleware Express de validación para el formulario de contacto
 */
export const validateContactForm = (req, res, next) => {
  const { isValid, errors } = validateData(req.body, contactRules);

  if (!isValid) {
    return res.status(422).json({
      success: false,
      message: 'Error de validación. Revise los campos indicados.',
      errors,
    });
  }

  // Sanitizar datos antes de pasar al controller
  req.body.nombre = sanitize(req.body.nombre);
  req.body.telefono = sanitize(req.body.telefono);
  req.body.localidad = sanitize(req.body.localidad);
  req.body.mensaje = req.body.mensaje ? sanitize(req.body.mensaje) : '';

  next();
};

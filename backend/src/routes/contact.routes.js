import { Router } from 'express';
import { handleContactForm } from '../controllers/contact.controller.js';
import { validateContactForm } from '../middleware/validation.js';

const router = Router();

// POST /api/contact - Envío de formulario de contacto
// Middleware de validación ejecuta antes del controller (Skill: nodejs-backend-patterns)
router.post('/', validateContactForm, handleContactForm);

export default router;

import { Router } from 'express';
import { handleContactForm } from '../controllers/contact.controller.js';

const router = Router();

// POST /api/contact - Envío de formulario de contacto
router.post('/', handleContactForm);

export default router;

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

import contactRoutes from './routes/contact.routes.js';

// ============================================================================
// [FUTURA INTEGRACIÓN]: Módulos para cotizador y cotización de cereales
// ============================================================================
// import quoteRoutes from './routes/quotes.routes.js';
// import grainMarketRoutes from './routes/grains.routes.js';

const app = express();

// Seguridad con cabeceras HTTP
app.use(helmet());

// Configuración de CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['http://localhost:4321', 'http://localhost:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Bloqueado por política CORS'));
    }
  },
  methods: ['GET', 'POST'],
  credentials: true,
}));

// Parsers para el body con límite para prevenir ataques DoS
app.use(express.json({ limit: '15kb' }));
app.use(express.urlencoded({ extended: true, limit: '15kb' }));

// Limitador de peticiones (Protección Anti-Spam en el formulario)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 30, // 30 solicitudes por IP
  message: {
    success: false,
    message: 'Demasiadas solicitudes enviadas desde esta conexión. Por favor intente más tarde.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ============================================================================
// ENDPOINTS
// ============================================================================

// Healthcheck mejorado con info de versión y uptime
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: `${Math.round(process.uptime())}s`,
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
  });
});

// 1. Endpoint actual: Gestión de Formulario de Contacto
app.use('/api/contact', apiLimiter, contactRoutes);

/*
|--------------------------------------------------------------------------
| [FUTURA INTEGRACIÓN: MOTOR DE COTIZACIÓN DE SERVICIOS]
|--------------------------------------------------------------------------
| Parámetros: hectáreas, tipo de labor (siembra/cosecha/corte capilar), 
| distancia de lote (flete de maquinaria), combustible incluido (sí/no).
| Retorna: Estimación económica en USD/ha o quintales equivalentes.
|
| app.use('/api/quotes', quoteRoutes);
|
| Endpoints previstos:
| POST /api/quotes/calculate -> Calcula presupuesto estimado inmediato
| POST /api/quotes/send-pdf  -> Genera y despacha presupuesto formal por correo
*/

/*
|--------------------------------------------------------------------------
| [FUTURA INTEGRACIÓN: API PRECIOS DE CEREALES EN TIEMPO REAL]
|--------------------------------------------------------------------------
| Consume feeds oficiales (Bolsa de Comercio de Rosario, Matba Rofex o MAGyP)
| Aplica Redis o caché en memoria (TTL de 15 minutos) para evitar rate-limits
| externos y proveer cotizaciones en la landing de:
| - Soja (Rosario / Dólar Exportador)
| - Maíz (Disponible / Futuro)
| - Trigo (Pizarra)
| - Girasol
|
| app.use('/api/market-prices', grainMarketRoutes);
|
| Endpoints previstos:
| GET /api/market-prices/pizarra -> Últimos precios de cierre pizarras locales
| GET /api/market-prices/summary -> Resumen ticker para barra superior en Astro
*/

// Manejo de 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Recurso API no encontrado',
  });
});

// Manejador centralizado de errores (Skill: nodejs-backend-patterns)
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  const isServerError = statusCode >= 500;

  // Logging estructurado (Skill: nodejs-best-practices)
  if (isServerError) {
    console.error(JSON.stringify({
      event: 'SERVER_ERROR',
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.url,
      status: statusCode,
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    }));
  }

  res.status(statusCode).json({
    success: false,
    message: isServerError && process.env.NODE_ENV === 'production'
      ? 'Error interno del servidor'
      : err.message || 'Error interno del servidor',
  });
});

export default app;

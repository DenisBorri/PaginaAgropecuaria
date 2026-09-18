import app from './app.js';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`[AgroTech Server] Backend operativo en http://localhost:${PORT}`);
  console.log(`[Modo]: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[Endpoint de Contacto]: POST http://localhost:${PORT}/api/contact`);
});

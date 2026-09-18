# AgroServicios - Landing Page & Backend API

Landing Page de alta conversión para servicios agropecuarios en Argentina con diseño moderno oscuro y acentos Verde John Deere (`#367C2B`).

---

## 🛠️ Stack Tecnológico

- **Frontend:** [Astro](https://astro.build/) + [React](https://react.dev/) + [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Node.js](https://nodejs.org/) con [Express](https://expressjs.com/) (Arquitectura MVC escalable con hooks para cotizador y precios de granos)

---

## 📁 Estructura del Proyecto

```text
agro-landing/
├── client/                      # Frontend Astro + React + Tailwind
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Navbar & WhatsApp flotante (React)
│   │   │   ├── hero/            # Hero section con métricas (Astro)
│   │   │   ├── services/        # Servicios y Maquinaria detallada (React)
│   │   │   ├── about/           # Trayectoria y compromiso rural (Astro)
│   │   │   └── contact/         # Formulario de presupuesto (React)
│   │   ├── layouts/             # Layout principal, SEO y fuentes
│   │   ├── pages/index.astro    # Página principal
│   │   └── styles/global.css    # Directivas Tailwind
│   ├── astro.config.mjs
│   ├── tailwind.config.mjs
│   └── package.json
│
├── server/                      # Backend Express (MVC)
│   ├── src/
│   │   ├── controllers/         # Lógica de formularios y presupuestos
│   │   ├── routes/              # Endpoints modulares (contact, [quotes], [cereales])
│   │   ├── app.js               # Configuración Express, Helmet, CORS, Rate Limit
│   │   └── server.js            # Punto de entrada HTTP
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── package.json                 # Orquestador raíz
└── README.md
```

---

## 🚀 Puesta en Marcha Rápida

### 1. Instalar dependencias

En la terminal, puedes instalar ambas partes:

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 2. Iniciar en Desarrollo

**Backend (Puerto 4000):**
```bash
cd server
npm run dev
```
> Endpoint de prueba: `POST http://localhost:4000/api/contact`

**Frontend (Puerto 4321):**
```bash
cd client
npm run dev
```
> Abrir en el navegador: `http://localhost:4321`

---

## 🌾 Secciones Incluidas

1. **Hero Section:** Mensaje de impacto para el productor, métricas de precisión RTK y botón "Solicitar Presupuesto".
2. **Servicios & Maquinaria:**
   - **Cosecha de Precisión:** Cosechadoras Axiales, plataformas Draper 40'/45', tolvas autodescargables 35.000 L.
   - **Siembra Directa Inteligente:** Sembradoras neumáticas Air Planter, corte cuerpo a cuerpo, fertilización en línea.
   - **Corte Capilar / Control Mecánico:** Acondicionadores de suelo y rastras diamante a alta velocidad para interrupción de la capilaridad del suelo (conservación de agua útil) y erradicación de malezas duras sin químicos.
3. **Nosotros:** Compromiso, respeto de la ventana climática y asistencia mecánica propia en lote.
4. **Contacto:** Formulario validado con campos específicos de hectáreas y labor de interés.
5. **WhatsApp Flotante:** Acceso directo en toda la navegación para consultas inmediatas.

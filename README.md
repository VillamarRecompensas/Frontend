# 🏨 Casas y Villas - Sistema de Recompensas

Una aplicación web moderna para el sistema de recompensas de Casas y Villas, ofertas de renta vacacional en Acapulco. La plataforma permite a los usuarios acumular puntos, acceder a beneficios exclusivos y gestionar sus reservas de manera intuitiva.

## ✨ Características Principales

- 🎯 **Sistema de Puntos**: Acumula puntos por cada reserva y actividad
- 🏆 **Niveles de Membresía**: Bronce, Plata y Oro con beneficios exclusivos
- 🏠 **Catálogo de Propiedades**: Casa Aldila y Villa Lontananza
- 🎁 **Cupones y Descuentos**: Sistema de cupones ocultos y promociones
- 📱 **Diseño Responsivo**: Optimizado para todos los dispositivos
- 🎨 **Interfaz Moderna**: Animaciones fluidas con GSAP
- 🔐 **Sistema de Autenticación**: Registro y login de usuarios

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19.1.1** - Biblioteca principal de UI
- **React Router DOM 7.8.0** - Enrutamiento de la aplicación
- **Vite 7.1.0** - Herramienta de construcción y desarrollo
- **GSAP 3.13.0** - Animaciones avanzadas
- **CSS3** - Estilos modernos con variables CSS y Flexbox/Grid

### Herramientas de Desarrollo
- **ESLint** - Linting de código
- **Axios 1.11.0** - Cliente HTTP para APIs
- **@studio-freight/lenis** - Smooth scrolling

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/hotel-app.git
   cd hotel-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 📋 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo

# Construcción
npm run build        # Construye la aplicación para producción

# Linting
npm run lint         # Ejecuta ESLint para revisar el código

# Vista previa
npm run preview      # Preview de la construcción de producción
```

## 📁 Estructura del Proyecto

```
hotel-app/
├── public/
│   ├── images/           # Imágenes estáticas
│   │   ├── ALDILA/      # Fotos de Casa Aldila
│   │   ├── LONTANANZA/  # Fotos de Villa Lontananza
│   │   └── gallery/     # Logos y otros recursos
│   └── favicon.ico
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── auth/       # Componentes de autenticación
│   │   ├── common/     # Componentes comunes (Header, Footer)
│   │   └── home/       # Componentes específicos del home
│   ├── context/        # Context API de React
│   ├── hooks/          # Custom hooks
│   ├── pages/          # Páginas de la aplicación
│   ├── services/       # Servicios y APIs
│   ├── styles/         # Estilos globales y variables
│   └── utils/          # Utilidades y helpers
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Características de Diseño

### Páginas Principales
- **Home**: Página de bienvenida con animaciones GSAP
- **Beneficios**: Información sobre el programa de recompensas
- **Puntos**: Sistema interactivo de puntos y cupones
- **Casa Aldila**: Galería y servicios de la propiedad
- **Villa Lontananza**: Información detallada de la villa
- **Auth**: Sistema completo de registro y login

### Funcionalidades Avanzadas
- 🖱️ **Smooth Scrolling**: Navegación fluida con Lenis
- 🎭 **Animaciones**: Transiciones suaves con GSAP
- 📸 **Galerías Dinámicas**: Visualización de propiedades
- 🎮 **Cupones Interactivos**: Sistema de gamificación
- 📊 **Dashboard de Puntos**: Seguimiento de progreso

## 🔧 Configuración de Desarrollo

### Variables CSS Principales
```css
:root {
  --color-primary: #d4af37;      /* Dorado */
  --color-secondary: #2c5530;    /* Verde */
  --color-text: #333333;         /* Texto principal */
  --color-bg: #ffffff;           /* Fondo */
  --font-primary: 'Inter', sans-serif;
  --font-secondary: 'Playfair Display', serif;
}
```

### Breakpoints Responsivos
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: 360px - 479px

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guías de Estilo
- Usar componentes funcionales con hooks
- Seguir la estructura de carpetas establecida
- Mantener consistencia en naming conventions
- Documentar funciones complejas
- Usar ESLint para mantener calidad de código

## 📱 Compatibilidad

- ✅ Chrome (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Edge (últimas 2 versiones)
- ✅ Dispositivos móviles iOS/Android

## 🔮 Próximas Funcionalidades

- [ ] Integración con APIs de pago
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] App móvil nativa
- [ ] Dashboard administrativo
- [ ] Sistema de reviews
- [ ] Integración con redes sociales

## 📞 Soporte

Para soporte técnico o consultas:
- 📧 Email: soporte@casasyvillas.com
- 🌐 Website: [www.casasyvillas.com](https://www.casasyvillas.com)

## 👥 Equipo

Desarrollado con ❤️ para Casas y Villas Acapulco

---

**© 2025 Casas y Villas. Todos los derechos reservados.**

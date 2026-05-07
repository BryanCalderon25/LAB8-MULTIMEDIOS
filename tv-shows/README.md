# 🎬 TV SHOW EXPLORER

Una aplicación web moderna y futurista para explorar tus series de televisión favoritas, consumiendo la API de **TVMaze**. Este proyecto ha sido desarrollado como una demostración avanzada de **JavaScript Vanilla** enfocado en asincronía y el manejo eficiente de peticiones HTTP.

![Preview](https://via.placeholder.com/1200x600?text=TV+Show+Explorer+Futuristic+UI)

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica y SEO.
- **CSS3**: Diseño responsive (Grid/Flexbox), Variables CSS, Animaciones y Glassmorphism.
- **JavaScript (ES6+)**: Modularización (ES Modules), Manipulación avanzada del DOM.
- **TVMaze API**: Fuente de datos para series, temporadas y episodios.
- **Vite**: Herramienta de desarrollo ultrarrápida.

## 🧠 Conceptos de Asincronía Implementados

Este proyecto demuestra el uso experto de:

- ✅ **Fetch API**: Consumo de endpoints REST.
- ✅ **Async / Await**: Código asíncrono limpio y legible.
- ✅ **Promises (.then, .catch, .finally)**: Manejo de flujos asíncronos y limpieza de estados.
- ✅ **Promise.all()**: Carga de detalles, temporadas y episodios en paralelo para máxima velocidad.
- ✅ **Promise.allSettled()**: Carga robusta de múltiples recursos sin que un fallo bloquee todo el proceso.
- ✅ **AbortController & Timeout**: Cancelación de peticiones lentas o colgadas.
- ✅ **URL & URLSearchParams**: Construcción dinámica y segura de endpoints.
- ✅ **Request & Response**: Uso de objetos nativos para configurar headers y peticiones.
- ✅ **Manejo de Errores HTTP**: Control total de estados (404, 500, Offline).

## ✨ Características

- 🔍 **Buscador Inteligente**: Encuentra cualquier serie al instante.
- 📱 **Diseño Responsive**: Optimizado para Móvil, Tablet y Desktop.
- 🎨 **Estética Premium**: Interfaz oscura con efectos de resplandor, desenfoque de fondo y transiciones suaves.
- 📊 **Rating Visual**: Código de colores dinámico basado en la puntuación de la crítica.
- 📂 **Detalle Completo**: Información detallada, sinopsis y lista de episodios por temporada.
- ⏳ **Estados de Carga**: Feedback visual constante mediante spinners y skeletons.
- 🔔 **Notificaciones Toast**: Alertas elegantes para errores y avisos.

## 🛠️ Instalación y Uso

1. Clona este repositorio o descarga los archivos.
2. Asegúrate de tener [Node.js](https://nodejs.org/) instalado.
3. Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Instalar dependencias (Vite)
npm install

# Iniciar servidor de desarrollo
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`.

## 📁 Estructura del Proyecto

```text
tv-shows/
├── src/
│   ├── index.html        # Estructura principal
│   ├── styles/           # Estilos futuristas
│   └── js/
│       ├── api/          # Comunicación con TVMaze
│       ├── components/   # Componentes UI (Cards, Modal, etc.)
│       ├── utils/        # Request.js y Helpers
│       └── services/      # Lógica de renderizado
└── package.json          # Configuración y dependencias
```

## ✍️ Autor

Desarrollado con pasión por **Antigravity AI**.

---
*Este proyecto es parte de un laboratorio avanzado de desarrollo Frontend.*

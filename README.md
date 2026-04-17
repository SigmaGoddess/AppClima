# 🌤️ App Meteorológica

Una aplicación web moderna para consultar el clima de cualquier ciudad del mundo. Desarrollada con **Vanilla JavaScript**, **HTML5** y **CSS3**.

## ✨ Características

- 🔍 **Búsqueda de ciudades** con sugerencias en tiempo real
- 🌡️ **Información meteorológica completa**: temperatura, humedad, viento, presión, índice UV
- 📅 **Pronóstico de 7 días** con máximas, mínimas, lluvia y viento
- 🎨 **Interfaz moderna y responsiva** con diseño oscuro atractivo
- ⚡ **Sin dependencias externas** - solo JavaScript puro
- 🌍 **Datos en tiempo real** desde la API Open-Meteo
- 📱 **Totalmente responsivo** - funciona en desktop, tablet y móvil

## 🏗️ Estructura del Proyecto

```
app-meteorologica/
├── index.html                 # Estructura HTML principal
├── src/
│   ├── app.js                # Lógica principal de la aplicación
│   ├── services/
│   │   └── openMeteoService.js    # Integración con Open-Meteo API
│   ├── utils/
│   │   └── formatters.js          # Funciones de formateo y utilidades
│   └── styles/
│       ├── style.css              # Estilos principales
│       └── weather-card.css       # Estilos de la tarjeta de clima
├── assets/                   # Imágenes e iconos
├── package.json              # Metadata del proyecto
├── .gitignore                # Archivos a ignorar en git
└── README.md                 # Este archivo
```

## 🚀 Instalación y Uso

### Requisitos
- Un navegador moderno (Chrome, Firefox, Safari, Edge)
- Python 3+ (para servir la aplicación localmente) o cualquier servidor HTTP

### Opción 1: Servir localmente con Python

```bash
# Python 3
python -m http.server 8000

# O Python 2
python -m SimpleHTTPServer 8000
```

Luego abre `http://localhost:8000` en tu navegador.

### Opción 2: Abrir directamente
Simplemente abre el archivo `index.html` en tu navegador (sin características de búsqueda en tiempo real).

### Opción 3: Usar con Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `index.html` → "Open with Live Server"

## 📖 Cómo Usar

1. **Escribir Ciudad**: Escribe el nombre de una ciudad en el campo de búsqueda
2. **Ver Sugerencias**: Se mostrarán sugerencias de ciudades mientras tecleas
3. **Seleccionar**: Haz clic en una sugerencia o presiona Enter para buscar
4. **Ver Clima**: Se mostrará la información meteorológica actual

## 🔌 API Utilizada

### Open-Meteo API
- **URL Base**: `https://api.open-meteo.com/v1`
- **Documentación**: https://open-meteo.com/en/docs
- **Características**:
  - ✅ Gratis y sin autenticación requerida
  - ✅ Sin límites de rate
  - ✅ Datos precisos y en tiempo real

## 📡 Endpoints Utilizados

### Búsqueda de Ciudades
```
GET https://geocoding-api.open-meteo.com/v1/search?name={query}&count=10&language=es
```

### Datos Meteorológicos
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=...
```

## 🎨 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Variables CSS, Grid, Flexbox, Animaciones
- **Vanilla JavaScript**: Sin frameworks ni librerías externas
- **Fetch API**: Para peticiones HTTP

## ⚙️ Funcionalidades Principales

### 1. **Servicio Meteorológico** (`openMeteoService.js`)
- Búsqueda de ciudades por nombre
- Obtención de clima actual
- Obtención de pronóstico de 7 días

### 2. **Formateadores** (`formatters.js`)
- Conversión de códigos WMO a descripciones
- Emojis según condición climática
- Formateo de fechas y coordenadas
- Análisis de índice UV

### 3. **Interfaz Principal** (`app.js`)
- Gestión de eventos del usuario
- Búsqueda con sugerencias
- Actualización dinámica del DOM
- Manejo de errores

## 🌡️ Información Mostrada

- **Temperatura**: Actual en Celsius
- **Sensación Térmica**: Temperatura percibida
- **Humedad**: Porcentaje de humedad relativa
- **Velocidad del Viento**: En km/h
- **Presión Atmosférica**: En milibares
- **Índice UV**: Con nivel de alerta
- **Descripción**: Condición meteorológica actual

## 🎯 Próximas Mejoras Sugeridas

- [ ] Historial de búsquedas (LocalStorage)
- [ ] Geolocalización automática
- [ ] Unidades de temperatura (°F/°C)
- [ ] Modo claro/oscuro
- [ ] Múltiples ciudades favoritas
- [ ] Gráficos de tendencias
- [ ] Notificaciones de alertas climáticas

## 📝 Notas

- La aplicación requiere conexión a internet
- Los datos se obtienen de la API Open-Meteo (gratuita y sin restricciones)
- No se almacenan datos personales

## 📄 Licencia

MIT

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si encuentras un bug o tienes una sugerencia, por favor abre un issue.

---

**Hecho con ❤️ usando Vanilla JavaScript**

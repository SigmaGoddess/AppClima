/**
 * Funciones de formateo y utilidades
 */

/**
 * Obtiene descripción legible del código de clima de Open-Meteo
 * @param {number} weatherCode - Código del clima (WMO)
 * @returns {string} Descripción del clima
 */
function getWeatherDescription(weatherCode) {
    // Códigos WMO (World Meteorological Organization)
    const descriptions = {
        0: 'Despejado',
        1: 'Principalmente despejado',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Niebla',
        48: 'Niebla con escarcha',
        51: 'Llovizna ligera',
        53: 'Llovizna moderada',
        55: 'Llovizna intensa',
        61: 'Lluvia ligera',
        63: 'Lluvia moderada',
        65: 'Lluvia fuerte',
        71: 'Nieve ligera',
        73: 'Nieve moderada',
        75: 'Nieve fuerte',
        77: 'Copos de nieve',
        80: 'Lluvia ligera a intervalos',
        81: 'Lluvia moderada a intervalos',
        82: 'Lluvia fuerte a intervalos',
        85: 'Nieve ligera a intervalos',
        86: 'Nieve fuerte a intervalos',
        95: 'Tormenta',
        96: 'Tormenta con granizo ligero',
        99: 'Tormenta con granizo fuerte'
    };

    return descriptions[weatherCode] || 'Desconocido';
}

/**
 * Obtiene emoji representativo del código de clima
 * @param {number} weatherCode - Código del clima
 * @returns {string} Emoji
 */
function getWeatherEmoji(weatherCode) {
    const emojis = {
        0: '☀️',
        1: '🌤️',
        2: '⛅',
        3: '☁️',
        45: '🌫️',
        48: '🌫️',
        51: '🌧️',
        53: '🌧️',
        55: '⛈️',
        61: '🌧️',
        63: '🌧️',
        65: '⛈️',
        71: '🌨️',
        73: '🌨️',
        75: '🌨️',
        77: '🌨️',
        80: '🌧️',
        81: '🌧️',
        82: '⛈️',
        85: '🌨️',
        86: '🌨️',
        95: '⛈️',
        96: '⛈️',
        99: '⛈️'
    };

    return emojis[weatherCode] || '🌡️';
}

/**
 * Formatea las coordenadas geográficas
 * @param {number} latitude - Latitud
 * @param {number} longitude - Longitud
 * @returns {string} Coordenadas formateadas
 */
function formatCoordinates(latitude, longitude) {
    const lat = latitude.toFixed(2);
    const lon = longitude.toFixed(2);
    return `${Math.abs(lat)}°${latitude >= 0 ? 'N' : 'S'}, ${Math.abs(lon)}°${longitude >= 0 ? 'E' : 'O'}`;
}

/**
 * Formatea la fecha y hora
 * @param {Date} date - Objeto Date
 * @returns {string} Fecha y hora formateadas
 */
function formatDateTime(date) {
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };

    return date.toLocaleDateString('es-ES', options);
}

/**
 * Formatea el índice UV
 * @param {number} uvIndex - Valor del índice UV
 * @returns {string} Índice UV formateado con nivel
 */
function formatUVIndex(uvIndex) {
    let level = 'Bajo';

    if (uvIndex >= 3 && uvIndex < 6) level = 'Moderado';
    if (uvIndex >= 6 && uvIndex < 8) level = 'Alto';
    if (uvIndex >= 8 && uvIndex < 11) level = 'Muy Alto';
    if (uvIndex >= 11) level = 'Extremo';

    return `${uvIndex.toFixed(1)} (${level})`;
}

/**
 * Convierte m/s a km/h
 * @param {number} ms - Velocidad en metros por segundo
 * @returns {number} Velocidad en km/h
 */
function msToKmh(ms) {
    return Math.round(ms * 3.6);
}

/**
 * Formatea temperatura con símbolo de grado
 * @param {number} temp - Temperatura en Celsius
 * @returns {string} Temperatura formateada
 */
function formatTemperature(temp) {
    return `${Math.round(temp)}°C`;
}

/**
 * Debounce para optimizar búsquedas
 * @param {Function} func - Función a ejecutar
 * @param {number} delay - Delay en ms
 * @returns {Function} Función debounced
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

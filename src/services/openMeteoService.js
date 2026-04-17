/**
 * Servicio para conectar con la API de Open-Meteo
 * Documentación: https://open-meteo.com/en/docs
 */

class WeatherServiceClass {
    constructor() {
        this.baseUrl = 'https://api.open-meteo.com/v1';
        this.geoBaseUrl = 'https://geocoding-api.open-meteo.com/v1';
    }

    /**
     * Busca ciudades por nombre
     * @param {string} query - Nombre de la ciudad
     * @returns {Promise<Array>} Array de ciudades encontradas
     */
    async searchCities(query) {
        try {
            const url = `${this.geoBaseUrl}/search?name=${encodeURIComponent(query)}&count=10&language=es&format=json`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();

            if (!data.results || data.results.length === 0) {
                return [];
            }

            // Mapear resultados a formato más amigable
            return data.results.map(city => ({
                name: city.name,
                country: city.country,
                latitude: city.latitude,
                longitude: city.longitude,
                timezone: city.timezone,
                admin1: city.admin1 || ''
            }));
        } catch (error) {
            console.error('Error en searchCities:', error);
            throw error;
        }
    }

    /**
     * Obtiene información meteorológica actual
     * @param {number} latitude - Latitud
     * @param {number} longitude - Longitud
     * @returns {Promise<Object>} Datos del clima
     */
    async getWeather(latitude, longitude) {
        try {
            const url = `${this.baseUrl}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl&daily=weather_code,uv_index_max&timezone=auto`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error en getWeather:', error);
            throw error;
        }
    }

    /**
     * Obtiene pronóstico de 7 días
     * @param {number} latitude - Latitud
     * @param {number} longitude - Longitud
     * @returns {Promise<Object>} Datos del pronóstico
     */
    async getForecast(latitude, longitude) {
        try {
            const url = `${this.baseUrl}/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&forecast_days=7&timezone=auto`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error en getForecast:', error);
            throw error;
        }
    }
}

// Crear instancia única del servicio
const WeatherService = new WeatherServiceClass();

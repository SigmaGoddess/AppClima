// Elementos del DOM
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherContainer = document.getElementById('weatherContainer');
const emptyState = document.getElementById('emptyState');
const suggestionsContainer = document.getElementById('suggestions');

// Elementos de datos
const cityName = document.getElementById('cityName');
const cityCoords = document.getElementById('cityCoords');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const uvIndex = document.getElementById('uvIndex');
const weatherIcon = document.getElementById('weatherIcon');
const lastUpdate = document.getElementById('lastUpdate');
const forecastContainer = document.getElementById('forecastContainer');

// Variables de estado
let selectedCity = null;

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

cityInput.addEventListener('input', handleInput);

// Funciones principales
async function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Por favor, ingresa una ciudad');
        return;
    }

    try {
        // Buscar coordenadas de la ciudad
        const cities = await WeatherService.searchCities(city);

        if (cities.length === 0) {
            showError('No se encontró la ciudad. Intenta con otro nombre.');
            return;
        }

        // Si hay resultados, usar la primera coincidencia
        selectedCity = cities[0];
        suggestionsContainer.classList.add('hidden');

        // Obtener clima
        await fetchWeather(selectedCity);
    } catch (err) {
        showError('Error al buscar la ciudad: ' + err.message);
        console.error(err);
    }
}

async function handleInput(e) {
    const value = e.target.value.trim();

    if (value.length < 2) {
        suggestionsContainer.classList.add('hidden');
        return;
    }

    try {
        const cities = await WeatherService.searchCities(value);
        displaySuggestions(cities);
    } catch (err) {
        console.error('Error en búsqueda:', err);
    }
}

function displaySuggestions(cities) {
    suggestionsContainer.innerHTML = '';

    if (cities.length === 0) {
        suggestionsContainer.classList.add('hidden');
        return;
    }

    cities.slice(0, 5).forEach(city => {
        const suggestion = document.createElement('div');
        suggestion.className = 'suggestion-item';
        suggestion.innerHTML = `
            <span>${city.name}</span>
            <small>${city.country}</small>
        `;
        suggestion.addEventListener('click', () => selectSuggestion(city));
        suggestionsContainer.appendChild(suggestion);
    });

    suggestionsContainer.classList.remove('hidden');
}

function selectSuggestion(city) {
    selectedCity = city;
    cityInput.value = city.name;
    suggestionsContainer.classList.add('hidden');
    fetchWeather(city);
}

async function fetchWeather(city) {
    try {
        showLoading(true);
        hideError();

        const [weatherResult, forecastResult] = await Promise.allSettled([
            WeatherService.getWeather(city.latitude, city.longitude),
            WeatherService.getForecast(city.latitude, city.longitude)
        ]);

        if (weatherResult.status === 'rejected') {
            throw weatherResult.reason;
        }

        const forecastData = forecastResult.status === 'fulfilled' ? forecastResult.value : null;
        displayWeather(weatherResult.value, forecastData, city);

        showLoading(false);
        weatherContainer.classList.remove('hidden');
        emptyState.classList.add('hidden');
    } catch (err) {
        showLoading(false);
        showError('Error al obtener el clima: ' + err.message);
        console.error(err);
    }
}

function displayWeather(data, forecastData, city) {
    const current = data.current;
    const daily = data.daily;

    // Headers
    cityName.textContent = city.name;
    cityCoords.textContent = `${city.country} • ${formatCoordinates(city.latitude, city.longitude)}`;

    // Datos principales
    temperature.textContent = Math.round(current.temperature_2m);
    description.textContent = getWeatherDescription(current.weather_code);
    feelsLike.textContent = `${Math.round(current.apparent_temperature)}°C`;
    humidity.textContent = `${current.relative_humidity_2m}%`;
    windSpeed.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    pressure.textContent = `${Math.round(current.pressure_msl)} hPa`;
    uvIndex.textContent = daily?.uv_index_max?.length ? formatUVIndex(daily.uv_index_max[0]) : 'No disponible';

    // Icono del clima
    weatherIcon.textContent = getWeatherEmoji(current.weather_code);

    // Última actualización
    const updateTime = new Date(current.time);
    lastUpdate.textContent = `Última actualización: ${formatDateTime(updateTime)}`;

    displayForecast(forecastData);
}

function displayForecast(forecastData) {
    forecastContainer.innerHTML = '';

    if (!forecastData?.daily?.time?.length) {
        forecastContainer.innerHTML = '<p class="forecast-empty">No fue posible cargar el pronóstico.</p>';
        return;
    }

    const { daily } = forecastData;

    daily.time.slice(0, 7).forEach((dateString, index) => {
        const weatherCode = daily.weather_code?.[index];
        const maxTemp = daily.temperature_2m_max?.[index];
        const minTemp = daily.temperature_2m_min?.[index];
        const precipitation = daily.precipitation_sum?.[index];
        const windSpeedMax = daily.wind_speed_10m_max?.[index];
        const maxTempText = Number.isFinite(maxTemp) ? `${Math.round(maxTemp)}°` : '--';
        const minTempText = Number.isFinite(minTemp) ? `${Math.round(minTemp)}°` : '--';

        const forecastCard = document.createElement('article');
        forecastCard.className = 'forecast-card';
        forecastCard.innerHTML = `
            <div class="forecast-day">${formatForecastDay(dateString, index)}</div>
            <div class="forecast-icon">${getWeatherEmoji(weatherCode)}</div>
            <div class="forecast-desc">${getWeatherDescription(weatherCode)}</div>
            <div class="forecast-temps">
                <span class="forecast-max">${maxTempText}</span>
                <span class="forecast-min">${minTempText}</span>
            </div>
            <div class="forecast-meta">
                <span>🌧️ ${Number.isFinite(precipitation) ? precipitation.toFixed(1) : '0.0'} mm</span>
                <span>💨 ${Number.isFinite(windSpeedMax) ? Math.round(windSpeedMax) : '--'} km/h</span>
            </div>
        `;

        forecastContainer.appendChild(forecastCard);
    });
}

function formatForecastDay(dateString, index) {
    const date = new Date(`${dateString}T00:00:00`);
    if (index === 0) {
        return 'Hoy';
    }

    return new Intl.DateTimeFormat('es-ES', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    }).format(date);
}

function showLoading(isLoading) {
    if (isLoading) {
        loading.classList.remove('hidden');
    } else {
        loading.classList.add('hidden');
    }
}

function showError(message) {
    error.textContent = message;
    error.classList.remove('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

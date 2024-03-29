const weatherIconMap = {
    '01d': 'sun',
    '01n': 'moon',
    '02d': 'sun',
    '02n': 'moon',
    '03d': 'cloud',
    '03n': 'cloud',
    '04d': 'cloud',
    '04n': 'cloud',
    '09d': 'cloud-rain',
    '09n': 'cloud-rain',
    '10d': 'cloud-rain',
    '10n': 'cloud-rain',
    '11d': 'cloud-lightning',
    '11n': 'cloud-lightning',
    '13d': 'cloud-snow',
    '13n': 'cloud-snow',
    '50d': 'water',
    '50n': 'water'
};

// Gives the Boxicons class for an OpenWeatherMap icon code
export function getIconClass(iconCode) {
    return `bx bx-${weatherIconMap[iconCode] || 'cloud'}`;
}

// The API gives wind speed in m/s but the app shows km/h
export function formatWindSpeed(metresPerSecond) {
    return `${(metresPerSecond * 3.6).toFixed(1)} km/h`;
}

// Saved weather is only used for 10 minutes
const CACHE_TIME = 10 * 60 * 1000;

export function isFresh(savedAt, now = Date.now()) {
    return Number.isFinite(savedAt) && now >= savedAt && now - savedAt < CACHE_TIME;
}

// "Delhi" and " delhi " should use the same saved weather
export function getStorageKey(location) {
    return `weather_${location.trim().toLowerCase()}`;
}

// "2024-02-14" becomes "Wed"
export function getShortDay(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString('en', { weekday: 'short' });
}

// Past weather is only saved for Haldwani
export function hasPastWeather(location) {
    return location.split(',')[0].trim().toLowerCase() === 'haldwani';
}

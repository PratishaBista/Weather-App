import { formatWindSpeed, getIconClass, getShortDay, getStorageKey, hasPastWeather, isFresh } from './helpers.js';

const defaultLocation = 'haldwani';

const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');
const todayDay = document.querySelector('.today-info h2');
const todayDate = document.querySelector('.today-info > span');
const todayLocation = document.querySelector('.today-info > div > span');
const todayWeatherIcon = document.querySelector('.today-weather i');
const todayTemp = document.querySelector('.weather-temp');
const todayDescription = document.querySelector('.today-weather > h3');
const [pressureValue, humidityValue, windValue] = document.querySelectorAll('.day-info .value');
const pastTitle = document.querySelector('.past-title');
const daysList = document.querySelector('.days-list');

async function fetchWeatherData(location) {
    try {
        const response = await fetch(`api/weather.php?location=${encodeURIComponent(location)}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        displayWeatherData(data);
        saveWeatherData(location, data);
    } catch (error) {
        console.error(error);
        alert(`Error: Location '${location}' not found.`);
    }
}

function displayWeatherData(data) {
    const currentDate = new Date();

    todayDay.textContent = currentDate.toLocaleDateString('en', { weekday: 'long' });
    todayDate.textContent = currentDate.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });
    todayLocation.textContent = `${data.city}, ${data.country}`;
    todayWeatherIcon.className = getIconClass(data.icon);
    todayTemp.textContent = `${Math.round(data.temperature)}°C`;
    todayDescription.textContent = data.condition;
    pressureValue.textContent = `${data.pressure} mb`;
    humidityValue.textContent = `${data.humidity}%`;
    windValue.textContent = formatWindSpeed(data.windSpeed);
}

function saveWeatherData(location, weather) {
    try {
        localStorage.setItem(getStorageKey(location), JSON.stringify({ savedAt: Date.now(), weather }));
    } catch (error) {
        // The app still works if the browser does not allow local storage
        console.error(error);
    }
}

function checkCachedWeatherData(location) {
    try {
        const cachedData = JSON.parse(localStorage.getItem(getStorageKey(location)));
        return cachedData && isFresh(cachedData.savedAt) ? cachedData.weather : null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

async function displayPastWeatherData(location) {
    daysList.innerHTML = '';

    if (!hasPastWeather(location)) {
        pastTitle.textContent = 'Past weather is only saved for Haldwani';
        return;
    }

    pastTitle.textContent = 'Haldwani Past Weather';

    try {
        const response = await fetch('api/pastWeather.php');
        const data = await response.json();

        daysList.innerHTML = data.map((day) => `
            <li>
                <i class="${getIconClass(day.Weather_Icon)}"></i>
                <span>${getShortDay(day.Weather_Date)}</span>
                <span class="day-temp">${Math.round(day.Temperature)}°C</span>
            </li>
        `).join('');
    } catch (error) {
        console.error(error);
    }
}

async function loadWeather(location) {
    const cachedData = checkCachedWeatherData(location);

    if (cachedData) {
        displayWeatherData(cachedData);
    } else {
        await fetchWeatherData(location);
    }

    await displayPastWeatherData(location);
}

searchBtn.addEventListener('click', () => loadWeather(searchBox.value));

loadWeather(defaultLocation);

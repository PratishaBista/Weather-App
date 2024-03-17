import { getIconClass } from './helpers.js';

// OpenWeatherMap API key for fetching current weather data
const apiKey = 'API-KEY';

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
const daysList = document.querySelector('.days-list');

async function fetchWeatherData(location) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        const today = data.list[0];
        const currentDate = new Date();

        const weatherData = {
            city: data.city.name,
            country: data.city.country,
            date: currentDate.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' }),
            day: currentDate.toLocaleDateString('en', { weekday: 'long' }),
            todayWeather: today.weather[0].description,
            todayTemperature: `${Math.round(today.main.temp)}°C`,
            todayWeatherIconCode: today.weather[0].icon,
            todayPressure: `${today.main.pressure}mb`,
            todayHumidity: `${today.main.humidity}%`,
            todayWindSpeed: `${today.wind.speed} km/h`
        };

        displayWeatherData(weatherData);
        saveWeatherData(location, weatherData);
    } catch (error) {
        console.error(error);
        alert(`Error: Location '${location}' not found.`);
    }
}

function displayWeatherData(data) {
    todayDay.textContent = data.day;
    todayDate.textContent = data.date;
    todayLocation.textContent = `${data.city}, ${data.country}`;
    todayWeatherIcon.className = getIconClass(data.todayWeatherIconCode);
    todayTemp.textContent = data.todayTemperature;
    todayDescription.textContent = data.todayWeather;
    pressureValue.textContent = data.todayPressure;
    humidityValue.textContent = data.todayHumidity;
    windValue.textContent = data.todayWindSpeed;
}

function saveWeatherData(location, data) {
    localStorage.setItem(location, JSON.stringify(data));
}

function checkCachedWeatherData(location) {
    const cachedData = localStorage.getItem(location);
    return cachedData ? JSON.parse(cachedData) : null;
}

async function displayPastWeatherData(location) {
    try {
        const response = await fetch(`api/pastWeather.php?location=${location}`);
        const data = await response.json();

        daysList.innerHTML = data.slice(0, 7).map((day) => `
            <li>
                <i class="${getIconClass(day.Weather_Icon)}"></i>
                <span>${day.Day_of_Week}</span>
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

    if (location === defaultLocation) {
        await displayPastWeatherData(location);
    }
}

searchBtn.addEventListener('click', () => loadWeather(searchBox.value));

loadWeather(defaultLocation);

import { formatWindSpeed, getIconClass, getShortDay, getStorageKey, hasPastWeather, isFresh } from './helpers.js';

const defaultLocation = 'haldwani';

const searchForm = document.querySelector('.search');
const searchBox = document.querySelector('.search input');
const todayDay = document.querySelector('.today-info h2');
const todayDate = document.querySelector('.today-info > span');
const todayLocation = document.querySelector('.today-info > div > span');
const todayWeatherIcon = document.querySelector('.today-weather i');
const todayTemp = document.querySelector('.weather-temp');
const todayDescription = document.querySelector('.today-weather > h3');
const [pressureValue, humidityValue, windValue] = document.querySelectorAll('.day-info .value');
const pastTitle = document.querySelector('.past-title');
const searchBtn = document.querySelector('.search button');
const message = document.querySelector('.message');
const daysList = document.querySelector('.days-list');

// Gets JSON from one of the PHP files. Throws an error with a message for the user.
async function getJson(url) {
    let response;
    let data;

    try {
        response = await fetch(url);
        data = await response.json();
    } catch (error) {
        console.error(error);
        throw new Error('Could not connect to the server. Please try again.');
    }

    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
    }

    return data;
}

async function fetchWeatherData(location) {
    const data = await getJson(`api/weather.php?location=${encodeURIComponent(location)}`);
    saveWeatherData(location, data);
    return data;
}

function showMessage(text) {
    message.textContent = text;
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
        const data = await getJson('api/pastWeather.php');

        daysList.innerHTML = data.map((day) => `
            <li>
                <i class="${getIconClass(day.Weather_Icon)}"></i>
                <span>${getShortDay(day.Weather_Date)}</span>
                <span class="day-temp">${Math.round(day.Temperature)}°C</span>
            </li>
        `).join('');
    } catch (error) {
        pastTitle.textContent = error.message;
    }
}

async function loadWeather(location) {
    showMessage('Loading weather...');
    searchBtn.disabled = true;

    try {
        displayWeatherData(checkCachedWeatherData(location) || await fetchWeatherData(location));
        await displayPastWeatherData(location);
        showMessage('');
    } catch (error) {
        // The city that was already on the page stays there
        showMessage(error.message);
    } finally {
        searchBtn.disabled = false;
    }
}

// A form also searches when Enter is pressed
searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const location = searchBox.value.trim();

    if (location === '') {
        showMessage('Please enter a city name.');
        return;
    }

    loadWeather(location);
});

loadWeather(defaultLocation);

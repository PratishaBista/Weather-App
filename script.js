// OpenWeatherMap API key for fetching current weather data
const apiKey = 'API-KEY';

// DOM elements
const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');
const todayInfo = document.querySelector('.today-info');
const todayWeatherIcon = document.querySelector('.today-weather i');
const todayTemp = document.querySelector('.weather-temp');

// Mapping OpenWeatherMap icon codes to Boxicons for weather icons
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

async function fetchWeatherData(location) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        const todayWeather = data.list[0].weather[0].description;
        const todayTemperature = `${Math.round(data.list[0].main.temp)}°C`;
        const todayWeatherIconCode = data.list[0].weather[0].icon;
        const todayPressure = `${data.list[0].main.pressure}mb`;
        const todayHumidity = `${data.list[0].main.humidity}%`;
        const todayWindSpeed = `${data.list[0].wind.speed} km/h`;

        const currentDate = new Date();
        const currentDay = currentDate.toLocaleDateString('en', { weekday: 'long' });
        const currentDateString = currentDate.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });

        
        todayInfo.querySelector('h2').textContent = currentDay;
        todayInfo.querySelector('span').textContent = currentDateString;
        todayWeatherIcon.className = `bx bx-${weatherIconMap[todayWeatherIconCode]}`;
        todayTemp.textContent = todayTemperature;
       
        const locationElement = document.querySelector('.today-info > div > span');
        locationElement.textContent = `${data.city.name}, ${data.city.country}`;

       
        console.log(data);
        console.log(data.city);

        console.log(data.city.name);
        console.log(data.city.country);

        const weatherDescriptionElement = document.querySelector('.today-weather > h3');
        weatherDescriptionElement.textContent = todayWeather;

        const dayInfoContainer = document.querySelector('.day-info');
        dayInfoContainer.innerHTML = `
            <div>
                <span class="title">Pressure</span>
                <span class="value">${todayPressure}</span>
            </div>
            <div>
                <span class="title">Humidity</span>
                <span class="value">${todayHumidity}</span>
            </div>
            <div>
                <span class="title">Wind Speed</span>
                <span class="value">${todayWindSpeed}</span>
            </div>
        `;

    } catch (error) {
        console.error(error);

        alert(`Error: Location '${location}' not found.`);

    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const defaultLocation = 'haldwani';
    await fetchWeatherData(defaultLocation);
});

searchBtn.addEventListener("click", async () => {
    const enteredLocation = searchBox.value;
    await fetchWeatherData(enteredLocation);
});

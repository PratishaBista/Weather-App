<?php
require_once __DIR__ . '/config.php';

// Has a message for the user, with the HTTP status as its code
class WeatherException extends Exception
{
}

// Keeps only the parts of the OpenWeatherMap response that the app uses
function format_weather($data)
{
    $timezone = $data['timezone'] ?? 0;

    return [
        'city' => $data['name'],
        'country' => $data['sys']['country'] ?? '',
        'condition' => $data['weather'][0]['description'],
        'icon' => $data['weather'][0]['icon'],
        'temperature' => $data['main']['temp'],
        'pressure' => $data['main']['pressure'],
        'humidity' => $data['main']['humidity'],
        'windSpeed' => $data['wind']['speed'],
        // Date in the city itself, not on the server
        'date' => gmdate('Y-m-d', time() + $timezone),
    ];
}

// Checks the city name that the user typed
function clean_location($location)
{
    $location = is_string($location) ? trim($location) : '';

    if ($location === '') {
        throw new WeatherException('Please enter a city name.', 400);
    }

    if (strlen($location) > 100) {
        throw new WeatherException('That city name is too long.', 400);
    }

    return $location;
}

// Checks the response from OpenWeatherMap and gives back the weather
function read_weather_response($json)
{
    $data = is_string($json) ? json_decode($json, true) : null;
    $code = (int) ($data['cod'] ?? 0);

    if ($code === 404) {
        throw new WeatherException('City not found. Please check the spelling.', 404);
    }

    if ($code !== 200 || !isset($data['main'], $data['weather'][0], $data['wind'], $data['name'])) {
        // The real reason goes to the server log, not to the user
        error_log("OpenWeatherMap request failed with code $code");
        throw new WeatherException('The weather service is not available right now.', 502);
    }

    return format_weather($data);
}

// Gets the current weather of a city
function fetch_weather($location)
{
    $api_key = get_setting('OPENWEATHER_API_KEY');

    if ($api_key === '') {
        error_log('OPENWEATHER_API_KEY is missing from the .env file');
        throw new WeatherException('The weather service is not set up.', 500);
    }

    $url = 'https://api.openweathermap.org/data/2.5/weather?' . http_build_query([
        'q' => $location,
        'appid' => $api_key,
        'units' => 'metric',
    ]);

    // ignore_errors lets us read the body of a 404 or 401 response
    $context = stream_context_create(['http' => ['timeout' => 10, 'ignore_errors' => true]]);

    return read_weather_response(@file_get_contents($url, false, $context));
}

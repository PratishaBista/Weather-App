<?php
require_once __DIR__ . '/config.php';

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

// Gets the current weather of a city. Returns false if it does not work.
function fetch_weather($location)
{
    $url = 'https://api.openweathermap.org/data/2.5/weather?' . http_build_query([
        'q' => $location,
        'appid' => get_setting('OPENWEATHER_API_KEY'),
        'units' => 'metric',
    ]);

    $json = @file_get_contents($url);
    $data = $json === false ? null : json_decode($json, true);

    if (!isset($data['cod']) || (int) $data['cod'] !== 200) {
        return false;
    }

    return format_weather($data);
}

<?php
require_once __DIR__ . '/../../src/weather.php';

header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json');

try {
    echo json_encode(fetch_weather(clean_location($_GET['location'] ?? '')));
} catch (WeatherException $error) {
    http_response_code($error->getCode());
    echo json_encode(['error' => $error->getMessage()]);
}

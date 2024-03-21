<?php
require_once __DIR__ . '/../../src/weather.php';

header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json');

$weather = fetch_weather($_GET['location'] ?? '');

if ($weather) {
    echo json_encode($weather);
} else {
    http_response_code(404);
    echo json_encode(['error' => 'Unable to fetch weather data.']);
}

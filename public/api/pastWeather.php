<?php
require_once __DIR__ . '/../../src/weather.php';
require_once __DIR__ . '/../../src/past_weather.php';

header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json');

$city = 'haldwani';

$conn = connect_db();
$weather = fetch_weather($city);

if ($weather) {
    save_past_weather($conn, $city, $weather);
}

echo json_encode(get_past_weather($conn, $city));

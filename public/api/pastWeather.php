<?php
require_once __DIR__ . '/../../src/weather.php';
require_once __DIR__ . '/../../src/past_weather.php';

header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json');

$city = 'haldwani';

try {
    $conn = connect_db();

    try {
        save_past_weather($conn, $city, fetch_weather($city));
    } catch (WeatherException $error) {
        // The days that are already saved can still be shown
        error_log("Could not save today's weather: " . $error->getMessage());
    }

    echo json_encode(get_past_weather($conn, $city));
} catch (mysqli_sql_exception $error) {
    error_log('Database error: ' . $error->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'Past weather is not available right now.']);
}

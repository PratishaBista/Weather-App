<?php
require_once __DIR__ . '/config.php';

function connect_db()
{
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

    $conn = new mysqli(
        get_setting('DB_HOST'),
        get_setting('DB_USER'),
        get_setting('DB_PASSWORD'),
        get_setting('DB_NAME')
    );
    $conn->set_charset('utf8mb4');

    return $conn;
}

// Saves the weather of one day. If that day is already saved, it is updated.
function save_past_weather($conn, $city, $weather)
{
    $statement = $conn->prepare(
        'INSERT INTO past_weather
            (City, Weather_Date, Weather_Condition, Weather_Icon, Temperature, Pressure, Wind_Speed, Humidity)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
            Weather_Condition = VALUES(Weather_Condition),
            Weather_Icon = VALUES(Weather_Icon),
            Temperature = VALUES(Temperature),
            Pressure = VALUES(Pressure),
            Wind_Speed = VALUES(Wind_Speed),
            Humidity = VALUES(Humidity)'
    );
    $statement->bind_param(
        'ssssdidi',
        $city,
        $weather['date'],
        $weather['condition'],
        $weather['icon'],
        $weather['temperature'],
        $weather['pressure'],
        $weather['windSpeed'],
        $weather['humidity']
    );
    $statement->execute();
}

// Gets the last 7 saved days, oldest first
function get_past_weather($conn, $city)
{
    $statement = $conn->prepare(
        'SELECT Weather_Date, Weather_Condition, Weather_Icon, Temperature, Pressure, Wind_Speed, Humidity
         FROM past_weather
         WHERE City = ?
         ORDER BY Weather_Date DESC
         LIMIT 7'
    );
    $statement->bind_param('s', $city);
    $statement->execute();

    return array_reverse($statement->get_result()->fetch_all(MYSQLI_ASSOC));
}

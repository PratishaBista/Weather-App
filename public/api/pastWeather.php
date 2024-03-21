<?php
require_once __DIR__ . '/../../src/weather.php';

header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json');

$api_location = "haldwani";

function connect_DB($api_location)
{
    $conn = new mysqli(
        get_setting('DB_HOST'),
        get_setting('DB_USER'),
        get_setting('DB_PASSWORD'),
        get_setting('DB_NAME')
    );

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $sql_create_table = "CREATE TABLE IF NOT EXISTS $api_location (
        id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        Day_of_Week VARCHAR(15),
        Day_and_Date VARCHAR(20),
        Weather_Condition VARCHAR(50),
        Weather_Icon VARCHAR(100),
        Temperature INT(5),
        Pressure INT(6),
        Wind_Speed DECIMAL(5, 2),
        Humidity INT(5)
    )";
    if ($conn->query($sql_create_table) !== TRUE) {
        echo "Error creating table: " . $conn->error;
    }

    $weather_data = fetch_weather($api_location);
    if ($weather_data) {
        $day_of_week = date('D', strtotime($weather_data['date']));
        $day_and_date = date('M j, Y', strtotime($weather_data['date']));
        $weather_condition = $weather_data['condition'];
        $weather_icon = $weather_data['icon'];
        $temperature = $weather_data['temperature'];
        $pressure = $weather_data['pressure'];
        $wind_speed = $weather_data['windSpeed'];
        $humidity = $weather_data['humidity'];

        $sql_select = "SELECT * FROM $api_location WHERE Day_of_Week = '$day_of_week'";
        $result = $conn->query($sql_select);

        if ($result->num_rows == 0) {
            // Insert data
            $sql_insert = "INSERT INTO $api_location (Day_of_Week, Day_and_Date, Weather_Condition, Weather_Icon, Temperature, Pressure, Wind_Speed, Humidity)
                           VALUES ('$day_of_week', '$day_and_date', '$weather_condition', '$weather_icon', $temperature, $pressure, $wind_speed, $humidity)";
            if ($conn->query($sql_insert) !== TRUE) {
                echo "Error inserting data: " . $conn->error;
            }
        } else {
           
            $sql_update = "UPDATE $api_location
                           SET Day_and_Date='$day_and_date', Weather_Condition='$weather_condition', Weather_Icon='$weather_icon', Temperature=$temperature, Pressure=$pressure, Wind_Speed=$wind_speed, Humidity=$humidity
                           WHERE Day_of_Week='$day_of_week'";
            if ($conn->query($sql_update) !== TRUE) {
                echo "Error updating data: " . $conn->error;
            }
        }
    } else {
        echo "Unable to fetch weather data.";
    }

    $sql_display = "SELECT * FROM $api_location";
    $result = $conn->query($sql_display);

    $data = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
    } else {
        echo "0 results";
    }

    $conn->close();
}

connect_DB($api_location);
?>

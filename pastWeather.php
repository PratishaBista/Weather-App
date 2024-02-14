<?php
header('X-Content-Type-Options: nosniff');
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$apiKey = 'API_KEY';

$api_location = "haldwani";

function fetch_weather_data()
{
    global $api_location, $apiKey;

    $url = "https://api.openweathermap.org/data/2.5/weather?q=$api_location&appid=$apiKey&units=metric";

    $json_data = file_get_contents($url);
    $response_data = json_decode($json_data);

    if ($response_data === null || isset($response_data->cod) && $response_data->cod !== 200) {
        return false; // Returns false to indicate an error
    }

    if ($response_data->cod === 200) {
        $day_of_week = date('D');
        $day_and_date = date('M j, Y');
        $weather_condition = $response_data->weather[0]->description;
        $weather_icon = $response_data->weather[0]->icon;
        $temperature = $response_data->main->temp;
        $pressure = $response_data->main->pressure;
        $wind_speed = $response_data->wind->speed;
        $humidity = $response_data->main->humidity;

        return [
            "Day_of_Week" => $day_of_week,
            "Day_and_Date" => $day_and_date,
            "Weather_Condition" => $weather_condition,
            "Weather_Icon" => $weather_icon,
            "Temperature" => $temperature,
            "Pressure" => $pressure,
            "Wind_Speed" => $wind_speed,
            "Humidity" => $humidity
        ];
    }
}

function display_data()
{
    global $api_location;

    $weather_data = fetch_weather_data();

    if ($weather_data) {
        echo json_encode($weather_data);
    } else {
        echo json_encode(["error" => "Unable to fetch weather data."]);
    }
}
?>

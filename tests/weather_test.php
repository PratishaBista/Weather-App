<?php
// Run with: php tests/weather_test.php
require_once __DIR__ . '/../src/weather.php';

$failed = 0;

function check($name, $passed)
{
    global $failed;
    echo ($passed ? 'ok   ' : 'FAIL ') . $name . PHP_EOL;

    if (!$passed) {
        $failed++;
    }
}

// Runs a function and gives back the HTTP status of its WeatherException
function get_error_code($function)
{
    try {
        $function();
    } catch (WeatherException $error) {
        return $error->getCode();
    }

    return null;
}

$response = [
    'cod' => 200,
    'name' => 'Haldwani',
    'sys' => ['country' => 'IN'],
    'weather' => [['description' => 'clear sky', 'icon' => '01n']],
    'main' => ['temp' => 16.2, 'pressure' => 1019, 'humidity' => 47],
    'wind' => ['speed' => 2.29],
    'timezone' => 19800,
];

$weather = read_weather_response(json_encode($response));
check('reads the city', $weather['city'] === 'Haldwani' && $weather['country'] === 'IN');
check('reads the weather', $weather['temperature'] === 16.2 && $weather['windSpeed'] === 2.29);

check('unknown city gives 404', get_error_code(fn() => read_weather_response('{"cod":"404"}')) === 404);
check('wrong API key gives 502', get_error_code(fn() => read_weather_response('{"cod":401}')) === 502);
check('no response gives 502', get_error_code(fn() => read_weather_response(false)) === 502);

check('location is trimmed', clean_location('  Delhi ') === 'Delhi');
check('empty location gives 400', get_error_code(fn() => clean_location('   ')) === 400);
check('array location gives 400', get_error_code(fn() => clean_location(['Delhi'])) === 400);
check('long location gives 400', get_error_code(fn() => clean_location(str_repeat('a', 101))) === 400);

$file = tempnam(sys_get_temp_dir(), 'env');
file_put_contents($file, "# comment\nDB_USER=test\nDB_PASSWORD=\"a=b\"\n\n");
check('reads the .env file', load_env_file($file) === ['DB_USER' => 'test', 'DB_PASSWORD' => 'a=b']);
unlink($file);

exit($failed > 0 ? 1 : 0);

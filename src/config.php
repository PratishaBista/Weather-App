<?php

// Reads NAME=value lines from a .env file
function load_env_file($path)
{
    $settings = [];

    if (!is_readable($path)) {
        return $settings;
    }

    foreach (file($path, FILE_IGNORE_NEW_LINES) as $line) {
        $line = trim($line);

        if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) {
            continue;
        }

        [$name, $value] = explode('=', $line, 2);
        $settings[trim($name)] = trim(trim($value), '"\'');
    }

    return $settings;
}

// Gets one setting. The .env file is used before the computer's environment variables.
function get_setting($name, $default = '')
{
    static $settings = null;

    if ($settings === null) {
        $settings = load_env_file(__DIR__ . '/../.env');
    }

    if (isset($settings[$name])) {
        return $settings[$name];
    }

    $value = getenv($name);

    return $value !== false ? $value : $default;
}

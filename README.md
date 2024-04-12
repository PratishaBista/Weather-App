# Weather App

Weather app made with HTML, CSS, JavaScript, PHP and MySQL. Search for a city to see its current weather. It also shows the last 7 saved days for Haldwani.

Weather data comes from the OpenWeatherMap API.

## Setup

You need PHP and MySQL (XAMPP has both) and an OpenWeatherMap API key.

1. Copy `.env.example` to `.env` and fill in your API key and database details.
2. Create a database called `weatherdb` and import `database/schema.sql`.
3. Run this in the project folder:

```
php -S localhost:8000 -t public
```

Then open http://localhost:8000

Haldwani's weather is only saved on days the app is opened, so some days can be missing.

To import the old data, run `database/haldwani.sql` and then `database/import_old_data.sql`.

## Tests

```
npm test
npm run test:php
```

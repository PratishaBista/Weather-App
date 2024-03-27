-- Optional: copies the rows of the old `haldwani` table into `past_weather`.
-- Run haldwani.sql and schema.sql first.

INSERT IGNORE INTO past_weather
    (City, Weather_Date, Weather_Condition, Weather_Icon, Temperature, Pressure, Wind_Speed, Humidity)
SELECT
    'haldwani', STR_TO_DATE(Day_and_Date, '%b %e, %Y'), Weather_Condition, Weather_Icon,
    Temperature, Pressure, Wind_Speed, Humidity
FROM haldwani;

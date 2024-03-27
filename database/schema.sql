-- Run this once in the database named in your .env file (DB_NAME).
-- There is one row for each city and date, so old days are not overwritten.

CREATE TABLE IF NOT EXISTS past_weather (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    City VARCHAR(100) NOT NULL,
    Weather_Date DATE NOT NULL,
    Weather_Condition VARCHAR(50),
    Weather_Icon VARCHAR(10),
    Temperature DECIMAL(5, 2),
    Pressure INT,
    Wind_Speed DECIMAL(5, 2),
    Humidity INT,
    UNIQUE KEY city_date (City, Weather_Date)
) DEFAULT CHARSET=utf8mb4;

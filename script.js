
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

// Weather condition descriptions
function getWeatherDescription(code) {
    const weatherCodes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Fog", "🌫️"],
        48: ["Fog", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Drizzle", "🌦️"],
        55: ["Heavy Drizzle", "🌧️"],
        61: ["Slight Rain", "🌧️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Snowfall", "❄️"],
        73: ["Moderate Snowfall", "❄️"],
        75: ["Heavy Snowfall", "❄️"],
        80: ["Rain Showers", "🌦️"],
        81: ["Moderate Showers", "🌧️"],
        82: ["Heavy Showers", "🌧️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm", "⛈️"],
        99: ["Heavy Thunderstorm", "⛈️"]
    };

    return weatherCodes[code] || ["Unknown Condition", "🌡️"];
}

// Fetch weather by city name
async function getWeather(city) {
    try {
        message.textContent = "Loading weather...";
        weatherCard.hidden = true;

        // Step 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another name.");
        }

        const location = geoData.results[0];

        // Step 2: Get weather using latitude and longitude
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service is unavailable.");
        }

        const weatherData = await weatherResponse.json();

        // Step 3: Extract nested JSON data
        const current = weatherData.current;

        const temperature = current.temperature_2m;
        const humidity = current.relative_humidity_2m;
        const windSpeed = current.wind_speed_10m;
        const weatherCode = current.weather_code;

        const [description, icon] =
            getWeatherDescription(weatherCode);

        // Step 4: Display weather details
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("temperature").textContent =
            `${temperature} °C`;

        document.getElementById("humidity").textContent =
            `${humidity}%`;

        document.getElementById("wind").textContent =
            `${windSpeed} km/h`;

        document.getElementById("description").textContent =
            description;

        document.getElementById("weatherIcon").textContent =
            icon;

        document.getElementById("updated").textContent =
            `Last updated: ${current.time.replace("T", " ")}`;

        weatherCard.hidden = false;
        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
        weatherCard.hidden = true;

        console.error("Weather Error:", error);
    }
}

// Search button event
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});

// Default city
getWeather("Vijayawada");

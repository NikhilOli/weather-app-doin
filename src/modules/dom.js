import { convertTemperature } from "./weather";


const weatherContainer = document.querySelector("#weather-container");

export function renderWeather(weather, unit) {
    weatherContainer.replaceChildren();
    updateWeatherTheme(weather.icon);
    const location = document.createElement("h2");
    const temp = document.createElement("h3"); 
    const conditions = document.createElement("p"); 
    const humidity = document.createElement("p"); 
    const feelsLike = document.createElement("p"); 
    const windSpeed = document.createElement("p");
    const weatherIcon = document.createElement("img");
    weatherIcon.width = 80;
    weatherIcon.alt = weather.conditions;   
    
location.textContent = weather.location;
const convertedTemp = convertTemperature(weather.temp, unit);
const convertedFeelslike = convertTemperature(weather.feelslike, unit);
temp.textContent = `${convertedTemp.toFixed(1)}°${unit}`;
conditions.textContent = `Conditions: ${weather.conditions}`;
humidity.textContent = `Humidity: ${weather.humidity}%`;
feelsLike.textContent = `Feels like: ${convertedFeelslike.toFixed(1)}°${unit}`;
windSpeed.textContent = `Wind speed: ${weather.windspeed} km/h`;

getWeatherIcon(weather.icon).then(result => {
    weatherIcon.src = result;
});

weatherContainer.append(location, temp, conditions, feelsLike, humidity, windSpeed, weatherIcon);

renderForecast(weather.forecast, unit);
}

function renderForecast(days, unit) {
    const forecast = document.createElement("div");
    const heading = document.createElement("h2");
    heading.textContent = "5-Day Forecast";
    days.forEach(day => {
        const dayElement = document.createElement("div");
        const date = document.createElement("div");
        const maxTemp = document.createElement("div");
        const minTemp = document.createElement("div");
        const conditions = document.createElement("div");

        const forecastDate = new Date(`${day.datetime}T00:00:00`);
        const formattedDate = forecastDate.toLocaleDateString("en-US", {
        weekday: "long"
        });

        const convertedMaxTemp = convertTemperature(day.tempmax, unit);
        const convertedMinTemp = convertTemperature(day.tempmin, unit);
        const weatherIcon = document.createElement("img");
        weatherIcon.width = 40;
        weatherIcon.alt = day.conditions;   

        maxTemp.textContent = `Max: ${convertedMaxTemp.toFixed(1)}°${unit}`;
        minTemp.textContent = `Min: ${convertedMinTemp.toFixed(1)}°${unit}`;
        date.textContent = formattedDate;
        conditions.textContent = day.conditions;

        getWeatherIcon(day.icon).then(result => {
            weatherIcon.src = result;
        });

        dayElement.append(date, maxTemp, minTemp, conditions, weatherIcon);
        forecast.appendChild(dayElement);
    })
    weatherContainer.append(heading, forecast);
}

export function showLoading() {
    weatherContainer.replaceChildren();
    const loadingText = document.createElement("h2");
    loadingText.textContent = "Fetching weather...";
    weatherContainer.appendChild(loadingText);
}

export function showError(message) {
    weatherContainer.replaceChildren();
    const errorText = document.createElement("h2");
    errorText.textContent = message;
    weatherContainer.appendChild(errorText);
}

let prevIcon = null;

function updateWeatherTheme(icon) {

    if (prevIcon) {
        
        document.body.classList.remove(prevIcon);
    }
    document.body.classList.add(icon);
    prevIcon = icon;
}

async function getWeatherIcon(icon) {
    try {
    const image = await import(`../assets/icons/${icon}.svg`);
        return image.default; 
    } catch (error) {
    const fallback = await import("../assets/icons/cloudy.svg");
        return fallback.default;
    }
}

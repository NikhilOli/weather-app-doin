import { convertTemperature } from "./weather";


const weatherContainer = document.querySelector("#weather-container");

export function renderWeather(weather, unit) {
    weatherContainer.replaceChildren();
    const location = document.createElement("h2");
    const temp = document.createElement("h3"); 
    const conditions = document.createElement("p"); 
    const humidity = document.createElement("p"); 
    const feelsLike = document.createElement("p"); 
    const windSpeed = document.createElement("p");
    
location.textContent = weather.location;
const convertedTemp = convertTemperature(weather.temp, unit);
const convertedFeelslike = convertTemperature(weather.feelslike, unit);
temp.textContent = `${convertedTemp.toFixed(1)}°${unit}`;
conditions.textContent = `Conditions: ${weather.conditions}`;
humidity.textContent = `Humidity: ${weather.humidity}%`;
feelsLike.textContent = `Feels like: ${convertedFeelslike.toFixed(1)}°${unit}`;
windSpeed.textContent = `Wind speed: ${weather.windspeed} km/h`;
console.log("Weather icon",weather.icon);
weatherContainer.append(location, temp, conditions, feelsLike, humidity, windSpeed);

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

        maxTemp.textContent = `Max: ${convertedMaxTemp.toFixed(1)}°${unit}`;
        minTemp.textContent = `Min: ${convertedMinTemp.toFixed(1)}°${unit}`;
        date.textContent = formattedDate;
        conditions.textContent = day.conditions;

        dayElement.append(date, maxTemp, minTemp, conditions);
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


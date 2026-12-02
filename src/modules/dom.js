import { convertTemperature } from "./weather";

const weatherContainer = document.querySelector("#weather-container");

export function renderWeather(weather, unit) {
    weatherContainer.replaceChildren();
    updateWeatherTheme(weather.icon);

    const currentWeather = document.createElement("section");
    const weatherOverview = document.createElement("div");
    const weatherInfo = document.createElement("div");
    const weatherDetails = document.createElement("div");

    currentWeather.classList.add("current-weather");
    weatherOverview.classList.add("weather-overview");
    weatherInfo.classList.add("weather-info");
    weatherDetails.classList.add("weather-details");

    const label = document.createElement("p");
    const location = document.createElement("h2");
    const temp = document.createElement("h3");
    const conditions = document.createElement("p");
    const humidity = document.createElement("p");
    const feelsLike = document.createElement("p");
    const windSpeed = document.createElement("p");
    const weatherIcon = document.createElement("img");

    label.classList.add("weather-label");
    location.classList.add("weather-location");
    temp.classList.add("weather-temperature");
    conditions.classList.add("weather-conditions");
    weatherIcon.classList.add("weather-icon");

    weatherIcon.alt = weather.conditions;

    label.textContent = "Current weather";
    location.textContent = weather.location;

    const convertedTemp = convertTemperature(weather.temp, unit);
    const convertedFeelslike = convertTemperature(weather.feelslike, unit);

    temp.textContent = `${convertedTemp.toFixed(1)}°${unit}`;
    conditions.textContent = weather.conditions;

    humidity.textContent = `${weather.humidity}%`;
    feelsLike.textContent = `${convertedFeelslike.toFixed(1)}°${unit}`;
    windSpeed.textContent = `${weather.windspeed} km/h`;

    getWeatherIcon(weather.icon).then(result => {
        weatherIcon.src = result;
    }).catch(error => {
        console.error(error);
    });

    weatherInfo.append(label, location, temp, conditions);
    weatherOverview.append(weatherInfo, weatherIcon);

    weatherDetails.append(
        createDetail("Feels like", feelsLike, "🌡️"),
        createDetail("Humidity", humidity, "💧"),
        createDetail("Wind speed", windSpeed, "💨")
    );

    currentWeather.append(weatherOverview, weatherDetails);
    weatherContainer.append(currentWeather);

    renderForecast(weather.forecast, unit);
}

function createDetail(label, valueElement, symbol) {
    const detail = document.createElement("div");
    const detailIcon = document.createElement("span");
    const detailLabel = document.createElement("p");

    detail.classList.add("detail-card");
    detailIcon.classList.add("detail-icon");
    detailLabel.classList.add("detail-label");
    valueElement.classList.add("detail-value");

    detailIcon.textContent = symbol;
    detailIcon.setAttribute("aria-hidden", "true");
    detailLabel.textContent = label;

    detail.append(detailIcon, detailLabel, valueElement);

    return detail;
}

function renderForecast(days, unit) {
    const forecast = document.createElement("div");
    const heading = document.createElement("h2");

    forecast.classList.add("forecast");
    heading.classList.add("forecast-heading");
    heading.textContent = "5-Day Forecast";

    days.forEach(day => {
        const dayElement = document.createElement("div");
        const date = document.createElement("div");
        const maxTemp = document.createElement("div");
        const minTemp = document.createElement("div");
        const conditions = document.createElement("div");
        const weatherIcon = document.createElement("img");

        dayElement.classList.add("forecast-card");
        date.classList.add("forecast-date");
        maxTemp.classList.add("forecast-max");
        minTemp.classList.add("forecast-min");
        conditions.classList.add("forecast-conditions");
        weatherIcon.classList.add("forecast-icon");

        const forecastDate = new Date(`${day.datetime}T00:00:00`);

        const formattedDate = forecastDate.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const convertedMaxTemp = convertTemperature(day.tempmax, unit);
        const convertedMinTemp = convertTemperature(day.tempmin, unit);

        date.textContent = formattedDate;
        maxTemp.textContent = `${convertedMaxTemp.toFixed(1)}°${unit}`;
        minTemp.textContent = `${convertedMinTemp.toFixed(1)}°${unit}`;
        conditions.textContent = day.conditions;

        weatherIcon.alt = day.conditions;

        getWeatherIcon(day.icon).then(result => {
            weatherIcon.src = result;
        }).catch(error => {
            console.error(error);
        });

        dayElement.append(date, weatherIcon, maxTemp, minTemp, conditions);
        forecast.appendChild(dayElement);
    });

    weatherContainer.append(heading, forecast);
}

export function showLoading() {
    weatherContainer.replaceChildren();

    const loading = document.createElement("div");
    const spinner = document.createElement("div");
    const loadingText = document.createElement("h2");

    loading.classList.add("status-card");
    spinner.classList.add("spinner");

    loading.setAttribute("role", "status");
    loadingText.textContent = "Fetching weather...";

    loading.append(spinner, loadingText);
    weatherContainer.append(loading);
}

export function showError(message) {
    weatherContainer.replaceChildren();

    const errorContainer = document.createElement("div");
    const errorText = document.createElement("h2");
    const description = document.createElement("p");

    errorContainer.classList.add("status-card", "error-card");
    errorContainer.setAttribute("role", "alert");

    errorText.textContent = "Something went wrong";
    description.textContent = message;

    errorContainer.append(errorText, description);
    weatherContainer.append(errorContainer);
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
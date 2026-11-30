

const weatherContainer = document.querySelector("#weather-container");

export function renderWeather(weather) {
    weatherContainer.replaceChildren();
    const location = document.createElement("h2");
    const temp = document.createElement("h3"); 
    const conditions = document.createElement("p"); 
    const humidity = document.createElement("p"); 
    const feelsLike = document.createElement("p"); 
    const windSpeed = document.createElement("p");
    
location.textContent = weather.location;
temp.textContent = `${weather.temp}°C`;
conditions.textContent = `Conditions: ${weather.conditions}`;
humidity.textContent = `Humidity: ${weather.humidity}%`;
feelsLike.textContent = `Feels like: ${weather.feelslike}°C`;
windSpeed.textContent = `Wind speed: ${weather.windspeed} km/h`;

weatherContainer.append(location, temp, conditions, feelsLike, humidity, windSpeed);

renderForecast(weather.forecast);
}

function renderForecast(days) {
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
        maxTemp.textContent = `Max: ${day.tempmax}°C`;
        minTemp.textContent = `Min: ${day.tempmin}°C`;
        conditions.textContent = day.conditions;

        dayElement.append(formattedDate, maxTemp, minTemp, conditions);
        forecast.appendChild(dayElement);
    })
    weatherContainer.append(heading, forecast);
}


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
}


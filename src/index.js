import { renderWeather } from "./modules/dom";
import { getWeather } from "./modules/weather";
import "./style.css";

console.log("Weather App initialized!");

const form = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
    const inputLocation = locationInput.value.trim();
    if (!inputLocation) return;
    const weather = await getWeather(inputLocation);
    console.log("The weather of " + weather.location + " is", weather);
    console.log(weather.forecast);
    locationInput.value = "";
    renderWeather(weather); 
    } catch (error) {
        console.error(error.message);
    }
    
})

import { renderWeather } from "./modules/dom";
import { convertTemperature, getWeather } from "./modules/weather";
import "./style.css";

console.log("Weather App initialized!");

const form = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");

let currentWeather = null;
let currentUnit = "C";
const celciusBtn = document.querySelector("#celsius-btn");
const fahrenheitBtn = document.querySelector("#fahrenheit-btn");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
    const inputLocation = locationInput.value.trim();
    if (!inputLocation) return;
    currentWeather = await getWeather(inputLocation);
    console.log("The weather of " + currentWeather.location + " is", currentWeather);
    console.log(currentWeather.forecast);
    locationInput.value = "";
    renderWeather(currentWeather, currentUnit); 
    } catch (error) {
        console.error(error.message);
    }
    
})
fahrenheitBtn.addEventListener("click", () => {
    currentUnit = "F";
    if (!currentWeather) return;
    renderWeather(currentWeather, currentUnit);
});
celciusBtn.addEventListener("click", () => {
    currentUnit = "C";
    if (!currentWeather) return;
    renderWeather(currentWeather, currentUnit);
});
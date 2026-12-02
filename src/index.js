import { renderWeather, showError, showLoading } from "./modules/dom";
import { getWeather } from "./modules/weather";
import "./style.css";

const form = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");

let isLoading = false;
let currentWeather = null;
let currentUnit = "C";
const celsiusBtn = document.querySelector("#celsius-btn");
const fahrenheitBtn = document.querySelector("#fahrenheit-btn");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isLoading) return;
    try {
    const inputLocation = locationInput.value.trim();
    if (!inputLocation) return;
    showLoading();
    isLoading = true;
    currentWeather = await getWeather(inputLocation);
    locationInput.value = "";
    renderWeather(currentWeather, currentUnit); 
    } catch (error) {
        showError("Unable to fetch weather. Please check the location and try again.");
        currentWeather = null;
    } finally {
        isLoading = false
    }
    
})
fahrenheitBtn.addEventListener("click", () => {
    currentUnit = "F";
if (!currentWeather || isLoading) return;
    renderWeather(currentWeather, currentUnit);
});
celsiusBtn.addEventListener("click", () => {
    currentUnit = "C";
if (!currentWeather || isLoading) return;
    renderWeather(currentWeather, currentUnit);
});
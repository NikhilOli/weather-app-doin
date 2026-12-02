import { renderWeather, showError, showLoading } from "./modules/dom";
import { getWeather } from "./modules/weather";
import "./style.css";

const form = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");
const searchBtn = form.querySelector('button[type="submit"]');

const celsiusBtn = document.querySelector("#celsius-btn");
const fahrenheitBtn = document.querySelector("#fahrenheit-btn");

let isLoading = false;
let currentWeather = null;
let currentUnit = "C";

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const inputLocation = locationInput.value.trim();

    if (!inputLocation) return;

    try {
        isLoading = true;
        searchBtn.disabled = true;
        searchBtn.textContent = "Searching...";

        showLoading();

        currentWeather = await getWeather(inputLocation);

        locationInput.value = "";

        renderWeather(currentWeather, currentUnit);

    } catch (error) {
        console.error(error);

        currentWeather = null;

        showError("Unable to fetch weather. Please check the location and try again.");

    } finally {
        isLoading = false;
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
});

fahrenheitBtn.addEventListener("click", () => {
    currentUnit = "F";
    updateUnitButtons();

    if (!currentWeather || isLoading) return;

    renderWeather(currentWeather, currentUnit);
});

celsiusBtn.addEventListener("click", () => {
    currentUnit = "C";
    updateUnitButtons();

    if (!currentWeather || isLoading) return;

    renderWeather(currentWeather, currentUnit);
});

function updateUnitButtons() {
    celsiusBtn.classList.toggle("active", currentUnit === "C");
    fahrenheitBtn.classList.toggle("active", currentUnit === "F");

    celsiusBtn.setAttribute("aria-pressed", currentUnit === "C");
    fahrenheitBtn.setAttribute("aria-pressed", currentUnit === "F");
}
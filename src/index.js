import { getWeather } from "./modules/weather";
import "./style.css";

console.log("Weather App initialized!");

async function weather() { 
try {
    const weatherPkr = await getWeather("pokhara")
console.log("Pokhara",weatherPkr.currentConditions.temp);
} catch (error) {
    console.error(error.message)
}
}
weather()
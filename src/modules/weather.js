export async function getWeather(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&include=current,days&contentType=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  return processWeatherData(data);  

}

function processWeatherData(data) {
  const {
    conditions,
    datetime,
    feelslike,
    humidity,
    icon,
    temp,
    windspeed
  } = data.currentConditions;
  const location = data.resolvedAddress;


  const forecast = data.days.slice(1,6).map(day => {
    const {
        datetime,
        tempmin,
        tempmax,
        icon,
        conditions
    } = day
    return {datetime, tempmin, tempmax, icon, conditions}
  })

    const weatherInfoObj = {
    conditions, datetime, feelslike, humidity, icon, temp, windspeed, location, forecast
  };

  return weatherInfoObj;
}

export function convertTemperature(temp, unit) {
    if (unit === "C") {
      return temp
    }
    const tempF =  temp * 9/5 + 32;
    return tempF
}
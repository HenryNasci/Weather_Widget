import { useEffect, useState } from "react";
import "./WeatherForecast.css";

function WeatherForecast({ lat, lon }) {

  const [forecast, setForecast] = useState([]);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    if (!lat || !lon) return;
    if (!API_KEY) {
      alert("API key is missing. Please set the VITE_WEATHER_API_KEY environment variable.");
      return;
    }
    try{
      fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      )
      .then(res => { 
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json(); })
      .then(data => {

        const daily = data.list.filter(item =>
          item.dt_txt.includes("12:00:00")
        );

        setForecast(daily);
      });
    } catch (error) {
      alert("Error fetching forecast data: ", error);
    }
    

  }, [lat, lon]);

  if (!forecast.length) return null;
  return (
    <>
      <h2 className="forecast-title">5-Day Forecast</h2>
      <div className="forecast-container">
        {forecast.map((day, index) => {
          const date = day.dt_txt.split(" ")[0];
            return (
              <div className="forecast-card" key={index}>
                <h3>{date}</h3>
                <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} alt="weather icon" />
                <p className="temp-main">
                  {Math.round(day.main.temp)}°C
                </p>
                <p className="temp-range">
                  H: {Math.round(day.main.temp_max)}°  
                  L: {Math.round(day.main.temp_min)}°
                </p>
              </div>
            );
        })}
      </div>
    </>
  );
}

export default WeatherForecast;
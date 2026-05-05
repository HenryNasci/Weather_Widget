import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SearchBar from './components/Searchbar'
import WeatherCard from './components/WeatherCard'
import WeatherForecast from './components/WeatherForecast'
import FunnyCard from './components/FunnyCard'
import './App.css'

import NotFound from './components/NotFound'
import About from './About'
import Navbar from './components/Navbar'

function Home() {

  const [city_name, setCity] = useState("");
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [city, setCityData] = useState(null);
  const [currentLoc, setCurrentLoc] = useState(null);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  // Fetch weather data when latitude or longitude changes
  useEffect(() => {
    if (!API_KEY){
      alert("API key is missing. Please set the VITE_WEATHER_API_KEY environment variable.");
      return;
    }

    if(!lat || !lon) {
      setCurrentLoc(true);
      return;
    }
    else {
      try {
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`)
          .then(response =>{ 
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json(); })
          .then(data => {
            setCityData(data);
          });
      } catch (error) {
        alert("Error fetching weather data: ", error);
      }
    }
  }, [lat, lon]);

  // get current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        setLat(position.coords.latitude);
        setLon(position.coords.longitude);
        setCurrentLoc(true);
      });
    }
  }, []);

  return (
    <main className="main">
      <div className="weather-forecast">
        <h1>Weather Forecast</h1>
        <div className="search-container">
          <SearchBar onSearch={(city, lat, lon, currentLoc) => {
            setCity(city);
            setLat(lat);
            setLon(lon);
            setCurrentLoc(currentLoc);
          }} />
        </div>
        <WeatherCard city={city} currentLoc={currentLoc} />
      </div>
      <div className="weather-details">
        {lat && lon && <WeatherForecast lat={lat} lon={lon} />}
        <FunnyCard city={city} />
      </div>
    </main>
  )
}

// Main App component with routing
function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App

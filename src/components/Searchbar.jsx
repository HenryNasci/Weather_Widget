import { useState } from "react";
import './Searchbar.css'

function SearchBar({ onSearch }) {

    const [city, setCity] = useState("");
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    // Fetch city name from OpenWeatherMap API to get latitude and longitude
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!API_KEY){
            alert("API key is missing. Please set the VITE_WEATHER_API_KEY environment variable.");
            return;
        }
        try{
            fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`)
            .then(response => { 
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json(); })
            .then(data => {
                if (data.length > 0) {
                    const lat = data[0].lat;
                    const lon = data[0].lon;
                    const currentLoc = false;
                    onSearch(city, lat, lon, currentLoc);
                }
                if (data.length === 0) {
                    alert("City not found. Please try again.");
                }
            });
        }catch (error) {
            alert("Error fetching city data: ", error);
        }
        
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Search city..."
                value={city}
                onChange={(e)=>setCity(e.target.value)}
                className="search"
                />
            <button type="submit" className="search-button">
                Search
            </button>
        </form>
    );

}

export default SearchBar;
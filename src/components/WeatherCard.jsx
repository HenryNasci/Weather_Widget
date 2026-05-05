import './WeatherCard.css';

function WeatherCard({ city, currentLoc }) {
    if (!city) return null;
        return (
            <>
                <div className="card">
                    {currentLoc ? <h3>Current Location</h3> : null}
                    <h2>{city.name}, {city.sys.country}</h2>
                    <img
                    src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
                    />
                    <h1>{Math.round(city.main.temp)}°C</h1>
                    <p className='feelsLike'>Feels like: {Math.round(city.main.feels_like)}°C</p>
                    <p>{city.weather[0].description}</p>
                    <p>Humidity: {city.main.humidity}%</p>
                    <p>Wind: {city.wind.speed} km/h</p>
                </div>
            </>
    );

}

export default WeatherCard;
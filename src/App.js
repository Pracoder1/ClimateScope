import React, {useState, useEffect} from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('Lagos');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);

  const API_KEY = '4d159ea39b99ac9556550ff17d20a7ec'

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`);

      if(!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(city.trim()) {
      fetchWeather(city);
    }
  }

  return (
    <div className='app'>
      <div className='weather-container'>
        <h1>Weather App</h1>
        <form className='search-form' onSubmit={handleSubmit}>
          <input type='text'
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder='Enter city name...'
          className='city-input'
          />
          <button className='search-btn'>
            {loading ? 'Loading...' : 'Search'}
          </button>
        </form>
        
        {loading && (
          <div className='loading'>
            <p>Loading weather data...</p>
          </div>
        )}

        {error && (
          <div className='error'>
            <p>Error: {error}</p>
          </div>
        )}

        {weather && !loading && !error && (
          <div className="weather-card">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="weather-main">
              <img 
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
                alt={weather.weather[0].description}
                className="weather-icon"
              />
              <div className="temperature">
                <span className="temp-value">{Math.round(weather.main.temp)}°C</span>
                <span className="temp-description">{weather.weather[0].description}</span>
              </div>
            </div>
            
            <div className="weather-details">
              <div className="detail-item">
                <span className="detail-label">Feels like</span>
                <span className="detail-value">{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Wind Speed</span>
                <span className="detail-value">{weather.wind.speed} m/s</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Pressure</span>
                <span className="detail-value">{weather.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App;
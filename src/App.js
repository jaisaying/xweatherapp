import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  // Removed the unused 'error' state variable

  const API_KEY = 'cf6cae627141447e9e6113102230410'; // Your API key
  const API_URL = 'https://api.weatherapi.com/v1/current.json';

  const searchWeather = async (cityName) => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setWeatherData(null);

    try {
      const response = await axios.get(API_URL, {
        params: {
          key: API_KEY,
          q: cityName
        }
      });
      
      setWeatherData(response.data);
    } catch (err) {
      // Show alert directly without storing in state
      alert('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>XWeatherApp</h1>
      </header>
      
      <main className="main-content">
        <SearchBar onSearch={searchWeather} />
        
        {loading && (
          <p className="loading-message">Loading data...</p>
        )}
        
        {weatherData && !loading && (
          <div className="weather-cards">
            <WeatherCard 
              title="Temperature" 
              value={`${weatherData.current.temp_c}°C`} 
            />
            <WeatherCard 
              title="Humidity" 
              value={`${weatherData.current.humidity}%`} 
            />
            <WeatherCard 
              title="Condition" 
              value={weatherData.current.condition.text} 
            />
            <WeatherCard 
              title="Wind Speed" 
              value={`${weatherData.current.wind_kph} kph`} 
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
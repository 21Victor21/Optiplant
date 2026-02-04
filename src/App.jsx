import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)

  const fetchWeather = async () => {
    const apiKey = "cf8b56bcf8ecb228cc4abae0346663be";
    const city = "La Garde";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      setWeather(data);
    }
  }

  useEffect(() => {
    fetchWeather();
  }, [])

  const formatTime = (timestamp) => new Date(timestamp * 1000).toLocaleTimeString('fr-FR');

  // Si pas de données, on n'affiche rien du tout pour l'instant
  if (!weather) return null;

  return (
    <>
      <div>
        <h1>OptiPlant</h1>
        <div className="card">
          <h2>Météo à {weather.name}, {weather.sys.country}</h2>
          <p className="description">{weather.weather[0].description}</p>
          
          <div className="weather-grid">
            <div className="weather-item">
              <strong>Température:</strong> {weather.main.temp} °C
            </div>
            <div className="weather-item">
              <strong>Ressenti:</strong> {weather.main.feels_like} °C
            </div>
            <div className="weather-item">
              <strong>Humidité:</strong> {weather.main.humidity} %
            </div>
            <div className="weather-item">
              <strong>Pression:</strong> {weather.main.pressure} hPa
            </div>
            <div className="weather-item">
              <strong>Vent:</strong> {weather.wind.speed} m/s
            </div>
            <div className="weather-item">
              <strong>Nuages:</strong> {weather.clouds.all} %
            </div>
            <div className="weather-item">
              <strong>Lever du soleil:</strong> {formatTime(weather.sys.sunrise)}
            </div>
            <div className="weather-item">
              <strong>Coucher du soleil:</strong> {formatTime(weather.sys.sunset)}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

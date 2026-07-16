import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudSun } from '@fortawesome/free-solid-svg-icons';
import { CurrentWeatherCard } from '../../components/CurrentWeatherCard/CurrentWeatherCard';
import { HourlyForecast } from '../../components/HourlyForecast/HourlyForecast';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { UnitToggle } from '../../components/UnitToggle/UnitToggle';
import { WeeklyForecast } from '../../components/WeeklyForecast/WeeklyForecast';
import { useWeather } from '../../hooks/useWeather';
import type { TemperatureUnit } from '../../types/weather';
import './WeatherScreen.css';

export function WeatherScreen() {
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>('celsius');
  const { weather, isLoading, error, searchWeather } = useWeather('Athens');

  return (
    <main className="weather-screen">
      <div className="weather-screen-glow weather-screen-glow-left" />
      <div className="weather-screen-glow weather-screen-glow-right" />
      <div className="weather-screen-content">
        <header className="weather-screen-header">
          <a className="weather-screen-brand" href="/" aria-label="Skyline weather home">
            <span className="weather-screen-brand-icon">
              <FontAwesomeIcon icon={faCloudSun} aria-hidden="true" />
            </span>
            <span>
              <strong>Skyline</strong>
              <small>Weather intelligence</small>
            </span>
          </a>
          <SearchBar isLoading={isLoading} onSearch={searchWeather} />
          <UnitToggle selectedUnit={temperatureUnit} onChange={setTemperatureUnit} />
        </header>

        {isLoading && !weather && (
          <section className="weather-screen-state" aria-live="polite">
            <span className="weather-screen-loader" />
            <h1>Checking the skies</h1>
            <p>Loading the latest forecast for Athens…</p>
          </section>
        )}

        {error && (
          <section className="weather-screen-state weather-screen-error" role="alert">
            <span>!</span>
            <h1>Forecast unavailable</h1>
            <p>{error}</p>
          </section>
        )}

        {weather && !error && (
          <div className={`weather-screen-dashboard ${isLoading ? 'weather-screen-dashboard-loading' : ''}`} aria-busy={isLoading}>
            <CurrentWeatherCard
              current={weather.current}
              location={weather.location}
              temperatureUnit={temperatureUnit}
            />
            <div className="weather-screen-forecast-grid">
              <HourlyForecast items={weather.hourly} temperatureUnit={temperatureUnit} />
              <WeeklyForecast items={weather.daily} temperatureUnit={temperatureUnit} />
            </div>
          </div>
        )}

        <footer className="weather-screen-footer">
          <span>Live forecast data</span>
          <span aria-hidden="true">•</span>
          <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Powered by Open-Meteo</a>
        </footer>
      </div>
    </main>
  );
}

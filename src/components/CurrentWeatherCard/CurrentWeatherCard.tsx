import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDroplet,
  faTemperatureHalf,
  faUmbrella,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import { WeatherMetric } from "../WeatherMetric/WeatherMetric";
import {
  convertTemperature,
  formatCurrentDate,
  formatWindDirection,
  getTemperatureSymbol,
  getWeatherCondition,
} from "../../utils/weather";
import "./CurrentWeatherCard.css";
import type { CurrentWeatherCardProps } from './CurrentWeatherCard.types';

export function CurrentWeatherCard({
  current,
  location,
  temperatureUnit,
}: CurrentWeatherCardProps) {
  const condition = getWeatherCondition(current.weatherCode, current.isDay);
  const temperature = convertTemperature(current.temperature, temperatureUnit);
  const apparentTemperature = convertTemperature(
    current.apparentTemperature,
    temperatureUnit,
  );
  const temperatureSymbol = getTemperatureSymbol(temperatureUnit);

  return (
    <section
      className="current-weather-card"
      aria-labelledby="current-weather-title"
    >
      <div className="current-weather-summary">
        <p className="current-weather-eyebrow">Current weather</p>
        <h1 className="current-weather-location" id="current-weather-title">
          {location.city}, {location.country}
        </h1>
        <p className="current-weather-date">
          {formatCurrentDate(current.time)}
        </p>

        <div className="current-weather-reading">
          <FontAwesomeIcon
            className="current-weather-icon"
            icon={condition.icon}
            aria-hidden="true"
          />
          <div>
            <p className="current-weather-temperature">
              {temperature}
              <span>{temperatureSymbol}</span>
            </p>
            <p className="current-weather-condition">{condition.label}</p>
          </div>
        </div>
      </div>

      <div className="current-weather-metrics">
        <WeatherMetric
          icon={faTemperatureHalf}
          label="Feels like"
          value={`${apparentTemperature}${temperatureSymbol}`}
          accentClassName="weather-metric-icon-orange"
        />
        <WeatherMetric
          icon={faDroplet}
          label="Humidity"
          value={`${current.humidity}%`}
          accentClassName="weather-metric-icon-blue"
        />
        <WeatherMetric
          icon={faWind}
          label="Wind"
          value={`${Math.round(current.windSpeed)} km/h ${formatWindDirection(current.windDirection)}`}
          accentClassName="weather-metric-icon-violet"
        />
        <WeatherMetric
          icon={faUmbrella}
          label="Precipitation"
          value={`${current.precipitation} mm`}
        />
      </div>
    </section>
  );
}

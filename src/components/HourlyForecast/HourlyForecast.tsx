import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDroplet } from '@fortawesome/free-solid-svg-icons';
import { ForecastCard } from '../ForecastCard/ForecastCard';
import { convertTemperature, formatHour, getTemperatureSymbol, getWeatherCondition } from '../../utils/weather';
import './HourlyForecast.css';
import type { HourlyForecastProps } from './HourlyForecast.types';

export function HourlyForecast({ items, temperatureUnit }: HourlyForecastProps) {
  const temperatureSymbol = getTemperatureSymbol(temperatureUnit);

  return (
    <ForecastCard
      className="hourly-forecast-card"
      eyebrow="Today"
      headingId="hourly-forecast-title"
      meta="Next 8 hours"
      title="Hourly forecast"
    >
      <div className="hourly-forecast-list">
        {items.map((item, index) => {
          const condition = getWeatherCondition(item.weatherCode);
          return (
            <article className={`hourly-forecast-item ${index === 0 ? 'hourly-forecast-item-current' : ''}`} key={item.time}>
              <p>{index === 0 ? 'Now' : formatHour(item.time)}</p>
              <FontAwesomeIcon className="hourly-forecast-icon" icon={condition.icon} title={condition.label} />
              <strong>{convertTemperature(item.temperature, temperatureUnit)}{temperatureSymbol}</strong>
              <span><FontAwesomeIcon icon={faDroplet} aria-hidden="true" /> {item.precipitationProbability}%</span>
            </article>
          );
        })}
      </div>
    </ForecastCard>
  );
}

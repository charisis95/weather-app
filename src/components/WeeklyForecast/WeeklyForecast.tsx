import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDroplet } from '@fortawesome/free-solid-svg-icons';
import { ForecastCard } from '../ForecastCard/ForecastCard';
import { convertTemperature, formatWeekday, getTemperatureSymbol, getWeatherCondition } from '../../utils/weather';
import './WeeklyForecast.css';
import type { WeeklyForecastProps } from './WeeklyForecast.types';

export function WeeklyForecast({ items, temperatureUnit }: WeeklyForecastProps) {
  const temperatureSymbol = getTemperatureSymbol(temperatureUnit);

  return (
    <ForecastCard
      className="weekly-forecast-card"
      eyebrow="Outlook"
      headingId="weekly-forecast-title"
      title="7-day forecast"
    >
      <div className="weekly-forecast-list">
        {items.map((item, index) => {
          const condition = getWeatherCondition(item.weatherCode);
          return (
            <article className="weekly-forecast-item" key={item.date}>
              <div className="weekly-forecast-day">
                <strong>{index === 0 ? 'Today' : formatWeekday(item.date, true)}</strong>
                <span>{new Date(`${item.date}T12:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
              </div>
              <div className="weekly-forecast-condition">
                <FontAwesomeIcon icon={condition.icon} title={condition.label} />
                <span>{condition.label}</span>
              </div>
              <span className="weekly-forecast-rain"><FontAwesomeIcon icon={faDroplet} aria-hidden="true" /> {item.precipitationProbability}%</span>
              <div className="weekly-forecast-temperature">
                <strong>{convertTemperature(item.highTemperature, temperatureUnit)}{temperatureSymbol}</strong>
                <span>{convertTemperature(item.lowTemperature, temperatureUnit)}°</span>
              </div>
            </article>
          );
        })}
      </div>
    </ForecastCard>
  );
}

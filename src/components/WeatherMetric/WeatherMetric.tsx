import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './WeatherMetric.css';
import type { WeatherMetricProps } from './WeatherMetric.types';

export function WeatherMetric({ icon, label, value, accentClassName = '' }: WeatherMetricProps) {
  return (
    <div className="weather-metric">
      <span className={`weather-metric-icon ${accentClassName}`}>
        <FontAwesomeIcon icon={icon} aria-hidden="true" />
      </span>
      <span className="weather-metric-copy">
        <span className="weather-metric-label">{label}</span>
        <strong className="weather-metric-value">{value}</strong>
      </span>
    </div>
  );
}

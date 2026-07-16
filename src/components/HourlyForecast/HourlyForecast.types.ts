import type { HourlyForecast as HourlyForecastItem, TemperatureUnit } from '../../types/weather';

export interface HourlyForecastProps {
  items: HourlyForecastItem[];
  temperatureUnit: TemperatureUnit;
}

import type { DailyForecast, TemperatureUnit } from '../../types/weather';

export interface WeeklyForecastProps {
  items: DailyForecast[];
  temperatureUnit: TemperatureUnit;
}

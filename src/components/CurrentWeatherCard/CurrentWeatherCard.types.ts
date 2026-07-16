import type { CurrentWeather, TemperatureUnit, WeatherLocation } from '../../types/weather';

export interface CurrentWeatherCardProps {
  current: CurrentWeather;
  location: WeatherLocation;
  temperatureUnit: TemperatureUnit;
}

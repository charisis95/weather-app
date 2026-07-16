import {
  faBolt,
  faCloud,
  faCloudRain,
  faCloudShowersHeavy,
  faCloudSun,
  faSmog,
  faSnowflake,
  faSun,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import type { TemperatureUnit } from '../types/weather';

export interface WeatherCondition {
  label: string;
  icon: IconDefinition;
}

export const getWeatherCondition = (code: number, isDay = true): WeatherCondition => {
  if (code === 0) return { label: isDay ? 'Clear sky' : 'Clear night', icon: faSun };
  if (code <= 2) return { label: 'Partly cloudy', icon: faCloudSun };
  if (code === 3) return { label: 'Overcast', icon: faCloud };
  if (code === 45 || code === 48) return { label: 'Foggy', icon: faSmog };
  if (code >= 51 && code <= 57) return { label: 'Light drizzle', icon: faCloudRain };
  if (code >= 61 && code <= 67) return { label: 'Rain', icon: faCloudShowersHeavy };
  if (code >= 71 && code <= 77) return { label: 'Snow', icon: faSnowflake };
  if (code >= 80 && code <= 82) return { label: 'Rain showers', icon: faCloudShowersHeavy };
  if (code >= 85 && code <= 86) return { label: 'Snow showers', icon: faSnowflake };
  if (code >= 95) return { label: 'Thunderstorm', icon: faBolt };
  return { label: 'Mixed conditions', icon: faCloudSun };
};

export const convertTemperature = (temperature: number, unit: TemperatureUnit): number =>
  unit === 'fahrenheit' ? Math.round((temperature * 9) / 5 + 32) : Math.round(temperature);

export const getTemperatureSymbol = (unit: TemperatureUnit): string =>
  unit === 'fahrenheit' ? '°F' : '°C';

export const formatHour = (dateTime: string): string =>
  new Date(dateTime).toLocaleTimeString([], { hour: 'numeric' });

export const formatWeekday = (date: string, long = false): string =>
  new Date(`${date}T12:00:00`).toLocaleDateString([], { weekday: long ? 'long' : 'short' });

export const formatCurrentDate = (dateTime: string): string =>
  new Date(dateTime).toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

export const formatWindDirection = (degrees: number): string => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degrees / 45) % directions.length];
};

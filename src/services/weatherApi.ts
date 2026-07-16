import type { WeatherData, WeatherLocation } from '../types/weather';
import type { ForecastResponse, GeocodingResponse } from './weatherApi.types';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

const fetchJson = async <T>(url: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('The weather service is unavailable right now. Please try again.');
  }

  return response.json() as Promise<T>;
};

const findLocation = async (query: string, signal?: AbortSignal): Promise<WeatherLocation> => {
  const params = new URLSearchParams({ name: query, count: '1', language: 'en', format: 'json' });
  const data = await fetchJson<GeocodingResponse>(`${GEOCODING_API_URL}?${params}`, signal);
  const result = data.results?.[0];

  if (!result) {
    throw new Error(`We couldn't find “${query}”. Try a city or region name.`);
  }

  return {
    city: result.name,
    country: result.country,
    region: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
  };
};

const getForecast = async (location: WeatherLocation, signal?: AbortSignal): Promise<WeatherData> => {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'is_day',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation_probability'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });
  const data = await fetchJson<ForecastResponse>(`${FORECAST_API_URL}?${params}`, signal);
  const firstHourlyIndex = Math.max(0, data.hourly.time.findIndex((time) => time >= data.current.time));

  return {
    location,
    current: {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      isDay: data.current.is_day === 1,
    },
    hourly: data.hourly.time.slice(firstHourlyIndex, firstHourlyIndex + 8).map((time, index) => ({
      time,
      temperature: data.hourly.temperature_2m[firstHourlyIndex + index],
      weatherCode: data.hourly.weather_code[firstHourlyIndex + index],
      precipitationProbability: data.hourly.precipitation_probability[firstHourlyIndex + index],
    })),
    daily: data.daily.time.map((date, index) => ({
      date,
      weatherCode: data.daily.weather_code[index],
      highTemperature: data.daily.temperature_2m_max[index],
      lowTemperature: data.daily.temperature_2m_min[index],
      precipitationProbability: data.daily.precipitation_probability_max[index],
    })),
  };
};

export const fetchWeather = async (query: string, signal?: AbortSignal): Promise<WeatherData> => {
  const location = await findLocation(query, signal);
  return getForecast(location, signal);
};

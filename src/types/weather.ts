export type TemperatureUnit = 'celsius' | 'fahrenheit';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface WeatherLocation extends Coordinates {
  city: string;
  country: string;
  region?: string;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitation: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
  isDay: boolean;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  highTemperature: number;
  lowTemperature: number;
  precipitationProbability: number;
}

export interface WeatherData {
  location: WeatherLocation;
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

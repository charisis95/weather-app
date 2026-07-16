import type { WeatherData } from '../types/weather';

export interface UseWeatherResult {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  searchWeather: (query: string) => Promise<void>;
}

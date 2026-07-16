import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchWeather } from '../services/weatherApi';
import type { WeatherData } from '../types/weather';
import type { UseWeatherResult } from './useWeather.types';

export const useWeather = (initialLocation: string): UseWeatherResult => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const searchWeather = useCallback(async (query: string) => {
    abortControllerRef.current?.abort();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;
    setIsLoading(true);
    setError(null);

    try {
      const weatherData = await fetchWeather(query, abortController.signal);
      setWeather(weatherData);
    } catch (requestError) {
      if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
      setError(requestError instanceof Error ? requestError.message : 'Something went wrong.');
    } finally {
      if (abortControllerRef.current === abortController) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    fetchWeather(initialLocation, abortController.signal)
      .then(setWeather)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
        setError(requestError instanceof Error ? requestError.message : 'Something went wrong.');
      })
      .finally(() => {
        if (abortControllerRef.current === abortController) setIsLoading(false);
      });

    return () => {
      abortController.abort();
      if (abortControllerRef.current === abortController) abortControllerRef.current = null;
    };
  }, [initialLocation]);

  return { weather, isLoading, error, searchWeather };
};

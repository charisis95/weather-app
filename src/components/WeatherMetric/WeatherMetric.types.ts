import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface WeatherMetricProps {
  icon: IconDefinition;
  label: string;
  value: string;
  accentClassName?: string;
}

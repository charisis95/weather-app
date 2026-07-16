import type { TemperatureUnit } from '../../types/weather';

export interface UnitToggleProps {
  selectedUnit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
}

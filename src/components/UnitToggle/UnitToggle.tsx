import './UnitToggle.css';
import type { TemperatureUnit } from '../../types/weather';
import type { UnitToggleProps } from './UnitToggle.types';

const units: { label: string; value: TemperatureUnit }[] = [
  { label: '°C', value: 'celsius' },
  { label: '°F', value: 'fahrenheit' },
];

export function UnitToggle({ selectedUnit, onChange }: UnitToggleProps) {
  return (
    <div className="unit-toggle" aria-label="Temperature unit">
      {units.map((unit) => (
        <button
          key={unit.value}
          className={`unit-toggle-button ${selectedUnit === unit.value ? 'unit-toggle-button-active' : ''}`}
          type="button"
          onClick={() => onChange(unit.value)}
          aria-pressed={selectedUnit === unit.value}
        >
          {unit.label}
        </button>
      ))}
    </div>
  );
}

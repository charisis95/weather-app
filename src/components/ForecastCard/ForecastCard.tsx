import "./ForecastCard.css";
import type { ForecastCardProps } from './ForecastCard.types';

export function ForecastCard({
  children,
  className,
  eyebrow,
  headingId,
  meta,
  title,
}: ForecastCardProps) {
  return (
    <section className={`forecast-card ${className}`} aria-labelledby={headingId}>
      <div className="forecast-card-header">
        <div>
          <p className="forecast-card-eyebrow">{eyebrow}</p>
          <h2 id={headingId}>{title}</h2>
        </div>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </section>
  );
}

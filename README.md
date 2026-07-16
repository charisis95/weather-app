# Skyline Weather

Skyline is a responsive React weather dashboard with current conditions, an hourly outlook, and a seven-day forecast for cities around the world.

## Live Demo

[View the live application](https://weather-app-brown-ten-35.vercel.app/)

## Main features

- City search with validation and clear error feedback
- Current temperature, conditions, humidity, wind, and precipitation
- Eight-hour and seven-day forecasts
- Celsius and Fahrenheit display controls
- Loading, error, and successful data states
- Responsive layouts for mobile, tablet, laptop, and desktop
- Keyless weather data integration through Open-Meteo

## Technology stack

- React 19
- TypeScript
- Vite 8
- ESLint 10 with TypeScript and React Hooks rules
- Font Awesome
- Open-Meteo Forecast and Geocoding APIs
- Vitest and React Testing Library

## Installation

```bash
npm install
npm run dev
```

The Vite development server runs at `http://localhost:5173` by default.

Node.js 20.19 or newer is required. No environment variables or API keys are required. Weather and location data are fetched from the public Open-Meteo APIs.

## Commands

```bash
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

## Folder structure

```text
src/
  components/    Reusable interface components and their styles/types
  hooks/         Weather request state and lifecycle logic
  screens/       Page-level composition and responsive styling
  services/      Open-Meteo API integration
  types/         Shared weather data models
  utils/         Weather display and formatting helpers
  main.tsx       Vite application entry point
```

## User roles

Skyline is a public weather dashboard and does not require authentication or user roles.

# TokTok Farm — AgriSmart Dashboard

A responsive React + Vite frontend for an IoT crop recommendation system.
Pure JavaScript (JSX), no TypeScript. White & clean theme with emerald accents.

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Backend contract

The dashboard expects a Flask API gateway at:

```
GET http://127.0.0.1:5000/api/dashboard-data
Authorization: Bearer <token>
```

Response shape:

```json
{
  "latest_reading": {
    "N": 78, "P": 46, "K": 42,
    "temperature": 26.4, "humidity": 71,
    "ph": 6.4, "rainfall": 152
  },
  "recommended_crop": "rice",
  "history": [
    {
      "timestamp": "2026-07-07T09:00:00Z",
      "N": 75, "P": 44, "K": 41,
      "temperature": 25.9, "humidity": 69,
      "ph": 6.3, "rainfall": 148
    }
  ]
}
```

If the gateway is unreachable, the UI automatically falls back to sample
telemetry and labels itself "Demo telemetry" in the navbar and connection
pulse, so the interface never appears broken while the backend is offline.

## Structure

```
src/
  api/client.js          Fetch wrapper + Bearer auth
  data/cropMeta.js        22 crop labels + 7 parameter metadata
  hooks/useDashboardData.js  Polling + recommendation state
  components/              Navbar, Hero, SensorGrid, InferencePanel,
                            RecommendationShowcase, AnalyticsPanel,
                            TrendChart, AboutPanel, Footer
  styles/responsive.css    Grid breakpoints
  index.css                Design tokens (color, type, radius, shadow)
```

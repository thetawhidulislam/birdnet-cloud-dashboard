# BirdNET Cloud Dashboard

Next.js (App Router) scaffold for the BirdNET Cloud project, with routing for
all 8 pages and a shared sidebar/topbar shell. Currently wired to mock data
in `lib/mockData.ts` — swap that for real fetch calls to your FastAPI backend
(`GET /dashboard`, `GET /detections`, `GET /species`, `GET /devices`, etc.)
when you're ready.

## Pages

| Route         | Page                |
|---------------|----------------------|
| `/`           | Dashboard (home)     |
| `/live`       | Live Detection       |
| `/species`    | Species Library      |
| `/audio`      | Audio Files          |
| `/map`        | Map (Leaflet + OSM)  |
| `/analytics`  | Analytics (Chart.js) |
| `/devices`    | ESP32 Devices        |
| `/settings`   | Settings             |

## Design system

- **Palette**: dark "field instrument panel" background (`#121814`) with a
  dawn-gold primary accent (`#E8A33D`), sage-green for healthy/online states
  (`#6FA98C`), sky-blue for info (`#5B8AA6`), and rust for alerts (`#C4593B`).
- **Type**: Fraunces (display), Inter (body), JetBrains Mono (data/timestamps/
  confidence readouts — everything numeric reads like telemetry).
- **Signature element**: the animated waveform mark (`components/Waveform.tsx`)
  used in the sidebar logo and the Live Detection listening indicator.

All tokens live in `tailwind.config.ts` — change colors/fonts there and they
propagate everywhere.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Next steps to wire up the real backend

1. Replace the arrays in `lib/mockData.ts` with `fetch()` calls to your
   FastAPI endpoints (e.g. `GET /dashboard`, `GET /detections`).
2. Add authentication (NextAuth.js or a simple JWT flow) in front of the
   whole `app/` tree if you want the Login step from your "Version 1" plan.
3. Wire the Play/Download buttons on Audio Files and Live Detection to your
   actual `uploads/` audio file URLs.
4. Point the Map's `lat`/`lng` values at your real device GPS coordinates.
5. Replace the Settings form's static values with real `GET/POST /settings`
   calls.

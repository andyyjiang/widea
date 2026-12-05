# Shit List

USC campus bathroom rankings: a live map that shows where you are and walks you to the nearest decent bathroom, 1–10 bubble ratings, private ranked lists, and optional public reviews.

- Live site: https://andyyjiang.github.io/widea/#usc (deployed by `.github/workflows/shit-list-pages.yml` on every push to `main` that touches `shit-list/`)
- Map: MapLibre GL with free OpenFreeMap tiles (no API key). Walking routes from the public OSRM foot router at routing.openstreetmap.de.
- Building locations come from OpenStreetMap. The bathrooms in `src/data.js` come from `reports/Best USC bathrooms.md` (r/USC threads and USC’s all-gender restroom list).
- Ratings and lists are saved in the browser (`src/store.js`). Swap that file for a real backend (e.g. Supabase) to share public reviews between people.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173/#usc. Location works on localhost; on other hosts it needs https.

## Files

- `src/main.js`: app shell, views, rating modal, lists, email gate
- `src/map.js`: map, pins, blue dot, geolocation, walking routes
- `src/data.js`: campuses, buildings, bathrooms
- `src/store.js`: persistence
- `src/style.css`: styles

# FORGE — Hybrid Workout Log

A local-first workout logger PWA based on the supplied 6-day hybrid recomposition plan. Your workouts, cardio and body metrics are stored in IndexedDB on this device. No account, server or cloud sync is used.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `hybrid-workout-log` (or change `base` in `vite.config.ts` to match your repository name).
2. Push this project to the `main` branch.
3. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. The included workflow builds and deploys the app on every push to `main`.
5. Open `https://YOUR-USERNAME.github.io/hybrid-workout-log/`.

The Vite base path is configured for a repository named `hybrid-workout-log`. If you use a different repository name, update the base path in `vite.config.ts`.

## Install on iPhone

Open the deployed site in Safari → Share → Add to Home Screen. Open it once while online so the app shell can be cached. The app is designed to work offline after initial load/install.

## Data and backups

- Data is stored locally in IndexedDB in the browser on this device.
- Use **Settings → Export full JSON backup** regularly. Keep the downloaded file in iCloud Drive or another location outside the browser.
- To recover, install/open the app, choose **Restore / merge backup**, and select the JSON file.
- Restore replaces local records only after confirmation; merge imports records by stable IDs and avoids duplicates.
- Workout history can also be exported as CSV from the History tab.
- Clearing website data, uninstalling the browser, or switching devices can erase the local database. An external backup is required for recovery.

## Notes

The routine is fixed to Monday–Saturday with Sunday recovery. Missed sessions do not shift the plan. Prescribed set counts are defaults and can be adjusted during logging. The app currently tracks load/reps/RPE per set, cardio sessions and optional body metrics.

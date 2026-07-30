# NoMash Library - FIT5032 Lab 11

This branch deploys the cumulative NoMash Library Vue application to Cloudflare Pages. It
retains the Lab 10 OpenWeather and JSON API work and adds production deployment support for
Vue Router history URLs such as `/WeatherCheck`.

## Lab 11 Features

- Deploys the Vue/Vite project from the `lab11` Git branch to Cloudflare Pages.
- Uses `npm run build` and publishes the generated `dist` directory.
- Includes `public/_redirects` so direct visits and refreshes on Vue Router URLs load the app.
- Uses HTTPS for OpenWeather requests and weather icons to avoid mixed-content blocking.
- Reads the OpenWeather API key from the Cloudflare build environment.
- Retains authentication, Firestore, Cloud Functions, weather search and JSON API pages.

## Branch

```sh
git switch lab11
git status
```

## Local Setup

```sh
npm install
npm run dev
```

Create `.env.local` from `.env.example` and enter the local Firebase and OpenWeather values.
Never commit `.env.local` or a real API key.

## Cloudflare Pages Build Settings

```text
Production branch: lab11
Framework preset: Vue
Build command: npm run build
Build output directory: dist
Root directory: /
```

Add `VITE_OPENWEATHER_API_KEY` and the required `VITE_FIREBASE_*` values under the Pages
project's environment variables before redeploying. Vite substitutes these values at build
time, so changing a variable requires a new deployment.

## Deployment Checks

1. Open the generated `*.pages.dev` URL.
2. Open `/WeatherCheck` using the navigation.
3. Search for `Clayton, AU` and confirm the city, Celsius temperature and icon appear.
4. Refresh the browser while still on `/WeatherCheck`.
5. Open the complete `/WeatherCheck` URL in a new tab to verify the SPA fallback.

The full Cloudflare, screenshot, Git and PDF workflow is documented in
`LAB11_SUBMISSION_GUIDE.md`.

## Main Lab 11 Files

```text
public/_redirects
src/router/index.js
src/services/weatherService.js
src/views/WeatherView.vue
src/components/BHeader.vue
.env.example
```

## Verification

```sh
npm run build
Get-Content dist/_redirects
```

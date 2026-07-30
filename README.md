# NoMash Library - FIT5032 Lab 10

This branch extends the cumulative library application with an external weather API and
two local JSON API views.

## Lab 10 Features

- Requests browser geolocation and displays current-location weather.
- Searches weather by city and country code, such as `Clayton, AU`.
- Uses the OpenWeather Geocoding API before requesting current weather by coordinates.
- Requests metric units so temperatures are returned directly in Celsius.
- Displays the matching OpenWeather icon, description, temperature, humidity and wind.
- Builds author and book statistics from `src/assets/json/authors.json`.
- Displays all six famous works as JSON at `GetAllBookAPI`.
- Keeps OpenWeather credentials in `.env.local` instead of source control.
- Retains the completed Lab 7-Lab 9 authentication, Firestore and Cloud Functions work.

## Branch

```sh
git switch lab10
```

Lab 10 branches from the latest completed Lab 9 commit, so the Cloud Functions work remains
available as the cumulative base without mixing uncommitted Lab 9 changes into this branch.

## Install

```sh
npm install
```

Axios is already listed in `package.json`.

## OpenWeather Setup

1. Create or activate an account at OpenWeather.
2. Copy the API key from the account API Keys page.
3. Add the following line to `.env.local`:

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key
```

4. Restart Vite after changing the environment file.

Never add `.env.local` or a real API key to Git. New OpenWeather keys can take time to
activate.

## Run

```sh
npm run dev
```

Main Lab 10 routes:

```text
/WeatherCheck
/CountBookAPI
/GetAllBookAPI
```

On the weather page, allow browser location access to demonstrate current-location weather.
City search uses the example `Clayton, AU`.

## Main Lab 10 Files

```text
src/services/weatherService.js
src/services/authorApiService.js
src/views/WeatherView.vue
src/views/CountBookAPIView.vue
src/views/GetAllBookAPIView.vue
src/router/index.js
src/components/BHeader.vue
.env.example
```

The full API-key, browser permission, screenshot, Git and PDF workflow is documented in
`LAB10_SUBMISSION_GUIDE.md`.

## Verification

```sh
npm run build
npx eslint src/services/weatherService.js src/services/authorApiService.js src/views/WeatherView.vue
```

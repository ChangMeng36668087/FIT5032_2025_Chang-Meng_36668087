<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  getWeatherByCity,
  getWeatherByCoordinates,
  weatherApiConfigured,
  weatherErrorMessage,
  weatherIconUrl
} from '@/services/weatherService'

const city = ref('Clayton, AU')
const weatherData = ref(null)
const loading = ref(false)
const error = ref('')
const resultSource = ref('')

const temperature = computed(() =>
  weatherData.value ? Math.round(weatherData.value.main.temp) : null
)

const feelsLike = computed(() =>
  weatherData.value ? Math.round(weatherData.value.main.feels_like) : null
)

const iconUrl = computed(() => weatherIconUrl(weatherData.value?.weather?.[0]?.icon))

const locationLabel = computed(() => {
  if (!weatherData.value) return ''
  const searched = weatherData.value.searchedLocation
  if (searched) {
    return [searched.name, searched.state, searched.country].filter(Boolean).join(', ')
  }
  return `${weatherData.value.name}, ${weatherData.value.sys.country}`
})

const setWeather = (data, source) => {
  weatherData.value = data
  resultSource.value = source
}

const searchByCity = async () => {
  loading.value = true
  error.value = ''

  try {
    setWeather(await getWeatherByCity(city.value), 'City search')
  } catch (requestError) {
    error.value = weatherErrorMessage(requestError)
    console.error('[Lab 10] City weather request failed:', requestError)
  } finally {
    loading.value = false
  }
}

const fetchCurrentLocationWeather = () => {
  error.value = ''

  if (!weatherApiConfigured) {
    error.value = 'Add VITE_OPENWEATHER_API_KEY to .env.local and restart Vite.'
    return
  }

  if (!navigator.geolocation) {
    error.value = 'Geolocation is not supported by this browser. Search by city instead.'
    return
  }

  loading.value = true
  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      try {
        setWeather(
          await getWeatherByCoordinates({
            latitude: coords.latitude,
            longitude: coords.longitude
          }),
          'Current location'
        )
      } catch (requestError) {
        error.value = weatherErrorMessage(requestError)
        console.error('[Lab 10] Current-location weather request failed:', requestError)
      } finally {
        loading.value = false
      }
    },
    (locationError) => {
      loading.value = false
      error.value =
        locationError.code === locationError.PERMISSION_DENIED
          ? 'Location permission was denied. Search by city instead.'
          : 'Your current location could not be determined. Search by city instead.'
    },
    {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000
    }
  )
}

onMounted(fetchCurrentLocationWeather)
</script>

<template>
  <div class="container weather-width">
    <header class="mb-4">
      <p class="section-label mb-2">OpenWeather API</p>
      <h1 class="page-heading mb-2">Current Weather</h1>
      <p class="text-secondary mb-0">Search by city or use your browser's current location.</p>
    </header>

    <section class="search-panel" aria-labelledby="weather-search-title">
      <h2 id="weather-search-title" class="h4 mb-3">Search Weather by City</h2>
      <form class="search-row" @submit.prevent="searchByCity">
        <div>
          <label for="weather-city" class="form-label">City and country code</label>
          <input
            id="weather-city"
            v-model.trim="city"
            type="text"
            class="form-control"
            placeholder="Clayton, AU"
            autocomplete="off"
            required
          />
        </div>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Loading...' : 'Search' }}
        </button>
        <button
          type="button"
          class="btn btn-outline-secondary"
          :disabled="loading"
          @click="fetchCurrentLocationWeather"
        >
          Use My Location
        </button>
      </form>
    </section>

    <div v-if="error" class="alert alert-danger mt-3 mb-0" role="alert">{{ error }}</div>

    <section v-if="weatherData" class="weather-result mt-4" aria-live="polite">
      <div class="result-heading">
        <div>
          <span class="source-label">{{ resultSource }}</span>
          <h2 class="h3 mb-1">{{ locationLabel }}</h2>
          <p class="weather-description mb-0">
            {{ weatherData.weather[0].description }}
          </p>
        </div>
        <img :src="iconUrl" :alt="`${weatherData.weather[0].description} icon`" />
      </div>

      <div class="weather-metrics">
        <div class="temperature-block">
          <strong>{{ temperature }}°C</strong>
          <span>Current temperature</span>
        </div>
        <div>
          <span>Feels like</span>
          <strong>{{ feelsLike }}°C</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{{ weatherData.main.humidity }}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{{ weatherData.wind.speed }} m/s</strong>
        </div>
      </div>
    </section>

    <section v-else-if="loading" class="loading-panel mt-4" aria-live="polite">
      Loading current weather...
    </section>
  </div>
</template>

<style scoped>
.weather-width {
  max-width: 960px;
}

.search-panel,
.weather-result,
.loading-panel {
  border: 1px solid #dbe3ec;
  background: #fff;
  padding: 1.5rem;
}

.search-panel {
  border-left: 5px solid #0d6efd;
}

.search-row {
  display: grid;
  grid-template-columns: minmax(260px, 1fr) auto auto;
  align-items: end;
  gap: 0.75rem;
}

.result-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.result-heading img {
  width: 100px;
  height: 100px;
  object-fit: contain;
}

.source-label {
  display: inline-block;
  color: #12633a;
  background: #e8f5ec;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  padding: 0.25rem 0.5rem;
}

.weather-description {
  color: #64748b;
  text-transform: capitalize;
}

.weather-metrics {
  display: grid;
  grid-template-columns: 1.4fr repeat(3, minmax(0, 1fr));
  border-top: 1px solid #dbe3ec;
  margin-top: 1rem;
}

.weather-metrics > div {
  display: grid;
  gap: 0.3rem;
  padding: 1rem;
}

.weather-metrics > div + div {
  border-left: 1px solid #dbe3ec;
}

.weather-metrics span {
  color: #64748b;
  font-size: 0.85rem;
}

.weather-metrics strong {
  color: #183153;
  font-size: 1.15rem;
}

.temperature-block strong {
  color: #0d6efd;
  font-size: 2rem;
}

@media (max-width: 767.98px) {
  .search-row {
    grid-template-columns: 1fr;
  }

  .search-row .btn {
    width: 100%;
  }

  .weather-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .weather-metrics > div + div {
    border-left: 0;
  }

  .weather-metrics > div:nth-child(even) {
    border-left: 1px solid #dbe3ec;
  }

  .weather-metrics > div:nth-child(n + 3) {
    border-top: 1px solid #dbe3ec;
  }
}
</style>

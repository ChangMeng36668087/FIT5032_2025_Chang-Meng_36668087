import axios from 'axios'

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
const weatherEndpoint = 'https://api.openweathermap.org/data/2.5/weather'
const geocodingEndpoint = 'https://api.openweathermap.org/geo/1.0/direct'

export const weatherApiConfigured =
  typeof apiKey === 'string' && apiKey.trim().length > 0

const requireApiKey = () => {
  if (!weatherApiConfigured) {
    throw new Error('Add VITE_OPENWEATHER_API_KEY to .env.local and restart Vite.')
  }
}

const getCurrentWeather = async (latitude, longitude) => {
  requireApiKey()

  const { data } = await axios.get(weatherEndpoint, {
    timeout: 15000,
    params: {
      lat: latitude,
      lon: longitude,
      appid: apiKey,
      units: 'metric'
    }
  })

  return data
}

export const getWeatherByCoordinates = async ({ latitude, longitude }) =>
  getCurrentWeather(latitude, longitude)

export const getWeatherByCity = async (cityQuery) => {
  requireApiKey()
  const query = cityQuery.trim()
  if (!query) throw new Error('Enter a city and country code, for example Clayton, AU.')

  const { data: locations } = await axios.get(geocodingEndpoint, {
    timeout: 15000,
    params: {
      q: query,
      limit: 1,
      appid: apiKey
    }
  })

  if (!locations.length) {
    throw new Error(`No location was found for "${query}".`)
  }

  const [location] = locations
  const weather = await getCurrentWeather(location.lat, location.lon)

  return {
    ...weather,
    searchedLocation: {
      name: location.name,
      state: location.state ?? '',
      country: location.country
    }
  }
}

export const weatherIconUrl = (iconCode) =>
  iconCode ? `https://openweathermap.org/img/wn/${iconCode}@2x.png` : ''

export const weatherErrorMessage = (error) => {
  const status = error?.response?.status

  if (status === 401) return 'OpenWeather rejected the API key. Check that it is active.'
  if (status === 404) return 'OpenWeather could not find that location.'
  if (status === 429) return 'The OpenWeather request limit was reached. Try again later.'
  if (error?.code === 'ECONNABORTED') return 'The weather request timed out.'
  if (error?.message === 'Network Error') {
    return 'OpenWeather could not be reached. Check your network connection.'
  }

  return error?.message ?? 'Weather data could not be loaded.'
}

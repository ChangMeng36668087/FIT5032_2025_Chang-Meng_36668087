import axios from 'axios'

const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID
const region = import.meta.env.VITE_FUNCTIONS_REGION || 'us-central1'
const emulatorHost = import.meta.env.VITE_FUNCTIONS_EMULATOR_HOST || '127.0.0.1'
const emulatorPort = import.meta.env.VITE_FUNCTIONS_EMULATOR_PORT || '5001'
const useEmulator = import.meta.env.VITE_USE_FUNCTIONS_EMULATOR === 'true'

const defaultBaseUrl = useEmulator
  ? `http://${emulatorHost}:${emulatorPort}/${projectId}/${region}`
  : `https://${region}-${projectId}.cloudfunctions.net`

const endpoint = (override, functionName) => {
  if (override) return override
  if (!projectId) {
    throw new Error('Firebase project ID is missing from .env.local.')
  }
  return `${defaultBaseUrl}/${functionName}`
}

const requestOptions = {
  timeout: 15000,
  headers: { Accept: 'application/json' }
}

export const getBookCount = async () => {
  const url = endpoint(import.meta.env.VITE_COUNT_BOOKS_URL, 'countBooks')
  const { data } = await axios.get(url, requestOptions)

  if (!Number.isInteger(data?.count)) {
    throw new Error('The countBooks function returned an invalid response.')
  }

  return data
}

export const getBookMarketplaceQuote = async ({ licence, limit }) => {
  const url = endpoint(
    import.meta.env.VITE_BOOK_MARKETPLACE_URL,
    'bookDataMarketplace'
  )
  const { data } = await axios.get(url, {
    ...requestOptions,
    params: { licence, limit }
  })

  if (!data?.offer || !Array.isArray(data?.preview)) {
    throw new Error('The marketplace function returned an invalid response.')
  }

  return data
}

export const cloudFunctionErrorMessage = (error) => {
  if (error?.code === 'ECONNABORTED') {
    return 'The cloud function request timed out. Check the emulator or deployed URL.'
  }

  if (error?.response?.data?.error) return error.response.data.error

  if (error?.message === 'Network Error') {
    return 'The cloud function could not be reached. Check CORS, VPN and the function URL.'
  }

  return error?.message ?? 'The cloud function request failed.'
}

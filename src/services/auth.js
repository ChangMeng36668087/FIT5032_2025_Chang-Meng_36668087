import { readonly, ref } from 'vue'

const AUTH_STORAGE_KEY = 'lab5-authenticated'
const authenticated = ref(sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true')

export const isAuthenticated = readonly(authenticated)

export const login = (username, password) => {
  const credentialsAreValid = username === 'library' && password === 'Vue123!'

  authenticated.value = credentialsAreValid
  sessionStorage.setItem(AUTH_STORAGE_KEY, String(credentialsAreValid))

  return credentialsAreValid
}

export const logout = () => {
  authenticated.value = false
  sessionStorage.removeItem(AUTH_STORAGE_KEY)
}

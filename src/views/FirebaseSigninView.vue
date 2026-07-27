<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { firebaseConfigured } from '@/Firebase/init'
import { firebaseErrorMessage, signInFirebaseUser } from '@/services/firebaseAuth'

const route = useRoute()
const router = useRouter()
const submitting = ref(false)
const errorMessage = ref('')

const form = reactive({
  email: '',
  password: ''
})

const signIn = async () => {
  errorMessage.value = ''
  submitting.value = true

  try {
    await signInFirebaseUser(form.email.trim(), form.password)
    const destination =
      typeof route.query.redirect === 'string' ? route.query.redirect : '/dashboard'
    await router.push(destination)
  } catch (error) {
    errorMessage.value = firebaseErrorMessage(error)
    console.error('[Lab 7] Firebase login failed:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="container auth-width">
    <header class="text-center mb-4">
      <p class="section-label mb-2">Firebase Authentication</p>
      <h1 class="page-heading">Sign In</h1>
      <p class="text-secondary mb-0">Use a registered Reader or Librarian account.</p>
    </header>

    <div v-if="route.query.registered === 'true'" class="alert alert-success" role="status">
      Account created in Firebase. Sign in with the new credentials.
    </div>

    <div v-if="!firebaseConfigured" class="alert alert-warning" role="alert">
      Firebase is not configured yet. Complete <code>.env.local</code> and restart Vite.
    </div>

    <section class="form-panel">
      <form @submit.prevent="signIn">
        <div class="mb-3">
          <label for="firebase-login-email" class="form-label">Email</label>
          <input
            id="firebase-login-email"
            v-model.trim="form.email"
            type="email"
            class="form-control"
            autocomplete="email"
            required
          />
        </div>

        <div class="mb-3">
          <label for="firebase-login-password" class="form-label">Password</label>
          <input
            id="firebase-login-password"
            v-model="form.password"
            type="password"
            class="form-control"
            autocomplete="current-password"
            required
          />
        </div>

        <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
          {{ errorMessage }}
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100"
          :disabled="submitting || !firebaseConfigured"
        >
          {{ submitting ? 'Signing in...' : 'Sign in via Firebase' }}
        </button>
      </form>

      <p class="text-center text-secondary mb-0 mt-3">
        Need an account?
        <RouterLink :to="{ name: 'FirebaseRegister' }">Register</RouterLink>
      </p>
    </section>
  </div>
</template>

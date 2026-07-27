<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { firebaseConfigured } from '@/Firebase/init'
import { firebaseErrorMessage, registerFirebaseUser } from '@/services/firebaseAuth'

const router = useRouter()
const submitting = ref(false)
const errorMessage = ref('')

const form = reactive({
  displayName: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'reader'
})

const register = async () => {
  errorMessage.value = ''

  if (form.password !== form.confirmPassword) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  submitting.value = true
  try {
    await registerFirebaseUser({
      displayName: form.displayName.trim(),
      email: form.email.trim(),
      password: form.password,
      selectedRole: form.role
    })
    await router.push({ name: 'FirebaseLogin', query: { registered: 'true' } })
  } catch (error) {
    errorMessage.value = firebaseErrorMessage(error)
    console.error('[Lab 7] Firebase registration failed:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="container auth-width">
    <header class="text-center mb-4">
      <p class="section-label mb-2">Firebase Authentication</p>
      <h1 class="page-heading">Create an Account</h1>
      <p class="text-secondary mb-0">Register a Reader or Librarian account for Lab 7.</p>
    </header>

    <div v-if="!firebaseConfigured" class="alert alert-warning" role="alert">
      Firebase is not configured yet. Complete <code>.env.local</code> using
      <code>.env.example</code>, then restart the development server.
    </div>

    <section class="form-panel">
      <form @submit.prevent="register">
        <div class="mb-3">
          <label for="register-name" class="form-label">Display name</label>
          <input
            id="register-name"
            v-model.trim="form.displayName"
            class="form-control"
            autocomplete="name"
            required
          />
        </div>

        <div class="mb-3">
          <label for="register-email" class="form-label">Email</label>
          <input
            id="register-email"
            v-model.trim="form.email"
            type="email"
            class="form-control"
            autocomplete="email"
            required
          />
        </div>

        <div class="row g-3 mb-3">
          <div class="col-12 col-md-6">
            <label for="register-password" class="form-label">Password</label>
            <input
              id="register-password"
              v-model="form.password"
              type="password"
              class="form-control"
              minlength="6"
              autocomplete="new-password"
              required
            />
          </div>

          <div class="col-12 col-md-6">
            <label for="register-confirm-password" class="form-label">Confirm password</label>
            <input
              id="register-confirm-password"
              v-model="form.confirmPassword"
              type="password"
              class="form-control"
              minlength="6"
              autocomplete="new-password"
              required
            />
          </div>
        </div>

        <div class="mb-3">
          <label for="register-role" class="form-label">System role</label>
          <select id="register-role" v-model="form.role" class="form-select" required>
            <option value="reader">Reader</option>
            <option value="librarian">Librarian</option>
          </select>
          <div class="form-text">Create one account for each role for the D/HD screenshots.</div>
        </div>

        <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
          {{ errorMessage }}
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100"
          :disabled="submitting || !firebaseConfigured"
        >
          {{ submitting ? 'Creating account...' : 'Save to Firebase' }}
        </button>
      </form>

      <p class="text-center text-secondary mb-0 mt-3">
        Already registered?
        <RouterLink :to="{ name: 'FirebaseLogin' }">Sign in</RouterLink>
      </p>
    </section>
  </div>
</template>

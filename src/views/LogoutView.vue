<script setup>
import { ref } from 'vue'
import {
  currentFirebaseUser,
  currentUserRole,
  firebaseErrorMessage,
  signOutFirebaseUser
} from '@/services/firebaseAuth'

const signedOut = ref(false)
const signingOut = ref(false)
const errorMessage = ref('')

const completeLogout = async () => {
  signingOut.value = true
  errorMessage.value = ''

  try {
    await signOutFirebaseUser()
    signedOut.value = true
  } catch (error) {
    errorMessage.value = firebaseErrorMessage(error)
    console.error('[Lab 7] Firebase logout failed:', error)
  } finally {
    signingOut.value = false
  }
}
</script>

<template>
  <div class="container logout-width text-center">
    <section class="form-panel">
      <template v-if="!signedOut">
        <p class="section-label mb-2">Firebase Authentication</p>
        <h1 class="page-heading">Log Out</h1>
        <p class="text-secondary">
          Signed in as <strong>{{ currentFirebaseUser?.email }}</strong>
          <span class="d-block">Role: {{ currentUserRole }}</span>
        </p>
        <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
        <button type="button" class="btn btn-danger" :disabled="signingOut" @click="completeLogout">
          {{ signingOut ? 'Signing out...' : 'Confirm log out' }}
        </button>
      </template>

      <template v-else>
        <p class="logout-mark mb-2">Signed out</p>
        <h1 class="page-heading">Firebase Session Ended</h1>
        <p class="text-secondary">
          The current user is now <code>null</code>. Keep DevTools Console visible for the required
          screenshot.
        </p>
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <RouterLink :to="{ name: 'FirebaseLogin' }" class="btn btn-primary">
            Sign in again
          </RouterLink>
          <RouterLink :to="{ name: 'Home' }" class="btn btn-outline-secondary">
            Return home
          </RouterLink>
        </div>
      </template>
    </section>
  </div>
</template>

<style scoped>
.logout-width {
  max-width: 640px;
}

.logout-mark {
  color: #198754;
  font-size: 1.1rem;
  font-weight: 700;
}
</style>

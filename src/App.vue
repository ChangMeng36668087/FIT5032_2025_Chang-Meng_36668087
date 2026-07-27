<script setup>
import BHeader from './components/BHeader.vue'
import { firebaseConfigured } from './Firebase/init'
</script>

<template>
  <div class="app-shell">
    <BHeader />
    <div v-if="!firebaseConfigured" class="container mt-3">
      <div class="alert alert-warning mb-0" role="alert">
        <strong>Firebase setup required:</strong> create <code>.env.local</code> from
        <code>.env.example</code> and restart the Vite server.
      </div>
    </div>
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}

.main-content {
  padding: 2rem 0 4rem;
}
</style>

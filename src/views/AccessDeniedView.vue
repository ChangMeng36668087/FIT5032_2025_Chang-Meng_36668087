<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const loginDestination = computed(() => ({
  name: 'Login',
  query: typeof route.query.redirect === 'string' ? { redirect: route.query.redirect } : {},
}))
</script>

<template>
  <div class="container denied-width text-center">
    <section class="form-panel">
      <p class="status-code mb-2">403</p>
      <h1 class="page-heading">Access Denied</h1>
      <p class="text-secondary mb-4">
        The About page is restricted to authenticated library members. Please log in to continue.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-2">
        <RouterLink :to="loginDestination" class="btn btn-primary">Go to Login</RouterLink>
        <RouterLink to="/" class="btn btn-outline-secondary">Return Home</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.denied-width {
  max-width: 620px;
}

.status-code {
  color: #b42318;
  font-size: 2.5rem;
  font-weight: 700;
}
</style>

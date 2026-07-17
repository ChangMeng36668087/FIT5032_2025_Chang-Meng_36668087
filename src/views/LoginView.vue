<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '@/services/auth'

const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const loginError = ref('')

const submitLogin = () => {
  if (!login(username.value, password.value)) {
    loginError.value = 'Invalid username or password.'
    return
  }

  const destination = typeof route.query.redirect === 'string' ? route.query.redirect : '/about'
  router.push(destination)
}
</script>

<template>
  <div class="container login-width">
    <header class="text-center mb-4">
      <h1 class="page-heading">Member Login</h1>
      <p class="text-secondary">Sign in to open the protected About page.</p>
    </header>

    <section class="form-panel">
      <form @submit.prevent="submitLogin">
        <div class="mb-3">
          <label for="login-username" class="form-label">Username</label>
          <input id="login-username" v-model.trim="username" class="form-control" required />
        </div>

        <div class="mb-3">
          <label for="login-password" class="form-label">Password</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            class="form-control"
            required
          />
        </div>

        <div v-if="loginError" class="alert alert-danger py-2" role="alert">
          {{ loginError }}
        </div>

        <button type="submit" class="btn btn-primary w-100">Login</button>
      </form>

      <p class="demo-credentials mb-0 mt-3">
        Demo credentials: <strong>library</strong> / <strong>Vue123!</strong>
      </p>
    </section>
  </div>
</template>

<style scoped>
.login-width {
  max-width: 520px;
}

.demo-credentials {
  color: #64748b;
  font-size: 0.9rem;
  text-align: center;
}
</style>

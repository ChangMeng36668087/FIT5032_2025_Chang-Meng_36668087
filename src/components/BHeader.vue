<template>
  <header class="site-header border-bottom">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
      <RouterLink class="brand" to="/">NoMash Library</RouterLink>

      <nav aria-label="Primary navigation">
        <ul class="nav nav-pills align-items-center gap-1">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link">Home (Week 5)</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/about" class="nav-link">About</RouterLink>
          </li>
          <li v-if="!isAuthenticated" class="nav-item">
            <RouterLink to="/login" class="nav-link">Login</RouterLink>
          </li>
          <li v-else class="nav-item">
            <button type="button" class="nav-link logout-button" @click="handleLogout">
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAuthenticated, logout } from '@/services/auth'

const router = useRouter()

const handleLogout = () => {
  logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.site-header {
  background: #fff;
}

.brand {
  color: #183153;
  font-size: 1.15rem;
  font-weight: 700;
  text-decoration: none;
}

.nav-link {
  color: #334155;
}

.nav-link.router-link-exact-active {
  color: #fff;
  background: #0d6efd;
}

.logout-button {
  border: 0;
  background: transparent;
}

@media (max-width: 575.98px) {
  .site-header .container {
    justify-content: center !important;
  }
}
</style>

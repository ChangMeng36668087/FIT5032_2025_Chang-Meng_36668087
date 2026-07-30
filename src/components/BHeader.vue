<template>
  <header class="site-header border-bottom">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
      <RouterLink class="brand" to="/">NoMash Library</RouterLink>

      <nav aria-label="Primary navigation">
        <ul class="nav nav-pills align-items-center justify-content-center gap-1">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link">Home (Lab 12)</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/about" class="nav-link">About</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/WeatherCheck" class="nav-link">Weather</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/CountBookAPI" class="nav-link">API Stats</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/GetAllBookAPI" class="nav-link">All Books</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/book-count" class="nav-link">Cloud Count</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/data-marketplace" class="nav-link">Data Market</RouterLink>
          </li>
          <template v-if="!currentFirebaseUser">
            <li class="nav-item">
              <RouterLink to="/register" class="nav-link">Register</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/firebase-login" class="nav-link">Firebase Login</RouterLink>
            </li>
          </template>
          <template v-else>
            <li class="nav-item">
              <RouterLink to="/addbook" class="nav-link">Add Book</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/dashboard" class="nav-link">Dashboard</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/logout" class="nav-link">Log out</RouterLink>
            </li>
            <li class="user-summary">
              <span class="role-badge">{{ roleLabel }}</span>
              <span>{{ currentFirebaseUser.email }}</span>
            </li>
          </template>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { currentFirebaseUser, currentUserRole } from '@/services/firebaseAuth'

const roleLabel = computed(() => (currentUserRole.value === 'librarian' ? 'Librarian' : 'Reader'))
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
  font-size: 0.9rem;
  padding: 0.45rem 0.65rem;
}

.nav-link.router-link-exact-active {
  color: #fff;
  background: #0d6efd;
}

.user-summary {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: #475569;
  font-size: 0.85rem;
  padding: 0 0.25rem;
}

.role-badge {
  color: #fff;
  background: #198754;
  border-radius: 4px;
  font-weight: 700;
  padding: 0.25rem 0.45rem;
}

@media (max-width: 575.98px) {
  .site-header .container {
    justify-content: center !important;
  }

  .user-summary {
    flex-basis: 100%;
    justify-content: center;
  }
}
</style>

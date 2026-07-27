<script setup>
import { computed } from 'vue'
import { currentFirebaseUser, currentUserRole } from '@/services/firebaseAuth'

const roleLabel = computed(() => (currentUserRole.value === 'librarian' ? 'Librarian' : 'Reader'))

const dashboardCopy = computed(() =>
  currentUserRole.value === 'librarian'
    ? {
        title: 'Librarian Dashboard',
        description: 'You are signed in with staff access for collection management.',
        permissions: ['Review catalogue records', 'Manage borrowing services', 'Support readers']
      }
    : {
        title: 'Reader Dashboard',
        description: 'You are signed in with member access to library resources.',
        permissions: ['Browse the catalogue', 'View borrowing history', 'Access member resources']
      }
)
</script>

<template>
  <div class="container content-width">
    <section class="form-panel role-layout">
      <div>
        <span
          class="badge mb-3"
          :class="currentUserRole === 'librarian' ? 'text-bg-primary' : 'text-bg-success'"
        >
          {{ roleLabel }} role
        </span>
        <h1 class="page-heading">{{ dashboardCopy.title }}</h1>
        <p class="lead mb-2">{{ dashboardCopy.description }}</p>
        <p class="text-secondary mb-0">
          Current Firebase user: <strong>{{ currentFirebaseUser?.email }}</strong>
        </p>
      </div>

      <div>
        <h2 class="h5">Available actions</h2>
        <ul class="list-group list-group-flush">
          <li
            v-for="permission in dashboardCopy.permissions"
            :key="permission"
            class="list-group-item"
          >
            {{ permission }}
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.role-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(260px, 0.8fr);
  gap: 2rem;
}

@media (max-width: 767.98px) {
  .role-layout {
    grid-template-columns: 1fr;
  }
}
</style>

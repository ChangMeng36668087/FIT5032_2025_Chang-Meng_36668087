<template>
  <main class="lab4-shell">
    <nav class="container pt-4" aria-label="Lab 4 activity views">
      <div class="nav nav-tabs justify-content-center">
        <button
          v-for="stage in stages"
          :key="stage.id"
          type="button"
          class="nav-link"
          :class="{ active: activeStage === stage.id }"
          :aria-selected="activeStage === stage.id"
          @click="activeStage = stage.id"
        >
          {{ stage.label }}
        </button>
      </div>
    </nav>

    <component :is="activeComponent" />
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import ActivityOneForm from '../components/lab4/ActivityOneForm.vue'
import ActivityTwoForm from '../components/lab4/ActivityTwoForm.vue'
import ValidatedUserTable from '../components/lab4/ValidatedUserTable.vue'

const stages = [
  { id: 'activity-1', label: 'Activity 1', component: ActivityOneForm },
  { id: 'activity-2', label: 'Activity 2', component: ActivityTwoForm },
  { id: 'activity-3', label: 'Activity 3 & Task 4.2', component: ValidatedUserTable },
]

const activeStage = ref('activity-3')
const activeComponent = computed(
  () => stages.find((stage) => stage.id === activeStage.value)?.component,
)
</script>

<style scoped>
.lab4-shell {
  min-height: 100vh;
  background: #fff;
}

.nav-tabs {
  flex-wrap: wrap;
  gap: 0.25rem;
}

.nav-link {
  color: #495057;
}

.nav-link.active {
  color: #0d6efd;
  font-weight: 600;
}
</style>

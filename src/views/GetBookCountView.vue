<script setup>
import { ref } from 'vue'
import { cloudFunctionErrorMessage, getBookCount } from '@/services/cloudFunctionService'

const count = ref(null)
const countedAt = ref('')
const loading = ref(false)
const error = ref('')

const fetchBookCount = async () => {
  loading.value = true
  error.value = ''

  try {
    const result = await getBookCount()
    count.value = result.count
    countedAt.value = result.countedAt
  } catch (requestError) {
    count.value = null
    error.value = cloudFunctionErrorMessage(requestError)
    console.error('[Lab 9] countBooks request failed:', requestError)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container page-width">
    <header class="mb-4">
      <p class="section-label mb-2">Firebase Cloud Functions</p>
      <h1 class="page-heading mb-2">Book Counter</h1>
      <p class="text-secondary mb-0">
        The browser calls a deployed HTTP function that counts documents in Firestore.
      </p>
    </header>

    <section class="counter-panel" aria-live="polite">
      <button type="button" class="btn btn-primary" :disabled="loading" @click="fetchBookCount">
        {{ loading ? 'Counting...' : 'Get Book Count' }}
      </button>

      <div v-if="count !== null" class="result-block">
        <span class="result-number">{{ count }}</span>
        <div>
          <h2 class="h4 mb-1">Total number of books</h2>
          <p class="text-secondary mb-0">Live result from the <code>books</code> collection.</p>
        </div>
      </div>

      <div v-if="countedAt" class="small text-secondary">
        Function response time: {{ new Date(countedAt).toLocaleString() }}
      </div>

      <div v-if="error" class="alert alert-danger mb-0" role="alert">{{ error }}</div>
    </section>
  </div>
</template>

<style scoped>
.page-width {
  max-width: 820px;
}

.counter-panel {
  border: 1px solid #dbe3ec;
  border-left: 5px solid #0d6efd;
  background: #fff;
  padding: 1.5rem;
}

.result-block {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
}

.result-number {
  min-width: 4.5rem;
  color: #fff;
  background: #198754;
  border-radius: 6px;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  padding: 1rem 0.75rem;
}

.small,
.alert {
  margin-top: 1rem;
}
</style>

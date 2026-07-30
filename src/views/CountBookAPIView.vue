<script setup>
import { onMounted, ref } from 'vue'
import { getAuthorStatisticsResponse } from '@/services/authorApiService'

const loading = ref(true)
const error = ref('')
const apiResponse = ref(null)

const getApiData = () => {
  loading.value = true
  error.value = ''

  try {
    apiResponse.value = getAuthorStatisticsResponse()
  } catch (requestError) {
    error.value = `Error loading authors data: ${requestError.message}`
    console.error('[Lab 10] Author statistics request failed:', requestError)
  } finally {
    loading.value = false
  }
}

onMounted(getApiData)

defineExpose({ getApiData })
</script>

<template>
  <div class="container api-width">
    <header class="mb-4">
      <p class="section-label mb-2">Local JSON API</p>
      <h1 class="page-heading mb-2">Count Book API</h1>
      <p class="text-secondary mb-0">Author and book statistics from authors.json.</p>
    </header>

    <div v-if="loading" class="alert alert-info">Loading API response...</div>
    <div v-else-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <section v-else class="api-response" aria-label="Author statistics JSON response">
      <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
    </section>
  </div>
</template>

<style scoped>
.api-width {
  max-width: 960px;
}

.api-response {
  border: 1px solid #dbe3ec;
  border-left: 5px solid #0d6efd;
  background: #fff;
  padding: 1.25rem;
}

pre {
  color: #183153;
  margin: 0;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>

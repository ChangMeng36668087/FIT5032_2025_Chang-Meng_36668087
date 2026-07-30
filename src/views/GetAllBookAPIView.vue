<script setup>
import { onMounted, ref } from 'vue'
import { getAllBooksResponse } from '@/services/authorApiService'

const apiResponse = ref(null)

onMounted(() => {
  apiResponse.value = getAllBooksResponse()
})
</script>

<template>
  <div class="container api-width">
    <header class="mb-4">
      <p class="section-label mb-2">Local JSON API</p>
      <h1 class="page-heading mb-2">GetAllBookAPI</h1>
      <p class="text-secondary mb-0">Every famous work is returned as a book record.</p>
    </header>

    <section v-if="apiResponse" class="api-response" aria-label="All books JSON response">
      <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
    </section>
  </div>
</template>

<style scoped>
.api-width {
  max-width: 1080px;
}

.api-response {
  border: 1px solid #dbe3ec;
  border-left: 5px solid #198754;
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

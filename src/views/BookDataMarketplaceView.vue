<script setup>
import { computed, reactive, ref } from 'vue'
import {
  cloudFunctionErrorMessage,
  getBookMarketplaceQuote
} from '@/services/cloudFunctionService'

const request = reactive({
  licence: 'academic',
  limit: 10
})

const quote = ref(null)
const loading = ref(false)
const error = ref('')

const formattedTotal = computed(() => {
  if (!quote.value) return ''
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: quote.value.offer.currency
  }).format(quote.value.offer.totalPrice)
})

const loadQuote = async () => {
  loading.value = true
  error.value = ''

  try {
    quote.value = await getBookMarketplaceQuote(request)
  } catch (requestError) {
    quote.value = null
    error.value = cloudFunctionErrorMessage(requestError)
    console.error('[Lab 9] marketplace request failed:', requestError)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container market-width">
    <header class="mb-4">
      <p class="section-label mb-2">Firestore Data Product</p>
      <h1 class="page-heading mb-2">Library Data Marketplace</h1>
      <p class="text-secondary mb-0">
        Create a live quote for a privacy-safe JSON package generated from Firestore book data.
      </p>
    </header>

    <div class="market-layout">
      <section class="request-panel" aria-labelledby="quote-options">
        <h2 id="quote-options" class="h4">Quote options</h2>

        <div class="mb-3">
          <label for="licence" class="form-label">Licence</label>
          <select id="licence" v-model="request.licence" class="form-select">
            <option value="academic">Academic - AUD 1.50 per record</option>
            <option value="commercial">Commercial - AUD 3.25 per record</option>
          </select>
        </div>

        <div class="mb-4">
          <label for="record-limit" class="form-label">Maximum records</label>
          <input
            id="record-limit"
            v-model.number="request.limit"
            type="number"
            class="form-control"
            min="1"
            max="25"
            step="1"
          />
        </div>

        <button type="button" class="btn btn-primary w-100" :disabled="loading" @click="loadQuote">
          {{ loading ? 'Preparing quote...' : 'Get Live Data Quote' }}
        </button>

        <div v-if="error" class="alert alert-danger mt-3 mb-0" role="alert">{{ error }}</div>
      </section>

      <section class="quote-panel" aria-live="polite">
        <div v-if="!quote" class="empty-state">
          <h2 class="h4">No quote generated</h2>
          <p class="text-secondary mb-0">
            Select a licence and request a quote from the cloud function.
          </p>
        </div>

        <template v-else>
          <div class="quote-heading">
            <div>
              <p class="section-label mb-1">Live Firestore quote</p>
              <h2 class="h3 mb-0">{{ quote.offer.product }}</h2>
            </div>
            <span class="licence-badge">{{ quote.offer.licence }}</span>
          </div>

          <div class="metric-grid">
            <div>
              <span>Records</span>
              <strong>{{ quote.offer.recordCount }}</strong>
            </div>
            <div>
              <span>Price per record</span>
              <strong>AUD {{ quote.offer.pricePerRecord.toFixed(2) }}</strong>
            </div>
            <div>
              <span>Total quote</span>
              <strong>{{ formattedTotal }}</strong>
            </div>
          </div>

          <h3 class="h5 mt-4">Dataset preview</h3>
          <div class="table-responsive">
            <table class="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">ISBN</th>
                  <th scope="col">Book name</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="book in quote.preview" :key="`${book.isbn}-${book.name}`">
                  <td>{{ book.isbn }}</td>
                  <td>{{ book.name }}</td>
                </tr>
                <tr v-if="quote.preview.length === 0">
                  <td colspan="2" class="text-secondary">No Firestore books are available.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="privacy-note mb-0">{{ quote.delivery.privacy }}</p>
        </template>
      </section>
    </div>
  </div>
</template>

<style scoped>
.market-width {
  max-width: 1080px;
}

.market-layout {
  display: grid;
  grid-template-columns: minmax(250px, 0.75fr) minmax(0, 1.6fr);
  gap: 1.25rem;
}

.request-panel,
.quote-panel {
  border: 1px solid #dbe3ec;
  background: #fff;
  padding: 1.5rem;
}

.quote-panel {
  min-height: 370px;
}

.empty-state {
  display: grid;
  place-content: center;
  min-height: 320px;
  text-align: center;
}

.quote-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.licence-badge {
  color: #fff;
  background: #0d6efd;
  border-radius: 4px;
  font-weight: 700;
  text-transform: capitalize;
  padding: 0.35rem 0.6rem;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid #dbe3ec;
  border-bottom: 1px solid #dbe3ec;
  margin-top: 1.5rem;
}

.metric-grid div {
  display: grid;
  gap: 0.25rem;
  padding: 1rem;
}

.metric-grid div + div {
  border-left: 1px solid #dbe3ec;
}

.metric-grid span {
  color: #64748b;
  font-size: 0.85rem;
}

.metric-grid strong {
  color: #183153;
  font-size: 1.15rem;
}

.privacy-note {
  color: #32653d;
  background: #eef8f0;
  border-left: 4px solid #198754;
  margin-top: 1.25rem;
  padding: 0.75rem;
}

@media (max-width: 767.98px) {
  .market-layout {
    grid-template-columns: 1fr;
  }

  .metric-grid {
    grid-template-columns: 1fr;
  }

  .metric-grid div + div {
    border-top: 1px solid #dbe3ec;
    border-left: 0;
  }
}
</style>

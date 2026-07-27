<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import {
  bookErrorMessage,
  deleteBookRecord,
  fetchBookRecords,
  updateBookRecord
} from '@/services/bookService'

const props = defineProps({
  canManage: {
    type: Boolean,
    default: false
  },
  refreshToken: {
    type: Number,
    default: 0
  }
})

const books = ref([])
const loading = ref(false)
const errorMessage = ref('')
const statusMessage = ref('')
const editingId = ref(null)
const editForm = reactive({ isbn: '', name: '' })
const filters = reactive({
  minimumIsbn: 1000,
  direction: 'asc',
  maximumResults: 5
})

const refreshBooks = async () => {
  loading.value = true
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    books.value = await fetchBookRecords(filters)
  } catch (error) {
    errorMessage.value = bookErrorMessage(error)
    console.error('[Lab 8] Error retrieving books:', error)
  } finally {
    loading.value = false
  }
}

const beginEdit = (book) => {
  editingId.value = book.id
  editForm.isbn = book.isbn
  editForm.name = book.name
  statusMessage.value = ''
  errorMessage.value = ''
}

const cancelEdit = () => {
  editingId.value = null
}

const saveEdit = async (bookId) => {
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    await updateBookRecord(bookId, editForm)
    editingId.value = null
    statusMessage.value = 'Book updated successfully.'
    await refreshBooks()
    statusMessage.value = 'Book updated successfully.'
  } catch (error) {
    errorMessage.value = bookErrorMessage(error)
    console.error('[Lab 8] Error updating book:', error)
  }
}

const removeBook = async (book) => {
  if (!window.confirm(`Delete "${book.name}" from Firestore?`)) return

  errorMessage.value = ''
  statusMessage.value = ''

  try {
    await deleteBookRecord(book.id)
    statusMessage.value = 'Book deleted successfully.'
    await refreshBooks()
    statusMessage.value = 'Book deleted successfully.'
  } catch (error) {
    errorMessage.value = bookErrorMessage(error)
    console.error('[Lab 8] Error deleting book:', error)
  }
}

watch(
  () => props.refreshToken,
  () => refreshBooks()
)

onMounted(refreshBooks)

defineExpose({ refreshBooks })
</script>

<template>
  <section aria-labelledby="book-list-title">
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
      <div>
        <p class="section-label mb-1">Firestore Query</p>
        <h2 id="book-list-title" class="h3 mb-1">Books with ISBN &gt; {{ filters.minimumIsbn }}</h2>
        <p class="text-secondary mb-0">
          Results use <code>where</code>, <code>orderBy</code> and <code>limit</code>.
        </p>
      </div>
      <button
        type="button"
        class="btn btn-outline-primary"
        :disabled="loading"
        @click="refreshBooks"
      >
        Refresh
      </button>
    </div>

    <form class="query-toolbar mb-3" @submit.prevent="refreshBooks">
      <div>
        <label for="minimum-isbn" class="form-label">Minimum ISBN</label>
        <input
          id="minimum-isbn"
          v-model.number="filters.minimumIsbn"
          type="number"
          class="form-control"
          step="1"
          required
        />
      </div>
      <div>
        <label for="sort-direction" class="form-label">ISBN order</label>
        <select id="sort-direction" v-model="filters.direction" class="form-select">
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <div>
        <label for="result-limit" class="form-label">Limit</label>
        <select id="result-limit" v-model.number="filters.maximumResults" class="form-select">
          <option :value="3">3 books</option>
          <option :value="5">5 books</option>
          <option :value="10">10 books</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary" :disabled="loading">
        {{ loading ? 'Running...' : 'Run query' }}
      </button>
    </form>

    <div class="query-summary mb-3" aria-label="Active Firestore query">
      <code>where('isbn', '&gt;', {{ filters.minimumIsbn }})</code>
      <code>orderBy('isbn', '{{ filters.direction }}')</code>
      <code>limit({{ filters.maximumResults }})</code>
    </div>

    <div v-if="errorMessage" class="alert alert-danger" role="alert">{{ errorMessage }}</div>
    <div v-if="statusMessage" class="alert alert-success" role="status">{{ statusMessage }}</div>

    <div class="table-responsive border rounded bg-white">
      <table class="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Book name</th>
            <th scope="col">ISBN</th>
            <th v-if="canManage" scope="col" class="actions-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td :colspan="canManage ? 3 : 2" class="text-center text-secondary py-4">
              Loading books from Firestore...
            </td>
          </tr>
          <tr v-else-if="!books.length">
            <td :colspan="canManage ? 3 : 2" class="text-center text-secondary py-4">
              No books match the active query.
            </td>
          </tr>
          <tr v-for="book in books" v-else :key="book.id">
            <template v-if="editingId === book.id">
              <td>
                <label :for="`edit-name-${book.id}`" class="visually-hidden">Book name</label>
                <input
                  :id="`edit-name-${book.id}`"
                  v-model="editForm.name"
                  class="form-control"
                  required
                />
              </td>
              <td>
                <label :for="`edit-isbn-${book.id}`" class="visually-hidden">ISBN</label>
                <input
                  :id="`edit-isbn-${book.id}`"
                  v-model.number="editForm.isbn"
                  type="number"
                  class="form-control"
                  step="1"
                  required
                />
              </td>
              <td class="actions-column">
                <div class="d-flex flex-wrap gap-2">
                  <button type="button" class="btn btn-sm btn-success" @click="saveEdit(book.id)">
                    Save
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-secondary"
                    @click="cancelEdit"
                  >
                    Cancel
                  </button>
                </div>
              </td>
            </template>
            <template v-else>
              <td>{{ book.name }}</td>
              <td>{{ book.isbn }}</td>
              <td v-if="canManage" class="actions-column">
                <div class="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-primary"
                    @click="beginEdit(book)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-danger"
                    @click="removeBook(book)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </template>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.query-toolbar {
  display: grid;
  grid-template-columns: minmax(150px, 1fr) minmax(150px, 1fr) minmax(120px, 0.7fr) auto;
  align-items: end;
  gap: 0.75rem;
}

.query-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.query-summary code {
  color: #334155;
  background: #eef2f6;
  border: 1px solid #d8e0e8;
  border-radius: 4px;
  padding: 0.35rem 0.5rem;
}

.actions-column {
  width: 180px;
}

@media (max-width: 767.98px) {
  .query-toolbar {
    grid-template-columns: 1fr;
  }

  .query-toolbar .btn {
    width: 100%;
  }
}
</style>

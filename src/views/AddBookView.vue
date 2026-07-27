<script setup>
import { computed, reactive, ref } from 'vue'
import BookList from '@/components/BookList.vue'
import { addBookRecord, bookErrorMessage } from '@/services/bookService'
import { currentFirebaseUser, currentUserRole } from '@/services/firebaseAuth'

const form = reactive({
  isbn: '',
  name: ''
})

const submitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const refreshToken = ref(0)

const canManageBooks = computed(() => currentUserRole.value === 'librarian')

const addBook = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  submitting.value = true

  try {
    const addedBook = await addBookRecord(form)
    successMessage.value = `"${addedBook.name}" was added to Firestore.`
    form.isbn = ''
    form.name = ''
    refreshToken.value += 1
  } catch (error) {
    errorMessage.value = bookErrorMessage(error)
    console.error('[Lab 8] Error adding book:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="container content-width">
    <header class="mb-4">
      <p class="section-label mb-2">Cloud Firestore</p>
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <h1 class="page-heading mb-1">Add and Manage Books</h1>
          <p class="text-secondary mb-0">
            Signed in as {{ currentFirebaseUser?.email }} ({{ currentUserRole }})
          </p>
        </div>
        <span class="badge text-bg-primary">books collection</span>
      </div>
    </header>

    <section class="form-panel mb-5" aria-labelledby="add-book-title">
      <h2 id="add-book-title" class="h3">Add Book</h2>
      <p class="text-secondary">
        ISBN is converted to a number before the document is written to Firestore.
      </p>

      <div v-if="!canManageBooks" class="alert alert-info mb-0" role="alert">
        Reader accounts have query-only access. Sign in as a Librarian to add, update or delete
        books.
      </div>

      <form v-else @submit.prevent="addBook">
        <div class="row g-3 align-items-end">
          <div class="col-12 col-md-4">
            <label for="book-isbn" class="form-label">ISBN</label>
            <input
              id="book-isbn"
              v-model.number="form.isbn"
              type="number"
              class="form-control"
              min="1"
              step="1"
              required
            />
          </div>
          <div class="col-12 col-md-5">
            <label for="book-name" class="form-label">Name</label>
            <input
              id="book-name"
              v-model.trim="form.name"
              type="text"
              class="form-control"
              minlength="2"
              maxlength="120"
              required
            />
          </div>
          <div class="col-12 col-md-3">
            <button type="submit" class="btn btn-primary w-100" :disabled="submitting">
              {{ submitting ? 'Adding...' : 'Add Book' }}
            </button>
          </div>
        </div>

        <div v-if="errorMessage" class="alert alert-danger mt-3 mb-0" role="alert">
          {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="alert alert-success mt-3 mb-0" role="status">
          {{ successMessage }}
        </div>
      </form>
    </section>

    <BookList :can-manage="canManageBooks" :refresh-token="refreshToken" />
  </div>
</template>

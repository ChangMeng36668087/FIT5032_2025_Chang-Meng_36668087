<template>
  <div class="container py-5">
    <section class="row justify-content-center">
      <div class="col-12 col-lg-10 col-xl-8">
        <h1 class="text-center mb-4">User Information Form</h1>

        <form novalidate @submit.prevent="submitForm">
          <div class="row mb-3 g-3">
            <div class="col-12 col-md-6">
              <label for="lab4-username" class="form-label">Username</label>
              <input
                id="lab4-username"
                v-model.trim="formData.username"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.username }"
                :aria-invalid="Boolean(errors.username)"
                aria-describedby="username-error"
                @blur="validateUsername(true)"
                @input="validateUsername(false)"
              />
              <div v-if="errors.username" id="username-error" class="invalid-feedback">
                {{ errors.username }}
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="lab4-password" class="form-label">Password</label>
              <input
                id="lab4-password"
                v-model="formData.password"
                type="password"
                class="form-control"
                :class="{ 'is-invalid': errors.password }"
                :aria-invalid="Boolean(errors.password)"
                aria-describedby="password-error"
                @blur="validatePassword(true)"
                @input="validatePassword(false)"
              />
              <div v-if="errors.password" id="password-error" class="invalid-feedback">
                {{ errors.password }}
              </div>
            </div>
          </div>

          <div class="row mb-3 g-3 align-items-start">
            <div class="col-12 col-md-6 pt-md-4">
              <div class="form-check">
                <input
                  id="lab4-resident"
                  v-model="formData.isAustralian"
                  type="checkbox"
                  class="form-check-input"
                  :class="{ 'is-invalid': errors.resident }"
                  :aria-invalid="Boolean(errors.resident)"
                  aria-describedby="resident-error"
                  @change="validateResident(true)"
                />
                <label class="form-check-label" for="lab4-resident">
                  Australian Resident?
                </label>
                <div v-if="errors.resident" id="resident-error" class="invalid-feedback d-block">
                  {{ errors.resident }}
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="lab4-gender" class="form-label">Gender</label>
              <select
                id="lab4-gender"
                v-model="formData.gender"
                class="form-select"
                :class="{ 'is-invalid': errors.gender }"
                :aria-invalid="Boolean(errors.gender)"
                aria-describedby="gender-error"
                @change="validateGender(true)"
                @blur="validateGender(true)"
              >
                <option disabled value="">Please select</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
              <div v-if="errors.gender" id="gender-error" class="invalid-feedback">
                {{ errors.gender }}
              </div>
            </div>
          </div>

          <div class="mb-3">
            <div class="d-flex justify-content-between gap-3">
              <label for="lab4-reason" class="form-label">Reason for joining</label>
              <span class="character-count">{{ formData.reason.length }}/200</span>
            </div>
            <textarea
              id="lab4-reason"
              v-model.trim="formData.reason"
              class="form-control"
              :class="{ 'is-invalid': errors.reason }"
              :aria-invalid="Boolean(errors.reason)"
              aria-describedby="reason-error"
              rows="3"
              maxlength="200"
              @blur="validateReason(true)"
              @input="validateReason(false)"
            ></textarea>
            <div v-if="errors.reason" id="reason-error" class="invalid-feedback">
              {{ errors.reason }}
            </div>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
          </div>
        </form>
      </div>
    </section>

    <section v-if="submittedUsers.length" class="mt-5" aria-labelledby="submitted-users-title">
      <div class="d-flex align-items-end justify-content-between gap-3 mb-3">
        <div>
          <h2 id="submitted-users-title" class="h4 mb-1">Submitted User Information</h2>
          <p class="text-secondary mb-0">{{ submittedUsers.length }} submitted record(s)</p>
        </div>
      </div>

      <div class="table-shell">
        <DataTable
          :value="submittedUsers"
          data-key="id"
          :paginator="submittedUsers.length > 5"
          :rows="5"
          striped-rows
          show-gridlines
          removable-sort
          table-style="min-width: 56rem"
        >
          <Column field="username" header="Username" sortable />
          <Column field="password" header="Password" />
          <Column field="resident" header="Australian Resident" sortable />
          <Column field="gender" header="Gender" sortable />
          <Column field="reason" header="Reason" />
        </DataTable>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'

const createEmptyForm = () => ({
  username: '',
  password: '',
  isAustralian: false,
  gender: '',
  reason: '',
})

const createEmptyErrors = () => ({
  username: null,
  password: null,
  resident: null,
  gender: null,
  reason: null,
})

const formData = ref(createEmptyForm())
const errors = ref(createEmptyErrors())
const submittedUsers = ref([])
let nextId = 1

const updateError = (field, message, showError) => {
  if (!message || showError || errors.value[field]) {
    errors.value[field] = message
  }
  return !message
}

const validateUsername = (showError = true) => {
  const username = formData.value.username
  let message = null

  if (!username) {
    message = 'Username is required.'
  } else if (username.length < 3) {
    message = 'Name must be at least 3 characters.'
  }

  return updateError('username', message, showError)
}

const validatePassword = (showError = true) => {
  const password = formData.value.password
  let message = null

  if (password.length < 8) {
    message = 'Password must be at least 8 characters long.'
  } else if (!/[A-Z]/.test(password)) {
    message = 'Password must contain at least one uppercase letter.'
  } else if (!/[a-z]/.test(password)) {
    message = 'Password must contain at least one lowercase letter.'
  } else if (!/\d/.test(password)) {
    message = 'Password must contain at least one number.'
  } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    message = 'Password must contain at least one special character.'
  }

  return updateError('password', message, showError)
}

const validateResident = (showError = true) => {
  const message = formData.value.isAustralian ? null : 'Please confirm Australian residency.'
  return updateError('resident', message, showError)
}

const validateGender = (showError = true) => {
  const message = formData.value.gender ? null : 'Please select a gender.'
  return updateError('gender', message, showError)
}

const validateReason = (showError = true) => {
  const reason = formData.value.reason
  let message = null

  if (!reason) {
    message = 'Reason for joining is required.'
  } else if (reason.length < 10) {
    message = 'Reason must be at least 10 characters.'
  }

  return updateError('reason', message, showError)
}

const validateForm = () => {
  const results = [
    validateUsername(true),
    validatePassword(true),
    validateResident(true),
    validateGender(true),
    validateReason(true),
  ]

  return results.every(Boolean)
}

const submitForm = () => {
  if (!validateForm()) return

  submittedUsers.value.push({
    id: nextId++,
    username: formData.value.username,
    password: formData.value.password,
    resident: formData.value.isAustralian ? 'Yes' : 'No',
    gender: formData.value.gender,
    reason: formData.value.reason,
  })

  clearForm()
}

const clearForm = () => {
  formData.value = createEmptyForm()
  errors.value = createEmptyErrors()
}
</script>

<style scoped>
.character-count {
  color: #6c757d;
  font-size: 0.875rem;
  white-space: nowrap;
}

.table-shell {
  overflow-x: auto;
  border: 1px solid #dee2e6;
  border-radius: 6px;
}

:deep(.p-datatable-table) {
  margin: 0;
}
</style>

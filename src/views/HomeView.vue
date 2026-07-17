<script setup>
import { computed, ref } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'

const createEmptyForm = () => ({
  username: '',
  password: '',
  confirmPassword: '',
  gender: '',
  isAustralian: false,
  reason: '',
  suburb: 'Clayton',
})

const createEmptyErrors = () => ({
  username: null,
  password: null,
  confirmPassword: null,
})

const formData = ref(createEmptyForm())
const errors = ref(createEmptyErrors())
const submittedUsers = ref([])

const friendMessage = computed(() => /\bfriend\b/i.test(formData.value.reason))

const validateName = (showError) => {
  const valid = formData.value.username.trim().length >= 3
  errors.value.username = !valid && showError ? 'Name must be at least 3 characters.' : null
  return valid
}

const validatePassword = (showError) => {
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

  errors.value.password = message && showError ? message : null
  return !message
}

const validateConfirmPassword = (showError) => {
  const valid =
    Boolean(formData.value.confirmPassword) &&
    formData.value.password === formData.value.confirmPassword

  errors.value.confirmPassword = !valid && showError ? 'Passwords do not match.' : null
  return valid
}

const submitForm = () => {
  const valid = [
    validateName(true),
    validatePassword(true),
    validateConfirmPassword(true),
  ].every(Boolean)

  if (!valid) return

  submittedUsers.value.push({
    username: formData.value.username,
    isAustralian: formData.value.isAustralian ? 'Yes' : 'No',
    gender: formData.value.gender || 'Not specified',
    reason: formData.value.reason,
    suburb: formData.value.suburb,
  })
  clearForm()
}

const clearForm = () => {
  formData.value = createEmptyForm()
  errors.value = createEmptyErrors()
}
</script>

<template>
  <div class="container content-width">
    <header class="text-center mb-4">
      <h1 class="page-heading">W5. Library Registration Form</h1>
      <p class="text-secondary mb-0">Let's build more advanced features into our form.</p>
    </header>

    <section class="form-panel" aria-labelledby="registration-form-title">
      <h2 id="registration-form-title" class="visually-hidden">Library registration</h2>
      <form novalidate @submit.prevent="submitForm">
        <div class="row g-3 mb-3">
          <div class="col-12 col-md-6">
            <label for="username" class="form-label">Username</label>
            <input
              id="username"
              v-model="formData.username"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.username }"
              @blur="validateName(true)"
              @input="validateName(false)"
            />
            <div v-if="errors.username" class="invalid-feedback">{{ errors.username }}</div>
          </div>

          <div class="col-12 col-md-6">
            <label for="gender" class="form-label">Gender</label>
            <select id="gender" v-model="formData.gender" class="form-select">
              <option value="">Please select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div class="row g-3 mb-3">
          <div class="col-12 col-md-6">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              v-model="formData.password"
              type="password"
              class="form-control"
              :class="{ 'is-invalid': errors.password }"
              @blur="validatePassword(true)"
              @input="validatePassword(false)"
            />
            <div v-if="errors.password" class="invalid-feedback">{{ errors.password }}</div>
          </div>

          <div class="col-12 col-md-6">
            <label for="confirm-password" class="form-label">Confirm password</label>
            <input
              id="confirm-password"
              v-model="formData.confirmPassword"
              type="password"
              class="form-control"
              :class="{ 'is-invalid': errors.confirmPassword }"
              @blur="validateConfirmPassword(true)"
            />
            <div v-if="errors.confirmPassword" class="invalid-feedback">
              {{ errors.confirmPassword }}
            </div>
          </div>
        </div>

        <div class="form-check mb-3">
          <input
            id="isAustralian"
            v-model="formData.isAustralian"
            type="checkbox"
            class="form-check-input"
          />
          <label class="form-check-label" for="isAustralian">Australian Resident?</label>
        </div>

        <div class="mb-3">
          <label for="reason" class="form-label">Reason for joining</label>
          <textarea
            id="reason"
            v-model="formData.reason"
            class="form-control"
            rows="3"
          ></textarea>
          <p v-if="friendMessage" class="friend-message mb-0">Great to have a friend</p>
        </div>

        <div class="mb-4">
          <label for="suburb" class="form-label">Suburb</label>
          <input id="suburb" type="text" class="form-control" :value="formData.suburb" />
          <div class="form-text">One-way binding is used here for the Vue DevTools activity.</div>
        </div>

        <div class="text-center">
          <button type="submit" class="btn btn-primary me-2">Submit</button>
          <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
        </div>
      </form>
    </section>

    <section v-if="submittedUsers.length" class="mt-5" aria-labelledby="submitted-title">
      <h2 id="submitted-title" class="h4 mb-3">Registered Library Users</h2>
      <div class="table-responsive bg-white border rounded">
        <DataTable :value="submittedUsers" striped-rows table-style="min-width: 48rem">
          <Column field="username" header="Username" />
          <Column field="isAustralian" header="Australian Resident" />
          <Column field="gender" header="Gender" />
          <Column field="reason" header="Reason" />
          <Column field="suburb" header="Suburb" />
        </DataTable>
      </div>
    </section>
  </div>
</template>

<style scoped>
.friend-message {
  color: #198754;
  font-weight: 600;
  margin-top: 0.35rem;
}
</style>

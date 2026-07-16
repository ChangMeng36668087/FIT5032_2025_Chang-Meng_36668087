<template>
  <div class="container py-5">
    <section class="row justify-content-center">
      <div class="col-12 col-lg-10 col-xl-8">
        <h1 class="text-center mb-4">User Information Form</h1>

        <form @submit.prevent="submitForm">
          <div class="row mb-3 g-3">
            <div class="col-12 col-md-6">
              <label for="activity2-username" class="form-label">Username</label>
              <input
                id="activity2-username"
                v-model.trim="formData.username"
                type="text"
                class="form-control"
                required
                @input="clearValidity"
                @invalid="setUsernameValidity"
              />
            </div>

            <div class="col-12 col-md-6">
              <label for="activity2-password" class="form-label">Password</label>
              <input
                id="activity2-password"
                v-model="formData.password"
                type="password"
                class="form-control"
                required
                minlength="4"
                maxlength="10"
                @input="clearValidity"
                @invalid="setPasswordValidity"
              />
            </div>
          </div>

          <div class="row mb-3 g-3 align-items-center">
            <div class="col-12 col-md-6">
              <div class="form-check">
                <input
                  id="activity2-resident"
                  v-model="formData.isAustralian"
                  type="checkbox"
                  class="form-check-input"
                />
                <label class="form-check-label" for="activity2-resident">
                  Australian Resident?
                </label>
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="activity2-gender" class="form-label">Gender</label>
              <select
                id="activity2-gender"
                v-model="formData.gender"
                class="form-select"
                required
                @change="clearValidity"
                @invalid="setGenderValidity"
              >
                <option disabled value="">Please select</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div class="mb-3">
            <label for="activity2-reason" class="form-label">Reason for joining</label>
            <textarea
              id="activity2-reason"
              v-model.trim="formData.reason"
              class="form-control"
              rows="3"
              required
              minlength="10"
              maxlength="200"
              @input="clearValidity"
              @invalid="setReasonValidity"
            ></textarea>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
          </div>
        </form>
      </div>
    </section>

    <div v-if="submitted" class="alert alert-success mt-4 mx-auto success-message" role="status">
      The browser accepted the form because all HTML validation rules passed.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const createEmptyForm = () => ({
  username: '',
  password: '',
  isAustralian: false,
  gender: '',
  reason: '',
})

const formData = ref(createEmptyForm())
const submitted = ref(false)

const clearValidity = (event) => {
  event.target.setCustomValidity('')
}

const setUsernameValidity = (event) => {
  clearValidity(event)

  if (event.target.validity.valueMissing) {
    event.target.setCustomValidity('Username is required.')
  }
}

const setPasswordValidity = (event) => {
  clearValidity(event)

  if (event.target.validity.valueMissing) {
    event.target.setCustomValidity('Password is required.')
  } else if (event.target.validity.tooShort) {
    event.target.setCustomValidity('Password must contain at least 4 characters.')
  } else if (event.target.validity.tooLong) {
    event.target.setCustomValidity('Password must contain no more than 10 characters.')
  }
}

const setGenderValidity = (event) => {
  clearValidity(event)

  if (event.target.validity.valueMissing) {
    event.target.setCustomValidity('Please select a gender.')
  }
}

const setReasonValidity = (event) => {
  clearValidity(event)

  if (event.target.validity.valueMissing) {
    event.target.setCustomValidity('Reason for joining is required.')
  } else if (event.target.validity.tooShort) {
    event.target.setCustomValidity('Reason must contain at least 10 characters.')
  } else if (event.target.validity.tooLong) {
    event.target.setCustomValidity('Reason must contain no more than 200 characters.')
  }
}

const submitForm = () => {
  submitted.value = true
}

const clearForm = () => {
  formData.value = createEmptyForm()
  submitted.value = false
}
</script>

<style scoped>
.success-message {
  max-width: 48rem;
}
</style>

<template>
  <div class="container py-5">
    <section class="row justify-content-center">
      <div class="col-12 col-lg-10 col-xl-8">
        <h1 class="text-center mb-4">User Information Form</h1>

        <form @submit.prevent="submitForm">
          <div class="row mb-3 g-3">
            <div class="col-12 col-md-6">
              <label for="activity1-username" class="form-label">Username</label>
              <input
                id="activity1-username"
                v-model.trim="formData.username"
                type="text"
                class="form-control"
              />
            </div>

            <div class="col-12 col-md-6">
              <label for="activity1-password" class="form-label">Password</label>
              <input
                id="activity1-password"
                v-model="formData.password"
                type="password"
                class="form-control"
              />
            </div>
          </div>

          <div class="row mb-3 g-3 align-items-center">
            <div class="col-12 col-md-6">
              <div class="form-check">
                <input
                  id="activity1-resident"
                  v-model="formData.isAustralian"
                  type="checkbox"
                  class="form-check-input"
                />
                <label class="form-check-label" for="activity1-resident">
                  Australian Resident?
                </label>
              </div>
            </div>

            <div class="col-12 col-md-6">
              <label for="activity1-gender" class="form-label">Gender</label>
              <select id="activity1-gender" v-model="formData.gender" class="form-select">
                <option value="">Please select</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div class="mb-3">
            <label for="activity1-reason" class="form-label">Reason for joining</label>
            <textarea
              id="activity1-reason"
              v-model.trim="formData.reason"
              class="form-control"
              rows="3"
            ></textarea>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
          </div>
        </form>
      </div>
    </section>

    <section v-if="submittedCards.length" class="row mt-5 justify-content-center">
      <div
        v-for="(card, index) in submittedCards"
        :key="index"
        class="col-12 col-sm-8 col-md-5 col-lg-4"
      >
        <div class="card submission-card">
          <div class="card-header">User Information</div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">Username: {{ card.username }}</li>
            <li class="list-group-item">Password: {{ card.password }}</li>
            <li class="list-group-item">
              Australian Resident: {{ card.isAustralian ? 'Yes' : 'No' }}
            </li>
            <li class="list-group-item">Gender: {{ card.gender }}</li>
            <li class="list-group-item">Reason: {{ card.reason }}</li>
          </ul>
        </div>
      </div>
    </section>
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
const submittedCards = ref([])

const submitForm = () => {
  submittedCards.value.push({ ...formData.value })
}

const clearForm = () => {
  formData.value = createEmptyForm()
}
</script>

<style scoped>
.submission-card {
  border-radius: 6px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 10%);
}

.card-header {
  background: #275fda;
  color: #fff;
  font-weight: 600;
}
</style>

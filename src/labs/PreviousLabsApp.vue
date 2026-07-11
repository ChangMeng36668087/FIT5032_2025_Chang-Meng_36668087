<template>
  <div class="previous-labs-app">
    <img class="vue-logo" alt="Vue logo" src="../assets/logo.svg" />

    <MyName />
    <JSON />
    <HelloWorld msg="Welcome to Your Vue.js App" />
  </div>
</template>

<script setup>
import HelloWorld from '../components/HelloWorld.vue'
import JSON from '../components/JSON.vue'
import MyName from '../components/MyName.vue'
</script>

<style scoped>
.previous-labs-app {
  margin-top: 60px;
  color: #2c3e50;
  text-align: center;
}

.vue-logo {
  width: 125px;
  height: 125px;
}
</style>

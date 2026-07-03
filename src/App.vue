<template>
  <div id="app">
    <img alt="Vue logo" src="./assets/logo.png" />

    <!-- Week 1: MyName Component -->
    <MyName />

    <!-- Week 2: Computed Properties & Directives -->
    <JSON />

    <HelloWorld msg="Welcome to Your Vue.js App" />
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import MyName from './components/MyName.vue'
// Week 2 Component
import JSON from './components/JSON.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    MyName,
    JSON,
  },
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>

<template>
  <div id="app">
    <img alt="Vue logo" src="./assets/logo.png" />

    <!-- Add MyName -->
    <MyName />

    <HelloWorld msg="Welcome to Your Vue.js App" />
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
// Add MyName
import MyName from './components/MyName.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    MyName, // Add MyName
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

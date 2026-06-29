<template>
  <div class="my-name-container">
    <h2 class="name-title">Hello, I'm</h2>
    <h1 class="name-text">{{ fullName }}</h1>
    <p class="name-subtitle">Welcome to my Vue.js App</p>
  </div>
</template>

<script>
export default {
  name: 'MyName',
  data() {
    return {
      fullName: 'Chang Meng',
    }
  },
}
</script>

<style scoped>
.my-name-container {
  text-align: center;
  margin: 40px 0;
  padding: 30px;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  border-radius: 12px;
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.name-title {
  font-size: 1.5rem;
  font-weight: 300;
  margin-bottom: 10px;
  opacity: 0.9;
}

.name-text {
  font-size: 2.5rem;
  font-weight: bold;
  margin: 10px 0;
  letter-spacing: 2px;
}

.name-subtitle {
  font-size: 1.1rem;
  font-weight: 300;
  margin-top: 15px;
  opacity: 0.85;
}
</style>

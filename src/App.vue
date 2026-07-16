<template>
  <component :is="activeLab" />
</template>

<script setup>
import Lab3App from './labs/Lab3App.vue'
import Lab4App from './labs/Lab4App.vue'
import PreviousLabsApp from './labs/PreviousLabsApp.vue'

const labs = {
  previous: PreviousLabsApp, // contain lab1 and lab2
  lab3: Lab3App,
  lab4: Lab4App,
}

// Change this value to labs.previous to display the earlier lab work.
const activeLab = labs.lab4
</script>

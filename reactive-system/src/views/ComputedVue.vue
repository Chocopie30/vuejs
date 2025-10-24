<script setup>
import { ref, computed } from 'vue';

const radiusInit = Math.round(Math.random() * 10);
const radius = ref(radiusInit);
const PI = ref(3.14);

const area = computed(() => {
  return radius.value * radius.value * PI.value;
});

setInterval(() => {
  radius.value = Math.round(Math.random() * 10);
}, 5000);
</script>

<template>
  <p>반지름이 {{ radius }}이고 원주율 {{ PI }} 인 원의 면적은 {{ area }}</p>
</template>

<style scoped></style>

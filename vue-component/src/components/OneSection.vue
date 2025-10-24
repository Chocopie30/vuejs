<script setup>
import { defineProps } from 'vue';

defineProps({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['callStarPoint']);

const onClick = (e) => {
  emit('callStarPoint', e.target.parentElement.parentElement.children[0].innerText);
};
</script>

<template>
  <section class="box">
    <h3>{{ title }}</h3>
    <p>{{ content }}</p>
    <p><button v-on:click="onClick">자식 컴포넌트에서 임의값 생성</button></p>
  </section>
</template>

<style scoped>
.box {
  border: 1px solid green;
  margin: 10px;
}
</style>

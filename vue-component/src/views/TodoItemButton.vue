<template>
  <button v-on:click="handleDelete">삭제</button>
</template>

<script setup>
import { defineProps, inject } from 'vue';

const pros = defineProps({
  itemId: { type: Number, required: true },
});

const removeTodo = inject('removeTodo');

//함수
const handleDelete = () => {
  removeTodo(pros.itemId);
};
</script>

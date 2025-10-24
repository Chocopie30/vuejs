<template>
  <div>
    <slot name="header"></slot>
    <input
      type="text"
      placeholder="새 할 일을 입력하세요"
      v-model="newTodo"
      v-on:keyup.enter="handleAdd"
    />
    <button v-on:click="handleAdd">추가</button>
    <slot name="footer"></slot>
  </div>
</template>

<script setup>
import { ref, inject, defineProps } from 'vue';

defineProps({
  msg: String,
});

const newTodo = ref('');

const addTodo = inject('addTodo');

// 함수
const handleAdd = () => {
  addTodo(newTodo.value);

  newTodo.value = '';
};
</script>

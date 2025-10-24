<template>
  <h3>Todo list(provide/Inject)</h3>
  <TodoInput>
    <template v-slot:header>
      <h3>글등록slot</h3>
    </template>
    <template v-slot:footer>
      <h3>글등록slot</h3>
    </template>
  </TodoInput>
  <ul>
    <TodoItemContainer v-for="todo in todos" v-bind:key="todo.id" v-bind:todo="todo" />
  </ul>
</template>

<script setup>
import { reactive, provide } from 'vue';
import TodoInput from './TodoInput.vue';
import TodoItemContainer from './TodoItemContainer.vue';

//데이터
let nextId = 3;
const todoData = [
  { id: 1, text: 'Vue.js 이해하기', completed: false },
  { id: 2, text: 'provide/Inject 처리하기', completed: true },
];

let todos = reactive(todoData);

//함수
const addTodo = (newText) => {
  if (newText.trim() == '') return;
  todos.push({ id: nextId++, text: newText, completed: false });
};

const toggleComplete = (id) => {
  const todo = todos.find((t) => t.id == id);
  if (todo) {
    todo.completed = !todo.completed;
  }
};

const removeTodo = (id) => {
  // todos = todos.filter((t) => t.id !== id);
  const idx = todos.findIndex((t) => t.id == id);
  todos.splice(idx, 1);
};

//provide
provide('todos', todos);
provide('addTodo', addTodo);
provide('toggleComplete', toggleComplete);
provide('removeTodo', removeTodo);
</script>

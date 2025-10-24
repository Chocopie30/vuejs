<template>
  <h3>TOP 페이지</h3>
  <nav id="breadcrums">
    <ul>
      <li>TOP</li>
    </ul>
  </nav>
  <section>
    <p>
      <RouterLink v-bind:to="{ name: 'MemberList' }">회원관리</RouterLink>
    </p>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
ul {
  list-style: none;
}
</style>

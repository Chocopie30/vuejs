<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <RouterView />
</template>

<style>
/* ✅ 전역 안전장치 */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  max-width: 100%;
  overflow-x: hidden; /* 혹시 모를 가로 스크롤 차단 */
}

/* 미디어는 부모 폭 초과 금지 */
img,
video,
canvas {
  max-width: 100%;
  height: auto;
  display: block;
}
</style>

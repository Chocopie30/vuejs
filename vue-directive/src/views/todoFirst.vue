<script setup>
import { ref, reactive } from 'vue';

const welcomeMsg = ref('나의 첫 웹 페이지');
const welcome = ref('HTML과 CSS로 만든 기본 구조');

const data = reactive({
  welcome: '환영합니다!',
  content: '이 페이지는 HTML과 CSS로 만들어졌으며, 기본적인 구조와 스타일을 포함하고 있습니다.',
  link: 'http://www.naver.com',
});

const footer = ref('ⓒ 2025 나의 웹 페이지 모든 권리 보유');
</script>

<template>
  <header>
    <h1>{{ welcomeMsg }}</h1>
    <h4>{{ welcome }}</h4>
  </header>
  <main>
    <h2>{{ data.welcome }}</h2>
    <p>{{ data.content }}</p>
    <h3>내용예시</h3>
    <ul>
      <li>간단한 텍스트</li>
      <li>링크<a v-bind:href="data.link">예시 사이트</a></li>
      <li>리스트 항목</li>
    </ul>
  </main>
  <footer>
    <p>{{ footer }}</p>
  </footer>
</template>

<style>
header {
  background-color: green;
  color: white;
  text-align: center;
  padding: 20px;
  margin-bottom: 20px;
}
main {
  background-color: white;
  color: black;
  padding: 20px 10px;
}
footer {
  margin-top: 20px;
  text-align: center;
}
</style>

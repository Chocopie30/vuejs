<template>
  <h1>컴포넌트 기초</h1>
  <p>{{ starName }}/ 별점: {{ starPoint }}</p>

  <button v-on:click="createStarpoint">임의값생성</button>
  <section>
    <h2>컴포넌트 1개</h2>
    <OneSection title="홍길동" content="반갑습니다" v-on:callStarPoint="createStarpoint" />
  </section>
  <section>
    <h2>컴포넌트 여러개</h2>
    <OneSection
      v-for="[no, item] in mapData"
      v-bind:key="no"
      v-bind:title="item.title"
      v-bind:content="item.content"
      v-on:callStarPoint="createStarpoint"
    />
  </section>
</template>

<script setup>
import { ref } from 'vue';
import OneSection from '../components/OneSection.vue';

// const fname = ref('구길동');
// const fcontent = ref('hello world');
// console.log(fname.value, fcontent.value);

const mapData = new Map();
mapData.set(1, { title: '호이도잉', content: '안녕하' });
mapData.set(2, { title: '기민굥', content: 'hello' });
mapData.set(3, { title: '기미상우', content: 'Good Morning' });

const starPoint = ref(Math.ceil(Math.random() * 5));
const starName = ref('--- ');

const createStarpoint = (name) => {
  starPoint.value = Math.ceil(Math.random() * 5);
  starName.value = name;
};
</script>

<style scoped>
section {
  border: 1px dashed green;
  margin: 10px;
}
</style>

<script setup>
import { ref } from 'vue';
const score = ref(80);
const getRandomValue = () => {
  score.value = Math.round(Math.random() * 60) + 40;
};

const num = ref(Math.round(Math.random() * 100));

const numInput = ref('숫자를 맞춰보세요');

const point = ref(100);
</script>

<template>
  <button v-on:click="getRandomValue">Random 점수</button>
  <p>{{ score }}</p>

  <p v-if="score >= 90">A</p>
  <p v-else-if="score >= 80">B</p>
  <p v-else-if="score >= 70">C</p>
  <p v-else-if="score >= 60">D</p>
  <p v-else>F</p>
  <br />
  <input v-model="numInput" />
  <p v-if="num > numInput">{{ numInput }} UP</p>
  <p v-else-if="num < numInput">{{ numInput }} DOWN</p>
  <p v-else-if="num == numInput">{{ numInput }} 정답!</p>
  <p v-else>입력해봐요</p>
  <br />
  <input type="text" v-model="point" />
  <p v-if="point >= 300">점수 {{ point }}은 우수 고객입니다.</p>
  <p v-else-if="point >= 200">점수 {{ point }}은 일반 고객입니다.</p>
  <p v-else>점수 {{ point }}은 신규 고객입니다.</p>
</template>

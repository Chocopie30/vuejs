<script setup>
import { ref, reactive, computed } from 'vue';
const url = ref('https://vuejs.org/');
const isDisabled = ref(true);
const imgAttributes = reactive({
  src: './src/assets/logo.svg',
  alt: 'vue 기본로고',
  width: '150px',
});
const txtColor = ref('pink');
const backColor = ref('green');
const styleAttributes = reactive({
  color: 'pink',
  backgroundColor: 'green',
});

const msg = ref('Hello World');
const isTxtColorRed = ref(true);
const isBgColorBlue = ref(true);

const classStyles = reactive({
  txtColorRed: true,
  bgColorBlue: false,
  txtSize24: true,
});
// Data 속성
let isRedTrue = ref(true);
let isBlueTrue = ref(true);
// Data 속성
const computedStyles = computed(() => {
  // isRedTrue = ref(Math.round(Math.random()));
  // isBlueTrue = ref(Math.round(Math.random()));
  // isRedTrue = isRedTrue == 0 ? false : true;
  // isBlueTrue = isBlueTrue == 0 ? false : true;
  return { txtColorRed: isRedTrue.value, bgColorBlue: isBlueTrue.value };
});

setInterval(() => {
  const isRed = Math.round(Math.random()) == 0 ? false : true;
  const isBlue = Math.round(Math.random()) == 0 ? false : true;

  isRedTrue.value = isRed;
  isBlueTrue.value = isBlue;
}, 3000);
</script>

<template>
  <p>
    <a v-bind:href="url" v-bind:style="{ color: txtColor, backgroundColor: backColor }"
      >Vue.js사이트</a
    >
  </p>
  <p><a v-bind:href="url + 'guide/introduction.html'">Vue.js 가이드페이지</a></p>
  <p><button v-bind:disabled="isDisabled">클릭</button></p>
  <p><img alt="Vue 로고" v-bind="imgAttributes" /></p>

  <p v-bind:class="{ txtColorRed: isTxtColorRed, bgColorBlue: isBgColorBlue }">{{ msg }}</p>
  <p v-bind:class="{ txtColorPink: isTxtColorRed, bgColorBlue: isBgColorBlue }">{{ msg }}</p>
  <p v-bind:class="{ styleAttributes }">{{ msg }}</p>
  <p v-bind:class="{ classStyles }">{{ msg }}</p>
  <p v-bind:class="{ computedStyles }">{{ msg }}</p>
</template>

<style scoped>
.txtColorRed {
  color: red;
}

.txtColorPink {
  color: pink;
}

.bgColorBlue {
  background-color: blue;
}
</style>

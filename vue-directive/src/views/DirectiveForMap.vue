<template>
  no <input type="number" v-model="no" /><br />
  이름 <input type="text" v-model="name" /><br />
  연락처 <input type="text" v-model="phone" /><br />
  <button v-on:click="addNewElement">추가</button>
  <div>
    <p v-for="[no, person] in mapRef" v-bind:key="person">
      키 ({{ no }}), 이름: {{ person.name }} / 연락처: {{ person.phone }}
    </p>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const no = ref(0);
const name = ref('');
const phone = ref('');

const map = new Map();
map.set(1, { name: '호잉', phone: '010-1111-1111' });
map.set(2, { name: '기밍', phone: '010-2222-2222' });
map.set(3, { name: '바깅', phone: '010-3333-3333' });

const mapRef = reactive(map);

const addNewElement = () => {
  if (!no.value || !name.value || !phone.value) {
    alert('입력하세요');
    return;
  }
  map.set(no.value, { name: name.value, phone: phone.value });
  no.value = '';
  name.value = '';
  phone.value = '';
};
</script>

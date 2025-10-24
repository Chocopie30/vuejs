<template>
  <p>이름: <input type="text" v-model="fname" /></p>
  <p>나이: <input type="text" v-model="fage" /></p>
  <button v-on:click="addFriend">친구추가</button>
  <table>
    <thead>
      <tr>
        <th>이름</th>
        <th>나이</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="friend in friends" v-bind:key="friend.name">
        <td>{{ friend.name }}</td>
        <td>{{ friend.age }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { ref, reactive } from 'vue';

const friends = reactive([
  { name: '홍', age: 20 },
  { name: '김', age: 21 },
]);

const addFriend = () => {
  friends.push({
    name: fname.value,
    age: fage.value,
  });
};

const fname = ref('');
const fage = ref(20);
</script>

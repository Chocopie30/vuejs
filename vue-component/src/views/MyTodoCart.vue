<template>
  <h2>🛒 장바구니</h2>

  <div style="margin-bottom: 1rem">
    <label>상품코드: <input type="text" v-model="code" /></label><br />
    <label>상품명: <input type="text" v-model="name" /></label><br />
    <label>가격: <input type="number" v-model.number="price" /></label><br />
    <label>수량: <input type="number" v-model.number="newQty" /></label><br />
    <button @click="addItem">상품 추가</button>
  </div>

  <table border="1" cellspacing="0" cellpadding="5">
    <thead>
      <tr style="background-color: #eee">
        <th>상품코드</th>
        <th>상품명</th>
        <th>가격</th>
        <th>수량</th>
        <th>합계</th>
        <th>삭제</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="[code, item] in product" v-bind:key="code">
        <td>{{ code }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.price }}원</td>
        <td>
          <input type="number" min="1" style="width: 60px" v-model.number="qty[code]" />
          <!-- v-on:change="totalP()" -->
        </td>
        <td>{{ item.price * (qty[code] ?? 1) }}원</td>
        <td><button @click="delItem(code)">❌</button></td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th colspan="4" style="text-align: right">총합계:</th>
        <th colspan="2">{{ totalPrice }}원</th>
      </tr>
    </tfoot>
  </table>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';

const code = ref('');
const name = ref('');
const price = ref(0);
const newQty = ref(1);
const qty = reactive({ P001: 1 });
// const sum = ref(0);

const product = reactive(new Map());
product.set('P001', { name: '무선마우스', price: 15000 });

// const totalP = () => {
//   let s = 0;
//   for (const [code, item] of product) {
//     s += item.price * (qty[code] ?? 1);
//   }
//   sum.value = s;
// };

// totalP();

const addItem = () => {
  if (!code.value || !name.value || !price.value) return;
  product.set(code.value, { name: name.value, price: price.value });
  qty[code.value] = newQty.value;

  code.value = '';
  name.value = '';
  price.value = 0;
  newQty.value = 1;

  // totalP();
};

const delItem = (code) => {
  product.delete(code);
  delete qty[code];

  // totalP();
};

const totalPrice = computed(() =>
  Array.from(product).reduce((acc, [code, item]) => acc + item.price * (qty[code] ?? 1), 0),
);
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  color: white;
}
thead {
  color: black;
}
input[type='text'],
input[type='number'] {
  margin: 3px 0;
}
button {
  margin-top: 5px;
}
</style>

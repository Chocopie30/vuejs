<template>
  <div class="post-view">
    <h3>상세화면</h3>
    <div v-if="post">
      <h4>제목: {{ post.title }}</h4>
      <p>내용: {{ post.content }}</p>
      <p>
        <em>작성자: {{ post.writer }}</em>
      </p>
      <p>작성일시: {{ writeDate }}</p>
      <button @click="deletePostHandler">삭제</button><br />
      <RouterLink to="/">목록으로</RouterLink>
    </div>
    <p v-else>불러오는 중…</p>
  </div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const id = route.params.id; // ✅ props 여부와 관계없이 안전

const post = ref(null);
const writeDate = computed(() =>
  post.value?.writeDate ? new Date(post.value.writeDate).toLocaleString() : '',
);

onMounted(async () => {
  try {
    const { data } = await axios.get(`http://localhost:3000/board/${id}`);
    post.value = Array.isArray(data) ? data[0] : data;
  } catch (e) {
    console.error('상세 불러오기 실패:', e);
  }
});

const deletePostHandler = async () => {
  try {
    await axios.delete(`http://localhost:3000/board/${id}`);
    router.push({ name: 'HomeView' });
  } catch (e) {
    console.error('삭제 실패:', e);
  }
};
</script>

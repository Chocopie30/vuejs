<script setup>
import { onMounted, ref, provide } from 'vue';
import axios from 'axios';
import PostForm from '@/components/PostForm.vue';
import PostList from '@/components/PostList.vue';

const posts = ref([]);

// 추가 함수
const addPost = async (newPost) => {
  const { data } = await axios.post('http://localhost:3000/board', newPost);
  // 서버가 JSON으로 새 글을 돌려주면 그걸 목록 최상단에 반영
  posts.value.unshift(data);
};

provide('addPost', addPost);

onMounted(async () => {
  // 초기 데이터 로드 또는 기타 설정 작업 수행
  const result = await axios.get('http://localhost:3000/boards');
  console.log(result.data);
  posts.value = result.data;
});
</script>

<template>
  <div>
    <h3>게시판</h3>
    <PostForm />
    <PostList v-bind:posts="posts" />
  </div>
</template>

<style scoped>
div {
  background-color: rgba(0, 0, 0, 0.863);
  color: white;
}
</style>

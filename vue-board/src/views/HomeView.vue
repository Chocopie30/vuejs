<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { usePostStore } from '@/stores/post';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

import PostForm from '@/components/PostForm.vue';
import PostList from '@/components/PostList.vue';

const postStore = usePostStore();
const auth = useAuthStore();
const { posts } = storeToRefs(postStore);
const { fetchPosts } = postStore;

const router = useRouter();

onMounted(() => {
  auth.restoreSession();
  fetchPosts();
});

//로그인 상태 확인
const isLoggedIn = computed(() => auth.isAuthenticated);
const username = computed(() => auth.user?.username || auth.user?.id || '사용자');

// 버튼 동작
const goLogin = () => {
  router.push({ name: 'LoginView' });
};
const logout = () => {
  auth.logout();
  alert('로그아웃 되었습니다');
};
</script>

<template>
  <div class="page">
    <header class="topbar">
      <h1 class="logo">Board</h1>

      <div class="user-area">
        <button v-if="!isLoggedIn" type="button" class="login-btn" @click="goLogin">로그인</button>
        <div v-else>
          <span class="username">{{ username }} </span>
          <button type="button" class="logout-btn" @click="logout">로그아웃</button>
        </div>
      </div>
    </header>

    <main class="content">
      <PostForm />
      <PostList :posts="posts" />
    </main>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  color: #222;
  overflow-x: hidden; /* 안전망 */
}

.topbar {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #111;
  color: white;
  padding: 12px 20px;
}

.logo {
  margin: 0;
  font-size: 1.1rem;
}

/* 오른쪽 사용자 영역 */
.user-area {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 사용자 이름 텍스트 */
.username {
  font-size: 0.95rem;
  color: #ccc;
  margin-right: 10px;
}

/* 로그인/로그아웃 버튼 스타일 통일 */
.login-btn,
.logout-btn {
  background: #2d2d2d;
  color: #fff;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 8px 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.login-btn:hover,
.logout-btn:hover {
  background: #3a3a3a;
}
.content {
  max-width: 1080px; /* 상한만 걸고 */
  width: 100%; /* 항상 부모 안으로 */
  margin: 0 auto;
  padding: 16px;
  overflow-x: hidden; /* 혹시 모를 가로 스크롤 차단 */
}
/* 긴 단어/URL 줄바꿈 */
.content,
.content * {
  overflow-wrap: anywhere; /* 또는 break-word */
  word-break: break-word;
}
</style>

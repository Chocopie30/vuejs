<template>
  <div class="login-page">
    <div class="login-box">
      <h2>로그인</h2>

      <form @submit.prevent="onLogin">
        <div class="form-group">
          <label for="userId">아이디</label>
          <input
            id="userId"
            v-model="userId"
            type="text"
            placeholder="아이디를 입력하세요"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">비밀번호</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="비밀번호를 입력하세요"
            required
          />
        </div>

        <button type="submit">로그인</button>
      </form>

      <RouterLink to="/" class="back-link">← 메인으로 돌아가기</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const userId = ref('');
const password = ref('');
const router = useRouter();
const auth = useAuthStore();

const onLogin = async () => {
  if (!userId.value || !password.value) {
    alert('아이디와 비밀번호를 입력하세요.');
    return;
  }
  try {
    auth.login(userId.value, password.value);
    alert(`${userId.value}님 환영합니다!`);
    router.push('/');
  } catch (e) {
    alert(e.message);
  }
};
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.login-box {
  width: clamp(320px, 80vw, 400px);
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  padding: 30px 28px;
  text-align: center;
}

h2 {
  margin-bottom: 24px;
  color: #222;
}

.form-group {
  text-align: left;
  margin-bottom: 16px;
}

label {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 6px;
  color: #333;
}

input {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px;
  font-size: 0.95rem;
  background-color: #fafafa;
  color: #111;
}

input:focus {
  border-color: #999;
  outline: none;
  background-color: #fff;
}

button {
  width: 100%;
  background-color: #111;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #333;
}

.back-link {
  display: block;
  margin-top: 20px;
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
}

.back-link:hover {
  color: #111;
  text-decoration: underline;
}
</style>

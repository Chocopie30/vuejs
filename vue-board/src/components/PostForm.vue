<template>
  <div class="form-wrap">
    <h3>글작성</h3>
    <form v-on:submit.prevent="addPostHandler">
      <div>
        <label for="title">제목</label>
        <input v-model="title" id="title" type="text" required />
      </div>

      <div>
        <label for="content">내용</label>
        <textarea v-model="content" id="content" required></textarea>
      </div>

      <div>
        <label for="writer">작성자</label>
        <input v-model="writer" id="writer" type="text" readonly class="readonly" />
      </div>

      <button type="submit">작성</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { usePostStore } from '@/stores/post';
import { useAuthStore } from '@/stores/auth';

const postStore = usePostStore();
const auth = useAuthStore();
const { addPost } = postStore;

//폼 데이터 상태 관리
const title = ref('');
const content = ref('');
const writer = ref('');

// 로그인 상태가 바뀌거나 새로고침 시 반영
onMounted(() => {
  auth.restoreSession();
  if (auth.user) {
    writer.value = auth.user.username || auth.user.id || '';
  }
});

// auth.user가 변경되면 writer도 자동 업데이트
watch(
  () => auth.user,
  (user) => {
    writer.value = user ? user.username || user.id || '' : '';
  },
);

//폼 제출 핸들러
const addPostHandler = async () => {
  if (!title.value || !content.value) {
    alert('입력');
    return;
  }

  if (!writer.value) {
    alert('로그인 후 작성 가능합니다.');
    return;
  }

  const newPost = {
    title: title.value,
    content: content.value,
    writer: writer.value,
  };

  await addPost(newPost); // 서버로 등록 + 부모 목록 갱신

  // 초기화
  title.value = '';
  content.value = '';
};
</script>

<style scoped>
/* ✅ 중앙 정렬 + 반응형 폭 */
.form-wrap {
  width: 96%;
  max-width: 1000px; /* 상한만 지정 */
  margin: 24px auto;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  padding-inline: 16px; /* 좌우 여백(작은 화면 보호) */
}

/* 제목 */
h3 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #222;
  margin: 0;
  padding: 16px 8px 12px;
  border-bottom: 2px solid #e0e0e0;
  text-align: center;
  background-color: #fafafa;
}

/* 폼 전체 */
form {
  width: 100%;
  padding: 20px 0 24px;
}

/* 각 입력 영역 */
form > div {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

/* 라벨 */
label {
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

/* 입력창 / 텍스트영역 */
input,
textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.95rem;
  color: #333;
  background-color: #fafafa;
  transition:
    border-color 0.2s,
    background-color 0.2s;
  overflow-wrap: anywhere; /* 긴 단어/URL 안전 */
  word-break: break-word;
}
input:focus,
textarea:focus {
  outline: none;
  border-color: #888;
  background-color: #fff;
}

/* 텍스트박스 크기 */
textarea {
  min-height: 120px;
  resize: vertical;
}

/* 읽기전용 작성자 입력창 */
.readonly {
  background: #f3f3f3;
  color: #666;
  cursor: not-allowed;
}

/* 버튼 */
button {
  width: 100%;
  background-color: #222;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 0;
  font-size: 1rem;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.1s;
}
button:hover {
  background-color: #444;
  transform: translateY(-1px);
}

/* 📱 작은 화면에서 패딩 조금 더 */
@media (min-width: 600px) {
  .form-wrap {
    padding-inline: 24px;
  }
  h3 {
    padding: 18px 16px 12px;
  }
  form {
    padding: 24px 0 28px;
  }
}
</style>

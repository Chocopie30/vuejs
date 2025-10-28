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
        <input v-model="writer" id="writer" type="text" required />
      </div>

      <button type="submit">작성</button>
    </form>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';

//inject 함수로 addPost 함수 사용
const addPost = inject('addPost');

//폼 데이터 상태 관리
const title = ref('');
const content = ref('');
const writer = ref('');

//폼 제출 핸들러
const addPostHandler = async () => {
  if (!title.value || !content.value || !writer.value) {
    alert('입력');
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
  writer.value = '';
};
</script>

<style scoped>
/* ✅ 중앙 정렬 및 반응형 폭 */
.form-wrap {
  width: clamp(500px, 60vw, 1000px);
  margin: 40px auto;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  overflow: hidden; /* h3 라인 경계 깔끔하게 */
}

/* 🩶 제목 */
h3 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #222;
  margin: 0;
  padding: 16px 30px 12px;
  border-bottom: 2px solid #e0e0e0;
  text-align: center;
  background-color: #fafafa;
}

/* ✨ 폼 전체 */
form {
  width: 88%;
  padding: 25px 30px 30px;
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

/* 버튼 */
button {
  width: 100%;
  background-color: #222;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 0;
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
</style>

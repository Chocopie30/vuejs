<template>
  <div class="bg-color">
    <div class="modify-wrap">
      <h3>글 수정</h3>
      <form v-on:submit.prevent="onSubmit">
        <div>
          <label for="title">제목</label>
          <input v-model="title" type="text" name="title" id="title" required />
        </div>
        <div>
          <label for="content">내용</label>
          <textarea v-model="content" required></textarea>
        </div>
        <div>
          <label for="writer">작성자</label>
          <input v-model="writer" type="text" required disabled />
        </div>
        <button type="submit">수정 완료</button>
        <RouterLink to="/" class="cancel-btn">취소</RouterLink>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostStore } from '@/stores/post';

const route = useRoute();
const router = useRouter();
const store = usePostStore();

const id = Number(route.params.id);

const title = ref('');
const content = ref('');
const writer = ref('');

onMounted(async () => {
  // 스토어에 없으면 먼저 로드
  if (!store.posts.length) await store.fetchPosts();
  const cur = store.getPostById(id);
  if (cur) {
    title.value = cur.title;
    content.value = cur.content;
    writer.value = cur.writer;
  }
});

const onSubmit = async () => {
  await store.updatePost(id, { title: title.value, content: content.value });
  router.push({ name: 'PostView', params: { id } });
};
</script>

<style scoped>
.bg-color {
  background-color: #f5f5f5;
  padding: 16px; /* 작은 화면에서 좌우 여백 보장 */
}

/* 컨테이너: 폭 100% + 상한만 지정 */
.modify-wrap {
  width: 100%;
  max-width: 800px; /* 기존 상한 유지 */
  margin: 24px auto 40px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  padding: 24px;
  box-sizing: border-box; /* 패딩 포함 폭 계산으로 넘침 방지 */
}

/* 제목 */
h3 {
  text-align: center;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 10px;
  margin: 0 0 20px;
  color: #222;
}

/* 입력 레이아웃 */
form > div {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

label {
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

/* 입력창/텍스트영역: 줄바꿈/계산 안전 */
input,
textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.95rem;
  background-color: #fafafa;
  transition:
    border-color 0.2s,
    background-color 0.2s;
  overflow-wrap: anywhere; /* 긴 단어/URL도 줄바꿈 */
  word-break: break-word;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #888;
  background-color: #fff;
}

textarea {
  min-height: 120px;
  resize: vertical;
}

/* 버튼: 높이는 padding으로, line-height로 고정하지 않음 */
button,
.cancel-btn {
  display: inline-block;
  width: 100%;
  border: none;
  border-radius: 6px;
  text-align: center;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.2s;
  padding: 12px 0; /* 고정 height/line-height 제거 → 넘침 방지 */
  box-sizing: border-box;
}

/* 수정 완료 버튼 */
button {
  background-color: #222;
  color: #fff;
  margin-top: 6px;
}
button:hover {
  background-color: #444;
}

/* 취소 버튼 */
.cancel-btn {
  background-color: #888;
  color: #fff;
  margin-top: 10px;
  text-decoration: none;
  display: inline-block;
}
.cancel-btn:hover {
  background-color: #666;
}

/* 작은 화면에서 패딩 살짝 줄이기 */
@media (max-width: 600px) {
  .bg-color {
    padding: 12px;
  }
  .modify-wrap {
    padding: 20px;
  }
}
</style>

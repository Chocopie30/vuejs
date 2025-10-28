<template>
  <section class="postlist-wrap">
    <h3>게시글 목록</h3>

    <ul class="list">
      <li class="card" v-for="post in posts" :key="post.id">
        <h4 class="title">
          <RouterLink :to="{ name: 'PostView', params: { id: post.id } }">
            {{ post.title }}
          </RouterLink>
        </h4>
        <p class="content">{{ post.content }}</p>
        <p class="writer">
          <em>{{ post.writer }}</em>
        </p>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  posts: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
/* 공통: 박스 계산 안정화 */
*,
*::before,
*::after {
  box-sizing: border-box;
}

/* 래퍼: 화면에 맞춰 100%, 상한만 지정 */
.postlist-wrap {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto 24px;
  padding: 0 16px; /* 좌우 여백으로 붙는 느낌 방지 */
}

/* 제목 */
h3 {
  font-size: 1.4rem;
  font-weight: 600;
  color: #222;
  margin: 0 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e0e0e0;
  text-align: center;
}

/* 리스트 베이스 */
.list {
  list-style: none;
  margin: 0;
  padding: 0;
}

/* 카드 */
.card {
  width: 100%; /* 부모 안에서 꽉 차되 */
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px 18px;
  margin-bottom: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
  overflow: hidden; /* 내부 넘침 방지 */
}

.card:hover {
  border-color: #bbb;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

/* 제목/본문 줄바꿈 안전 처리 */
.title,
.content {
  overflow-wrap: anywhere; /* 긴 단어/URL도 줄바꿈 */
  word-break: break-word;
}

/* 제목 */
.title {
  margin: 0 0 6px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #111;
}
.title a {
  color: inherit;
  text-decoration: none;
}
.title a:hover {
  text-decoration: underline;
}

/* 내용 */
.content {
  font-size: 0.95rem;
  color: #444;
  margin: 4px 0 0;
  line-height: 1.5;
}

/* 작성자 */
.writer {
  margin: 8px 0 0;
  text-align: right;
  font-size: 0.85rem;
  color: #888;
}
.writer em {
  font-style: normal;
}

/* 반응형: 태블릿 이상에서 카드 패딩 살짝 여유 */
@media (min-width: 600px) {
  .card {
    padding: 18px 22px;
  }
}
</style>

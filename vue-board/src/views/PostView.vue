<template>
  <!-- 헤더 -->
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

  <div class="post-view">
    <div class="post-card">
      <h3 class="title">상세화면</h3>

      <div v-if="post">
        <h4 class="post-title">{{ post.title }}</h4>
        <p class="post-content">{{ post.content }}</p>

        <div class="meta">
          <p>
            작성자: <em>{{ post.writer }}</em>
          </p>
          <p>작성일시: {{ writeDate }}</p>
        </div>

        <div class="actions">
          <template v-if="isPostOwner">
            <button class="delete-btn" @click="deletePostHandler">삭제</button>
            <RouterLink class="link" :to="{ name: 'ModifyView', params: { id: post.id } }"
              >수정하기</RouterLink
            >
          </template>
          <RouterLink class="link" to="/">목록으로</RouterLink>
        </div>
      </div>

      <p v-else class="loading">불러오는 중…</p>

      <!-- 댓글 -->
      <div class="reply-section">
        <h4 class="reply-title">댓글</h4>

        <div v-if="replies.length" class="reply-list">
          <div class="reply-item" v-for="r in replies" :key="r.re_id">
            <template v-if="editingId !== r.re_id">
              <p class="reply-content">{{ r.re_content }}</p>
              <div class="reply-meta">
                <span class="reply-writer">{{ r.re_writer }}</span>
                <span class="reply-date">{{ formatDate(r.re_write_date) }}</span>
              </div>
              <div class="reply-actions" v-if="r.re_writer === currentUser">
                <button type="button" class="mini-btn" @click="startEdit(r)">수정</button>
                <button type="button" class="mini-btn danger" @click="removeReply(r.re_id)">
                  삭제
                </button>
              </div>
            </template>

            <template v-else>
              <textarea v-model.trim="editingContent" class="reply-edit-ta"></textarea>
              <div class="reply-actions">
                <button type="button" class="mini-btn" @click="submitEdit(r.re_id)">저장</button>
                <button type="button" class="mini-btn ghost" @click="cancelEdit">취소</button>
              </div>
            </template>
          </div>
        </div>
        <p v-else class="no-reply">아직 댓글이 없습니다.</p>

        <!-- 작성 -->
        <form class="reply-form" @submit.prevent="addReplyHandler">
          <textarea v-model.trim="newReply" placeholder="댓글을 입력하세요..." required></textarea>
          <button type="submit">등록</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { usePostStore } from '@/stores/post';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const store = usePostStore();
const auth = useAuthStore();

const id = computed(() => Number(route.params.id)); // ❗ id를 computed로 (라우트 변경 대응)

// 세션/게시글/댓글 로드
onMounted(async () => {
  auth.restoreSession();
  if (!store.posts.length) await store.fetchPosts();
  await store.fetchReplies(id.value);
});

// 라우트가 바뀌어도 댓글 새로고침
watch(id, async (val, old) => {
  if (val && val !== old) {
    if (!store.getPostById(val)) await store.fetchPosts();
    await store.fetchReplies(val);
  }
});

// 로그인 상태/사용자
const isLoggedIn = computed(() => auth.isAuthenticated);
const currentUser = computed(() => auth.user?.username || '');
const username = computed(() => currentUser.value || '사용자');
const goLogin = () => router.push({ name: 'LoginView' });
const logout = () => {
  auth.logout();
  alert('로그아웃 되었습니다');
};

// 게시글
const post = computed(() => store.getPostById(id.value));
const writeDate = computed(() => {
  const d = post.value?.writeDate ?? post.value?.write_date ?? post.value?.created_at;
  return d ? new Date(d).toLocaleString() : '';
});
const isPostOwner = computed(() => !!post.value && post.value.writer === currentUser.value);

const deletePostHandler = async () => {
  if (!isPostOwner.value) return alert('삭제 권한이 없습니다.');
  await store.deletePost(id.value);
  router.push({ name: 'HomeView' });
};

// ===== 댓글 (스토어 사용) =====
const replies = computed(() => store.getReplies(id.value));
const newReply = ref('');

const addReplyHandler = async () => {
  if (!newReply.value) return;

  const writer =
    currentUser.value ||
    (() => {
      try {
        const raw = localStorage.getItem('user');
        if (raw) return JSON.parse(raw)?.username || '익명';
      } catch {
        console.log('error');
      }
      return '익명';
    })();

  try {
    await store.addReply({ postId: id.value, content: newReply.value, writer });
    newReply.value = '';
  } catch (e) {
    console.error('댓글 등록 실패:', e);
    alert('댓글 등록에 실패했습니다.');
  }
};

const editingId = ref(null);
const editingContent = ref('');

const startEdit = (r) => {
  if (r.re_writer !== currentUser.value) return alert('수정 권한이 없습니다.');
  editingId.value = r.re_id;
  editingContent.value = r.re_content;
};
const cancelEdit = () => {
  editingId.value = null;
  editingContent.value = '';
};
const submitEdit = async (reId) => {
  if (!editingId.value || editingId.value !== reId) return;
  try {
    await store.updateReply({ replyId: reId, content: editingContent.value, postId: id.value });
    cancelEdit();
  } catch (e) {
    console.error('댓글 수정 실패:', e);
    alert('댓글 수정에 실패했습니다.');
  }
};
const removeReply = async (reId) => {
  const target = replies.value.find((x) => x.re_id === reId);
  if (!target) return;
  if (target.re_writer !== currentUser.value) return alert('삭제 권한이 없습니다.');
  if (!confirm('댓글을 삭제할까요?')) return;
  try {
    await store.deleteReply({ replyId: reId, postId: id.value });
  } catch (e) {
    console.error('댓글 삭제 실패:', e);
    alert('댓글 삭제에 실패했습니다.');
  }
};

const formatDate = (d) => (d ? new Date(d).toLocaleString() : '');
</script>

<style scoped>
/* (기존 스타일 유지 — 필요 시 넘침 방지용 패딩/폭 100%만 추가) */
.topbar {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #111;
  color: #fff;
  padding: 12px 20px;
}
.logo {
  margin: 0;
  font-size: 1.1rem;
}
.user-area {
  display: flex;
  align-items: center;
  gap: 10px;
}
.username {
  font-size: 0.95rem;
  color: #ccc;
  margin-right: 10px;
}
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

.post-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 90vh;
  background: #f5f5f5;
  padding: 0 20px 20px;
}
.post-card {
  background: #fff;
  color: #333;
  max-width: 600px;
  width: 100%;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  text-align: center;
}
.title {
  font-size: 1.6rem;
  margin-bottom: 20px;
  color: #222;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 10px;
}
.post-title {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 15px;
  color: #111;
}
.post-content {
  font-size: 1rem;
  color: #555;
  margin-bottom: 25px;
  line-height: 1.6;
  white-space: pre-wrap;
}
.meta {
  font-size: 0.9rem;
  color: #777;
  margin-bottom: 25px;
}
.actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
.delete-btn {
  background: #444;
  color: #fff;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.delete-btn:hover {
  background: #000;
}
.link {
  color: #555;
  text-decoration: none;
  border: 1px solid #ccc;
  padding: 8px 14px;
  border-radius: 6px;
  transition: 0.2s;
}
.link:hover {
  background: #eee;
  border-color: #999;
}
.loading {
  color: #888;
  font-size: 1.1rem;
}

/* 댓글 */
.reply-section {
  margin-top: 34px;
  text-align: left;
  border-top: 1px solid #e6e6e6;
  padding-top: 18px;
}
.reply-title {
  font-size: 1.1rem;
  color: #222;
  margin-bottom: 12px;
}
.reply-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 14px;
}
.reply-item {
  background: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 10px 12px;
}
.reply-content {
  margin: 0 0 6px;
  color: #333;
  line-height: 1.4;
  white-space: pre-wrap;
}
.reply-meta {
  font-size: 0.85rem;
  color: #777;
  display: flex;
  justify-content: space-between;
}
.reply-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}
.mini-btn {
  background: #2d2d2d;
  color: #fff;
  border: 1px solid #3a3a3a;
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background 0.15s;
}
.mini-btn:hover {
  background: #3a3a3a;
}
.mini-btn.danger {
  background: #5b1d1d;
  border-color: #6a2525;
}
.mini-btn.danger:hover {
  background: #7a2a2a;
}
.mini-btn.ghost {
  background: #efefef;
  color: #333;
  border: 1px solid #ddd;
}
.mini-btn.ghost:hover {
  background: #e7e7e7;
}

.reply-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.reply-form button {
  width: 100%;
  background: #222;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 0;
  font-size: 1rem;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.1s;
}
.reply-form textarea {
  width: 100%;
  min-height: 70px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  resize: vertical;
  background: #fafafa;
  color: #333;
}
.reply-form textarea:focus {
  outline: none;
  border-color: #888;
  background: #fff;
}

.reply-edit-ta {
  width: 100%;
  min-height: 70px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #bbb;
  background: #fff;
  color: #333;
}
</style>

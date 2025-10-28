// src/stores/post.js
import { defineStore } from 'pinia';
import { computed, ref, reactive } from 'vue';
import axios from 'axios';

export const usePostStore = defineStore('post', () => {
  /* ===== 게시글 ===== */
  const posts = ref([]);

  const getPostById = computed(() => (id) => posts.value.find((p) => p.id === id));

  const fetchPosts = async () => {
    const { data } = await axios.get('/api/boards');
    posts.value = data;
  };

  const addPost = async (newPost) => {
    const { title, content, writer } = newPost;
    const { data } = await axios.post('/api/board', { title, content, writer });
    posts.value.unshift(data);
  };

  const updatePost = async (id, editPost) => {
    const { data } = await axios.put(`/api/board/${id}`, editPost);
    posts.value = posts.value.map((p) => (p.id === id ? { ...p, ...(data ?? editPost) } : p));
  };

  const deletePost = async (id) => {
    await axios.delete(`/api/board/${id}`);
    posts.value = posts.value.filter((p) => p.id !== id);
    // 게시글 삭제 시 해당 글의 댓글도 비워 두면 안전
    delete replyMap[id];
  };

  //댓글
  const replyMap = reactive({}); // { [postId]: Reply[] }

  // 안전 접근용
  const getReplies = (postId) => replyMap[postId] ?? [];

  const fetchReplies = async (postId) => {
    const { data } = await axios.get(`/api/replies/${postId}`);
    replyMap[postId] = Array.isArray(data) ? [...data] : [];
  };

  const addReply = async ({ postId, content, writer }) => {
    await axios.post('/api/replies', {
      re_content: content,
      re_writer: writer,
      post_id: postId,
    });
    await fetchReplies(postId);
  };

  const updateReply = async ({ replyId, content, postId }) => {
    await axios.put(`/api/replies/${replyId}`, { re_content: content });
    await fetchReplies(postId);
  };

  const deleteReply = async ({ replyId, postId }) => {
    await axios.delete(`/api/replies/${replyId}`);
    await fetchReplies(postId);
  };

  return {
    // posts
    posts,
    getPostById,
    fetchPosts,
    addPost,
    updatePost,
    deletePost,
    // replies
    replyMap,
    getReplies,
    fetchReplies,
    addReply,
    updateReply,
    deleteReply,
  };
});

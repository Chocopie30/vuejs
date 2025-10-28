import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    // 로그인
    login(userId, password) {
      const id = String(userId || '').trim();
      const pw = String(password || '').trim();

      const users = JSON.parse(localStorage.getItem('users') || '[]');

      const exist = users.find((u) => u.username === id);

      if (!exist) {
        // 처음 로그인한 아이디 → 자동 회원가입
        const newUser = { username: id, password: pw };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        this.user = { username: id };
        localStorage.setItem('user', JSON.stringify(this.user));
        alert('처음 로그인한 아이디라 자동 가입 후 로그인했습니다.');
        return;
      }

      // 이미 있는 아이디 → 비밀번호 검증
      if (exist.password !== pw) {
        throw new Error('아이디 또는 비밀번호가 올바르지 않습니다.');
      }

      this.user = { username: exist.username };
      localStorage.setItem('user', JSON.stringify(this.user));
    },

    logout() {
      this.user = null;
      localStorage.removeItem('user');
    },

    restoreSession() {
      const saved = localStorage.getItem('user');
      if (saved) this.user = JSON.parse(saved);
    },
  },
});

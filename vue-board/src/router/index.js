import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import PostView from '../views/PostView.vue';
import ModifyView from '../views/ModifyView.vue';
import LoginView from '../views/LoginView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'HomeView',
      component: HomeView,
    },
    {
      path: '/post/:id',
      name: 'PostView',
      component: PostView,
      // props: true,
    },
    {
      path: '/modify/:id',
      name: 'ModifyView',
      component: ModifyView,
      props: true,
    },
    {
      path: '/login',
      name: 'LoginView',
      component: LoginView,
    },
  ],
});

export default router;

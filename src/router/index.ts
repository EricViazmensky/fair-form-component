import { createRouter, createWebHistory } from 'vue-router';
import * as HelloWorld from '../components/HelloWorld.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HelloWorld,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// router.beforeEach(isLoggedInGuard)

export default router;

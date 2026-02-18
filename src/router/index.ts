import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import HelloWorld from "../components/HelloWorld.vue";
import SurveyView from "../views/surveys/SurveyView.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: HelloWorld,
  },
  {
    path: "/survey",
    name: "survey",
    component: SurveyView,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// router.beforeEach(isLoggedInGuard)

export default router;

import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import material from "@primeuix/themes/material";
import PrimeVue from "primevue/config";
import "primeicons/primeicons.css";

const app = createApp(App);

app.use(router);

app.use(PrimeVue, {
  theme: {
    preset: material,
  },
});

app.use(createPinia());

app.mount("#app");

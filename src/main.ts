import { createApp } from "vue";
import { experimental_createRouter } from "vue-router/dist/experimental/index.js";
import { createWebHistory } from "vue-router";
import { resolver, handleHotUpdate } from "vue-router/auto-resolver";

import App from "./App.vue";


const router = experimental_createRouter({
    history: createWebHistory(),
    resolver
});

createApp(App)
    .use(router)
    .mount(document.body);

if (import.meta.hot)
{
    handleHotUpdate(router);
}

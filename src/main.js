import "./assets/style.css";
import HomePage from "./Pages/HomePage.vue";
import AboutPage from "./Pages/AboutPage.vue";
import ProjectsPage from "./Pages/ProjectsPage.vue";
import ProjectPage from "./Pages/ProjectPage.vue";
import ContactPage from "./Pages/ContactPage.vue";

import { createApp } from "vue";
import * as VueRouter from "vue-router";
import App from "./App.vue";
import { createI18n } from "vue-i18n";
import messages from "./assets/data/content.json";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/about",
    name: "About",
    component: AboutPage,
  },
  {
    path: "/projects",
    name: "Projects",
    component: ProjectsPage,
  },
  {
    path: "/project/:key",
    name: "Project",
    component: ProjectPage,
  },
  {
    path: "/contact",
    name: "Contact",
    component: ContactPage,
  },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHistory(),
  routes,
});

const i18n = createI18n({
  locale: "fr",
  messages,
});

const app = createApp(App);
app.use(router);
app.use(i18n);
const mountedApp = app.mount("body");

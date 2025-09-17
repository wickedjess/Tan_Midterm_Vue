import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '/src/views/HomePage.vue'
import AddContactView from '/src/views/AddContactView.vue'
import AboutPage from '/src/views/AboutPage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/add', name: 'AddContact', component: AddContactView },
  { path: '/about', name: 'About', component: AboutPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

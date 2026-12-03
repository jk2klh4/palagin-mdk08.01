import { createRouter, createWebHistory } from 'vue-router'
import AppMain from '@/components/Main.vue'
import AppE404 from '@/components/E404.vue'

const routes = [
  {
    path: '/',
    component: AppMain
  },
  // Другие роуты

  // 404 страница
  {
    path: '/:any(.*)',
    component: AppE404
  }
]

export default createRouter({
  routes,
  history: createWebHistory()
})

import { createRouter, createWebHistory } from 'vue-router'
import AppMain from '@/components/Main.vue'
import AppProduct from '@/components/Product.vue'
import AppE404 from '@/components/E404.vue'

const routes = [
  {
    path: '/',
    component: AppMain
  },
  {
    name: 'product',
    path: '/product/:id',
    component: AppProduct
  },
  {
    path: '/:any(.*)',
    component: AppE404
  }
]

export default createRouter({
  routes,
  history: createWebHistory()
})

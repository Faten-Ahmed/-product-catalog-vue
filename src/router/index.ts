import { createRouter, createWebHistory } from 'vue-router'
import ProductList from '../views/ProductList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: ProductList },
    { path: '/products/new', component: () => import('../views/ProductForm.vue') },
    { path: '/products/:id/edit', component: () => import('../views/ProductForm.vue') },
    { path: '/products/:id', component: () => import('../views/ProductDetail.vue') },
    { path: '/suspense-demo', component: () => import('../views/SuspenseDemo.vue') },
    { path: '/:pathMatch(.*)*', component: () => import('../views/NotFound.vue') },
  ],
})

export default router

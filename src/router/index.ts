import CustomerLayout from '@/layouts/CustomerLayout.vue'
import HomeView from '@/views/customer/HomeView.vue'
import LoginView from '@/views/customer/LoginView.vue'
import ProductDetailView from '@/views/customer/ProductDetailView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: CustomerLayout,
      redirect: '/home',
      children: [
        { path: 'home', name: 'home', component: HomeView },
        { path: 'login', name: 'login', component: LoginView },
        { path: 'product/:id', name: 'product', component: ProductDetailView },
      ],
    },
  ],
})

export default router

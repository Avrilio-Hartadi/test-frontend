import { createRouter, createWebHistory } from 'vue-router'


import LoginPage from '../pages/LoginPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import ProductListPage from '../pages/ProductListPage.vue'
import ProductDetailPage from '../pages/ProductDetailPage.vue'

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginPage },
    { path: '/dashboard', component: DashboardPage },
    { path: '/products', component: ProductListPage },
    { path: '/products/:id', component: ProductDetailPage, props: true },

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
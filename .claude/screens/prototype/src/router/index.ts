import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PortfolioListView from '@/views/portfolio/PortfolioListView.vue'
import PortfolioDetailView from '@/views/portfolio/PortfolioDetailView.vue'
import SecuritiesSearchView from '@/views/securities/SecuritiesSearchView.vue'
import SecuritiesDetailView from '@/views/securities/SecuritiesDetailView.vue'
import OrdersListView from '@/views/orders/OrdersListView.vue'
import OrdersDetailView from '@/views/orders/OrdersDetailView.vue'
import AccountsBalanceView from '@/views/accounts/AccountsBalanceView.vue'
import AccountsDetailView from '@/views/accounts/AccountsDetailView.vue'
import AnalyticsView from '@/views/analytics/AnalyticsView.vue'
import SettingsGeneralView from '@/views/settings/SettingsGeneralView.vue'
import LoginView from '@/views/auth/LoginView.vue'

const routes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginView,
        meta: {requiresAuth: false}
    },
    {
        path: '/home',
        name: 'Home',
        component: HomeView,
        meta: {requiresAuth: true}
    },
    {
        path: '/portfolio',
        redirect: '/portfolio/list'
    },
    {
        path: '/portfolio/list',
        name: 'PortfolioList',
        component: PortfolioListView,
        meta: {requiresAuth: true}
    },
    {
        path: '/portfolio/detail/:id',
        name: 'PortfolioDetail',
        component: PortfolioDetailView,
        meta: {requiresAuth: true},
        props: true
    },
    {
        path: '/securities',
        redirect: '/securities/search'
    },
    {
        path: '/securities/search',
        name: 'SecuritiesSearch',
        component: SecuritiesSearchView,
        meta: {requiresAuth: true}
    },
    {
        path: '/securities/detail/:id',
        name: 'SecuritiesDetail',
        component: SecuritiesDetailView,
        meta: {requiresAuth: true},
        props: true
    },
    {
        path: '/orders',
        redirect: '/orders/list'
    },
    {
        path: '/orders/list',
        name: 'OrdersList',
        component: OrdersListView,
        meta: {requiresAuth: true}
    },
    {
        path: '/orders/detail/:id',
        name: 'OrdersDetail',
        component: OrdersDetailView,
        meta: {requiresAuth: true},
        props: true
    },
    {
        path: '/accounts',
        redirect: '/accounts/balance'
    },
    {
        path: '/accounts/balance',
        name: 'AccountsBalance',
        component: AccountsBalanceView,
        meta: {requiresAuth: true}
    },
    {
        path: '/accounts/detail/:id',
        name: 'AccountsDetail',
        component: AccountsDetailView,
        meta: {requiresAuth: true},
        props: true
    },
    {
        path: '/analytics',
        name: 'Analytics',
        component: AnalyticsView,
        meta: {requiresAuth: true}
    },
    {
        path: '/settings',
        redirect: '/settings/general'
    },
    {
        path: '/settings/general',
        name: 'SettingsGeneral',
        component: SettingsGeneralView,
        meta: {requiresAuth: true}
    }
]

const router = createRouter({
    history: createWebHistory('/prototype/'),
    routes,
    scrollBehavior: () => ({left: 0, top: 0})
})

// Navigation guard for authentication
router.beforeEach((to: any, _from: any, next: any) => {
    const authStore: any = useAuthStore()

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        // Redirect to login if not authenticated
        next({name: 'Login'})
    } else if (to.name === 'Login' && authStore.isAuthenticated) {
        // Redirect to home if already authenticated and trying to access login
        next({name: 'Home'})
    } else {
        next()
    }
})

export default router

// Import auth store inside the guard to avoid circular dependency
function useAuthStore() {
    return import('@/store/auth').then(m => m.useAuthStore())
}

import {createApp} from 'vue'
import {createPinia} from 'pinia'
import App from './App.vue'
import router from './router'
import {initPageTitle} from '@/composables/usePageTitle'

// Import design tokens (canonical color / spacing / radius / shadow / typography)
import '@/assets/css/tokens.css'

// Import global styles
import '@/assets/styles/global.scss'

// Pinia
const pinia = createPinia()

// Create app
const app = createApp(App)
app.use(pinia)
app.use(router)

// Expose router globally for VM navigateTo helpers
;(window as any).__VUE_ROUTER__ = router

// Initialize page title handling
initPageTitle(router)

// Mount
app.mount('#app')
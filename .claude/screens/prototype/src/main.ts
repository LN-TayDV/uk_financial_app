import {createApp} from 'vue'
import {createPinia} from 'pinia'
import App from './App.vue'
import router from './router'
import {initPageTitle} from '@/composables/usePageTitle'

// Import global styles
import '@/assets/styles/global.scss'

// Pinia
const pinia = createPinia()

// Create app
const app = createApp(App)
app.use(pinia)
app.use(router)

// Initialize page title handling
initPageTitle(router)

// Mount
app.mount('#app')
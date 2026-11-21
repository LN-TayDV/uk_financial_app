import {defineStore} from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        sidebarCollapsed: false,
        theme: 'light' as 'light' | 'dark',
        loading: false,
        notificationCount: 0
    }),
    getters: {
        isSidebarCollapsed: (state) => state.sidebarCollapsed,
        isDarkTheme: (state) => state.theme === 'dark'
    },
    actions: {
        toggleSidebar() {
            this.sidebarCollapsed = !this.sidebarCollapsed
        },
        setTheme(theme: 'light' | 'dark') {
            this.theme = theme
        },
        setLoading(loading: boolean) {
            this.loading = loading
        },
        incrementNotificationCount() {
            this.notificationCount++
        },
        decrementNotificationCount() {
            if (this.notificationCount > 0) {
                this.notificationCount--
            }
        },
        clearNotifications() {
            this.notificationCount = 0
        }
    }
})

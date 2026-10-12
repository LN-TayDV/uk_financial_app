import {defineStore} from 'pinia'

export interface Tab {
    id: number
    label: string
    icon: string
    active: boolean
    count?: number
}

export const useWorkspaceStore = defineStore('workspace', {
    state: () => ({
        activeTabId: 1,
        tabs: [] as Tab[],
        history: [] as string[]
    }),
    getters: {
        activeTab: (state) => state.tabs.find(tab => tab.id === state.activeTabId),
        isTabActive: (state) => (tabId: number) => state.activeTabId === tabId
    },
    actions: {
        setActiveTab(tabId: number) {
            this.activeTabId = tabId
        },
        addToHistory(path: string) {
            this.history.push(path)
            // Keep only last 10 entries
            if (this.history.length > 10) {
                this.history = this.history.slice(-10)
            }
        },
        clearHistory() {
            this.history = []
        },
        goBack() {
            if (this.history.length > 0) {
                this.history.pop()
                const previous = this.history[this.history.length - 1] || '/home'
                // In real app, we'd use router.push(previous)
                console.log(`Navigating back to ${previous}`)
            }
        }
    }
})

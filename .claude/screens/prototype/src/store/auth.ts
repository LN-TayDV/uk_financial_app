import {defineStore} from 'pinia'

export interface User {
    id: string
    name: string
    email: string
    role: 'admin' | 'manager' | 'analyst' | 'viewer'
    avatar?: string
}

// Mock user for prototype
const mockUser: User = {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?img=1'
}

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: mockUser as User, // Auto-login for prototype
        isAuthenticated: true, // Auto-login for prototype
        token: 'mock-token-' + Date.now()
    }),
    getters: {
        userName: (state) => state.user?.name || '',
        userRole: (state) => state.user?.role || 'viewer',
        userInitials: (state) => {
            if (!state.user?.name) return 'U'
            const parts = state.user.name.split(' ')
            if (parts.length >= 2) {
                return parts[0][0] + parts[parts.length - 1][0]
            }
            return state.user.name[0]
        }
    },
    actions: {
        login(_credentials: { email: string; password: string }) {
            // Mock login - in real app this would call an API
            return new Promise((resolve) => {
                setTimeout(() => {
                    // Mock user data
                    const mockUser: User = {
                        id: '1',
                        name: 'Nguyễn Văn A',
                        email: 'nguyenvana@example.com',
                        role: 'admin',
                        avatar: 'https://i.pravatar.cc/150?img=1'
                    }

                    this.user = mockUser
                    this.isAuthenticated = true
                    this.token = 'mock-token-' + Date.now()

                    resolve(mockUser)
                }, 800)
            })
        },
        logout() {
            this.user = {} as User
            this.isAuthenticated = false
            this.token = ''
            // In real app, we'd clear cookies, local storage, etc.
        },
        updateUser(userData: Partial<User>) {
            if (this.user) {
                this.user = {...this.user, ...userData}
            }
        }
    }
})

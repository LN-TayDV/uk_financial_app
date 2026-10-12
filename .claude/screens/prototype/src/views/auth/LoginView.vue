<template>
    <div class="login min-h-screen flex items-center justify-center">
        <div class="max-w-md w-full p-8 bg-card rounded-lg shadow-lg">
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold text-primary mb-2">UK Financial App</h1>
                <p class="text-muted">Prototype - MOCK DATA ONLY</p>
            </div>

            <form class="space-y-4" @submit.prevent="handleLogin">
                <div>
                    <label class="block text-sm font-medium text-primary mb-1" for="email">
                        Email
                    </label>
                    <input
                        id="email"
                        v-model="credentials.email"
                        class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="nguyenvana@example.com"
                        required
                        type="email"
                    />
                </div>

                <div>
                    <label class="block text-sm font-medium text-primary mb-1" for="password">
                        Mật khẩu
                    </label>
                    <input
                        id="password"
                        v-model="credentials.password"
                        class="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Nhập mật khẩu"
                        required
                        type="password"
                    />
                </div>

                <div class="pt-4">
                    <button
                        :disabled="isLoading"
                        class="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        type="submit"
                    >
                        {{ isLoading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
                    </button>
                </div>
            </form>

            <div class="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-md">
                <p class="text-xs text-warning">
                    <strong>MOCK DATA ONLY:</strong> This is a prototype. Any credentials will work for demo purposes.
                </p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

const isLoading = ref(false)
const credentials = ref({
    email: 'nguyenvana@example.com',
    password: 'password'
})

async function handleLogin() {
    isLoading.value = true
    try {
        await authStore.login(credentials.value)
        router.push('/home')
    } catch (error) {
        console.error('Login failed:', error)
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped>
.login {
    background: linear-gradient(135deg, var(--primary-light) 0%, var(--bg) 100%);
}
</style>

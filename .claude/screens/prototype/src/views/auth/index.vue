<template>
    <div class="login-page">
        <div class="login-card">
            <div class="login-header">
                <h1>UK Financial App</h1>
                <p>Prototype - MOCK DATA ONLY</p>
            </div>

            <form class="login-form" @submit.prevent="handleLogin">
                <div class="field">
                    <label for="email">Email</label>
                    <input
                        id="email"
                        v-model="credentials.email"
                        type="email"
                        placeholder="nguyenvana@example.com"
                        required
                    />
                </div>

                <div class="field">
                    <label for="password">Mật khẩu</label>
                    <input
                        id="password"
                        v-model="credentials.password"
                        type="password"
                        placeholder="Nhập mật khẩu"
                        required
                    />
                </div>

                <button type="submit" :disabled="isLoading" class="btn btn-primary btn-full">
                    {{ isLoading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
                </button>
            </form>

            <div class="login-notice">
                <p>Sử dụng email/password bất kỳ để đăng nhập mock.</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()
const isLoading = ref(false)

const credentials = reactive({
    email: '',
    password: ''
})

async function handleLogin() {
    isLoading.value = true
    try {
        await authStore.login(credentials.email, credentials.password)
        router.push({ name: 'HOM001' })
    } catch (error) {
        console.error('Login failed:', error)
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped>
.login-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
}

.login-card {
    width: 100%;
    max-width: 400px;
    padding: 32px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}

.login-header {
    text-align: center;
    margin-bottom: 24px;
}

.login-header h1 {
    font-size: 24px;
    font-weight: 700;
    color: var(--primary);
    margin: 0 0 8px;
}

.login-header p {
    font-size: 13px;
    color: var(--text-muted);
    margin: 0;
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.field label {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-secondary);
}

.field input {
    height: 40px;
    padding: 0 12px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 14px;
}

.field input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(66, 99, 235, 0.1);
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    padding: 0 16px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
}

.btn-primary {
    background: var(--primary);
    color: white;
    border: none;
}

.btn-primary:hover {
    background: var(--primary-dark);
}

.btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.btn-full {
    width: 100%;
}

.login-notice {
    margin-top: 16px;
    padding: 12px;
    background: var(--warning-bg);
    border-radius: 8px;
    text-align: center;
}

.login-notice p {
    font-size: 12px;
    color: var(--warning);
    margin: 0;
}
</style>

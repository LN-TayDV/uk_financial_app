<template>
    <div class="login-page">
        <div class="login-card">
            <div class="login-header">
                <h1>{{ t('AUTH_1') }}</h1>
                <p>{{ t('AUTH_2') }}</p>
            </div>

            <form class="login-form" @submit.prevent="onLogin">
                <div class="field">
                    <label for="email">{{ t('AUTH_3') }}</label>
                    <input
                        id="email"
                        v-model="credentials.email"
                        :placeholder="t('AUTH_4')"
                        required
                        type="email"
                    />
                </div>

                <div class="field">
                    <label for="password">{{ t('AUTH_5') }}</label>
                    <input
                        id="password"
                        v-model="credentials.password"
                        :placeholder="t('AUTH_6')"
                        required
                        type="password"
                    />
                </div>

                <button :disabled="isLoading" class="btn btn-primary btn-full" type="submit">
                    {{ isLoading ? t('AUTH_8') : t('AUTH_7') }}
                </button>
            </form>

            <div class="login-notice">
                <p>{{ t('AUTH_9') }}</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {credentials, handleLogin, isLoading, t} from './auth.vm'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

async function onLogin() {
    await handleLogin(router, authStore)
}
</script>
<style scoped src="./auth.style.css"></style>

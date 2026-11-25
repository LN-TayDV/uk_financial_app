<script lang="ts" setup>
/**
 * AUTH 001 — A: Xác thực & Đăng nhập
 * Template only — mọi logic/binding nằm ở `./auth001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './auth001.a.vm';

const vm = getModel('AUTH001_A');

function handleLogin() {
    void vm.handleLogin();
}

function handleRetry() {
    void vm.retry();
}

function handleClearError() {
    vm.clearError();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
        void vm.handleLogin();
    }
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <app-page-layout :max-width="520" align="center" class="auth001-a-page">
        <div class="auth001-container">
            <!-- Z-CMD: Logo -->
            <header class="screen-header">
                <div class="auth001-logo">{{ t('AUTH001_10') }}</div>
            </header>

            <!-- Z-WORK: Login Form -->
            <section class="z-work auth001-work" role="region" aria-label="Đăng nhập">
                <div class="auth001-card">
                    <h1 class="auth001-title">{{ t('AUTH001_1') }}</h1>

                    <!-- ERROR BANNER -->
                    <div
                        v-if="vm.errorMessage"
                        class="auth001-error-banner"
                        role="alert"
                        aria-live="assertive"
                    >
                        {{ vm.errorMessage }}
                        <nts-button
                            :text="t('AUTH001_15')"
                            variant="transparent"
                            size="small"
                            type="button"
                            @click="handleClearError"
                        />
                    </div>

                    <form class="auth001-form" @submit.prevent="handleLogin">
                        <div class="auth001-field">
                            <label class="auth001-label">{{ t('AUTH001_2') }}</label>
                            <nts-input
                                :placeholder="t('AUTH001_11')"
                                v-model="vm.username"
                                type="text"
                            />
                        </div>

                        <div class="auth001-field">
                            <label class="auth001-label">{{ t('AUTH001_3') }}</label>
                            <nts-input
                                :placeholder="t('AUTH001_12')"
                                v-model="vm.password"
                                type="password"
                            />
                        </div>

                        <div class="auth001-field auth001-field--checkbox">
                            <nts-checkbox
                                :checked="vm.rememberMe"
                                @change="(checked: unknown) => vm.setRememberMe(checked === true)"
                            >
                                {{ t('AUTH001_4') }}
                            </nts-checkbox>
                        </div>

                        <div class="auth001-actions">
                            <nts-button
                                :text="t('AUTH001_5')"
                                variant="primary"
                                type="submit"
                                :disabled="!vm.isFormValid || vm.isLoading"
                                :loading="vm.isLoading"
                            />
                        </div>
                    </form>

                    <div class="auth001-links">
                        <a :href="'#forgot'" class="auth001-link">{{ t('AUTH001_6') }}</a>
                        <a :href="'#register'" class="auth001-link">{{ t('AUTH001_7') }}</a>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="auth001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'auth001-toast--error': toast.isError}"
                    class="auth001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./auth001.a.style.css"></style>
<template>
    <header class="header flex items-center justify-between px-4">
        <!-- Logo/Brand -->
        <div class="flex items-center gap-3">
            <div class="logo">
                <span class="text-xl font-bold text-primary">UK Financial</span>
                <span class="text-sm text-muted">Prototype</span>
            </div>
        </div>

        <!-- Navigation/Search -->
        <div class="flex items-center gap-4">
            <!-- Search -->
            <div class="relative w-64">
                <input
                    class="w-full pl-10 pr-4 py-2 rounded-md bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Tìm kiếm..."
                    type="text"
                />
                <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 21l-4.35-4.35M10.5 10.5a6 6 0 1012 0-6 6 0 00-12 0z" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2"/>
                </svg>
            </div>

            <!-- Language Switcher -->
            <div class="relative">
                <button
                    class="flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-neutral-100 focus:outline-none focus:ring-2 focus-ring-primary focus:ring-offset-2">
                    <span class="text-capitalize">{{ currentLanguage }}</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                         xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </button>
                <div class="absolute right-0 mt-2 w-32 bg-card border border-neutral-200 rounded-md shadow-lg z-20">
                    <button class="w-full text-left px-3 py-2 hover:bg-neutral-100" @click="changeLanguage('vi')">Tiếng
                        Việt
                    </button>
                    <button class="w-full text-left px-3 py-2 hover:bg-neutral-100" @click="changeLanguage('en')">
                        English
                    </button>
                </div>
            </div>

            <!-- User Menu -->
            <div class="relative">
                <button
                    class="flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-neutral-100 focus:outline-none focus:ring-2 focus-ring-primary focus:ring-offset-2">
                    <span class="hidden md:inline">{{ userName }}</span>
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                         xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.25 5.653a9.74 9.74 0 00-1.607-.296A5.986 5.986 0 004.5 12a5.986 5.986 0 002.239.764A9.753 9.753 0 0012 16.5a9.753 9.753 0 009.761-2.29c1.257-.487 2.239-1.08 2.239-1.764A5.986 5.986 0 0019.5 12a5.986 5.986 0 00-2.239-.764A9.74 9.74 0 0018.75 5.653z" stroke-linecap="round" stroke-linejoin="round"
                              stroke-width="2"/>
                    </svg>
                </button>
                <div
                    class="absolute right-0 mt-2 w-40 bg-card border border-neutral-200 rounded-md shadow-lg z-20 py-1">
                    <div class="flex items-center gap-2 px-3 py-2 text-sm hover:bg-neutral-100 cursor-pointer">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                             xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496" stroke-linecap="round" stroke-linejoin="round"
                                  stroke-width="2"/>
                        </svg>
                        Hồ sơ
                    </div>
                    <div class="border-t border-neutral-200"></div>
                    <div class="flex items-center gap-2 px-3 py-2 text-sm hover:bg-neutral-100 cursor-pointer">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                             xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 7.5V4.5m0 0l3-3m-3 3l3 3M7.5 9l7.5-7.5" stroke-linecap="round" stroke-linejoin="round"
                                  stroke-width="2"/>
                        </svg>
                        Đăng xuất
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
import {useAuthStore} from '@/store/auth'
import {useI18n} from 'vue-i18n'

const authStore = useAuthStore()
const {t, locale} = useI18n()

const userName = ref(authStore.user?.name || 'Người dùng')
const currentLanguage = ref(locale.value === 'vi' ? 'Tiếng Việt' : 'English')

function changeLanguage(lang: string) {
    // In a real app, this would call i18n.changeLanguage(lang)
    // For prototype, we'll just update the display
    currentLanguage.value = lang === 'vi' ? 'Tiếng Việt' : 'English'
}
</script>

<style scoped>
.header {
    height: var(--header-height);
    background-color: var(--card-bg);
    border-bottom: 1px solid var(--border);
    /* Fixed positioning will be handled by layout */
}

.logo span:first-child {
    background: linear-gradient(to right, var(--primary), var(--primary-dark));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.logo span:last-child {
    font-weight: var(--font-weight-medium);
}

input::placeholder {
    color: var(--text-muted);
}
</style>

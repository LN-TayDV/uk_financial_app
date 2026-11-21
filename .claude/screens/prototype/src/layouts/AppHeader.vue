<template>
    <header class="header">
        <!-- Reactive locale tick: forces re-render on language change -->
        <span v-show="false">{{ _localeTick }}</span>
        <!-- Logo/Brand -->
        <div class="header-brand">
            <router-link class="brand-link" to="/view/hom/001/a">
                <span aria-hidden="true" class="brand-icon">📊</span>
                <span class="brand-text-primary">{{ t('NAV_APP_NAME') }}</span>
                <span class="brand-text-secondary">{{ t('NAV_APP_TAGLINE') }}</span>
            </router-link>
        </div>

        <!-- Navigation/Search -->
        <div class="header-actions">
            <!-- Business Mode Selector -->
            <BusinessModeSelector/>

            <!-- Search -->
            <div class="search-box" role="search">
                <input
                    :aria-label="t('NAV_SEARCH_LABEL')"
                    :placeholder="t('NAV_SEARCH')"
                    class="search-input"
                    type="text"
                />
                <svg aria-hidden="true" class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M21 21l-4.35-4.35M10.5 10.5a6 6 0 1012 0-6 6 0 00-12 0z" stroke-linecap="round"
                          stroke-linejoin="round" stroke-width="2"/>
                </svg>
            </div>

            <!-- Language Switcher -->
            <div class="dropdown">
                <button
                    aria-expanded="false"
                    aria-haspopup="true"
                    class="btn btn--outline btn--sm dropdown-toggle"
                    @click="showLangDropdown = !showLangDropdown"
                >
                    <span>{{ currentLanguage }}</span>
                    <svg aria-hidden="true" class="dropdown-arrow" fill="none" stroke="currentColor"
                         viewBox="0 0 24 24">
                        <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </button>
                <div v-if="showLangDropdown" class="dropdown-menu" role="menu">
                    <button class="dropdown-item" role="menuitem" @click="changeLanguage('vi')">{{
                            t('NAV_LANG_VI')
                        }}
                    </button>
                    <button class="dropdown-item" role="menuitem" @click="changeLanguage('en')">{{
                            t('NAV_LANG_EN')
                        }}
                    </button>
                </div>
            </div>

            <!-- User Menu -->
            <div class="dropdown">
                <button
                    aria-expanded="false"
                    aria-haspopup="true"
                    class="btn btn--outline btn--sm dropdown-toggle"
                    @click="showUserDropdown = !showUserDropdown"
                >
                    <span class="user-name">{{ userName }}</span>
                    <svg aria-hidden="true" class="dropdown-arrow" fill="none" stroke="currentColor"
                         viewBox="0 0 24 24">
                        <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </button>
                <div v-if="showUserDropdown" class="dropdown-menu dropdown-menu--user" role="menu">
                    <div class="dropdown-item" role="menuitem">
                        <svg aria-hidden="true" class="dropdown-item-icon" fill="none" stroke="currentColor"
                             viewBox="0 0 24 24">
                            <path
                                d="M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496"
                                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                        {{ t('NAV_PROFILE') }}
                    </div>
                    <hr class="dropdown-divider"/>
                    <div class="dropdown-item dropdown-item--danger" role="menuitem" @click="logout">
                        <svg aria-hidden="true" class="dropdown-item-icon" fill="none" stroke="currentColor"
                             viewBox="0 0 24 24">
                            <path d="M9 7.5V4.5m0 0l3-3m-3 3l3 3M7.5 9l7.5-7.5" stroke-linecap="round"
                                  stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                        {{ t('NAV_LOGOUT') }}
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from 'vue'
import {useAuthStore} from '@/store/auth'
import {useRouter} from 'vue-router'
import {useI18n} from '@/composables/useI18n'
import {useLanguage} from '@/composables/useLanguage'
import BusinessModeSelector from '@/components/BusinessModeSelector.vue'

const authStore = useAuthStore()
const router = useRouter()
const {t, locale} = useI18n()
const {currentLanguage} = useLanguage()
const _localeTick = computed(() => locale.value)

const userName = computed(() => authStore.user?.name || t('NAV_PROFILE'))
const showLangDropdown = ref(false)
const showUserDropdown = ref(false)

function changeLanguage(lang: 'vi' | 'en') {
    useLanguage().setLanguage(lang)
    showLangDropdown.value = false
}

function logout() {
    authStore.logout()
    router.push('/login')
    showUserDropdown.value = false
}

// Close dropdowns on outside click
onMounted(() => {
    document.addEventListener('click', handleOutsideClick)
})

function handleOutsideClick(event: MouseEvent) {
    const target = event.target as HTMLElement
    if (!target.closest('.dropdown')) {
        showLangDropdown.value = false
        showUserDropdown.value = false
    }
}
</script>

<style scoped>
.header {
    height: var(--header-height);
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 30px;
    position: sticky;
    top: 0;
    z-index: 10;
}

/* Brand */
.header-brand {
    flex-shrink: 0;
}

.brand-link {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--text);
    text-decoration: none;
    font-weight: 600;
}

.brand-icon {
    font-size: var(--font-size-xl);
}

.brand-text-primary {
    font-size: var(--font-size-xl);
    font-weight: 700;
    background: linear-gradient(to right, var(--primary), var(--primary-hover));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.brand-text-secondary {
    font-size: var(--font-size-sm);
    color: var(--text-muted);
    font-weight: 500;
}

/* Actions */
.header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

/* Search Box */
.search-box {
    position: relative;
    flex: 0 0 280px;
    max-width: 280px;
}

.search-input {
    width: 100%;
    padding: 8px 12px 8px 36px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface-sunken);
    font-size: var(--font-size-sm);
    color: var(--text);
    outline: none;
    transition: border-color 0.15s, background 0.15s;
}

.search-input:focus {
    border-color: var(--primary);
    background: var(--card-bg);
}

.search-input::placeholder {
    color: var(--text-muted);
}

.search-icon {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    width: 16px;
    height: 16px;
    color: var(--text-muted);
    pointer-events: none;
}

/* Dropdown */
.dropdown {
    position: relative;
}

.dropdown-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
}

.dropdown-arrow {
    width: 14px;
    height: 14px;
    color: var(--text-muted);
    flex-shrink: 0;
}

.dropdown-menu {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    min-width: 140px;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    padding: 4px 0;
    z-index: 100;
    animation: fadeIn 0.15s ease;
}

.dropdown-menu--user {
    min-width: 160px;
}

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 14px;
    border: none;
    background: transparent;
    font-size: var(--font-size-sm);
    color: var(--text);
    text-align: left;
    cursor: pointer;
    transition: background 0.1s;
}

.dropdown-item:hover {
    background: var(--surface-sunken);
}

.dropdown-item--danger {
    color: var(--danger);
}

.dropdown-item--danger:hover {
    background: var(--danger-bg);
}

.dropdown-item-icon {
    width: 16px;
    height: 16px;
    color: var(--text-muted);
    flex-shrink: 0;
}

.dropdown-divider {
    border: none;
    border-top: 1px solid var(--border);
    margin: 4px 0;
}

.user-name {
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--text);
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-4px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Mobile menu button */
.mobile-menu-btn {
    display: none;
    height: 36px;
    width: 36px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--card-bg);
    cursor: pointer;
    align-items: center;
    justify-content: center;
}

@media (max-width: 768px) {
    .mobile-menu-btn {
        display: flex;
    }

    .search-box {
        display: none;
    }

    .header {
        padding: 0 16px;
    }
}
</style>

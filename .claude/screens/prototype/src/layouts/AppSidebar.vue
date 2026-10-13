<template>
    <aside :class="['app-sidebar', { collapsed: isCollapsed }]" aria-label="Main navigation">
        <!-- Logo/Brand -->
        <div class="sidebar-brand">
            <router-link class="brand-link" to="/view/hom/001/a" @click.native="toggleCollapse">
                <span aria-hidden="true" class="brand-icon">📊</span>
                <span v-if="!isCollapsed" class="brand-text">Finora</span>
            </router-link>
        </div>

        <!-- Navigation Menu -->
        <nav aria-label="Main menu" class="sidebar-nav" role="navigation">
            <ul class="nav-list">

                <!-- HOM - Home -->
                <li class="nav-section">
                    <router-link
                        :title="t('NAV_HOME')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/hom/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🏠</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_HOME') }}</span>
                    </router-link>
                </li>

                <!-- PFL - Portfolio Management -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_PORTFOLIO') }}</div>
                    <router-link
                        :title="t('NAV_PFL_LIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/pfl/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📁</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_PFL_LIST') }}</span>
                    </router-link>
                </li>

                <!-- SEC - Securities -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SECURITIES') }}</div>
                    <router-link
                        :title="t('NAV_SEC_SEARCH')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/sec/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📈</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_SEC_SEARCH') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_SEC_WATCHLIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/sec/003/a"
                    >
                        <span aria-hidden="true" class="nav-icon">⭐</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_SEC_WATCHLIST') }}</span>
                    </router-link>
                </li>

                <!-- ORD - Orders -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ORDERS') }}</div>
                    <router-link
                        :title="t('NAV_ORD_LIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/ord/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📋</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ORD_LIST') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_ORD_ENTRY')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/ord/002/a"
                    >
                        <span aria-hidden="true" class="nav-icon">➕</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ORD_ENTRY') }}</span>
                    </router-link>
                </li>

                <!-- ACC - Accounts / Cash Flow -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ACCOUNTS') }}</div>
                    <router-link
                        :title="t('NAV_ACC_CASH')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/acc/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">💰</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ACC_CASH') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_ACC_TXN')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/acc/002/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📊</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ACC_TXN') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_ACC_BALANCE')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/acc/003/a"
                    >
                        <span aria-hidden="true" class="nav-icon">⚖️</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ACC_BALANCE') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_ACC_RECON')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/acc/101/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🔍</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ACC_RECON') }}</span>
                    </router-link>
                </li>

                <!-- ANL - Analytics -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ANALYTICS') }}</div>
                    <router-link
                        :title="t('NAV_ANL_PERF')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/anl/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📊</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ANL_PERF') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_ANL_RISK')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/anl/002/a"
                    >
                        <span aria-hidden="true" class="nav-icon">⚠️</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_ANL_RISK') }}</span>
                    </router-link>
                </li>

                <!-- APA - Approval -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_APPROVAL') }}</div>
                    <router-link
                        :title="t('NAV_APA_LIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/apa/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">✅</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_APA_LIST') }}</span>
                    </router-link>
                </li>

                <!-- CAS - Cash Management -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CASH') }}</div>
                    <router-link
                        :title="t('NAV_CAS_DEPOSIT')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/cas/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">💵</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_CAS_DEPOSIT') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_CAS_WITHDRAW')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/cas/002/a"
                    >
                        <span aria-hidden="true" class="nav-icon">💸</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_CAS_WITHDRAW') }}</span>
                    </router-link>
                </li>

                <!-- CFN - Cash Flow -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CASH_FLOW') }}</div>
                    <router-link
                        :title="t('NAV_CFN_FORECAST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/cfn/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📅</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_CFN_FORECAST') }}</span>
                    </router-link>
                </li>

                <!-- DAT - Data Management -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_DATA') }}</div>
                    <router-link
                        :title="t('NAV_DAT_IMPORT')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/dat/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📥</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_DAT_IMPORT') }}</span>
                    </router-link>
                </li>

                <!-- FRM - Forms -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_FORMS') }}</div>
                    <router-link
                        :title="t('NAV_FRM_LIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/frm/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">📝</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_FRM_LIST') }}</span>
                    </router-link>
                </li>

                <!-- GOV - Governance -->
                <li class="nav-section">
                    <router-link
                        :title="t('NAV_GOV')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/gov/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🏛️</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_GOV') }}</span>
                    </router-link>
                </li>

                <!-- SET - Settings -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SETTINGS') }}</div>
                    <router-link
                        :title="t('NAV_SET_GENERAL')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/set/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">⚙️</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_SET_GENERAL') }}</span>
                    </router-link>
                </li>

                <!-- SYS - System -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SYSTEM') }}</div>
                    <router-link
                        :title="t('NAV_SYS_USERS')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/sys/101/a"
                    >
                        <span aria-hidden="true" class="nav-icon">👥</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_SYS_USERS') }}</span>
                    </router-link>
                    <router-link
                        :title="t('NAV_SYS_ROLES')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/sys/102/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🔐</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_SYS_ROLES') }}</span>
                    </router-link>
                </li>

                <!-- TAX - Tax -->
                <li class="nav-section">
                    <router-link
                        :title="t('NAV_TAX')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/tax/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🧾</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_TAX') }}</span>
                    </router-link>
                </li>

                <!-- TSX - Transactions -->
                <li class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_TRANSACTIONS') }}</div>
                    <router-link
                        :title="t('NAV_TSX_LIST')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/tsx/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">💱</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_TSX_LIST') }}</span>
                    </router-link>
                </li>

                <!-- UID - UI Design (Dev only) -->
                <li class="nav-section">
                    <router-link
                        :title="t('NAV_UID')"
                        class="nav-item"
                        exact-active-class="active"
                        to="/view/uid/001/a"
                    >
                        <span aria-hidden="true" class="nav-icon">🎨</span>
                        <span v-if="!isCollapsed" class="nav-label">{{ t('NAV_UID') }}</span>
                    </router-link>
                </li>
            </ul>
        </nav>

        <!-- Collapse Toggle -->
        <button
            :aria-label="isCollapsed ? t('NAV_EXPAND') : t('NAV_COLLAPSE')"
            aria-expanded="false"
            class="sidebar-toggle"
            @click="toggleCollapse"
        >
      <span aria-hidden="true" class="toggle-icon">
        <svg v-if="isCollapsed" fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
             width="20">
          <path d="M9 18l6-6-6-6"/>
        </svg>
        <svg v-else fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="20">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </span>
        </button>
    </aside>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
import {useI18n} from '@/composables/useI18n'

const {t} = useI18n()
const isCollapsed = ref(false)

function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value
}

// Expose for potential parent communication
defineExpose({
    isCollapsed,
    toggleCollapse
})
</script>

<style scoped>
.app-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 60px; /* Account for footer */
    width: 260px;
    background: var(--uk-app-surface);
    border-right: 1px solid var(--uk-app-border);
    display: flex;
    flex-direction: column;
    z-index: 100;
    transition: width var(--uk-app-transition-fast);
    overflow-y: auto;
}

.app-sidebar.collapsed {
    width: 72px;
}

/* Brand */
.sidebar-brand {
    padding: var(--uk-app-space-4);
    border-bottom: 1px solid var(--uk-app-border);
}

.brand-link {
    display: flex;
    align-items: center;
    gap: var(--uk-app-space-3);
    color: var(--uk-app-text);
    text-decoration: none;
    font-weight: 600;
    font-size: var(--uk-app-text-lg);
}

.brand-icon {
    font-size: var(--uk-app-text-xl);
    flex-shrink: 0;
}

.brand-text {
    white-space: nowrap;
    overflow: hidden;
}

/* Navigation */
.sidebar-nav {
    flex: 1;
    padding: var(--uk-app-space-3) 0;
    overflow-y: auto;
}

.nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.nav-section {
    margin-bottom: var(--uk-app-space-2);
}

.nav-section-header {
    padding: var(--uk-app-space-2) var(--uk-app-space-4);
    font-size: var(--uk-app-text-xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--uk-app-text-muted);
    white-space: nowrap;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: var(--uk-app-space-3);
    padding: var(--uk-app-space-2) var(--uk-app-space-4);
    color: var(--uk-app-text-secondary);
    text-decoration: none;
    border-radius: 0;
    transition: background-color var(--uk-app-transition-fast), color var(--uk-app-transition-fast);
    white-space: nowrap;
}

.nav-item:hover {
    background: var(--uk-app-surface-hover);
    color: var(--uk-app-text);
}

.nav-item.active {
    background: var(--uk-app-primary-light);
    color: var(--uk-app-primary);
    font-weight: 500;
}

.nav-icon {
    font-size: var(--uk-app-text-lg);
    flex-shrink: 0;
    width: 24px;
    text-align: center;
}

.nav-label {
    font-size: var(--uk-app-text-sm);
    overflow: hidden;
    text-overflow: ellipsis;
}

.app-sidebar.collapsed .nav-item {
    justify-content: center;
    padding: var(--uk-app-space-2);
}

.app-sidebar.collapsed .nav-label {
    display: none;
}

.app-sidebar.collapsed .nav-section-header {
    display: none;
}

/* Toggle Button */
.sidebar-toggle {
    position: absolute;
    bottom: 70px;
    left: 50%;
    transform: translateX(-50%);
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--uk-app-surface);
    border: 1px solid var(--uk-app-border);
    border-radius: var(--uk-app-radius-full);
    color: var(--uk-app-text-secondary);
    cursor: pointer;
    transition: background-color var(--uk-app-transition-fast), color var(--uk-app-transition-fast);
    z-index: 101;
}

.sidebar-toggle:hover {
    background: var(--uk-app-surface-hover);
    color: var(--uk-app-text);
}

.toggle-icon {
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Responsive */
@media (max-width: 1024px) {
    .app-sidebar {
        transform: translateX(-100%);
        transition: transform var(--uk-app-transition-normal);
    }

    .app-sidebar.open {
        transform: translateX(0);
    }
}
</style>

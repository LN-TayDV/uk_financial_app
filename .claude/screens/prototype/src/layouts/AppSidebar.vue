<template>
    <aside :class="['app-sidebar', { collapsed: isCollapsed }]" aria-label="Main navigation">
        <!-- Reactive locale tick: forces the sidebar to re-render on language change -->
        <span v-show="false">{{ _localeTick }}</span>
        <!-- Logo/Brand -->
        <div class="sidebar-brand">
            <router-link class="brand-link" to="/view/hom/001/a" @click.native="toggleCollapse">
                <span aria-hidden="true" class="brand-icon">📊</span>
                <span v-if="!isCollapsed" class="brand-text">Finora</span>
            </router-link>
        </div>

        <!-- Current Mode Indicator -->
        <div v-if="!isCollapsed" :class="`sidebar-mode-indicator--${modeStore.currentMode.toLowerCase()}`"
             class="sidebar-mode-indicator">
            <span aria-hidden="true" class="mode-icon">{{ modeStore.mode.icon }}</span>
            <span class="mode-label">{{ modeStore.modeLabel }}</span>
        </div>

        <!-- Navigation Menu -->
        <nav aria-label="Main menu" class="sidebar-nav" role="navigation">
            <ul class="nav-list">

                <!-- HOME -->
                <li v-if="showSection('home')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_HOME') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('home')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- INVESTMENT (PFL, SEC, ORD, ANL) -->
                <li v-if="isFeatureVisible('portfolio')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_PORTFOLIO') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('portfolio')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <li v-if="isFeatureVisible('securities')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SECURITIES') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('securities')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- ORDERS (Investment) -->
                <li v-if="isFeatureVisible('orders')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ORDERS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('orders')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- ACCOUNTS (Corporate) -->
                <li v-if="isFeatureVisible('accounts')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ACCOUNTS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('accounts')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- ANALYTICS (Investment) -->
                <li v-if="isFeatureVisible('analytics')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ANALYTICS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('analytics')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- APPROVAL (Corporate) -->
                <li v-if="isFeatureVisible('approval')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_APPROVAL') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('approval')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- CASH (Corporate) -->
                <li v-if="isFeatureVisible('cash')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CASH') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('cash')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- CORPFIN (Corporate) -->
                <li v-if="isFeatureVisible('corpfin')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CORPFIN') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('corpfin')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- DATA (Shared) -->
                <li v-if="showSection('data')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_DATA') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('data')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- FORMULAS (Shared) -->
                <li v-if="showSection('formulas')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_FORMULAS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('formulas')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- GOVERNANCE (Shared) -->
                <li v-if="showSection('governance')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_GOVERNANCE') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('governance')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- SETTINGS (Shared) -->
                <li v-if="showSection('settings')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SETTINGS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('settings')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- SYSTEM (Shared) -->
                <li v-if="showSection('system')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SYSTEM') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('system')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- TAX (Corporate) -->
                <li v-if="isFeatureVisible('tax')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_TAX') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('tax')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- TRANSACTIONS (Shared) -->
                <li v-if="showSection('transactions')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_TRANSACTIONS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('transactions')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
                </li>

                <!-- UIDEV (Dev only, Shared) -->
                <li v-if="showSection('uidev')" class="nav-section">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_UIDEV') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('uidev')"
                        :key="screen.id"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :to="screen.path"
                    />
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
                <svg v-if="isCollapsed" fill="none" height="20" stroke="currentColor" stroke-width="2"
                     viewBox="0 0 24 24" width="20">
                    <path d="M9 18l6-6-6-6"/>
                </svg>
                <svg v-else fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                     width="20">
                    <path d="M15 18l-6-6 6-6"/>
                </svg>
            </span>
        </button>
    </aside>
</template>

<script lang="ts" setup>
import {computed, defineComponent, h, ref} from 'vue'
import {RouterLink, useRouter} from 'vue-router'
import {useBusinessModeStore} from '@/store/businessMode'
import {i18nNav, useI18n} from '@/composables/useI18n'

const {t, locale} = useI18n()
// Touch `locale` in the template so Vue tracks it as a reactive dep for the
// whole sidebar tree, ensuring language changes re-render every label.
const _localeTick = computed(() => locale.value)
const router = useRouter()
const isCollapsed = ref(false)

// Feature tree structure - matches FEATURE_TREE.md sidebar mapping
// isChild = true => rendered as nested sub-item under its parent mainEntry
type NavKey = keyof typeof i18nNav.vi
type NavEntry = { id: string; path: string; icon: string; titleKey: NavKey; isMainEntry?: boolean }

/**
 * Thanh điều hướng chính CHỈ chứa các điểm vào nghiệp vụ cấp chính (`isMainEntry: true`).
 * Màn hình con (có `parentScreen` / `isMainEntry: false`) KHÔNG được xuất hiện ở đây;
 * chúng được truy cập thông qua button, link, tab, bảng dữ liệu hoặc thao tác nghiệp vụ
 * trên màn hình cha.
 *
 * Danh sách main entry khớp với `router/index.ts` meta `isMainEntry: true`.
 */
const featureTree: Record<string, NavEntry[]> = {
    home: [
        {id: 'HOM001A', path: '/view/hom/001/a', icon: '🏠', titleKey: 'NAV_HOME', isMainEntry: true},
    ],
    portfolio: [
        {id: 'PFL001A', path: '/view/pfl/001/a', icon: '📁', titleKey: 'NAV_PFL_LIST', isMainEntry: true},
    ],
    securities: [
        {id: 'SEC001A', path: '/view/sec/001/a', icon: '📈', titleKey: 'NAV_SEC_SEARCH', isMainEntry: true},
        {id: 'SEC003A', path: '/view/sec/003/a', icon: '⭐', titleKey: 'NAV_SEC_WATCHLIST', isMainEntry: true},
    ],
    orders: [
        {id: 'ORD001A', path: '/view/ord/001/a', icon: '📋', titleKey: 'NAV_ORD_LIST', isMainEntry: true},
    ],
    accounts: [
        {id: 'ACC001A', path: '/view/acc/001/a', icon: '💰', titleKey: 'NAV_ACC_CASH', isMainEntry: true},
        {id: 'ACC005A', path: '/view/acc/005/a', icon: '📋', titleKey: 'NAV_ACC_CODES', isMainEntry: true},
        {id: 'ACC101A', path: '/view/acc/101/a', icon: '⚙️', titleKey: 'NAV_ACC_SETTINGS', isMainEntry: true},
    ],
    analytics: [
        {id: 'ANL001A', path: '/view/anl/001/a', icon: '📊', titleKey: 'NAV_ANL_PORTFOLIO', isMainEntry: true},
    ],
    approval: [
        {id: 'APA001A', path: '/view/apa/001/a', icon: '📥', titleKey: 'NAV_APA_AR', isMainEntry: true},
        {id: 'APA002A', path: '/view/apa/002/a', icon: '📤', titleKey: 'NAV_APA_AP', isMainEntry: true},
        {id: 'APA101A', path: '/view/apa/101/a', icon: '📝', titleKey: 'NAV_APA_LIMITS', isMainEntry: true},
        {id: 'APA102A', path: '/view/apa/102/a', icon: '📄', titleKey: 'NAV_APA_RECON', isMainEntry: true},
    ],
    cash: [
        {id: 'CAS001A', path: '/view/cas/001/a', icon: '💵', titleKey: 'NAV_CAS_DASHBOARD', isMainEntry: true},
        {id: 'CAS101A', path: '/view/cas/101/a', icon: '⚙️', titleKey: 'NAV_CAS_CONFIG', isMainEntry: true},
    ],
    corpfin: [
        {id: 'CFN001A', path: '/view/cfn/001/a', icon: '📐', titleKey: 'NAV_CFN_DUPONT', isMainEntry: true},
        {id: 'CFN002A', path: '/view/cfn/002/a', icon: '📉', titleKey: 'NAV_CFN_ZSCORE', isMainEntry: true},
        {id: 'CFN003A', path: '/view/cfn/003/a', icon: '💡', titleKey: 'NAV_CFN_APPRAISAL', isMainEntry: true},
        {id: 'CFN004A', path: '/view/cfn/004/a', icon: '🎯', titleKey: 'NAV_CFN_COMMAND', isMainEntry: true},
        {id: 'CFN101A', path: '/view/cfn/101/a', icon: '⚙️', titleKey: 'NAV_CFN_WACC', isMainEntry: true},
        {id: 'CFN102A', path: '/view/cfn/102/a', icon: '📈', titleKey: 'NAV_CFN_GROWTH', isMainEntry: true},
    ],
    data: [
        {id: 'DAT001A', path: '/view/dat/001/a', icon: '📊', titleKey: 'NAV_DAT_READINESS', isMainEntry: true},
        {id: 'DAT101A', path: '/view/dat/101/a', icon: '🔗', titleKey: 'NAV_DAT_SOURCES', isMainEntry: true},
        {id: 'DAT102A', path: '/view/dat/102/a', icon: '📐', titleKey: 'NAV_DAT_MAPPING', isMainEntry: true},
        {id: 'DAT103A', path: '/view/dat/103/a', icon: '⏰', titleKey: 'NAV_DAT_STALE', isMainEntry: true},
    ],
    formulas: [
        {id: 'FRM001A', path: '/view/frm/001/a', icon: '📚', titleKey: 'NAV_FRM_LIBRARY', isMainEntry: true},
        {id: 'FRM101A', path: '/view/frm/101/a', icon: '🔧', titleKey: 'NAV_FRM_VARIABLES', isMainEntry: true},
    ],
    governance: [
        {id: 'GOV001A', path: '/view/gov/001/a', icon: '🏛️', titleKey: 'NAV_GOV_CLOSE', isMainEntry: true},
    ],
    settings: [
        {id: 'SET001A', path: '/view/set/001/a', icon: '⚙️', titleKey: 'NAV_SET_GENERAL', isMainEntry: true},
    ],
    system: [
        {id: 'SYS101A', path: '/view/sys/101/a', icon: '🏢', titleKey: 'NAV_SYS_COMPANY', isMainEntry: true},
        {id: 'SYS102A', path: '/view/sys/102/a', icon: '👥', titleKey: 'NAV_SYS_USERS', isMainEntry: true},
        {id: 'SYS103A', path: '/view/sys/103/a', icon: '🏦', titleKey: 'NAV_SYS_BANKS', isMainEntry: true},
        {id: 'SYS104A', path: '/view/sys/104/a', icon: '🔐', titleKey: 'NAV_SYS_PERMS', isMainEntry: true},
        {id: 'SYS105A', path: '/view/sys/105/a', icon: '📅', titleKey: 'NAV_SYS_PERIODS', isMainEntry: true},
        {id: 'SYS106A', path: '/view/sys/106/a', icon: '🌐', titleKey: 'NAV_SYS_LOCALE', isMainEntry: true},
        {id: 'SYS107A', path: '/view/sys/107/a', icon: '📋', titleKey: 'NAV_SYS_AUDIT', isMainEntry: true},
    ],
    tax: [
        {id: 'TAX001A', path: '/view/tax/001/a', icon: '🧾', titleKey: 'NAV_TAX_MGMT', isMainEntry: true},
    ],
    transactions: [
        {id: 'TSX001A', path: '/view/tsx/001/a', icon: '💱', titleKey: 'NAV_TSX_WORKSPACE', isMainEntry: true},
        {id: 'TSX101A', path: '/view/tsx/101/a', icon: '⭐', titleKey: 'NAV_TSX_FAVORITES', isMainEntry: true},
        {id: 'TSX102A', path: '/view/tsx/102/a', icon: '📅', titleKey: 'NAV_TSX_PERIODS', isMainEntry: true},
    ],
    uidev: [
        {id: 'UID001A', path: '/view/uid/001/a', icon: '🎨', titleKey: 'NAV_UID_KPI', isMainEntry: true},
    ],
}

function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value
}

function showSection(feature: string): boolean {
    const screens = featureTree[feature]
    if (!screens || screens.length === 0) return false
    // Check if any route exists for this feature
    return screens.some(s => router.hasRoute(s.id))
}

function getMainScreens(feature: string) {
    // featureTree chỉ chứa các điểm vào cấp chính (isMainEntry: true).
    return featureTree[feature] || []
}

/**
 * Map sidebar feature → owning business mode.
 * Sidebar feature names are reused for different subsystems, so
 * we must explicitly classify per MASTER_ARCHITECTURE_CORRECTION §2.
 *
 * - INVESTMENT: portfolio, securities, orders, analytics
 * - CORPORATE: accounts, approval, cash, corpfin, tax
 * - SHARED (visible in both modes): home, data, formulas, governance, settings, system, transactions, uidev
 */
const FEATURE_OWNER: Record<string, 'INVESTMENT' | 'CORPORATE' | 'SHARED'> = {
    home: 'SHARED',
    portfolio: 'INVESTMENT',
    securities: 'INVESTMENT',
    orders: 'INVESTMENT',
    analytics: 'INVESTMENT',
    accounts: 'CORPORATE',
    approval: 'CORPORATE',
    cash: 'CORPORATE',
    corpfin: 'CORPORATE',
    tax: 'CORPORATE',
    data: 'SHARED',
    formulas: 'SHARED',
    governance: 'SHARED',
    settings: 'SHARED',
    system: 'SHARED',
    transactions: 'SHARED',
    uidev: 'SHARED',
}

const modeStore = useBusinessModeStore()

/**
 * Returns true if a sidebar feature should be visible in the current mode.
 * Wraps showSection so a section with no route is still hidden.
 */
function isFeatureVisible(feature: string): boolean {
    if (!showSection(feature)) return false
    const owner = FEATURE_OWNER[feature]
    if (!owner || owner === 'SHARED') return true
    return modeStore.currentMode === owner
}

// Sub-component for nav items
const NavItem = defineComponent({
    name: 'NavItem',
    props: {
        to: {type: String, required: true},
        icon: {type: String, required: true},
        label: {type: String, required: true},
    },
    setup(props) {
        const isActive = computed(() => {
            const currentRoute = router.currentRoute.value
            return currentRoute.path === props.to || currentRoute.path.startsWith(props.to + '/')
        })
        return () => h(RouterLink, {
            to: props.to,
            class: ['nav-item', {active: isActive.value}],
            exactActiveClass: 'active',
            title: props.label
        }, {
            default: () => [
                h('span', {class: 'nav-icon', 'aria-hidden': 'true'}, props.icon),
                !isCollapsed.value ? h('span', {class: 'nav-label'}, props.label) : null
            ]
        })
    }
})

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
    bottom: 0;
    width: var(--sidebar-width);
    background: var(--card-bg);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    z-index: 100;
    transition: width 0.2s ease;
    overflow-y: auto;
}

.app-sidebar.collapsed {
    width: var(--sidebar-collapsed-width);
}

/* Brand */
.sidebar-brand {
    padding: var(--space-lg);
    border-bottom: 1px solid var(--border);
}

/* Mode indicator (current business system) */
.sidebar-mode-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px var(--space-lg);
    margin: 8px 12px 4px;
    background: var(--surface-sunken);
    border-radius: 8px;
    border: 1px solid var(--border);
    font-size: 12px;
    font-weight: 500;
}

.sidebar-mode-indicator--investment {
    background: linear-gradient(135deg, var(--color-info-light), var(--color-gradient-purple));
    border-color: var(--color-gradient-purple-border);
    color: var(--color-gradient-purple-fg);
}

.sidebar-mode-indicator--corporate {
    background: linear-gradient(135deg, var(--color-gradient-teal), var(--color-gradient-teal-light));
    border-color: var(--color-gradient-teal-border);
    color: var(--color-gradient-teal-fg);
}

.sidebar-mode-indicator .mode-icon {
    font-size: 16px;
}

.sidebar-mode-indicator .mode-label {
    flex: 1;
    line-height: 1.2;
}

.brand-link {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    color: var(--text);
    text-decoration: none;
    font-weight: 600;
    font-size: var(--font-size-lg);
}

.brand-icon {
    font-size: var(--font-size-xl);
    flex-shrink: 0;
}

.brand-text {
    white-space: nowrap;
    overflow: hidden;
}

/* Navigation */
.sidebar-nav {
    flex: 1;
    padding: var(--space-md) 0;
    overflow-y: auto;
}

.nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.nav-section {
    margin-bottom: var(--space-sm);
}

.nav-section-header {
    padding: var(--space-sm) var(--space-lg);
    font-size: var(--font-size-xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
    white-space: nowrap;
}

.nav-item {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    padding: var(--space-sm) var(--space-lg);
    color: var(--text-secondary);
    text-decoration: none;
    border-radius: 0;
    transition: background-color 0.15s, color 0.15s;
    white-space: nowrap;
}

.nav-item:hover {
    background: var(--surface-sunken);
    color: var(--text);
}

.nav-item.active {
    background: var(--primary);
    color: white;
    font-weight: 500;
}

.nav-item.active .nav-icon {
    opacity: 1;
}

.nav-icon {
    font-size: var(--font-size-lg);
    flex-shrink: 0;
    width: 24px;
    text-align: center;
}

.nav-label {
    font-size: var(--font-size-sm);
    overflow: hidden;
    text-overflow: ellipsis;
}

.app-sidebar.collapsed .nav-item {
    justify-content: center;
    padding: var(--space-sm);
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
    bottom: calc(var(--footer-height) + 16px);
    left: 50%;
    transform: translateX(-50%);
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 50%;
    color: var(--text-secondary);
    cursor: pointer;
    transition: background-color 0.15s, color 0.15s;
    z-index: 101;
}

.sidebar-toggle:hover {
    background: var(--surface-sunken);
    color: var(--text);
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
        transition: transform 0.2s ease;
    }

    .app-sidebar.open {
        transform: translateX(0);
    }
}

@media (max-width: 768px) {
    .app-sidebar {
        width: 260px;
    }

    .app-sidebar.collapsed {
        width: 260px;
    }
}
</style>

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
        <div v-if="!isCollapsed" class="sidebar-mode-indicator" :class="`sidebar-mode-indicator--${modeStore.currentMode.toLowerCase()}`">
            <span aria-hidden="true" class="mode-icon">{{ modeStore.mode.icon }}</span>
            <span class="mode-label">{{ modeStore.modeLabel }}</span>
        </div>

        <!-- Navigation Menu -->
        <nav aria-label="Main menu" class="sidebar-nav" role="navigation">
            <ul class="nav-list">
                
                <!-- HOME -->
                <li class="nav-section" v-if="showSection('home')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_HOME') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('home')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- INVESTMENT (PFL, SEC, ORD, ANL) -->
                <li class="nav-section" v-if="isFeatureVisible('portfolio')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_PORTFOLIO') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('portfolio')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <li class="nav-section" v-if="isFeatureVisible('securities')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SECURITIES') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('securities')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- ORDERS (Investment) -->
                <li class="nav-section" v-if="isFeatureVisible('orders')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ORDERS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('orders')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- ACCOUNTS (Corporate) -->
                <li class="nav-section" v-if="isFeatureVisible('accounts')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ACCOUNTS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('accounts')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- ANALYTICS (Investment) -->
                <li class="nav-section" v-if="isFeatureVisible('analytics')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_ANALYTICS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('analytics')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- APPROVAL (Corporate) -->
                <li class="nav-section" v-if="isFeatureVisible('approval')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_APPROVAL') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('approval')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- CASH (Corporate) -->
                <li class="nav-section" v-if="isFeatureVisible('cash')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CASH') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('cash')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- CORPFIN (Corporate) -->
                <li class="nav-section" v-if="isFeatureVisible('corpfin')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_CORPFIN') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('corpfin')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- DATA (Shared) -->
                <li class="nav-section" v-if="showSection('data')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_DATA') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('data')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- FORMULAS (Shared) -->
                <li class="nav-section" v-if="showSection('formulas')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_FORMULAS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('formulas')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- GOVERNANCE (Shared) -->
                <li class="nav-section" v-if="showSection('governance')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_GOVERNANCE') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('governance')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- SETTINGS (Shared) -->
                <li class="nav-section" v-if="showSection('settings')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SETTINGS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('settings')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- SYSTEM (Shared) -->
                <li class="nav-section" v-if="showSection('system')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_SYSTEM') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('system')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- TAX (Corporate) -->
                <li class="nav-section" v-if="isFeatureVisible('tax')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_TAX') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('tax')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- TRANSACTIONS (Shared) -->
                <li class="nav-section" v-if="showSection('transactions')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_TRANSACTIONS') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('transactions')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
                    />
                </li>

                <!-- UIDEV (Dev only, Shared) -->
                <li class="nav-section" v-if="showSection('uidev')">
                    <div v-if="!isCollapsed" class="nav-section-header">{{ t('NAV_UIDEV') }}</div>
                    <NavItem
                        v-for="screen in getMainScreens('uidev')"
                        :key="screen.id"
                        :to="screen.path"
                        :icon="screen.icon"
                        :label="t(screen.titleKey)"
                        :is-child="screen.isChild"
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
                <svg v-if="isCollapsed" fill="none" height="20" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="20">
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
import {ref, computed, defineComponent, h} from 'vue'
import {useRouter, RouterLink} from 'vue-router'
import {useBusinessModeStore} from '@/store/businessMode'
import {useI18n, i18nNav} from '@/composables/useI18n'

const {t, locale} = useI18n()
// Touch `locale` in the template so Vue tracks it as a reactive dep for the
// whole sidebar tree, ensuring language changes re-render every label.
const _localeTick = computed(() => locale.value)
const router = useRouter()
const isCollapsed = ref(false)

// Feature tree structure - matches FEATURE_TREE.md sidebar mapping
// isChild = true => rendered as nested sub-item under its parent mainEntry
type NavKey = keyof typeof i18nNav.vi
type NavEntry = {id: string; path: string; icon: string; titleKey: NavKey; isChild?: boolean}
const featureTree: Record<string, NavEntry[]> = {
    home: [
        {id: 'HOM001A', path: '/view/hom/001/a', icon: '🏠', titleKey: 'NAV_HOME'},
    ],
    portfolio: [
        {id: 'PFL001A', path: '/view/pfl/001/a', icon: '📁', titleKey: 'NAV_PFL_LIST'},
        {id: 'PFL002A', path: '/view/pfl/002/a', icon: '▸', titleKey: 'NAV_PFL_DETAIL', isChild: true},
        {id: 'PFL002B', path: '/view/pfl/002/b', icon: '▸', titleKey: 'NAV_PFL_PERF', isChild: true},
        {id: 'PFL002C', path: '/view/pfl/002/c', icon: '▸', titleKey: 'NAV_PFL_POSITIONS', isChild: true},
        {id: 'PFL002D', path: '/view/pfl/002/d', icon: '▸', titleKey: 'NAV_PFL_HOLDINGS', isChild: true},
    ],
    securities: [
        {id: 'SEC001A', path: '/view/sec/001/a', icon: '📈', titleKey: 'NAV_SEC_SEARCH'},
        {id: 'SEC002A', path: '/view/sec/002/a', icon: '▸', titleKey: 'NAV_SEC_DETAIL', isChild: true},
        {id: 'SEC002B', path: '/view/sec/002/b', icon: '▸', titleKey: 'NAV_SEC_CHART', isChild: true},
        {id: 'SEC003A', path: '/view/sec/003/a', icon: '⭐', titleKey: 'NAV_SEC_WATCHLIST'},
    ],
    orders: [
        {id: 'ORD001A', path: '/view/ord/001/a', icon: '📋', titleKey: 'NAV_ORD_LIST'},
        {id: 'ORD002A', path: '/view/ord/002/a', icon: '▸', titleKey: 'NAV_ORD_DETAIL', isChild: true},
        {id: 'ORD002B', path: '/view/ord/002/b', icon: '▸', titleKey: 'NAV_ORD_ENTRY', isChild: true},
    ],
    accounts: [
        {id: 'ACC001A', path: '/view/acc/001/a', icon: '💰', titleKey: 'NAV_ACC_CASH'},
        {id: 'ACC002A', path: '/view/acc/002/a', icon: '▸', titleKey: 'NAV_ACC_TXN', isChild: true},
        {id: 'ACC002B', path: '/view/acc/002/b', icon: '▸', titleKey: 'NAV_ACC_RECON', isChild: true},
        {id: 'ACC002C', path: '/view/acc/002/c', icon: '▸', titleKey: 'NAV_ACC_BALANCE', isChild: true},
        {id: 'ACC003A', path: '/view/acc/003/a', icon: '▸', titleKey: 'NAV_ACC_STMT', isChild: true},
        {id: 'ACC102A', path: '/view/acc/102/a', icon: '▸', titleKey: 'NAV_ACC_RULES', isChild: true},
        {id: 'ACC005A', path: '/view/acc/005/a', icon: '📋', titleKey: 'NAV_ACC_CODES'},
        {id: 'ACC101A', path: '/view/acc/101/a', icon: '⚙️', titleKey: 'NAV_ACC_SETTINGS'},
    ],
    analytics: [
        {id: 'ANL001A', path: '/view/anl/001/a', icon: '📊', titleKey: 'NAV_ANL_PORTFOLIO'},
        {id: 'ANL002A', path: '/view/anl/002/a', icon: '▸', titleKey: 'NAV_ANL_RISK', isChild: true},
    ],
    approval: [
        {id: 'APA001A', path: '/view/apa/001/a', icon: '📥', titleKey: 'NAV_APA_AR'},
        {id: 'APA003A', path: '/view/apa/003/a', icon: '▸', titleKey: 'NAV_APA_AR_DETAIL', isChild: true},
        {id: 'APA002A', path: '/view/apa/002/a', icon: '📤', titleKey: 'NAV_APA_AP'},
        {id: 'APA101A', path: '/view/apa/101/a', icon: '📝', titleKey: 'NAV_APA_LIMITS'},
        {id: 'APA102A', path: '/view/apa/102/a', icon: '▸', titleKey: 'NAV_APA_RECON', isChild: true},
    ],
    cash: [
        {id: 'CAS001A', path: '/view/cas/001/a', icon: '💵', titleKey: 'NAV_CAS_DASHBOARD'},
        {id: 'CAS002A', path: '/view/cas/002/a', icon: '▸', titleKey: 'NAV_CASH_FLOW', isChild: true},
        {id: 'CAS102A', path: '/view/cas/102/a', icon: '▸', titleKey: 'NAV_CFN_FORECAST', isChild: true},
        {id: 'CAS003A', path: '/view/cas/003/a', icon: '▸', titleKey: 'NAV_CAS_RECON', isChild: true},
        {id: 'CAS101A', path: '/view/cas/101/a', icon: '⚙️', titleKey: 'NAV_CAS_CONFIG'},
    ],
    corpfin: [
        {id: 'CFN001A', path: '/view/cfn/001/a', icon: '📐', titleKey: 'NAV_CFN_DUPONT'},
        {id: 'CFN002A', path: '/view/cfn/002/a', icon: '📉', titleKey: 'NAV_CFN_ZSCORE'},
        {id: 'CFN003A', path: '/view/cfn/003/a', icon: '💡', titleKey: 'NAV_CFN_APPRAISAL'},
        {id: 'CFN004A', path: '/view/cfn/004/a', icon: '🎯', titleKey: 'NAV_CFN_COMMAND'},
        {id: 'CFN101A', path: '/view/cfn/101/a', icon: '⚙️', titleKey: 'NAV_CFN_WACC'},
        {id: 'CFN102A', path: '/view/cfn/102/a', icon: '▸', titleKey: 'NAV_CFN_GROWTH', isChild: true},
    ],
    data: [
        {id: 'DAT001A', path: '/view/dat/001/a', icon: '📊', titleKey: 'NAV_DAT_READINESS'},
        {id: 'DAT002A', path: '/view/dat/002/a', icon: '▸', titleKey: 'NAV_DAT_IMPORT', isChild: true},
        {id: 'DAT003A', path: '/view/dat/003/a', icon: '▸', titleKey: 'NAV_DAT_VALIDATE', isChild: true},
        {id: 'DAT004A', path: '/view/dat/004/a', icon: '▸', titleKey: 'NAV_DAT_RECONCILE', isChild: true},
        {id: 'DAT005A', path: '/view/dat/005/a', icon: '▸', titleKey: 'NAV_DAT_AUDIT', isChild: true},
        {id: 'DAT006A', path: '/view/dat/006/a', icon: '▸', titleKey: 'NAV_DAT_PERIOD', isChild: true},
        {id: 'DAT101A', path: '/view/dat/101/a', icon: '🔗', titleKey: 'NAV_DAT_SOURCES'},
        {id: 'DAT102A', path: '/view/dat/102/a', icon: '📐', titleKey: 'NAV_DAT_MAPPING'},
        {id: 'DAT103A', path: '/view/dat/103/a', icon: '⏰', titleKey: 'NAV_DAT_STALE'},
    ],
    formulas: [
        {id: 'FRM001A', path: '/view/frm/001/a', icon: '📚', titleKey: 'NAV_FRM_LIBRARY'},
        {id: 'FRM002A', path: '/view/frm/002/a', icon: '▸', titleKey: 'NAV_FRM_EDIT', isChild: true},
        {id: 'FRM101A', path: '/view/frm/101/a', icon: '🔧', titleKey: 'NAV_FRM_VARIABLES'},
        {id: 'FRM102A', path: '/view/frm/102/a', icon: '▸', titleKey: 'NAV_FRM_VAR_EDIT', isChild: true},
    ],
    governance: [
        {id: 'GOV001A', path: '/view/gov/001/a', icon: '🏛️', titleKey: 'NAV_GOV_CLOSE'},
        {id: 'GOV002A', path: '/view/gov/002/a', icon: '▸', titleKey: 'NAV_GOV_CONSOL', isChild: true},
    ],
    settings: [
        {id: 'SET001A', path: '/view/set/001/a', icon: '⚙️', titleKey: 'NAV_SET_GENERAL'},
        {id: 'SET001B', path: '/view/set/001/b', icon: '▸', titleKey: 'NAV_SET_PROFILE', isChild: true},
        {id: 'SET001C', path: '/view/set/001/c', icon: '▸', titleKey: 'NAV_SET_NOTIF', isChild: true},
        {id: 'SET001D', path: '/view/set/001/d', icon: '▸', titleKey: 'NAV_SET_SECURITY', isChild: true},
        {id: 'SET002A', path: '/view/set/002/a', icon: '▸', titleKey: 'NAV_SET_SYSTEM', isChild: true},
        {id: 'SET003A', path: '/view/set/003/a', icon: '▸', titleKey: 'NAV_SET_DISPLAY', isChild: true},
        {id: 'SET004A', path: '/view/set/004/a', icon: '▸', titleKey: 'NAV_SET_API', isChild: true},
    ],
    system: [
        {id: 'SYS101A', path: '/view/sys/101/a', icon: '🏢', titleKey: 'NAV_SYS_COMPANY'},
        {id: 'SYS102A', path: '/view/sys/102/a', icon: '▸', titleKey: 'NAV_SYS_USERS', isChild: true},
        {id: 'SYS103A', path: '/view/sys/103/a', icon: '🏦', titleKey: 'NAV_SYS_BANKS'},
        {id: 'SYS104A', path: '/view/sys/104/a', icon: '🔐', titleKey: 'NAV_SYS_PERMS'},
        {id: 'SYS105A', path: '/view/sys/105/a', icon: '📅', titleKey: 'NAV_SYS_PERIODS'},
        {id: 'SYS106A', path: '/view/sys/106/a', icon: '🌐', titleKey: 'NAV_SYS_LOCALE'},
        {id: 'SYS107A', path: '/view/sys/107/a', icon: '▸', titleKey: 'NAV_SYS_AUDIT', isChild: true},
    ],
    tax: [
        {id: 'TAX001A', path: '/view/tax/001/a', icon: '🧾', titleKey: 'NAV_TAX_MGMT'},
        {id: 'TAX002A', path: '/view/tax/002/a', icon: '▸', titleKey: 'NAV_TAX_DECL', isChild: true},
    ],
    transactions: [
        {id: 'TSX001A', path: '/view/tsx/001/a', icon: '💱', titleKey: 'NAV_TSX_WORKSPACE'},
        {id: 'TSX001B', path: '/view/tsx/001/b', icon: '▸', titleKey: 'NAV_TSX_FX', isChild: true},
        {id: 'TSX001C', path: '/view/tsx/001/c', icon: '▸', titleKey: 'NAV_TSX_MATCH', isChild: true},
        {id: 'TSX002A', path: '/view/tsx/002/a', icon: '▸', titleKey: 'NAV_TSX_RECON', isChild: true},
        {id: 'TSX002B', path: '/view/tsx/002/b', icon: '▸', titleKey: 'NAV_TSX_RULES', isChild: true},
        {id: 'TSX003A', path: '/view/tsx/003/a', icon: '▸', titleKey: 'NAV_TSX_AUDIT', isChild: true},
        {id: 'TSX101A', path: '/view/tsx/101/a', icon: '⭐', titleKey: 'NAV_TSX_FAVORITES'},
        {id: 'TSX102A', path: '/view/tsx/102/a', icon: '📅', titleKey: 'NAV_TSX_PERIODS'},
    ],
    uidev: [
        {id: 'UID001A', path: '/view/uid/001/a', icon: '🎨', titleKey: 'NAV_UID_KPI'},
        {id: 'UID002A', path: '/view/uid/002/a', icon: '🧩', titleKey: 'NAV_UID_PERIOD'},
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
        isChild: {type: Boolean, default: false},
    },
    setup(props) {
        const isActive = computed(() => {
            const currentRoute = router.currentRoute.value
            return currentRoute.path === props.to || currentRoute.path.startsWith(props.to + '/')
        })
        return () => h(RouterLink, {
            to: props.to,
            class: ['nav-item', { active: isActive.value, 'nav-item--child': props.isChild }],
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
    background: linear-gradient(135deg, #e0f2fe, #ddd6fe);
    border-color: #a78bfa;
    color: #5b21b6;
}

.sidebar-mode-indicator--corporate {
    background: linear-gradient(135deg, #d1fae5, #ccfbf1);
    border-color: #14b8a6;
    color: #0f766e;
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

/* Nested sub-item (parent-screen drill-down) */
.nav-item--child {
    padding-left: calc(var(--space-lg) + 16px);
    font-size: var(--font-size-xs, 12px);
    color: var(--text-muted);
}

.nav-item--child .nav-icon {
    font-size: var(--font-size-sm, 14px);
    opacity: 0.7;
}

.nav-item--child.active {
    color: white;
}

.nav-item--child:hover {
    color: var(--text);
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
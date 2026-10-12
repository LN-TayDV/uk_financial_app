
/**
 * Vue Router - VERIFIED module paths
 * Convention:
 * - Component imports use index.vue pattern
 * - screenId matches Screen Registry exactly
 */
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

// ============ Screen Components (Lazy loaded) ============
// Format: () => import('@/views/{context}/{number}/{variant}/index.vue')

// ACC - Accounts
const ACC001A = () => import('@/views/acc/001/a/index.vue')
const ACC002A = () => import('@/views/acc/002/a/index.vue')
const ACC002B = () => import('@/views/acc/002/b/index.vue')
const ACC002C = () => import('@/views/acc/002/c/index.vue')
const ACC003A = () => import('@/views/acc/003/a/index.vue')
const ACC005A = () => import('@/views/acc/005/a/index.vue')
const ACC101A = () => import('@/views/acc/101/a/index.vue')
const ACC102A = () => import('@/views/acc/102/a/index.vue')

// ANL - Analytics
const ANL001A = () => import('@/views/anl/001/a/index.vue')
const ANL002A = () => import('@/views/anl/002/a/index.vue')

// APA - Approval
const APA001A = () => import('@/views/apa/001/a/index.vue')
const APA002A = () => import('@/views/apa/002/a/index.vue')
const APA003A = () => import('@/views/apa/003/a/index.vue')
const APA101A = () => import('@/views/apa/101/a/index.vue')
const APA102A = () => import('@/views/apa/102/a/index.vue')

// CAS - Cash
const CAS001A = () => import('@/views/cas/001/a/index.vue')
const CAS002A = () => import('@/views/cas/002/a/index.vue')
const CAS003A = () => import('@/views/cas/003/a/index.vue')
const CAS101A = () => import('@/views/cas/101/a/index.vue')
const CAS102A = () => import('@/views/cas/102/a/index.vue')

// CFN - Cash Flow
const CFN001A = () => import('@/views/cfn/001/a/index.vue')
const CFN002A = () => import('@/views/cfn/002/a/index.vue')
const CFN003A = () => import('@/views/cfn/003/a/index.vue')
const CFN004A = () => import('@/views/cfn/004/a/index.vue')
const CFN101A = () => import('@/views/cfn/101/a/index.vue')
const CFN102A = () => import('@/views/cfn/102/a/index.vue')

// DAT - Data
const DAT001A = () => import('@/views/dat/001/a/index.vue')
const DAT002A = () => import('@/views/dat/002/a/index.vue')
const DAT003A = () => import('@/views/dat/003/a/index.vue')
const DAT004A = () => import('@/views/dat/004/a/index.vue')
const DAT005A = () => import('@/views/dat/005/a/index.vue')
const DAT006A = () => import('@/views/dat/006/a/index.vue')
const DAT101A = () => import('@/views/dat/101/a/index.vue')
const DAT102A = () => import('@/views/dat/102/a/index.vue')
const DAT103A = () => import('@/views/dat/103/a/index.vue')

// FRM - Forms
const FRM001A = () => import('@/views/frm/001/a/index.vue')
const FRM002A = () => import('@/views/frm/002/a/index.vue')
const FRM101A = () => import('@/views/frm/101/a/index.vue')
const FRM102A = () => import('@/views/frm/102/a/index.vue')

// GOV - Governance
const GOV001A = () => import('@/views/gov/001/a/index.vue')

// HOM - Home
const HOM001A = () => import('@/views/hom/001/a/index.vue')

// ORD - Orders
const ORD001A = () => import('@/views/ord/001/a/index.vue')
const ORD002A = () => import('@/views/ord/002/a/index.vue')
const ORD002B = () => import('@/views/ord/002/b/index.vue')

// PFL - Portfolio
const PFL001A = () => import('@/views/pfl/001/a/index.vue')
const PFL002A = () => import('@/views/pfl/002/a/index.vue')
const PFL002B = () => import('@/views/pfl/002/b/index.vue')
const PFL002C = () => import('@/views/pfl/002/c/index.vue')
const PFL002D = () => import('@/views/pfl/002/d/index.vue')

// SEC - Securities
const SEC001A = () => import('@/views/sec/001/a/index.vue')
const SEC002A = () => import('@/views/sec/002/a/index.vue')
const SEC002B = () => import('@/views/sec/002/b/index.vue')
const SEC003A = () => import('@/views/sec/003/a/index.vue')

// SET - Settings
const SET001A = () => import('@/views/set/001/a/index.vue')
const SET001B = () => import('@/views/set/001/b/index.vue')
const SET001C = () => import('@/views/set/001/c/index.vue')
const SET001D = () => import('@/views/set/001/d/index.vue')

// SYS - System
const SYS101A = () => import('@/views/sys/101/a/index.vue')
const SYS102A = () => import('@/views/sys/102/a/index.vue')
const SYS103A = () => import('@/views/sys/103/a/index.vue')
const SYS104A = () => import('@/views/sys/104/a/index.vue')
const SYS105A = () => import('@/views/sys/105/a/index.vue')
const SYS106A = () => import('@/views/sys/106/a/index.vue')
const SYS107A = () => import('@/views/sys/107/a/index.vue')

// TAX - Tax
const TAX001A = () => import('@/views/tax/001/a/index.vue')
const TAX002A = () => import('@/views/tax/002/a/index.vue')

// TSX - Transaction
const TSX001A = () => import('@/views/tsx/001/a/index.vue')
const TSX001B = () => import('@/views/tsx/001/b/index.vue')
const TSX001C = () => import('@/views/tsx/001/c/index.vue')
const TSX002A = () => import('@/views/tsx/002/a/index.vue')
const TSX002B = () => import('@/views/tsx/002/b/index.vue')
const TSX003A = () => import('@/views/tsx/003/a/index.vue')
const TSX101A = () => import('@/views/tsx/101/a/index.vue')
const TSX102A = () => import('@/views/tsx/102/a/index.vue')

// UID - UI Design
const UID001A = () => import('@/views/uid/001/a/index.vue')
const UID002A = () => import('@/views/uid/002/a/index.vue')

// ============ Routes ============
const routes = [
    // Root redirect
    { path: '/', redirect: '/view/hom/001/a' },

    // HOM
    { path: '/view/hom/001/a', name: 'HOM001A', component: HOM001A, meta: { requiresAuth: true, screenId: 'HOM001A' } },

    // PFL
    { path: '/view/pfl/001/a', name: 'PFL001A', component: PFL001A, meta: { requiresAuth: true, screenId: 'PFL001A' } },
    { path: '/view/pfl/002/a', name: 'PFL002A', component: PFL002A, meta: { requiresAuth: true, screenId: 'PFL002A' } },
    { path: '/view/pfl/002/b', name: 'PFL002B', component: PFL002B, meta: { requiresAuth: true, screenId: 'PFL002B' } },
    { path: '/view/pfl/002/c', name: 'PFL002C', component: PFL002C, meta: { requiresAuth: true, screenId: 'PFL002C' } },
    { path: '/view/pfl/002/d', name: 'PFL002D', component: PFL002D, meta: { requiresAuth: true, screenId: 'PFL002D' } },

    // SEC
    { path: '/view/sec/001/a', name: 'SEC001A', component: SEC001A, meta: { requiresAuth: true, screenId: 'SEC001A' } },
    { path: '/view/sec/002/a', name: 'SEC002A', component: SEC002A, meta: { requiresAuth: true, screenId: 'SEC002A' } },
    { path: '/view/sec/002/b', name: 'SEC002B', component: SEC002B, meta: { requiresAuth: true, screenId: 'SEC002B' } },
    { path: '/view/sec/003/a', name: 'SEC003A', component: SEC003A, meta: { requiresAuth: true, screenId: 'SEC003A' } },

    // ORD
    { path: '/view/ord/001/a', name: 'ORD001A', component: ORD001A, meta: { requiresAuth: true, screenId: 'ORD001A' } },
    { path: '/view/ord/002/a', name: 'ORD002A', component: ORD002A, meta: { requiresAuth: true, screenId: 'ORD002A' } },
    { path: '/view/ord/002/b', name: 'ORD002B', component: ORD002B, meta: { requiresAuth: true, screenId: 'ORD002B' } },

    // ACC
    { path: '/view/acc/001/a', name: 'ACC001A', component: ACC001A, meta: { requiresAuth: true, screenId: 'ACC001A' } },
    { path: '/view/acc/002/a', name: 'ACC002A', component: ACC002A, meta: { requiresAuth: true, screenId: 'ACC002A' } },
    { path: '/view/acc/002/b', name: 'ACC002B', component: ACC002B, meta: { requiresAuth: true, screenId: 'ACC002B' } },
    { path: '/view/acc/002/c', name: 'ACC002C', component: ACC002C, meta: { requiresAuth: true, screenId: 'ACC002C' } },
    { path: '/view/acc/003/a', name: 'ACC003A', component: ACC003A, meta: { requiresAuth: true, screenId: 'ACC003A' } },
    { path: '/view/acc/005/a', name: 'ACC005A', component: ACC005A, meta: { requiresAuth: true, screenId: 'ACC005A' } },
    { path: '/view/acc/101/a', name: 'ACC101A', component: ACC101A, meta: { requiresAuth: true, screenId: 'ACC101A' } },
    { path: '/view/acc/102/a', name: 'ACC102A', component: ACC102A, meta: { requiresAuth: true, screenId: 'ACC102A' } },

    // ANL
    { path: '/view/anl/001/a', name: 'ANL001A', component: ANL001A, meta: { requiresAuth: true, screenId: 'ANL001A' } },
    { path: '/view/anl/002/a', name: 'ANL002A', component: ANL002A, meta: { requiresAuth: true, screenId: 'ANL002A' } },

    // APA
    { path: '/view/apa/001/a', name: 'APA001A', component: APA001A, meta: { requiresAuth: true, screenId: 'APA001A' } },
    { path: '/view/apa/002/a', name: 'APA002A', component: APA002A, meta: { requiresAuth: true, screenId: 'APA002A' } },
    { path: '/view/apa/003/a', name: 'APA003A', component: APA003A, meta: { requiresAuth: true, screenId: 'APA003A' } },
    { path: '/view/apa/101/a', name: 'APA101A', component: APA101A, meta: { requiresAuth: true, screenId: 'APA101A' } },
    { path: '/view/apa/102/a', name: 'APA102A', component: APA102A, meta: { requiresAuth: true, screenId: 'APA102A' } },

    // CAS
    { path: '/view/cas/001/a', name: 'CAS001A', component: CAS001A, meta: { requiresAuth: true, screenId: 'CAS001A' } },
    { path: '/view/cas/002/a', name: 'CAS002A', component: CAS002A, meta: { requiresAuth: true, screenId: 'CAS002A' } },
    { path: '/view/cas/003/a', name: 'CAS003A', component: CAS003A, meta: { requiresAuth: true, screenId: 'CAS003A' } },
    { path: '/view/cas/101/a', name: 'CAS101A', component: CAS101A, meta: { requiresAuth: true, screenId: 'CAS101A' } },
    { path: '/view/cas/102/a', name: 'CAS102A', component: CAS102A, meta: { requiresAuth: true, screenId: 'CAS102A' } },

    // CFN
    { path: '/view/cfn/001/a', name: 'CFN001A', component: CFN001A, meta: { requiresAuth: true, screenId: 'CFN001A' } },
    { path: '/view/cfn/002/a', name: 'CFN002A', component: CFN002A, meta: { requiresAuth: true, screenId: 'CFN002A' } },
    { path: '/view/cfn/003/a', name: 'CFN003A', component: CFN003A, meta: { requiresAuth: true, screenId: 'CFN003A' } },
    { path: '/view/cfn/004/a', name: 'CFN004A', component: CFN004A, meta: { requiresAuth: true, screenId: 'CFN004A' } },
    { path: '/view/cfn/101/a', name: 'CFN101A', component: CFN101A, meta: { requiresAuth: true, screenId: 'CFN101A' } },
    { path: '/view/cfn/102/a', name: 'CFN102A', component: CFN102A, meta: { requiresAuth: true, screenId: 'CFN102A' } },

    // DAT
    { path: '/view/dat/001/a', name: 'DAT001A', component: DAT001A, meta: { requiresAuth: true, screenId: 'DAT001A' } },
    { path: '/view/dat/002/a', name: 'DAT002A', component: DAT002A, meta: { requiresAuth: true, screenId: 'DAT002A' } },
    { path: '/view/dat/003/a', name: 'DAT003A', component: DAT003A, meta: { requiresAuth: true, screenId: 'DAT003A' } },
    { path: '/view/dat/004/a', name: 'DAT004A', component: DAT004A, meta: { requiresAuth: true, screenId: 'DAT004A' } },
    { path: '/view/dat/005/a', name: 'DAT005A', component: DAT005A, meta: { requiresAuth: true, screenId: 'DAT005A' } },
    { path: '/view/dat/006/a', name: 'DAT006A', component: DAT006A, meta: { requiresAuth: true, screenId: 'DAT006A' } },
    { path: '/view/dat/101/a', name: 'DAT101A', component: DAT101A, meta: { requiresAuth: true, screenId: 'DAT101A' } },
    { path: '/view/dat/102/a', name: 'DAT102A', component: DAT102A, meta: { requiresAuth: true, screenId: 'DAT102A' } },
    { path: '/view/dat/103/a', name: 'DAT103A', component: DAT103A, meta: { requiresAuth: true, screenId: 'DAT103A' } },

    // FRM
    { path: '/view/frm/001/a', name: 'FRM001A', component: FRM001A, meta: { requiresAuth: true, screenId: 'FRM001A' } },
    { path: '/view/frm/002/a', name: 'FRM002A', component: FRM002A, meta: { requiresAuth: true, screenId: 'FRM002A' } },
    { path: '/view/frm/101/a', name: 'FRM101A', component: FRM101A, meta: { requiresAuth: true, screenId: 'FRM101A' } },
    { path: '/view/frm/102/a', name: 'FRM102A', component: FRM102A, meta: { requiresAuth: true, screenId: 'FRM102A' } },

    // GOV
    { path: '/view/gov/001/a', name: 'GOV001A', component: GOV001A, meta: { requiresAuth: true, screenId: 'GOV001A' } },

    // SET
    { path: '/view/set/001/a', name: 'SET001A', component: SET001A, meta: { requiresAuth: true, screenId: 'SET001A' } },
    { path: '/view/set/001/b', name: 'SET001B', component: SET001B, meta: { requiresAuth: true, screenId: 'SET001B' } },
    { path: '/view/set/001/c', name: 'SET001C', component: SET001C, meta: { requiresAuth: true, screenId: 'SET001C' } },
    { path: '/view/set/001/d', name: 'SET001D', component: SET001D, meta: { requiresAuth: true, screenId: 'SET001D' } },

    // SYS
    { path: '/view/sys/101/a', name: 'SYS101A', component: SYS101A, meta: { requiresAuth: true, screenId: 'SYS101A' } },
    { path: '/view/sys/102/a', name: 'SYS102A', component: SYS102A, meta: { requiresAuth: true, screenId: 'SYS102A' } },
    { path: '/view/sys/103/a', name: 'SYS103A', component: SYS103A, meta: { requiresAuth: true, screenId: 'SYS103A' } },
    { path: '/view/sys/104/a', name: 'SYS104A', component: SYS104A, meta: { requiresAuth: true, screenId: 'SYS104A' } },
    { path: '/view/sys/105/a', name: 'SYS105A', component: SYS105A, meta: { requiresAuth: true, screenId: 'SYS105A' } },
    { path: '/view/sys/106/a', name: 'SYS106A', component: SYS106A, meta: { requiresAuth: true, screenId: 'SYS106A' } },
    { path: '/view/sys/107/a', name: 'SYS107A', component: SYS107A, meta: { requiresAuth: true, screenId: 'SYS107A' } },

    // TAX
    { path: '/view/tax/001/a', name: 'TAX001A', component: TAX001A, meta: { requiresAuth: true, screenId: 'TAX001A' } },
    { path: '/view/tax/002/a', name: 'TAX002A', component: TAX002A, meta: { requiresAuth: true, screenId: 'TAX002A' } },

    // TSX
    { path: '/view/tsx/001/a', name: 'TSX001A', component: TSX001A, meta: { requiresAuth: true, screenId: 'TSX001A' } },
    { path: '/view/tsx/001/b', name: 'TSX001B', component: TSX001B, meta: { requiresAuth: true, screenId: 'TSX001B' } },
    { path: '/view/tsx/001/c', name: 'TSX001C', component: TSX001C, meta: { requiresAuth: true, screenId: 'TSX001C' } },
    { path: '/view/tsx/002/a', name: 'TSX002A', component: TSX002A, meta: { requiresAuth: true, screenId: 'TSX002A' } },
    { path: '/view/tsx/002/b', name: 'TSX002B', component: TSX002B, meta: { requiresAuth: true, screenId: 'TSX002B' } },
    { path: '/view/tsx/003/a', name: 'TSX003A', component: TSX003A, meta: { requiresAuth: true, screenId: 'TSX003A' } },
    { path: '/view/tsx/101/a', name: 'TSX101A', component: TSX101A, meta: { requiresAuth: true, screenId: 'TSX101A' } },
    { path: '/view/tsx/102/a', name: 'TSX102A', component: TSX102A, meta: { requiresAuth: true, screenId: 'TSX102A' } },

    // UID
    { path: '/view/uid/001/a', name: 'UID001A', component: UID001A, meta: { requiresAuth: false, screenId: 'UID001A' } },
    { path: '/view/uid/002/a', name: 'UID002A', component: UID002A, meta: { requiresAuth: false, screenId: 'UID002A' } },

    // Login
    { path: '/login', name: 'Login', component: () => import('@/views/auth/index.vue') },

    // 404
    { path: '/:pathMatch(.*)*', redirect: '/view/hom/001/a' }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior: () => ({ left: 0, top: 0 })
})

// Navigation guard
router.beforeEach((to: any, _from: any, next: any) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'Login' })
    } else if (to.name === 'Login' && authStore.isAuthenticated) {
        next({ name: 'HOM001A' })
    } else {
        next()
    }
})

export default router

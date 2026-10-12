
/**
 * Vue Router - VERIFIED module paths
 *
 * Convention:
 * - Component imports use exact module path
 * - screenId matches Screen Registry exactly
 */
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

// ============ Screen Components (Lazy loaded by module path) ============
// Format: () => import('@/views/{context}/{number}/{variant}/{ScreenId}View.vue')

// ACC - Accounts
const ACC001 = () => import('@/views/acc/001/a/Acc001View.vue')
const ACC002 = () => import('@/views/acc/002/a/Acc002View.vue')
const ACC002B = () => import('@/views/acc/002/b/Acc002BView.vue')
const ACC002C = () => import('@/views/acc/002/c/Acc002CView.vue')
const ACC003 = () => import('@/views/acc/003/a/Acc003View.vue')
const ACC005 = () => import('@/views/acc/005/a/Acc005View.vue')
const ACC101 = () => import('@/views/acc/101/a/Acc101View.vue')
const ACC102 = () => import('@/views/acc/102/a/Acc102View.vue')

// ANL - Analytics
const ANL001 = () => import('@/views/anl/001/a/Anl001View.vue')
const ANL002 = () => import('@/views/anl/002/a/Anl002View.vue')

// APA - Approval
const APA001 = () => import('@/views/apa/001/a/Apa001View.vue')
const APA002 = () => import('@/views/apa/002/a/Apa002View.vue')
const APA003 = () => import('@/views/apa/003/a/Apa003View.vue')
const APA101 = () => import('@/views/apa/101/a/Apa101View.vue')
const APA102 = () => import('@/views/apa/102/a/Apa102View.vue')

// CAS - Cash
const CAS001 = () => import('@/views/cas/001/a/Cas001View.vue')
const CAS002 = () => import('@/views/cas/002/a/Cas002View.vue')
const CAS003 = () => import('@/views/cas/003/a/Cas003View.vue')
const CAS101 = () => import('@/views/cas/101/a/Cas101View.vue')
const CAS102 = () => import('@/views/cas/102/a/Cas102View.vue')

// CFN - Cash Flow
const CFN001 = () => import('@/views/cfn/001/a/Cfn001View.vue')
const CFN002 = () => import('@/views/cfn/002/a/Cfn002View.vue')
const CFN003 = () => import('@/views/cfn/003/a/Cfn003View.vue')
const CFN004 = () => import('@/views/cfn/004/a/Cfn004View.vue')
const CFN101 = () => import('@/views/cfn/101/a/Cfn101View.vue')
const CFN102 = () => import('@/views/cfn/102/a/Cfn102View.vue')

// DAT - Data
const DAT001 = () => import('@/views/dat/001/a/Dat001View.vue')
const DAT002 = () => import('@/views/dat/002/a/Dat002View.vue')
const DAT003 = () => import('@/views/dat/003/a/Dat003View.vue')
const DAT004 = () => import('@/views/dat/004/a/Dat004View.vue')
const DAT005 = () => import('@/views/dat/005/a/Dat005View.vue')
const DAT006 = () => import('@/views/dat/006/a/Dat006View.vue')
const DAT101 = () => import('@/views/dat/101/a/Dat101View.vue')
const DAT102 = () => import('@/views/dat/102/a/Dat102View.vue')
const DAT103 = () => import('@/views/dat/103/a/Dat103View.vue')

// FRM - Forms
const FRM001 = () => import('@/views/frm/001/a/Frm001View.vue')
const FRM002 = () => import('@/views/frm/002/a/Frm002View.vue')
const FRM101 = () => import('@/views/frm/101/a/Frm101View.vue')
const FRM102 = () => import('@/views/frm/102/a/Frm102View.vue')

// GOV - Governance
const GOV001 = () => import('@/views/gov/001/a/Gov001View.vue')

// HOM - Home
const HOM001 = () => import('@/views/hom/001/a/Hom001View.vue')

// ORD - Orders
const ORD001 = () => import('@/views/ord/001/a/Ord001View.vue')
const ORD002 = () => import('@/views/ord/002/a/Ord002View.vue')
const ORD002B = () => import('@/views/ord/002/b/Ord002BView.vue')

// PFL - Portfolio
const PFL001 = () => import('@/views/pfl/001/a/Pfl001View.vue')
const PFL002 = () => import('@/views/pfl/002/a/Pfl002View.vue')
const PFL002B = () => import('@/views/pfl/002/b/Pfl002BView.vue')
const PFL002C = () => import('@/views/pfl/002/c/Pfl002CView.vue')
const PFL002D = () => import('@/views/pfl/002/d/Pfl002DView.vue')

// SEC - Securities
const SEC001 = () => import('@/views/sec/001/a/Sec001View.vue')
const SEC002 = () => import('@/views/sec/002/a/Sec002View.vue')
const SEC002B = () => import('@/views/sec/002/b/Sec002BView.vue')
const SEC003 = () => import('@/views/sec/003/a/Sec003View.vue')

// SET - Settings
const SET001 = () => import('@/views/set/001/a/Set001View.vue')
const SET001B = () => import('@/views/set/001/b/Set001BView.vue')
const SET001C = () => import('@/views/set/001/c/Set001CView.vue')
const SET001D = () => import('@/views/set/001/d/Set001DView.vue')

// SYS - System
const SYS101 = () => import('@/views/sys/101/a/Sys101View.vue')
const SYS102 = () => import('@/views/sys/102/a/Sys102View.vue')
const SYS103 = () => import('@/views/sys/103/a/Sys103View.vue')
const SYS104 = () => import('@/views/sys/104/a/Sys104View.vue')
const SYS105 = () => import('@/views/sys/105/a/Sys105View.vue')
const SYS106 = () => import('@/views/sys/106/a/Sys106View.vue')
const SYS107 = () => import('@/views/sys/107/a/Sys107View.vue')

// TAX - Tax
const TAX001 = () => import('@/views/tax/001/a/Tax001View.vue')
const TAX002 = () => import('@/views/tax/002/a/Tax002View.vue')

// TSX - Transaction
const TSX001 = () => import('@/views/tsx/001/a/Tsx001View.vue')
const TSX001B = () => import('@/views/tsx/001/b/Tsx001BView.vue')
const TSX001C = () => import('@/views/tsx/001/c/Tsx001CView.vue')
const TSX002 = () => import('@/views/tsx/002/a/Tsx002View.vue')
const TSX002B = () => import('@/views/tsx/002/b/Tsx002BView.vue')
const TSX003 = () => import('@/views/tsx/003/a/Tsx003View.vue')
const TSX101 = () => import('@/views/tsx/101/a/Tsx101View.vue')
const TSX102 = () => import('@/views/tsx/102/a/Tsx102View.vue')

// UID - UI Design
const UID001 = () => import('@/views/uid/001/a/Uid001View.vue')
const UID002 = () => import('@/views/uid/002/a/Uid002View.vue')

// ============ Routes ============
const routes = [
    // Root redirect
    { path: '/', redirect: '/view/hom/001/a' },

    // HOM - Home (Financial Decision Center)
    { path: '/view/hom/001/a', name: 'HOM001', component: HOM001, meta: { requiresAuth: true, screenId: 'HOM001' } },

    // PFL - Portfolio
    { path: '/view/pfl/001/a', name: 'PFL001', component: PFL001, meta: { requiresAuth: true, screenId: 'PFL001' } },
    { path: '/view/pfl/002/a', name: 'PFL002', component: PFL002, meta: { requiresAuth: true, screenId: 'PFL002' } },
    { path: '/view/pfl/002/b', name: 'PFL002B', component: PFL002B, meta: { requiresAuth: true, screenId: 'PFL002B' } },
    { path: '/view/pfl/002/c', name: 'PFL002C', component: PFL002C, meta: { requiresAuth: true, screenId: 'PFL002C' } },
    { path: '/view/pfl/002/d', name: 'PFL002D', component: PFL002D, meta: { requiresAuth: true, screenId: 'PFL002D' } },

    // SEC - Securities
    { path: '/view/sec/001/a', name: 'SEC001', component: SEC001, meta: { requiresAuth: true, screenId: 'SEC001' } },
    { path: '/view/sec/002/a', name: 'SEC002', component: SEC002, meta: { requiresAuth: true, screenId: 'SEC002' } },
    { path: '/view/sec/002/b', name: 'SEC002B', component: SEC002B, meta: { requiresAuth: true, screenId: 'SEC002B' } },
    { path: '/view/sec/003/a', name: 'SEC003', component: SEC003, meta: { requiresAuth: true, screenId: 'SEC003' } },

    // ORD - Orders
    { path: '/view/ord/001/a', name: 'ORD001', component: ORD001, meta: { requiresAuth: true, screenId: 'ORD001' } },
    { path: '/view/ord/002/a', name: 'ORD002', component: ORD002, meta: { requiresAuth: true, screenId: 'ORD002' } },
    { path: '/view/ord/002/b', name: 'ORD002B', component: ORD002B, meta: { requiresAuth: true, screenId: 'ORD002B' } },

    // ACC - Accounts
    { path: '/view/acc/001/a', name: 'ACC001', component: ACC001, meta: { requiresAuth: true, screenId: 'ACC001' } },
    { path: '/view/acc/002/a', name: 'ACC002', component: ACC002, meta: { requiresAuth: true, screenId: 'ACC002' } },
    { path: '/view/acc/002/b', name: 'ACC002B', component: ACC002B, meta: { requiresAuth: true, screenId: 'ACC002B' } },
    { path: '/view/acc/002/c', name: 'ACC002C', component: ACC002C, meta: { requiresAuth: true, screenId: 'ACC002C' } },
    { path: '/view/acc/003/a', name: 'ACC003', component: ACC003, meta: { requiresAuth: true, screenId: 'ACC003' } },
    { path: '/view/acc/005/a', name: 'ACC005', component: ACC005, meta: { requiresAuth: true, screenId: 'ACC005' } },
    { path: '/view/acc/101/a', name: 'ACC101', component: ACC101, meta: { requiresAuth: true, screenId: 'ACC101' } },
    { path: '/view/acc/102/a', name: 'ACC102', component: ACC102, meta: { requiresAuth: true, screenId: 'ACC102' } },

    // ANL - Analytics
    { path: '/view/anl/001/a', name: 'ANL001', component: ANL001, meta: { requiresAuth: true, screenId: 'ANL001' } },
    { path: '/view/anl/002/a', name: 'ANL002', component: ANL002, meta: { requiresAuth: true, screenId: 'ANL002' } },

    // APA - Approval
    { path: '/view/apa/001/a', name: 'APA001', component: APA001, meta: { requiresAuth: true, screenId: 'APA001' } },
    { path: '/view/apa/002/a', name: 'APA002', component: APA002, meta: { requiresAuth: true, screenId: 'APA002' } },
    { path: '/view/apa/003/a', name: 'APA003', component: APA003, meta: { requiresAuth: true, screenId: 'APA003' } },
    { path: '/view/apa/101/a', name: 'APA101', component: APA101, meta: { requiresAuth: true, screenId: 'APA101' } },
    { path: '/view/apa/102/a', name: 'APA102', component: APA102, meta: { requiresAuth: true, screenId: 'APA102' } },

    // CAS - Cash
    { path: '/view/cas/001/a', name: 'CAS001', component: CAS001, meta: { requiresAuth: true, screenId: 'CAS001' } },
    { path: '/view/cas/002/a', name: 'CAS002', component: CAS002, meta: { requiresAuth: true, screenId: 'CAS002' } },
    { path: '/view/cas/003/a', name: 'CAS003', component: CAS003, meta: { requiresAuth: true, screenId: 'CAS003' } },
    { path: '/view/cas/101/a', name: 'CAS101', component: CAS101, meta: { requiresAuth: true, screenId: 'CAS101' } },
    { path: '/view/cas/102/a', name: 'CAS102', component: CAS102, meta: { requiresAuth: true, screenId: 'CAS102' } },

    // CFN - Cash Flow
    { path: '/view/cfn/001/a', name: 'CFN001', component: CFN001, meta: { requiresAuth: true, screenId: 'CFN001' } },
    { path: '/view/cfn/002/a', name: 'CFN002', component: CFN002, meta: { requiresAuth: true, screenId: 'CFN002' } },
    { path: '/view/cfn/003/a', name: 'CFN003', component: CFN003, meta: { requiresAuth: true, screenId: 'CFN003' } },
    { path: '/view/cfn/004/a', name: 'CFN004', component: CFN004, meta: { requiresAuth: true, screenId: 'CFN004' } },
    { path: '/view/cfn/101/a', name: 'CFN101', component: CFN101, meta: { requiresAuth: true, screenId: 'CFN101' } },
    { path: '/view/cfn/102/a', name: 'CFN102', component: CFN102, meta: { requiresAuth: true, screenId: 'CFN102' } },

    // DAT - Data
    { path: '/view/dat/001/a', name: 'DAT001', component: DAT001, meta: { requiresAuth: true, screenId: 'DAT001' } },
    { path: '/view/dat/002/a', name: 'DAT002', component: DAT002, meta: { requiresAuth: true, screenId: 'DAT002' } },
    { path: '/view/dat/003/a', name: 'DAT003', component: DAT003, meta: { requiresAuth: true, screenId: 'DAT003' } },
    { path: '/view/dat/004/a', name: 'DAT004', component: DAT004, meta: { requiresAuth: true, screenId: 'DAT004' } },
    { path: '/view/dat/005/a', name: 'DAT005', component: DAT005, meta: { requiresAuth: true, screenId: 'DAT005' } },
    { path: '/view/dat/006/a', name: 'DAT006', component: DAT006, meta: { requiresAuth: true, screenId: 'DAT006' } },
    { path: '/view/dat/101/a', name: 'DAT101', component: DAT101, meta: { requiresAuth: true, screenId: 'DAT101' } },
    { path: '/view/dat/102/a', name: 'DAT102', component: DAT102, meta: { requiresAuth: true, screenId: 'DAT102' } },
    { path: '/view/dat/103/a', name: 'DAT103', component: DAT103, meta: { requiresAuth: true, screenId: 'DAT103' } },

    // FRM - Forms
    { path: '/view/frm/001/a', name: 'FRM001', component: FRM001, meta: { requiresAuth: true, screenId: 'FRM001' } },
    { path: '/view/frm/002/a', name: 'FRM002', component: FRM002, meta: { requiresAuth: true, screenId: 'FRM002' } },
    { path: '/view/frm/101/a', name: 'FRM101', component: FRM101, meta: { requiresAuth: true, screenId: 'FRM101' } },
    { path: '/view/frm/102/a', name: 'FRM102', component: FRM102, meta: { requiresAuth: true, screenId: 'FRM102' } },

    // GOV - Governance
    { path: '/view/gov/001/a', name: 'GOV001', component: GOV001, meta: { requiresAuth: true, screenId: 'GOV001' } },

    // SET - Settings
    { path: '/view/set/001/a', name: 'SET001', component: SET001, meta: { requiresAuth: true, screenId: 'SET001' } },
    { path: '/view/set/001/b', name: 'SET001B', component: SET001B, meta: { requiresAuth: true, screenId: 'SET001B' } },
    { path: '/view/set/001/c', name: 'SET001C', component: SET001C, meta: { requiresAuth: true, screenId: 'SET001C' } },
    { path: '/view/set/001/d', name: 'SET001D', component: SET001D, meta: { requiresAuth: true, screenId: 'SET001D' } },

    // SYS - System
    { path: '/view/sys/101/a', name: 'SYS101', component: SYS101, meta: { requiresAuth: true, screenId: 'SYS101' } },
    { path: '/view/sys/102/a', name: 'SYS102', component: SYS102, meta: { requiresAuth: true, screenId: 'SYS102' } },
    { path: '/view/sys/103/a', name: 'SYS103', component: SYS103, meta: { requiresAuth: true, screenId: 'SYS103' } },
    { path: '/view/sys/104/a', name: 'SYS104', component: SYS104, meta: { requiresAuth: true, screenId: 'SYS104' } },
    { path: '/view/sys/105/a', name: 'SYS105', component: SYS105, meta: { requiresAuth: true, screenId: 'SYS105' } },
    { path: '/view/sys/106/a', name: 'SYS106', component: SYS106, meta: { requiresAuth: true, screenId: 'SYS106' } },
    { path: '/view/sys/107/a', name: 'SYS107', component: SYS107, meta: { requiresAuth: true, screenId: 'SYS107' } },

    // TAX - Tax
    { path: '/view/tax/001/a', name: 'TAX001', component: TAX001, meta: { requiresAuth: true, screenId: 'TAX001' } },
    { path: '/view/tax/002/a', name: 'TAX002', component: TAX002, meta: { requiresAuth: true, screenId: 'TAX002' } },

    // TSX - Transaction
    { path: '/view/tsx/001/a', name: 'TSX001', component: TSX001, meta: { requiresAuth: true, screenId: 'TSX001' } },
    { path: '/view/tsx/001/b', name: 'TSX001B', component: TSX001B, meta: { requiresAuth: true, screenId: 'TSX001B' } },
    { path: '/view/tsx/001/c', name: 'TSX001C', component: TSX001C, meta: { requiresAuth: true, screenId: 'TSX001C' } },
    { path: '/view/tsx/002/a', name: 'TSX002', component: TSX002, meta: { requiresAuth: true, screenId: 'TSX002' } },
    { path: '/view/tsx/002/b', name: 'TSX002B', component: TSX002B, meta: { requiresAuth: true, screenId: 'TSX002B' } },
    { path: '/view/tsx/003/a', name: 'TSX003', component: TSX003, meta: { requiresAuth: true, screenId: 'TSX003' } },
    { path: '/view/tsx/101/a', name: 'TSX101', component: TSX101, meta: { requiresAuth: true, screenId: 'TSX101' } },
    { path: '/view/tsx/102/a', name: 'TSX102', component: TSX102, meta: { requiresAuth: true, screenId: 'TSX102' } },

    // UID - UI Design
    { path: '/view/uid/001/a', name: 'UID001', component: UID001, meta: { requiresAuth: false, screenId: 'UID001' } },
    { path: '/view/uid/002/a', name: 'UID002', component: UID002, meta: { requiresAuth: false, screenId: 'UID002' } },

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
        next({ name: 'HOM001' })
    } else {
        next()
    }
})

export default router

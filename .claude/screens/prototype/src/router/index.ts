/**
 * Vue Router - VERIFIED module paths
 * Convention:
 * - Component imports use index.vue pattern
 * - screenId matches Screen Registry exactly
 * - Added feature tree metadata: feature, parentScreen, isMainEntry, titleKey
 */
import {createRouter, createWebHistory} from 'vue-router'
import {useAuthStore} from '@/store/auth'
import {navigationState, setNavigationRoutes} from '@/composables/useNavigationContext'
import {getContextContract, getParentChain, hasParent} from '@/navigation/screen-tree'
import type {RouteLocationRaw} from 'vue-router'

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
const DAT007A = () => import('@/views/dat/007/a/index.vue')
const DAT101A = () => import('@/views/dat/101/a/index.vue')
const DAT102A = () => import('@/views/dat/102/a/index.vue')
const DAT103A = () => import('@/views/dat/103/a/index.vue')
const DAT104A = () => import('@/views/dat/104/a/index.vue')
const DAT200A = () => import('@/views/dat/200/a/index.vue')
const DAT201A = () => import('@/views/dat/201/a/index.vue')
const DAT202A = () => import('@/views/dat/202/a/index.vue')

// FRM - Forms
const FRM001A = () => import('@/views/frm/001/a/index.vue')
const FRM002A = () => import('@/views/frm/002/a/index.vue')
const FRM101A = () => import('@/views/frm/101/a/index.vue')
const FRM102A = () => import('@/views/frm/102/a/index.vue')

// GOV - Governance
const GOV001A = () => import('@/views/gov/001/a/index.vue')
const GOV002A = () => import('@/views/gov/002/a/index.vue')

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
const PFL002E = () => import('@/views/pfl/002/e/index.vue')
const PFL002F = () => import('@/views/pfl/002/f/index.vue')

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
const SET002A = () => import('@/views/set/002/a/index.vue')
const SET003A = () => import('@/views/set/003/a/index.vue')
const SET004A = () => import('@/views/set/004/a/index.vue')

// SYS - System
const SYS101A = () => import('@/views/sys/101/a/index.vue')
const SYS102A = () => import('@/views/sys/102/a/index.vue')
const SYS103A = () => import('@/views/sys/103/a/index.vue')
const SYS104A = () => import('@/views/sys/104/a/index.vue')
const SYS105A = () => import('@/views/sys/105/a/index.vue')
const SYS106A = () => import('@/views/sys/106/a/index.vue')

// TAX - Tax
const TAX001A = () => import('@/views/tax/001/a/index.vue')
const TAX002A = () => import('@/views/tax/002/a/index.vue')

// TSX - Transaction
const TSX001A = () => import('@/views/tsx/001/a/index.vue')
const TSX001B = () => import('@/views/tsx/001/b/index.vue')
const TSX001C = () => import('@/views/tsx/001/c/index.vue')
const TSX003A = () => import('@/views/tsx/003/a/index.vue')
const TSX101A = () => import('@/views/tsx/101/a/index.vue')
const TSX102A = () => import('@/views/tsx/102/a/index.vue')

// UID - UI Design
const UID001A = () => import('@/views/uid/001/a/index.vue')
const UID002A = () => import('@/views/uid/002/a/index.vue')

// ============ Feature Metadata Helpers ============
const makeMeta = (screenId: string, feature: string, options: {
    parentScreen?: string
    isMainEntry?: boolean
    titleKey?: string
} = {}) => ({
    requiresAuth: true,
    screenId,
    feature,
    parentScreen: options.parentScreen,
    isMainEntry: options.isMainEntry ?? false,
    titleKey: options.titleKey ?? screenId,
})

// ============ Routes ============
const routes = [
    // Root redirect
    {path: '/', redirect: '/view/hom/001/a'},

    // HOME - Home & Decision Center
    {
        path: '/view/hom/001/a',
        name: 'HOM001A',
        component: HOM001A,
        meta: makeMeta('HOM001A', 'home', {isMainEntry: true})
    },

    // PORTFOLIO - Portfolio Management
    {
        path: '/view/pfl/001/a',
        name: 'PFL001A',
        component: PFL001A,
        meta: makeMeta('PFL001A', 'portfolio', {isMainEntry: true})
    },
    {
        path: '/view/pfl/002/a',
        name: 'PFL002A',
        component: PFL002A,
        meta: makeMeta('PFL002A', 'portfolio', {parentScreen: 'PFL001A'})
    },
    {
        path: '/view/pfl/002/b',
        name: 'PFL002B',
        component: PFL002B,
        meta: makeMeta('PFL002B', 'portfolio', {parentScreen: 'PFL001A'})
    },
    {
        path: '/view/pfl/002/c',
        name: 'PFL002C',
        component: PFL002C,
        meta: makeMeta('PFL002C', 'portfolio', {parentScreen: 'PFL002A'})
    },
    {
        path: '/view/pfl/002/d',
        name: 'PFL002D',
        component: PFL002D,
        meta: makeMeta('PFL002D', 'portfolio', {parentScreen: 'PFL002A'})
    },
    {
        path: '/view/pfl/002/e',
        name: 'PFL002E',
        component: PFL002E,
        meta: makeMeta('PFL002E', 'portfolio', {parentScreen: 'PFL002C'})
    },
    {
        path: '/view/pfl/002/f',
        name: 'PFL002F',
        component: PFL002F,
        meta: makeMeta('PFL002F', 'portfolio', {parentScreen: 'PFL002D'})
    },

    // SECURITIES - Securities
    {
        path: '/view/sec/001/a',
        name: 'SEC001A',
        component: SEC001A,
        meta: makeMeta('SEC001A', 'securities', {isMainEntry: true})
    },
    {
        path: '/view/sec/002/a',
        name: 'SEC002A',
        component: SEC002A,
        meta: makeMeta('SEC002A', 'securities', {parentScreen: 'SEC001A'})
    },
    {
        path: '/view/sec/002/b',
        name: 'SEC002B',
        component: SEC002B,
        meta: makeMeta('SEC002B', 'securities', {parentScreen: 'SEC002A'})
    },
    {
        path: '/view/sec/003/a',
        name: 'SEC003A',
        component: SEC003A,
        meta: makeMeta('SEC003A', 'securities', {isMainEntry: true})
    },

    // ORDERS - Orders
    {
        path: '/view/ord/001/a',
        name: 'ORD001A',
        component: ORD001A,
        meta: makeMeta('ORD001A', 'orders', {isMainEntry: true})
    },
    {
        path: '/view/ord/002/a',
        name: 'ORD002A',
        component: ORD002A,
        meta: makeMeta('ORD002A', 'orders', {parentScreen: 'ORD001A'})
    },
    {
        path: '/view/ord/002/b',
        name: 'ORD002B',
        component: ORD002B,
        meta: makeMeta('ORD002B', 'orders', {parentScreen: 'ORD001A'})
    },

    // ACCOUNTS - Accounts & Cash Flow
    {
        path: '/view/acc/001/a',
        name: 'ACC001A',
        component: ACC001A,
        meta: makeMeta('ACC001A', 'accounts', {isMainEntry: true})
    },
    {
        path: '/view/acc/002/a',
        name: 'ACC002A',
        component: ACC002A,
        meta: makeMeta('ACC002A', 'accounts', {parentScreen: 'ACC001A'})
    },
    {
        path: '/view/acc/002/b',
        name: 'ACC002B',
        component: ACC002B,
        meta: makeMeta('ACC002B', 'accounts', {parentScreen: 'ACC002A'})
    },
    {
        path: '/view/acc/002/c',
        name: 'ACC002C',
        component: ACC002C,
        meta: makeMeta('ACC002C', 'accounts', {parentScreen: 'ACC002A'})
    },
    {
        path: '/view/acc/003/a',
        name: 'ACC003A',
        component: ACC003A,
        meta: makeMeta('ACC003A', 'accounts', {parentScreen: 'ACC001A'})
    },
    {
        path: '/view/acc/005/a',
        name: 'ACC005A',
        component: ACC005A,
        meta: makeMeta('ACC005A', 'accounts', {isMainEntry: true})
    },
    {
        path: '/view/acc/101/a',
        name: 'ACC101A',
        component: ACC101A,
        meta: makeMeta('ACC101A', 'accounts', {isMainEntry: true})
    },
    {
        path: '/view/acc/102/a',
        name: 'ACC102A',
        component: ACC102A,
        meta: makeMeta('ACC102A', 'accounts', {parentScreen: 'ACC001A'})
    },

    // ANALYTICS - Analytics & Risk
    {
        path: '/view/anl/001/a',
        name: 'ANL001A',
        component: ANL001A,
        meta: makeMeta('ANL001A', 'analytics', {isMainEntry: true})
    },
    {
        path: '/view/anl/002/a',
        name: 'ANL002A',
        component: ANL002A,
        meta: makeMeta('ANL002A', 'analytics', {parentScreen: 'ANL001A'})
    },

    // APPROVAL - Approval & Reconciliation (AR/AP)
    {
        path: '/view/apa/001/a',
        name: 'APA001A',
        component: APA001A,
        meta: makeMeta('APA001A', 'approval', {isMainEntry: true})
    },
    {
        path: '/view/apa/002/a',
        name: 'APA002A',
        component: APA002A,
        meta: makeMeta('APA002A', 'approval', {isMainEntry: true})
    },
    {
        path: '/view/apa/003/a',
        name: 'APA003A',
        component: APA003A,
        meta: makeMeta('APA003A', 'approval', {parentScreen: 'APA001A'})
    },
    {
        path: '/view/apa/101/a',
        name: 'APA101A',
        component: APA101A,
        meta: makeMeta('APA101A', 'approval', {isMainEntry: true})
    },
    {
        path: '/view/apa/102/a',
        name: 'APA102A',
        component: APA102A,
        meta: makeMeta('APA102A', 'approval', {isMainEntry: true})
    },

    // CASH - Cash Management & Forecasting
    {
        path: '/view/cas/001/a',
        name: 'CAS001A',
        component: CAS001A,
        meta: makeMeta('CAS001A', 'cash', {isMainEntry: true})
    },
    {
        path: '/view/cas/002/a',
        name: 'CAS002A',
        component: CAS002A,
        meta: makeMeta('CAS002A', 'cash', {parentScreen: 'CAS001A'})
    },
    {
        path: '/view/cas/003/a',
        name: 'CAS003A',
        component: CAS003A,
        meta: makeMeta('CAS003A', 'cash', {parentScreen: 'CAS001A'})
    },
    {
        path: '/view/cas/101/a',
        name: 'CAS101A',
        component: CAS101A,
        meta: makeMeta('CAS101A', 'cash', {isMainEntry: true})
    },
    {
        path: '/view/cas/102/a',
        name: 'CAS102A',
        component: CAS102A,
        meta: makeMeta('CAS102A', 'cash', {parentScreen: 'CAS002A'})
    },

    // CORPFIN - Corporate Finance
    {
        path: '/view/cfn/001/a',
        name: 'CFN001A',
        component: CFN001A,
        meta: makeMeta('CFN001A', 'corpfin', {isMainEntry: true})
    },
    {
        path: '/view/cfn/002/a',
        name: 'CFN002A',
        component: CFN002A,
        meta: makeMeta('CFN002A', 'corpfin', {isMainEntry: true})
    },
    {
        path: '/view/cfn/003/a',
        name: 'CFN003A',
        component: CFN003A,
        meta: makeMeta('CFN003A', 'corpfin', {isMainEntry: true})
    },
    {
        path: '/view/cfn/004/a',
        name: 'CFN004A',
        component: CFN004A,
        meta: makeMeta('CFN004A', 'corpfin', {isMainEntry: true})
    },
    {
        path: '/view/cfn/101/a',
        name: 'CFN101A',
        component: CFN101A,
        meta: makeMeta('CFN101A', 'corpfin', {isMainEntry: true})
    },
    {
        path: '/view/cfn/102/a',
        name: 'CFN102A',
        component: CFN102A,
        meta: makeMeta('CFN102A', 'corpfin', {isMainEntry: true})
    },

    // DATA - Data Management & Import
    {
        path: '/view/dat/001/a',
        name: 'DAT001A',
        component: DAT001A,
        meta: makeMeta('DAT001A', 'data', {isMainEntry: true})
    },
    {
        path: '/view/dat/002/a',
        name: 'DAT002A',
        component: DAT002A,
        meta: makeMeta('DAT002A', 'data', {parentScreen: 'DAT001A'})
    },
    {
        path: '/view/dat/003/a',
        name: 'DAT003A',
        component: DAT003A,
        meta: makeMeta('DAT003A', 'data', {parentScreen: 'DAT001A'})
    },
    {
        path: '/view/dat/004/a',
        name: 'DAT004A',
        component: DAT004A,
        meta: makeMeta('DAT004A', 'data', {parentScreen: 'DAT001A'})
    },
    {
        path: '/view/dat/005/a',
        name: 'DAT005A',
        component: DAT005A,
        meta: makeMeta('DAT005A', 'data', {parentScreen: 'DAT001A'})
    },
    {
        path: '/view/dat/006/a',
        name: 'DAT006A',
        component: DAT006A,
        meta: makeMeta('DAT006A', 'data', {parentScreen: 'DAT001A'})
    },
    {
        path: '/view/dat/007/a',
        name: 'DAT007A',
        component: DAT007A,
        meta: makeMeta('DAT007A', 'data', {parentScreen: 'DAT001A', titleKey: 'Country ERP'})
    },
    {
        path: '/view/dat/101/a',
        name: 'DAT101A',
        component: DAT101A,
        meta: makeMeta('DAT101A', 'data', {isMainEntry: true})
    },
    {
        path: '/view/dat/102/a',
        name: 'DAT102A',
        component: DAT102A,
        meta: makeMeta('DAT102A', 'data', {isMainEntry: true})
    },
    {
        path: '/view/dat/103/a',
        name: 'DAT103A',
        component: DAT103A,
        meta: makeMeta('DAT103A', 'data', {isMainEntry: true})
    },
    {
        path: '/view/dat/104/a',
        name: 'DAT104A',
        component: DAT104A,
        meta: makeMeta('DAT104A', 'data', {parentScreen: 'DAT006A'})
    },
    {
        path: '/view/dat/200/a',
        name: 'DAT200A',
        component: DAT200A,
        meta: makeMeta('DAT200A', 'data', {parentScreen: 'DAT001A', titleKey: 'FKB Metrics'})
    },
    {
        path: '/view/dat/201/a',
        name: 'DAT201A',
        component: DAT201A,
        meta: makeMeta('DAT201A', 'data', {parentScreen: 'DAT001A', titleKey: 'FKB Reference'})
    },
    {
        path: '/view/dat/202/a',
        name: 'DAT202A',
        component: DAT202A,
        meta: makeMeta('DAT202A', 'data', {parentScreen: 'DAT001A', titleKey: 'FKB Formulas'})
    },

    // FORMULAS - Formula Library
    {
        path: '/view/frm/001/a',
        name: 'FRM001A',
        component: FRM001A,
        meta: makeMeta('FRM001A', 'formulas', {isMainEntry: true})
    },
    {
        path: '/view/frm/002/a',
        name: 'FRM002A',
        component: FRM002A,
        meta: makeMeta('FRM002A', 'formulas', {parentScreen: 'FRM001A'})
    },
    {
        path: '/view/frm/101/a',
        name: 'FRM101A',
        component: FRM101A,
        meta: makeMeta('FRM101A', 'formulas', {isMainEntry: true})
    },
    {
        path: '/view/frm/102/a',
        name: 'FRM102A',
        component: FRM102A,
        meta: makeMeta('FRM102A', 'formulas', {parentScreen: 'FRM002A'})
    },

    // GOVERNANCE - Governance
    {
        path: '/view/gov/001/a',
        name: 'GOV001A',
        component: GOV001A,
        meta: makeMeta('GOV001A', 'governance', {isMainEntry: true})
    },
    {
        path: '/view/gov/002/a',
        name: 'GOV002A',
        component: GOV002A,
        meta: makeMeta('GOV002A', 'governance', {parentScreen: 'GOV001A'})
    },

    // SETTINGS - User Settings
    {
        path: '/view/set/001/a',
        name: 'SET001A',
        component: SET001A,
        meta: makeMeta('SET001A', 'settings', {isMainEntry: true})
    },
    {
        path: '/view/set/001/b',
        name: 'SET001B',
        component: SET001B,
        meta: makeMeta('SET001B', 'settings', {parentScreen: 'SET001A'})
    },
    {
        path: '/view/set/001/c',
        name: 'SET001C',
        component: SET001C,
        meta: makeMeta('SET001C', 'settings', {parentScreen: 'SET001A'})
    },
    {
        path: '/view/set/001/d',
        name: 'SET001D',
        component: SET001D,
        meta: makeMeta('SET001D', 'settings', {parentScreen: 'SET001A'})
    },
    {
        path: '/view/set/002/a',
        name: 'SET002A',
        component: SET002A,
        meta: makeMeta('SET002A', 'settings', {parentScreen: 'SET001A'})
    },
    {
        path: '/view/set/003/a',
        name: 'SET003A',
        component: SET003A,
        meta: makeMeta('SET003A', 'settings', {parentScreen: 'SET001A'})
    },
    {
        path: '/view/set/004/a',
        name: 'SET004A',
        component: SET004A,
        meta: makeMeta('SET004A', 'settings', {parentScreen: 'SET001A'})
    },

    // SYSTEM - System Configuration
    // SYS-101 = entry point của nhóm SYS (main entry).
    // SYS-102/103/105/106 = child của SYS-101 → không hiện trên sidebar chính (R-NAV-01).
    // SYS-104 = main entry độc lập (actor QTV).
    // SYS-107 bị loại: hợp nhất vào SYS-106 (cùng ghi resource /sys/locale).
    {
        path: '/view/sys/101/a',
        name: 'SYS101A',
        component: SYS101A,
        meta: makeMeta('SYS101A', 'system', {isMainEntry: true})
    },
    {
        path: '/view/sys/102/a',
        name: 'SYS102A',
        component: SYS102A,
        meta: makeMeta('SYS102A', 'system', {parentScreen: 'SYS101A'})
    },
    {
        path: '/view/sys/103/a',
        name: 'SYS103A',
        component: SYS103A,
        meta: makeMeta('SYS103A', 'system', {parentScreen: 'SYS101A'})
    },
    {
        path: '/view/sys/104/a',
        name: 'SYS104A',
        component: SYS104A,
        meta: makeMeta('SYS104A', 'system', {isMainEntry: true})
    },
    {
        path: '/view/sys/105/a',
        name: 'SYS105A',
        component: SYS105A,
        meta: makeMeta('SYS105A', 'system', {parentScreen: 'SYS101A'})
    },
    {
        path: '/view/sys/106/a',
        name: 'SYS106A',
        component: SYS106A,
        meta: makeMeta('SYS106A', 'system', {parentScreen: 'SYS101A'})
    },

    // TAX - Tax
    {
        path: '/view/tax/001/a',
        name: 'TAX001A',
        component: TAX001A,
        meta: makeMeta('TAX001A', 'tax', {isMainEntry: true})
    },
    {
        path: '/view/tax/002/a',
        name: 'TAX002A',
        component: TAX002A,
        meta: makeMeta('TAX002A', 'tax', {parentScreen: 'TAX001A'})
    },

    // ANALYSIS (Time Series Analytics) - nhóm "Phân tích đa kỳ"
    // TSX-001a = entry point của nhóm TSX (main entry).
    // 001b/001c/002a/003a = child của TSX-001a; 002b = child của TSX-002a.
    // 101a/102a = main entry độc lập (settings).
    // ⚠ Feature id đổi từ `transactions` → `analysis` (xem TSX_DOMAIN_RESET.md §7):
    //   "giao dịch" thật là nhóm ORD (feature `orders`), TSX là time-series analytics.
    {
        path: '/view/tsx/001/a',
        name: 'TSX001A',
        component: TSX001A,
        meta: makeMeta('TSX001A', 'analysis', {isMainEntry: true})
    },
    {
        path: '/view/tsx/001/b',
        name: 'TSX001B',
        component: TSX001B,
        meta: makeMeta('TSX001B', 'analysis', {parentScreen: 'TSX001A'})
    },
    {
        path: '/view/tsx/001/c',
        name: 'TSX001C',
        component: TSX001C,
        meta: makeMeta('TSX001C', 'analysis', {parentScreen: 'TSX001A'})
    },
    // D-03 (2026-11-07): TSX-002a / TSX-002b are tabs of TSX-001a workspace.
    // Old routes redirect to /view/tsx/001/a?tab=matrix|variance, preserving ?from=&to=.
    {
        path: '/view/tsx/002/a',
        redirect: (to: any): RouteLocationRaw => ({name: 'TSX001A', query: {...to.query, tab: 'matrix'}}),
        meta: makeMeta('TSX002A', 'analysis', {parentScreen: 'TSX001A'})
    },
    {
        path: '/view/tsx/002/b',
        redirect: (to: any): RouteLocationRaw => ({name: 'TSX001A', query: {...to.query, tab: 'variance'}}),
        meta: makeMeta('TSX002B', 'analysis', {parentScreen: 'TSX001A'})
    },
    {
        path: '/view/tsx/003/a',
        name: 'TSX003A',
        component: TSX003A,
        meta: makeMeta('TSX003A', 'analysis', {parentScreen: 'TSX001A'})
    },
    {
        path: '/view/tsx/101/a',
        name: 'TSX101A',
        component: TSX101A,
        meta: makeMeta('TSX101A', 'analysis', {isMainEntry: true})
    },
    {
        path: '/view/tsx/102/a',
        name: 'TSX102A',
        component: TSX102A,
        meta: makeMeta('TSX102A', 'analysis', {isMainEntry: true})
    },

    // UIDEV - UI Development Tools
    {
        path: '/view/uid/001/a',
        name: 'UID001A',
        component: UID001A,
        meta: {...makeMeta('UID001A', 'uidev', {isMainEntry: true}), requiresAuth: false}
    },
    {
        path: '/view/uid/002/a',
        name: 'UID002A',
        component: UID002A,
        meta: {...makeMeta('UID002A', 'uidev', {parentScreen: 'UID001A'}), requiresAuth: false}
    },

    // Login
    {path: '/login', name: 'Login', component: () => import('@/views/auth/index.vue'), meta: {requiresAuth: false}},

    // 404
    {path: '/:pathMatch(.*)*', redirect: '/view/hom/001/a'}
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior: () => ({left: 0, top: 0})
})

// Gắn routes vào navigation tree để dùng cho breadcrumb & context guard.
setNavigationRoutes(router.getRoutes())

// Navigation guard
router.beforeEach((to: any, _from: any, next: any) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({name: 'Login'})
    } else if (to.name === 'Login' && authStore.isAuthenticated) {
        next({name: 'HOM001A'})
    } else {
        // Nếu navigation do composable chủ động kích hoạt (navigateToChild/goBack) thì không áp guard context.
        if (navigationState.programmatic) {
            navigationState.programmatic = false
            next()
            return
        }

        // Context guard: màn con (có parentScreen) không được vào trực tiếp qua URL nếu thiếu requiredParams.
        const toName = String(to.name || '')
        if (hasParent(toName, router.getRoutes())) {
            const contract = getContextContract(toName, router.getRoutes())
            const missing = (contract?.requiredParams || []).filter(
                (p) => to.query[p] === undefined || to.query[p] === '',
            )
            if (missing.length > 0) {
                const parentChain = getParentChain(toName, router.getRoutes())
                const parent = parentChain.length > 0 ? parentChain[parentChain.length - 1] : 'HOM001A'
                navigationState.contextError = `Thiếu tham số bắt buộc: ${missing.join(', ')}`
                next({name: parent, query: to.query})
                return
            }
        }
        next()
    }
})

export default router

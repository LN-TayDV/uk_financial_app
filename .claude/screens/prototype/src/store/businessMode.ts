/**
 * Business Mode Store
 *
 * Finora has TWO business systems (per MASTER_ARCHITECTURE_CORRECTION):
 *  - INVESTMENT: PFL, SEC, ORD, ANL
 *  - CORPORATE: ACC, CFN, TAX, CAS, APA
 *
 * Shared platform (visible from both modes):
 *  - DAT, FRM, GOV, SYS
 *
 * Mode is persisted to localStorage so deep-links survive refresh.
 */

import {defineStore} from 'pinia'

export type BusinessMode = 'INVESTMENT' | 'CORPORATE'
export type Subsystem =
    | 'PFL' | 'SEC' | 'ORD' | 'ANL'           // Investment
    | 'ACC' | 'CFN' | 'TAX' | 'CAS' | 'APA'  // Corporate
    | 'DAT' | 'FRM' | 'GOV' | 'SYS'           // Shared
    | 'HOM' | 'TSX' | 'SET' | 'UID'           // Cross-cutting

export interface ModeConfig {
    id: BusinessMode
    labelKey: string
    labelVi: string
    labelEn: string
    icon: string
    subsystems: Subsystem[]
}

/**
 * Mode configuration — name + ownership of subsystems.
 * Per MASTER_ARCHITECTURE_CORRECTION §2.
 */
export const MODES: Record<BusinessMode, ModeConfig> = {
    INVESTMENT: {
        id: 'INVESTMENT',
        labelKey: 'MODE_INVESTMENT',
        labelVi: 'Quản trị danh mục đầu tư',
        labelEn: 'Investment Portfolio Management',
        icon: '📈',
        subsystems: ['PFL', 'SEC', 'ORD', 'ANL', 'DAT', 'FRM', 'GOV', 'SYS', 'HOM', 'TSX', 'SET', 'UID'],
    },
    CORPORATE: {
        id: 'CORPORATE',
        labelKey: 'MODE_CORPORATE',
        labelVi: 'Quản trị tài chính doanh nghiệp',
        labelEn: 'Corporate Financial Management',
        icon: '🏢',
        subsystems: ['ACC', 'CFN', 'TAX', 'CAS', 'APA', 'DAT', 'FRM', 'GOV', 'SYS', 'HOM', 'TSX', 'SET', 'UID'],
    },
}

/**
 * Subsystem → owning mode (for sidebar filtering).
 * DAT/FRM/GOV/SYS are SHARED — visible in both modes.
 */
export const SUBSYSTEM_OWNER: Record<Subsystem, BusinessMode | 'SHARED'> = {
    // Investment
    PFL: 'INVESTMENT',
    SEC: 'INVESTMENT',
    ORD: 'INVESTMENT',
    ANL: 'INVESTMENT',
    // Corporate
    ACC: 'CORPORATE',
    CFN: 'CORPORATE',
    TAX: 'CORPORATE',
    CAS: 'CORPORATE',
    APA: 'CORPORATE',
    // Shared
    DAT: 'SHARED',
    FRM: 'SHARED',
    GOV: 'SHARED',
    SYS: 'SHARED',
    // Cross-cutting (both)
    HOM: 'SHARED',
    TSX: 'SHARED',
    SET: 'SHARED',
    UID: 'SHARED',
}

const STORAGE_KEY = 'finora:businessMode'

function loadInitialMode(): BusinessMode {
    if (typeof window === 'undefined') return 'CORPORATE'
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'INVESTMENT' || stored === 'CORPORATE') return stored
    return 'CORPORATE'
}

export const useBusinessModeStore = defineStore('businessMode', {
    state: () => ({
        currentMode: loadInitialMode() as BusinessMode,
    }),
    getters: {
        mode: (state): ModeConfig => MODES[state.currentMode],
        modeLabel: (state) => MODES[state.currentMode].labelVi,
        /**
         * True if the given subsystem should be visible in the current mode.
         * Shared subsystems are always visible.
         */
        isSubsystemVisible: (state) => (subsystem: Subsystem): boolean => {
            const owner = SUBSYSTEM_OWNER[subsystem]
            if (owner === 'SHARED') return true
            return owner === state.currentMode
        },
    },
    actions: {
        setMode(mode: BusinessMode) {
            this.currentMode = mode
            if (typeof window !== 'undefined') {
                window.localStorage.setItem(STORAGE_KEY, mode)
            }
        },
        toggleMode() {
            this.setMode(this.currentMode === 'INVESTMENT' ? 'CORPORATE' : 'INVESTMENT')
        },
    },
})

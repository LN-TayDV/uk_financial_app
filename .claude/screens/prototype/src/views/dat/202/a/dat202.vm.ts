/**
 * DAT202 — Formula Explorer (FKB read-only)
 * ViewModel — Logic & State
 *
 * DOMAIN: FKB Step-6 Formula Registry
 *   - phase6_4_formula_registry.json → 25 formulas
 *   - KnowledgeProvider.getFormulas()
 *
 * Pattern: SDL-D / Read-only Data Table.
 */

import {computed, ref} from 'vue'
import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {FormulaRegistryEntry, MetricRegistryEntry} from '@/types/knowledge'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        DAT202_1: 'Trình khám phá Công thức (FKB)',
        DAT202_2: 'Tổng',
        DAT202_3: 'Tìm theo ID / ý nghĩa / sheet',
        DAT202_4: 'Danh mục',
        DAT202_5: 'Workbook nguồn',
        DAT202_6: 'Trạng thái xác minh',
        DAT202_7: 'Tất cả',
        DAT202_8: 'Xóa bộ lọc',
        DAT202_9: 'Xuất CSV',
        DAT202_10: 'Mã công thức',
        DAT202_11: 'Danh mục',
        DAT202_12: 'Công thức (Excel)',
        DAT202_13: 'Workbook',
        DAT202_14: 'Sheet',
        DAT202_15: 'Ô',
        DAT202_16: 'Trạng thái',
        DAT202_17: 'Ý nghĩa tài chính',
        DAT202_18: 'Không có công thức khớp',
        DAT202_19: 'Chi tiết công thức',
        DAT202_20: 'Đóng',
        DAT202_21: 'Inputs',
        DAT202_22: 'Phụ thuộc',
        DAT202_23: 'Chỉ số liên quan',
        DAT202_24: 'Điều kiện áp dụng',
        DAT202_25: 'Xử lý dữ liệu thiếu',
        DAT202_26: 'Kết quả kỳ vọng',
        DAT202_27: 'Đơn vị',
        DAT202_28: 'FKB = 25 công thức Damodaran đã xác minh',
    },
    en: {
        DAT202_1: 'Formula Explorer (FKB)',
        DAT202_2: 'Total',
        DAT202_3: 'Search by ID / meaning / sheet',
        DAT202_4: 'Category',
        DAT202_5: 'Source workbook',
        DAT202_6: 'Verification',
        DAT202_7: 'All',
        DAT202_8: 'Clear filters',
        DAT202_9: 'Export CSV',
        DAT202_10: 'Formula ID',
        DAT202_11: 'Category',
        DAT202_12: 'Formula (Excel)',
        DAT202_13: 'Workbook',
        DAT202_14: 'Sheet',
        DAT202_15: 'Cell',
        DAT202_16: 'Status',
        DAT202_17: 'Financial meaning',
        DAT202_18: 'No formulas match',
        DAT202_19: 'Formula detail',
        DAT202_20: 'Close',
        DAT202_21: 'Inputs',
        DAT202_22: 'Depends on',
        DAT202_23: 'Related metric',
        DAT202_24: 'Applicability conditions',
        DAT202_25: 'Missing-data handling',
        DAT202_26: 'Expected output',
        DAT202_27: 'Unit',
        DAT202_28: 'FKB = 25 verified Damodaran formulas',
    },
}

export function t(key: string): string {
    const langData = (i18n as any).vi
    return langData[key] || (i18n as any).en[key] || key
}

// ============================================================
// LAYER 2: FKB DATA SOURCE
// ============================================================

const provider = new DataSourceClass()

export const allFormulas = computed<FormulaRegistryEntry[]>(() => provider.getFormulas())
export const allMetrics = computed<MetricRegistryEntry[]>(() => provider.getMetrics())

// ============================================================
// LAYER 3: CATEGORY DETECTION
// ============================================================

/**
 * Derive a coarse category from the formulaId prefix.
 * FM-wacccalc-* → "WACC Chain"; FM-cfcalc-* → "FCFF Chain"; etc.
 */
export function categoryOf(formulaId: string): string {
    const lower = formulaId.toLowerCase()
    if (lower.includes('wacccalc') || lower.includes('-ke-') || lower.includes('-kd-') || lower.includes('-wacc-') || lower.includes('beta')) {
        if (lower.includes('kd') || lower.includes('costofdebt')) return 'WACC Chain'
        if (lower.includes('ke')) return 'WACC Chain'
        return 'WACC Chain'
    }
    if (lower.includes('cfcalc') || lower.includes('fcff')) return 'FCFF Chain'
    if (lower.includes('fcfe')) return 'FCFE'
    if (lower.includes('eva')) return 'EVA'
    if (lower.includes('ddm') || lower.includes('gordon') || lower.includes('dps')) return 'DDM'
    if (lower.includes('lbo') || lower.includes('blackscholes')) return 'LBO'
    if (lower.includes('sharpe') || lower.includes('corr') || lower.includes('macro')) return 'Macro'
    if (lower.includes('npv') || lower.includes('irr') || lower.includes('payback')) return 'Capital Budgeting'
    if (lower.includes('hamada') || lower.includes('mvdebt')) return 'Capital Structure'
    return 'Other'
}

export const availableCategories = computed<string[]>(() => {
    const set = new Set<string>()
    for (const f of allFormulas.value) set.add(categoryOf(f.formulaId))
    return Array.from(set).sort()
})

export const availableWorkbooks = computed<string[]>(() => {
    const set = new Set<string>()
    for (const f of allFormulas.value) set.add(f.sourceFile)
    return Array.from(set).sort()
})

// ============================================================
// LAYER 4: FILTER STATE
// ============================================================

export const searchText = ref('')
export const selectedCategory = ref<string>('')
export const selectedWorkbook = ref<string>('')
export const selectedVerification = ref<string>('')

export const filteredFormulas = computed<FormulaRegistryEntry[]>(() => {
    const q = searchText.value.trim().toLowerCase()
    return allFormulas.value.filter((f) => {
        if (selectedCategory.value && categoryOf(f.formulaId) !== selectedCategory.value) return false
        if (selectedWorkbook.value && f.sourceFile !== selectedWorkbook.value) return false
        if (selectedVerification.value && f.verificationStatus !== selectedVerification.value) return false
        if (q) {
            const hay = [f.formulaId, f.financialMeaning, f.sourceSheet, f.sourceCell]
                .join(' ').toLowerCase()
            if (!hay.includes(q)) return false
        }
        return true
    })
})

// ============================================================
// LAYER 5: DETAIL PANEL
// ============================================================

export const selectedFormulaId = ref<string | null>(null)

export const selectedFormula = computed<FormulaRegistryEntry | undefined>(() => {
    if (!selectedFormulaId.value) return undefined
    return provider.getFormula(selectedFormulaId.value)
})

export const relatedMetric = computed<MetricRegistryEntry | undefined>(() => {
    if (!selectedFormula.value) return undefined
    return provider.getMetric(selectedFormula.value.relatedMetricId)
})

/** Related formulas: same sourceFile or same category. */
export const relatedFormulas = computed<FormulaRegistryEntry[]>(() => {
    if (!selectedFormula.value) return []
    const sf = selectedFormula.value.sourceFile
    const cat = categoryOf(selectedFormula.value.formulaId)
    return allFormulas.value.filter(
        (f) => f.formulaId !== selectedFormula.value!.formulaId &&
            (f.sourceFile === sf || categoryOf(f.formulaId) === cat)
    ).slice(0, 8)
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export function clearFilters(): void {
    searchText.value = ''
    selectedCategory.value = ''
    selectedWorkbook.value = ''
    selectedVerification.value = ''
}

export function openDetail(formulaId: string): void {
    selectedFormulaId.value = formulaId
}

export function closeDetail(): void {
    selectedFormulaId.value = null
}

export function badgeClass(verificationStatus: string): string {
    switch (verificationStatus) {
        case 'VERIFIED': return 'dat202__badge--verified'
        case 'PENDING': return 'dat202__badge--pending'
        case 'FAILED': return 'dat202__badge--failed'
        default: return 'dat202__badge--unknown'
    }
}

export function exportCsv(): string {
    const rows = filteredFormulas.value
    const header = ['formulaId', 'category', 'sourceFile', 'sourceSheet', 'sourceCell', 'unit', 'verificationStatus', 'financialMeaning']
    const lines = [header.join(',')]
    const esc = (s: string) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
    for (const f of rows) {
        lines.push([
            esc(f.formulaId),
            esc(categoryOf(f.formulaId)),
            esc(f.sourceFile),
            esc(f.sourceSheet),
            esc(f.sourceCell),
            esc(f.unit),
            esc(f.verificationStatus),
            esc(f.financialMeaning),
        ].join(','))
    }
    return lines.join('\n')
}

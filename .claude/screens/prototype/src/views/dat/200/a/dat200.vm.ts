/**
 * DAT200 — Metrics Explorer (FKB read-only)
 * ViewModel — Logic & State
 *
 * SPEC: inline (this round; SPEC.md to follow per MASTER §22 traceability).
 * DOMAIN: FKB Step-6 Metric Registry
 *   - metric_registry.json → MetricRegistryEntry[]
 *   - KnowledgeProvider.getMetrics()
 *
 * Pattern: SDL-D / Read-only Data Table.
 * Step-6 input: phase6_2_metric_registry.md
 */

import {computed, ref} from 'vue'
import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {MetricRegistryEntry} from '@/types/knowledge'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        DAT200_1: 'Trình khám phá Chỉ số Tài chính (FKB)',
        DAT200_2: 'Đang tải chỉ số từ FKB…',
        DAT200_3: 'Tổng',
        DAT200_4: 'Tìm theo tên / bí danh / ID',
        DAT200_5: 'Domain',
        DAT200_6: 'Tất cả',
        DAT200_7: 'Đơn vị',
        DAT200_8: 'Trạng thái xác minh',
        DAT200_9: 'Xóa bộ lọc',
        DAT200_10: 'Xuất CSV',
        DAT200_11: 'Mã chỉ số',
        DAT200_12: 'Tên chuẩn',
        DAT200_13: 'Domain',
        DAT200_14: 'Đơn vị',
        DAT200_15: 'Loại giá trị',
        DAT200_16: 'Tần suất',
        DAT200_17: 'Trạng thái',
        DAT200_18: 'Nguồn',
        DAT200_19: 'Không có chỉ số khớp với bộ lọc',
        DAT200_20: 'Chi tiết chỉ số',
        DAT200_21: 'Định nghĩa',
        DAT200_22: 'Bí danh',
        DAT200_23: 'Phạm vi địa lý',
        DAT200_24: 'Phạm vi ngành',
        DAT200_25: 'Thực thể đo',
        DAT200_26: 'Phương pháp tính',
        DAT200_27: 'Các chỉ số phụ thuộc',
        DAT200_28: 'Các chỉ số dùng chỉ số này',
        DAT200_29: 'Đóng',
        DAT200_30: 'Không có dữ liệu',
        DAT200_31: 'VERIFIED (Damodaran)',
        DAT200_32: 'PENDING (chờ xác minh)',
        DAT200_33: 'FAILED (xác minh thất bại)',
        DAT200_34: 'FKB = Financial Knowledge Base (Step-6)',
        DAT200_35: 'Sao chép ID',
        DAT200_36: 'Đã sao chép',
    },
    en: {
        DAT200_1: 'Financial Metrics Explorer (FKB)',
        DAT200_2: 'Loading metrics from FKB…',
        DAT200_3: 'Total',
        DAT200_4: 'Search by name / alias / ID',
        DAT200_5: 'Domain',
        DAT200_6: 'All',
        DAT200_7: 'Unit',
        DAT200_8: 'Verification',
        DAT200_9: 'Clear filters',
        DAT200_10: 'Export CSV',
        DAT200_11: 'Metric ID',
        DAT200_12: 'Canonical name',
        DAT200_13: 'Domain',
        DAT200_14: 'Unit',
        DAT200_15: 'Value type',
        DAT200_16: 'Frequency',
        DAT200_17: 'Status',
        DAT200_18: 'Source',
        DAT200_19: 'No metrics match the filter',
        DAT200_20: 'Metric detail',
        DAT200_21: 'Definition',
        DAT200_22: 'Aliases',
        DAT200_23: 'Geographic scope',
        DAT200_24: 'Industry scope',
        DAT200_25: 'Measured entity',
        DAT200_26: 'Calculation method',
        DAT200_27: 'Depends on',
        DAT200_28: 'Used by',
        DAT200_29: 'Close',
        DAT200_30: 'No data',
        DAT200_31: 'VERIFIED (Damodaran)',
        DAT200_32: 'PENDING (awaiting verification)',
        DAT200_33: 'FAILED (verification failed)',
        DAT200_34: 'FKB = Financial Knowledge Base (Step-6)',
        DAT200_35: 'Copy ID',
        DAT200_36: 'Copied',
    },
}

export function t(key: string): string {
    // Lazy import to avoid SSR issues
    const langData = (i18n as any).vi
    return langData[key] || (i18n as any).en[key] || key
}

// ============================================================
// LAYER 2: FKB DATA SOURCE
// ============================================================

const provider = new DataSourceClass()

export const allMetrics = computed<MetricRegistryEntry[]>(() => provider.getMetrics())

// ============================================================
// LAYER 3: FILTER STATE
// ============================================================

export const searchText = ref('')
export const selectedDomain = ref<string>('')
export const selectedUnit = ref<string>('')
export const selectedVerification = ref<string>('')

/**
 * Derive the domain code from a metricId.
 * MTX-RISK-001 → "RISK"; MTX-CASH-006 → "CASH"; etc.
 */
export function domainOf(metricId: string): string {
    const m = metricId.match(/^MTX-([A-Z]+)-/i)
    return m ? m[1].toUpperCase() : '—'
}

/**
 * All distinct domain codes derived from the metricId prefix.
 */
export const availableDomains = computed<string[]>(() => {
    const set = new Set<string>()
    for (const m of allMetrics.value) {
        set.add(domainOf(m.metricId))
    }
    return Array.from(set).sort()
})

export const availableUnits = computed<string[]>(() => {
    const set = new Set<string>()
    for (const m of allMetrics.value) set.add(m.unit)
    return Array.from(set).sort()
})

export const availableVerifications = computed<string[]>(() => {
    const set = new Set<string>()
    for (const m of allMetrics.value) set.add(m.verificationStatus)
    return Array.from(set).sort()
})

// ============================================================
// LAYER 4: COMPUTED — filtered list
// ============================================================

export const filteredMetrics = computed<MetricRegistryEntry[]>(() => {
    const q = searchText.value.trim().toLowerCase()
    return allMetrics.value.filter((m) => {
        if (selectedDomain.value && domainOf(m.metricId) !== selectedDomain.value) return false
        if (selectedUnit.value && m.unit !== selectedUnit.value) return false
        if (selectedVerification.value && m.verificationStatus !== selectedVerification.value) return false
        if (q) {
            const hay = [m.metricId, m.canonicalName, ...(m.aliases || [])].join(' ').toLowerCase()
            if (!hay.includes(q)) return false
        }
        return true
    })
})

// ============================================================
// LAYER 5: DETAIL PANEL
// ============================================================

export const selectedMetricId = ref<string | null>(null)

export const selectedMetric = computed<MetricRegistryEntry | undefined>(() => {
    if (!selectedMetricId.value) return undefined
    return provider.getMetric(selectedMetricId.value)
})

/** Metrics that depend on the selected one. */
export const dependents = computed<MetricRegistryEntry[]>(() => {
    if (!selectedMetric.value) return []
    const id = selectedMetric.value.metricId
    return allMetrics.value.filter((m) => (m.relatedMetrics?.dependsOn || []).includes(id))
})

/** Metrics that the selected one depends on. */
export const dependencies = computed<MetricRegistryEntry[]>(() => {
    if (!selectedMetric.value) return []
    const ids = selectedMetric.value.relatedMetrics?.dependsOn || []
    return ids.map((i) => provider.getMetric(i)).filter((x): x is MetricRegistryEntry => Boolean(x))
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export function clearFilters(): void {
    searchText.value = ''
    selectedDomain.value = ''
    selectedUnit.value = ''
    selectedVerification.value = ''
}

export function openDetail(metricId: string): void {
    selectedMetricId.value = metricId
}

export function closeDetail(): void {
    selectedMetricId.value = null
}

export function csvEscape(s: string): string {
    if (s == null) return ''
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
    return s
}

export function exportCsv(): string {
    const rows = filteredMetrics.value
    const header = ['metricId', 'canonicalName', 'domain', 'unit', 'valueType', 'dataFrequency', 'verificationStatus', 'source']
    const lines = [header.join(',')]
    for (const m of rows) {
        const source = (m.references?.[0]?.sourceFile) || ''
        lines.push([
            csvEscape(m.metricId),
            csvEscape(m.canonicalName),
            csvEscape(domainOf(m.metricId)),
            csvEscape(m.unit),
            csvEscape(m.valueType),
            csvEscape(m.dataFrequency),
            csvEscape(m.verificationStatus),
            csvEscape(source),
        ].join(','))
    }
    return lines.join('\n')
}

/**
 * Returns the badge variant key for a verification status.
 * Drives color in the template (green / yellow / red).
 */
export function badgeClass(verificationStatus: string): string {
    switch (verificationStatus) {
        case 'VERIFIED': return 'badge--verified'
        case 'PENDING': return 'badge--pending'
        case 'FAILED': return 'badge--failed'
        default: return 'badge--unknown'
    }
}

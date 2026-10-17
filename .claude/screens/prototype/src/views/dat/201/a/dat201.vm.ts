/**
 * DAT201 — Country / Industry Reference Browser (FKB read-only)
 * ViewModel — Logic & State
 *
 * DOMAIN: FKB Step-6 Historical Observations
 *   - phase6_3_historical_data_domain.json
 *   - 154 country CRP observations (MTX-RISK-007)
 *   - 96 industry unlevered beta observations (MTX-RISK-008)
 *
 * Pattern: SDL-D / Read-only Data Table with tabs.
 */

import {computed, ref} from 'vue'
import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {HistoricalObservation} from '@/types/knowledge'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        DAT201_1: 'Trình duyệt Dữ liệu Tham chiếu (FKB)',
        DAT201_2: 'Tổng',
        DAT201_3: 'Tìm kiếm',
        DAT201_4: 'Theo Quốc gia (CRP)',
        DAT201_5: 'Theo Ngành (Beta)',
        DAT201_6: 'Quốc gia / Khu vực',
        DAT201_7: 'Ngành',
        DAT201_8: 'Giá trị',
        DAT201_9: 'Ngày hiệu lực',
        DAT201_10: 'Nguồn',
        DAT201_11: 'Trạng thái',
        DAT201_12: 'Bộ lọc sắp xếp',
        DAT201_13: 'Tăng dần',
        DAT201_14: 'Giảm dần',
        DAT201_15: 'Xóa bộ lọc',
        DAT201_16: 'Xuất CSV',
        DAT201_17: 'Chi tiết quan sát',
        DAT201_18: 'Đóng',
        DAT201_19: 'Provenance',
        DAT201_20: 'Phiên bản phương pháp',
        DAT201_21: 'Không có dữ liệu',
        DAT201_22: 'FKB = 250 quan sát Damodaran (154 quốc gia + 96 ngành)',
        DAT201_23: 'CRP = Country Risk Premium (Phần bù rủi ro quốc gia)',
        DAT201_24: 'β_U = Industry Unlevered Beta (Beta ngành không đòn bẩy)',
    },
    en: {
        DAT201_1: 'Reference Data Browser (FKB)',
        DAT201_2: 'Total',
        DAT201_3: 'Search',
        DAT201_4: 'By Country (CRP)',
        DAT201_5: 'By Industry (Beta)',
        DAT201_6: 'Country / Region',
        DAT201_7: 'Industry',
        DAT201_8: 'Value',
        DAT201_9: 'Effective date',
        DAT201_10: 'Source',
        DAT201_11: 'Status',
        DAT201_12: 'Sort',
        DAT201_13: 'Ascending',
        DAT201_14: 'Descending',
        DAT201_15: 'Clear filters',
        DAT201_16: 'Export CSV',
        DAT201_17: 'Observation detail',
        DAT201_18: 'Close',
        DAT201_19: 'Provenance',
        DAT201_20: 'Methodology version',
        DAT201_21: 'No data',
        DAT201_22: 'FKB = 250 Damodaran observations (154 countries + 96 industries)',
        DAT201_23: 'CRP = Country Risk Premium',
        DAT201_24: 'β_U = Industry Unlevered Beta',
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

const allObservations = computed<HistoricalObservation[]>(() =>
    provider.getHistoricalObservations()
)

export const countryObservations = computed<HistoricalObservation[]>(() =>
    allObservations.value.filter((o) => o.metricId === 'MTX-RISK-007')
)

export const industryObservations = computed<HistoricalObservation[]>(() =>
    allObservations.value.filter((o) => o.metricId === 'MTX-RISK-008')
)

// ============================================================
// LAYER 3: TABS + FILTER STATE
// ============================================================

export type TabKey = 'COUNTRY' | 'INDUSTRY'
export const activeTab = ref<TabKey>('COUNTRY')

export const searchText = ref('')
export const sortOrder = ref<'asc' | 'desc'>('asc')

export const currentObservations = computed<HistoricalObservation[]>(() =>
    activeTab.value === 'COUNTRY' ? countryObservations.value : industryObservations.value
)

export const filteredObservations = computed<HistoricalObservation[]>(() => {
    const q = searchText.value.trim().toLowerCase()
    let arr = currentObservations.value
    if (q) {
        arr = arr.filter((o) => {
            const name = o.geographicScope || ''
            const industry = o.industryScope || ''
            return (
                name.toLowerCase().includes(q) ||
                industry.toLowerCase().includes(q)
            )
        })
    }
    arr = [...arr].sort((a, b) => {
        const av = typeof a.value === 'number' ? a.value : 0
        const bv = typeof b.value === 'number' ? b.value : 0
        return sortOrder.value === 'asc' ? av - bv : bv - av
    })
    return arr
})

// ============================================================
// LAYER 4: DETAIL PANEL
// ============================================================

export const selectedObs = ref<HistoricalObservation | null>(null)

export function openDetail(obs: HistoricalObservation): void {
    selectedObs.value = obs
}

export function closeDetail(): void {
    selectedObs.value = null
}

// ============================================================
// LAYER 5: ACTIONS
// ============================================================

export function clearFilters(): void {
    searchText.value = ''
    sortOrder.value = 'asc'
}

export function badgeClass(verificationStatus: string): string {
    switch (verificationStatus) {
        case 'VERIFIED': return 'dat201__badge--verified'
        default: return 'dat201__badge--unknown'
    }
}

export function exportCsv(): string {
    const rows = filteredObservations.value
    const header = ['scope', 'metricId', 'value', 'unit', 'effectiveDate', 'source', 'status']
    const lines = [header.join(',')]
    for (const o of rows) {
        const scope = o.geographicScope || o.industryScope || ''
        const value = typeof o.value === 'number' ? String(o.value) : ''
        const status = o.verificationStatus
        const source = o.sourceArtifact
        const esc = (s: string) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
        lines.push([
            esc(scope), o.metricId, value, o.unit, o.effectiveDate, esc(source), status
        ].join(','))
    }
    return lines.join('\n')
}

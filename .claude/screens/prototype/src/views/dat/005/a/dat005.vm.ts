/**
 * DAT-005.a — Giả định vận hành phục vụ dự báo (Forecast Drivers)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/DAT/005/a/SPEC.md
 * DOMAIN: .claude/screens/DAT/005/a/domain/
 *   - design.md          → ForecastDriverRecord
 *   - service/ALGO-DAT005-001 → getDrivers
 *   - service/ALGO-DAT005-002 → updateDriver
 *   - service/ALGO-DAT005-003 → importDrivers
 *   - service/ALGO-DAT005-004 → publishDraft
 *   - service/ALGO-DAT005-005 → computeTyLeTangTruong
 *   - service/ALGO-DAT005-006 → validateDriver
 * ENTITY: entity/design.md → forecast_driver
 *
 * Pattern: SDL-B / T2 — Forecast drivers
 * Zone:    Z-CMD (filter) + Z-SUB (KPIs) + Z-WORK (grids + 13W preview)
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (23 keys, pattern DAT005_{N})
// ============================================================
export const i18n = {
    vi: {
        'DAT005_1': 'Lịch vay',
        'DAT005_2': 'Chi định kỳ',
        'DAT005_3': 'Tải mẫu JSON',
        'DAT005_4': 'Nhập',
        'DAT005_5': 'Thêm dòng',
        'DAT005_6': 'Publish',
        'DAT005_7': 'Hợp đồng vay',
        'DAT005_8': 'Ngân hàng',
        'DAT005_9': 'Ngày đến hạn',
        'DAT005_10': 'Gốc',
        'DAT005_11': 'Lãi',
        'DAT005_12': 'Trạng thái',
        'DAT005_13': 'Tên khoản chi',
        'DAT005_14': 'Số tiền',
        'DAT005_15': 'Ngày trong tháng',
        'DAT005_16': 'Bật/tắt',
        'DAT005_17': 'Tiền tệ',
        'DAT005_18': 'Tổng chi chắc',
        'DAT005_19': 'Từ vay',
        'DAT005_20': 'Từ định kỳ',
        'DAT005_21': 'Chưa có driver',
        'DAT005_22': 'Nhập lỗi',
        'DAT005_23': 'Trùng loanId',
    },
    en: {
        'DAT005_1': 'Loan Schedule',
        'DAT005_2': 'Recurring Expenses',
        'DAT005_3': 'Download JSON Template',
        'DAT005_4': 'Import',
        'DAT005_5': 'Add Row',
        'DAT005_6': 'Publish',
        'DAT005_7': 'Loan Contract',
        'DAT005_8': 'Bank',
        'DAT005_9': 'Due Date',
        'DAT005_10': 'Principal',
        'DAT005_11': 'Interest',
        'DAT005_12': 'Status',
        'DAT005_13': 'Expense Name',
        'DAT005_14': 'Amount',
        'DAT005_15': 'Day of Month',
        'DAT005_16': 'On/Off',
        'DAT005_17': 'Currency',
        'DAT005_18': 'Total Committed',
        'DAT005_19': 'From Loans',
        'DAT005_20': 'From Recurring',
        'DAT005_21': 'No driver configured',
        'DAT005_22': 'Import Error',
        'DAT005_23': 'Duplicate loanId',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** LoanDriver — loan schedule row */
export interface LoanDriverDTO {
    loanId: string
    bankName: string
    dueDate: string
    principal: number
    interest: number
    status: 'Due' | 'Paid'
}

/** RecurringDriver — recurring expense row */
export interface RecurringDriverDTO {
    name: string
    amount: number
    dayOfMonth: number
    active: boolean
}

/** Preview13W — 13-week committed outflow */
export interface Preview13WDTO {
    weeks: { week: string; totalChiChan: number; tuVay: number; tuDinhKy: number }[]
    totalChiChan: number
    tuVay: number
    tuDinhKy: number
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-DAT005-001 to ALGO-DAT005-006
// ============================================================

export class ForecastDriverService {

    /** ALGO-DAT005-001: getDrivers (loans) */
    static getLoans(): LoanDriverDTO[] {
        return [
            {
                loanId: 'L-001',
                bankName: 'VCB',
                dueDate: '2026-07-15',
                principal: 500_000_000,
                interest: 12_500_000,
                status: 'Due'
            },
            {
                loanId: 'L-002',
                bankName: 'TCB',
                dueDate: '2026-08-10',
                principal: 300_000_000,
                interest: 7_500_000,
                status: 'Due'
            },
            {
                loanId: 'L-003',
                bankName: 'ACB',
                dueDate: '2026-09-05',
                principal: 200_000_000,
                interest: 5_000_000,
                status: 'Due'
            },
            {
                loanId: 'L-004',
                bankName: 'MBB',
                dueDate: '2026-06-20',
                principal: 150_000_000,
                interest: 3_750_000,
                status: 'Paid'
            },
        ]
    }

    /** ALGO-DAT005-001: getDrivers (recurring) */
    static getRecurring(): RecurringDriverDTO[] {
        return [
            {name: 'Lương', amount: 2_000_000_000, dayOfMonth: 5, active: true},
            {name: 'Thuê văn phòng', amount: 250_000_000, dayOfMonth: 1, active: true},
            {name: 'Điện nước', amount: 50_000_000, dayOfMonth: 10, active: true},
            {name: 'Bảo trì', amount: 30_000_000, dayOfMonth: 15, active: false},
        ]
    }

    /** Preview 13 weeks */
    static getPreview13W(): Preview13WDTO {
        const weeks: Preview13WDTO['weeks'] = []
        const now = new Date('2026-06-30')
        for (let i = 0; i < 13; i++) {
            const weekStart = new Date(now)
            weekStart.setDate(now.getDate() + i * 7)
            const weekLabel = `W${i + 1} (${weekStart.toISOString().slice(5, 10)})`
            const tuVay = i < 4 ? 100_000_000 : 50_000_000
            const tuDinhKy = 2_000_000_000 / 4
            weeks.push({week: weekLabel, totalChiChan: tuVay + tuDinhKy, tuVay, tuDinhKy})
        }
        return {
            weeks,
            totalChiChan: weeks.reduce((s, w) => s + w.totalChiChan, 0),
            tuVay: weeks.reduce((s, w) => s + w.tuVay, 0),
            tuDinhKy: weeks.reduce((s, w) => s + w.tuDinhKy, 0),
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState =
    'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'EDITING'
    | 'IMPORTING'
    | 'PUBLISHING'
    | 'PREVIEWING'
    | 'ERROR'
export type TabType = 'LOAN' | 'RECURRING'

export const screenState = ref<ScreenState>('INITIAL')
export const activeTab = ref<TabType>('LOAN')

export const loans = ref<LoanDriverDTO[]>([])
export const recurring = ref<RecurringDriverDTO[]>([])
export const preview13w = ref<Preview13WDTO | null>(null)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

export const maxBarHeight = computed((): number => {
    if (!preview13w.value) return 0
    return Math.max(...preview13w.value.weeks.map(w => w.totalChiChan), 1)
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 200))
        loans.value = ForecastDriverService.getLoans()
        recurring.value = ForecastDriverService.getRecurring()
        preview13w.value = ForecastDriverService.getPreview13W()
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function setTab(tab: TabType) {
    activeTab.value = tab
}

export function downloadTemplate() {
    // In production: download cf_drivers.json
    const sample = {
        loans: [{
            loanId: 'L-NEW',
            bankName: 'VCB',
            dueDate: '2026-12-31',
            principal: 100_000_000,
            interest: 2_500_000,
            status: 'Due'
        }],
        recurring: [{name: 'Chi phí mới', amount: 50_000_000, dayOfMonth: 5, active: true}],
    }
    if (typeof window !== 'undefined') {
        const blob = new Blob([JSON.stringify(sample, null, 2)], {type: 'application/json'})
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'cf_drivers.json'
        a.click()
        URL.revokeObjectURL(url)
    }
}

export function importFile() {
    screenState.value = 'IMPORTING'
    setTimeout(() => {
        screenState.value = 'LOADED'
        loadData()
    }, 800)
}

export function addRow() {
    screenState.value = 'EDITING'
    if (activeTab.value === 'LOAN') {
        loans.value.push({
            loanId: 'L-NEW-' + (loans.value.length + 1),
            bankName: 'VCB', dueDate: '2026-12-31',
            principal: 0, interest: 0, status: 'Due',
        })
    } else {
        recurring.value.push({
            name: 'Mục chi mới',
            amount: 0, dayOfMonth: 1, active: true,
        })
    }
    screenState.value = 'LOADED'
}

export function publishDraft() {
    screenState.value = 'PUBLISHING'
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 800)
}

export function preview13W() {
    screenState.value = 'PREVIEWING'
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 500)
}

export function viewOnCf02() {
    if (typeof window !== 'undefined') {
        window.location.href = '/cf/02'
    }
}

export function toggleLoanPaid(loan: LoanDriverDTO) {
    loan.status = loan.status === 'Due' ? 'Paid' : 'Due'
}

export function toggleRecurringActive(item: RecurringDriverDTO) {
    item.active = !item.active
}

export function retry() {
    loadData()
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatVND(amount: number): string {
    if (amount >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1) + ' tỷ'
    }
    if (amount >= 1_000_000) {
        return (amount / 1_000_000).toFixed(1) + ' tr'
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function formatDate(iso: string): string {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric'})
}

export function statusColor(status: 'Due' | 'Paid'): string {
    return status === 'Paid' ? 'green' : 'yellow'
}

export function activeColor(active: boolean): string {
    return active ? 'green' : 'gray'
}

/**
 * DAT-004.a — Công nợ mở (Phải thu / Phải trả) (Open AR / AP Items)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/DAT/004/a/SPEC.md
 * DOMAIN: .claude/screens/DAT/004/a/domain/
 *   - design.md          → ARAPAggregate (LoaiCongNo, Bucket, EAR tag)
 *   - service/ALGO-DAT004-001 → getOpenItems
 *   - service/ALGO-DAT004-002 → addOpenItem
 *   - service/ALGO-DAT004-003 → deleteOpenItem
 *   - service/ALGO-DAT004-004 → importARAP
 *   - service/ALGO-DAT004-005 → publishDraft
 *   - service/ALGO-DAT004-006 → getSummaryByBucket
 *   - service/ALGO-DAT004-007 → computeAgingBucket
 *   - service/ALGO-DAT004-008 → computeEarTag
 * ENTITY: entity/design.md → open_item_record
 *
 * Pattern: SDL-B / T2 — Open items data
 * Zone:    Z-CMD (filter) + Z-SUB (KPIs) + Z-WORK (grid)
 */

import {ref, computed} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (18 keys, pattern DAT004_{N})
// ============================================================
export const i18n = {
    vi: {
        'DAT004_1': 'Phải thu',
        'DAT004_2': 'Phải trả',
        'DAT004_3': 'Ngày snapshot',
        'DAT004_4': 'Nhập',
        'DAT004_5': 'Xem trước',
        'DAT004_6': 'Publish nháp',
        'DAT004_7': 'Xuất lỗi dòng',
        'DAT004_8': 'Mã hóa đơn',
        'DAT004_9': 'Đối tác (KH/NCC)',
        'DAT004_10': 'Ngày phát hành',
        'DAT004_11': 'Hạn thanh toán',
        'DAT004_12': 'Số tiền gốc',
        'DAT004_13': 'Còn nợ',
        'DAT004_14': 'Quá hạn (ngày)',
        'DAT004_15': 'Tóm tắt',
        'DAT004_16': 'Chưa import',
        'DAT004_17': 'Dòng lỗi',
        'DAT004_18': 'Lỗi thời asOf',
        'DAT004A_BUCKET': 'Bucket',
        'DAT004A_BUCKET_BREAKDOWN': 'Bucket breakdown',
        'DAT004A_M_INSIGHT': 'Mở  insight →',
        'DAT004A_S_D_NG': 'Số dòng',
        'DAT004A_TH_L_I': 'Thử lại',
        'DAT004A_T_NG': 'Tổng',
        'DAT004A_D_NG': 'dòng',
        'DAT004A_L_I_PUBLISH_B_V_HI_U': '🔴  lỗi — Publish bị vô hiệu',
    },
    en: {
        'DAT004_1': 'Accounts Receivable',
        'DAT004_2': 'Accounts Payable',
        'DAT004_3': 'Snapshot Date',
        'DAT004_4': 'Import',
        'DAT004_5': 'Preview',
        'DAT004_6': 'Publish Draft',
        'DAT004_7': 'Export Error Rows',
        'DAT004_8': 'Invoice ID',
        'DAT004_9': 'Counterparty (Customer/Supplier)',
        'DAT004_10': 'Issue Date',
        'DAT004_11': 'Due Date',
        'DAT004_12': 'Original Amount',
        'DAT004_13': 'Outstanding',
        'DAT004_14': 'Days Overdue',
        'DAT004_15': 'Summary',
        'DAT004_16': 'Not Imported',
        'DAT004_17': 'Error Rows',
        'DAT004_18': 'Stale asOf',
        'DAT004A_BUCKET': 'Bucket',
        'DAT004A_BUCKET_BREAKDOWN': 'Bucket breakdown',
        'DAT004A_M_INSIGHT': 'Mở  insight →',
        'DAT004A_S_D_NG': 'Số dòng',
        'DAT004A_TH_L_I': 'Thử lại',
        'DAT004A_T_NG': 'Tổng',
        'DAT004A_D_NG': 'dòng',
        'DAT004A_L_I_PUBLISH_B_V_HI_U': '🔴  lỗi — Publish bị vô hiệu',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** OpenItemRecord — single open AR or AP line */
export interface OpenItemDTO {
    openItemId: string
    loaiCongNo: 'AR' | 'AP'
    maKhachHang: string
    tenDoiTuong: string
    soTienConNo: number
    hanTra: string
    soNgayQuaHan: number
    bucket: 'CURRENT' | 'BUCKET_1_30' | 'BUCKET_31_60' | 'BUCKET_61_90' | 'BUCKET_90P'
    earTag: 'ON_TIME' | 'WARNING' | 'OVERDUE'
    nguonLoai: 'Invoice' | 'Manual' | 'Import'
}

/** BucketSummary — per-aggregate summary */
export interface BucketSummaryDTO {
    loaiCongNo: 'AR' | 'AP'
    bucket: string
    totalOutstanding: number
    itemCount: number
}

/** ARAPSummary — totals */
export interface ARAPSummaryDTO {
    loaiCongNo: 'AR' | 'AP'
    itemCount: number
    totalOutstanding: number
    bucketBreakdown: BucketSummaryDTO[]
}

/** Validation error */
export interface ARAPValidationErrorDTO {
    row: number
    field: string
    errorCode: string
    message: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-DAT004-001 to ALGO-DAT004-008
// ============================================================

export class ARAPService {

    /** ALGO-DAT004-001: getOpenItems */
    static getOpenItems(type: 'AR' | 'AP'): OpenItemDTO[] {
        if (type === 'AR') {
            return [
                {
                    openItemId: 'INV-001', loaiCongNo: 'AR',
                    maKhachHang: 'NPP-VNM', tenDoiTuong: 'NPP VinaMilk',
                    soTienConNo: 500_000_000, hanTra: '2026-05-31',
                    soNgayQuaHan: 0, bucket: 'CURRENT', earTag: 'ON_TIME',
                    nguonLoai: 'Invoice',
                },
                {
                    openItemId: 'INV-002', loaiCongNo: 'AR',
                    maKhachHang: 'NPP-FPT', tenDoiTuong: 'NPP FPT',
                    soTienConNo: 46_000_000, hanTra: '2026-05-15',
                    soNgayQuaHan: 46, bucket: 'BUCKET_31_60', earTag: 'OVERDUE',
                    nguonLoai: 'Import',
                },
                {
                    openItemId: 'INV-003', loaiCongNo: 'AR',
                    maKhachHang: 'NCC-123', tenDoiTuong: 'NCC Hà Anh',
                    soTienConNo: 800_000_000, hanTra: '2026-04-30',
                    soNgayQuaHan: 91, bucket: 'BUCKET_90P', earTag: 'OVERDUE',
                    nguonLoai: 'Import',
                },
                {
                    openItemId: 'INV-004', loaiCongNo: 'AR',
                    maKhachHang: 'NPP-VHM', tenDoiTuong: 'NPP VinHomes',
                    soTienConNo: 1_200_000_000, hanTra: '2026-06-15',
                    soNgayQuaHan: -15, bucket: 'CURRENT', earTag: 'ON_TIME',
                    nguonLoai: 'Invoice',
                },
                {
                    openItemId: 'INV-005', loaiCongNo: 'AR',
                    maKhachHang: 'NPP-HPG', tenDoiTuong: 'NPP Hòa Phát',
                    soTienConNo: 200_000_000, hanTra: '2026-05-15',
                    soNgayQuaHan: 22, bucket: 'BUCKET_1_30', earTag: 'WARNING',
                    nguonLoai: 'Manual',
                },
            ]
        }
        // AP
        return [
            {
                openItemId: 'BILL-001', loaiCongNo: 'AP',
                maKhachHang: 'NCC-A', tenDoiTuong: 'Cty TNHH A',
                soTienConNo: 350_000_000, hanTra: '2026-06-30',
                soNgayQuaHan: 0, bucket: 'CURRENT', earTag: 'ON_TIME',
                nguonLoai: 'Invoice',
            },
            {
                openItemId: 'BILL-002', loaiCongNo: 'AP',
                maKhachHang: 'NCC-B', tenDoiTuong: 'Cty CP B',
                soTienConNo: 75_000_000, hanTra: '2026-05-20',
                soNgayQuaHan: 35, bucket: 'BUCKET_31_60', earTag: 'OVERDUE',
                nguonLoai: 'Import',
            },
        ]
    }

    /** ALGO-DAT004-006: getSummaryByBucket */
    static getSummary(type: 'AR' | 'AP'): ARAPSummaryDTO {
        const items = this.getOpenItems(type)
        const buckets = new Map<string, {count: number; total: number}>()
        for (const item of items) {
            const cur = buckets.get(item.bucket) ?? {count: 0, total: 0}
            cur.count += 1
            cur.total += item.soTienConNo
            buckets.set(item.bucket, cur)
        }
        const breakdown: BucketSummaryDTO[] = []
        for (const [bucket, val] of buckets.entries()) {
            breakdown.push({loaiCongNo: type, bucket, itemCount: val.count, totalOutstanding: val.total})
        }
        return {
            loaiCongNo: type,
            itemCount: items.length,
            totalOutstanding: items.reduce((s, i) => s + i.soTienConNo, 0),
            bucketBreakdown: breakdown,
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'IMPORTING' | 'PREVIEWING' | 'PUBLISHING' | 'ERROR'
export type TabType = 'AR' | 'AP'

export const screenState = ref<ScreenState>('INITIAL')
export const activeTab = ref<TabType>('AR')
export const asOfDate = ref<string>('2026-06-30')

export const openItems = ref<OpenItemDTO[]>([])
export const summary = ref<ARAPSummaryDTO | null>(null)
export const validationErrors = ref<ARAPValidationErrorDTO[]>([])

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

export const hasErrors = computed((): boolean => validationErrors.value.length > 0)

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 200))
        openItems.value = ARAPService.getOpenItems(activeTab.value)
        summary.value = ARAPService.getSummary(activeTab.value)
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function setTab(tab: TabType) {
    activeTab.value = tab
    loadData()
}

export function importFile() {
    screenState.value = 'IMPORTING'
    setTimeout(() => {
        screenState.value = 'PREVIEWING'
    }, 800)
}

export function preview() {
    screenState.value = 'PREVIEWING'
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 600)
}

export function publishDraft() {
    if (hasErrors.value) return
    screenState.value = 'PUBLISHING'
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 800)
}

export function exportErrors() {
    // In production: trigger Excel download
    alert('Xuất lỗi dòng — ' + validationErrors.value.length + ' dòng')
}

export function retry() {
    loadData()
}

export function openAPARInsight() {
    // In production: navigate to APA-001 (AR) or APA-002 (AP)
    if (typeof window !== 'undefined') {
        if (activeTab.value === 'AR') {
            window.location.href = '/apa/001/a'
        } else {
            window.location.href = '/apa/002/a'
        }
    }
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatVND(amount: number): string {
    if (amount >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1) + ' tỷ'
    }
    if (amount >= 1_000_000) {
        return (amount / 1_000_000).toFixed(1) + ' triệu'
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function formatDate(iso: string): string {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric'})
}

export function bucketLabel(bucket: OpenItemDTO['bucket']): string {
    const map: Record<OpenItemDTO['bucket'], string> = {
        CURRENT: 'CURRENT',
        BUCKET_1_30: 'PD1_30',
        BUCKET_31_60: 'PD31_60',
        BUCKET_61_90: 'PD61_90',
        BUCKET_90P: 'PD90P',
    }
    return map[bucket]
}

export function earTagColor(tag: OpenItemDTO['earTag']): string {
    if (tag === 'OVERDUE') return 'red'
    if (tag === 'WARNING') return 'yellow'
    return 'green'
}

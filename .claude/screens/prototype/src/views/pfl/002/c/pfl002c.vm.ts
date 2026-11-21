/**
 * PFL-002.c — Positions Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/002/c/SPEC.md
 * DOMAIN: .claude/screens/PFL/002/c/domain/design.md
 *   - Bounded Context: Portfolio Management (BC-14)
 *   - Use cases: UC-PFL002C-001 (load positions) · UC-PFL002C-002 (summary) · UC-PFL002C-005 (price fetch)
 *   - ALGO: ALGO-PFL002C-001..005 (cost basis / avg cost / market value / unrealized gain)
 * ENTITY: .claude/screens/PFL/002/c/entity/design.md — Position entity + PositionSummaryVO
 *
 * Pattern: SDL-A rút gọn / T2 — List Table + Summary Bar
 * Zone: Z-CMD + Z-AUX + Z-WORK
 * State: INITIAL → LOADING → LOADED → SELECTED → SORTING → FILTERING → ERROR
 */

import {computed, reactive, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (36 keys, pattern PFL002C_{N}) per hard rule
// ============================================================
export const i18n = {
    vi: {
        'PFL002C_1': 'Vị thế',
        'PFL002C_10': 'SL',
        'PFL002C_100': 'Đã thêm mã chứng khoán',
        'PFL002C_101': 'Đã cập nhật mã chứng khoán',
        'PFL002C_102': 'Đã xóa mã chứng khoán',
        'PFL002C_103': 'Quay lại',
        'PFL002C_11': 'Giá mua TB',
        'PFL002C_12': 'Tổng vốn',
        'PFL002C_13': 'Giá hiện tại',
        'PFL002C_14': 'Giá trị',
        'PFL002C_15': 'Lãi/Lỗ',
        'PFL002C_16': '%',
        'PFL002C_17': 'Sửa',
        'PFL002C_18': 'Xóa',
        'PFL002C_19': 'Tổng hợp',
        'PFL002C_2': 'Thêm Vị thế',
        'PFL002C_20': 'Tổng giá trị',
        'PFL002C_21': 'Tổng giá mua',
        'PFL002C_22': 'Tổng Lãi/Lỗ',
        'PFL002C_23': '% tổng',
        'PFL002C_24': 'Số vị thế',
        'PFL002C_25': 'Chưa có vị thế nào',
        'PFL002C_26': 'Thêm vị thế',
        'PFL002C_27': 'Đã xảy ra lỗi khi tải. Thử lại?',
        'PFL002C_28': 'Đang tải...',
        'PFL002C_29': 'Đang cập nhật giá...',
        'PFL002C_3': 'Mã',
        'PFL002C_30': 'Hành động',
        'PFL002C_31': 'đ',
        'PFL002C_32': 'Thử lại',
        'PFL002C_33': 'Sửa vị thế',
        'PFL002C_34': 'Thêm mã',
        'PFL002C_35': 'Chi tiết vị thế',
        'PFL002C_36': 'Tìm kiếm và lọc vị thế',
        'PFL002C_37': 'Lọc theo lãi/lỗ',
        'PFL002C_38': 'Tổng quan KPI vị thế',
        'PFL002C_39': 'Chưa phân loại',
        'PFL002C_4': 'Sắp xếp',
        'PFL002C_40': 'Sắp xếp',
        'PFL002C_41': 'Tóm tắt vị thế',
        'PFL002C_42': 'Tìm kiếm theo mã chứng khoán',
        'PFL002C_43': 'Bảng danh sách vị thế',
        'PFL002C_44': 'Xóa mã',
        'PFL002C_45': 'Sửa mã',
        'PFL002C_46': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL002C_5': 'Tất cả',
        'PFL002C_54': 'Đóng',
        'PFL002C_55': 'Xuất CSV',
        'PFL002C_56': 'Thao tác hàng loạt',
        'PFL002C_6': 'Lãi',
        'PFL002C_7': 'Lỗ',
        'PFL002C_8': 'Mã',
        'PFL002C_81': 'Hủy',
        'PFL002C_82': 'Lưu',
        'PFL002C_9': 'Tên',
        'PFL002C_92': 'Xóa vị thế',
        'PFL002C_93': 'Bạn có chắc muốn xóa vị thế ',
        'PFL002C_94': ' không?',
        'PFL002C_95': 'Hành động này không thể hoàn tác.',
        'PFL002C_96': 'Vui lòng chọn một vị thế trong bảng.',
        'PFL002C_97': 'Đã cập nhật vị thế',
        'PFL002C_98': 'Đã thêm vị thế',
        'PFL002C_99': 'Đã xóa vị thế'
    },
    en: {
        'PFL002C_1': 'Positions',
        'PFL002C_10': 'Qty',
        'PFL002C_100': 'Symbol added',
        'PFL002C_101': 'Symbol updated',
        'PFL002C_102': 'Symbol deleted',
        'PFL002C_103': 'Back',
        'PFL002C_11': 'Avg Cost',
        'PFL002C_12': 'Cost Basis',
        'PFL002C_13': 'Current Price',
        'PFL002C_14': 'Market Value',
        'PFL002C_15': 'Gain/Loss',
        'PFL002C_16': '%',
        'PFL002C_17': 'Edit',
        'PFL002C_18': 'Delete',
        'PFL002C_19': 'Summary',
        'PFL002C_2': 'Add Position',
        'PFL002C_20': 'Total Market Value',
        'PFL002C_21': 'Total Cost Basis',
        'PFL002C_22': 'Total Gain/Loss',
        'PFL002C_23': 'Total %',
        'PFL002C_24': 'Positions',
        'PFL002C_25': 'No positions yet',
        'PFL002C_26': 'Add position',
        'PFL002C_27': 'Failed to load. Retry?',
        'PFL002C_28': 'Loading...',
        'PFL002C_29': 'Updating prices...',
        'PFL002C_3': 'Symbol',
        'PFL002C_30': 'Action',
        'PFL002C_31': 'VND',
        'PFL002C_32': 'Retry',
        'PFL002C_33': 'Edit Position',
        'PFL002C_34': 'Add Symbol',
        'PFL002C_35': 'Position Detail',
        'PFL002C_36': 'Search and Filter Positions',
        'PFL002C_37': 'Filter by Gain/Loss',
        'PFL002C_38': 'Positions KPI Overview',
        'PFL002C_39': 'Unclassified',
        'PFL002C_4': 'Sort',
        'PFL002C_40': 'Sort',
        'PFL002C_41': 'Positions Summary',
        'PFL002C_42': 'Search by Symbol',
        'PFL002C_43': 'Positions Table',
        'PFL002C_44': 'Delete Symbol',
        'PFL002C_45': 'Edit Symbol',
        'PFL002C_46': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL002C_5': 'All',
        'PFL002C_54': 'Close',
        'PFL002C_55': 'Export CSV',
        'PFL002C_56': 'Bulk Action',
        'PFL002C_6': 'Gain',
        'PFL002C_7': 'Loss',
        'PFL002C_8': 'Symbol',
        'PFL002C_81': 'Cancel',
        'PFL002C_82': 'Save',
        'PFL002C_9': 'Name',
        'PFL002C_92': 'Delete Position',
        'PFL002C_93': 'Are you sure you want to delete position ',
        'PFL002C_94': '?',
        'PFL002C_95': 'This action cannot be undone.',
        'PFL002C_96': 'Please select a position from the table.',
        'PFL002C_97': 'Position updated',
        'PFL002C_98': 'Position added',
        'PFL002C_99': 'Position deleted'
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

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SELECTED' | 'SORTING' | 'FILTERING' | 'ERROR'
export type GainFilter = 'ALL' | 'GAIN' | 'LOSS'
export type SortBy = 'SYMBOL' | 'GAIN' | 'GAIN_PCT' | 'VALUE'

/** PositionDTO — per SPEC §7.2 */
export interface PositionDTO {
    id: string
    securityId: string
    securitySymbol: string
    securityName: string
    quantity: number
    averageCost: number
    costBasis: number
    currentPrice: number
    marketValue: number
    unrealizedGain: number
    unrealizedGainPct: number
    sector?: string
}

/** PositionSummaryVO — per SPEC §7.3 */
export interface PositionSummaryVO {
    totalMarketValue: number
    totalCostBasis: number
    totalUnrealizedGain: number
    totalUnrealizedGainPct: number
    positionCount: number
    currency: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-PFL002C-001/002/005
// ============================================================

export class PositionService {

    /**
     * UC-PFL002C-001: listPositions
     */
    static listPositions(_portfolioId: string): PositionDTO[] {
        return [
            {
                id: 'pos-001', securityId: 'sec-vnm', securitySymbol: 'VNM', securityName: 'Vinamilk',
                quantity: 100, averageCost: 80_000, costBasis: 8_000_000, currentPrice: 85_000,
                marketValue: 8_500_000, unrealizedGain: 500_000, unrealizedGainPct: 6.25
            },
            {
                id: 'pos-002', securityId: 'sec-fpt', securitySymbol: 'FPT', securityName: 'FPT Corp',
                quantity: 50, averageCost: 95_000, costBasis: 4_750_000, currentPrice: 92_000,
                marketValue: 4_600_000, unrealizedGain: -150_000, unrealizedGainPct: -3.16
            },
            {
                id: 'pos-003', securityId: 'sec-vic', securitySymbol: 'VIC', securityName: 'Vingroup',
                quantity: 200, averageCost: 45_000, costBasis: 9_000_000, currentPrice: 48_000,
                marketValue: 9_600_000, unrealizedGain: 600_000, unrealizedGainPct: 6.67
            },
            {
                id: 'pos-004', securityId: 'sec-mwg', securitySymbol: 'MWG', securityName: 'Mobile World',
                quantity: 80, averageCost: 55_000, costBasis: 4_400_000, currentPrice: 52_000,
                marketValue: 4_160_000, unrealizedGain: -240_000, unrealizedGainPct: -5.45
            }
        ]
    }

    /**
     * UC-PFL002C-002: getPositionSummary
     */
    static getPositionSummary(positions: PositionDTO[]): PositionSummaryVO {
        const totalMarketValue = positions.reduce((s, p) => s + p.marketValue, 0)
        const totalCostBasis = positions.reduce((s, p) => s + p.costBasis, 0)
        const totalUnrealizedGain = totalMarketValue - totalCostBasis
        const totalUnrealizedGainPct = totalCostBasis > 0 ? (totalUnrealizedGain / totalCostBasis) * 100 : 0
        return {
            totalMarketValue,
            totalCostBasis,
            totalUnrealizedGain,
            totalUnrealizedGainPct,
            positionCount: positions.length,
            currency: 'VND'
        }
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const positions = ref<PositionDTO[]>([])
const summary = ref<PositionSummaryVO | null>(null)
const filterSymbol = ref('')
const filterGain = ref<GainFilter>('ALL')
const sortBy = ref<SortBy>('SYMBOL')
const sortAsc = ref(true)
const selectedPositionId = ref<string | null>(null)
const errorMessage = ref('')

// Interactive action state (replace empty handlers)
const addPositionModalOpen = ref(false)
const editPositionModalOpen = ref(false)
const deleteConfirmOpen = ref(false)
const positionToDelete = ref<PositionDTO | null>(null)
const editingPosition = ref<PositionDTO | null>(null)

// Symbol action state (thêm/sửa/xóa mã chứng khoán)
const addSymbolModalOpen = ref(false)
const editSymbolModalOpen = ref(false)
const deleteSymbolConfirmOpen = ref(false)
const symbolToDelete = ref<PositionDTO | null>(null)
const editingSymbol = ref<PositionDTO | null>(null)
const symbolEditForm = reactive<Partial<PositionDTO>>({})
const editForm = reactive<Partial<PositionDTO>>({})
const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const filteredPositions = computed(() => {
    let list = [...positions.value]
    if (filterSymbol.value.trim()) {
        const q = filterSymbol.value.trim().toUpperCase()
        list = list.filter(p => p.securitySymbol.includes(q))
    }
    if (filterGain.value === 'GAIN') {
        list = list.filter(p => p.unrealizedGain > 0)
    } else if (filterGain.value === 'LOSS') {
        list = list.filter(p => p.unrealizedGain < 0)
    }
    return list
})

const sortedPositions = computed(() => {
    const list = [...filteredPositions.value]
    const dir = sortAsc.value ? 1 : -1
    list.sort((a, b) => {
        switch (sortBy.value) {
            case 'SYMBOL':
                return dir * a.securitySymbol.localeCompare(b.securitySymbol)
            case 'GAIN':
                return dir * (a.unrealizedGain - b.unrealizedGain)
            case 'GAIN_PCT':
                return dir * (a.unrealizedGainPct - b.unrealizedGainPct)
            case 'VALUE':
                return dir * (a.marketValue - b.marketValue)
        }
    })
    return list
})

const selectedCount = computed(() => selectedPositionId.value ? 1 : 0)

function gainColorClass(value: number): string {
    if (value > 0) return 'gain--positive'
    if (value < 0) return 'gain--negative'
    return 'gain--neutral'
}

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData(portfolioId: string) {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = PositionService.listPositions(portfolioId)
        positions.value = data
        summary.value = PositionService.getPositionSummary(data)
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('PFL002C_27')
    }
}

function applyFilter() {
    screenState.value = 'FILTERING'
    // refilter is reactive; flip back to LOADED
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 0)
}

function setSort(by: SortBy) {
    if (sortBy.value === by) {
        sortAsc.value = !sortAsc.value
    } else {
        sortBy.value = by
        sortAsc.value = true
    }
    screenState.value = 'SORTING'
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 0)
}

function selectPosition(id: string) {
    selectedPositionId.value = selectedPositionId.value === id ? null : id
    screenState.value = selectedPositionId.value ? 'SELECTED' : 'LOADED'
}

function editPosition(id: string) {
    const pos = positions.value.find(p => p.id === id)
    if (!pos) return
    editingPosition.value = pos
    editForm.securitySymbol = pos.securitySymbol
    editForm.securityName = pos.securityName
    editForm.quantity = pos.quantity
    editForm.averageCost = pos.averageCost
    editForm.currentPrice = pos.currentPrice
    editForm.sector = pos.sector
    editPositionModalOpen.value = true
}

function closeEditPosition() {
    editPositionModalOpen.value = false
    editingPosition.value = null
    editForm.securitySymbol = ''
    editForm.securityName = ''
    editForm.quantity = 0
    editForm.averageCost = 0
    editForm.currentPrice = 0
    editForm.sector = ''
}

function saveEditPosition() {
    if (!editingPosition.value) return
    const idx = positions.value.findIndex(p => p.id === editingPosition.value!.id)
    if (idx === -1) return
    positions.value[idx] = {
        ...positions.value[idx],
        securitySymbol: (editForm.securitySymbol || '').toUpperCase(),
        securityName: editForm.securityName || '',
        quantity: editForm.quantity ?? 0,
        averageCost: editForm.averageCost ?? 0,
        currentPrice: editForm.currentPrice ?? 0,
        marketValue: (editForm.quantity ?? 0) * (editForm.currentPrice ?? 0),
        sector: editForm.sector || ''
    }
    closeEditPosition()
    showToast('Đã cập nhật vị thế', 'success')
}

function deletePosition(id: string) {
    const pos = positions.value.find(p => p.id === id)
    positionToDelete.value = pos || null
    deleteConfirmOpen.value = true
}

function closeDeleteConfirm() {
    deleteConfirmOpen.value = false
    positionToDelete.value = null
}

function confirmDeletePosition() {
    if (positionToDelete.value) {
        positions.value = positions.value.filter(p => p.id !== positionToDelete.value!.id)
        showToast('Đã xóa vị thế ' + positionToDelete.value!.securitySymbol, 'success')
    }
    closeDeleteConfirm()
}

function addSymbol() {
    addSymbolModalOpen.value = true
}

function closeAddSymbolModal() {
    addSymbolModalOpen.value = false
    symbolEditForm.securitySymbol = ''
    symbolEditForm.securityName = ''
    symbolEditForm.quantity = 0
    symbolEditForm.averageCost = 0
    symbolEditForm.currentPrice = 0
    symbolEditForm.sector = ''
}

function saveAddSymbol() {
    const sym = symbolEditForm.securitySymbol ?? ''
    const nm = symbolEditForm.securityName ?? ''
    const qty = symbolEditForm.quantity ?? 0
    const avgC = symbolEditForm.averageCost ?? 0
    const currP = symbolEditForm.currentPrice ?? 0

    if (!sym?.trim() || !nm?.trim() || qty <= 0) {
        showToast('Dữ liệu mã chứng khoán không hợp lệ', 'error')
        return
    }
    const pos: PositionDTO = {
        id: 'pos-new-' + Date.now(),
        securityId: 'sec-new',
        securitySymbol: sym.trim().toUpperCase(),
        securityName: nm.trim(),
        quantity: qty,
        averageCost: avgC,
        costBasis: qty * avgC,
        currentPrice: currP,
        marketValue: qty * currP,
        unrealizedGain: 0,
        unrealizedGainPct: 0,
        sector: symbolEditForm.sector || ''
    }
    positions.value = [...positions.value, pos]
    closeAddSymbolModal()
    showToast(t('PFL002C_100'), 'success')
}

function editSymbol(id: string) {
    const pos = positions.value.find(p => p.id === id)
    if (!pos) return
    editingSymbol.value = pos
    symbolEditForm.securitySymbol = pos.securitySymbol
    symbolEditForm.securityName = pos.securityName
    symbolEditForm.quantity = pos.quantity
    symbolEditForm.averageCost = pos.averageCost
    symbolEditForm.currentPrice = pos.currentPrice
    symbolEditForm.sector = pos.sector
    editSymbolModalOpen.value = true
}

function closeEditSymbolModal() {
    editSymbolModalOpen.value = false
    editingSymbol.value = null
    symbolEditForm.securitySymbol = ''
    symbolEditForm.securityName = ''
    symbolEditForm.quantity = 0
    symbolEditForm.averageCost = 0
    symbolEditForm.currentPrice = 0
    symbolEditForm.sector = ''
}

function saveEditSymbol() {
    if (!editingSymbol.value) return
    const idx = positions.value.findIndex(p => p.id === editingSymbol.value!.id)
    if (idx === -1) return
    positions.value[idx] = {
        ...positions.value[idx],
        securitySymbol: (symbolEditForm.securitySymbol || '').toUpperCase(),
        securityName: symbolEditForm.securityName || '',
        quantity: symbolEditForm.quantity ?? 0,
        averageCost: symbolEditForm.averageCost ?? 0,
        currentPrice: symbolEditForm.currentPrice ?? 0,
        marketValue: (symbolEditForm.quantity ?? 0) * (symbolEditForm.currentPrice ?? 0),
        sector: symbolEditForm.sector || ''
    }
    closeEditSymbolModal()
    showToast(t('PFL002C_101'), 'success')
}

function deleteSymbol(id: string) {
    const pos = positions.value.find(p => p.id === id)
    symbolToDelete.value = pos || null
    deleteSymbolConfirmOpen.value = true
}

function closeDeleteSymbolConfirm() {
    deleteSymbolConfirmOpen.value = false
    symbolToDelete.value = null
}

function confirmDeleteSymbol() {
    if (symbolToDelete.value) {
        positions.value = positions.value.filter(p => p.id !== symbolToDelete.value!.id)
        showToast(t('PFL002C_102'), 'success')
    }
    closeDeleteSymbolConfirm()
}

function addPosition() {
    addPositionModalOpen.value = true
}

function closeAddPositionModal() {
    addPositionModalOpen.value = false
}

function saveAddPosition(symbol?: string, name?: string, quantity?: number, avgCost?: number, currentPrice?: number, sector?: string) {
    // If called without arguments, read from reactive editForm
    const sym = symbol ?? editForm.securitySymbol
    const nm = name ?? editForm.securityName
    const qty = quantity ?? editForm.quantity
    const avgC = avgCost ?? editForm.averageCost
    const currP = currentPrice ?? editForm.currentPrice
    const sec = sector ?? editForm.sector
    
    if (!sym?.trim() || !nm?.trim() || (qty ?? 0) <= 0) {
        showToast('Dữ liệu vị thế không hợp lệ', 'error')
        return
    }
    const pos: PositionDTO = {
        id: 'pos-new-' + Date.now(),
        securityId: 'sec-new',
        securitySymbol: sym.trim().toUpperCase(),
        securityName: nm.trim(),
        quantity: qty ?? 0,
        averageCost: avgC ?? 0,
        costBasis: (qty ?? 0) * (avgC ?? 0),
        currentPrice: currP ?? 0,
        marketValue: (qty ?? 0) * (currP ?? 0),
        unrealizedGain: 0,
        unrealizedGainPct: 0,
        sector: sec || ''
    }
    positions.value = [...positions.value, pos]
    closeAddPositionModal()
    showToast('Đã thêm vị thế', 'success')
}

function retry() {
    if (positions.value.length === 0) {
        loadData('pf-001')
    } else {
        screenState.value = 'LOADED'
    }
}

function exportToCSV() {
    const data = sortedPositions.value.length ? sortedPositions.value : positions.value
    if (!data.length) {
        showToast('Không có dữ liệu để xuất.', 'error')
        return
    }
    const headers = [
        'Mã', 'Tên', 'Ngành', 'SL', 'Giá mua TB', 'Tổng vốn',
        'Giá hiện tại', 'Giá trị', 'Lãi/Lỗ', 'Lãi/Lỗ %'
    ]
    const rows = data.map(p => [
        p.securitySymbol,
        p.securityName,
        p.sector || '',
        p.quantity,
        p.averageCost,
        p.costBasis,
        p.currentPrice,
        p.marketValue,
        p.unrealizedGain,
        p.unrealizedGainPct
    ])
    const csvContent = [
        headers.join(','),
        ...rows.map(r => r.map(v => (typeof v === 'string' && v.includes(',')) ? `"${v}"` : v).join(','))
    ].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `vi-the-${new Date().toISOString().slice(0, 10)}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast('Đã xuất danh sách vị thế ra file CSV.', 'success')
}

function formatVND(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value) + ' ' + t('PFL002C_31')
}

function formatPct(value: number): string {
    const sign = value > 0 ? '+' : ''
    return sign + value.toFixed(2) + '%'
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    positions,
    summary,
    filterSymbol,
    filterGain,
    sortBy,
    sortAsc,
    selectedPositionId,
    selectedCount,
    errorMessage,
    filteredPositions,
    sortedPositions,
    gainColorClass,
    loadData,
    applyFilter,
    setSort,
    selectPosition,
    editPosition,
    deletePosition,
    retry,
    addPosition,
    showToast,
    addPositionModalOpen,
    editPositionModalOpen,
    deleteConfirmOpen,
    positionToDelete,
    editingPosition,
    editForm,
    toast,
    closeEditPosition,
    saveEditPosition,
    closeDeleteConfirm,
    confirmDeletePosition,
    closeAddPositionModal,
    saveAddPosition,
    formatVND,
    formatPct,
    exportToCSV,
    // Symbol actions (thêm/sửa/xóa mã chứng khoán)
    addSymbol,
    editSymbol,
    deleteSymbol,
    addSymbolModalOpen,
    editSymbolModalOpen,
    deleteSymbolConfirmOpen,
    symbolToDelete,
    editingSymbol,
    symbolEditForm,
    closeAddSymbolModal,
    saveAddSymbol,
    closeEditSymbolModal,
    saveEditSymbol,
    closeDeleteSymbolConfirm,
    confirmDeleteSymbol
}

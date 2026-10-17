import {currentLang} from '@/composables/useLanguage'

/**
 * DAT-104A — Lịch sử Dữ liệu Xác thực (Historical Data Validation)
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/DAT/104/a/SPEC.md
 * Pattern: SDL-G / R-fin-S-02 (Validation Form with Table)
 * State machine: INITIAL → LOADING → LOADED → PROCESSING → ERROR → COMPLETED
 */
import {computed, ref} from 'vue'

// ============================================================
// I18N — Keys match SPEC §13 exactly (DAT104_1 .. DAT104_40)
// ============================================================
export const i18n = {
    vi: {
        'DAT104_1': 'Lịch sử Dữ liệu Xác thực',
        'DAT104_2': 'Quay lại',
        'DAT104_3': 'Lọc',
        'DAT104_4': 'Xuất Excel',
        'DAT104_5': 'Chọn tất cả',
        'DAT104_6': 'Bỏ lọc chọn',
        'DAT104_7': 'Sửa',
        'DAT104_8': 'Chấp nhận',
        'DAT104_9': 'Sửa giá trị',
        'DAT104_10': 'Từ chối',
        'DAT104_11': 'Áp dụng quy tắc',
        'DAT104_12': 'Chấp nhận tất cả',
        'DAT104_13': 'Sửa tất cả',
        'DAT104_14': 'Bỏ tất cả',
        'DAT104_15': 'Mã lỗi',
        'DAT104_16': 'Hệ thống nguồn',
        'DAT104_17': 'Loại dữ liệu',
        'DAT104_18': 'Mô tả lỗi',
        'DAT104_19': 'Giá trị gây ra lỗi',
        'DAT104_20': 'Gợi ý sửa',
        'DAT104_21': 'Mã bản ghi',
        'DAT104_22': 'Dữ liệu bản ghi',
        'DAT104_23': 'Hành động đã xử lý',
        'DAT104_24': 'Giá trị đã sửa',
        'DAT104_25': 'Người xử lý',
        'DAT104_26': 'Thời gian xử lý',
        'DAT104_27': 'Tổng số lỗi',
        'DAT104_28': 'Lỗi nghiêm trọng',
        'DAT104_29': 'Lỗi warnings',
        'DAT104_30': 'Tổng số dòng',
        'DAT104_31': 'Đông hợp lệ',
        'DAT104_32': 'Đông lỗi',
        'DAT104_33': 'Thống kê xác thực',
        'DAT104_34': 'Bảng lỗi',
        'DAT104_35': 'STT',
        'DAT104_36': 'Mã lỗi',
        'DAT104_37': 'Hệ thống nguồn',
        'DAT104_38': 'Loại dữ liệu',
        'DAT104_39': 'Mô tả lỗi',
        'DAT104_40': 'Giá trị gây ra lỗi',
        'DAT104_41': 'Đang tải...',
        'DAT104_42': 'Tất cả',
        'DAT104_43': 'Không có lỗi xác thực.',
        'DAT104_44': 'Nhập giá trị mới',
        'DAT104_45': 'Tất cả lỗi xác thực đã được xử lý.',
        'DAT104_46': 'Không có lỗi xác thực trong lần nạp này.',
    },
    en: {
        'DAT104_1': 'Historical Data Validation',
        'DAT104_2': 'Back',
        'DAT104_3': 'Filter',
        'DAT104_4': 'Export Excel',
        'DAT104_5': 'Select All',
        'DAT104_6': 'Clear Selection',
        'DAT104_7': 'Edit',
        'DAT104_8': 'Accept',
        'DAT104_9': 'Correct Value',
        'DAT104_10': 'Skip',
        'DAT104_11': 'Apply Rule',
        'DAT104_12': 'Accept All',
        'DAT104_13': 'Correct All',
        'DAT104_14': 'Skip All',
        'DAT104_15': 'Error Code',
        'DAT104_16': 'Source System',
        'DAT104_17': 'Data Type',
        'DAT104_18': 'Error Description',
        'DAT104_19': 'Invalid Value',
        'DAT104_20': 'Suggested Correction',
        'DAT104_21': 'Record ID',
        'DAT104_22': 'Record Data',
        'DAT104_23': 'Action Taken',
        'DAT104_24': 'Corrected Value',
        'DAT104_25': 'Processed By',
        'DAT104_26': 'Processed At',
        'DAT104_27': 'Total Errors',
        'DAT104_28': 'Severe Errors',
        'DAT104_29': 'Warnings',
        'DAT104_30': 'Total Records',
        'DAT104_31': 'Valid Records',
        'DAT104_32': 'Invalid Records',
        'DAT104_33': 'Validation Summary',
        'DAT104_34': 'Error List Table',
        'DAT104_35': 'STT',
        'DAT104_36': 'Error Code',
        'DAT104_37': 'Source System',
        'DAT104_38': 'Data Type',
        'DAT104_39': 'Error Description',
        'DAT104_40': 'Invalid Value',
        'DAT104_41': 'Loading...',
        'DAT104_42': 'All',
        'DAT104_43': 'No validation errors.',
        'DAT104_44': 'Enter new value',
        'DAT104_45': 'All validation errors have been processed.',
        'DAT104_46': 'No validation errors in this load run.',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// Types (trace to SPEC §7 DTOs)
// ============================================================
export type SourceSystem = 'BCTCInternal' | 'BankFeed' | 'ARAPInternal' | 'ExcelImport' | 'ApiPartner'
export type DataType = 'TRANSACTION' | 'POSITION' | 'ORDER' | 'ACCOUNT' | 'METRIC' | 'REFERENCE'
export type ValidationSeverity = 'ERROR' | 'WARNING' | 'INFO'
export type ValidationAction = 'ACCEPTED' | 'CORRECTED' | 'SKIPPED' | 'RULE_APPLIED'

export interface HistoricalValue {
    amount: number
    currency: string
    unit: string
}

export interface ValidationErrorDTO {
    id: string
    validationRuleId: string
    sourceSystem: SourceSystem
    dataType: DataType
    errorDescription: string
    invalidValue: HistoricalValue
    suggestedCorrection?: HistoricalValue
    recordId: string
    recordData: any
    severity: ValidationSeverity
}

export interface ValidationErrorWithAction extends ValidationErrorDTO {
    selected: boolean
    actionTaken?: ValidationAction
    correctedValue?: HistoricalValue
    processedBy?: string
    processedAt?: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'PROCESSING' | 'ERROR' | 'COMPLETED'

// ============================================================
// State
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const errors = ref<ValidationErrorWithAction[]>([])
export const selectedErrors = ref<string[]>([])
export const loading = ref(false)
export const errorMessage = ref<string | null>(null)
export const processingErrorId = ref<string | null>(null)
export const detailError = ref<ValidationErrorWithAction | null>(null)
export const correctionValue = ref<string>('')

export const filterSource = ref<SourceSystem | 'ALL'>('ALL')
export const filterType = ref<DataType | 'ALL'>('ALL')
export const filterSeverity = ref<ValidationSeverity | 'ALL'>('ALL')

export const SOURCE_OPTIONS: SourceSystem[] = ['BCTCInternal', 'BankFeed', 'ARAPInternal', 'ExcelImport', 'ApiPartner']
export const TYPE_OPTIONS: DataType[] = ['TRANSACTION', 'POSITION', 'ORDER', 'ACCOUNT', 'METRIC', 'REFERENCE']
export const SEVERITY_OPTIONS: ValidationSeverity[] = ['ERROR', 'WARNING', 'INFO']

// ============================================================
// Computed
// ============================================================
export const filteredErrors = computed(() => {
    let result = errors.value
    if (filterSource.value !== 'ALL') result = result.filter(e => e.sourceSystem === filterSource.value)
    if (filterType.value !== 'ALL') result = result.filter(e => e.dataType === filterType.value)
    if (filterSeverity.value !== 'ALL') result = result.filter(e => e.severity === filterSeverity.value)
    return result
})

export const totalErrors = computed(() => errors.value.filter(e => e.severity === 'ERROR').length)
export const totalWarnings = computed(() => errors.value.filter(e => e.severity === 'WARNING').length)
export const totalInfos = computed(() => errors.value.filter(e => e.severity === 'INFO').length)
export const totalRecords = computed(() => errors.value.length)
export const validRecords = computed(() => errors.value.filter(e => e.actionTaken === 'ACCEPTED' || e.actionTaken === 'CORRECTED' || e.actionTaken === 'RULE_APPLIED').length)
export const invalidRecords = computed(() => errors.value.filter(e => !e.actionTaken).length)
export const allSelected = computed(() => selectedErrors.value.length > 0 && selectedErrors.value.length === filteredErrors.value.length && filteredErrors.value.length > 0)

export const isEmptyState = computed(() => (screenState.value as string) === 'EMPTY' || (screenState.value === 'LOADED' && errors.value.length === 0))

// ============================================================
// Data loading (mock SSOT — replace with API per SPEC §7)
// ============================================================
const MOCK_ERRORS: ValidationErrorDTO[] = [
    {
        id: 'VAL-001',
        validationRuleId: 'AMOUNT_NEGATIVE',
        sourceSystem: 'BCTCInternal',
        dataType: 'TRANSACTION',
        errorDescription: 'Số tiền trong giao dịch không thể là số âm',
        invalidValue: {amount: -500000, currency: 'VND', unit: 'Tỷ'},
        suggestedCorrection: {amount: 500000, currency: 'VND', unit: 'Tỷ'},
        recordId: 'REC-001234',
        recordData: {ngay: '01/07/2026', moTa: 'GD VCB 001234', soTien: -500000, tkNo: '111', tkCo: '222'},
        severity: 'ERROR',
    },
    {
        id: 'VAL-002',
        validationRuleId: 'INVALID_SECURITY_CODE',
        sourceSystem: 'BankFeed',
        dataType: 'POSITION',
        errorDescription: 'Mã chứng khoán không hợp lệ',
        invalidValue: {amount: 0, currency: 'VND', unit: ''},
        suggestedCorrection: undefined,
        recordId: 'REC-001235',
        recordData: {maCK: 'XYZ', soLuong: 1000, gia: 50000},
        severity: 'ERROR',
    },
    {
        id: 'VAL-003',
        validationRuleId: 'REQUIRED_FIELD_NULL',
        sourceSystem: 'ExcelImport',
        dataType: 'METRIC',
        errorDescription: 'Giá trị bắt buộc bị null',
        invalidValue: {amount: 0, currency: 'VND', unit: ''},
        suggestedCorrection: undefined,
        recordId: 'REC-001236',
        recordData: {chiTieu: 'ROE', ky: 'Q3-2026', giaTri: null},
        severity: 'WARNING',
    },
    {
        id: 'VAL-004',
        validationRuleId: 'AMOUNT_EXCEEDS_LIMIT',
        sourceSystem: 'BCTCInternal',
        dataType: 'TRANSACTION',
        errorDescription: 'Số tiền vượt quá giới hạn cho phép',
        invalidValue: {amount: 5000000000, currency: 'VND', unit: 'Tỷ'},
        suggestedCorrection: {amount: 1000000000, currency: 'VND', unit: 'Tỷ'},
        recordId: 'REC-001237',
        recordData: {ngay: '02/07/2026', moTa: 'GD ACB 55678', soTien: 5000000000},
        severity: 'ERROR',
    },
]

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    selectedErrors.value = []
    detailError.value = null

    try {
        await new Promise(r => setTimeout(r, 500))
        errors.value = MOCK_ERRORS.map(e => ({...e, selected: false}))
        screenState.value = errors.value.length === 0 ? 'LOADED' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể lấy dữ liệu lỗi xác thực.'
    } finally {
        loading.value = false
    }
}

export function toggleSelect(errorId: string) {
    const idx = selectedErrors.value.indexOf(errorId)
    if (idx === -1) selectedErrors.value.push(errorId)
    else selectedErrors.value.splice(idx, 1)
}

export function toggleSelectAll() {
    if (allSelected.value) {
        selectedErrors.value = []
    } else {
        selectedErrors.value = filteredErrors.value.map(e => e.id)
    }
}

export function clearSelection() {
    selectedErrors.value = []
}

export function openDetail(error: ValidationErrorWithAction) {
    detailError.value = {...error}
}

export function closeDetail() {
    detailError.value = null
    correctionValue.value = ''
}

// ============================================================
// Actions per SPEC §6 (UC-DAT-010)
// ============================================================

export async function acceptError(error: ValidationErrorWithAction) {
    processingErrorId.value = error.id
    try {
        await new Promise(r => setTimeout(r, 400))
        const e = errors.value.find(x => x.id === error.id)
        if (e) {
            e.actionTaken = 'ACCEPTED'
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
        screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể chấp nhận giá trị.'
    } finally {
        processingErrorId.value = null
    }
}

export async function correctError(error: ValidationErrorWithAction) {
    if (!correctionValue.value) return
    processingErrorId.value = error.id
    try {
        await new Promise(r => setTimeout(r, 400))
        const e = errors.value.find(x => x.id === error.id)
        if (e) {
            e.actionTaken = 'CORRECTED'
            e.correctedValue = {amount: Number(correctionValue.value), currency: e.invalidValue.currency, unit: e.invalidValue.unit}
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
        correctionValue.value = ''
        screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể sửa giá trị.'
    } finally {
        processingErrorId.value = null
    }
}

export async function skipError(error: ValidationErrorWithAction) {
    processingErrorId.value = error.id
    try {
        await new Promise(r => setTimeout(r, 400))
        const e = errors.value.find(x => x.id === error.id)
        if (e) {
            e.actionTaken = 'SKIPPED'
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
        screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể bỏ qua dòng này.'
    } finally {
        processingErrorId.value = null
    }
}

export async function applyRule(error: ValidationErrorWithAction) {
    processingErrorId.value = error.id
    try {
        await new Promise(r => setTimeout(r, 400))
        const e = errors.value.find(x => x.id === error.id)
        if (e && e.suggestedCorrection) {
            e.actionTaken = 'RULE_APPLIED'
            e.correctedValue = e.suggestedCorrection
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
        screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể áp dụng quy tắc.'
    } finally {
        processingErrorId.value = null
    }
}

// Bulk actions
export async function bulkAccept() {
    const ids = selectedErrors.value.length > 0 ? selectedErrors.value : filteredErrors.value.map(e => e.id)
    for (const id of ids) {
        const e = errors.value.find(x => x.id === id)
        if (e) {
            e.actionTaken = 'ACCEPTED'
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
    }
    selectedErrors.value = []
    screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
}

export async function bulkCorrect() {
    if (!correctionValue.value) return
    const ids = selectedErrors.value.length > 0 ? selectedErrors.value : filteredErrors.value.map(e => e.id)
    for (const id of ids) {
        const e = errors.value.find(x => x.id === id)
        if (e) {
            e.actionTaken = 'CORRECTED'
            e.correctedValue = {amount: Number(correctionValue.value), currency: e.invalidValue.currency, unit: e.invalidValue.unit}
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
    }
    selectedErrors.value = []
    correctionValue.value = ''
    screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
}

export async function bulkSkip() {
    const ids = selectedErrors.value.length > 0 ? selectedErrors.value : filteredErrors.value.map(e => e.id)
    for (const id of ids) {
        const e = errors.value.find(x => x.id === id)
        if (e) {
            e.actionTaken = 'SKIPPED'
            e.processedBy = 'current_user'
            e.processedAt = new Date().toISOString()
        }
    }
    selectedErrors.value = []
    screenState.value = allProcessed() ? 'COMPLETED' : 'LOADED'
}

export function exportExcel() {
    // Per SPEC: export error list to Excel
    const data = filteredErrors.value.map(e => ({
        'Mã lỗi': e.validationRuleId,
        'Hệ thống nguồn': e.sourceSystem,
        'Loại dữ liệu': e.dataType,
        'Mô tả lỗi': e.errorDescription,
        'Giá trị gây lỗi': e.invalidValue.amount,
        'Mã bản ghi': e.recordId,
    }))
    const csv = [Object.keys(data[0] || {}).join(','), ...data.map(row => Object.values(row).join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'dat104_validation_errors.csv'
    a.click()
    URL.revokeObjectURL(url)
}

export function retry() {
    loadData()
}

export function refreshData() {
    loadData()
}

export function back() {
    // Navigate back to parent DAT-006
    window.dispatchEvent(new CustomEvent('navigate-back', {detail: {target: 'DAT006A'}}))
}

function allProcessed(): boolean {
    return errors.value.every(e => e.actionTaken !== undefined)
}

export function formatSeverityLabel(sev: ValidationSeverity): string {
    const m: Record<ValidationSeverity, string> = {ERROR: 'Lỗi nghiêm trọng', WARNING: 'Cảnh báo', INFO: 'Thông tin'}
    return m[sev]
}

export function formatSeverityClass(sev: ValidationSeverity): string {
    return 'sev--' + sev.toLowerCase()
}

export function formatSourceLabel(src: SourceSystem): string {
    const m: Record<SourceSystem, string> = {
        BCTCInternal: 'BCTC nội bộ',
        BankFeed: 'Open Banking',
        ARAPInternal: 'AR/AP nội bộ',
        ExcelImport: 'Excel bulk',
        ApiPartner: 'API đối tác',
    }
    return m[src]
}

export function formatTypeLabel(t: DataType): string {
    const m: Record<DataType, string> = {
        TRANSACTION: 'Giao dịch',
        POSITION: 'Vị thế',
        ORDER: 'Đơn hàng',
        ACCOUNT: 'Tài khoản',
        METRIC: 'Chỉ tiêu',
        REFERENCE: 'Dữ liệu tham chiếu',
    }
    return m[t]
}

export function formatActionLabel(a?: ValidationAction): string {
    if (!a) return 'Chưa xử lý'
    const m: Record<ValidationAction, string> = {
        ACCEPTED: 'Chấp nhận',
        CORRECTED: 'Sửa',
        SKIPPED: 'Bỏ qua',
        RULE_APPLIED: 'Áp dụng quy tắc',
    }
    return m[a]
}

export function formatActionClass(a?: ValidationAction): string {
    if (!a) return 'action--none'
    return 'action--' + a.toLowerCase()
}

export function formatSourceClass(src: SourceSystem): string {
    return 'src--' + src.toLowerCase()
}

export function formatTypeClass(t: DataType): string {
    return 'type--' + t.toLowerCase()
}

export function formatErrorTypeLabel(desc: string): string {
    return desc
}

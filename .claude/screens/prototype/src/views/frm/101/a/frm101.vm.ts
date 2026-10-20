import {currentLang} from '@/composables/useLanguage'

/**
 * FRM101 — Variable Library (System Variables Management)
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/FRM/101/a/SPEC.md
 * DOMAIN
 *   Aggregate root `SystemVariable` → src/domain/formula/variables.ts
 *   Invariants (entity/design.md):
 *     SYSTEM     → không đổi maBienSo / loaiBienSo / nguonDuLieu
 *     CALCULATED → chỉ đổi congThucNguon
 *     USER       → sửa tự do
 *
 * FRM-101 là nguồn sự thật duy nhất cho danh sách biến; FRM-002 (variable
 * library panel) và FRM-102 (test inputs) đọc từ đây.
 */
import {computed, ref} from 'vue'
import {
    type DonVi,
    type LoaiBienSo,
    type NguonDuLieu,
    type SystemVariable,
    createVariable,
    deleteVariable,
    systemVariables,
    updateVariable,
} from '@/domain/formula/variables'

export const i18n = {
    vi: {
        'FRM101_1': 'FRM-101 — Quản lý Biến số Hệ thống',
        'FRM101_2': 'Quản lý Biến số Hệ thống',
        'FRM101_3': 'Mã biến',
        'FRM101_4': 'Tên hiển thị',
        'FRM101_5': 'Kiểu',
        'FRM101_6': 'Nguồn',
        'FRM101_7': 'Chỉ tiêu BCTC',
        'FRM101_8': 'Mô tả',
        'FRM101_9': 'Đang tải...',
        'FRM101_10': 'Đã xảy ra lỗi',
        'FRM101_11': 'Không có dữ liệu',
        'FRM101_12': 'Lưu',
        'FRM101_13': 'Hủy',
        'FRM101_14': 'Xóa',
        'FRM101_15': 'Sửa',
        'FRM101_16': 'Thêm',
        'FRM101_17': 'Xuất Excel',
        'FRM101_18': 'Làm mới',
        'FRM101_19': 'Tìm kiếm',
        'FRM101_20': 'Lọc',
        'FRM101_21': 'Xác nhận',
        'FRM101_22': 'Thành công',
        'FRM101_23': 'Bắt buộc',
        'FRM101_24': 'Không hợp lệ',
        'FRM101_25': 'Hành động',
        'FRM101_26': 'Hệ thống',
        'FRM101_27': 'Tính toán',
        'FRM101_28': 'Người dùng',
        'FRM101_29': 'Đơn vị',
        'FRM101_30': 'Loại',
        'FRM101_31': 'Biểu thức nguồn',
        'FRM101_32': 'Thêm biến mới',
        'FRM101_33': 'Sửa biến',
        'FRM101_34': 'Xoá biến',
        'FRM101_35': 'Xác nhận xoá biến',
        'FRM101_36': 'không?',
        'FRM101_37': 'Bạn có chắc muốn xoá biến',
        'FRM101_38': 'Đã thêm biến',
        'FRM101_39': 'Đã sửa biến',
        'FRM101_40': 'Đã xoá biến',
        'FRM101_41': 'Trường bị khóa theo loại biến',
        'FRM101_42': 'Mã biến đã tồn tại',
        'FRM101_43': 'Biến hệ thống không thể xoá',
        'FRM101_44': 'Không có biến nào khớp',
        'FRM101_45': 'Biến số',
    },
    en: {
        'FRM101_1': 'FRM-101 — Variable Library',
        'FRM101_2': 'Variable Library',
        'FRM101_3': 'Variable Code',
        'FRM101_4': 'Display Name',
        'FRM101_5': 'Type',
        'FRM101_6': 'Source',
        'FRM101_7': 'BCTC Indicator',
        'FRM101_8': 'Description',
        'FRM101_9': 'Loading...',
        'FRM101_10': 'Error occurred',
        'FRM101_11': 'No data',
        'FRM101_12': 'Save',
        'FRM101_13': 'Cancel',
        'FRM101_14': 'Delete',
        'FRM101_15': 'Edit',
        'FRM101_16': 'Add',
        'FRM101_17': 'Export Excel',
        'FRM101_18': 'Refresh',
        'FRM101_19': 'Search',
        'FRM101_20': 'Filter',
        'FRM101_21': 'Confirm',
        'FRM101_22': 'Success',
        'FRM101_23': 'Required',
        'FRM101_24': 'Invalid',
        'FRM101_25': 'Actions',
        'FRM101_26': 'System',
        'FRM101_27': 'Calculated',
        'FRM101_28': 'User',
        'FRM101_29': 'Unit',
        'FRM101_30': 'Kind',
        'FRM101_31': 'Source expression',
        'FRM101_32': 'Add variable',
        'FRM101_33': 'Edit variable',
        'FRM101_34': 'Delete variable',
        'FRM101_35': 'Confirm delete variable',
        'FRM101_36': '?',
        'FRM101_37': 'Are you sure you want to delete variable',
        'FRM101_38': 'Variable added',
        'FRM101_39': 'Variable updated',
        'FRM101_40': 'Variable deleted',
        'FRM101_41': 'Field is read-only for this variable kind',
        'FRM101_42': 'Variable code already exists',
        'FRM101_43': 'SYSTEM variable cannot be deleted',
        'FRM101_44': 'No variable matches',
        'FRM101_45': 'Variables',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// State
// ============================================================
export type VariableScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'EMPTY'
    | 'ADDING'
    | 'EDITING'
    | 'SAVING'
    | 'SAVED'
    | 'DELETE_CONFIRMING'
    | 'DELETING'
    | 'ERROR'

export const screenState = ref<VariableScreenState>('INITIAL')
export const loading = ref(false)
export const errorMessage = ref<string | null>(null)
export const toastMessage = ref<string | null>(null)
export const searchQuery = ref('')
export const filterLoai = ref<LoaiBienSo | 'ALL'>('ALL')
export const filterNguon = ref<NguonDuLieu | 'ALL'>('ALL')

export const editingVariable = ref<SystemVariable | null>(null)
export const deletingVariable = ref<SystemVariable | null>(null)

export const formError = ref<string | null>(null)

export const LOAI_OPTIONS: LoaiBienSo[] = ['SYSTEM', 'CALCULATED', 'USER']
export const NGUON_OPTIONS: NguonDuLieu[] = ['BCTC', 'NH', 'AR', 'AP', 'VAY', 'WACC_PARAMS', 'COVENANT', 'MANUAL']
export const DONVI_OPTIONS: DonVi[] = ['VND', 'LAN', 'PCT', 'DAY']

export const LOAI_LABEL_KEY: Record<LoaiBienSo, string> = {
    SYSTEM: 'FRM101_26',
    CALCULATED: 'FRM101_27',
    USER: 'FRM101_28',
}

export const filteredVariables = computed(() => {
    let result = systemVariables.value
    if (searchQuery.value.trim()) {
        const q = searchQuery.value.trim().toLowerCase()
        result = result.filter(
            v =>
                v.maBienSo.toLowerCase().includes(q) ||
                v.tenBienSo.toLowerCase().includes(q) ||
                (v.maChiTieuBCTC ?? '').includes(q),
        )
    }
    if (filterLoai.value !== 'ALL') {
        result = result.filter(v => v.loaiBienSo === filterLoai.value)
    }
    if (filterNguon.value !== 'ALL') {
        result = result.filter(v => v.nguonDuLieu === filterNguon.value)
    }
    return result
})

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    try {
        await new Promise(r => setTimeout(r, 150))
        screenState.value = systemVariables.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM101_10')
    } finally {
        loading.value = false
    }
}

export function startAdd() {
    editingVariable.value = null
    formError.value = null
    screenState.value = 'ADDING'
}

export function startEdit(variable: SystemVariable) {
    editingVariable.value = {...variable, readOnlyFields: [...variable.readOnlyFields]}
    formError.value = null
    screenState.value = 'EDITING'
}

export function cancelEdit() {
    editingVariable.value = null
    formError.value = null
    screenState.value = 'LOADED'
}

export function saveVariable(input: {
    maBienSo: string
    tenBienSo: string
    loaiBienSo: LoaiBienSo
    nguonDuLieu: NguonDuLieu
    donVi: DonVi
    congThucNguon?: string
    maChiTieuBCTC?: string
    moTa?: string
}): {ok: boolean; error?: string} {
    screenState.value = 'SAVING'
    formError.value = null
    if (editingVariable.value) {
        // Chỉ gửi các field được phép sửa theo invariant của loại biến.
        const locked = new Set(editingVariable.value.readOnlyFields)
        const patch: Record<string, unknown> = {}
        const candidates: Record<string, unknown> = {
            tenBienSo: input.tenBienSo,
            donVi: input.donVi,
            moTa: input.moTa,
            congThucNguon: input.congThucNguon,
            maChiTieuBCTC: input.maChiTieuBCTC,
        }
        for (const [key, value] of Object.entries(candidates)) {
            if (locked.has(key)) continue
            if (value === undefined) continue
            patch[key] = value
        }
        const result = updateVariable(editingVariable.value.maBienSo, patch)
        if (!result.ok) {
            formError.value = result.error ?? t('FRM101_24')
            screenState.value = 'EDITING'
            return result
        }
        toastMessage.value = t('FRM101_39')
    } else {
        const result = createVariable(input)
        if (!result.ok) {
            formError.value = result.error ?? t('FRM101_24')
            screenState.value = 'ADDING'
            return result
        }
        toastMessage.value = t('FRM101_38')
    }
    editingVariable.value = null
    screenState.value = 'SAVED'
    return {ok: true}
}

export function requestDelete(variable: SystemVariable) {
    deletingVariable.value = variable
    screenState.value = 'DELETE_CONFIRMING'
}

export function cancelDelete() {
    deletingVariable.value = null
    screenState.value = 'LOADED'
}

export function confirmDelete(): {ok: boolean; error?: string} {
    if (!deletingVariable.value) return {ok: false, error: t('FRM101_24')}
    screenState.value = 'DELETING'
    const result = deleteVariable(deletingVariable.value.maBienSo)
    if (!result.ok) {
        formError.value = result.error ?? t('FRM101_43')
        screenState.value = 'DELETE_CONFIRMING'
        return result
    }
    deletingVariable.value = null
    toastMessage.value = t('FRM101_40')
    screenState.value = 'LOADED'
    return result
}

export function formatLoaiLabel(loai: LoaiBienSo): string {
    return t(LOAI_LABEL_KEY[loai] ?? 'FRM101_30')
}

/**
 * Field có được sửa không — theo invariant của entity:
 *   SYSTEM → khoá maBienSo / loaiBienSo / nguonDuLieu
 *   CALCULATED → chỉ congThucNguon
 *   USER → sửa tự do (trừ maBienSo)
 * Ở chế độ ADDING, mọi field đều mở (trừ maBienSo sau khi tạo).
 */
export function isFieldEditable(field: string): boolean {
    if (!editingVariable.value) return true
    return !editingVariable.value.readOnlyFields.includes(field)
}

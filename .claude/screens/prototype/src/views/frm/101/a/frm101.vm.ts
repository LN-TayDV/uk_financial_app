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
        'FRM101A_1': 'FRM-101 — Quản lý Biến số Hệ thống',
        'FRM101A_10': 'Làm mới',
        'FRM101A_11': 'Tìm kiếm',
        'FRM101A_12': 'Quản lý Biến số Hệ thống',
        'FRM101A_13': 'Lọc',
        'FRM101A_14': 'Xác nhận',
        'FRM101A_15': 'Thành công',
        'FRM101A_16': 'Bắt buộc',
        'FRM101A_17': 'Không hợp lệ',
        'FRM101A_18': 'Hành động',
        'FRM101A_19': 'Hệ thống',
        'FRM101A_2': 'Đã xảy ra lỗi',
        'FRM101A_20': 'Tính toán',
        'FRM101A_21': 'Người dùng',
        'FRM101A_22': 'Đơn vị',
        'FRM101A_23': 'Mã biến',
        'FRM101A_24': 'Loại',
        'FRM101A_25': 'Biểu thức nguồn',
        'FRM101A_26': 'Thêm biến mới',
        'FRM101A_27': 'Sửa biến',
        'FRM101A_28': 'Xoá biến',
        'FRM101A_29': 'Xác nhận xoá biến',
        'FRM101A_3': 'Không có dữ liệu',
        'FRM101A_30': 'không?',
        'FRM101A_31': 'Bạn có chắc muốn xoá biến',
        'FRM101A_32': 'Đã thêm biến',
        'FRM101A_33': 'Đã sửa biến',
        'FRM101A_34': 'Tên hiển thị',
        'FRM101A_35': 'Đã xoá biến',
        'FRM101A_36': 'Trường bị khóa theo loại biến',
        'FRM101A_37': 'Mã biến đã tồn tại',
        'FRM101A_38': 'Biến hệ thống không thể xoá',
        'FRM101A_39': 'Không có biến nào khớp',
        'FRM101A_4': 'Lưu',
        'FRM101A_40': 'Biến số',
        'FRM101A_41': 'Kiểu',
        'FRM101A_42': 'Nguồn',
        'FRM101A_43': 'Chỉ tiêu BCTC',
        'FRM101A_44': 'Mô tả',
        'FRM101A_45': 'Đang tải...',
        'FRM101A_5': 'Hủy',
        'FRM101A_6': 'Xóa',
        'FRM101A_7': 'Sửa',
        'FRM101A_8': 'Thêm',
        'FRM101A_9': 'Xuất Excel'
    },
    en: {
        'FRM101A_1': 'FRM-101 — Variable Library',
        'FRM101A_10': 'Refresh',
        'FRM101A_11': 'Search',
        'FRM101A_12': 'Variable Library',
        'FRM101A_13': 'Filter',
        'FRM101A_14': 'Confirm',
        'FRM101A_15': 'Success',
        'FRM101A_16': 'Required',
        'FRM101A_17': 'Invalid',
        'FRM101A_18': 'Actions',
        'FRM101A_19': 'System',
        'FRM101A_2': 'Error occurred',
        'FRM101A_20': 'Calculated',
        'FRM101A_21': 'User',
        'FRM101A_22': 'Unit',
        'FRM101A_23': 'Variable Code',
        'FRM101A_24': 'Kind',
        'FRM101A_25': 'Source expression',
        'FRM101A_26': 'Add variable',
        'FRM101A_27': 'Edit variable',
        'FRM101A_28': 'Delete variable',
        'FRM101A_29': 'Confirm delete variable',
        'FRM101A_3': 'No data',
        'FRM101A_30': '?',
        'FRM101A_31': 'Are you sure you want to delete variable',
        'FRM101A_32': 'Variable added',
        'FRM101A_33': 'Variable updated',
        'FRM101A_34': 'Display Name',
        'FRM101A_35': 'Variable deleted',
        'FRM101A_36': 'Field is read-only for this variable kind',
        'FRM101A_37': 'Variable code already exists',
        'FRM101A_38': 'SYSTEM variable cannot be deleted',
        'FRM101A_39': 'No variable matches',
        'FRM101A_4': 'Save',
        'FRM101A_40': 'Variables',
        'FRM101A_41': 'Type',
        'FRM101A_42': 'Source',
        'FRM101A_43': 'BCTC Indicator',
        'FRM101A_44': 'Description',
        'FRM101A_45': 'Loading...',
        'FRM101A_5': 'Cancel',
        'FRM101A_6': 'Delete',
        'FRM101A_7': 'Edit',
        'FRM101A_8': 'Add',
        'FRM101A_9': 'Export Excel'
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

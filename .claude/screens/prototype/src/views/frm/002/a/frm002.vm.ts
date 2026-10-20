import {currentLang} from '@/composables/useLanguage'

/**
 * FRM002 — Formula Editor
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/FRM/002/a/SPEC.md
 * DOMAIN
 *   Aggregate root `Formula` → src/domain/formula/catalog.ts
 *   Aggregate root `SystemVariable` → src/domain/formula/variables.ts
 *   ALGO-002 validate-expression → src/domain/formula/engine.ts
 *
 * CONTEXT CONTRACT (SPEC §3.2 / §14.1)
 *   Parent          : FRM-001a
 *   inherits        : formulaId, formula context
 *   requiredParams  : formulaId (optional — mở trực tiếp để tạo mới)
 *   restoreOnBack   : true
 *
 *   Query parameters
 *     formulaId — công thức nguồn (dùng cho clone hoặc edit)
 *     mode      — 'clone' (mặc định khi đến từ nút [Nhân bản]) | 'edit'
 */
import {computed, ref} from 'vue'
import {
    type Formula,
    type FormulaStatus,
    type Provenance,
    type TheLoai,
    cloneFormula as cloneFormulaEntity,
    formulas,
    getFormulaById,
    upsertFormula,
} from '@/domain/formula/catalog'
import {type ValidationResult, validateExpression} from '@/domain/formula/engine'
import {type SystemVariable, systemVariables} from '@/domain/formula/variables'

export const i18n = {
    vi: {
        'FRM002_1': 'FRM-002 — Soạn thảo Công thức',
        'FRM002_2': 'Soạn thảo Công thức',
        'FRM002_3': 'Tên công thức *',
        'FRM002_4': 'Mã',
        'FRM002_5': 'Nhóm *',
        'FRM002_6': 'Trạng thái',
        'FRM002_7': 'Nháp',
        'FRM002_8': 'Hoạt động',
        'FRM002_9': 'Thư viện biến',
        'FRM002_10': 'Biểu thức',
        'FRM002_11': 'Kiểm tra cú pháp',
        'FRM002_12': 'Mô tả nghiệp vụ',
        'FRM002_13': 'Hủy',
        'FRM002_14': 'Lưu nháp',
        'FRM002_15': 'Tăng trưởng',
        'FRM002_16': 'Dòng tiền',
        'FRM002_17': 'Rủi ro & Vốn',
        'FRM002_18': 'BCTC & Ross',
        'FRM002_19': 'Lưu & Kích hoạt',
        'FRM002_20': 'Chạy thử',
        'FRM002_21': 'Đang tải...',
        'FRM002_22': 'Đã xảy ra lỗi',
        'FRM002_23': 'Không có dữ liệu',
        'FRM002_24': 'Lưu',
        'FRM002_25': 'Xóa',
        'FRM002_26': 'Sửa',
        'FRM002_27': 'Thêm',
        'FRM002_28': 'Xuất Excel',
        'FRM002_29': 'Làm mới',
        'FRM002_30': 'Tìm kiếm',
        'FRM002_31': 'Lọc',
        'FRM002_32': 'Xác nhận',
        'FRM002_33': 'Thành công',
        'FRM002_34': 'Bắt buộc',
        'FRM002_35': 'Không hợp lệ',
        'FRM002_36': 'Lưu & Kích hoạt thành công',
        'FRM002_37': 'Cú pháp hợp lệ',
        'FRM002_38': 'Cú pháp không hợp lệ',
        'FRM002_39': 'Chưa có công thức nguồn — tạo công thức mới.',
        'FRM002_40': 'Biểu thức không hợp lệ',
        'FRM002_41': 'Đã hủy — không có thay đổi nào được lưu.',
        'FRM002_42': 'Chèn biến',
        'FRM002_43': 'Quay lại',
        'FRM002_44': 'Mã chỉ tiêu BCTC',
        'FRM002_45': 'Cú pháp hợp lệ — biểu thức dùng các biến đã biết.',
        'FRM002_46': 'Cảnh báo',
        'FRM002_47': 'Nguồn',
        'FRM002_48': 'Phiên bản',
        'FRM002_49': 'Đã kiểm chứng',
        'FRM002_50': 'Suy ra',
        'FRM002_51': 'Tham khảo tài chính',
        'FRM002_52': 'Dữ liệu giả lập',
        'FRM002_53': 'Thiếu nguồn nghiệp vụ',
        'FRM002_54': 'Bản sao của',
        'FRM002_55': 'Chưa lưu',
        'FRM002_56': 'Công thức đã lưu',
    },
    en: {
        'FRM002_1': 'FRM-002 — Formula Editor',
        'FRM002_2': 'Formula Editor',
        'FRM002_3': 'Formula Name *',
        'FRM002_4': 'Code',
        'FRM002_5': 'Group *',
        'FRM002_6': 'Status',
        'FRM002_7': 'Draft',
        'FRM002_8': 'Active',
        'FRM002_9': 'Variable Library',
        'FRM002_10': 'Expression',
        'FRM002_11': 'Syntax Check',
        'FRM002_12': 'Business Description',
        'FRM002_13': 'Cancel',
        'FRM002_14': 'Save Draft',
        'FRM002_15': 'Growth',
        'FRM002_16': 'Cash Flow',
        'FRM002_17': 'Risk & Capital',
        'FRM002_18': 'Financials & Ross',
        'FRM002_19': 'Save & Activate',
        'FRM002_20': 'Test Run',
        'FRM002_21': 'Loading...',
        'FRM002_22': 'Error occurred',
        'FRM002_23': 'No data',
        'FRM002_24': 'Save',
        'FRM002_25': 'Delete',
        'FRM002_26': 'Edit',
        'FRM002_27': 'Add',
        'FRM002_28': 'Export Excel',
        'FRM002_29': 'Refresh',
        'FRM002_30': 'Search',
        'FRM002_31': 'Filter',
        'FRM002_32': 'Confirm',
        'FRM002_33': 'Success',
        'FRM002_34': 'Required',
        'FRM002_35': 'Invalid',
        'FRM002_36': 'Save & Activate successful',
        'FRM002_37': 'Valid syntax',
        'FRM002_38': 'Invalid syntax',
        'FRM002_39': 'No source formula — creating a new formula.',
        'FRM002_40': 'Invalid expression',
        'FRM002_41': 'Cancelled — no changes were saved.',
        'FRM002_42': 'Insert variable',
        'FRM002_43': 'Back',
        'FRM002_44': 'BCTC indicator',
        'FRM002_45': 'Valid syntax — expression uses known variables.',
        'FRM002_46': 'Warning',
        'FRM002_47': 'Source',
        'FRM002_48': 'Version',
        'FRM002_49': 'Verified',
        'FRM002_50': 'Derived',
        'FRM002_51': 'Financial reference',
        'FRM002_52': 'Mock data',
        'FRM002_53': 'Domain gap',
        'FRM002_54': 'Clone of',
        'FRM002_55': 'Not saved',
        'FRM002_56': 'Formula saved',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// State
// ============================================================
export type EditorState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'NOT_FOUND'
    | 'EDITING'
    | 'VALIDATING'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'

export const screenState = ref<EditorState>('INITIAL')
export const loading = ref(false)
export const errorMessage = ref<string | null>(null)
export const toastMessage = ref<string | null>(null)
/** Công thức nguồn (nếu mở từ FRM-001 bằng clone/edit). */
export const sourceFormula = ref<Formula | null>(null)
/** Bản đang soạn thảo — là bản sao độc lập, không tham chiếu object catalog. */
export const draft = ref<Formula | null>(null)
export const formData = ref({
    name: '',
    code: '',
    group: '' as TheLoai | '',
    status: 'draft' as 'draft' | 'active',
    expression: '',
    description: '',
})
export const validation = ref<ValidationResult | null>(null)
export const dirty = ref(false)

export const groups = ref<Array<{id: TheLoai; labelKey: string}>>([
    {id: 'RATIO', labelKey: 'FRM002_18'},
    {id: 'GROWTH', labelKey: 'FRM002_15'},
    {id: 'LEVERAGE', labelKey: 'FRM002_17'},
    {id: 'CASH_FLOW', labelKey: 'FRM002_16'},
])

/** Thư viện biến — lấy từ FRM-101 (nguồn sự thật duy nhất cho biến hệ thống). */
export const variableLibrary = computed<SystemVariable[]>(() => systemVariables.value)

export const knownVariableCodes = computed(() => systemVariables.value.map(v => v.maBienSo))

export const isClone = ref(false)

// ============================================================
// Actions
// ============================================================

/**
 * Nạp công thức theo context contract.
 * @param formulaId  — query `formulaId` (không bắt buộc)
 * @param mode       — 'clone' | 'edit' | undefined (mặc định: clone nếu có formulaId)
 */
export async function loadData(formulaId?: string | null, mode?: string | null) {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    validation.value = null
    dirty.value = false

    try {
        await new Promise(r => setTimeout(r, 150))

        if (!formulaId) {
            sourceFormula.value = null
            draft.value = null
            resetForm()
            screenState.value = 'LOADED'
            return
        }

        const source = getFormulaById(formulaId)
        if (!source) {
            sourceFormula.value = null
            draft.value = null
            resetForm()
            errorMessage.value = t('FRM002_39')
            screenState.value = 'NOT_FOUND'
            return
        }

        sourceFormula.value = source
        const effectiveMode = mode ?? 'clone'
        isClone.value = effectiveMode === 'clone'
        // Clone → bản sao độc lập; edit → bản sao để sửa (không ghi thẳng vào catalog).
        const working = isClone.value ? cloneFormulaEntity(source) : JSON.parse(JSON.stringify(source))
        draft.value = working
        applyDraftToForm(working)
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM002_22')
    } finally {
        loading.value = false
    }
}

function applyDraftToForm(f: Formula) {
    formData.value.name = f.tenCongThuc
    formData.value.code = f.maCongThuc
    formData.value.group = f.theLoai
    formData.value.status = f.trangThai === 'ACTIVE' ? 'active' : 'draft'
    formData.value.expression = f.bieuThuc
    formData.value.description = f.moTa
    dirty.value = false
}

function resetForm() {
    formData.value.name = ''
    formData.value.code = ''
    formData.value.group = ''
    formData.value.status = 'draft'
    formData.value.expression = ''
    formData.value.description = ''
    isClone.value = false
}

/** Chèn biến từ thư viện biến vào biểu thức. */
export function insertVariable(code: string) {
    formData.value.expression += ` ${code} `
    dirty.value = true
}

/** Kiểm tra cú pháp theo ALGO-002. */
export function checkSyntax(): ValidationResult {
    screenState.value = 'VALIDATING'
    const result = validateExpression(formData.value.expression, {
        knownVariables: knownVariableCodes.value,
    })
    validation.value = result
    screenState.value = 'LOADED'
    return result
}

/** Validation form (SPEC §6): tên bắt buộc, nhóm bắt buộc, biểu thức hợp lệ. */
export function validateForm(): string[] {
    const errors: string[] = []
    if (!formData.value.name.trim()) errors.push(t('FRM002_34'))
    if (!formData.value.group) errors.push(t('FRM002_34'))
    if (formData.value.expression.trim()) {
        const result = validateExpression(formData.value.expression, {
            knownVariables: knownVariableCodes.value,
        })
        if (!result.isValid) errors.push(t('FRM002_40'))
    }
    return errors
}

function buildFormula(status: 'draft' | 'active'): Formula | null {
    const base = draft.value
    if (!base) return null
    return {
        ...base,
        tenCongThuc: formData.value.name.trim(),
        maCongThuc: formData.value.code.trim() || base.maCongThuc,
        theLoai: (formData.value.group || base.theLoai) as TheLoai,
        bieuThuc: formData.value.expression.trim(),
        moTa: formData.value.description.trim(),
        trangThai: status === 'active' ? 'ACTIVE' : 'DRAFT',
        bienSo: checkSyntax().variables,
        dependencies: checkSyntax().variables.map(v => ({variable: v})),
    }
}

/** Lưu nháp — công thức được ghi vào catalog với trạng thái DRAFT. */
export function saveDraft(): {ok: boolean; errors: string[]} {
    const errors = validateForm()
    if (errors.length > 0) return {ok: false, errors}
    const formula = buildFormula('draft')
    if (!formula) return {ok: false, errors: [t('FRM002_35')]}
    screenState.value = 'SAVING'
    upsertFormula(formula)
    draft.value = formula
    dirty.value = false
    screenState.value = 'SAVED'
    toastMessage.value = t('FRM002_14')
    return {ok: true, errors: []}
}

/** Lưu & kích hoạt — công thức chuyển trạng thái ACTIVE. */
export function saveAndActivate(): {ok: boolean; errors: string[]} {
    const errors = validateForm()
    if (errors.length > 0) return {ok: false, errors}
    const formula = buildFormula('active')
    if (!formula) return {ok: false, errors: [t('FRM002_35')]}
    screenState.value = 'SAVING'
    upsertFormula(formula)
    draft.value = formula
    dirty.value = false
    screenState.value = 'SAVED'
    toastMessage.value = t('FRM002_36')
    return {ok: true, errors: []}
}

/** Hủy — khôi phục biểu thức về trạng thái khi mở màn hình. */
export function cancelEdit() {
    if (draft.value) {
        applyDraftToForm(draft.value)
    } else {
        resetForm()
    }
    dirty.value = false
    toastMessage.value = t('FRM002_41')
}

/** Xoá công thức đang soạn khỏi catalog (chỉ khi đã lưu). */
export function deleteCurrentFormula(): {ok: boolean; error?: string} {
    if (!draft.value) return {ok: false, error: t('FRM002_35')}
    const idx = formulas.value.findIndex(f => f.id === draft.value!.id)
    if (idx === -1) return {ok: false, error: t('FRM002_35')}
    formulas.value.splice(idx, 1)
    resetForm()
    draft.value = null
    toastMessage.value = t('FRM002_25')
    return {ok: true}
}

export const PROVENANCE_LABEL_KEY: Record<Provenance, string> = {
    VERIFIED: 'FRM002_49',
    DERIVED: 'FRM002_50',
    FINANCIAL_REFERENCE: 'FRM002_51',
    MOCK: 'FRM002_52',
    DOMAIN_GAP: 'FRM002_53',
}

export function formatProvenanceLabel(provenance: Provenance): string {
    return t(PROVENANCE_LABEL_KEY[provenance] ?? 'FRM002_53')
}

export function formatStatusLabel(status: FormulaStatus): string {
    return status === 'ACTIVE' ? t('FRM002_8') : t('FRM002_7')
}

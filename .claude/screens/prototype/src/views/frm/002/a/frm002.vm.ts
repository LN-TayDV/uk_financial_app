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
        'FRM002A_1': 'FRM-002 — Soạn thảo Công thức',
        'FRM002A_10': 'BCTC & Ross',
        'FRM002A_11': 'Lưu & Kích hoạt',
        'FRM002A_12': 'Soạn thảo Công thức',
        'FRM002A_13': 'Chạy thử',
        'FRM002A_14': 'Đang tải...',
        'FRM002A_15': 'Đã xảy ra lỗi',
        'FRM002A_16': 'Không có dữ liệu',
        'FRM002A_17': 'Lưu',
        'FRM002A_18': 'Xóa',
        'FRM002A_19': 'Sửa',
        'FRM002A_2': 'Biểu thức',
        'FRM002A_20': 'Thêm',
        'FRM002A_21': 'Xuất Excel',
        'FRM002A_22': 'Làm mới',
        'FRM002A_23': 'Tên công thức *',
        'FRM002A_24': 'Tìm kiếm',
        'FRM002A_25': 'Lọc',
        'FRM002A_26': 'Xác nhận',
        'FRM002A_27': 'Thành công',
        'FRM002A_28': 'Bắt buộc',
        'FRM002A_29': 'Không hợp lệ',
        'FRM002A_3': 'Kiểm tra cú pháp',
        'FRM002A_30': 'Lưu & Kích hoạt thành công',
        'FRM002A_31': 'Cú pháp hợp lệ',
        'FRM002A_32': 'Cú pháp không hợp lệ',
        'FRM002A_33': 'Chưa có công thức nguồn — tạo công thức mới.',
        'FRM002A_34': 'Mã',
        'FRM002A_35': 'Biểu thức không hợp lệ',
        'FRM002A_36': 'Đã hủy — không có thay đổi nào được lưu.',
        'FRM002A_37': 'Chèn biến',
        'FRM002A_38': 'Quay lại',
        'FRM002A_39': 'Mã chỉ tiêu BCTC',
        'FRM002A_4': 'Mô tả nghiệp vụ',
        'FRM002A_40': 'Cú pháp hợp lệ — biểu thức dùng các biến đã biết.',
        'FRM002A_41': 'Cảnh báo',
        'FRM002A_42': 'Nguồn',
        'FRM002A_43': 'Phiên bản',
        'FRM002A_44': 'Đã kiểm chứng',
        'FRM002A_45': 'Nhóm *',
        'FRM002A_46': 'Suy ra',
        'FRM002A_47': 'Tham khảo tài chính',
        'FRM002A_48': 'Dữ liệu giả lập',
        'FRM002A_49': 'Thiếu nguồn nghiệp vụ',
        'FRM002A_5': 'Hủy',
        'FRM002A_50': 'Bản sao của',
        'FRM002A_51': 'Chưa lưu',
        'FRM002A_52': 'Công thức đã lưu',
        'FRM002A_53': 'Trạng thái',
        'FRM002A_54': 'Nháp',
        'FRM002A_55': 'Hoạt động',
        'FRM002A_56': 'Thư viện biến',
        'FRM002A_6': 'Lưu nháp',
        'FRM002A_7': 'Tăng trưởng',
        'FRM002A_8': 'Dòng tiền',
        'FRM002A_9': 'Rủi ro & Vốn'
    },
    en: {
        'FRM002A_1': 'FRM-002 — Formula Editor',
        'FRM002A_10': 'Financials & Ross',
        'FRM002A_11': 'Save & Activate',
        'FRM002A_12': 'Formula Editor',
        'FRM002A_13': 'Test Run',
        'FRM002A_14': 'Loading...',
        'FRM002A_15': 'Error occurred',
        'FRM002A_16': 'No data',
        'FRM002A_17': 'Save',
        'FRM002A_18': 'Delete',
        'FRM002A_19': 'Edit',
        'FRM002A_2': 'Expression',
        'FRM002A_20': 'Add',
        'FRM002A_21': 'Export Excel',
        'FRM002A_22': 'Refresh',
        'FRM002A_23': 'Formula Name *',
        'FRM002A_24': 'Search',
        'FRM002A_25': 'Filter',
        'FRM002A_26': 'Confirm',
        'FRM002A_27': 'Success',
        'FRM002A_28': 'Required',
        'FRM002A_29': 'Invalid',
        'FRM002A_3': 'Syntax Check',
        'FRM002A_30': 'Save & Activate successful',
        'FRM002A_31': 'Valid syntax',
        'FRM002A_32': 'Invalid syntax',
        'FRM002A_33': 'No source formula — creating a new formula.',
        'FRM002A_34': 'Code',
        'FRM002A_35': 'Invalid expression',
        'FRM002A_36': 'Cancelled — no changes were saved.',
        'FRM002A_37': 'Insert variable',
        'FRM002A_38': 'Back',
        'FRM002A_39': 'BCTC indicator',
        'FRM002A_4': 'Business Description',
        'FRM002A_40': 'Valid syntax — expression uses known variables.',
        'FRM002A_41': 'Warning',
        'FRM002A_42': 'Source',
        'FRM002A_43': 'Version',
        'FRM002A_44': 'Verified',
        'FRM002A_45': 'Group *',
        'FRM002A_46': 'Derived',
        'FRM002A_47': 'Financial reference',
        'FRM002A_48': 'Mock data',
        'FRM002A_49': 'Domain gap',
        'FRM002A_5': 'Cancel',
        'FRM002A_50': 'Clone of',
        'FRM002A_51': 'Not saved',
        'FRM002A_52': 'Formula saved',
        'FRM002A_53': 'Status',
        'FRM002A_54': 'Draft',
        'FRM002A_55': 'Active',
        'FRM002A_56': 'Variable Library',
        'FRM002A_6': 'Save Draft',
        'FRM002A_7': 'Growth',
        'FRM002A_8': 'Cash Flow',
        'FRM002A_9': 'Risk & Capital'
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

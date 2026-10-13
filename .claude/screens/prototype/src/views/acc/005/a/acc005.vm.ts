import {currentLang} from '@/composables/useLanguage'

/**
 * ACC005 ViewModel — Danh mục mã mô tả dòng tiền
 * ALGO-101..106: Master-detail CRUD
 * Pattern: PATTERN-005 Man B
 */
import {computed, reactive, ref} from 'vue'

// ============ Types ============
export type Category = 'OPERATING' | 'INVESTING' | 'FINANCING'
export type CodeStatus = 'ACTIVE' | 'INACTIVE'

export interface DescriptionCode {
    id: string
    label: string
    category: Category
    status: CodeStatus
    usageCount: number
    isCategoryLocked: boolean
    createdAt: string
    updatedAt: string
}

export interface ListQuery {
    search: string
    category: Category | ''
    status: CodeStatus | ''
    page: number
    pageSize: number
}

export interface ListResult {
    items: DescriptionCode[]
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
    totalActive: number
    totalInactive: number
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'EMPTY_FILTERED' | 'ERROR'
export type ViewMode = 'list' | 'create'

// ============ i18n ============
export const i18n = {
    vi: {
        ACC005_1: 'Danh mục mã mô tả dòng tiền',
        ACC005_2: 'Danh mục mã mô tả',
        ACC005_3: 'Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền.',
        ACC005_4: 'Báo cáo lưu tiền',
        ACC005_5: 'Danh mục mã mô tả',
        ACC005_10: 'Thêm mới',
        ACC005_11: 'Sửa',
        ACC005_12: 'Ngưng dùng',
        ACC005_13: 'Kích hoạt lại',
        ACC005_14: 'Xoá bộ lọc',
        ACC005_20: 'Thêm mã mô tả mới',
        ACC005_21: 'Mã',
        ACC005_22: 'Tên mô tả',
        ACC005_23: 'Nhóm tổng hợp',
        ACC005_24: 'Đăng ký',
        ACC005_25: 'Huỷ',
        ACC005_26: 'Có dấu * là bắt buộc',
        ACC005_30: 'Danh mục mã mô tả dùng cho báo cáo lưu tiền',
        ACC005_31: 'Mã',
        ACC005_32: 'Tên mô tả',
        ACC005_33: 'Nhóm tổng hợp',
        ACC005_34: 'Trạng thái',
        ACC005_35: 'Số lượt đã dùng',
        ACC005_36: 'mã đang dùng',
        ACC005_37: 'mã ngưng dùng',
        ACC005_38: 'mã',
        ACC005_40: 'Tìm theo mã hoặc tên mô tả',
        ACC005_41: 'Tìm trong danh mục mã mô tả',
        ACC005_42: 'Nhóm tổng hợp',
        ACC005_43: 'Trạng thái',
        ACC005_44: 'Tất cả',
        ACC005_50: 'Hoạt động kinh doanh',
        ACC005_51: 'Hoạt động đầu tư',
        ACC005_52: 'Hoạt động tài trợ',
        ACC005_53: 'Đang dùng',
        ACC005_54: 'Ngưng dùng',
        ACC005_60: 'Đang tải danh mục mã mô tả',
        ACC005_61: 'Danh mục chưa có mã nào',
        ACC005_62: 'Bấm Thêm mới để đăng ký mã mô tả đầu tiên.',
        ACC005_63: 'Không có mã nào khớp bộ lọc hiện tại',
        ACC005_64: 'Không tải được danh mục mã mô tả',
        ACC005_65: 'Thử lại',
        ACC005_66: 'Hãy chọn một mã trong bảng trước khi dùng chức năng này.',
        ACC005_67: 'Chưa chọn mã nào',
        ACC005_70: 'Sửa mã mô tả',
        ACC005_71: 'Nhóm tổng hợp đang mở vì mã này chưa có lịch sử nào.',
        ACC005_72: 'Mã này đã dùng trong {n} lượt ghi nhận nên không thể đổi nhóm tổng hợp.',
        ACC005_73: 'Lưu thay đổi',
        ACC005_80: 'Ngưng dùng mã này',
        ACC005_81: 'Mã {code} sẽ không còn xuất hiện trong danh sách chọn.',
        ACC005_82: 'Kích hoạt lại mã này',
        ACC005_83: 'Mã {code} sẽ trở lại danh sách chọn.',
        ACC005_84: 'Huỷ',
        ACC005_85: 'Xác nhận',
        ACC005_90: 'Trang',
        ACC005_91: 'trên',
        ACC005_92: 'Trang trước',
        ACC005_93: 'Trang sau',
        ACC005_94: 'Số dòng mỗi trang',
        ACC005_95: 'Không có trang nào',
        ACC005_A1: 'Mã phải gồm đúng 4 chữ số',
        ACC005_A2: 'Mã này đã có trong danh mục',
        ACC005_A3: 'Tên mô tả không được để trống',
        ACC005_A4: 'Tên mô tả không được vượt quá 120 ký tự',
        ACC005_A5: 'Vui lòng chọn nhóm tổng hợp',
        ACC005_A6: 'Không thể ngưng — mã đang được dùng trong {n} lượt ghi nhận',
        ACC005_A7: 'Không thể kích hoạt lại — mã vẫn đang được dùng',
        ACC005_A8: 'Không thể đổi nhóm tổng hợ khi mã đã có lịch sử ghi nhận',
        ACC005_A9: 'Phải giữ ít nhất 1 mã hoạt động kinh doanh đang dùng',
        ACC005_B1: 'Đã đăng ký mã {code}',
        ACC005_B2: 'Đã cập nhật mã {code}',
        ACC005_B3: 'Đã ngưng mã {code}',
        ACC005_B4: 'Đã kích hoạt lại mã {code}',
        ACC005_C1: 'Mã đang được dùng trong lịch sử nên không thể ngưng',
    },
    en: {
        ACC005_1: 'Cash flow description code catalogue',
        ACC005_2: 'Description code catalogue',
        ACC005_3: 'Assign one controlled code to every cash flow entry.',
        ACC005_4: 'Cash flow statement',
        ACC005_5: 'Description code catalogue',
        ACC005_10: 'Add new',
        ACC005_11: 'Edit',
        ACC005_12: 'Deactivate',
        ACC005_13: 'Reactivate',
        ACC005_14: 'Clear filters',
        ACC005_20: 'Add a new description code',
        ACC005_21: 'Code',
        ACC005_22: 'Description',
        ACC005_23: 'Category',
        ACC005_24: 'Register',
        ACC005_25: 'Cancel',
        ACC005_26: 'Fields marked * are required',
        ACC005_30: 'Description code catalogue used by cash flow statements',
        ACC005_31: 'Code',
        ACC005_32: 'Description',
        ACC005_33: 'Category',
        ACC005_34: 'Status',
        ACC005_35: 'Times used',
        ACC005_36: 'in use',
        ACC005_37: 'deactivated',
        ACC005_38: 'codes',
        ACC005_40: 'Search by code or description',
        ACC005_41: 'Search the description code catalogue',
        ACC005_42: 'Category',
        ACC005_43: 'Status',
        ACC005_44: 'All',
        ACC005_50: 'Operating activities',
        ACC005_51: 'Investing activities',
        ACC005_52: 'Financing activities',
        ACC005_53: 'Active',
        ACC005_54: 'Inactive',
        ACC005_60: 'Loading the description code catalogue',
        ACC005_61: 'No description codes yet',
        ACC005_62: 'Use Add new to register the first description code.',
        ACC005_63: 'No codes match the current filters',
        ACC005_64: 'The description code catalogue could not be loaded',
        ACC005_65: 'Try again',
        ACC005_66: 'Select a code in the table first.',
        ACC005_67: 'No code selected',
        ACC005_70: 'Edit description code',
        ACC005_71: 'Category is editable because this code has no history yet.',
        ACC005_72: 'This code is used in {n} recorded entries, so its category cannot be changed.',
        ACC005_73: 'Save changes',
        ACC005_80: 'Deactivate this code',
        ACC005_81: 'Code {code} will no longer appear in the picker.',
        ACC005_82: 'Reactivate this code',
        ACC005_83: 'Code {code} will return to the picker.',
        ACC005_84: 'Cancel',
        ACC005_85: 'Confirm',
        ACC005_90: 'Page',
        ACC005_91: 'of',
        ACC005_92: 'Previous page',
        ACC005_93: 'Next page',
        ACC005_94: 'Rows per page',
        ACC005_95: 'No pages',
        ACC005_A1: 'The code must be exactly 4 digits',
        ACC005_A2: 'This code already exists in the catalogue',
        ACC005_A3: 'Description is required',
        ACC005_A4: 'Description must not exceed 120 characters',
        ACC005_A5: 'Please choose a category',
        ACC005_A6: 'Cannot deactivate — referenced by {n} recorded entries',
        ACC005_A7: 'Cannot reactivate — still referenced',
        ACC005_A8: 'Cannot change the category once the code has history',
        ACC005_A9: 'Must keep at least one active Operating code',
        ACC005_B1: 'Registered code {code}',
        ACC005_B2: 'Updated code {code}',
        ACC005_B3: 'Deactivated code {code}',
        ACC005_B4: 'Reactivated code {code}',
        ACC005_C1: 'This code is referenced by history and cannot be deactivated',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str
    Object.keys(vars).forEach(k => {
        out = out.split(`{${k}}`).join(String(vars[k]))
    })
    return out
}

// ============ Category/Status helpers ============
export const CATEGORIES: Category[] = ['OPERATING', 'INVESTING', 'FINANCING']

export function categoryLabel(cat: Category): string {
    const map: Record<Category, I18nKey> = {
        OPERATING: 'ACC005_50',
        INVESTING: 'ACC005_51',
        FINANCING: 'ACC005_52',
    }
    return t(map[cat])
}

export function statusLabel(status: CodeStatus): string {
    return t(status === 'ACTIVE' ? 'ACC005_53' : 'ACC005_54')
}

export function statusMark(status: CodeStatus): string {
    return status === 'ACTIVE' ? '●' : '○'
}

// ============ Mock Data Store ============
let items = [
    {
        id: '0001',
        label: 'Chi phí cuối kỳ',
        category: 'OPERATING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-09-15T10:30:00Z'
    },
    {
        id: '0002',
        label: 'Đầu tư cổ phiếu',
        category: 'INVESTING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0003',
        label: 'Vay ngân hàng',
        category: 'FINANCING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0004',
        label: 'Trả lương',
        category: 'OPERATING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0005',
        label: 'Mua thiết bị',
        category: 'INVESTING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0006',
        label: 'Thu tiền bán hàng',
        category: 'OPERATING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0007',
        label: 'Chi trả nhà cung cấp',
        category: 'OPERATING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 1,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z'
    },
    {
        id: '0008',
        label: 'Hoàn tất danh mục cũ',
        category: 'OPERATING' as Category,
        status: 'INACTIVE' as CodeStatus,
        usageCount: 0,
        createdAt: '2026-07-15T09:00:00Z',
        updatedAt: '2026-07-20T09:00:00Z'
    },
    {
        id: '0009',
        label: 'Dự phòng tài chính',
        category: 'FINANCING' as Category,
        status: 'INACTIVE' as CodeStatus,
        usageCount: 0,
        createdAt: '2026-07-15T09:00:00Z',
        updatedAt: '2026-07-20T09:00:00Z'
    },
    {
        id: '0010',
        label: 'Đầu tư trái phiếu',
        category: 'INVESTING' as Category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 0,
        createdAt: '2026-09-01T09:00:00Z',
        updatedAt: '2026-09-01T09:00:00Z'
    },
]

function exists(id: string): boolean {
    return items.some(x => x.id === id)
}

function existsLabelIn(label: string, category: Category, exceptId: string | null): boolean {
    return items.some(x => x.label === label && x.category === category && x.id !== exceptId)
}

function countActiveByCategory(cat: Category): number {
    return items.filter(x => x.category === cat && x.status === 'ACTIVE').length
}

function nextCode(): string {
    let max = 0
    items.forEach(x => {
        const n = parseInt(x.id, 10)
        if (!isNaN(n) && n > max) max = n
    })
    return String(Math.min(max + 1, 9999)).padStart(4, '0')
}

// ============ Domain Operations ============
interface DomainError {
    isDomainError: true
    field: string | null
    key: I18nKey
    vars: Record<string, string | number>
}

function fail(field: string | null, key: I18nKey, vars: Record<string, string | number> = {}): DomainError {
    return {isDomainError: true, field, key, vars}
}

function isDomainErr(r: DescriptionCode | DomainError): r is DomainError {
    return (r as DomainError).isDomainError === true
}

function toDescriptionCode(row: typeof items[0]): DescriptionCode {
    return {
        ...row,
        usageCount: Math.max(0, row.usageCount),
        isCategoryLocked: row.usageCount > 0,
    }
}

function list(query: ListQuery): ListResult {
    let rows = items.map(toDescriptionCode)

    if (query.search) {
        const needle = query.search.toLocaleLowerCase()
        rows = rows.filter(r =>
            r.id.toLocaleLowerCase().includes(needle) ||
            r.label.toLocaleLowerCase().includes(needle)
        )
    }
    if (query.category) {
        rows = rows.filter(r => r.category === query.category)
    }
    if (query.status) {
        rows = rows.filter(r => r.status === query.status)
    }

    rows.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)

    const totalItems = rows.length
    const totalActive = rows.filter(r => r.status === 'ACTIVE').length
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / query.pageSize)
    let page = Math.max(1, query.page)
    if (totalPages > 0 && page > totalPages) page = totalPages

    const offset = (page - 1) * query.pageSize

    return {
        items: rows.slice(offset, offset + query.pageSize),
        page,
        pageSize: query.pageSize,
        totalItems,
        totalPages,
        totalActive,
        totalInactive: totalItems - totalActive,
    }
}

function create(input: { id: string; label: string; category: Category }): DescriptionCode | DomainError {
    const id = input.id.trim()
    const label = input.label.trim()

    if (!/^[0-9]{4}$/.test(id)) return fail('id', 'ACC005_A1')
    if (exists(id)) return fail('id', 'ACC005_A2')
    if (!label) return fail('label', 'ACC005_A3')
    if (label.length > 120) return fail('label', 'ACC005_A4')
    if (!CATEGORIES.includes(input.category)) return fail('category', 'ACC005_A5')
    if (existsLabelIn(label, input.category, null)) return fail('label', 'ACC005_A3')

    const ts = new Date().toISOString()
    const record = {
        id,
        label,
        category: input.category,
        status: 'ACTIVE' as CodeStatus,
        usageCount: 0,
        createdAt: ts,
        updatedAt: ts
    }
    items.push(record)
    return toDescriptionCode(record)
}

function update(id: string, patch: { label?: string; category?: Category }): DescriptionCode | DomainError {
    const item = items.find(x => x.id === id)
    if (!item) return fail('id', 'ACC005_A1')

    const nextLabel = patch.label !== undefined ? patch.label.trim() : item.label
    const nextCategory = patch.category !== undefined ? patch.category : item.category

    if (patch.label !== undefined) {
        if (!nextLabel) return fail('label', 'ACC005_A3')
        if (nextLabel.length > 120) return fail('label', 'ACC005_A4')
    }
    if (patch.category !== undefined) {
        if (!CATEGORIES.includes(patch.category)) return fail('category', 'ACC005_A5')
        if (item.usageCount > 0) return fail('category', 'ACC005_A8')
    }
    if (existsLabelIn(nextLabel, nextCategory, id)) return fail('label', 'ACC005_A3')

    if (nextLabel === item.label && nextCategory === item.category) {
        return toDescriptionCode(item)
    }

    item.label = nextLabel
    item.category = nextCategory
    item.updatedAt = new Date().toISOString()
    return toDescriptionCode(item)
}

function deactivate(id: string): DescriptionCode | DomainError {
    const item = items.find(x => x.id === id)
    if (!item) return fail('id', 'ACC005_A1')
    if (item.status === 'INACTIVE') return toDescriptionCode(item)
    if (item.usageCount > 0) return fail(null, 'ACC005_A6', {n: item.usageCount})
    if (item.category === 'OPERATING' && countActiveByCategory('OPERATING') === 1) {
        return fail(null, 'ACC005_A9')
    }

    item.status = 'INACTIVE'
    item.updatedAt = new Date().toISOString()
    return toDescriptionCode(item)
}

function reactivate(id: string): DescriptionCode | DomainError {
    const item = items.find(x => x.id === id)
    if (!item) return fail('id', 'ACC005_A1')
    if (item.usageCount > 0) return fail(null, 'ACC005_A7')
    if (item.status === 'ACTIVE') return toDescriptionCode(item)

    item.status = 'ACTIVE'
    item.updatedAt = new Date().toISOString()
    return toDescriptionCode(item)
}

// ============ State ============
export const screenState = ref<ScreenState>('INITIAL')
export const viewMode = ref<ViewMode>('list')
export const selectedId = ref<string | null>(null)
export const editTargetId = ref<string | null>(null)
export const query = reactive<ListQuery>({search: '', category: '', status: '', page: 1, pageSize: 20})
export const listResult = ref<ListResult | null>(null)

// Create form
export const createForm = reactive({id: '', label: '', category: '' as Category | ''})
export const createErrors = reactive({id: '', label: '', category: ''})

// Edit modal
export const editModalOpen = ref(false)
export const editForm = reactive({label: '', category: '' as Category | ''})
export const editErrors = reactive({label: '', category: ''})
export const editUsageCount = ref(0)
export const editUsageNote = ref('')

// Confirm dialog
export const confirmOpen = ref(false)
export const confirmTitle = ref('')
export const confirmBody = ref('')
export const confirmKind = ref<'deactivate' | 'reactivate'>('deactivate')

// Toast
export const toastList = ref<Array<{ id: number; message: string; isError: boolean }>>([])
let toastCounter = 0

// ============ Computed ============
export const hasFilters = computed(() => query.search !== '' || query.category !== '' || query.status !== '')

export const selectedItem = computed(() => {
    if (!selectedId.value) return null
    return listResult.value?.items.find(i => i.id === selectedId.value) ?? null
})

// ============ Actions ============
export async function load(): Promise<void> {
    screenState.value = 'LOADING'
    await new Promise(resolve => setTimeout(resolve, 180))

    try {
        const result = list(query)
        listResult.value = result
        if (result.totalItems === 0) {
            screenState.value = hasFilters.value ? 'EMPTY_FILTERED' : 'EMPTY'
        } else {
            screenState.value = 'LOADED'
        }
    } catch {
        screenState.value = 'ERROR'
    }
}

export function selectRow(id: string) {
    selectedId.value = id
}

export function openCreate() {
    viewMode.value = 'create'
    createForm.id = nextCode()
    createForm.label = ''
    createForm.category = ''
    createErrors.id = ''
    createErrors.label = ''
    createErrors.category = ''
}

export function closeCreate() {
    viewMode.value = 'list'
    load()
}

export function saveCreate(): boolean {
    createErrors.id = ''
    createErrors.label = ''
    createErrors.category = ''

    const result = create({id: createForm.id, label: createForm.label, category: createForm.category as Category})
    if (isDomainErr(result)) {
        if (result.field === 'id') createErrors.id = t(result.key)
        else if (result.field === 'label') createErrors.label = t(result.key)
        else if (result.field === 'category') createErrors.category = t(result.key)
        else showToast(t(result.key), true)
        return false
    }

    selectedId.value = result.id
    query.page = 1
    viewMode.value = 'list'
    load()
    showToast(formatTemplate(t('ACC005_B1'), {code: result.id}), false)
    return true
}

export function resetFilters() {
    query.search = ''
    query.category = ''
    query.status = ''
    query.page = 1
    load()
}

export function openEdit() {
    if (!selectedId.value) {
        showToast(t('ACC005_66'), true)
        return
    }
    const item = listResult.value?.items.find(i => i.id === selectedId.value)
    if (!item) return

    editTargetId.value = item.id
    editForm.label = item.label
    editForm.category = item.category
    editErrors.label = ''
    editErrors.category = ''
    editUsageCount.value = item.usageCount
    editUsageNote.value = item.usageCount > 0
        ? formatTemplate(t('ACC005_72'), {n: item.usageCount})
        : t('ACC005_71')
    editModalOpen.value = true
}

export function closeEdit() {
    editModalOpen.value = false
}

export function saveEdit(): boolean {
    editErrors.label = ''
    editErrors.category = ''

    if (!editTargetId.value) return false
    const result = update(editTargetId.value, {
        label: editForm.label,
        category: editForm.category as Category,
    })

    if (isDomainErr(result)) {
        if (result.field === 'label') editErrors.label = t(result.key)
        else if (result.field === 'category') editErrors.category = t(result.key)
        else showToast(t(result.key), true)
        return false
    }

    editModalOpen.value = false
    load()
    showToast(formatTemplate(t('ACC005_B2'), {code: result.id}), false)
    return true
}

export function runStatusCommand(kind: 'deactivate' | 'reactivate') {
    if (!selectedId.value) {
        showToast(t('ACC005_66'), true)
        return
    }
    const code = selectedId.value
    confirmTitle.value = kind === 'deactivate' ? t('ACC005_80') : t('ACC005_82')
    confirmBody.value = formatTemplate(
        kind === 'deactivate' ? t('ACC005_81') : t('ACC005_83'),
        {code}
    )
    confirmKind.value = kind
    confirmOpen.value = true
}

export function confirmStatusCommand() {
    if (!selectedId.value) return
    const code = selectedId.value

    try {
        let result
        if (confirmKind.value === 'deactivate') {
            result = deactivate(code)
        } else {
            result = reactivate(code)
        }

        if (isDomainErr(result)) {
            showToast(t(result.key), true, result.vars)
            return
        }

        selectedId.value = null
        load()
        showToast(
            formatTemplate(
                confirmKind.value === 'deactivate' ? t('ACC005_B3') : t('ACC005_B4'),
                {code}
            ),
            false
        )
    } catch (err: unknown) {
        const e = err as DomainError
        if (e.isDomainError) showToast(t(e.key), true, e.vars)
    }

    confirmOpen.value = false
}

export function cancelConfirm() {
    confirmOpen.value = false
}

export function showToast(message: string, isError = false, _vars?: Record<string, string | number>) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => {
        toastList.value = toastList.value.filter(t => t.id !== id)
    }, 4000)
}



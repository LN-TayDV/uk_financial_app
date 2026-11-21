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
        'ACC005A_1': 'Danh mục mã mô tả dòng tiền',
        'ACC005A_10': 'Tên mô tả',
        'ACC005A_11': 'Nhóm tổng hợp',
        'ACC005A_12': 'Đăng ký',
        'ACC005A_13': 'Huỷ',
        'ACC005A_14': 'Có dấu * là bắt buộc',
        'ACC005A_15': 'Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền.',
        'ACC005A_16': 'Danh mục mã mô tả dùng cho báo cáo lưu tiền',
        'ACC005A_17': 'Mã',
        'ACC005A_18': 'Tên mô tả',
        'ACC005A_19': 'Nhóm tổng hợp',
        'ACC005A_2': 'Thêm mới',
        'ACC005A_20': 'Trạng thái',
        'ACC005A_21': 'Số lượt đã dùng',
        'ACC005A_22': 'mã đang dùng',
        'ACC005A_23': 'mã ngưng dùng',
        'ACC005A_24': 'mã',
        'ACC005A_25': 'Báo cáo lưu tiền',
        'ACC005A_26': 'Tìm theo mã hoặc tên mô tả',
        'ACC005A_27': 'Tìm trong danh mục mã mô tả',
        'ACC005A_28': 'Nhóm tổng hợp',
        'ACC005A_29': 'Trạng thái',
        'ACC005A_3': 'Sửa',
        'ACC005A_30': 'Tất cả',
        'ACC005A_31': 'Danh mục mã mô tả',
        'ACC005A_32': 'Hoạt động kinh doanh',
        'ACC005A_33': 'Hoạt động đầu tư',
        'ACC005A_34': 'Hoạt động tài trợ',
        'ACC005A_35': 'Đang dùng',
        'ACC005A_36': 'Ngưng dùng',
        'ACC005A_37': 'Đang tải danh mục mã mô tả',
        'ACC005A_38': 'Danh mục chưa có mã nào',
        'ACC005A_39': 'Bấm Thêm mới để đăng ký mã mô tả đầu tiên.',
        'ACC005A_4': 'Ngưng dùng',
        'ACC005A_40': 'Không có mã nào khớp bộ lọc hiện tại',
        'ACC005A_41': 'Không tải được danh mục mã mô tả',
        'ACC005A_42': 'Thử lại',
        'ACC005A_43': 'Hãy chọn một mã trong bảng trước khi dùng chức năng này.',
        'ACC005A_44': 'Chưa chọn mã nào',
        'ACC005A_45': 'Sửa mã mô tả',
        'ACC005A_46': 'Nhóm tổng hợp đang mở vì mã này chưa có lịch sử nào.',
        'ACC005A_47': 'Mã này đã dùng trong {n} lượt ghi nhận nên không thể đổi nhóm tổng hợp.',
        'ACC005A_48': 'Lưu thay đổi',
        'ACC005A_49': 'Ngưng dùng mã này',
        'ACC005A_5': 'Kích hoạt lại',
        'ACC005A_50': 'Mã {code} sẽ không còn xuất hiện trong danh sách chọn.',
        'ACC005A_51': 'Kích hoạt lại mã này',
        'ACC005A_52': 'Mã {code} sẽ trở lại danh sách chọn.',
        'ACC005A_53': 'Huỷ',
        'ACC005A_54': 'Xác nhận',
        'ACC005A_55': 'Trang',
        'ACC005A_56': 'trên',
        'ACC005A_57': 'Trang trước',
        'ACC005A_58': 'Trang sau',
        'ACC005A_59': 'Số dòng mỗi trang',
        'ACC005A_6': 'Xoá bộ lọc',
        'ACC005A_60': 'Không có trang nào',
        'ACC005A_61': 'Mã phải gồm đúng 4 chữ số',
        'ACC005A_62': 'Mã này đã có trong danh mục',
        'ACC005A_63': 'Tên mô tả không được để trống',
        'ACC005A_64': 'Tên mô tả không được vượt quá 120 ký tự',
        'ACC005A_65': 'Vui lòng chọn nhóm tổng hợp',
        'ACC005A_66': 'Không thể ngưng — mã đang được dùng trong {n} lượt ghi nhận',
        'ACC005A_67': 'Không thể kích hoạt lại — mã vẫn đang được dùng',
        'ACC005A_68': 'Không thể đổi nhóm tổng hợ khi mã đã có lịch sử ghi nhận',
        'ACC005A_69': 'Phải giữ ít nhất 1 mã hoạt động kinh doanh đang dùng',
        'ACC005A_7': 'Danh mục mã mô tả',
        'ACC005A_70': 'Đã đăng ký mã {code}',
        'ACC005A_71': 'Đã cập nhật mã {code}',
        'ACC005A_72': 'Đã ngưng mã {code}',
        'ACC005A_73': 'Đã kích hoạt lại mã {code}',
        'ACC005A_74': 'Mã đang được dùng trong lịch sử nên không thể ngưng',
        'ACC005A_8': 'Thêm mã mô tả mới',
        'ACC005A_9': 'Mã'
    },
    en: {
        'ACC005A_1': 'Cash flow description code catalogue',
        'ACC005A_10': 'Description',
        'ACC005A_11': 'Category',
        'ACC005A_12': 'Register',
        'ACC005A_13': 'Cancel',
        'ACC005A_14': 'Fields marked * are required',
        'ACC005A_15': 'Assign one controlled code to every cash flow entry.',
        'ACC005A_16': 'Description code catalogue used by cash flow statements',
        'ACC005A_17': 'Code',
        'ACC005A_18': 'Description',
        'ACC005A_19': 'Category',
        'ACC005A_2': 'Add new',
        'ACC005A_20': 'Status',
        'ACC005A_21': 'Times used',
        'ACC005A_22': 'in use',
        'ACC005A_23': 'deactivated',
        'ACC005A_24': 'codes',
        'ACC005A_25': 'Cash flow statement',
        'ACC005A_26': 'Search by code or description',
        'ACC005A_27': 'Search the description code catalogue',
        'ACC005A_28': 'Category',
        'ACC005A_29': 'Status',
        'ACC005A_3': 'Edit',
        'ACC005A_30': 'All',
        'ACC005A_31': 'Description code catalogue',
        'ACC005A_32': 'Operating activities',
        'ACC005A_33': 'Investing activities',
        'ACC005A_34': 'Financing activities',
        'ACC005A_35': 'Active',
        'ACC005A_36': 'Inactive',
        'ACC005A_37': 'Loading the description code catalogue',
        'ACC005A_38': 'No description codes yet',
        'ACC005A_39': 'Use Add new to register the first description code.',
        'ACC005A_4': 'Deactivate',
        'ACC005A_40': 'No codes match the current filters',
        'ACC005A_41': 'The description code catalogue could not be loaded',
        'ACC005A_42': 'Try again',
        'ACC005A_43': 'Select a code in the table first.',
        'ACC005A_44': 'No code selected',
        'ACC005A_45': 'Edit description code',
        'ACC005A_46': 'Category is editable because this code has no history yet.',
        'ACC005A_47': 'This code is used in {n} recorded entries, so its category cannot be changed.',
        'ACC005A_48': 'Save changes',
        'ACC005A_49': 'Deactivate this code',
        'ACC005A_5': 'Reactivate',
        'ACC005A_50': 'Code {code} will no longer appear in the picker.',
        'ACC005A_51': 'Reactivate this code',
        'ACC005A_52': 'Code {code} will return to the picker.',
        'ACC005A_53': 'Cancel',
        'ACC005A_54': 'Confirm',
        'ACC005A_55': 'Page',
        'ACC005A_56': 'of',
        'ACC005A_57': 'Previous page',
        'ACC005A_58': 'Next page',
        'ACC005A_59': 'Rows per page',
        'ACC005A_6': 'Clear filters',
        'ACC005A_60': 'No pages',
        'ACC005A_61': 'The code must be exactly 4 digits',
        'ACC005A_62': 'This code already exists in the catalogue',
        'ACC005A_63': 'Description is required',
        'ACC005A_64': 'Description must not exceed 120 characters',
        'ACC005A_65': 'Please choose a category',
        'ACC005A_66': 'Cannot deactivate — referenced by {n} recorded entries',
        'ACC005A_67': 'Cannot reactivate — still referenced',
        'ACC005A_68': 'Cannot change the category once the code has history',
        'ACC005A_69': 'Must keep at least one active Operating code',
        'ACC005A_7': 'Description code catalogue',
        'ACC005A_70': 'Registered code {code}',
        'ACC005A_71': 'Updated code {code}',
        'ACC005A_72': 'Deactivated code {code}',
        'ACC005A_73': 'Reactivated code {code}',
        'ACC005A_74': 'This code is referenced by history and cannot be deactivated',
        'ACC005A_8': 'Add a new description code',
        'ACC005A_9': 'Code'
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

    if (!/^[0-9]{4}$/.test(id)) return fail('id', 'ACC005_96')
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
    if (!item) return fail('id', 'ACC005_96')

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
    if (!item) return fail('id', 'ACC005_96')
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
    if (!item) return fail('id', 'ACC005_96')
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



/**
 * ACC 005 — A: Danh mục mã mô tả dòng tiền (Description Code Catalogue)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC005_A')`).
 *
 * Business pattern **PATTERN-005 Master-Detail CRUD** (SPEC §4.1): bảng mã mô tả +
 * filter strip (tìm kiếm, danh mục, trạng thái), phân trang, modal tạo/sửa,
 * confirm ngừng/kích hoạt lại, toast thông báo.
 *
 * Backend: mock — SPEC §7 cần `GET /api/description-codes`,
 * `POST /api/description-codes`, `PUT /api/description-codes/{id}`,
 * `PATCH /api/description-codes/{id}/status`; chưa có endpoint (GAP-ACC005-01).
 *
 * Fixture lấy từ prototype `acc/005/a/acc005.vm.ts` (LOCKED_V2 mock data,
 * 10 dòng) — giữ nguyên giá trị, chỉ đổi sang class ScreenModel.
 *
 * Business rule (SPEC §4–§9, khớp BR-ACC-005):
 *   - BR-ACC005-001 — mã phải đúng 4 chữ số (`^[0-9]{4}$`).
 *   - BR-ACC005-002 — mã không được trùng.
 *   - BR-ACC005-003 — label không được trống, tối đa 120 ký tự.
 *   - BR-ACC005-004 — category phải hợp lệ (OPERATING/INVESTING/FINANCING).
 *   - BR-ACC005-005 — label không được trùng trong cùng category.
 *   - BR-ACC005-006 — không thể ngưng mã có usageCount > 0.
 *   - BR-ACC005-007 — không thể đổi category khi usageCount > 0.
 *   - BR-ACC005-008 — phải giữ ít nhất 1 mã OPERATING đang dùng.
 *   - BR-ACC005-009 — phân trang thực (page/pageSize, goPage, prev/next).
 *   - BR-ACC005-010 — sort theo id tăng dần.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export type Category = 'OPERATING' | 'INVESTING' | 'FINANCING';
export type CodeStatus = 'ACTIVE' | 'INACTIVE';

export interface DescriptionCode {
    id: string;
    label: string;
    category: Category;
    status: CodeStatus;
    usageCount: number;
    isCategoryLocked: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ListQuery {
    search: string;
    category: Category | '';
    status: CodeStatus | '';
    page: number;
    pageSize: number;
}

export interface ListResult {
    items: DescriptionCode[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    totalActive: number;
    totalInactive: number;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'EMPTY_FILTERED' | 'ERROR';
export type ViewMode = 'list' | 'create';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'ACC005A_1': 'Danh mục mã mô tả dòng tiền',
    'ACC005A_2': 'Thêm mới',
    'ACC005A_3': 'Sửa',
    'ACC005A_4': 'Ngưng dùng',
    'ACC005A_5': 'Kích hoạt lại',
    'ACC005A_6': 'Xoá bộ lọc',
    'ACC005A_7': 'Danh mục mã mô tả',
    'ACC005A_8': 'Thêm mã mô tả mới',
    'ACC005A_9': 'Mã',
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
    'ACC005A_50': 'Kích hoạt lại mã này',
    'ACC005A_51': 'Mã {code} sẽ không còn xuất hiện trong danh sách chọn.',
    'ACC005A_52': 'Mã {code} sẽ trở lại danh sách chọn.',
    'ACC005A_53': 'Huỷ',
    'ACC005A_54': 'Xác nhận',
    'ACC005A_55': 'Trang',
    'ACC005A_56': 'trên',
    'ACC005A_57': 'Trang trước',
    'ACC005A_58': 'Trang sau',
    'ACC005A_59': 'Số dòng mỗi trang',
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
    'ACC005A_70': 'Đã đăng ký mã {code}',
    'ACC005A_71': 'Đã cập nhật mã {code}',
    'ACC005A_72': 'Đã ngưng mã {code}',
    'ACC005A_73': 'Đã kích hoạt lại mã {code}',
    'ACC005A_74': 'Mã đang được dùng trong lịch sử nên không thể ngưng',
    'ACC005A_90': 'Trang',
    'ACC005A_91': 'trên',
    'ACC005A_92': 'Trang trước',
    'ACC005A_93': 'Trang sau',
    'ACC005A_94': 'Số dòng mỗi trang',
    'ACC005A_95': 'trang',
} as const;

export const I18N_EN: Record<string, string> = {
    'ACC005A_1': 'Cash flow description code catalogue',
    'ACC005A_2': 'Add new',
    'ACC005A_3': 'Edit',
    'ACC005A_4': 'Deactivate',
    'ACC005A_5': 'Reactivate',
    'ACC005A_6': 'Clear filters',
    'ACC005A_7': 'Description code catalogue',
    'ACC005A_8': 'Add a new description code',
    'ACC005A_9': 'Code',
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
    'ACC005A_50': 'Reactivate this code',
    'ACC005A_51': 'Code {code} will no longer appear in the picker.',
    'ACC005A_52': 'Code {code} will return to the picker.',
    'ACC005A_53': 'Cancel',
    'ACC005A_54': 'Confirm',
    'ACC005A_55': 'Page',
    'ACC005A_56': 'of',
    'ACC005A_57': 'Previous page',
    'ACC005A_58': 'Next page',
    'ACC005A_59': 'Rows per page',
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
    'ACC005A_70': 'Registered code {code}',
    'ACC005A_71': 'Updated code {code}',
    'ACC005A_72': 'Deactivated code {code}',
    'ACC005A_73': 'Reactivated code {code}',
    'ACC005A_74': 'This code is referenced by history and cannot be deactivated',
    'ACC005A_90': 'Page',
    'ACC005A_91': 'of',
    'ACC005A_92': 'Previous page',
    'ACC005A_93': 'Next page',
    'ACC005A_94': 'Rows per page',
    'ACC005A_95': 'pages',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Category/Status helpers ============

export const CATEGORIES: Category[] = ['OPERATING', 'INVESTING', 'FINANCING'];

export function categoryLabel(cat: Category): string {
    const map: Record<Category, I18nKey> = {
        OPERATING: 'ACC005A_32',
        INVESTING: 'ACC005A_33',
        FINANCING: 'ACC005A_34',
    };
    return t(map[cat]);
}

export function statusLabel(status: CodeStatus): string {
    return t(status === 'ACTIVE' ? 'ACC005A_35' : 'ACC005A_36');
}

export function statusMark(status: CodeStatus): string {
    return status === 'ACTIVE' ? '\u25CF' : '\u25CB';
}

// ============ Mock Data Store (LOCKED_V2 fixture) ============

let items: DescriptionCode[] = [
    {
        id: '0001',
        label: 'Chi phí cuối kỳ',
        category: 'OPERATING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-09-15T10:30:00Z',
    },
    {
        id: '0002',
        label: 'Đầu tư cổ phiếu',
        category: 'INVESTING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0003',
        label: 'Vay ngân hàng',
        category: 'FINANCING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0004',
        label: 'Trả lương',
        category: 'OPERATING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0005',
        label: 'Mua thiết bị',
        category: 'INVESTING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0006',
        label: 'Thu tiền bán hàng',
        category: 'OPERATING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0007',
        label: 'Chi trả nhà cung cấp',
        category: 'OPERATING',
        status: 'ACTIVE',
        usageCount: 1,
        isCategoryLocked: true,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
    },
    {
        id: '0008',
        label: 'Hoàn tất danh mục cũ',
        category: 'OPERATING',
        status: 'INACTIVE',
        usageCount: 0,
        isCategoryLocked: false,
        createdAt: '2026-07-15T09:00:00Z',
        updatedAt: '2026-07-20T09:00:00Z',
    },
    {
        id: '0009',
        label: 'Dự phòng tài chính',
        category: 'FINANCING',
        status: 'INACTIVE',
        usageCount: 0,
        isCategoryLocked: false,
        createdAt: '2026-07-15T09:00:00Z',
        updatedAt: '2026-07-20T09:00:00Z',
    },
    {
        id: '0010',
        label: 'Đầu tư trái phiếu',
        category: 'INVESTING',
        status: 'ACTIVE',
        usageCount: 0,
        isCategoryLocked: false,
        createdAt: '2026-09-01T09:00:00Z',
        updatedAt: '2026-09-01T09:00:00Z',
    },
];

function exists(id: string): boolean {
    return items.some((x) => x.id === id);
}

function existsLabelIn(label: string, category: Category, exceptId: string | null): boolean {
    return items.some((x) => x.label === label && x.category === category && x.id !== exceptId);
}

function countActiveByCategory(cat: Category): number {
    return items.filter((x) => x.category === cat && x.status === 'ACTIVE').length;
}

function nextCode(): string {
    let max = 0;
    items.forEach((x) => {
        const n = parseInt(x.id, 10);
        if (!isNaN(n) && n > max) {
            max = n;
        }
    });
    return String(Math.min(max + 1, 9999)).padStart(4, '0');
}

// ============ Domain Operations ============

interface DomainError {
    isDomainError: true;
    field: string | null;
    key: I18nKey;
    vars: Record<string, string | number>;
}

function fail(field: string | null, key: I18nKey, vars: Record<string, string | number> = {}): DomainError {
    return {isDomainError: true, field, key, vars};
}

function isDomainErr(r: DescriptionCode | DomainError): r is DomainError {
    return (r as DomainError).isDomainError === true;
}

function toDescriptionCode(row: DescriptionCode): DescriptionCode {
    return {
        ...row,
        usageCount: Math.max(0, row.usageCount),
        isCategoryLocked: row.usageCount > 0,
    };
}

function list(query: ListQuery): ListResult {
    let rows = items.map(toDescriptionCode);

    if (query.search) {
        const needle = query.search.toLocaleLowerCase();
        rows = rows.filter(
            (r) => r.id.toLocaleLowerCase().includes(needle) || r.label.toLocaleLowerCase().includes(needle),
        );
    }
    if (query.category) {
        rows = rows.filter((r) => r.category === query.category);
    }
    if (query.status) {
        rows = rows.filter((r) => r.status === query.status);
    }

    rows.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

    const totalItems = rows.length;
    const totalActive = rows.filter((r) => r.status === 'ACTIVE').length;
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / query.pageSize);
    let page = Math.max(1, query.page);
    if (totalPages > 0 && page > totalPages) {
        page = totalPages;
    }

    const offset = (page - 1) * query.pageSize;

    return {
        items: rows.slice(offset, offset + query.pageSize),
        page,
        pageSize: query.pageSize,
        totalItems,
        totalPages,
        totalActive,
        totalInactive: totalItems - totalActive,
    };
}

function create(input: {id: string; label: string; category: Category}): DescriptionCode | DomainError {
    const id = input.id.trim();
    const label = input.label.trim();

    if (!/^[0-9]{4}$/.test(id)) {
        return fail('id', 'ACC005A_61');
    }
    if (exists(id)) {
        return fail('id', 'ACC005A_62');
    }
    if (!label) {
        return fail('label', 'ACC005A_63');
    }
    if (label.length > 120) {
        return fail('label', 'ACC005A_64');
    }
    if (!CATEGORIES.includes(input.category)) {
        return fail('category', 'ACC005A_65');
    }
    if (existsLabelIn(label, input.category, null)) {
        return fail('label', 'ACC005A_62');
    }

    const ts = new Date().toISOString();
    const record: DescriptionCode = {
        id,
        label,
        category: input.category,
        status: 'ACTIVE',
        usageCount: 0,
        isCategoryLocked: false,
        createdAt: ts,
        updatedAt: ts,
    };
    items.push(record);
    return toDescriptionCode(record);
}

function update(
    id: string,
    patch: {label?: string; category?: Category},
): DescriptionCode | DomainError {
    const item = items.find((x) => x.id === id);
    if (!item) {
        return fail('id', 'ACC005A_61');
    }

    const nextLabel = patch.label !== undefined ? patch.label.trim() : item.label;
    const nextCategory = patch.category !== undefined ? patch.category : item.category;

    if (patch.label !== undefined) {
        if (!nextLabel) {
            return fail('label', 'ACC005A_63');
        }
        if (nextLabel.length > 120) {
            return fail('label', 'ACC005A_64');
        }
    }
    if (patch.category !== undefined) {
        if (!CATEGORIES.includes(patch.category)) {
            return fail('category', 'ACC005A_65');
        }
        if (item.usageCount > 0) {
            return fail('category', 'ACC005A_68');
        }
    }
    if (existsLabelIn(nextLabel, nextCategory, id)) {
        return fail('label', 'ACC005A_62');
    }

    if (nextLabel === item.label && nextCategory === item.category) {
        return toDescriptionCode(item);
    }

    item.label = nextLabel;
    item.category = nextCategory;
    item.updatedAt = new Date().toISOString();
    return toDescriptionCode(item);
}

function deactivate(id: string): DescriptionCode | DomainError {
    const item = items.find((x) => x.id === id);
    if (!item) {
        return fail('id', 'ACC005A_61');
    }
    if (item.status === 'INACTIVE') {
        return toDescriptionCode(item);
    }
    if (item.usageCount > 0) {
        return fail(null, 'ACC005A_66', {n: item.usageCount});
    }
    if (item.category === 'OPERATING' && countActiveByCategory('OPERATING') === 1) {
        return fail(null, 'ACC005A_69');
    }

    item.status = 'INACTIVE';
    item.updatedAt = new Date().toISOString();
    return toDescriptionCode(item);
}

function reactivate(id: string): DescriptionCode | DomainError {
    const item = items.find((x) => x.id === id);
    if (!item) {
        return fail('id', 'ACC005A_61');
    }
    if (item.usageCount > 0) {
        return fail(null, 'ACC005A_67');
    }
    if (item.status === 'ACTIVE') {
        return toDescriptionCode(item);
    }

    item.status = 'ACTIVE';
    item.updatedAt = new Date().toISOString();
    return toDescriptionCode(item);
}

// ============ Screen Registration ============

const ACC005_A_REG = defineScreenRegistration({
    path: 'acc/005/a',
    layout: {screenTitle: 'ACC 005 — Danh mục mã mô tả'},
});

// ============ ViewModel ============

@Bean(ACC005_A_REG)
export class Acc005A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly viewMode = ref<ViewMode>('list');
    readonly selectedId = ref<string | null>(null);
    readonly editTargetId = ref<string | null>(null);
    readonly editModalOpen = ref(false);
    readonly confirmOpen = ref(false);
    readonly confirmTitle = ref('');
    readonly confirmBody = ref('');
    readonly confirmKind = ref<'deactivate' | 'reactivate'>('deactivate');

    readonly query = reactive<ListQuery>({search: '', category: '', status: '', page: 1, pageSize: 20});

    readonly listResult = ref<ListResult | null>(null);

    // Create form
    readonly createForm = reactive({id: '', label: '', category: '' as Category | ''});
    readonly createErrors = reactive({id: '', label: '', category: ''});

    // Edit modal
    readonly editForm = reactive({label: '', category: '' as Category | ''});
    readonly editErrors = reactive({label: '', category: ''});
    readonly editUsageCount = ref(0);
    readonly editUsageNote = ref('');

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly hasFilters = computed(() => this.query.search !== '' || this.query.category !== '' || this.query.status !== '');

    readonly selectedItem = computed(() => {
        if (!this.selectedId.value) {
            return null;
        }
        return this.listResult.value?.items.find((i) => i.id === this.selectedId.value) ?? null;
    });

    readonly categoryOptions = computed(() =>
        CATEGORIES.map((c) => ({value: c, label: categoryLabel(c)})),
    );
    readonly statusOptions = computed(() => [
        {value: 'ACTIVE', label: statusLabel('ACTIVE')},
        {value: 'INACTIVE', label: statusLabel('INACTIVE')},
    ]);
    readonly pageSizeOptions = computed(() => [20, 50, 100]);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(): Promise<void> {
        this.screenState.value = 'LOADING';
        await new Promise((resolve) => setTimeout(resolve, 180));

        try {
            const result = list(this.query);
            this.listResult.value = result;
            if (result.totalItems === 0) {
                this.screenState.value = this.hasFilters.value ? 'EMPTY_FILTERED' : 'EMPTY';
            } else {
                this.screenState.value = 'LOADED';
            }
        } catch {
            this.screenState.value = 'ERROR';
        }
    }

    selectRow(id: string): void {
        this.selectedId.value = id;
    }

    openCreate(): void {
        this.viewMode.value = 'create';
        this.createForm.id = nextCode();
        this.createForm.label = '';
        this.createForm.category = '';
        this.createErrors.id = '';
        this.createErrors.label = '';
        this.createErrors.category = '';
    }

    closeCreate(): void {
        this.viewMode.value = 'list';
        void this.load();
    }

    saveCreate(): boolean {
        this.createErrors.id = '';
        this.createErrors.label = '';
        this.createErrors.category = '';

        const result = create({
            id: this.createForm.id,
            label: this.createForm.label,
            category: this.createForm.category as Category,
        });
        if (isDomainErr(result)) {
            if (result.field === 'id') {
                this.createErrors.id = t(result.key);
            } else if (result.field === 'label') {
                this.createErrors.label = t(result.key);
            } else if (result.field === 'category') {
                this.createErrors.category = t(result.key);
            } else {
                this.showToast(t(result.key), true);
            }
            return false;
        }

        this.selectedId.value = result.id;
        this.query.page = 1;
        this.viewMode.value = 'list';
        void this.load();
        this.showToast(formatTemplate(t('ACC005A_70'), {code: result.id}), false);
        return true;
    }

    resetFilters(): void {
        this.query.search = '';
        this.query.category = '';
        this.query.status = '';
        this.query.page = 1;
        void this.load();
    }

    openEdit(): void {
        if (!this.selectedId.value) {
            this.showToast(t('ACC005A_43'), true);
            return;
        }
        const item = this.listResult.value?.items.find((i) => i.id === this.selectedId.value);
        if (!item) {
            return;
        }

        this.editTargetId.value = item.id;
        this.editForm.label = item.label;
        this.editForm.category = item.category;
        this.editErrors.label = '';
        this.editErrors.category = '';
        this.editUsageCount.value = item.usageCount;
        this.editUsageNote.value = item.usageCount > 0
            ? formatTemplate(t('ACC005A_47'), {n: item.usageCount})
            : t('ACC005A_46');
        this.editModalOpen.value = true;
    }

    closeEdit(): void {
        this.editModalOpen.value = false;
    }

    saveEdit(): boolean {
        this.editErrors.label = '';
        this.editErrors.category = '';

        if (!this.editTargetId.value) {
            return false;
        }
        const result = update(this.editTargetId.value, {
            label: this.editForm.label,
            category: this.editForm.category as Category,
        });

        if (isDomainErr(result)) {
            if (result.field === 'label') {
                this.editErrors.label = t(result.key);
            } else if (result.field === 'category') {
                this.editErrors.category = t(result.key);
            } else {
                this.showToast(t(result.key), true);
            }
            return false;
        }

        this.editModalOpen.value = false;
        void this.load();
        this.showToast(formatTemplate(t('ACC005A_71'), {code: result.id}), false);
        return true;
    }

    runStatusCommand(kind: 'deactivate' | 'reactivate'): void {
        if (!this.selectedId.value) {
            this.showToast(t('ACC005A_43'), true);
            return;
        }
        const code = this.selectedId.value;
        this.confirmTitle.value = kind === 'deactivate' ? t('ACC005A_4') : t('ACC005A_5');
        this.confirmBody.value = formatTemplate(
            kind === 'deactivate' ? t('ACC005A_66') : t('ACC005A_67'),
            {code},
        );
        this.confirmKind.value = kind;
        this.confirmOpen.value = true;
    }

    confirmStatusCommand(): void {
        if (!this.selectedId.value) {
            return;
        }
        const code = this.selectedId.value;

        try {
            let result: DescriptionCode | DomainError;
            if (this.confirmKind.value === 'deactivate') {
                result = deactivate(code);
            } else {
                result = reactivate(code);
            }

            if (isDomainErr(result)) {
                this.showToast(t(result.key), true, result.vars);
                return;
            }

            this.selectedId.value = null;
            void this.load();
            this.showToast(
                formatTemplate(
                    this.confirmKind.value === 'deactivate' ? t('ACC005A_72') : t('ACC005A_73'),
                    {code},
                ),
                false,
            );
        } catch (err: unknown) {
            const e = err as DomainError;
            if (e.isDomainError) {
                this.showToast(t(e.key), true, e.vars);
            }
        }

        this.confirmOpen.value = false;
    }

    cancelConfirm(): void {
        this.confirmOpen.value = false;
    }

    showToast(message: string, isError = false, _vars?: Record<string, string | number>): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}

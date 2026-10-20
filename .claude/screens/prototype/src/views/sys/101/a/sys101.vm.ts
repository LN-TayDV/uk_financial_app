import {currentLang} from '@/composables/useLanguage'

/**
 * SYS101 ViewModel — Cấu hình doanh nghiệp (Company profile + configuration status board)
 *
 * Capability: C1 — `CompanyProfile` (aggregate root của nhóm SYS) + tổng hợp trạng thái C2–C6.
 * Contract:   `GET/PUT /api/v1/sys/enterprise` → `uk.core/fixtures/api_registry/sys-enterprise-profile.json`
 *             (`enterprise{name, taxId, address, industryCode, industryLabel, entityType, bctcCircular, fiscalYearStartMonth}`)
 * Output:     `PUT /api/v1/sys/enterprise`; status strip đọc 5 nguồn còn lại.
 *
 * Quy tắc áp dụng (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS101-01 — MST 10 hoặc 13 chữ số.
 *   - BR-SYS101-02 — đổi chế độ BCTC → modal xác nhận + nhắc remap dòng BCTC (DAT-002).
 *   - BR-SYS101-04 — tên pháp lý bắt buộc, 1–200 ký tự.
 *   - BR-SYS101-06 — `industryCode` 4 hoặc 5 chữ số nếu có.
 *   - BR-SYS101-07 — `fiscalYearStartMonth` ∈ 1–12.
 *
 * ⚠ DOMAIN_GAP-03 — các trường domain cũ (SĐKKD, email KTT, điện thoại, đại diện pháp luật,
 *   ngày niêm yết, quận/thành phố tách riêng) **không có trong contract** → không đưa vào form MVP.
 * ⚠ DOMAIN_GAP-04 — `entityType` trong contract chỉ có `SME`; enum 8 giá trị của domain chưa được backend hiểu.
 */

import {computed, reactive, ref} from 'vue'
import {
    getCoaDefaults,
    getCurrentPeriod,
    getDisplayPolicy,
    getEnterpriseProfile,
    getRbacMatrix,
    getTaxParams,
    updateEnterpriseProfile,
} from '@/services/sysApi'
import type {EnterpriseProfile} from '@/services/sysFixtures'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'

export interface FormErrors {
    name?: string
    taxId?: string
    industryCode?: string
    fiscalYearStartMonth?: string
}

/** Một ô trong status strip — giá trị hiện hành của 1 capability. */
export interface StatusTile {
    key: string
    capability: string
    label: string
    value: string
    detail: string
    /** Screen ID để cross-link; null = không có màn con. */
    targetScreen: string | null
    /** true = chưa nạp được dữ liệu của tile đó. */
    unavailable: boolean
}

// ============ i18n ============

export const i18n = {
    vi: {
        SYS101_TITLE: 'Cấu hình doanh nghiệp',
        SYS101_SUBTITLE: 'Danh tính pháp lý, chế độ BCTC và trạng thái cấu hình hệ thống',
        SYS101_LOADING: 'Đang tải…',
        SYS101_ERROR: 'Đã xảy ra lỗi',
        SYS101_SAVE: 'Lưu',
        SYS101_CANCEL: 'Hủy',
        SYS101_SECTION_STATUS: 'Trạng thái cấu hình',
        SYS101_SECTION_IDENTITY: 'Thông tin pháp lý',
        SYS101_SECTION_REGIME: 'Chế độ báo cáo tài chính',
        SYS101_SECTION_INDUSTRY: 'Ngành nghề',
        SYS101_NAME: 'Tên pháp lý',
        SYS101_TAX_ID: 'Mã số thuế',
        SYS101_ADDRESS: 'Địa chỉ trụ sở',
        SYS101_ENTITY_TYPE: 'Loại hình doanh nghiệp',
        SYS101_CIRCULAR: 'Thông tư BCTC áp dụng',
        SYS101_FISCAL_MONTH: 'Tháng bắt đầu năm tài chính',
        SYS101_INDUSTRY_CODE: 'Mã ngành VSICP',
        SYS101_INDUSTRY_LABEL: 'Tên ngành',
        SYS101_TILE_C2: 'Tham số thuế mô hình',
        SYS101_TILE_C3: 'Phân quyền màn hình',
        SYS101_TILE_C4: 'Kỳ phân tích',
        SYS101_TILE_C5: 'Chính sách hiển thị',
        SYS101_TILE_C6: 'TK thanh khoản mặc định',
        SYS101_TILE_UNAVAILABLE: 'Không tải được',
        SYS101_SAVED: 'Đã lưu cấu hình doanh nghiệp',
        SYS101_BROADCAST: 'Các màn hình liên quan sẽ dùng cấu hình mới.',
        SYS101_ERROR_RETRY: 'Không lưu được cấu hình doanh nghiệp.',
        SYS101_CHANGES_DISCARDED: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        SYS101_RETRY: 'Thử lại',
        SYS101_HINT: 'Cấu hình doanh nghiệp áp dụng cho toàn hệ thống.',
        SYS101_ERROR_NAME: 'Tên pháp lý là bắt buộc, tối đa 200 ký tự.',
        SYS101_ERROR_TAX_ID: 'Mã số thuế phải có 10 hoặc 13 chữ số.',
        SYS101_ERROR_INDUSTRY_CODE: 'Mã ngành VSICP phải có 4 hoặc 5 chữ số.',
        SYS101_ERROR_FISCAL_MONTH: 'Tháng bắt đầu năm tài chính phải từ 1 đến 12.',
        SYS101_ERROR_CIRCULAR_LOCKED: 'Thông tư BCTC không được đổi nếu chưa xác nhận remap dòng BCTC.',
        SYS101_CONFIRM_CIRCULAR: 'Đổi thông tư BCTC sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Tiếp tục?',
        SYS101_CONFIRM_TITLE: 'Xác nhận đổi chế độ BCTC',
        SYS101_CONFIRM_BODY: 'Đổi thông tư BCTC sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Số liệu cũ không bị xoá.',
        SYS101_CONFIRM_ACCEPT: 'Áp dụng',
        SYS101_CONFIRM_CANCEL: 'Huỷ',
        SYS101_GAP_ENTITY_TYPE: 'Contract hiện chỉ hiểu giá trị "SME" (DOMAIN_GAP-04).',
        SYS101_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
    },
    en: {
        SYS101_TITLE: 'Company configuration',
        SYS101_SUBTITLE: 'Legal identity, reporting regime and system configuration status',
        SYS101_LOADING: 'Loading…',
        SYS101_ERROR: 'Something went wrong',
        SYS101_SAVE: 'Save',
        SYS101_CANCEL: 'Cancel',
        SYS101_SECTION_STATUS: 'Configuration status',
        SYS101_SECTION_IDENTITY: 'Legal information',
        SYS101_SECTION_REGIME: 'Financial reporting regime',
        SYS101_SECTION_INDUSTRY: 'Industry',
        SYS101_NAME: 'Legal name',
        SYS101_TAX_ID: 'Tax ID',
        SYS101_ADDRESS: 'Head office address',
        SYS101_ENTITY_TYPE: 'Entity type',
        SYS101_CIRCULAR: 'Applied accounting circular',
        SYS101_FISCAL_MONTH: 'Fiscal year start month',
        SYS101_INDUSTRY_CODE: 'ICS code',
        SYS101_INDUSTRY_LABEL: 'Industry name',
        SYS101_TILE_C2: 'Model tax parameters',
        SYS101_TILE_C3: 'Screen permissions',
        SYS101_TILE_C4: 'Analysis period',
        SYS101_TILE_C5: 'Display policy',
        SYS101_TILE_C6: 'Default liquidity account',
        SYS101_TILE_UNAVAILABLE: 'Unavailable',
        SYS101_SAVED: 'Company configuration saved',
        SYS101_BROADCAST: 'Related screens will use the new configuration.',
        SYS101_ERROR_RETRY: 'Could not save the company configuration.',
        SYS101_CHANGES_DISCARDED: 'You have unsaved changes. Discard?',
        SYS101_RETRY: 'Retry',
        SYS101_HINT: 'The company configuration applies across the whole system.',
        SYS101_ERROR_NAME: 'Legal name is required, max 200 characters.',
        SYS101_ERROR_TAX_ID: 'Tax ID must have 10 or 13 digits.',
        SYS101_ERROR_INDUSTRY_CODE: 'ICS code must have 4 or 5 digits.',
        SYS101_ERROR_FISCAL_MONTH: 'Fiscal year start month must be between 1 and 12.',
        SYS101_ERROR_CIRCULAR_LOCKED: 'The accounting circular cannot change without confirming the BCTC remap.',
        SYS101_CONFIRM_CIRCULAR: 'Changing the accounting circular affects BCTC line mapping on DAT-002. Continue?',
        SYS101_CONFIRM_TITLE: 'Confirm regime change',
        SYS101_CONFIRM_BODY: 'Changing the accounting circular affects BCTC line mapping on DAT-002. Existing data is not deleted.',
        SYS101_CONFIRM_ACCEPT: 'Apply',
        SYS101_CONFIRM_CANCEL: 'Cancel',
        SYS101_GAP_ENTITY_TYPE: 'The contract only understands the value "SME" (DOMAIN_GAP-04).',
        SYS101_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ Options ============

export const ENTITY_TYPE_OPTIONS = [
    {value: 'SME', label: 'Doanh nghiệp nhỏ và vừa'},
    {value: 'TNHH_2TV_PLUS', label: 'Công ty TNHH 2 thành viên trở lên'},
    {value: 'TNHH_1TV', label: 'Công ty TNHH 1 thành viên'},
    {value: 'CTCP', label: 'Công ty cổ phần'},
    {value: 'DNNN', label: 'Doanh nghiệp nhà nước'},
    {value: 'HOP_TAC', label: 'Hợp tác xã'},
    {value: 'TAM', label: 'Doanh nghiệp tư nhân'},
    {value: 'KHAC', label: 'Khác'},
]

export const CIRCULAR_OPTIONS = [
    {value: 'TT99', label: 'TT 99/2025/TT-BTC'},
    {value: 'TT200', label: 'TT 200/2014/TT-BTC'},
    {value: 'TT133', label: 'TT 133/2016/TT-BTC'},
]

export const FISCAL_MONTH_OPTIONS = Array.from({length: 12}, (_, i) => ({
    value: String(i + 1),
    label: `Tháng ${i + 1}`,
}))

/** Mã ngành được backend hiểu duy nhất (GAP-04) — các mức khác chỉ là dữ liệu hiển thị. */
export const CONTRACT_ENTITY_TYPE = 'SME'

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const form = reactive<EnterpriseProfile>({
    name: '',
    taxId: '',
    address: '',
    industryCode: '',
    industryLabel: '',
    entityType: '',
    bctcCircular: '',
    fiscalYearStartMonth: 1,
})
export const original = reactive<EnterpriseProfile>({...form})
export const errors = reactive<FormErrors>({})
export const hasChanges = ref(false)
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

/** Modal xác nhận đổi chế độ BCTC — BR-SYS101-02. */
export const circularConfirmOpen = ref(false)
export const pendingCircular = ref<string>('')

/** Trạng thái tóm tắt của C2–C6. */
export const tiles = ref<StatusTile[]>([])
export const statusLoading = ref(false)

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')

export const canSave = computed((): boolean => {
    return (state.value === 'LOADED' || state.value === 'DIRTY') && hasChanges.value
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS101_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS101_ERROR')
        case 'SAVED': return t('SYS101_SAVED')
        default: return ''
    }
})

export function errorFor(field: keyof FormErrors): string | undefined {
    return errors[field]
}

// ============ Validation ============

export function validateForm(): FormErrors {
    const next: FormErrors = {}

    // BR-SYS101-04
    const name = form.name.trim()
    if (!name || name.length > 200) {
        next.name = t('SYS101_ERROR_NAME')
    }

    // BR-SYS101-01
    if (!/^\d{10}$/.test(form.taxId.trim()) && !/^\d{13}$/.test(form.taxId.trim())) {
        next.taxId = t('SYS101_ERROR_TAX_ID')
    }

    // BR-SYS101-06
    if (form.industryCode.trim() && !/^\d{4,5}$/.test(form.industryCode.trim())) {
        next.industryCode = t('SYS101_ERROR_INDUSTRY_CODE')
    }

    // BR-SYS101-07
    const month = Number(form.fiscalYearStartMonth)
    if (!Number.isInteger(month) || month < 1 || month > 12) {
        next.fiscalYearStartMonth = t('SYS101_ERROR_FISCAL_MONTH')
    }

    return next
}

// ============ Actions ============

function assign(target: EnterpriseProfile, source: EnterpriseProfile) {
    Object.assign(target, source)
}

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null

    try {
        const res = await getEnterpriseProfile()
        assign(form, res.enterprise)
        assign(original, res.enterprise)
        hasChanges.value = false
        state.value = 'LOADED'
        await loadStatus()
    } catch (e) {
        loadError.value = t('SYS101_ERROR')
        state.value = 'ERROR'
    }
}

/** Nạp trạng thái tóm tắt của C2–C6 cho status strip. */
export async function loadStatus(): Promise<void> {
    statusLoading.value = true

    const [tax, rbac, period, locale, coa] = await Promise.allSettled([
        getTaxParams(),
        getRbacMatrix(),
        getCurrentPeriod(),
        getDisplayPolicy(),
        getCoaDefaults(),
    ])

    const next: StatusTile[] = []

    // C2 — tham số thuế
    if (tax.status === 'fulfilled') {
        const current = tax.value.citLadder.find(e => e.current) ?? tax.value.citLadder[0]
        next.push({
            key: 'C2',
            capability: 'C2',
            label: t('SYS101_TILE_C2'),
            value: current ? `${current.citPct}% (${current.year})` : '—',
            detail: `1−T = ${(1 - (current?.citPct ?? 0) / 100).toFixed(2)}`,
            targetScreen: 'SYS-102',
            unavailable: false,
        })
    } else {
        next.push(unavailableTile('C2', t('SYS101_TILE_C2'), 'SYS-102'))
    }

    // C3 — phân quyền
    if (rbac.status === 'fulfilled') {
        next.push({
            key: 'C3',
            capability: 'C3',
            label: t('SYS101_TILE_C3'),
            value: `${rbac.value.roles.length} vai trò`,
            detail: `${rbac.value.matrix.length} nhóm màn hình`,
            targetScreen: 'SYS-104',
            unavailable: false,
        })
    } else {
        next.push(unavailableTile('C3', t('SYS101_TILE_C3'), 'SYS-104'))
    }

    // C4 — kỳ phân tích
    if (period.status === 'fulfilled') {
        next.push({
            key: 'C4',
            capability: 'C4',
            label: t('SYS101_TILE_C4'),
            value: period.value.periodId,
            detail: period.value.periodLabel,
            targetScreen: 'SYS-105',
            unavailable: false,
        })
    } else {
        next.push(unavailableTile('C4', t('SYS101_TILE_C4'), 'SYS-105'))
    }

    // C5 — chính sách hiển thị
    if (locale.status === 'fulfilled') {
        next.push({
            key: 'C5',
            capability: 'C5',
            label: t('SYS101_TILE_C5'),
            value: locale.value.locale,
            detail: `${locale.value.dateFormat} · ${locale.value.numberFormat} ${locale.value.currencySymbol}`,
            targetScreen: 'SYS-106',
            unavailable: false,
        })
    } else {
        next.push(unavailableTile('C5', t('SYS101_TILE_C5'), 'SYS-106'))
    }

    // C6 — tài khoản thanh khoản mặc định
    if (coa.status === 'fulfilled') {
        const acc = coa.value.cashAccounts.find(a => a.accountId === coa.value.defaultCf01AccountId)
        next.push({
            key: 'C6',
            capability: 'C6',
            label: t('SYS101_TILE_C6'),
            value: acc ? acc.bank : '—',
            detail: acc ? acc.accountId : coa.value.defaultCf01AccountId,
            targetScreen: 'SYS-103',
            unavailable: false,
        })
    } else {
        next.push(unavailableTile('C6', t('SYS101_TILE_C6'), 'SYS-103'))
    }

    tiles.value = next
    statusLoading.value = false
}

function unavailableTile(key: string, label: string, targetScreen: string | null): StatusTile {
    return {
        key,
        capability: key,
        label,
        value: t('SYS101_TILE_UNAVAILABLE'),
        detail: '',
        targetScreen,
        unavailable: true,
    }
}

export function onFieldChange(): void {
    clearErrors()
    Object.assign(errors, validateForm())
    hasChanges.value = true
    state.value = 'DIRTY'
}

/** Xoá toàn bộ lỗi cũ trước khi gán lỗi mới — tránh lỗi "dính" khi người dùng sửa lại. */
function clearErrors(): void {
    Object.keys(errors).forEach(k => delete errors[k as keyof FormErrors])
}

/**
 * BR-SYS101-02 — đổi chế độ BCTC phải qua modal xác nhận.
 * Nếu huỷ modal, trả về về giá trị cũ.
 */
export function onCircularChange(next: string): void {
    if (next === original.bctcCircular) {
        form.bctcCircular = next
        onFieldChange()
        return
    }
    pendingCircular.value = next
    circularConfirmOpen.value = true
}

export function confirmCircularChange(): void {
    form.bctcCircular = pendingCircular.value
    circularConfirmOpen.value = false
    pendingCircular.value = ''
    onFieldChange()
}

export function cancelCircularChange(): void {
    circularConfirmOpen.value = false
    pendingCircular.value = ''
    form.bctcCircular = original.bctcCircular
}

export async function onSave(): Promise<boolean> {
    clearErrors()
    const nextErrors = validateForm()
    Object.assign(errors, nextErrors)
    if (Object.keys(nextErrors).length > 0) {
        state.value = 'ERROR'
        return false
    }

    state.value = 'SAVING'
    saveError.value = null

    try {
        const res = await updateEnterpriseProfile({
            name: form.name.trim(),
            taxId: form.taxId.trim(),
            address: form.address.trim(),
            industryCode: form.industryCode.trim(),
            industryLabel: form.industryLabel.trim(),
            entityType: form.entityType || CONTRACT_ENTITY_TYPE,
            bctcCircular: form.bctcCircular,
            fiscalYearStartMonth: Number(form.fiscalYearStartMonth),
        })
        assign(form, res.enterprise)
        assign(original, res.enterprise)
        hasChanges.value = false
        state.value = 'SAVED'

        await loadStatus()

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS101_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS101_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    assign(form, {...original})
    clearErrors()
    hasChanges.value = false
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}

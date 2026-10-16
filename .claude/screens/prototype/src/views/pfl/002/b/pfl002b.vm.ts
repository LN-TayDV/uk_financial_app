/**
 * PFL-002.b — Tạo/Sửa danh mục (Modal)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/002/b/SPEC.md
 * DOMAIN: .claude/screens/PFL/002/b/domain/design.md
 *   - Bounded Context: Portfolio Management (BC-14)
 *   - Use cases: UC-PFL-001 (create) · UC-PFL-003 (update) · UC-PFL002B-003 (deposit) · UC-PFL002B-004 (withdraw)
 * ENTITY: .claude/screens/PFL/002/b/entity/design.md — Portfolio AR + CashTransaction entity
 *
 * Pattern: SDL-G (Setting Dialog — form modal)
 * Zone: Z-DLG-TITLE + Z-DLG-BODY + Z-DLG-CMD
 * State: INITIAL → LOADING → LOADED → DIRTY → SAVING → SAVED · DEPOSITING · WITHDRAWING · ERROR
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (36 keys, pattern PFL002B_{N})
// ============================================================
export const i18n = {
    vi: {
        'PFL002B_1': 'Tạo danh mục mới',
        'PFL002B_2': 'Sửa danh mục',
        'PFL002B_3': 'Tên danh mục',
        'PFL002B_4': 'Mô tả',
        'PFL002B_5': 'Tiền tệ',
        'PFL002B_6': 'Trạng thái',
        'PFL002B_7': 'Số dư tiền mặt',
        'PFL002B_8': 'Việt Nam Đồng (VND)',
        'PFL002B_9': 'US Dollar (USD)',
        'PFL002B_10': 'Đang hoạt động',
        'PFL002B_11': 'Tạm ngưng',
        'PFL002B_12': 'Đã đóng',
        'PFL002B_13': 'Lưu',
        'PFL002B_14': 'Tạo',
        'PFL002B_15': 'Hủy',
        'PFL002B_16': 'Đóng',
        'PFL002B_17': 'Nạp tiền',
        'PFL002B_18': 'Rút tiền',
        'PFL002B_19': 'Nạp tiền mặt',
        'PFL002B_20': 'Rút tiền mặt',
        'PFL002B_21': 'Số tiền',
        'PFL002B_22': 'Tên danh mục là bắt buộc',
        'PFL002B_23': 'Tên không quá 255 ký tự',
        'PFL002B_24': 'Tên danh mục đã tồn tại',
        'PFL002B_25': 'Danh mục có vị thế không thể đóng',
        'PFL002B_26': 'Số tiền rút vượt quá số dư',
        'PFL002B_27': 'Đã xảy ra lỗi khi lưu. Thử lại?',
        'PFL002B_28': 'Đã tạo danh mục',
        'PFL002B_29': 'Đã cập nhật danh mục',
        'PFL002B_30': 'Đã nạp tiền',
        'PFL002B_31': 'Đã rút tiền',
        'PFL002B_32': 'Đang tải...',
        'PFL002B_33': 'Đang lưu...',
        'PFL002B_34': 'Số tiền phải lớn hơn 0',
        'PFL002B_35': 'Tối đa',
        'PFL002B_36': 'đ'
    },
    en: {
        'PFL002B_1': 'Create Portfolio',
        'PFL002B_2': 'Edit Portfolio',
        'PFL002B_3': 'Portfolio Name',
        'PFL002B_4': 'Description',
        'PFL002B_5': 'Currency',
        'PFL002B_6': 'Status',
        'PFL002B_7': 'Cash Balance',
        'PFL002B_8': 'Vietnamese Dong (VND)',
        'PFL002B_9': 'US Dollar (USD)',
        'PFL002B_10': 'Active',
        'PFL002B_11': 'Inactive',
        'PFL002B_12': 'Archived',
        'PFL002B_13': 'Save',
        'PFL002B_14': 'Create',
        'PFL002B_15': 'Cancel',
        'PFL002B_16': 'Close',
        'PFL002B_17': 'Deposit',
        'PFL002B_18': 'Withdraw',
        'PFL002B_19': 'Cash Deposit',
        'PFL002B_20': 'Cash Withdrawal',
        'PFL002B_21': 'Amount',
        'PFL002B_22': 'Portfolio name is required',
        'PFL002B_23': 'Name must be 255 characters or less',
        'PFL002B_24': 'Portfolio name already exists',
        'PFL002B_25': 'Portfolio with positions cannot be archived',
        'PFL002B_26': 'Withdrawal amount exceeds cash balance',
        'PFL002B_27': 'Failed to save. Retry?',
        'PFL002B_28': 'Portfolio created',
        'PFL002B_29': 'Portfolio updated',
        'PFL002B_30': 'Deposit recorded',
        'PFL002B_31': 'Withdrawal recorded',
        'PFL002B_32': 'Loading...',
        'PFL002B_33': 'Saving...',
        'PFL002B_34': 'Amount must be greater than 0',
        'PFL002B_35': 'Max',
        'PFL002B_36': 'VND'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md (Portfolio AR)
// ============================================================

export type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'
export type Currency = 'VND' | 'USD'
export type Mode = 'CREATE' | 'EDIT'
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'DEPOSITING' | 'WITHDRAWING' | 'CLOSED' | 'ERROR'

/** PortfolioEditVO — per domain §4 */
export interface PortfolioEditVO {
    id: string
    name: string
    description?: string
    currency: Currency
    status: PortfolioStatus
    cashBalance: number
    positionCount: number
}

/** CreatePortfolioDTO — §7.1 */
export interface CreatePortfolioDTO {
    name: string
    description?: string
    currency: Currency
}

/** UpdatePortfolioDTO — §7.2 */
export interface UpdatePortfolioDTO {
    name: string
    description?: string
    status?: PortfolioStatus
}

/** DepositDTO / WithdrawalDTO — §7.3 / §7.4 */
export interface DepositDTO {
    amount: number
    description?: string
}
export interface WithdrawalDTO {
    amount: number
    description?: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-PFL-001/003, UC-PFL002B-003/004
// ============================================================

export class PortfolioService {

    /**
     * UC-PFL002B-001: getPortfolioForEdit
     */
    static getPortfolioForEdit(portfolioId: string): PortfolioEditVO {
        return {
            id: portfolioId,
            name: 'Danh mục chính',
            description: 'Danh mục đầu tư dài hạn cho cổ phiếu blue-chip',
            currency: 'VND',
            status: 'ACTIVE',
            cashBalance: 1_250_000_000,
            positionCount: 5
        }
    }

    /**
     * UC-PFL-001: createPortfolio
     */
    static createPortfolio(dto: CreatePortfolioDTO): PortfolioEditVO {
        return {
            id: 'pf-new-' + Date.now(),
            name: dto.name,
            description: dto.description,
            currency: dto.currency,
            status: 'ACTIVE',
            cashBalance: 0,
            positionCount: 0
        }
    }

    /**
     * UC-PFL-003: updatePortfolio
     */
    static updatePortfolio(_portfolioId: string, dto: UpdatePortfolioDTO): PortfolioEditVO {
        return {
            id: _portfolioId,
            name: dto.name,
            description: dto.description,
            currency: 'VND',
            status: dto.status || 'ACTIVE',
            cashBalance: 1_250_000_000,
            positionCount: 5
        }
    }

    /**
     * UC-PFL002B-003: recordCashDeposit
     */
    static recordCashDeposit(_portfolioId: string, dto: DepositDTO): { newCashBalance: number } {
        return {newCashBalance: 1_250_000_000 + dto.amount}
    }

    /**
     * UC-PFL002B-004: recordCashWithdrawal
     */
    static recordCashWithdrawal(_portfolioId: string, dto: WithdrawalDTO): { newCashBalance: number } {
        return {newCashBalance: 1_250_000_000 - dto.amount}
    }
}

// ============================================================
// LAYER 4: STATE — per SPEC §9 (9 states)
// ============================================================

const screenState = ref<ScreenState>('CLOSED')
const mode = ref<Mode>('CREATE')
const editing = ref<PortfolioEditVO | null>(null)
const name = ref('')
const description = ref('')
const currency = ref<Currency>('VND')
const status = ref<PortfolioStatus>('ACTIVE')
const cashBalance = ref(0)
const positionCount = ref(0)
const errorMessage = ref('')
const depositDialogOpen = ref(false)
const withdrawalDialogOpen = ref(false)
const depositAmount = ref(0)
const depositDescription = ref('')
const withdrawalAmount = ref(0)
const withdrawalDescription = ref('')
const nameError = ref('')
const lastSavedToast = ref('')

// ============================================================
// LAYER 5: COMPUTED — form validity, status flags
// ============================================================

const isEditMode = computed(() => mode.value === 'EDIT')
const modalOpen = computed(() =>
    screenState.value !== 'INITIAL' &&
    screenState.value !== 'CLOSED'
)
const title = computed(() => mode.value === 'CREATE' ? t('PFL002B_1') : t('PFL002B_2'))
const submitLabel = computed(() => mode.value === 'CREATE' ? t('PFL002B_14') : t('PFL002B_13'))
const canSubmit = computed(() =>
    screenState.value !== 'SAVING' &&
    screenState.value !== 'DEPOSITING' &&
    screenState.value !== 'WITHDRAWING' &&
    name.value.trim().length > 0 &&
    name.value.length <= 255 &&
    !nameError.value
)
const canConfirmDeposit = computed(() => depositAmount.value > 0)
const canConfirmWithdrawal = computed(() =>
    withdrawalAmount.value > 0 &&
    withdrawalAmount.value <= cashBalance.value
)

// ============================================================
// LAYER 6: ACTIONS — UC implementations
// ============================================================

function openModal(initialMode: Mode, portfolioId?: string) {
    mode.value = initialMode
    if (initialMode === 'EDIT' && portfolioId) {
        screenState.value = 'LOADING'
        const data = PortfolioService.getPortfolioForEdit(portfolioId)
        editing.value = data
        name.value = data.name
        description.value = data.description || ''
        currency.value = data.currency
        status.value = data.status
        cashBalance.value = data.cashBalance
        positionCount.value = data.positionCount
        screenState.value = 'LOADED'
    } else {
        editing.value = null
        name.value = ''
        description.value = ''
        currency.value = 'VND'
        status.value = 'ACTIVE'
        cashBalance.value = 0
        positionCount.value = 0
        screenState.value = 'LOADED'
    }
    nameError.value = ''
    errorMessage.value = ''
}

function validateName() {
    if (!name.value.trim()) {
        nameError.value = t('PFL002B_22')
    } else if (name.value.length > 255) {
        nameError.value = t('PFL002B_23')
    } else {
        nameError.value = ''
    }
    if (nameError.value) screenState.value = 'DIRTY'
}

function onFieldChange() {
    if (screenState.value === 'LOADED' || screenState.value === 'SAVED') {
        screenState.value = 'DIRTY'
    }
}

function onStatusChange() {
    if (status.value === 'ARCHIVED' && positionCount.value > 0) {
        errorMessage.value = t('PFL002B_25')
    } else {
        errorMessage.value = ''
    }
    onFieldChange()
}

function submit() {
    validateName()
    if (nameError.value) return
    screenState.value = 'SAVING'
    try {
        if (mode.value === 'CREATE') {
            PortfolioService.createPortfolio({
                name: name.value.trim(),
                description: description.value || undefined,
                currency: currency.value
            })
            lastSavedToast.value = t('PFL002B_28')
        } else {
            PortfolioService.updatePortfolio(editing.value?.id || '', {
                name: name.value.trim(),
                description: description.value || undefined,
                status: status.value
            })
            lastSavedToast.value = t('PFL002B_29')
        }
        screenState.value = 'SAVED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('PFL002B_27')
    }
}

function openDepositDialog() {
    depositDialogOpen.value = true
    depositAmount.value = 0
    depositDescription.value = ''
    screenState.value = 'DEPOSITING'
}

function openWithdrawalDialog() {
    withdrawalDialogOpen.value = true
    withdrawalAmount.value = 0
    withdrawalDescription.value = ''
    screenState.value = 'WITHDRAWING'
}

function confirmDeposit() {
    if (!canConfirmDeposit.value) return
    const result = PortfolioService.recordCashDeposit(editing.value?.id || '', {
        amount: depositAmount.value,
        description: depositDescription.value || undefined
    })
    cashBalance.value = result.newCashBalance
    depositDialogOpen.value = false
    lastSavedToast.value = t('PFL002B_30')
    screenState.value = 'LOADED'
}

function confirmWithdrawal() {
    if (!canConfirmWithdrawal.value) return
    const result = PortfolioService.recordCashWithdrawal(editing.value?.id || '', {
        amount: withdrawalAmount.value,
        description: withdrawalDescription.value || undefined
    })
    cashBalance.value = result.newCashBalance
    withdrawalDialogOpen.value = false
    lastSavedToast.value = t('PFL002B_31')
    screenState.value = 'LOADED'
}

function cancel() {
    screenState.value = 'CLOSED' as ScreenState
}

function closeModal() {
    cancel()
}

function closeDepositDialog() {
    depositDialogOpen.value = false
    screenState.value = 'LOADED'
}

function closeWithdrawalDialog() {
    withdrawalDialogOpen.value = false
    screenState.value = 'LOADED'
}

function formatVND(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value) + ' ' + t('PFL002B_36')
}

// ============================================================
// EXPORTS
// ============================================================

export {
    modalOpen,
    screenState,
    mode,
    editing,
    name,
    description,
    currency,
    status,
    cashBalance,
    positionCount,
    errorMessage,
    depositDialogOpen,
    withdrawalDialogOpen,
    depositAmount,
    depositDescription,
    withdrawalAmount,
    withdrawalDescription,
    nameError,
    lastSavedToast,
    isEditMode,
    title,
    submitLabel,
    canSubmit,
    canConfirmDeposit,
    canConfirmWithdrawal,
    openModal,
    validateName,
    onFieldChange,
    onStatusChange,
    submit,
    openDepositDialog,
    openWithdrawalDialog,
    confirmDeposit,
    confirmWithdrawal,
    cancel,
    closeModal,
    closeDepositDialog,
    closeWithdrawalDialog,
    formatVND
}

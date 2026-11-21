<template>
    <div class="pfl002b-modal pfl-root">
        <!-- Loading state -->
        <div v-if="screenState === 'LOADING'" class="state-loading">
            <div class="spinner"></div>
            <p>{{ t('PFL002B_32') }}</p>
        </div>

        <!-- Error state -->
        <div v-else-if="screenState === 'ERROR'" class="state-error">
            <p>{{ errorMessage }}</p>
        </div>

        <!-- ============================================== -->
        <!-- DIALOG — SDL-G (modal Z-DLG-TITLE / BODY / CMD) -->
        <!-- ============================================== -->
        <div v-else class="dlg">

            <!-- Z-DLG-TITLE -->
            <div class="dlg__title">
                <h3>{{ title }}</h3>
                <button class="dlg__close" @click="emitClose">✕</button>
            </div>

            <!-- Z-DLG-BODY -->
            <div class="dlg__body">

                <!-- Name input (BR-PFL002B-01) -->
                <div class="form-row">
                    <label class="form-label">{{ t('PFL002B_3') }} *</label>
                    <input
                        v-model="name"
                        :class="{ 'form-input--error': nameError }"
                        class="form-input"
                        maxlength="255"
                        type="text"
                        @input="validateName(); onFieldChange()"
                    />
                    <span v-if="nameError" class="form-error">{{ nameError }}</span>
                </div>

                <!-- Description textarea -->
                <div class="form-row">
                    <label class="form-label">{{ t('PFL002B_4') }}</label>
                    <textarea
                        v-model="description"
                        class="form-input form-input--area"
                        rows="3"
                        @input="onFieldChange"
                    ></textarea>
                </div>

                <!-- Currency select (CREATE only — readonly in EDIT) -->
                <div v-if="!isEditMode" class="form-row">
                    <label class="form-label">{{ t('PFL002B_5') }} *</label>
                    <select v-model="currency" class="form-input" @change="onFieldChange">
                        <option value="VND">{{ t('PFL002B_8') }}</option>
                        <option value="USD">{{ t('PFL002B_9') }}</option>
                    </select>
                </div>

                <!-- EDIT-only fields -->
                <template v-if="isEditMode">
                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_5') }}</label>
                        <div class="readonly">{{ currency === 'VND' ? t('PFL002B_8') : t('PFL002B_9') }}</div>
                    </div>

                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_6') }}</label>
                        <select v-model="status" class="form-input" @change="onStatusChange">
                            <option value="ACTIVE">{{ t('PFL002B_10') }}</option>
                            <option value="INACTIVE">{{ t('PFL002B_11') }}</option>
                            <option value="ARCHIVED">{{ t('PFL002B_12') }}</option>
                        </select>
                        <span v-if="errorMessage" class="form-warn">{{ errorMessage }}</span>
                    </div>

                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_7') }}</label>
                        <div class="readonly readonly--money">{{ formatVND(cashBalance) }}</div>
                        <div class="form-actions-inline">
                            <button
                                class="btn btn--outline btn--sm"
                                type="button"
                                @click="openDepositDialog"
                            >{{ t('PFL002B_17') }}</button>
                            <button
                                class="btn btn--outline btn--sm"
                                type="button"
                                @click="openWithdrawalDialog"
                            >{{ t('PFL002B_18') }}</button>
                        </div>
                    </div>
                </template>

                <!-- Last saved toast -->
                <div v-if="lastSavedToast" class="toast toast--success">
                    {{ lastSavedToast }}
                </div>
            </div>

            <!-- Z-DLG-CMD -->
            <div class="dlg__cmd">
                <button class="btn btn--outline" @click="emitClose">
                    {{ t('PFL002B_15') }}
                </button>
                <button
                    :disabled="!canSubmit"
                    :class="{ 'btn--saving': screenState === 'SAVING' }"
                    class="btn btn--primary"
                    @click="submit"
                >
                    {{ screenState === 'SAVING' ? t('PFL002B_33') : submitLabel }}
                </button>
            </div>

            <!-- ============================================== -->
            <!-- NESTED: Deposit dialog (UC-PFL002B-003)         -->
            <!-- ============================================== -->
            <div v-if="depositDialogOpen" class="dlg dlg--nested" @click.stop>
                <div class="dlg__title">
                    <h3>{{ t('PFL002B_19') }}</h3>
                </div>
                <div class="dlg__body">
                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_21') }} *</label>
                        <input
                            v-model.number="depositAmount"
                            class="form-input"
                            min="0"
                            step="1000"
                            type="number"
                        />
                        <span v-if="depositAmount <= 0" class="form-error">{{ t('PFL002B_34') }}</span>
                    </div>
                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_4') }}</label>
                        <textarea
                            v-model="depositDescription"
                            class="form-input form-input--area"
                            rows="2"
                        ></textarea>
                    </div>
                </div>
                <div class="dlg__cmd">
                    <button class="btn btn--outline" @click="closeDepositDialog">
                        {{ t('PFL002B_15') }}
                    </button>
                    <button
                        :disabled="!canConfirmDeposit"
                        class="btn btn--primary"
                        @click="confirmDeposit"
                    >{{ t('PFL002B_17') }}</button>
                </div>
            </div>

            <!-- ============================================== -->
            <!-- NESTED: Withdrawal dialog (UC-PFL002B-004)       -->
            <!-- ============================================== -->
            <div v-if="withdrawalDialogOpen" class="dlg dlg--nested" @click.stop>
                <div class="dlg__title">
                    <h3>{{ t('PFL002B_20') }}</h3>
                </div>
                <div class="dlg__body">
                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_21') }} *</label>
                        <input
                            v-model.number="withdrawalAmount"
                            class="form-input"
                            min="0"
                            step="1000"
                            type="number"
                        />
                        <div class="form-hint">
                            {{ t('PFL002B_35') }}: {{ formatVND(cashBalance) }}
                        </div>
                        <span v-if="withdrawalAmount > cashBalance" class="form-error">
                            {{ t('PFL002B_26') }}
                        </span>
                        <span v-else-if="withdrawalAmount <= 0" class="form-error">
                            {{ t('PFL002B_34') }}
                        </span>
                    </div>
                    <div class="form-row">
                        <label class="form-label">{{ t('PFL002B_4') }}</label>
                        <textarea
                            v-model="withdrawalDescription"
                            class="form-input form-input--area"
                            rows="2"
                        ></textarea>
                    </div>
                </div>
                <div class="dlg__cmd">
                    <button class="btn btn--outline" @click="closeWithdrawalDialog">
                        {{ t('PFL002B_15') }}
                    </button>
                    <button
                        :disabled="!canConfirmWithdrawal"
                        class="btn btn--primary"
                        @click="confirmWithdrawal"
                    >{{ t('PFL002B_18') }}</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref, defineEmits, defineProps, onMounted} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// Props for modal initialization
interface Props {
    mode: 'CREATE' | 'EDIT'
    portfolioId?: string
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
    close: [result?: any]
    saved: [portfolio: any]
    deposit: [amount: number, description?: string]
    withdrawal: [amount: number, description?: string]
}>()

// ============================================================
// LAYER 1: I18N — vi.json keys (36 keys, pattern PFL002B_{N})
// ============================================================
const i18n = {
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
        'PFL002B_36': 'đ',
        'PFL002B_37': 'Sửa danh mục — {name}'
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
        'PFL002B_36': 'VND',
        'PFL002B_37': 'Edit Portfolio — {name}'
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md (Portfolio AR)
// ============================================================

export type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'
export type Currency = 'VND' | 'USD'
export type Mode = 'CREATE' | 'EDIT'
export type ScreenState =
    'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'DEPOSITING'
    | 'WITHDRAWING'
    | 'CLOSED'
    | 'ERROR'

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

class PortfolioService {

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

const screenState = ref<ScreenState>('INITIAL')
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
const title = computed(() => {
    if (mode.value === 'CREATE') return t('PFL002B_1')
    // EDIT mode: "Sửa danh mục — {name}"
    return t('PFL002B_37').replace('{name}', name.value || editing.value?.name || '')
})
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

function initModal() {
    mode.value = props.mode
    if (props.mode === 'EDIT' && props.portfolioId) {
        screenState.value = 'LOADING'
        const data = PortfolioService.getPortfolioForEdit(props.portfolioId)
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
    depositDialogOpen.value = false
    withdrawalDialogOpen.value = false
    lastSavedToast.value = ''
}

// Initialize on mount
onMounted(() => {
    initModal()
})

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

async function submit() {
    validateName()
    if (nameError.value) return
    screenState.value = 'SAVING'
    try {
        let result: PortfolioEditVO
        if (mode.value === 'CREATE') {
            result = PortfolioService.createPortfolio({
                name: name.value.trim(),
                description: description.value || undefined,
                currency: currency.value
            })
            lastSavedToast.value = t('PFL002B_28')
        } else {
            result = PortfolioService.updatePortfolio(editing.value?.id || '', {
                name: name.value.trim(),
                description: description.value || undefined,
                status: status.value
            })
            lastSavedToast.value = t('PFL002B_29')
        }
        screenState.value = 'SAVED'
        emit('saved', result)
        // Close after a brief moment to show success toast
        setTimeout(() => {
            emitClose(result)
        }, 800)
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
    emit('deposit', depositAmount.value, depositDescription.value || undefined)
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
    emit('withdrawal', withdrawalAmount.value, withdrawalDescription.value || undefined)
    screenState.value = 'LOADED'
}

function closeDepositDialog() {
    depositDialogOpen.value = false
    screenState.value = 'LOADED'
}

function closeWithdrawalDialog() {
    withdrawalDialogOpen.value = false
    screenState.value = 'LOADED'
}

function emitClose(result?: any) {
    emit('close', result)
}

function formatVND(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value) + ' ' + t('PFL002B_36')
}

// Expose for parent component if needed
defineExpose({
    initModal,
    screenState,
    mode,
    name,
    description,
    currency,
    status,
    cashBalance,
    positionCount
})
</script>

<style scoped src="./pfl002b.style.css"></style>
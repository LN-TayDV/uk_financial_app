/**
 * CAS-101.a — Cấu hình Nguồn dữ liệu Dòng tiền
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/CAS/101/a/SPEC.md
 * DOMAIN: .claude/screens/CAS/101/a/domain/design.md
 *   - design.md → BankAccount aggregate root, BankAccountDTO
 * ENTITY: entity/design.md → BankAccountLink, TenNganHang, SoTaiKhoan, TenChuTK, MaAPI, TaiKhoanKeToan, TrangThaiKetNoi, LanDongBoCuoi
 *
 * Pattern: SDL-A / T2 — Cấu hình nguồn dữ liệu: master list + detail form
 * Zone:    Z-CMD (top bar: Lưu/Hủy) + Z-WORK (center: table + form)
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi/en keys (pattern CAS101_{N}, per SPEC §13)
// ============================================================
export const i18n = {
    vi: {
        'CAS101A_1': 'Ngân hàng',
        'CAS101A_10': 'Kết nối thất bại',
        'CAS101A_11': 'Chưa liên kết tài khoản ngân hàng',
        'CAS101A_12': 'Số tài khoản',
        'CAS101A_13': 'Bắt buộc',
        'CAS101A_14': 'Thử lại',
        'CAS101A_15': 'Tên chủ TK',
        'CAS101A_16': 'Mã kết nối API',
        'CAS101A_17': 'TK KT ánh xạ',
        'CAS101A_18': 'Trạng thái',
        'CAS101A_19': 'Đồng bộ cuối',
        'CAS101A_2': 'Chưa kết nối',
        'CAS101A_20': 'Hoạt động',
        'CAS101A_21': 'Lỗi',
        'CAS101A_3': 'Kiểm tra kết nối',
        'CAS101A_4': 'Lưu',
        'CAS101A_5': 'Xóa liên kết',
        'CAS101A_6': 'Hủy',
        'CAS101A_7': 'Sửa',
        'CAS101A_8': 'Thêm tài khoản',
        'CAS101A_9': 'Danh sách tài khoản liên kết'
    },
    en: {
        'CAS101A_1': 'Bank',
        'CAS101A_10': 'Connection Failed',
        'CAS101A_11': 'No Linked Bank Accounts',
        'CAS101A_12': 'Account Number',
        'CAS101A_13': 'Required',
        'CAS101A_14': 'Retry',
        'CAS101A_15': 'Account Holder',
        'CAS101A_16': 'API Connection Code',
        'CAS101A_17': 'Ledger Account Mapping',
        'CAS101A_18': 'Status',
        'CAS101A_19': 'Last Sync',
        'CAS101A_2': 'Not Connected',
        'CAS101A_20': 'Active',
        'CAS101A_21': 'Error',
        'CAS101A_3': 'Test Connection',
        'CAS101A_4': 'Save',
        'CAS101A_5': 'Delete Link',
        'CAS101A_6': 'Cancel',
        'CAS101A_7': 'Edit',
        'CAS101A_8': 'Add Account',
        'CAS101A_9': 'Linked Bank Accounts'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md + SPEC §7
// ============================================================

export type ConnectionStatus = 'HOAT_DONG' | 'LOI' | 'CHUA_KET_NOI'
export type TaiKhoanKeToan = '1111' | '1121'
export type FormMode = 'add' | 'edit'

export interface BankAccountDTO {
    id: string
    tenNganHang: string
    soTaiKhoan: string
    tenChuTK: string
    maAPI: string
    taiKhoanKeToan: TaiKhoanKeToan
    trangThaiKetNoi: ConnectionStatus
    lanDongBoCuoi: string | null
    createdAt: string
    updatedAt: string
}

export interface BankAccountListDTO {
    accounts: BankAccountDTO[]
}

export interface TestConnectionResult {
    success: boolean
    status: ConnectionStatus
    errorMessage?: string
    lastSync?: string
}

export interface BankAccountForm {
    tenNganHang: string
    soTaiKhoan: string
    tenChuTK: string
    maAPI: string
    taiKhoanKeToan: TaiKhoanKeToan
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'EMPTY'
    | 'EDITING'
    | 'TESTING'
    | 'SAVING'
    | 'SAVED'
    | 'DELETE_CONFIRMING'
    | 'DELETING'
    | 'ERROR'

// ============================================================
// LAYER 3: SCREEN STATE — per SPEC §9
// ============================================================

export const screenState = ref<ScreenState>('INITIAL')
export const loading = ref<boolean>(false)
export const errorMessage = ref<string>('')

// Data
export const accounts = ref<BankAccountDTO[]>([])
export const selectedAccount = ref<BankAccountDTO | null>(null)

// Form state
export const formMode = ref<FormMode>('add')
export const form = ref<BankAccountForm>({
    tenNganHang: '',
    soTaiKhoan: '',
    tenChuTK: '',
    maAPI: '',
    taiKhoanKeToan: '1121',
})

// Connection test state (per-account)
export const testingAccountId = ref<string | null>(null)
export const testResult = ref<TestConnectionResult | null>(null)

// Delete confirmation
export const deleteConfirmingId = ref<string | null>(null)

// Toast state
export const showToast = ref<boolean>(false)
export const toastMessage = ref<string>('')
export const toastType = ref<'success' | 'error'>('success')

// ============================================================
// LAYER 4: COMPUTED
// ============================================================

export const isLoading = computed(() =>
    screenState.value === 'LOADING' ||
    screenState.value === 'SAVING' ||
    screenState.value === 'DELETING' ||
    screenState.value === 'TESTING'
)

export const isEmpty = computed(() => accounts.value.length === 0)

export const canSave = computed((): boolean => {
    return (
        screenState.value === 'EDITING' &&
        form.value.tenNganHang.trim().length > 0 &&
        form.value.soTaiKhoan.trim().length >= 10 &&
        form.value.soTaiKhoan.trim().length <= 20 &&
        /^\d+$/.test(form.value.soTaiKhoan.trim()) &&
        form.value.tenChuTK.trim().length > 0 &&
        form.value.taiKhoanKeToan.length > 0
    )
})

export const canTestConnection = computed((): boolean => {
    return screenState.value === 'EDITING' && form.value.soTaiKhoan.trim().length > 0
})

export const canDelete = computed((): boolean => {
    return screenState.value === 'LOADED' && selectedAccount.value !== null
})

export const taiKhoanKeToanOptions = computed((): {code: TaiKhoanKeToan; label: string}[] => [
    {code: '1111', label: t('CAS101_8') + ' — Tien mat VND'},
    {code: '1121', label: 'Tien gui NH'},
])

export const statusColor = (status: ConnectionStatus): string => {
    switch (status) {
        case 'HOAT_DONG':
            return 'success'
        case 'LOI':
            return 'danger'
        case 'CHUA_KET_NOI':
            return 'warning'
    }
}

export const statusLabel = (status: ConnectionStatus): string => {
    switch (status) {
        case 'HOAT_DONG':
            return t('CAS101_8')
        case 'LOI':
            return t('CAS101_9')
        case 'CHUA_KET_NOI':
            return t('CAS101_10')
    }
}

// ============================================================
// LAYER 5: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    try {
        await new Promise(r => setTimeout(r, 400))
        // Mock: simulate 3 linked accounts
        accounts.value = [
            {
                id: 'acc-001',
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Công ty TNHH ABC',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
                trangThaiKetNoi: 'HOAT_DONG',
                lanDongBoCuoi: '30/06/2026 10:00',
                createdAt: '2026-01-15T08:30:00Z',
                updatedAt: '2026-06-30T10:00:00Z',
            },
            {
                id: 'acc-002',
                tenNganHang: 'TCB',
                soTaiKhoan: '0987654321',
                tenChuTK: 'Công ty TNHH ABC',
                maAPI: 'TCB-API-002',
                taiKhoanKeToan: '1121',
                trangThaiKetNoi: 'HOAT_DONG',
                lanDongBoCuoi: '30/06/2026 10:05',
                createdAt: '2026-02-20T09:15:00Z',
                updatedAt: '2026-06-30T10:05:00Z',
            },
            {
                id: 'acc-003',
                tenNganHang: 'BIDV',
                soTaiKhoan: '4567890123',
                tenChuTK: 'Công ty TNHH ABC',
                maAPI: 'BIDV-API-003',
                taiKhoanKeToan: '1111',
                trangThaiKetNoi: 'LOI',
                lanDongBoCuoi: '28/06/2026 14:23',
                createdAt: '2026-03-10T10:00:00Z',
                updatedAt: '2026-06-28T14:23:00Z',
            },
        ]
        if (accounts.value.length === 0) {
            screenState.value = 'EMPTY'
        } else {
            screenState.value = 'LOADED'
        }
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể tải danh sách tài khoản'
    } finally {
        loading.value = false
    }
}

export function onAdd() {
    formMode.value = 'add'
    form.value = {
        tenNganHang: '',
        soTaiKhoan: '',
        tenChuTK: '',
        maAPI: '',
        taiKhoanKeToan: '1121',
    }
    selectedAccount.value = null
    testResult.value = null
    testingAccountId.value = null
    screenState.value = 'EDITING'
}

export function onEdit(account: BankAccountDTO) {
    formMode.value = 'edit'
    form.value = {
        tenNganHang: account.tenNganHang,
        soTaiKhoan: account.soTaiKhoan,
        tenChuTK: account.tenChuTK,
        maAPI: account.maAPI,
        taiKhoanKeToan: account.taiKhoanKeToan,
    }
    selectedAccount.value = account
    testResult.value = null
    testingAccountId.value = null
    screenState.value = 'EDITING'
}

export function onCancel() {
    formMode.value = 'add'
    form.value = {
        tenNganHang: '',
        soTaiKhoan: '',
        tenChuTK: '',
        maAPI: '',
        taiKhoanKeToan: '1121',
    }
    selectedAccount.value = null
    testResult.value = null
    testingAccountId.value = null
    screenState.value = 'LOADED'
}

export async function onTestConnection() {
    if (!canTestConnection.value) return
    screenState.value = 'TESTING'
    testingAccountId.value = selectedAccount.value?.id ?? null
    testResult.value = null
    try {
        await new Promise(r => setTimeout(r, 600))
        // Mock: VCB/TCB succeed, others fail
        const provider = form.value.tenNganHang
        if (provider === 'VCB' || provider === 'TCB') {
            testResult.value = {
                success: true,
                status: 'HOAT_DONG',
                lastSync: new Date().toISOString(),
            }
            screenState.value = 'EDITING'
            showToastMsg(t('CAS101_8'), 'success')
        } else {
            testResult.value = {
                success: false,
                status: 'LOI',
                errorMessage: 'Không thể kết nối đến ngân hàng. Vui lòng kiểm tra mã API.',
            }
            screenState.value = 'EDITING'
            showToastMsg(t('CAS101_18'), 'error')
        }
    } catch {
        testResult.value = {
            success: false,
            status: 'LOI',
            errorMessage: 'Lỗi mạng khi kiểm tra kết nối',
        }
        screenState.value = 'EDITING'
        showToastMsg(t('CAS101_18'), 'error')
    } finally {
        testingAccountId.value = null
    }
}

export async function onSave() {
    if (!canSave.value) return
    screenState.value = 'SAVING'
    try {
        await new Promise(r => setTimeout(r, 500))
        const newAccount: BankAccountDTO = {
            id: formMode.value === 'edit' ? (selectedAccount.value?.id ?? 'acc-new') : 'acc-new',
            tenNganHang: form.value.tenNganHang,
            soTaiKhoan: form.value.soTaiKhoan,
            tenChuTK: form.value.tenChuTK,
            maAPI: form.value.maAPI,
            taiKhoanKeToan: form.value.taiKhoanKeToan,
            trangThaiKetNoi: testResult.value?.status ?? 'CHUA_KET_NOI',
            lanDongBoCuoi: testResult.value?.lastSync ?? null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }
        if (formMode.value === 'edit' && selectedAccount.value) {
            const idx = accounts.value.findIndex(a => a.id === selectedAccount.value!.id)
            if (idx >= 0) accounts.value[idx] = newAccount
        } else {
            accounts.value.push(newAccount)
        }
        screenState.value = 'SAVED'
        showToastMsg(formMode.value === 'add' ? t('CAS101_16') : t('CAS101_15'), 'success')
        // Auto-return to LOADED after toast
        setTimeout(() => {
            screenState.value = 'LOADED'
            onCancel()
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể lưu tài khoản'
        showToastMsg(t('CAS101_9'), 'error')
    }
}

export function onDelete(account: BankAccountDTO) {
    selectedAccount.value = account
    deleteConfirmingId.value = account.id
    screenState.value = 'DELETE_CONFIRMING'
}

export function confirmDelete() {
    if (!selectedAccount.value) return
    screenState.value = 'DELETING'
    try {
        accounts.value = accounts.value.filter(a => a.id !== selectedAccount.value!.id)
        deleteConfirmingId.value = null
        selectedAccount.value = null
        screenState.value = accounts.value.length === 0 ? 'EMPTY' : 'LOADED'
        showToastMsg('Đã xóa liên kết tài khoản', 'success')
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể xóa tài khoản'
    }
}

export function cancelDelete() {
    deleteConfirmingId.value = null
    selectedAccount.value = null
    screenState.value = 'LOADED'
}

export async function retry() {
    await loadData()
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============================================================
// LAYER 6: FORMAT HELPERS
// ============================================================

export function maskAccountNumber(soTaiKhoan: string): string {
    if (soTaiKhoan.length <= 8) return soTaiKhoan
    return soTaiKhoan.slice(0, 4) + '****' + soTaiKhoan.slice(-4)
}

export function fmtDate(iso: string | null): string {
    if (!iso) return '—'
    try {
        return new Date(iso).toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    } catch {
        return iso
    }
}

export function isStale(lanDongBoCuoi: string | null): boolean {
    if (!lanDongBoCuoi) return true
    const last = new Date(lanDongBoCuoi).getTime()
    const now = Date.now()
    const hours = (now - last) / (1000 * 60 * 60)
    return hours > 48
}

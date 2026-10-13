import {currentLang} from '@/composables/useLanguage'

/**
 * SYS101 ViewModel — Doanh nghiệp & BCTC
 * ALGO-SYS101: CompanySettings, TaxRegimeChange, BusinessTypeSelect
 */
import {reactive, ref} from 'vue'

// ============ Types ============
export interface CompanySettings {
    tenDoanhNghiep: string
    maSoThue: string
    diaChiTruSo: string
    quanThanhPho: string
    loaiHinhDN: string
    soDkkd: string
    maNganhKtqd: string
    cheDoKeToan: string
    thangBatDau: string
    ngayNiemYet: string
    emailKtt: string
    dienThoai: string
    daiDienPhapLuat: string
}

export interface FormErrors {
    maSoThue?: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

// ============ i18n ============
export const i18n = {
    vi: {
        SYS101_1: 'Doanh nghiệp & chế độ BCTC',
        SYS101_2: 'Thông tin pháp lý và thông tư BCTC — theo TT 99/2025',
        SYS101_3: 'Đổi thông tư → nhắc remap SET-DATA-02. Số liệu cũ không bị xóa.',
        SYS101_4: 'Thông tin pháp lý',
        SYS101_5: 'Thông tư BCTC',
        SYS101_6: 'Thông tin liên hệ',
        SYS101_7: 'Tên doanh nghiệp',
        SYS101_8: 'Mã số thuế',
        SYS101_9: 'Địa chỉ trụ sở',
        SYS101_10: 'Quận / Thành phố',
        SYS101_11: 'Loại hình doanh nghiệp',
        SYS101_12: 'Số ĐKKD / Giấy phép',
        SYS101_13: 'Mã ngành KTQD (VSICP 2018)',
        SYS101_14: 'Thông tư áp dụng',
        SYS101_15: 'Tháng bắt đầu năm tài chính',
        SYS101_16: 'Ngày niêm yết',
        SYS101_17: 'Email KTT',
        SYS101_18: 'Điện thoại',
        SYS101_19: 'Đại diện pháp luật',
        SYS101_20: 'Lưu thay đổi',
        SYS101_21: 'Hủy bỏ',
        SYS101_22: 'Theo ĐKKD — TT 99/2025 Điều 4',
        SYS101_23: '10 hoặc 13 chữ số',
        SYS101_24: 'Số đăng ký kinh doanh',
        SYS101_25: '5 chữ số — P1: peer lookup từ Damodaran',
        SYS101_26: 'Ảnh hưởng mapping dòng BCTC trên DAT-002',
        SYS101_27: '→ Gắn period spine trên SYS-105',
        SYS101_28: 'Công ty chứng khoán bắt buộc nhập',
        SYS101_29: 'P1',
        SYS101_30: 'tùy chọn',
        SYS101_31: 'MST phải là 10 hoặc 13 chữ số.',
        SYS101_32: 'Đổi thông tư sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Tiếp tục?',
        SYS101_33: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
    },
    en: {
        SYS101_1: 'Company & Financial Reporting Regime',
        SYS101_2: 'Legal general-info and accounting circulars — per TT 99/2025',
        SYS101_3: 'Circular change → remind remap SET-DATA-02. Old data is not deleted.',
        SYS101_4: 'Legal Information',
        SYS101_5: 'Accounting Circular',
        SYS101_6: 'Contact Information',
        SYS101_7: 'Company Name',
        SYS101_8: 'Tax ID',
        SYS101_9: 'Headquarters Address',
        SYS101_10: 'District / City',
        SYS101_11: 'Business Type',
        SYS101_12: 'Business License No.',
        SYS101_13: 'ICS Code (VSICP 2018)',
        SYS101_14: 'Applicable Circular',
        SYS101_15: 'Fiscal Year Start Month',
        SYS101_16: 'Listing Date',
        SYS101_17: 'CFO Email',
        SYS101_18: 'Phone',
        SYS101_19: 'Legal Representative',
        SYS101_20: 'Save Changes',
        SYS101_21: 'Cancel',
        SYS101_22: 'Per Business Registration — TT 99/2025 Article 4',
        SYS101_23: '10 or 13 digits',
        SYS101_24: 'Business registration number',
        SYS101_25: '5 digits — P1: peer lookup from Damodaran',
        SYS101_26: 'Affects BCTC line mapping on DAT-002',
        SYS101_27: '→ Attach period spine on SYS-105',
        SYS101_28: 'Securities companies must fill',
        SYS101_29: 'P1',
        SYS101_30: 'optional',
        SYS101_31: 'Tax ID must be 10 or 13 digits.',
        SYS101_32: 'Changing circular will affect BCTC line mapping on DAT-002. Continue?',
        SYS101_33: 'You have unsaved changes. Cancel?',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ Mock Data ============
const defaultCompanyData: CompanySettings = {
    tenDoanhNghiep: 'Công ty TNHH Sản xuất Thương mại ABC',
    maSoThue: '0123456789',
    diaChiTruSo: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    quanThanhPho: 'HCM-Q1',
    loaiHinhDN: 'TNHH_2TV_PLUS',
    soDkkd: '',
    maNganhKtqd: '',
    cheDoKeToan: 'TT_99_2025',
    thangBatDau: '1',
    ngayNiemYet: '',
    emailKtt: '',
    dienThoai: '',
    daiDienPhapLuat: '',
}

// ============ Options ============
export const quanThanhPhoOptions = [
    {value: 'HCM-Q1', label: 'TP. Hồ Chí Minh — Quận 1'},
    {value: 'HCM-Q3', label: 'TP. Hồ Chí Minh — Quận 3'},
    {value: 'HN-HB', label: 'TP. Hà Nội — Hoàn Kiếm'},
    {value: 'DN-BS', label: 'TP. Đà Nẵng — Hải Châu'},
]

export const loaiHinhDNOptions = [
    {value: 'TNHH_2TV_PLUS', label: 'Công ty TNHH 2 thành viên trở lên'},
    {value: 'TNHH_1TV', label: 'Công ty TNHH 1 thành viên'},
    {value: 'CTCP', label: 'Công ty cổ phần'},
    {value: 'DNNN', label: 'Doanh nghiệp nhà nước'},
    {value: 'HOP_TAC', label: 'Hợp tác xã'},
    {value: 'TAM', label: 'Doanh nghiệp tư nhân'},
    {value: 'KHAC', label: 'Khác'},
]

export const cheDoKeToanOptions = [
    {value: 'TT_99_2025', label: 'TT 99/2025/TT-BTC (DN đại chúng từ 2025)'},
    {value: 'TT_200_2014', label: 'TT 200/2014/TT-BTC (DN đại chúng trước 2025)'},
    {value: 'TT_133_2016', label: 'TT 133/2016/TT-BTC (DN nhỏ, siêu nhỏ)'},
]

export const thangBatDauOptions = [
    {value: '1', label: 'Tháng 1'},
    {value: '4', label: 'Tháng 4'},
    {value: '7', label: 'Tháng 7'},
    {value: '10', label: 'Tháng 10'},
]

// ============ State ============
export const state = ref<ScreenState>('INITIAL')
export const formData = reactive<CompanySettings>({...defaultCompanyData})
export const originalData = reactive<CompanySettings>({...defaultCompanyData})
export const errors = reactive<FormErrors>({})
export const hasChanges = ref(false)
export const cheDoKeToanOld = ref(defaultCompanyData.cheDoKeToan)

// ============ Validation ============
export function validateMST(mst: string): string | null {
    if (!mst) return t('SYS101_31')
    if (!/^\d{10}$/.test(mst) && !/^\d{13}$/.test(mst)) {
        return t('SYS101_31')
    }
    return null
}

function validateForm(): boolean {
    const mstError = validateMST(formData.maSoThue)
    if (mstError) {
        errors.maSoThue = mstError
        return false
    }
    errors.maSoThue = undefined
    return true
}

// ============ Actions ============
export async function loadCompany() {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300))
    Object.assign(formData, defaultCompanyData)
    Object.assign(originalData, defaultCompanyData)
    cheDoKeToanOld.value = defaultCompanyData.cheDoKeToan
    state.value = 'LOADED'
    hasChanges.value = false
}

export function onFieldChange() {
    hasChanges.value = true
    // Clear error on change
    const mstError = validateMST(formData.maSoThue)
    if (mstError) {
        errors.maSoThue = mstError
    } else {
        errors.maSoThue = undefined
    }
}

export function onSave(): boolean {
    if (!validateForm()) return false

    // Simulate save
    Object.assign(originalData, formData)
    cheDoKeToanOld.value = formData.cheDoKeToan
    hasChanges.value = false
    return true
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        return false // Caller handles confirm
    }
    return true
}

export function restoreOriginal() {
    Object.assign(formData, originalData)
    hasChanges.value = false
    errors.maSoThue = undefined
}



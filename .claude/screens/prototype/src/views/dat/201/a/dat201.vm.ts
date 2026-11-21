import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-201 — FKB Reference
 * Child of DAT-001. FKB reference data.
 *
 * Traceability:
 * - DTOs: ReferenceDTO
 * - States: INITIAL, LOADING, LOADED, ADDING, EDITING, ERROR
 * - I18N: DAT201_1..14 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT201A_1': 'Chi tiết kiểm tra dữ liệu',
        'DAT201A_10': 'Lỗi nghiêm trọng',
        'DAT201A_11': 'Lỗi cảnh báo',
        'DAT201A_12': 'Đang tải...',
        'DAT201A_13': 'Sửa thành công',
        'DAT201A_14': 'Sửa thất bại',
        'DAT201A_15': 'Bỏ qua thành công',
        'DAT201A_16': 'Kết quả kiểm tra không tồn tại.',
        'DAT201A_17': 'Thử lại',
        'DAT201A_18': 'Đã xảy ra lỗi',
        'DAT201A_19': 'Mã lỗi',
        'DAT201A_2': 'Quay lại',
        'DAT201A_20': 'Trường dữ liệu',
        'DAT201A_21': 'Mô tả',
        'DAT201A_22': 'Mức độ',
        'DAT201A_23': 'Giá trị hiện tại',
        'DAT201A_24': 'Giá trị gợi ý',
        'DAT201A_25': 'Trạng thái',
        'DAT201A_26': 'Nghiêm trọng',
        'DAT201A_27': 'Cảnh báo',
        'DAT201A_28': 'Đã xử lý',
        'DAT201A_29': 'Chưa xử lý',
        'DAT201A_3': 'Sửa lỗi',
        'DAT201A_30': 'Áp dụng',
        'DAT201A_31': 'Dùng gợi ý',
        'DAT201A_32': 'Tóm tắt kết quả kiểm tra',
        'DAT201A_33': 'Danh sách lỗi',
        'DAT201A_34': 'Sửa lỗi dữ liệu',
        'DAT201A_35': 'Không có lỗi nào.',
        'DAT201A_36': 'Nguồn dữ liệu',
        'DAT201A_37': 'Thời điểm chạy',
        'DAT201A_38': 'Đang chờ xử lý',
        'DAT201A_39': 'Đã sửa',
        'DAT201A_4': 'Bỏ qua',
        'DAT201A_40': 'Đã bỏ qua',
        'DAT201A_5': 'Tóm tắt',
        'DAT201A_6': 'Danh sách lỗi',
        'DAT201A_7': 'Sửa lỗi',
        'DAT201A_8': 'Mã kiểm tra',
        'DAT201A_9': 'Tổng lỗi',
    },
    en: {
        'DAT201A_1': 'Validation Detail',
        'DAT201A_10': 'Critical Errors',
        'DAT201A_11': 'Warning Errors',
        'DAT201A_12': 'Loading...',
        'DAT201A_13': 'Fix succeeded',
        'DAT201A_14': 'Fix failed',
        'DAT201A_15': 'Skip succeeded',
        'DAT201A_16': 'Validation result does not exist.',
        'DAT201A_17': 'Retry',
        'DAT201A_18': 'Error occurred',
        'DAT201A_19': 'Error Code',
        'DAT201A_2': 'Back',
        'DAT201A_20': 'Data Field',
        'DAT201A_21': 'Description',
        'DAT201A_22': 'Severity',
        'DAT201A_23': 'Current Value',
        'DAT201A_24': 'Suggested Value',
        'DAT201A_25': 'Status',
        'DAT201A_26': 'Critical',
        'DAT201A_27': 'Warning',
        'DAT201A_28': 'Handled',
        'DAT201A_29': 'Pending',
        'DAT201A_3': 'Fix Errors',
        'DAT201A_30': 'Apply',
        'DAT201A_31': 'Use Suggestion',
        'DAT201A_32': 'Validation Summary',
        'DAT201A_33': 'Error List',
        'DAT201A_34': 'Fix Data Errors',
        'DAT201A_35': 'No errors.',
        'DAT201A_36': 'Data Source',
        'DAT201A_37': 'Run At',
        'DAT201A_38': 'Pending',
        'DAT201A_39': 'Fixed',
        'DAT201A_4': 'Skip',
        'DAT201A_40': 'Skipped',
        'DAT201A_5': 'Summary',
        'DAT201A_6': 'Error List',
        'DAT201A_7': 'Fix Errors',
        'DAT201A_8': 'Validation Code',
        'DAT201A_9': 'Total Errors',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface ReferenceDTO {
    maThamChieu: string
    tenThamChieu: string
    loai: string
    giaTri: string
    trangThai: 'ACTIVE' | 'INACTIVE'
    capNhatLanCuoi: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ADDING' | 'EDITING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const refType = ref<'chart' | 'account' | 'center' | 'partner'>('chart')
export const refCode = ref('')

export const references = ref<ReferenceDTO[]>([])
export const refStatus = ref('Đã cấu hình tham chiếu')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const activeRefCount = computed(() => references.value.filter(r => r.trangThai === 'ACTIVE').length)
export const inactiveRefCount = computed(() => references.value.filter(r => r.trangThai === 'INACTIVE').length)
export const filteredReferences = computed(() => {
    let result = references.value
    if (refCode.value) result = result.filter(r => r.maThamChieu.includes(refCode.value) || r.tenThamChieu.includes(refCode.value))
    return result
})
export const certClass = computed(() => references.value.length > 0 && inactiveRefCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadReference() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        references.value = [
            {maThamChieu: 'TK111', tenThamChieu: 'Tiền và tương đương tiền', loai: 'account', giaTri: '111', trangThai: 'ACTIVE', capNhatLanCuoi: '30/05/2026'},
            {maThamChieu: 'TK112', tenThamChieu: 'Đầu tư ngắn hạn', loai: 'account', giaTri: '112', trangThai: 'ACTIVE', capNhatLanCuoi: '30/05/2026'},
            {maThamChieu: 'TK131', tenThamChieu: 'Sản phẩm ngắn hạn', loai: 'account', giaTri: '131', trangThai: 'INACTIVE', capNhatLanCuoi: '28/05/2026'},
        ]
        refStatus.value = 'Đã cấu hình tham chiếu'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được tham chiếu', true)
    }
}

export function addReference() {
    state.value = 'ADDING'
    showToast('Mở form thêm tham chiếu')
}

export function editReference() {
    state.value = 'EDITING'
    showToast('Sửa tham chiếu...')
}

export function exportReference() {
    showToast('Đã xuất tham chiếu FKB')
}
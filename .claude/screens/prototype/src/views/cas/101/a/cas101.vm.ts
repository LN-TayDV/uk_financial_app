import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CAS-101',
        screenName: 'CAS-101 — Cấu hình Nguồn tiền',
        fields_TenNganHang: 'Ngân hàng',
        fields_SoTaiKhoan: 'Số tài khoản',
        fields_TenChuTK: 'Tên chủ TK',
        fields_MaAPI: 'Mã kết nối API',
        fields_TaiKhoanKeToan: 'TK KT ánh xạ',
        fields_TrangThaiKetNoi: 'Trạng thái',
        fields_LanDongBoCuoi: 'Đồng bộ cuối',
        loading: 'Đang tải...',
        error: 'Đã xảy ra lỗi',
        noData: 'Chưa có dữ liệu',
        save: 'Lưu',
        cancel: 'Hủy',
        delete: 'Xóa',
        edit: 'Sửa',
        add: 'Thêm mới',
        export: 'Xuất Excel',
        refresh: 'Làm mới',
        search: 'Tìm kiếm',
        filter: 'Lọc',
        confirm: 'Xác nhận',
        success: 'Thành công',
        required: 'Bắt buộc',
        invalid: 'Không hợp lệ',
        connected: 'Đã kết nối',
        disconnected: 'Chưa kết nối',
    },
    en: {
        screenId: 'CAS-101',
        screenName: 'CAS-101 — Cash Data Source Config',
        fields_TenNganHang: 'Bank',
        fields_SoTaiKhoan: 'Account Number',
        fields_TenChuTK: 'Account Holder',
        fields_MaAPI: 'API Code',
        fields_TaiKhoanKeToan: 'Mapping Account',
        fields_TrangThaiKetNoi: 'Status',
        fields_LanDongBoCuoi: 'Last Sync',
        loading: 'Loading...',
        error: 'Error occurred',
        noData: 'No data',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add new',
        export: 'Export Excel',
        refresh: 'Refresh',
        search: 'Search',
        filter: 'Filter',
        confirm: 'Confirm',
        success: 'Success',
        required: 'Required',
        invalid: 'Invalid',
        connected: 'Connected',
        disconnected: 'Disconnected',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showModal = ref(false)
export const modalMode = ref<'add' | 'edit'>('add')
export const searchQuery = ref('')

export interface CashSource {
    id: number
    tenNganHang: string
    soTaiKhoan: string
    tenChuTK: string
    maAPI: string
    taiKhoanKeToan: string
    trangThaiKetNoi: 'connected' | 'disconnected'
    lanDongBoCuoi: string
}

export const cashSources = ref<CashSource[]>([
    {
        id: 1,
        tenNganHang: 'Vietcombank',
        soTaiKhoan: '1234567890',
        tenChuTK: 'Công ty TNHH ABC',
        maAPI: 'VCB-API-001',
        taiKhoanKeToan: '1121',
        trangThaiKetNoi: 'connected',
        lanDongBoCuoi: '2024-01-15 08:30'
    },
    {
        id: 2,
        tenNganHang: 'VietinBank',
        soTaiKhoan: '9876543210',
        tenChuTK: 'Công ty TNHH ABC',
        maAPI: 'VTB-API-002',
        taiKhoanKeToan: '1122',
        trangThaiKetNoi: 'connected',
        lanDongBoCuoi: '2024-01-15 08:25'
    },
    {
        id: 3,
        tenNganHang: 'BIDV',
        soTaiKhoan: '4567890123',
        tenChuTK: 'Công ty TNHH ABC',
        maAPI: 'BIDV-API-003',
        taiKhoanKeToan: '1123',
        trangThaiKetNoi: 'disconnected',
        lanDongBoCuoi: '2024-01-10 10:00'
    },
    {
        id: 4,
        tenNganHang: 'ACB',
        soTaiKhoan: '7890123456',
        tenChuTK: 'Công ty TNHH ABC',
        maAPI: 'ACB-API-004',
        taiKhoanKeToan: '1124',
        trangThaiKetNoi: 'connected',
        lanDongBoCuoi: '2024-01-15 08:20'
    },
])

export const editingItem = ref<CashSource | null>(null)

export const filteredItems = ref<CashSource[]>([...cashSources.value])

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function searchItems(query: string) {
    searchQuery.value = query
    filteredItems.value = cashSources.value.filter(item =>
        item.tenNganHang.toLowerCase().includes(query.toLowerCase()) ||
        item.soTaiKhoan.includes(query) ||
        item.tenChuTK.toLowerCase().includes(query.toLowerCase())
    )
}

export function openAddModal() {
    modalMode.value = 'add'
    editingItem.value = {
        id: 0,
        tenNganHang: '',
        soTaiKhoan: '',
        tenChuTK: '',
        maAPI: '',
        taiKhoanKeToan: '',
        trangThaiKetNoi: 'disconnected',
        lanDongBoCuoi: ''
    }
    showModal.value = true
}

export function openEditModal(item: CashSource) {
    modalMode.value = 'edit'
    editingItem.value = {...item}
    showModal.value = true
}

export function closeModal() {
    showModal.value = false
    editingItem.value = null
}

export async function saveItem() {
    if (!editingItem.value) return
    if (modalMode.value === 'add') {
        editingItem.value.id = Math.max(...cashSources.value.map(i => i.id)) + 1
        cashSources.value.push({...editingItem.value})
        showToastMsg('Đã thêm nguồn tiền mới!', 'success')
    } else {
        const idx = cashSources.value.findIndex(i => i.id === editingItem.value!.id)
        if (idx >= 0) cashSources.value[idx] = {...editingItem.value}
        showToastMsg('Đã cập nhật nguồn tiền!', 'success')
    }
    closeModal()
    searchItems(searchQuery.value)
}

export async function deleteItem(id: number) {
    cashSources.value = cashSources.value.filter(i => i.id !== id)
    showToastMsg('Đã xóa nguồn tiền!', 'success')
    searchItems(searchQuery.value)
}

export async function refreshData() {
    screenState.value = 'LOADING'
    showToastMsg(i18n.vi.loading, 'success')
    await new Promise(r => setTimeout(r, 1000))
    screenState.value = 'LOADED'
    showToastMsg('Đã làm mới dữ liệu!', 'success')
}

export async function exportExcel() {
    showToastMsg('Đang xuất Excel...', 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg('Đã xuất Excel thành công!', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}



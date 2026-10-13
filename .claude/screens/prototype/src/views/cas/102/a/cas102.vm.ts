import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CAS-102',
        screenName: 'CAS-102 — Cấu hình Kịch bản Dự báo',
        fields_TenKichBan: 'Tên kịch bản',
        fields_NguongTienMatAnToan: 'Ngưỡng TM an toàn',
        fields_MacDinh: 'Mặc định',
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
        active: 'Đang hoạt động',
        inactive: 'Không hoạt động',
    },
    en: {
        screenId: 'CAS-102',
        screenName: 'CAS-102 — Cash Forecast Scenario Config',
        fields_TenKichBan: 'Scenario Name',
        fields_NguongTienMatAnToan: 'Safety Cash Threshold',
        fields_MacDinh: 'Default',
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
        active: 'Active',
        inactive: 'Inactive',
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

export interface Scenario {
    id: number
    tenKichBan: string
    nguongTienMatAnToan: number
    macDinh: boolean
    active: boolean
    createdAt: string
}

export const scenarios = ref<Scenario[]>([
    {
        id: 1,
        tenKichBan: 'Kịch bản Cơ sở',
        nguongTienMatAnToan: 500000000,
        macDinh: true,
        active: true,
        createdAt: '2024-01-01'
    },
    {
        id: 2,
        tenKichBan: 'Kịch bản Lạc quan',
        nguongTienMatAnToan: 400000000,
        macDinh: false,
        active: true,
        createdAt: '2024-01-05'
    },
    {
        id: 3,
        tenKichBan: 'Kịch bản Bi quan',
        nguongTienMatAnToan: 600000000,
        macDinh: false,
        active: false,
        createdAt: '2024-01-10'
    },
])

export const editingItem = ref<Scenario | null>(null)
export const filteredItems = ref<Scenario[]>([...scenarios.value])

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}

export function searchItems(query: string) {
    searchQuery.value = query
    filteredItems.value = scenarios.value.filter(item =>
        item.tenKichBan.toLowerCase().includes(query.toLowerCase())
    )
}

export function openAddModal() {
    modalMode.value = 'add'
    editingItem.value = {
        id: 0,
        tenKichBan: '',
        nguongTienMatAnToan: 0,
        macDinh: false,
        active: true,
        createdAt: new Date().toISOString().split('T')[0]
    }
    showModal.value = true
}

export function openEditModal(item: Scenario) {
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
        editingItem.value.id = Math.max(...scenarios.value.map(i => i.id)) + 1
        scenarios.value.push({...editingItem.value})
        showToastMsg('Đã thêm kịch bản mới!', 'success')
    } else {
        const idx = scenarios.value.findIndex(i => i.id === editingItem.value!.id)
        if (idx >= 0) scenarios.value[idx] = {...editingItem.value}
        showToastMsg('Đã cập nhật kịch bản!', 'success')
    }
    closeModal()
    searchItems(searchQuery.value)
}

export async function deleteItem(id: number) {
    scenarios.value = scenarios.value.filter(i => i.id !== id)
    showToastMsg('Đã xóa kịch bản!', 'success')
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



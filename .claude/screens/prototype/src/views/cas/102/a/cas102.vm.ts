import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'CAS102A_1': 'Đang hoạt động',
        'CAS102A_10': 'Ngưỡng TM an toàn',
        'CAS102A_11': 'Tên kịch bản',
        'CAS102A_12': 'Lọc',
        'CAS102A_13': 'Không hoạt động',
        'CAS102A_14': 'Không hợp lệ',
        'CAS102A_15': 'Đang tải...',
        'CAS102A_16': 'Chưa có dữ liệu',
        'CAS102A_17': 'Làm mới',
        'CAS102A_18': 'Bắt buộc',
        'CAS102A_19': 'Lưu',
        'CAS102A_2': 'Thêm mới',
        'CAS102A_20': 'Tìm kiếm',
        'CAS102A_21': 'Thành công',
        'CAS102A_3': 'Hủy',
        'CAS102A_4': 'Xác nhận',
        'CAS102A_5': 'Xóa',
        'CAS102A_6': 'Sửa',
        'CAS102A_7': 'Đã xảy ra lỗi',
        'CAS102A_8': 'Xuất Excel',
        'CAS102A_9': 'Mặc định'
    },
    en: {
        'CAS102A_1': 'Active',
        'CAS102A_10': 'Safety Cash Threshold',
        'CAS102A_11': 'Scenario Name',
        'CAS102A_12': 'Filter',
        'CAS102A_13': 'Inactive',
        'CAS102A_14': 'Invalid',
        'CAS102A_15': 'Loading...',
        'CAS102A_16': 'No data',
        'CAS102A_17': 'Refresh',
        'CAS102A_18': 'Required',
        'CAS102A_19': 'Save',
        'CAS102A_2': 'Add new',
        'CAS102A_20': 'Search',
        'CAS102A_21': 'Success',
        'CAS102A_3': 'Cancel',
        'CAS102A_4': 'Confirm',
        'CAS102A_5': 'Delete',
        'CAS102A_6': 'Edit',
        'CAS102A_7': 'Error occurred',
        'CAS102A_8': 'Export Excel',
        'CAS102A_9': 'Default'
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



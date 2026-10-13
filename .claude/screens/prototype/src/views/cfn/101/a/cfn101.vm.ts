import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CFN-101',
        screenName: 'CFN-101 — Cấu hình Phân tích Tài chính',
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
        confirm: 'Xác nhận',
        success: 'Thành công',
    },
    en: {
        screenId: 'CFN-101',
        screenName: 'CFN-101 — Financial Analysis Config',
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
        confirm: 'Confirm',
        success: 'Success',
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

export interface ConfigItem {
    id: number
    key: string
    value: string
    description: string
    active: boolean
}

export const configItems = ref<ConfigItem[]>([
    {id: 1, key: 'DUPONT_MODE', value: 'STANDARD', description: 'Chế độ phân tích Dupont', active: true},
    {id: 2, key: 'ZSCORE_WEIGHT_SET', value: 'VN', description: 'Bộ trọng số Z-Score', active: true},
    {id: 3, key: 'CASHFLOW_PERIOD', value: 'QUARTERLY', description: 'Kỳ phân tích dòng tiền', active: true},
    {id: 4, key: 'EXPORT_CURRENCY', value: 'VND', description: 'Đơn vị tiền tệ xuất báo cáo', active: true},
])

export const editingItem = ref<ConfigItem | null>(null)
export const filteredItems = ref<ConfigItem[]>([...configItems.value])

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
    filteredItems.value = configItems.value.filter(item =>
        item.key.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
    )
}

export function openAddModal() {
    modalMode.value = 'add'
    editingItem.value = {id: 0, key: '', value: '', description: '', active: true}
    showModal.value = true
}

export function openEditModal(item: ConfigItem) {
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
        editingItem.value.id = Math.max(...configItems.value.map(i => i.id)) + 1
        configItems.value.push({...editingItem.value})
        showToastMsg('Đã thêm cấu hình mới!', 'success')
    } else {
        const idx = configItems.value.findIndex(i => i.id === editingItem.value!.id)
        if (idx >= 0) configItems.value[idx] = {...editingItem.value}
        showToastMsg('Đã cập nhật cấu hình!', 'success')
    }
    closeModal()
    searchItems(searchQuery.value)
}

export async function deleteItem(id: number) {
    configItems.value = configItems.value.filter(i => i.id !== id)
    showToastMsg('Đã xóa cấu hình!', 'success')
    searchItems(searchQuery.value)
}

export async function refreshData() {
    screenState.value = 'LOADING'
    showToastMsg(i18n.vi.loading, 'success')
    await new Promise(r => setTimeout(r, 1000))
    screenState.value = 'LOADED'
    showToastMsg('Đã làm mới dữ liệu!', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}



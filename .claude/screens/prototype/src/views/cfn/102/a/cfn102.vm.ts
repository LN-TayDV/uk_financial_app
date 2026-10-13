import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CFN-102',
        screenName: 'CFN-102 — Cấu hình Báo cáo Tài chính',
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
        screenId: 'CFN-102',
        screenName: 'CFN-102 — Financial Report Config',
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

export interface ReportConfig {
    id: number
    reportName: string
    template: string
    format: 'PDF' | 'EXCEL' | 'BOTH'
    schedule: string
    recipients: string
    active: boolean
}

export const reportConfigs = ref<ReportConfig[]>([
    {
        id: 1,
        reportName: 'Báo cáo Lưu chuyển tiền tệ',
        template: 'B03_TEMPLATE',
        format: 'PDF',
        schedule: 'Hàng quý',
        recipients: 'finance@company.com',
        active: true
    },
    {
        id: 2,
        reportName: 'Báo cáo Tài chính Tổng hợp',
        template: 'FS_FULL',
        format: 'BOTH',
        schedule: 'Hàng tháng',
        recipients: 'cfo@company.com',
        active: true
    },
    {
        id: 3,
        reportName: 'Báo cáo Dòng tiền Dự báo',
        template: 'CF_FORECAST',
        format: 'EXCEL',
        schedule: 'Hàng tuần',
        recipients: 'treasury@company.com',
        active: true
    },
    {
        id: 4,
        reportName: 'Báo cáo Z-Score',
        template: 'ZSCORE_RPT',
        format: 'PDF',
        schedule: 'Hàng quý',
        recipients: 'risk@company.com',
        active: false
    },
])

export const editingItem = ref<ReportConfig | null>(null)
export const filteredItems = ref<ReportConfig[]>([...reportConfigs.value])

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
    filteredItems.value = reportConfigs.value.filter(item =>
        item.reportName.toLowerCase().includes(query.toLowerCase()) ||
        item.template.toLowerCase().includes(query.toLowerCase())
    )
}

export function openAddModal() {
    modalMode.value = 'add'
    editingItem.value = {id: 0, reportName: '', template: '', format: 'PDF', schedule: '', recipients: '', active: true}
    showModal.value = true
}

export function openEditModal(item: ReportConfig) {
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
        editingItem.value.id = Math.max(...reportConfigs.value.map(i => i.id)) + 1
        reportConfigs.value.push({...editingItem.value})
        showToastMsg('Đã thêm cấu hình báo cáo!', 'success')
    } else {
        const idx = reportConfigs.value.findIndex(i => i.id === editingItem.value!.id)
        if (idx >= 0) reportConfigs.value[idx] = {...editingItem.value}
        showToastMsg('Đã cập nhật cấu hình báo cáo!', 'success')
    }
    closeModal()
    searchItems(searchQuery.value)
}

export async function deleteItem(id: number) {
    reportConfigs.value = reportConfigs.value.filter(i => i.id !== id)
    showToastMsg('Đã xóa cấu hình báo cáo!', 'success')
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



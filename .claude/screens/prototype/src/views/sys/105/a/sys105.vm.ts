import {currentLang} from '@/composables/useLanguage'

/**
 * SYS105 ViewModel — Kỳ phân tích & báo cáo
 */
import {ref} from 'vue'

// ============ i18n ============
export const i18n = {
    vi: {
        SYS105_1: 'SYS-105',
        SYS105_2: 'Kỳ phân tích & báo cáo',
        SYS105_3: 'Xuất Excel',
        SYS105_4: 'Làm mới',
        SYS105_5: 'Draft',
        SYS105_6: 'Kỳ hiện tại',
        SYS105_7: 'Trạng thái',
        SYS105_8: 'Hạn nộp BCTC năm',
        SYS105_9: 'Lưu',
        SYS105_10: 'Hủy',
    },
            'SYS105A_C_N_TRI_N_KHAI_Y_THE': 'Cần triển khai đầy đủ theo wire + entity/domain/i18n',
        'SYS105A_HTML_M_U_THI_T_K_CHI': 'HTML mẫu — thiết kế chi tiết',
        'SYS105A_H_Y': 'Hủy',
        'SYS105A_L_U': 'Lưu',
        'SYS105A_TR_NG_TH_I': 'Trạng thái:',
        'SYS105A_T_NG_Y': 'Từ ngày',
        'SYS105A_WIRE_SPEC_4': '        'SYS105A_C_N_TRI_N_KHAI_Y_THE': 'Cần triển khai đầy đủ theo wire + entity/domain/i18n',
        'SYS105A_HTML_M_U_THI_T_K_CHI': 'HTML mẫu — thiết kế chi tiết',
        'SYS105A_H_Y': 'Hủy',
        'SYS105A_L_U': 'Lưu',
        'SYS105A_TR_NG_TH_I': 'Trạng thái:',
        'SYS105A_T_NG_Y': 'Từ ngày',
        'SYS105A_WIRE_SPEC_4': 'Wire — SPEC §4',
        'SYS105A_N_NG_Y': 'Đến ngày',
Wire — SPEC §4',
        'SYS105A_N_NG_Y': 'Đến ngày',
en: {
        SYS105_1: 'SYS-105',
        SYS105_2: 'Analysis Period & Reports',
        SYS105_3: 'Export Excel',
        SYS105_4: 'Refresh',
        SYS105_5: 'Draft',
        SYS105_6: 'Current Period',
        SYS105_7: 'Status',
        SYS105_8: 'Annual Report Deadline',
        SYS105_9: 'Save',
        SYS105_10: 'Cancel',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
export const currentPeriod = ref('2026-Q2')
export const status = ref<'draft' | 'ready'>('draft')
export const deadline = ref('')

export function exportExcel() {
    alert(t('SYS105_3') + ' — (placeholder) xuất Excel báo cáo kỳ phân tích')
}

export function refresh() {
    alert(t('SYS105_4') + ' — (placeholder) làm mới dữ liệu kỳ phân tích')
}



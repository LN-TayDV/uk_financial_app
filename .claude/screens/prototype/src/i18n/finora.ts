/**
 * `finora` i18n namespace — centralized component-level strings for the P3
 * financial control kit (FinoraTable / FinoraMatrix / FinoraCombobox /
 * FinoraMultiSelect / FinoraChart).
 *
 * View styles and screen i18n bundles under `.claude/screens` stay as-is;
 * this file is the single SoT for strings the kit itself renders (empty states,
 * pagination, aria labels, combobox/checkbox semantics, scenario overlay).
 *
 * Usage:
 *   import {finora, useFinoraI18n} from '@/i18n/finora'
 *   const {fin} = useFinoraI18n()
 *   fin.TABLE_EMPTY            // current-language string, reactive
 *
 * Or, in non-setup contexts:
 *   import {finora} from '@/i18n/finora'
 *   finora[locale].TABLE_EMPTY
 */
import {computed, readonly, type ComputedRef, type Ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

export const finora: Record<'vi' | 'en', Record<string, string>> = {
    vi: {
        // Table
        TABLE_EMPTY: 'Không có dữ liệu',
        TABLE_SEARCH: 'Tìm kiếm...',
        TABLE_PAGE: 'Trang',
        TABLE_SHOWING: 'Hiển thị',
        TABLE_OF: 'của',
        TABLE_PREV: 'Trang trước',
        TABLE_NEXT: 'Trang tiếp',
        TABLE_A11Y_ANNOUNCE_SORT: 'Sắp xếp cột theo {key} {order}',
        TABLE_A11Y_ANNOUNCE_PAGE: 'Đang xem trang {page}/{total}',
        TABLE_A11Y_ROWS: '{count} dòng',
        TABLE_A11Y_COLUMN: 'Cột',
        TABLE_A11Y_SORT_ASC: 'Đang sắp xếp tăng dần',
        TABLE_A11Y_SORT_DESC: 'Đang sắp xếp giảm dần',
        TABLE_A11Y_DELTA: 'Biến động',
        TABLE_A11Y_MONEY: 'Tiền tệ',
        TABLE_A11Y_PERCENT: 'Phần trăm',
        // Matrix
        MATRIX_A11Y_ANNOUNCE_CELL: 'Ô {row} {col}',
        MATRIX_A11Y_ANNOUNCE_ROW: 'Dòng {row}',
        MATRIX_A11Y_ANNOUNCE_COL: 'Cột {col}',
        MATRIX_A11Y_ANNOUNCE_VALUE: 'Giá trị {value}',
        MATRIX_A11Y_ANNOUNCE_TT: 'Thang so {heat}',
        MATRIX_A11Y_ROW: 'Hàng {label}',
        MATRIX_A11Y_COL: 'Cột {label}',
        MATRIX_EMPTY: 'Chưa có dữ liệu ma trận',
        // Combobox
        COMBOBOX_A11Y_PLACEHOLDER: 'Chọn hoặc tìm kiếm...',
        COMBOBOX_A11Y_NO_RESULTS: 'Không có kết quả',
        COMBOBOX_A11Y_SELECTED: '{count} mục đã chọn',
        COMBOBOX_A11Y_LIST: 'Danh sách {count} lựa chọn',
        COMBOBOX_A11Y_ACTIVE: 'Đang chọn',
        COMBOBOX_A11Y_ANNOUNCE: 'Đã chọn {label}',
        // MultiSelect
        MULTISELECT_A11Y_LABEL: 'Chọn nhiều',
        MULTISELECT_A11Y_SELECT_ALL: 'Chọn tất cả',
        MULTISELECT_A11Y_DESELECT_ALL: 'Bỏ chọn tất cả',
        MULTISELECT_A11Y_SELECTED: '{count} mục đã chọn',
        MULTISELECT_A11Y_NONE: 'Chưa chọn',
        MULTISELECT_A11Y_INDETERMINATE: 'Bỏ chọn một phần',
        // Chart / scenario
        CHART_A11Y_ANNOUNCE_SCENARIO: '{scenario}',
        CHART_A11Y_SCENARIO_BASE: 'Trạng thái cơ sở',
        CHART_A11Y_SCENARIO_UPSIDE: 'Kịch bản lạc quan',
        CHART_A11Y_SCENARIO_DOWNSIDE: 'Kịch bản bi quan',
        CHART_A11Y_LEGEND: 'Chú thích',
        CHART_EMPTY: 'Chưa có dữ liệu biểu đồ',
    },
    en: {
        // Table
        TABLE_EMPTY: 'No data',
        TABLE_SEARCH: 'Search...',
        TABLE_PAGE: 'Page',
        TABLE_SHOWING: 'Showing',
        TABLE_OF: 'of',
        TABLE_PREV: 'Previous page',
        TABLE_NEXT: 'Next page',
        TABLE_A11Y_ANNOUNCE_SORT: 'Sort by {key} {order}',
        TABLE_A11Y_ANNOUNCE_PAGE: 'Viewing page {page} of {total}',
        TABLE_A11Y_ROWS: '{count} rows',
        TABLE_A11Y_COLUMN: 'Column',
        TABLE_A11Y_SORT_ASC: 'Sorted ascending',
        TABLE_A11Y_SORT_DESC: 'Sorted descending',
        TABLE_A11Y_DELTA: 'Delta',
        TABLE_A11Y_MONEY: 'Money',
        TABLE_A11Y_PERCENT: 'Percent',
        // Matrix
        MATRIX_A11Y_ANNOUNCE_CELL: 'Cell {row} {col}',
        MATRIX_A11Y_ANNOUNCE_ROW: 'Row {row}',
        MATRIX_A11Y_ANNOUNCE_COL: 'Column {col}',
        MATRIX_A11Y_ANNOUNCE_VALUE: 'Value {value}',
        MATRIX_A11Y_ANNOUNCE_TT: 'Heat band {heat}',
        MATRIX_A11Y_ROW: 'Row {label}',
        MATRIX_A11Y_COL: 'Column {label}',
        MATRIX_EMPTY: 'No matrix data',
        // Combobox
        COMBOBOX_A11Y_PLACEHOLDER: 'Select or search...',
        COMBOBOX_A11Y_NO_RESULTS: 'No results',
        COMBOBOX_A11Y_SELECTED: '{count} selected',
        COMBOBOX_A11Y_LIST: '{count} options available',
        COMBOBOX_A11Y_ACTIVE: 'Active',
        COMBOBOX_A11Y_ANNOUNCE: 'Selected {label}',
        // MultiSelect
        MULTISELECT_A11Y_LABEL: 'Select many',
        MULTISELECT_A11Y_SELECT_ALL: 'Select all',
        MULTISELECT_A11Y_DESELECT_ALL: 'Deselect all',
        MULTISELECT_A11Y_SELECTED: '{count} selected',
        MULTISELECT_A11Y_NONE: 'None selected',
        MULTISELECT_A11Y_INDETERMINATE: 'Partially checked',
        // Chart / scenario
        CHART_A11Y_ANNOUNCE_SCENARIO: '{scenario}',
        CHART_A11Y_SCENARIO_BASE: 'Base case',
        CHART_A11Y_SCENARIO_UPSIDE: 'Upside scenario',
        CHART_A11Y_SCENARIO_DOWNSIDE: 'Downside scenario',
        CHART_A11Y_LEGEND: 'Legend',
        CHART_EMPTY: 'No chart data',
    },
}

function fill(template: string, vars: Record<string, string | number>): string {
    return Object.entries(vars).reduce(
        (acc, [k, v]) => acc.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
        template
    )
}

/**
 * Build a string that fills `{key}` placeholders in a template using the given
 * variables. Safe against partial template matches.
 */
export function fillTemplate(template: string, vars: Record<string, string | number>): string {
    return fill(template, vars)
}

export interface FinoraI18nApi {
    /** Full vi/en dictionary — access directly with `finora[locale].TABLE_EMPTY`. */
    catalog: typeof finora
    /** Current language code, reactive. */
    locale: ComputedRef<'vi' | 'en'>
    /**
     * Current-language strings as a reactive object: `fin.value.TABLE_EMPTY`.
     * Re-evaluates on language change.
     */
    fin: ComputedRef<Record<string, string>>
    /**
     * Template-aware `t`: `fin.t('TABLE_A11Y_ANNOUNCE_SORT', {key: 'price', order: 'asc'})`
     * resolves the current-language template and fills `{key}` placeholders.
     */
    t: (key: string, vars?: Record<string, string | number>) => string
    /** Readonly raw ref of the locale. */
    localeRef: Readonly<Ref<'vi' | 'en'>>
}

export function useFinoraI18n(): FinoraI18nApi {
    const locale = computed(() => currentLang.value)
    const fin = computed<Record<string, string>>(() => finora[locale.value])

    function t(key: string, vars?: Record<string, string | number>): string {
        const template = finora[locale.value]?.[key]
        if (!template) return key
        return vars ? fill(template, vars) : template
    }

    return {catalog: finora, locale, fin, t, localeRef: readonly(locale)}
}

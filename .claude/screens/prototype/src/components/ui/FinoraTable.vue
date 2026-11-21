<template>
    <div class="data-table-container card">
        <!-- P3: live region announces sort / page changes to screen readers -->
        <div class="finora-sr" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</div>

        <!-- Table Header -->
        <div v-if="title || $slots.header" class="table-top">
            <div class="table-header-left">
                <h2 v-if="title">{{ title }}</h2>
                <p v-if="subtitle" class="muted">{{ subtitle }}</p>
            </div>
            <div v-if="$slots.header" class="table-header-right">
                <slot name="header"/>
            </div>
        </div>

        <!-- Filters & Search Bar -->
        <div v-if="showFilters || showSearch" class="table-filters">
            <div v-if="showFilters" class="filters-row">
                <slot name="filters"/>
            </div>
            <div v-if="showSearch" class="table-search">
                <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2"/>
                </svg>
                <input
                    v-model="searchQuery"
                    :placeholder="searchPlaceholder || t('TABLE_SEARCH')"
                    class="search-input"
                    type="search"
                    :aria-label="searchPlaceholder || t('TABLE_SEARCH')"
                    @input="handleSearch"
                />
            </div>
        </div>

        <!-- Table -->
        <div class="table-wrap">
            <table :class="['data-table', { 'table-striped': striped }]">
                <caption v-if="caption" class="finora-sr">{{ caption }}</caption>
                <thead>
                <tr>
                    <th
                        v-for="col in columns"
                        :key="col.key"
                        :class="[
                                col.align === 'right' ? 'num' : '',
                                col.align === 'center' ? 'text-center' : '',
                                col.sortable ? 'sortable' : ''
                            ]"
                        :style="{ width: col.width }"
                        :scope="col.rowHeader ? 'row' : 'col'"
                        :aria-sort="sortAria(col.key)"
                        :tabindex="col.sortable ? 0 : undefined"
                        @click="col.sortable && handleSort(col.key)"
                        @keydown.enter.prevent="col.sortable && handleSort(col.key)"
                        @keydown.space.prevent="col.sortable && handleSort(col.key)"
                    >
                        <slot :name="'header-cell-' + col.key">
                            {{ col.label }}
                        </slot>
                        <span v-if="col.sortable" class="sort-indicator" aria-hidden="true">
                                {{ getSortIndicator(col.key) }}
                            </span>
                    </th>
                </tr>
                </thead>
                <tbody>
                <!-- Loading Skeleton -->
                <template v-if="loading">
                    <tr v-for="i in 5" :key="'skeleton-' + i">
                        <td v-for="col in columns" :key="col.key">
                            <div class="skeleton-cell"></div>
                        </td>
                    </tr>
                </template>

                <!-- Empty State -->
                <template v-else-if="filteredData.length === 0">
                    <tr class="empty-row">
                        <td :colspan="columns.length" :class="['finora-table__empty', props.emptyClass]">
                            <div class="empty-state">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        stroke-linecap="round" stroke-linejoin="round"
                                        stroke-width="2"/>
                                </svg>
                                <p>{{ emptyMessage }}</p>
                            </div>
                        </td>
                    </tr>
                </template>

                <!-- Data Rows -->
                <template v-else>
                    <tr
                        v-for="(row, index) in paginatedData"
                        :key="getRowKey(row, index)"
                        :class="{ clickable: rowClickable }"
                        @click="handleRowClick(row)"
                    >
                        <td
                            v-for="col in columns"
                            :key="col.key"
                            :class="[
                                    col.align === 'right' ? 'num' : '',
                                    col.align === 'center' ? 'text-center' : ''
                                ]"
                            :style="{ width: col.width }"
                        >
                            <slot :name="'cell-' + col.key" :row="row" :value="getNestedValue(row, col.key)">
                                <template v-if="col.format === 'asset'">
                                    <div class="asset">
                                        <div :style="getTickerStyle(row, col.key)" class="ticker">
                                            {{ getTicker(row, col.key) }}
                                        </div>
                                        <div>
                                            <b>{{ getAssetName(row, col.key) }}</b>
                                            <small>{{ getAssetMeta(row, col.key) }}</small>
                                        </div>
                                    </div>
                                </template>
                                <template v-else-if="col.format === 'delta'">
                                    <span
                                        :class="['finora-delta', `finora-delta--${getDeltaTone(row, col)}`]"
                                        :aria-label="getDeltaAria(row, col)"
                                    >
                                        {{ formatDeltaCell(row, col) }}
                                    </span>
                                </template>
                                <template v-else>
                                        <span :class="getValueClass(getNestedValue(row, col.key), col)">
                                            {{ formatCell(getNestedValue(row, col.key), col) }}
                                        </span>
                                </template>
                            </slot>
                        </td>
                    </tr>
                </template>
                </tbody>
            </table>
        </div>

        <!-- Footer notice -->
        <div v-if="footerNotice" class="table-footer-notice">
            {{ footerNotice }}
        </div>

        <!-- Pagination -->
        <div v-if="showPagination && filteredData.length > 0" class="table-footer">
            <div class="pagination-info">
                {{ t('TABLE_SHOWING') }} {{ paginationStart }} - {{ paginationEnd }} {{ t('TABLE_OF') }} {{ filteredData.length }}
            </div>
            <div class="pagination-controls" role="group" :aria-label="t('TABLE_PAGE')">
                <button
                    :disabled="currentPage === 1"
                    class="btn btn-sm"
                    :aria-label="t('TABLE_PREV')"
                    @click="currentPage--"
                >
                    <svg fill="none" height="16" stroke="currentColor" viewBox="0 0 24 24" width="16" aria-hidden="true">
                        <path d="M15 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </button>
                <button
                    v-for="page in visiblePages"
                    :key="page"
                    :class="['btn btn-sm', { active: page === currentPage }]"
                    :aria-current="page === currentPage ? 'page' : undefined"
                    @click="currentPage = page"
                >
                    {{ page }}
                </button>
                <button
                    :disabled="currentPage === totalPages"
                    class="btn btn-sm"
                    :aria-label="t('TABLE_NEXT')"
                    @click="currentPage++"
                >
                    <svg fill="none" height="16" stroke="currentColor" viewBox="0 0 24 24" width="16" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {currentLang} from '@/composables/useLanguage'
import {useFinoraI18n} from '@/i18n/finora'
import {computeDelta, formatDelta, formatMoney, formatPercent, EM_DASH} from './finoraFormat'

const lang = computed(() => currentLang.value)
const {t} = useFinoraI18n()

export interface TableColumn {
    key: string
    label: string
    sortable?: boolean
    align?: 'left' | 'center' | 'right'
    width?: string
    /**
     * Cell format. P3 additions:
     *  - `delta`  — variance vs a base value (`baseKey` / `baseValue`), signed + coloured
     *  - `currency` now renders through Intl with an explicit currency code
     */
    format?: 'text' | 'currency' | 'percent' | 'date' | 'number' | 'status' | 'asset' | 'delta'
    tickerKey?: string   // For asset format
    nameKey?: string     // For asset format
    metaKey?: string     // For asset format
    tickerColor?: string // For asset format
    /** Currency code for `currency` / `delta` columns. Default `VND`. */
    currency?: 'VND' | 'USD' | 'EUR' | 'JPY'
    /** For `delta`: key of the current-period value on the row. Defaults to `key`. */
    valueKey?: string
    /** For `delta`: key of the base-period value on the row. */
    baseKey?: string
    /** For `delta`: static base value (used when `baseKey` is absent). */
    baseValue?: number | null
    /** For `delta`: how to render — `percent` (default), `absolute`, `both`. */
    deltaMode?: 'percent' | 'absolute' | 'both'
    /** For `percent` columns: whether the source value is a fraction (0.125) or already a percent (12.5). */
    percentScale?: 'percent' | 'fraction'
    /** Marks the column as the row header (renders `scope="row"`). */
    rowHeader?: boolean
}

const props = withDefaults(defineProps<{
    columns: TableColumn[]
    data: any[]
    title?: string
    subtitle?: string
    footerNotice?: string
    loading?: boolean
    striped?: boolean
    rowClickable?: boolean
    showSearch?: boolean
    showFilters?: boolean
    showPagination?: boolean
    searchPlaceholder?: string
    emptyMessage?: string
    itemLabel?: string
    defaultSortKey?: string
    defaultSortOrder?: 'asc' | 'desc'
    pageSize?: number
    /** Accessible caption for the table (screen readers). */
    caption?: string
    /** Custom class for the empty state td element. */
    emptyClass?: string
}>(), {
    loading: false,
    striped: true,
    rowClickable: false,
    showSearch: true,
    showFilters: false,
    showPagination: true,
    searchPlaceholder: 'Tìm kiếm...',
    emptyMessage: 'Không có dữ liệu',
    itemLabel: 'mục',
    pageSize: 10,
    emptyClass: '',
})

const emit = defineEmits<{
    (e: 'row-click', row: any): void
    (e: 'sort', key: string, order: 'asc' | 'desc'): void
    (e: 'search', query: string): void
}>()

// Search
const searchQuery = ref('')
const filteredBySearch = computed(() => {
    if (!searchQuery.value) return props.data
    const query = searchQuery.value.toLowerCase()
    return props.data.filter(row =>
        Object.values(row).some(val =>
            String(val).toLowerCase().includes(query)
        )
    )
})

function handleSearch() {
    currentPage.value = 1
    emit('search', searchQuery.value)
}

// Sorting
const sortKey = ref(props.defaultSortKey || '')
const sortOrder = ref<'asc' | 'desc'>(props.defaultSortOrder || 'asc')

const sortedData = computed(() => {
    if (!sortKey.value) return filteredBySearch.value
    return [...filteredBySearch.value].sort((a, b) => {
        const aVal = getNestedValue(a, sortKey.value)
        const bVal = getNestedValue(b, sortKey.value)
        if (aVal === bVal) return 0
        if (aVal == null) return 1
        if (bVal == null) return -1
        const cmp = aVal < bVal ? -1 : 1
        return sortOrder.value === 'asc' ? cmp : -cmp
    })
})

const filteredData = computed(() => sortedData.value)

// Pagination
const currentPage = ref(1)
const totalPages = computed(() => Math.ceil(filteredData.value.length / props.pageSize))
const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * props.pageSize
    return filteredData.value.slice(start, start + props.pageSize)
})
const paginationStart = computed(() =>
    Math.min((currentPage.value - 1) * props.pageSize + 1, filteredData.value.length)
)
const paginationEnd = computed(() =>
    Math.min(currentPage.value * props.pageSize, filteredData.value.length)
)
const visiblePages = computed(() => {
    const pages: number[] = []
    const start = Math.max(1, currentPage.value - 2)
    const end = Math.min(totalPages.value, start + 4)
    for (let i = start; i <= end; i++) pages.push(i)
    return pages
})

// P3: screen-reader announcement (sort / page changes)
const announcement = ref('')

function handleSort(key: string) {
    if (sortKey.value === key) {
        sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
        sortKey.value = key
        sortOrder.value = 'asc'
    }
    const colLabel = props.columns.find(c => c.key === key)?.label || key
    const direction = sortOrder.value === 'asc'
        ? t('TABLE_A11Y_SORT_ASC')
        : t('TABLE_A11Y_SORT_DESC')
    announcement.value = `${colLabel} ${direction}`
    emit('sort', key, sortOrder.value)
}

function getSortIndicator(key: string): string {
    if (sortKey.value !== key) return ''
    return sortOrder.value === 'asc' ? '↑' : '↓'
}

/** ARIA `aria-sort` value for a sortable column. */
function sortAria(key: string): 'ascending' | 'descending' | 'none' | undefined {
    const col = props.columns.find(c => c.key === key)
    if (!col?.sortable) return undefined
    if (sortKey.value !== key) return 'none'
    return sortOrder.value === 'asc' ? 'ascending' : 'descending'
}

// P3: delta (variance) cell support
/** Current-period value for a delta column. `valueKey` overrides the column key. */
function getDeltaCurrent(row: any, col: TableColumn): any {
    return getNestedValue(row, col.valueKey ?? col.key)
}

/** Base-period value for a delta column. */
function getDeltaBase(row: any, col: TableColumn): any {
    if (col.baseKey) return getNestedValue(row, col.baseKey)
    return col.baseValue ?? null
}

function getDeltaTone(row: any, col: TableColumn): 'positive' | 'negative' | 'flat' | 'none' {
    return computeDelta({current: getDeltaCurrent(row, col), base: getDeltaBase(row, col)}).tone
}

function getDeltaAria(row: any, col: TableColumn): string {
    const label = col.label
    const current = getDeltaCurrent(row, col)
    const base = getDeltaBase(row, col)
    const result = computeDelta({current, base})
    const valueText = result.indeterminate ? t('TABLE_A11Y_DELTA') : formatDelta(current, {
        base,
        mode: col.deltaMode ?? 'percent',
        currency: col.currency ?? 'VND',
        locale: lang.value === 'en' ? 'en-US' : 'vi-VN',
    })
    return `${label}: ${valueText}`
}

function formatDeltaCell(row: any, col: TableColumn): string {
    return formatDelta(getDeltaCurrent(row, col), {
        base: getDeltaBase(row, col),
        mode: col.deltaMode ?? 'percent',
        currency: col.currency ?? 'VND',
        locale: lang.value === 'en' ? 'en-US' : 'vi-VN',
    })
}

watch(currentPage, () => {
    announcement.value = t('TABLE_A11Y_ANNOUNCE_PAGE', {page: currentPage.value, total: totalPages.value})
})

function handleRowClick(row: any) {
    if (props.rowClickable) emit('row-click', row)
}

function getRowKey(row: any, index: number): string {
    return row.id || row.key || `row-${index}`
}

function getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, part) => acc?.[part], obj)
}

// Asset formatting (Finora pattern)
function getTicker(row: any, key: string): string {
    const val = getNestedValue(row, key)
    if (typeof val === 'string') return val
    return row[props.columns.find(c => c.key === key)?.tickerKey || 'ticker'] || ''
}

function getAssetName(row: any, key: string): string {
    const col = props.columns.find(c => c.key === key)
    return getNestedValue(row, col?.nameKey || 'name') || ''
}

function getAssetMeta(row: any, key: string): string {
    const col = props.columns.find(c => c.key === key)
    return getNestedValue(row, col?.metaKey || 'meta') || ''
}

function getTickerStyle(_row: any, key: string): Record<string, string> {
    const col = props.columns.find(c => c.key === key)
    if (col?.tickerColor) return {background: col.tickerColor}
    return {}
}

// Cell value class (Finora semantic colors)
function getValueClass(value: any, col: TableColumn): string {
    if (col.format === 'status') {
        const s = String(value).toLowerCase()
        if (s.includes('đang') || s.includes('hoàn') || s.includes('thành') || s.includes('verified') || s.includes('success')) return 'status-green'
        if (s.includes('chờ') || s.includes('pending') || s.includes('amber') || s.includes('warning')) return 'status-amber'
        if (s.includes('hủy') || s.includes('lỗi') || s.includes('rejected') || s.includes('failed') || s.includes('red')) return 'status-red'
        return 'status-blue'
    }
    if (typeof value === 'number' || !isNaN(Number(value))) {
        const num = Number(value)
        if (num > 0) return 'positive'
        if (num < 0) return 'negative'
    }
    return ''
}

// Cell formatting (Finora patterns) — P3: money/percent now go through
// `finoraFormat` so currency scale is explicit and blank ≠ 0 (em dash).
function formatCell(value: any, col: TableColumn): string {
    if (value === null || value === undefined || value === '') return EM_DASH

    const locale = lang.value === 'en' ? 'en-US' : 'vi-VN'

    if (col.format === 'currency') {
        return formatMoney(value, {currency: col.currency ?? 'VND', locale})
    }
    if (col.format === 'percent') {
        const num = Number(value)
        if (Number.isNaN(num)) return EM_DASH
        const scale = col.percentScale ?? 'percent'
        return formatPercent(num, {scale, locale, digits: 2, signed: true})
    }
    if (col.format === 'date') {
        const date = value instanceof Date ? value : new Date(value)
        if (Number.isNaN(date.getTime())) return EM_DASH
        return date.toLocaleDateString(locale)
    }
    if (col.format === 'number') {
        const num = Number(value)
        return Number.isNaN(num) ? EM_DASH : num.toLocaleString(locale)
    }

    return String(value)
}

watch(searchQuery, () => {
    currentPage.value = 1
})
watch(() => props.data, () => {
    currentPage.value = 1
})
</script>

<style lang="scss" scoped>
// Finora pattern: card wrapper with border-radius
.data-table-container {
    border-radius: var(--radius-lg);
    overflow: hidden;
}

// Table header matching Finora .table-top
.table-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 17px 18px;
    border-bottom: 1px solid var(--border);
    gap: 10px;

    h2 {
        font-size: 15px;
        margin: 0;
        letter-spacing: -0.02em;
    }
}

.muted {
    color: var(--text-muted);
}

.table-filters {
    padding: 10px 18px;
    border-bottom: 1px solid var(--border);
    background: var(--surface-filter);
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.table-search {
    position: relative;
    flex: 1;
    max-width: 280px;

    .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        width: 14px;
        height: 14px;
        color: var(--text-muted);
    }

    .search-input {
        width: 100%;
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 8px 10px 8px 30px;
        font-size: 11px;
        outline: none;

        &:focus {
            border-color: var(--primary);
        }
    }
}

// Table matching Finora .table-wrap > table
.table-wrap {
    overflow-x: auto;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;

    th {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--text-tertiary);
        background: var(--surface-striped);
        text-align: left;
        padding: 11px 17px;
        font-weight: 700;
        white-space: nowrap;
        border-bottom: 1px solid var(--border);

        &.sortable {
            cursor: pointer;
            user-select: none;

            &:hover {
                background: var(--surface-hover);
            }
        }

        &.num {
            text-align: right;
        }

        &.text-center {
            text-align: center;
        }

        .sort-indicator {
            margin-left: 4px;
        }
    }

    td {
        padding: 12px 17px;
        border-top: 1px solid var(--border-light);
        white-space: nowrap;

        &.num {
            text-align: right;
        }

        &.text-center {
            text-align: center;
        }
    }

    tr.clickable {
        cursor: pointer;

        &:hover td {
            background: var(--surface-row-hover);
        }
    }

    &.table-striped tr:nth-child(even) td {
        background: var(--surface-striped);
    }
}

// Finora asset cell pattern
.asset {
    display: flex;
    align-items: center;
    gap: 10px;

    .ticker {
        min-width: 40px;
        height: 28px;
        border-radius: 6px;
        background: var(--primary);
        color: white;
        display: grid;
        place-items: center;
        font-size: 11px;
        font-weight: 750;
        padding: 0 6px;
    }

    b {
        display: block;
        font-size: 12px;
    }

    small {
        display: block;
        color: var(--text-muted);
        font-size: 10px;
    }
}

// Finora value coloring
.positive {
    color: var(--success);
}

.negative {
    color: var(--danger);
}

.status-green {
    color: var(--success);
}

.status-amber {
    color: var(--warning);
}

.status-red {
    color: var(--danger);
}

.status-blue {
    color: var(--info);
}

// Empty state
.empty-row td {
    padding: 48px 17px;
}

.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    color: var(--text-muted);

    svg {
        width: 40px;
        height: 40px;
        opacity: 0.5;
    }
}

// Skeleton loading
.skeleton-cell {
    height: 14px;
    background: linear-gradient(90deg, var(--surface-hover) 25%, #e8ebf0 50%, var(--surface-hover) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 4px;
}

@keyframes shimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

// Table footer
.table-footer-notice {
    padding: 10px 18px;
    font-size: 11px;
    color: var(--text-muted);
    border-top: 1px solid var(--border);
}

.table-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 18px;
    border-top: 1px solid var(--border);
}

.pagination-info {
    font-size: 11px;
    color: var(--text-muted);
}

.pagination-controls {
    display: flex;
    gap: 4px;
}

.btn {
    &.active {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
    }
}

// P3: visually-hidden helper (live region + table caption)
.finora-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

// P3: delta (variance) cell — sign drives colour, arrow is decorative only
.finora-delta {
    font-variant-numeric: tabular-nums;
    font-weight: 600;

    &--positive {
        color: var(--success);
    }

    &--negative {
        color: var(--danger);
    }

    &--flat {
        color: var(--text-muted);
    }

    &--none {
        color: var(--text-muted);
        font-weight: 400;
    }
}
</style>

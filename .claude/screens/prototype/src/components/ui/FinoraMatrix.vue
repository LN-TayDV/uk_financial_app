<template>
    <div class="finora-matrix card">
        <!-- P3: live region announces cell focus / selection to screen readers -->
        <div class="finora-sr" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</div>

        <!-- Empty state -->
        <div v-if="rows.length === 0" class="finora-matrix__empty">
            {{ t('MATRIX_EMPTY') }}
        </div>

        <div v-else class="finora-matrix__wrap">
            <table class="finora-matrix__table" role="grid" :aria-label="caption || matrixLabel">
                <caption v-if="caption" class="finora-sr">{{ caption }}</caption>
                <thead>
                    <tr role="row">
                        <th class="finora-matrix__corner" role="columnheader" scope="col">
                            {{ cornerLabel }}
                        </th>
                        <th
                            v-for="col in columns"
                            :key="col.key"
                            class="finora-matrix__col-head"
                            :class="{ 'finora-matrix__col-head--num': col.format !== 'text' }"
                            role="columnheader"
                            scope="col"
                            :aria-label="t('MATRIX_A11Y_COL', {label: col.label})"
                        >
                            {{ col.label }}
                            <small v-if="col.meta" class="finora-matrix__meta">{{ col.meta }}</small>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(row, r) in rows" :key="row.id" role="row">
                        <th
                            class="finora-matrix__row-head"
                            role="rowheader"
                            scope="row"
                            :aria-label="t('MATRIX_A11Y_ROW', {label: row.label})"
                        >
                            {{ row.label }}
                            <small v-if="row.meta" class="finora-matrix__meta">{{ row.meta }}</small>
                        </th>
                        <td
                            v-for="(col, c) in columns"
                            :key="col.key"
                            class="finora-matrix__cell"
                            :class="[
                                `finora-matrix__cell--${cellClass(row, col)}`,
                                {
                                    'finora-matrix__cell--heat': heat && heatBand(row, col) !== null,
                                    [`finora-matrix__cell--heat-${heatBand(row, col)}`]: heatBand(row, col) !== null,
                                    'finora-matrix__cell--selected': isSelected(row, col),
                                },
                            ]"
                            role="gridcell"
                            :tabindex="isFocused(r, c) ? 0 : -1"
                            :aria-selected="isSelected(row, col)"
                            :aria-label="cellAria(row, col)"
                            :ref="el => registerCell(r, c, el)"
                            @click="selectCell(row, col)"
                            @keydown="onCellKeydown(r, c, $event)"
                        >
                            {{ cellText(row, col) }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Heat legend -->
        <div v-if="heat && rows.length > 0" class="finora-matrix__legend" :aria-label="t('CHART_A11Y_LEGEND')">
            <span class="finora-matrix__legend-swatch" :class="`finora-matrix__cell--heat-${i}`"
                  v-for="i in heatBands" :key="i"/>
            <span class="finora-matrix__legend-label">{{ heatLegendLabel }}</span>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useFinoraI18n} from '@/i18n/finora'
import {currentLang} from '@/composables/useLanguage'
import {formatCellValue, toNumber} from './finoraFormat'

/** A matrix column definition. */
export interface MatrixColumn {
    key: string
    label: string
    /** Sub-label under the column head (e.g. period, fiscal year). */
    meta?: string
    /** Cell value format. Default `number`. */
    format?: 'currency' | 'percent' | 'number' | 'text'
    currency?: 'VND' | 'USD' | 'EUR' | 'JPY'
    digits?: number
}

/** A matrix row definition. `values` maps `column.key` → value (null = missing). */
export interface MatrixRow {
    id: string
    label: string
    meta?: string
    values: Record<string, number | null | undefined>
}

/** Controlled crosshair selection. */
export interface MatrixSelection {
    rowId: string
    colKey: string
}

const props = withDefaults(defineProps<{
    columns: MatrixColumn[]
    rows: MatrixRow[]
    /** Label for the corner cell. */
    cornerLabel?: string
    /** Accessible caption. */
    caption?: string
    /** Fallback accessible name when `caption` is absent. */
    matrixLabel?: string
    /** Enable heat banding on cells. */
    heat?: boolean
    /** Number of heat bands. Default 4. */
    heatBands?: number
    /** Label shown next to the heat legend. */
    heatLegendLabel?: string
    /** Currency used for `currency` columns. Default `VND`. */
    currency?: 'VND' | 'USD' | 'EUR' | 'JPY'
    /** v-model:select — crosshair selection. */
    select?: MatrixSelection | null
}>(), {
    cornerLabel: '',
    caption: '',
    matrixLabel: 'Matrix',
    heat: false,
    heatBands: 4,
    heatLegendLabel: '',
    currency: 'VND',
    select: null,
})

const emit = defineEmits<{
    (e: 'update:select', sel: MatrixSelection | null): void
    (e: 'cell-click', row: MatrixRow, col: MatrixColumn, value: number | null): void
}>()

const {t} = useFinoraI18n()
const locale = computed(() => (currentLang.value === 'en' ? 'en-US' : 'vi-VN'))

// --- Roving tabindex -------------------------------------------------------
const focusRow = ref(0)
const focusCol = ref(0)
const cellEls = ref<Array<Array<HTMLElement | null>>>([])

function registerCell(r: number, c: number, el: unknown) {
    while (cellEls.value.length <= r) cellEls.value.push([])
    while (cellEls.value[r].length <= c) cellEls.value[r].push(null)
    cellEls.value[r][c] = el as HTMLElement | null
}

function isFocused(r: number, c: number): boolean {
    return r === focusRow.value && c === focusCol.value
}

async function moveFocus(dr: number, dc: number) {
    const nr = Math.min(Math.max(focusRow.value + dr, 0), props.rows.length - 1)
    const nc = Math.min(Math.max(focusCol.value + dc, 0), props.columns.length - 1)
    focusRow.value = nr
    focusCol.value = nc
    const row = props.rows[nr]
    const col = props.columns[nc]
    announceCell(row, col)
    await Promise.resolve()
    cellEls.value[nr]?.[nc]?.focus()
}

function onCellKeydown(r: number, c: number, event: KeyboardEvent) {
    switch (event.key) {
        case 'ArrowRight':
            event.preventDefault()
            void moveFocus(0, 1)
            break
        case 'ArrowLeft':
            event.preventDefault()
            void moveFocus(0, -1)
            break
        case 'ArrowDown':
            event.preventDefault()
            void moveFocus(1, 0)
            break
        case 'ArrowUp':
            event.preventDefault()
            void moveFocus(-1, 0)
            break
        case 'Home':
            event.preventDefault()
            void moveFocus(0, -c)
            break
        case 'End':
            event.preventDefault()
            void moveFocus(0, props.columns.length - 1 - c)
            break
        case 'Enter':
        case ' ':
            event.preventDefault()
            selectCell(props.rows[r], props.columns[c])
            break
    }
}

// --- Selection -------------------------------------------------------------
/**
 * Internal selection mirror. The `select` prop seeds it (and any later change
 * from the parent overrides it), but a click must be able to toggle a cell OFF
 * on its own — so the selection is tracked internally rather than read straight
 * back off the prop.
 */
const internalSelect = ref<MatrixSelection | null>(null)

function isSelected(row: MatrixRow, col: MatrixColumn): boolean {
    return internalSelect.value?.rowId === row.id && internalSelect.value?.colKey === col.key
}

function selectCell(row: MatrixRow, col: MatrixColumn) {
    const value = toNumber(row.values[col.key])
    if (isSelected(row, col)) {
        internalSelect.value = null
        emit('update:select', null)
    } else {
        const next = {rowId: row.id, colKey: col.key}
        internalSelect.value = next
        emit('update:select', next)
    }
    emit('cell-click', row, col, value)
}

// --- Cell formatting -------------------------------------------------------
function cellText(row: MatrixRow, col: MatrixColumn): string {
    const colDef: Parameters<typeof formatCellValue>[1] = col.format === 'text' ? 'text' : col.format ?? 'number'
    return formatCellValue(row.values[col.key], colDef, {
        currency: col.currency ?? props.currency,
        digits: col.digits,
        locale: locale.value,
    })
}

function cellAria(row: MatrixRow, col: MatrixColumn): string {
    const value = cellText(row, col)
    return t('MATRIX_A11Y_ANNOUNCE_CELL', {row: row.label, col: col.label}) + ' ' +
        t('MATRIX_A11Y_ANNOUNCE_VALUE', {value})
}

// --- Heat banding ----------------------------------------------------------
const heatBandsOf = computed(() => {
    if (!props.heat) return new Map<string, number | null>()
    const values = props.rows
        .flatMap(row => Object.values(row.values).map(v => toNumber(v)))
        .filter((v): v is number => v !== null)
    if (values.length === 0) return new Map<string, number | null>()
    const min = Math.min(...values)
    const max = Math.max(...values)
    if (min === max) return new Map<string, number | null>()

    const map = new Map<string, number | null>()
    for (const row of props.rows) {
        for (const col of props.columns) {
            const raw = toNumber(row.values[col.key])
            if (raw === null) {
                map.set(`${row.id}|${col.key}`, null)
                continue
            }
            const norm = (raw - min) / (max - min)
            const band = Math.min(props.heatBands - 1, Math.floor(norm * props.heatBands))
            map.set(`${row.id}|${col.key}`, band)
        }
    }
    return map
})

function heatBand(row: MatrixRow, col: MatrixColumn): number | null {
    return heatBandsOf.value.get(`${row.id}|${col.key}`) ?? null
}

function cellClass(row: MatrixRow, col: MatrixColumn): string {
    const value = toNumber(row.values[col.key])
    if (value === null) return 'blank'
    if (col.format === 'percent') {
        if (value > 0) return 'positive'
        if (value < 0) return 'negative'
    }
    return 'neutral'
}

// --- Announcements ---------------------------------------------------------
const announcement = ref('')

function announceCell(row: MatrixRow, col: MatrixColumn) {
    announcement.value =
        `${t('MATRIX_A11Y_ANNOUNCE_CELL', {row: row.label, col: col.label})} ` +
        `${t('MATRIX_A11Y_ANNOUNCE_VALUE', {value: cellText(row, col)})}`
}

watch(
    () => props.select,
    sel => {
        // The parent drove the selection — mirror it internally.
        internalSelect.value = sel ?? null
        if (sel) {
            const row = props.rows.find(r => r.id === sel.rowId)
            const col = props.columns.find(c => c.key === sel.colKey)
            if (row && col) announceCell(row, col)
        }
    },
    {immediate: true}
)

// Reset focus position when the dataset changes
watch(
    () => [props.rows.length, props.columns.length],
    () => {
        focusRow.value = 0
        focusCol.value = 0
    }
)
</script>

<style lang="scss" scoped>
.finora-matrix {
    border-radius: var(--radius-lg);
    overflow: hidden;
}

.finora-matrix__wrap {
    overflow-x: auto;
}

.finora-matrix__table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
    font-variant-numeric: tabular-nums;

    th,
    td {
        padding: 10px 12px;
        border: 1px solid var(--border-light);
        white-space: nowrap;
    }

    .finora-matrix__corner {
        background: var(--surface-sunken);
        color: var(--text-tertiary);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        font-weight: 700;
    }

    .finora-matrix__col-head {
        background: var(--surface-striped);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--text-tertiary);
        font-weight: 700;
        text-align: right;

        &--num {
            text-align: right;
        }

        .finora-matrix__meta {
            display: block;
            color: var(--text-lv3);
            text-transform: none;
            letter-spacing: 0;
            font-size: 10px;
            font-weight: 400;
        }
    }

    .finora-matrix__row-head {
        background: var(--surface-sunken);
        color: var(--text-secondary);
        font-weight: 600;
        text-align: left;

        .finora-matrix__meta {
            display: block;
            color: var(--text-lv3);
            font-weight: 400;
            font-size: 10px;
        }
    }

    .finora-matrix__cell {
        text-align: right;
        cursor: pointer;
        outline-offset: -2px;
        transition: background 0.1s ease;

        &:focus-visible {
            outline: 2px solid var(--primary);
            outline-offset: -2px;
        }

        &--positive {
            color: var(--success);
        }

        &--negative {
            color: var(--danger);
        }

        &--blank {
            color: var(--text-lv3);
        }

        &--selected {
            background: var(--primary);
            color: var(--text-inverse);
            font-weight: 700;
        }

        // Heat bands — neutral-to-strong primary tints
        &--heat-0 {
            background: color-mix(in srgb, var(--primary) 6%, transparent);
        }

        &--heat-1 {
            background: color-mix(in srgb, var(--primary) 18%, transparent);
        }

        &--heat-2 {
            background: color-mix(in srgb, var(--primary) 34%, transparent);
        }

        &--heat-3 {
            background: color-mix(in srgb, var(--primary) 55%, transparent);
        }

        &--heat-4,
        &--heat-5 {
            background: color-mix(in srgb, var(--primary) 75%, transparent);
        }
    }
}

.finora-matrix__empty {
    padding: 48px 17px;
    text-align: center;
    color: var(--text-muted);
}

.finora-matrix__legend {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 17px;
    border-top: 1px solid var(--border);
    font-size: 11px;
    color: var(--text-muted);

    .finora-matrix__legend-swatch {
        width: 14px;
        height: 14px;
        border-radius: 3px;
        border: 1px solid var(--border-light);
    }
}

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
</style>

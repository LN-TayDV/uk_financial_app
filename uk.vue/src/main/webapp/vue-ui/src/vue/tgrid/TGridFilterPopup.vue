<script lang="ts" setup>
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';
import {allowsDetailFilter, normalizeTimeCellToMinutes, parseHHmmToMinutes} from './filter-options';
import {FILTER_SORT_ASC_ICON, FILTER_SORT_DESC_ICON} from './filter-icons';
import {TGRID_I18N} from './tgrid-i18n';
import TGridDateFilterTree from './TGridDateFilterTree.vue';
import type {TGridTemplateApi} from './useTGrid';

const POPUP_WIDTH = 300;

const props = defineProps<{
    grid: TGridTemplateApi;
    columnKey: string;
    /** header td.mfilterflt.bindHeaderCell */
    anchor: HTMLElement;
    /**.mgrid host  Eflt.currentMgrid.hostElement equivalent */
    host: HTMLElement;
}>();

const emit = defineEmits<{
    (e: 'close'): void;
}>();

const searchText = ref('');
const timeSearch = ref('');
const sortOrder = ref<'asc' | 'desc' | null>(null);
const checked = ref<Set<unknown>>(new Set());
const dateFilterValues = ref<unknown[]>([]);
/** only when popup opens  Edo not re-inject into childrenprevent recursive updates */
const dateFilterSeed = ref<unknown[] | undefined>(undefined);

const filterTarget = computed(() => props.grid.getFilterTarget(props.columnKey));
const isDateFilter = computed(() => filterTarget.value === 'date');
const isTimeFilter = computed(() => filterTarget.value === 'time');

const column = computed(() =>
    props.grid.activeFlatColumns.value.find((c) => c.key === props.columnKey),
);

const controlDef = computed(() => {
    const col = column.value;
    if (!col) return undefined;
    const name = props.grid.getControlName(col, props.grid.pageData.value[0] ?? {});
    return props.grid.getControlDef(name);
});

const filterSource = computed(() => props.grid.getSourceForColumn(props.columnKey));

const uniqueItems = computed(() => {
    let source = filterSource.value;
    if (isTimeFilter.value && timeSearch.value) {
        const searchMinutes = parseHHmmToMinutes(timeSearch.value);
        if (searchMinutes != null) {
            source = source.filter((row) => {
                const cellMinutes = normalizeTimeCellToMinutes(row[props.columnKey]);
                return cellMinutes === searchMinutes;
            });
        }
    }
    return props.grid.getUniqueValues(props.columnKey, controlDef.value, source);
});

const filteredItems = computed(() => {
    if (isTimeFilter.value) return uniqueItems.value;
    const kw = searchText.value.trim().toLowerCase();
    if (!kw) return uniqueItems.value;
    return uniqueItems.value.filter((it) => it.label.toLowerCase().includes(kw));
});

const timeApplyDisabled = computed(() => {
    if (!isTimeFilter.value || !timeSearch.value) return false;
    const searchMinutes = parseHHmmToMinutes(timeSearch.value);
    if (searchMinutes == null) return true;
    return uniqueItems.value.length === 0;
});

const allChecked = computed({
    get: () =>
        filteredItems.value.length > 0 &&
        filteredItems.value.every((it) => checked.value.has(it.value)),
    set: (v: boolean) => {
        const next = new Set(checked.value);
        if (v) filteredItems.value.forEach((it) => next.add(it.value));
        else filteredItems.value.forEach((it) => next.delete(it.value));
        checked.value = next;
    },
});

/** flt.openFilterPopup  Ebody + fixed.mgrid overflow:hidden avoid clipping */
function resolveAnchorTd(el: Element): HTMLElement {
    const found = el.closest?.('td.mfilter');
    return (found ?? el) as HTMLElement;
}

const positionTick = ref(0);

function bumpPopupPosition() {
    positionTick.value++;
}

const popupStyle = computed(() => {
    void positionTick.value;
    const td = resolveAnchorTd(props.anchor);
    if (!td?.getBoundingClientRect) return {display: 'none'};
    const cellRect = td.getBoundingClientRect();
    const padding = 8;
    const gap = 2;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const estHeight = 380;

    let top = cellRect.bottom + gap;
    let left = cellRect.left;

    if (top + estHeight > viewportH - padding) {
        const above = cellRect.top - gap - estHeight;
        top = above >= padding ? above : Math.max(padding, viewportH - estHeight - padding);
    }

    const maxLeft = viewportW - POPUP_WIDTH - padding;
    if (left < padding) left = padding;
    if (left > maxLeft) left = maxLeft;

    const maxHeight = Math.max(200, viewportH - top - padding);

    return {
        position: 'fixed' as const,
        top: `${top}px`,
        left: `${left}px`,
        width: `${POPUP_WIDTH}px`,
        maxHeight: `${maxHeight}px`,
        zIndex: '10000010',
        visibility: 'visible' as const,
        boxSizing: 'border-box' as const,
    };
});

function toggleItem(value: unknown) {
    const next = new Set(checked.value);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    checked.value = next;
}

function isChecked(value: unknown) {
    return checked.value.has(value);
}

function setSort(order: 'asc' | 'desc') {
    sortOrder.value = sortOrder.value === order ? null : order;
}

function apply() {
    if (isDateFilter.value) {
        props.grid.applyColumnFilter(props.columnKey, dateFilterValues.value, sortOrder.value);
        return;
    }
    props.grid.applyColumnFilter(props.columnKey, [...checked.value], sortOrder.value);
}

function clearCurrent() {
    props.grid.clearColumnFilter(props.columnKey);
}

const showDetail = computed(() => allowsDetailFilter(filterTarget.value));

function openDetail() {
    props.grid.openFilterDetail(props.columnKey);
}

function cancel() {
    emit('close');
}

function sameValueList(a: readonly unknown[], b: readonly unknown[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

function onDateValues(values: unknown[]) {
    if (sameValueList(dateFilterValues.value, values)) return;
    dateFilterValues.value = values;
}

watch(
    () => props.columnKey,
    () => {
        searchText.value = '';
        timeSearch.value = '';
        const st = props.grid.getCurrentFilterState(props.columnKey);
        sortOrder.value = st.sortOrder;
        if (isDateFilter.value) {
            const seed = st.checkedValues.length
                ? [...st.checkedValues]
                : filterSource.value.map((r) => r[props.columnKey]);
            dateFilterValues.value = seed;
            dateFilterSeed.value = [...seed];
        } else {
            dateFilterSeed.value = undefined;
            checked.value = new Set(
                st.checkedValues.length ? st.checkedValues : uniqueItems.value.map((i) => i.value),
            );
        }
    },
    {immediate: true},
);

watch(timeSearch, () => {
    if (!isTimeFilter.value) return;
    checked.value = new Set(uniqueItems.value.map((i) => i.value));
});

function onOutside(e: MouseEvent) {
    const t = e.target as HTMLElement;
    if (t.closest('.mgrid-col-filter-content') || t.closest('.mfilter')) return;
    if (
        t.closest('.ui-igcombo') ||
        t.closest('.ui-igcombo-dropdown') ||
        t.closest('.ui-igcombo-list') ||
        t.closest('.ui-datepicker') ||
        t.closest('.nts-datepicker') ||
        t.closest('.nts-datepicker-container')
    ) {
        return;
    }
    emit('close');
}

onMounted(() => {
    document.addEventListener('mousedown', onOutside, true);
    window.addEventListener('resize', bumpPopupPosition);
    window.addEventListener('scroll', bumpPopupPosition, true);
});
onUnmounted(() => {
    document.removeEventListener('mousedown', onOutside, true);
    window.removeEventListener('resize', bumpPopupPosition);
    window.removeEventListener('scroll', bumpPopupPosition, true);
});
</script>

<template>
    <!-- flt._filterbulle  Ebody Teleportgrid overflow avoid clipping -->
    <Teleport to="body">
        <div v-if="anchor" :style="popupStyle" class="mgrid-col-filter-content tgrid-filter-popup-portal">
            <div class="mgrid-filter-container">
                <div class="filter-sort-panel">
                    <div
                        :class="{ selected: sortOrder === 'asc' }"
                        class="filter-sort-item"
                        @click="setSort('asc')"
                    >
                        <span class="sort-icon">
                            <img :src="FILTER_SORT_ASC_ICON" alt="" class="img-icon"/>
                        </span>
                        {{ TGRID_I18N.sortAscending }}
                    </div>
                    <div
                        :class="{ selected: sortOrder === 'desc' }"
                        class="filter-sort-item"
                        @click="setSort('desc')"
                    >
                        <span class="sort-icon">
                            <img :src="FILTER_SORT_DESC_ICON" alt="" class="img-icon"/>
                        </span>
                        {{ TGRID_I18N.sortDescending }}
                    </div>
                </div>

                <div v-if="showDetail" class="filter-clear-current">
                    <div class="btn-clear-current btn-filter-detail" @click.stop="openDetail">
                        <span class="btn-filter-detail-text">{{ TGRID_I18N.advancedFilter }}</span>
                        <span class="btn-filter-detail-icon">&gt;</span>
                    </div>
                </div>

                <div class="filter-clear-current">
                    <button class="btn-clear-current" type="button" @click="clearCurrent">
                        {{ TGRID_I18N.clearFilter }}
                    </button>
                </div>

                <div v-if="isTimeFilter" class="filter-search">
                    <div class="filter-search-timeEditor">
                        <input v-model="timeSearch" step="60" type="time"/>
                    </div>
                </div>
                <div v-else-if="!isDateFilter" class="filter-search">
                    <input v-model="searchText" :placeholder="TGRID_I18N.searchPlaceholder" type="text"/>
                </div>

                <div class="mgrid-filter-items-container">
                    <TGridDateFilterTree
                        v-if="isDateFilter"
                        :column-key="columnKey"
                        :initial-values="dateFilterSeed"
                        :source="filterSource"
                        @update:values="onDateValues"
                    />

                    <div v-else class="filter-list">
                        <div class="filter-item">
                            <div class="checkbox-wrapper nts-input style-normal with-text">
                                <label class="ntsCheckBox">
                                    <input v-model="allChecked" type="checkbox"/>
                                    <span class="mgrid-filter-item-text">{{ TGRID_I18N.selectAll }}</span>
                                </label>
                            </div>
                        </div>
                        <div v-for="item in filteredItems" :key="String(item.value)" class="filter-item">
                            <div class="checkbox-wrapper nts-input style-normal with-text">
                                <label class="ntsCheckBox">
                                    <input
                                        :checked="isChecked(item.value)"
                                        type="checkbox"
                                        @change="toggleItem(item.value)"
                                    />
                                    <span :title="item.label" class="mgrid-filter-item-text">{{ item.label }}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="filter-buttons">
                    <button
                        :disabled="timeApplyDisabled"
                        class="proceed filter-apply-btn"
                        type="button"
                        @click="apply"
                    >
                        {{ TGRID_I18N.apply }}
                    </button>
                    <button class="normal" type="button" @click="cancel">{{ TGRID_I18N.cancel }}</button>
                </div>
            </div>
        </div>
    </Teleport>
</template>

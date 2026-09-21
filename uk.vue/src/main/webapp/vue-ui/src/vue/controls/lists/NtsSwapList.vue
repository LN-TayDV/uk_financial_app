<script lang="ts" setup>
/**
 * swaplist-ko-ext ntsSwapList  EDOM / tìm kiếm / move / value (list phải = mảng object)
 */
import {computed, ref, shallowRef, watch} from 'vue';
import NtsGridList from '../../grid/NtsGridList.vue';
import type {GridColumn, GridSelectedRow} from '../../grid/grid-types';
import {
    checkSwapListLimit,
    computeLeftRows,
    filterSwapListBySearch,
    findSwapHighlightRow,
    normalizeSwapRightValue,
    resolveSwapPrimaryKey,
    SWAP_LIST_MOVE_AREA_WIDTH,
    type SwapListRow,
} from './swap-list-logic';
import {
    resolveSwapListGridHeightPx,
    resolveSwapListGridRows,
    resolveSwapListShellHeightPx,
} from '../../grid/gtt-shell-size';
import {SwapListTransporter} from './swapListTransport';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsSwapList'});

const SEARCH_AREA_HEIGHT = 45;
const CHECKBOX_WIDTH = 40;
const MOVE_AREA_CELL_WIDTH = SWAP_LIST_MOVE_AREA_WIDTH;

const props = withDefaults(
    defineProps<{
        id: string;
        dataSource?: SwapListRow[];
        modelValue?: SwapListRow[];
        primaryKey?: string;
        optionsValue?: string;
        leftColumns?: GridColumn[];
        rightColumns?: GridColumn[];
        columns?: GridColumn[];
        width?: number | string;
        height?: number;
        /** KO rows  E外枠 = rows ÁE30 + chrome 20 */
        rows?: number;
        showSearchBox?: boolean | { showLeft?: boolean; showRight?: boolean };
        searchMode?: 'filter' | 'highlight';
        searchCriterion?: string[];
        leftSearchCriterion?: string[];
        rightSearchCriterion?: string[];
        leftSearchBoxText?: string;
        rightSearchBoxText?: string;
        placeHolder?: string;
        disableMoveButton?: boolean;
        itemsLimit?: { left?: number | null; right?: number | null };
        tabindex?: string | number;
        beforeMoveLeft?: (forward: boolean, oldDest: SwapListRow[], ids: unknown[]) => boolean | void;
        beforeMoveRight?: (forward: boolean, oldDest: SwapListRow[], ids: unknown[]) => boolean | void;
        afterMoveLeft?: (forward: boolean, oldDest: SwapListRow[], newDest: SwapListRow[]) => void;
        afterMoveRight?: (forward: boolean, oldDest: SwapListRow[], newDest: SwapListRow[]) => void;
        /** 省略セル hover tooltip */
        enableTooltip?: boolean;
    }>(),
    {
        dataSource: () => [],
        modelValue: () => [],
        height: 300,
        showSearchBox: false,
        searchMode: 'highlight',
        disableMoveButton: false,
        tabindex: 0,
        enableTooltip: true,
    },
);

const emit = defineEmits<{
    'update:modelValue': [rows: SwapListRow[]];
    moveLeft: [];
    moveRight: [];
    swaplistgridsizeexceed: [max: number];
}>();

const pk = () => resolveSwapPrimaryKey(props.primaryKey, props.optionsValue);
const containerId = computed(() => `${props.id}_container`);

const leftCols = computed(() => {
    const cols = props.leftColumns ?? props.columns ?? [{key: 'name', headerText: viLocale.common.name, width: 140}];
    return cols.map((c) => ({...c, key: c.key ?? c.prop ?? '', dataType: 'string' as const}));
});
const rightCols = computed(() => {
    const cols = props.rightColumns ?? props.columns ?? leftCols.value;
    return cols.map((c) => ({...c, key: c.key ?? c.prop ?? '', dataType: 'string' as const}));
});

const leftGridWidth = computed(() =>
    leftCols.value.reduce((s, c) => s + (Number(c.width) || 100), 0),
);
const rightGridWidth = computed(() =>
    rightCols.value.reduce((s, c) => s + (Number(c.width) || 100), 0),
);

const leftPaneWidth = computed(() => leftGridWidth.value + CHECKBOX_WIDTH);
const rightPaneWidth = computed(() => rightGridWidth.value + CHECKBOX_WIDTH);

const showLeftSearch = computed(() => {
    const s = props.showSearchBox;
    if (typeof s === 'boolean') return s;
    return s?.showLeft ?? false;
});
const showRightSearch = computed(() => {
    const s = props.showSearchBox;
    if (typeof s === 'boolean') return s;
    return s?.showRight ?? false;
});

/** swaplist-ko-ext  Eshell height / grid height / rows */
const shellHeight = computed(() =>
    resolveSwapListShellHeightPx({height: props.height, rows: props.rows}),
);

const gridHeight = computed(() =>
    resolveSwapListGridHeightPx({
        height: props.height,
        rows: props.rows,
        hasSearch: showLeftSearch.value || showRightSearch.value,
        fallback: props.height,
    }),
);

const gridRows = computed(() =>
    resolveSwapListGridRows({
        height: props.height,
        rows: props.rows,
        hasSearch: showLeftSearch.value || showRightSearch.value,
    }),
);

/** swaplist-ko-ext  E検索幁E�EグリチE��幁E��同一ベ�Eスに揁E��めE*/
const swapTableWidth = computed(
    () => leftPaneWidth.value + MOVE_AREA_CELL_WIDTH + rightPaneWidth.value,
);

const paneStyle = (w: number) => ({
    width: `${w}px`,
    minWidth: `${w}px`,
    maxWidth: `${w}px`,
});

const moveAreaStyle = paneStyle(SWAP_LIST_MOVE_AREA_WIDTH);

const leftCriterion = computed(
    () => props.leftSearchCriterion ?? props.searchCriterion ?? leftCols.value.map((c) => c.key),
);
const rightCriterion = computed(
    () => props.rightSearchCriterion ?? props.searchCriterion ?? rightCols.value.map((c) => c.key),
);

const defaultPlaceholder = viLocale.common.codeAndNameSearch;

const normalizeRightValue = (val: SwapListRow[] | undefined) =>
    normalizeSwapRightValue(val, props.dataSource, pk());

const rightList = shallowRef<SwapListRow[]>(normalizeRightValue(props.modelValue));

watch(
    () => props.modelValue,
    (v) => {
        rightList.value = normalizeRightValue(v);
    },
    {deep: true},
);

const leftOriginal = shallowRef<SwapListRow[]>([]);
const leftDisplay = shallowRef<SwapListRow[]>([]);
const rightOriginal = shallowRef<SwapListRow[]>([]);
const rightDisplay = shallowRef<SwapListRow[]>([]);

const leftQuery = ref('');
const rightQuery = ref('');
const leftFiltered = ref(false);
const rightFiltered = ref(false);

const recomputeLists = () => {
    const left = computeLeftRows(props.dataSource, rightList.value, pk());
    leftOriginal.value = left.slice();
    if (!leftFiltered.value) leftDisplay.value = left.slice();
    rightOriginal.value = rightList.value.slice();
    if (!rightFiltered.value) rightDisplay.value = rightList.value.slice();
};

watch([() => props.dataSource, rightList], recomputeLists, {immediate: true, deep: true});

const leftGridRef = ref<InstanceType<typeof NtsGridList> | null>(null);
const rightGridRef = ref<InstanceType<typeof NtsGridList> | null>(null);
const leftCheckboxSel = ref<unknown[]>([]);
const rightCheckboxSel = ref<unknown[]>([]);

const getGridSelectedIds = (side: 'left' | 'right'): any[] => {
    const grid = side === 'left' ? leftGridRef.value : rightGridRef.value;
    const selected = grid?.getSelected();
    if (!selected) return [];
    if (Array.isArray(selected)) return selected.map((s: GridSelectedRow) => s.id);
    return [(selected as GridSelectedRow).id];
};

const getMoveSelectedIds = (side: 'left' | 'right'): any[] => {
    const fromCheckbox = side === 'left' ? leftCheckboxSel.value : rightCheckboxSel.value;
    if (fromCheckbox.length) return [...fromCheckbox];
    return getGridSelectedIds(side);
};

function runHighlight(
    side: 'left' | 'right',
    source: SwapListRow[],
    query: string,
    criterion: string[],
) {
    const grid = side === 'left' ? leftGridRef.value : rightGridRef.value;
    const found = findSwapHighlightRow(source, criterion, query);
    if (!found) {
        return;
    }
    grid?.setSelected([found[pk()]]);
}

const onLeftSearch = () => {
    const q = leftQuery.value.trim();
    if (!q) return;
    if (props.searchMode === 'filter') {
        leftDisplay.value = filterSwapListBySearch(leftOriginal.value, leftCriterion.value, q);
        leftFiltered.value = true;
        const selected = getGridSelectedIds('left');
        const kept = leftDisplay.value.filter((r) =>
            selected.some((id) => String(id) === String(r[pk()])),
        );
        leftGridRef.value?.setSelected(kept.map((r) => r[pk()]));
    } else {
        runHighlight('left', leftDisplay.value, q, leftCriterion.value);
    }
};

const onRightSearch = () => {
    const q = rightQuery.value.trim();
    if (!q) return;
    runHighlight('right', rightDisplay.value, q, rightCriterion.value);
};

const clearLeftFilter = () => {
    leftQuery.value = '';
    leftFiltered.value = false;
    leftDisplay.value = leftOriginal.value.slice();
};

const emitRight = (rows: SwapListRow[]) => {
    rightList.value = rows;
    emit('update:modelValue', rows.slice());
};

const checkLimit = (forward: boolean, addCount: number): boolean => {
    const ok = checkSwapListLimit(
        forward,
        addCount,
        props.itemsLimit,
        leftOriginal.value.length,
        rightList.value.length,
    );
    if (!ok) {
        const max = forward ? props.itemsLimit?.right : props.itemsLimit?.left;
        if (max != null) {
            emit('swaplistgridsizeexceed', max);
        }
    }
    return ok;
};

const runMove = (forward: boolean) => {
    const key = pk();
    const first = leftOriginal.value.slice();
    const second = rightList.value.slice();
    const transporter = new SwapListTransporter(first, second).primary(key);

    const sourceIds = getMoveSelectedIds(forward ? 'left' : 'right');
    if (!sourceIds.length) return;

    const before = forward ? props.beforeMoveRight : props.beforeMoveLeft;
    const after = forward ? props.afterMoveRight : props.afterMoveLeft;
    const oldDest = forward ? second.slice() : first.slice();

    if (before?.(forward, oldDest, sourceIds) === false) return;
    if (!checkLimit(forward, sourceIds.length)) return;

    const adj =
        (forward && second.length > 0 ? second[second.length - 1][key] : !forward && first.length > 0
            ? first[first.length - 1][key]
            : null) ?? 'ceil';

    transporter
        .at(forward ? 'first' : 'second')
        .directTo(forward ? 'second' : 'first')
        .target(sourceIds)
        .toAdjacent((adj != null && typeof adj !== 'boolean' ? adj : null) as string | number | null)
        .update(false);

    leftOriginal.value = transporter.getFirst();
    leftDisplay.value = leftFiltered.value
        ? filterSwapListBySearch(leftOriginal.value, leftCriterion.value, leftQuery.value)
        : leftOriginal.value.slice();
    emitRight(transporter.getSecond());
    rightDisplay.value = rightFiltered.value
        ? filterSwapListBySearch(rightList.value, rightCriterion.value, rightQuery.value)
        : rightList.value.slice();

    leftGridRef.value?.deselectAll();
    rightGridRef.value?.deselectAll();
    leftCheckboxSel.value = [];
    rightCheckboxSel.value = [];

    if (forward) emit('moveRight');
    else emit('moveLeft');

    after?.(forward, oldDest, transporter.getSecond());
};

defineExpose({
    getLeftDataSource: () => leftDisplay.value,
    getRightDataSource: () => rightDisplay.value,
});
</script>

<template>
    <!-- KO: $swap.wrap(ntsComponent ntsSwapList id_container) -->
    <div
        :id="containerId"
        :style="{
            width: width != null ? (typeof width === 'number' ? `${width}px` : width) : undefined,
            height: shellHeight != null ? `${shellHeight}px` : undefined,
        }"
        class="ntsComponent ntsSwapList"
        tabindex="-1"
    >
        <div
            :id="id"
            :data-tabindex="tabindex"
            :style="(showLeftSearch || showRightSearch) ? { width: `${swapTableWidth}px` } : undefined"
            class="ntsSwapList-container"
        >
            <div
                v-if="showLeftSearch || showRightSearch"
                :id="`${id}-search-area`"
                :style="{
                    height: `${SEARCH_AREA_HEIGHT}px`,
                    width: `${swapTableWidth}px`,
                }"
                class="ntsSwapArea ntsSearchArea"
            >
                <div
                    :style="paneStyle(leftPaneWidth)"
                    class="ntsSwapSearchCell ntsSwapSearchLeft"
                >
                    <div v-if="showLeftSearch" class="ntsSwapSearchRow">
                        <div class="ntsSearchTextContainer">
                            <span class="nts-editor-wrapped ntsControl">
                                <input
                                    :id="`${id}-search-area-input`"
                                    v-model="leftQuery"
                                    :placeholder="leftSearchBoxText ?? placeHolder ?? defaultPlaceholder"
                                    class="ntsSearchInput ntsSwap_Component ntsSearchBox nts-editor ntsSearchBox_Component"
                                    type="text"
                                    @keydown.enter.prevent="onLeftSearch"
                                />
                            </span>
                            <i class="img-icon swap-search-icon"/>
                        </div>
                        <div class="ntsSearchButtonContainer">
                            <button
                                :id="`${id}-search-area-btn`"
                                class="ntsSearchButton search-btn caret-bottom ntsSwap_Component"
                                type="button"
                                @click="onLeftSearch"
                            >
                                {{ viLocale.common.search }}
                            </button>
                        </div>
                        <div v-if="searchMode === 'filter'" class="ntsClearButtonContainer">
                            <button
                                :id="`${id}-search-area-clear-icon`"
                                class="ntsSearchButton clear-icon proceed ntsSwap_Component"
                                type="button"
                                @click="clearLeftFilter"
                            />
                        </div>
                    </div>
                </div>

                <div :style="moveAreaStyle" class="ntsSwapSearchSpacer ntsMoveDataArea"/>

                <div
                    :style="paneStyle(rightPaneWidth)"
                    class="ntsSwapSearchCell ntsSwapSearchRight"
                >
                    <div v-if="showRightSearch" class="ntsSwapSearchRow">
                        <div class="ntsSearchTextContainer">
                            <span class="nts-editor-wrapped ntsControl">
                                <input
                                    :id="`${id}-search-area-input-right`"
                                    v-model="rightQuery"
                                    :placeholder="rightSearchBoxText ?? placeHolder ?? defaultPlaceholder"
                                    class="ntsSearchInput ntsSwap_Component ntsSearchBox nts-editor ntsSearchBox_Component"
                                    type="text"
                                    @keydown.enter.prevent="onRightSearch"
                                />
                            </span>
                            <i class="img-icon swap-search-icon"/>
                        </div>
                        <div class="ntsSearchButtonContainer">
                            <button
                                :id="`${id}-search-area-btn-right`"
                                class="ntsSearchButton search-btn caret-bottom ntsSwap_Component"
                                type="button"
                                @click="onRightSearch"
                            >
                                {{ viLocale.common.search }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div
                :style="{ width: `${swapTableWidth}px`, tableLayout: 'fixed' }"
                class="ntsSwapArea ntsGridArea"
            >
                <div
                    :id="`${id}-gridArea1`"
                    :style="paneStyle(leftPaneWidth)"
                    class="ntsSwapGridArea ntsSwapComponent"
                >
                    <NtsGridList
                        :id="`${id}-grid1`"
                        ref="leftGridRef"
                        v-model="leftCheckboxSel"
                        :columns="leftCols"
                        :data-source="leftDisplay"
                        :enable-tooltip="enableTooltip"
                        :height="gridRows == null ? gridHeight : undefined"
                        :primary-key="pk()"
                        :rows="gridRows"
                        :width="leftPaneWidth"
                        multiple
                        table-class="ntsSwapGrid ntsControl"
                    />
                </div>

                <div
                    :id="`${id}-move-data`"
                    :style="moveAreaStyle"
                    class="ntsMoveDataArea ntsSwapComponent"
                >
                    <button
                        :disabled="disableMoveButton"
                        class="move-button move-forward ntsSwap_Component"
                        type="button"
                        @click="runMove(true)"
                    >
                        <i class="img-icon icon-next"/>
                    </button>
                    <button
                        :disabled="disableMoveButton"
                        class="move-button move-back ntsSwap_Component"
                        type="button"
                        @click="runMove(false)"
                    >
                        <i class="img-icon icon-prev"/>
                    </button>
                </div>

                <div
                    :id="`${id}-gridArea2`"
                    :style="paneStyle(rightPaneWidth)"
                    class="ntsSwapGridArea ntsSwapComponent"
                >
                    <NtsGridList
                        :id="`${id}-grid2`"
                        ref="rightGridRef"
                        v-model="rightCheckboxSel"
                        :columns="rightCols"
                        :data-source="rightDisplay"
                        :enable-tooltip="enableTooltip"
                        :height="gridRows == null ? gridHeight : undefined"
                        :primary-key="pk()"
                        :rows="gridRows"
                        :width="rightPaneWidth"
                        multiple
                        table-class="ntsSwapGrid ntsControl"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

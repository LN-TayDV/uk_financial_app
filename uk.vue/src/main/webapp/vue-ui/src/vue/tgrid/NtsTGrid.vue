<script lang="ts" setup>
/**
 * nts.uk.ui.tgrid ? Vue implementation (mgrid / tgrid.ts 1:1 DOMAPI compliant)
 * Styles: base.web _mgrid.scss / _tgrid.scssbase.css
 */
import {computed, ref, toRef} from 'vue';
import type {TGridOptions} from './types';
import {parseSizePx} from './grid-layout';
import {domRef} from './dom-ref';
import type {TGridTemplateApi} from './useTGrid';
import {useTGrid} from './useTGrid';
import {useTGridAutoFit} from './composables/useTGridAutoFit';
import {useTGridShellLayout} from './composables/useTGridShellLayout';
import {useTGridExposeApi} from './composables/useTGridExposeApi';
import TGridPane from './TGridPane.vue';
import TGridSummaryPane from './TGridSummaryPane.vue';
import TGridFilterPopup from './TGridFilterPopup.vue';
import TGridFilterDetailDialog from './TGridFilterDetailDialog.vue';
import TGridResizeAgency from './TGridResizeAgency.vue';
import {getDefaultHeaderHeight, getDefaultSumHeight} from './theme-defaults';

defineOptions({name: 'NtsTGrid'});

const props = defineProps<{ options: TGridOptions }>();

const rootRef = domRef();
const fixedBodyRef = domRef();
const freeHeaderRef = domRef();
const freeBodyRef = domRef();
const freeSummaryRef = domRef();

const optionsRef = toRef(props, 'options');
const grid = useTGrid(optionsRef, rootRef);

const headerHeightPx = computed(() => parseSizePx(props.options.headerHeight, getDefaultHeaderHeight()));
const sumRowHeight = getDefaultSumHeight();
/** summary ï¿½s ? template ï¿½p computedï¿½iï¿½Zï¿½ï¿½ï¿½ÒWï¿½ï¿½ï¿½ï¿½mï¿½ï¿½ï¿½ÉÄ•`ï¿½ï¿½j */
const summaryValues = computed(() => grid.summaryValues.value);

const autoFit = useTGridAutoFit(
    optionsRef,
    grid.totalRowCount,
    grid.rowHeightPx,
    computed(() => !!grid.pagingFeature.value),
    computed(() => !!grid.sheetFeature.value),
    grid.hasSummaries,
    headerHeightPx,
);

const {
    freeCols,
    fixedHeaderStyle,
    freeHeaderStyle,
    fixedBodyStyle,
    freeBodyStyle,
    fixedSummaryStyle,
    freeSummaryStyle,
    pagingStyle,
    sheetStyle,
    rootStyle,
    sheetLabel,
    recordLabel,
    pageNumbers,
    syncFreeScrollX,
    syncVerticalScroll,
    onFixedBodyWheel,
    onFreeBodyWheel,
    scrollToRowIndex,
} = useTGridShellLayout(props, grid, autoFit, headerHeightPx, {
    rootRef,
    fixedBodyRef,
    freeHeaderRef,
    freeBodyRef,
    freeSummaryRef,
});

defineExpose(useTGridExposeApi(grid, scrollToRowIndex));

/** IntelliJ template ? nested Ref.value access */
const tg: TGridTemplateApi = grid;

/** Keyboard shortcuts hint visibility */
const showKeyboardHint = ref(false);

/** Show keyboard hint on ? key press */
function handleKeyDown(e: KeyboardEvent) {
    if (e.key === '?') {
        showKeyboardHint.value = !showKeyboardHint.value;
        return;
    }
    tg.onGridKeyDown(e);
}
</script>

<template>
    <div
        v-if="!tg.destroyed.value"
        ref="rootRef"
        :style="rootStyle"
        class="mgrid nts-tgrid"
        tabindex="0"
        @keydown="handleKeyDown"
    >
        <!-- Loading state indicator -->
        <div v-if="tg.loading?.value" class="tgrid-loading-overlay">
            <div class="tgrid-loading-spinner"/>
        </div>
        <div v-if="tg.hasFixed.value" :style="fixedHeaderStyle" class="mgrid-fixed mgrid-header">
            <TGridResizeAgency
                :columns="tg.fixedColumns.value"
                :grid="grid"
                :header-height="headerHeightPx"
                pane-class="mgrid-fixed"
            />
            <TGridPane
                :columns="tg.fixedColumns.value"
                :grid="grid"
                :header-height="headerHeightPx"
                :header-levels="tg.headerLevelsFixed.value"
                is-header
                pane-class="mgrid-fixed"
            />
        </div>

        <div ref="freeHeaderRef" :style="freeHeaderStyle" class="mgrid-free mgrid-header">
            <TGridResizeAgency
                :columns="freeCols"
                :grid="grid"
                :header-height="headerHeightPx"
                pane-class="mgrid-free"
            />
            <TGridPane
                :columns="freeCols"
                :grid="grid"
                :header-height="headerHeightPx"
                :header-levels="tg.headerLevelsFree.value"
                is-header
                pane-class="mgrid-free"
            />
        </div>

        <div
            v-if="tg.hasFixed.value"
            ref="fixedBodyRef"
            :style="fixedBodyStyle"
            class="mgrid-fixed"
            @scroll="syncVerticalScroll"
            @wheel="onFixedBodyWheel"
        >
            <TGridPane
                :columns="tg.fixedColumns.value"
                :display-rows="tg.displayBodyRows.value"
                :grid="grid"
                :header-levels="{}"
                :rows="tg.pageData.value"
                pane-class="mgrid-fixed"
            />
        </div>

        <div
            ref="freeBodyRef"
            :style="freeBodyStyle"
            class="mgrid-free"
            @scroll="(e) => { syncFreeScrollX(e); syncVerticalScroll(e); }"
            @wheel="onFreeBodyWheel"
        >
            <TGridPane
                :columns="freeCols"
                :display-rows="tg.displayBodyRows.value"
                :grid="grid"
                :header-levels="{}"
                :rows="tg.pageData.value"
                pane-class="mgrid-free"
            />
        </div>

        <!-- mgrid-*-summariestgrid.ts start() equivalent ? between body and paging -->
        <div
            v-if="tg.hasSummaries.value && tg.hasFixed.value"
            :style="fixedSummaryStyle"
            class="mgrid-fixed-summaries"
        >
            <TGridSummaryPane
                :columns="tg.fixedColumns.value"
                :grid="grid"
                :row-height="sumRowHeight"
                :summary="summaryValues"
            />
        </div>

        <div
            v-if="tg.hasSummaries.value"
            ref="freeSummaryRef"
            :style="freeSummaryStyle"
            class="mgrid-free-summaries"
        >
            <TGridSummaryPane
                :columns="freeCols"
                :grid="grid"
                :row-height="sumRowHeight"
                :summary="summaryValues"
            />
        </div>

        <!-- ttl ? Tooltip feature -->
        <div
            v-if="tg.tooltip.tooltipState.value.visible"
            :style="{
                position: 'fixed',
                left: `${tg.tooltip.tooltipState.value.left}px`,
                top: `${tg.tooltip.tooltipState.value.top}px`,
                maxWidth: `${tg.tooltip.tooltipState.value.maxWidth}px`,
                minWidth: tg.tooltip.tooltipState.value.minWidth > 0 ? `${tg.tooltip.tooltipState.value.minWidth}px` : undefined,
                zIndex: 10000,
            }"
            class="gtt-cell-overflow-tooltip tgrid-cell-tooltip"
        >
            {{ tg.tooltip.tooltipState.value.text }}
        </div>

        <TGridFilterPopup
            v-if="tg.activeFilterColumn.value && tg.filterPopupAnchor.value"
            :anchor="tg.filterPopupAnchor.value"
            :column-key="tg.activeFilterColumn.value"
            :grid="grid"
            :host="rootRef"
            @close="tg.closeFilterPopup()"
        />

        <TGridFilterDetailDialog
            v-if="tg.activeDetailColumn.value"
            :column-key="tg.activeDetailColumn.value"
            :grid="grid"
            @close="tg.closeFilterDetail()"
        />

        <div v-if="tg.pagingFeature.value" :style="pagingStyle" class="mgrid-paging">
            <span class="mgrid-pagerecordlabel">{{ recordLabel }}</span>
            <div class="mgrid-paging-nav">
                <div
                    :class="{ 'ui-state-disabled': tg.currentPage.value <= 0 }"
                    class="mgrid-paging-item mgrid-firstpage ui-state-default"
                    title="First"
                    @click="tg.goFirstPage()"
                >
                    <span class="mgrid-pageimg ui-icon ui-icon-arrowstop-1-w"/>
                </div>
                <div
                    :class="{ 'ui-state-disabled': tg.currentPage.value <= 0 }"
                    class="mgrid-paging-item mgrid-prevpage ui-state-default"
                    title="Prev"
                    @click="tg.goPage(tg.currentPage.value - 1)"
                >
                    <span class="mgrid-pageimg ui-icon ui-icon-triangle-1-w"/>
                </div>
                <ul class="mgrid-page-buttonlist">
                    <li
                        v-for="pageNo in pageNumbers"
                        :key="pageNo"
                        :class="{ 'ui-state-active': tg.currentPage.value === pageNo - 1 }"
                        class="mgrid-page-button ui-state-default"
                        @click="tg.goPage(pageNo - 1)"
                    >
                        {{ pageNo }}
                    </li>
                </ul>
                <div
                    :class="{ 'ui-state-disabled': tg.currentPage.value >= tg.pageCount.value - 1 }"
                    class="mgrid-paging-item mgrid-nextpage ui-state-default"
                    title="Next"
                    @click="tg.goPage(tg.currentPage.value + 1)"
                >
                    <span class="mgrid-pageimg ui-icon ui-icon-triangle-1-e"/>
                </div>
                <div
                    :class="{ 'ui-state-disabled': tg.currentPage.value >= tg.pageCount.value - 1 }"
                    class="mgrid-paging-item mgrid-lastpage ui-state-default"
                    title="Last"
                    @click="tg.goLastPage()"
                >
                    <span class="mgrid-pageimg ui-icon ui-icon-arrowstop-1-e"/>
                </div>
            </div>
        </div>

        <!-- gp.imiSheets ? directly above pagingtgrid.ts start() same order -->
        <div v-if="tg.sheetFeature.value" :style="sheetStyle" class="mgrid-sheet mgrid-sheet-nav">
            <button
                v-for="name in Object.keys(tg.sheetColumns.value)"
                :key="name"
                :class="{ 'ui-state-active': tg.currentSheet.value === name }"
                class="mgrid-sheet-button ui-state-default"
                type="button"
                @click="tg.selectSheet(name)"
            >
                {{ sheetLabel(name) }}
            </button>
        </div>

        <!-- Keyboard shortcuts hint overlay -->
        <div v-if="showKeyboardHint" class="tgrid-keyboard-hint-overlay">
            <div class="tgrid-shortcut-panel">
                <div class="tgrid-shortcut-title">Keyboard Shortcuts</div>
                <div class="tgrid-shortcut-row">
                    <kbd>Arrows</kbd>
                    <span>Navigate cells</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Enter</kbd>
                    <span>Move to next cell</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Tab</kbd>
                    <span>Move to next cell</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>F2</kbd>
                    <span>Edit cell</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Delete</kbd>
                    <span>Clear cell</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Space</kbd>
                    <span>Toggle checkbox</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Ctrl+Z</kbd>
                    <span>Undo</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Ctrl+C</kbd>
                    <span>Copy</span>
                </div>
                <div class="tgrid-shortcut-row">
                    <kbd>Ctrl+V</kbd>
                    <span>Paste</span>
                </div>
                <button class="tgrid-shortcut-close" @click="showKeyboardHint = false">Close</button>
            </div>
        </div>
    </div>
</template>

/**
 * NtsTGrid  Elayout size, scroll sync, mount side effects
 */
import {computed, type ComputedRef, nextTick, onMounted, ref, type Ref, watch} from 'vue';
import {HR_OVERFLOW_HIDDEN, HR_OVERFLOW_SCROLL} from '../../style/overflow-policy';
import {TG_TEXT_PRIMARY, TG_TOOLBAR_BG, TG_TOOLBAR_BORDER} from '../theme-colors';
import {
    calcBottomBandWidth,
    calcFittedBodyHeight,
    calcPaneWidth,
    PAGE_HEIGHT,
    parseSizePx,
    SHEET_HEIGHT,
    summaryPaneWrapperStyle,
    wrapperPaneStyle,
} from '../grid-layout';
import {getDefaultGridDistance, getDefaultSumHeight} from '../theme-defaults';
import {eventTargetEl} from '../dom-ref';
import {getSheetLabel} from './sheet-utils';
import {handleFixedBodyWheel, handleFreeBodyWheel} from './useTGridVertWheel';
import type {TGridOptions} from '../types';
import type {useTGrid} from '../useTGrid';
import type {useTGridAutoFit} from './useTGridAutoFit';

export interface TGridShellLayoutRefs {
    rootRef: Ref<HTMLElement | null>;
    fixedBodyRef: Ref<HTMLElement | null>;
    freeHeaderRef: Ref<HTMLElement | null>;
    freeBodyRef: Ref<HTMLElement | null>;
    freeSummaryRef: Ref<HTMLElement | null>;
}

export function useTGridShellLayout(
    props: { options: TGridOptions },
    grid: ReturnType<typeof useTGrid>,
    autoFit: ReturnType<typeof useTGridAutoFit>,
    headerHeightPx: ComputedRef<number>,
    refs: TGridShellLayoutRefs,
) {
    const {fixedBodyRef, freeHeaderRef, freeBodyRef, freeSummaryRef, rootRef} = refs;

    const totalHeightPx = computed(() =>
        autoFit.effectiveGridHeight.value ?? parseSizePx(props.options.height, 400),
    );

    const totalWidthPx = computed(() =>
        autoFit.effectiveGridWidth.value ?? parseSizePx(props.options.width, 720),
    );

    const fixedWidthPx = computed(() =>
        grid.hasFixed.value ? calcPaneWidth(grid.fixedColumns.value, grid) : 0,
    );

    const freeCols = computed(() =>
        grid.hasFixed.value ? grid.freeColumns.value : grid.activeFlatColumns.value,
    );

    const freeWidthPx = computed(() => calcPaneWidth(freeCols.value, grid));

    const scrollBarPx = ref(0);
    /** free 横スクロールバ�E高さ  Efixed/free 行墁E��同期 */
    const hScrollBarPx = ref(0);

    const freeBodyOuterPx = computed(() => freeWidthPx.value + scrollBarPx.value);

    const bottomBandWidthPx = computed(() =>
        calcBottomBandWidth(
            totalWidthPx.value,
            fixedWidthPx.value,
            freeWidthPx.value,
            scrollBarPx.value,
            grid.hasFixed.value,
        ),
    );

    const pagingHeight = computed(() => (grid.pagingFeature.value ? PAGE_HEIGHT : 0));
    const sheetHeight = computed(() => (grid.sheetFeature.value ? SHEET_HEIGHT : 0));
    const summaryHeight = computed(() => (grid.hasSummaries.value ? getDefaultSumHeight() : 0));
    const bodyTop = computed(() => headerHeightPx.value + getDefaultGridDistance());

    const bodyHeight = computed(() => {
        if (autoFit.effectiveBodyHeight.value != null) {
            return autoFit.effectiveBodyHeight.value;
        }
        return calcFittedBodyHeight(
            totalHeightPx.value,
            headerHeightPx.value,
            pagingHeight.value,
            sheetHeight.value,
            summaryHeight.value,
        );
    });

    const summaryTop = computed(() =>
        grid.hasSummaries.value ? bodyTop.value + bodyHeight.value : 0,
    );

    const pagingTop = computed(() => {
        let top = bodyTop.value + bodyHeight.value;
        if (grid.hasSummaries.value) top += summaryHeight.value;
        return top;
    });

    const fixedHeaderStyle = computed(() =>
        wrapperPaneStyle({
            top: 0,
            left: 0,
            width: fixedWidthPx.value,
            height: headerHeightPx.value,
            overflow: 'hidden',
            padRight: true,
        }),
    );

    const freeHeaderStyle = computed(() =>
        wrapperPaneStyle({
            top: 0,
            left: fixedWidthPx.value + (grid.hasFixed.value ? getDefaultGridDistance() : 0),
            /* tgrid.ts createWrapper  Eheader maxWidth = column total (không + scrollWidth) */
            width: freeWidthPx.value,
            maxWidth: freeWidthPx.value,
            height: headerHeightPx.value,
            overflow: 'hidden',
            padRight: true,
            backgroundColor: 'var(--tg-header-bg)',
        }),
    );

    const fixedBodyStyle = computed(() =>
        wrapperPaneStyle({
            top: bodyTop.value,
            left: 0,
            width: fixedWidthPx.value,
            height: bodyHeight.value,
            /* tgrid.ts  Efixed: overflowX scroll + bindVertWheelvertical hidden */
            overflowX: HR_OVERFLOW_SCROLL,
            overflowY: HR_OVERFLOW_HIDDEN,
            padRight: true,
            padBottom: grid.hasFixed.value ? hScrollBarPx.value : 0,
            boxSizing: 'border-box',
        }),
    );

    const freeBodyStyle = computed(() =>
        wrapperPaneStyle({
            top: bodyTop.value,
            left: fixedWidthPx.value + (grid.hasFixed.value ? getDefaultGridDistance() : 0),
            width: freeBodyOuterPx.value,
            maxWidth: freeBodyOuterPx.value,
            height: bodyHeight.value,
            /* tgrid.ts  Efree: bodyPart.overflow = "scroll" */
            overflow: HR_OVERFLOW_SCROLL,
            padRight: true,
            boxSizing: 'border-box',
        }),
    );

    const fixedSummaryStyle = computed(() =>
        summaryPaneWrapperStyle({
            top: summaryTop.value,
            left: 0,
            width: fixedWidthPx.value,
            height: summaryHeight.value,
        }),
    );

    const freeSummaryStyle = computed(() =>
        summaryPaneWrapperStyle({
            top: summaryTop.value,
            left: fixedWidthPx.value + (grid.hasFixed.value ? getDefaultGridDistance() : 0),
            width: freeWidthPx.value,
            maxWidth: freeWidthPx.value,
            height: summaryHeight.value,
            backgroundColor: 'var(--tg-summary-bg)',
        }),
    );

    const pagingStyle = computed(() => ({
        position: 'absolute' as const,
        top: `${pagingTop.value}px`,
        left: '0',
        width: `${bottomBandWidthPx.value}px`,
        minHeight: pagingHeight.value ? `${pagingHeight.value}px` : undefined,
        boxSizing: 'border-box' as const,
        backgroundColor: TG_TOOLBAR_BG,
        border: `1px solid ${TG_TOOLBAR_BORDER}`,
        color: TG_TEXT_PRIMARY,
        paddingBottom: '0.6em',
    }));

    const sheetStyle = computed(() => ({
        position: 'absolute' as const,
        top: `${pagingTop.value - sheetHeight.value}px`,
        left: '0',
        width: `${bottomBandWidthPx.value}px`,
        height: `${sheetHeight.value}px`,
    }));

    const rootStyle = computed(() => ({
        width: `${bottomBandWidthPx.value}px`,
        height: `${totalHeightPx.value}px`,
        overflow: 'hidden',
        '--tg-scroll-gutter': `${scrollBarPx.value}px`,
        '--tg-h-scroll-gutter': `${hScrollBarPx.value}px`,
    } as Record<string, string>));

    let vertScrollSyncing = false;

    const syncFreeScrollX = (e: Event) => {
        const el = eventTargetEl(e) as HTMLElement;
        grid.handleBodyScroll(el);
        const scrollLeft: number = el?.scrollLeft ?? 0;
        const headerEl = freeHeaderRef.value as HTMLElement;
        const summaryEl = freeSummaryRef.value as HTMLElement;
        if (headerEl) headerEl.scrollLeft = scrollLeft;
        if (summaryEl) summaryEl.scrollLeft = scrollLeft;
        syncScrollBarFromFreeBody();
    };

    const syncVerticalScroll = (e: Event) => {
        if (vertScrollSyncing) return;
        const el = eventTargetEl(e) as HTMLElement;
        grid.handleBodyScroll(el);
        const free = freeBodyRef.value as HTMLElement;
        const fixed = fixedBodyRef.value as HTMLElement;
        if (!free || !fixed) return;
        vertScrollSyncing = true;
        const scrollTop: number = el?.scrollTop ?? 0;
        if (el === free) {
            fixed.scrollTop = scrollTop;
        } else if (el === fixed) {
            free.scrollTop = scrollTop;
        }
        vertScrollSyncing = false;
        syncScrollBarFromFreeBody();
    };

    function scrollToRowIndex(rowIndex: number) {
        const rh = grid.rowHeightPx.value;
        const top: number = rowIndex * rh;
        const free = freeBodyRef.value as HTMLElement;
        const fixed = fixedBodyRef.value as HTMLElement;
        if (free) free.scrollTop = top;
        if (fixed) fixed.scrollTop = top;
        grid.virtualScroll.scrollToRow(rowIndex);
    }

    function syncVerticalScrollFromFree() {
        const free = freeBodyRef.value as HTMLElement;
        const fixed = fixedBodyRef.value as HTMLElement;
        if (!free || !fixed || vertScrollSyncing) return;
        vertScrollSyncing = true;
        fixed.scrollTop = free.scrollTop;
        vertScrollSyncing = false;
    }

    const onFixedBodyWheel = (e: WheelEvent) => {
        handleFixedBodyWheel(e, freeBodyRef.value);
        syncVerticalScrollFromFree();
    };

    const onFreeBodyWheel = (e: WheelEvent) => {
        handleFreeBodyWheel(e, freeBodyRef.value, () => grid.commitEdit());
    };

    function resetBodyScroll() {
        nextTick(() => {
            const free = freeBodyRef.value as HTMLElement;
            const fixed = fixedBodyRef.value as HTMLElement;
            if (free) free.scrollTop = 0;
            if (fixed) fixed.scrollTop = 0;
        });
    }

    function syncBodyRowHeights() {
        const rh = grid.rowHeightPx.value;
        const fixed = fixedBodyRef.value;
        const free = freeBodyRef.value;
        if (!fixed || !free || rh <= 0) return;
        const px = `${rh}px`;
        const selector = 'tbody tr:not(.mgrid-top-space):not(.mgrid-bottom-space)';
        for (const root of [fixed, free]) {
            root.querySelectorAll<HTMLElement>(selector).forEach((tr) => {
                tr.style.height = px;
                tr.style.minHeight = px;
                tr.style.maxHeight = px;
            });
        }
    }

    function syncScrollBarFromFreeBody() {
        const fb = freeBodyRef.value as HTMLElement;
        if (!fb) return;
        const gw: number = Math.max(0, fb.offsetWidth - fb.clientWidth);
        const gh: number = Math.max(0, fb.offsetHeight - fb.clientHeight);
        if (gw !== scrollBarPx.value) {
            scrollBarPx.value = gw;
        }
        if (gh !== hScrollBarPx.value) {
            hScrollBarPx.value = gh;
        }
        syncFreeBodyOverflowX();
        syncBodyRowHeights();
    }

    /** tgrid.ts  Efree overflow:scroll unchangedhorizontal scroll via syncFreeScrollX header sync */
    function syncFreeBodyOverflowX() {
        const el = freeBodyRef.value as HTMLElement;
        if (!el) return;
        el.style.overflow = HR_OVERFLOW_SCROLL;
    }

    const sheetLabel = (name: string) => getSheetLabel(grid.sheetFeature.value, name);

    const recordLabel = computed(() => {
        const total = grid.totalRowCount.value;
        if (!total) return '0 / 0';
        const start = grid.currentPage.value * grid.pageSize.value + 1;
        const end = Math.min(start + grid.pageData.value.length - 1, total);
        return `${start}-${end} / ${total}`;
    });

    const pageNumbers = computed(() =>
        Array.from({length: grid.pageCount.value}, (_, i) => i + 1),
    );

    onMounted(() => {
        const rootEl = rootRef.value as HTMLElement;
        grid.registerScrollToRow(scrollToRowIndex);
        grid.loadSavedWidths(rootEl?.id);
        grid.setBodyViewportHeight(bodyHeight.value);
        resetBodyScroll();
        nextTick(() => {
            syncScrollBarFromFreeBody();
            nextTick(() => {
                syncScrollBarFromFreeBody();
                requestAnimationFrame(() => {
                    syncScrollBarFromFreeBody();
                    grid.validate();
                });
            });
        });
    });

    watch(bodyHeight, (h) => {
        grid.setBodyViewportHeight(h);
        nextTick(syncScrollBarFromFreeBody);
    });

    watch(() => grid.totalRowCount.value, () => autoFit.applyFit());

    watch(() => props.options.dataSource, () => grid.validate());

    watch(() => grid.currentPage.value, resetBodyScroll);

    watch(() => grid.pageData.value, () => {
        resetBodyScroll();
        nextTick(syncScrollBarFromFreeBody);
    });

    watch([freeWidthPx, bottomBandWidthPx, scrollBarPx], () => {
        nextTick(syncFreeBodyOverflowX);
    });

    return {
        freeCols,
        headerHeightPx,
        bodyHeight,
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
    };
}

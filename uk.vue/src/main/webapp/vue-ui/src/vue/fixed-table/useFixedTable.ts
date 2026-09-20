/**
 * Fixed-table header shim ï¿½ mirrors fixed-table-jquery-ext.ts 1:1 layout.
 */
import {type ComputedRef, nextTick, onBeforeUnmount, onMounted, type Ref, watch} from 'vue';
import {isNullOrEmpty} from '@/util/object';
import {parseGttShellWidthProp} from '../grid/gtt-shell-size';

export interface FixedTableOptions {
    height?: number | string;
    width?: number | string;
    autoResize?: boolean;
    /** Ch?n b?ng click hï¿½ng (tuong duong NtsGridList) */
    selectable?: boolean;
    /** ï¿½?Ed?ng b?Ev-model bï¿½n ngoï¿½i */
    selectedIndex?: number;
    onSelectionChange?: (index: number) => void;
}

interface FixedTableMount {
    destroy: () => void;
    refresh: () => void;
    getSelectedIndex: () => number;
    setSelectedIndex: (index: number) => void;
    clearSelection: () => void;
}

const SELECTED_CELL_CLS = 'ui-iggrid-selectedcell';
const ACTIVE_CLS = 'ui-state-active';

/** Click control nh?p khng ch?n hng */
function isInteractiveTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;
    return !!target.closest(
        'input, textarea, select, button, a, label, [contenteditable="true"], ' +
        '.nts-editor-wrapped, .ui-igcheckbox-normal, [data-role="checkbox"]',
    );
}

/** Hï¿½ng tbody  Eg?n class DOM igGrid + ch?n b?ng click */
function setupRowSelection(
    origin: HTMLTableElement,
    options: Pick<FixedTableOptions, 'selectable' | 'onSelectionChange' | 'selectedIndex'>,
): Pick<FixedTableMount, 'getSelectedIndex' | 'setSelectedIndex' | 'clearSelection'> & { destroy: () => void } {
    const noop = {
        destroy: () => {
        },
        getSelectedIndex: () => -1,
        setSelectedIndex: (_index: number) => {
        },
        clearSelection: () => {
        },
    };
    if (!options.selectable) return noop;

    const tbody = origin.querySelector('tbody');
    if (!tbody) return noop;

    tbody.classList.add('ui-iggrid-tablebody');

    let selectedIndex = options.selectedIndex ?? -1;

    const rows = () => Array.from(tbody.querySelectorAll(':scope > tr')) as HTMLTableRowElement[];

    const decorateRows = () => {
        rows().forEach((tr, i) => {
            tr.classList.add('ui-iggrid-record');
            tr.classList.toggle('ui-ig-altrecord', i % 2 === 1);
        });
    };

    const clearSelection = () => {
        selectedIndex = -1;
        rows().forEach((tr) => {
            tr.setAttribute('aria-selected', 'false');
            tr.classList.remove('ui-state-focus');
            tr.querySelectorAll('td, th').forEach((cell) => {
                cell.classList.remove(SELECTED_CELL_CLS, ACTIVE_CLS, 'ui-state-hover');
            });
        });
    };

    const applySelection = (index: number, silent: boolean) => {
        const rs = rows();
        if (index < 0 || index >= rs.length) {
            clearSelection();
            if (!silent) options.onSelectionChange?.(-1);
            return;
        }
        clearSelection();
        selectedIndex = index;
        const tr = rs[index];
        tr.setAttribute('aria-selected', 'true');
        tr.classList.add('ui-state-focus');
        tr.querySelectorAll('td, th').forEach((cell) => {
            cell.classList.add(SELECTED_CELL_CLS, ACTIVE_CLS);
        });
        if (!silent) options.onSelectionChange?.(index);
    };

    const setSelectedIndex = (index: number) => applySelection(index, true);

    const onClick = (e: MouseEvent) => {
        if (isInteractiveTarget(e.target)) return;
        const tr = (e.target as Element).closest('tr');
        if (!tr || tr.parentElement !== tbody) return;
        const index = rows().indexOf(tr as HTMLTableRowElement);
        if (index >= 0) applySelection(index, false);
    };

    tbody.addEventListener('click', onClick);

    const observer = new MutationObserver(() => {
        decorateRows();
        if (selectedIndex >= 0 && selectedIndex < rows().length) {
            applySelection(selectedIndex, true);
        } else if (selectedIndex >= rows().length) {
            clearSelection();
        }
    });
    observer.observe(tbody, {childList: true});

    decorateRows();
    if (selectedIndex >= 0) applySelection(selectedIndex, true);

    return {
        destroy: () => {
            tbody.removeEventListener('click', onClick);
            observer.disconnect();
            clearSelection();
        },
        getSelectedIndex: () => selectedIndex,
        setSelectedIndex,
        clearSelection,
    };
}

/** base: t?ng chi?u r?ng col + 1 */
function sumColWidth(colgroup: Element): number {
    let width = 0;
    colgroup.querySelectorAll('col').forEach((col) => {
        width += Number(String(col.getAttribute('width') ?? '0').replace(/px/gi, ''));
    });
    return width + 1;
}

/** hr-scrollbar-inset-edge ??E E??????E??????? */
const FIXED_TABLE_INSET_SCROLLBAR = 8;

/** Chi?u r?ng scrollbar d?c  EGridList / TreeGrid ?? */
function measureGutter(bodyContainer: HTMLElement, reserveScroll: boolean): number {
    if (!reserveScroll) return 0;
    const measured = Math.max(0, bodyContainer.offsetWidth - bodyContainer.clientWidth);
    if (measured > 0) {
        return measured;
    }
    /* overflow-y:scroll ??Eoverlay ?? measured=0  E????????E????? */
    const overflowY = getComputedStyle(bodyContainer).overflowY;
    if (overflowY === 'scroll' || overflowY === 'auto') {
        return FIXED_TABLE_INSET_SCROLLBAR;
    }
    if (bodyContainer.scrollHeight > bodyContainer.clientHeight) {
        const size = getComputedStyle(document.documentElement).getPropertyValue('--hr-scrollbar-size').trim();
        const parsed = parseInt(size, 10);
        return Number.isFinite(parsed) ? parsed : 10;
    }
    return 0;
}

/** Chi?u cao header  Efixed-table-shim thead 30px ??? */
const FIXED_TABLE_HEADER_HEIGHT = 30;

function mountFixedTable(origin: HTMLTableElement, options: FixedTableOptions): FixedTableMount | null {
    const colgroup = origin.querySelector('colgroup');
    const thead = origin.querySelector('thead');
    if (!colgroup || !thead) return null;

    const setting = {height: 'auto' as number | string, ...options};

    origin.classList.add('fixed-table');

    const width = sumColWidth(colgroup);
    let viewWidth: number;
    if (options.autoResize) {
        viewWidth = Math.min(window.innerWidth - 60, width);
    } else if (isNullOrEmpty(options.width)) {
        viewWidth = width;
    } else {
        viewWidth = parseGttShellWidthProp(options.width) ?? width;
    }

    const originParent = origin.parentElement;
    const originNext = origin.nextSibling;

    const container = document.createElement('div');
    container.className = 'nts-fixed-table';
    container.style.width = `${viewWidth}px`;
    container.style.maxWidth = `${viewWidth}px`;
    /* ???????????E E?E?E????? */
    container.style.overflow = 'hidden';
    origin.after(container);

    const headerContainer = document.createElement('div');
    headerContainer.className = 'nts-fixed-header-container ui-iggrid nts-fixed-header';

    const headerWrapper = document.createElement('div');
    headerWrapper.className = 'nts-fixed-header-wrapper';
    headerWrapper.style.width = `${width}px`;

    const headerTable = document.createElement('table');
    headerTable.className = 'fixed-table ui-iggrid-headertable';
    headerTable.appendChild(colgroup.cloneNode(true));
    headerTable.appendChild(thead);
    thead.querySelectorAll('tr').forEach((tr) => tr.classList.add('ui-iggrid-headerrow'));
    thead.querySelectorAll('th').forEach((th) => {
        th.classList.add('ui-iggrid-header', 'ui-widget-header');
    });
    headerWrapper.appendChild(headerTable);
    headerContainer.appendChild(headerWrapper);

    const header = document.createElement('div');
    header.className = 'nts-fixed-table-header';
    header.appendChild(headerContainer);
    container.appendChild(header);

    const headerScroll = document.createElement('div');
    headerScroll.className = 'scroll-header nts-fixed-header';
    header.appendChild(headerScroll);

    origin.classList.add('nts-fixed-body-table');

    const bodyContainer = document.createElement('div');
    bodyContainer.className = 'nts-fixed-body-container ui-iggrid';

    const bodyWrapper = document.createElement('div');
    bodyWrapper.className = 'nts-fixed-body-wrapper';

    const hasFixedShellHeight = () => options.autoResize || setting.height !== 'auto';

    const applyShellHeight = () => {
        if (options.autoResize) {
            const shellH = Math.max(120, window.innerHeight - 240);
            container.style.height = `${shellH}px`;
            bodyContainer.style.height = `${Math.max(0, shellH - FIXED_TABLE_HEADER_HEIGHT)}px`;
            return;
        }
        if (setting.height !== 'auto') {
            const totalH = Number(String(setting.height).replace(/px/gi, ''));
            container.style.height = `${totalH}px`;
            bodyContainer.style.height = `${Math.max(0, totalH - FIXED_TABLE_HEADER_HEIGHT)}px`;
            return;
        }
        container.style.removeProperty('height');
        bodyContainer.style.removeProperty('height');
    };

    const onBodyScroll = () => {
        headerContainer.scrollLeft = bodyContainer.scrollLeft;
    };

    const onWindowResize = () => {
        viewWidth = Math.max(0, Math.min(width, window.innerWidth - 60));
        container.style.width = `${viewWidth}px`;
        container.style.maxWidth = `${viewWidth}px`;
        applyShellHeight();
        syncScrollGutter();
    };

    applyShellHeight();
    if (options.autoResize) {
        window.addEventListener('resize', onWindowResize);
    }

    bodyWrapper.style.width = `${width}px`;

    bodyWrapper.appendChild(origin);
    bodyContainer.appendChild(bodyWrapper);
    container.appendChild(bodyContainer);

    const needsVerticalScroll = () =>
        hasFixedShellHeight() && bodyContainer.scrollHeight > bodyContainer.clientHeight;

    /** N?u t?ng c?t+1 trọng viewWidth thï¿½ khï¿½ng c?n scroll ngang */
    const needsHorizontalScroll = () => width > viewWidth + 1;

    const applyBodyOverflow = () => {
        bodyContainer.style.overflowX = needsHorizontalScroll() ? 'auto' : 'hidden';
        /* ??????E scroll ??????!EridList ???E?E*/
        bodyContainer.style.overflowY = hasFixedShellHeight() ? 'scroll' : 'visible';
    };

    bodyContainer.addEventListener('scroll', onBodyScroll);

    const applyScrollGutter = (gutter: number) => {
        bodyContainer.style.width = '100%';
        bodyContainer.style.paddingRight = '0';
        bodyContainer.style.removeProperty('max-width');
        header.style.width = '100%';
        headerContainer.style.removeProperty('max-width');

        const gutterPx = gutter > 0 ? `${gutter}px` : '0px';
        container.style.setProperty('--iggrid-header-scroll-gutter', gutterPx);
        container.classList.toggle('has-header-scroll-gutter', gutter > 0);

        /* ?E?E CSS?E?E-iggrid-header-scroll-gutter + corner-seal?E????? */
        headerScroll.style.removeProperty('width');
        headerScroll.style.removeProperty('flex-basis');
        headerScroll.style.removeProperty('min-width');
        applyBodyOverflow();
    };

    const syncScrollGutter = () => {
        applyScrollGutter(measureGutter(bodyContainer, hasFixedShellHeight()));
    };

    let ro: ResizeObserver | undefined;
    syncScrollGutter();
    ro = new ResizeObserver(syncScrollGutter);
    ro.observe(container);
    ro.observe(bodyContainer);

    const rowSelection = setupRowSelection(origin, {
        selectable: options.selectable,
        selectedIndex: options.selectedIndex,
        onSelectionChange: options.onSelectionChange,
    });

    const destroy = () => {
        ro?.disconnect();
        rowSelection.destroy();
        bodyContainer.removeEventListener('scroll', onBodyScroll);
        if (options.autoResize) {
            window.removeEventListener('resize', onWindowResize);
        }

        origin.classList.remove('nts-fixed-body-table', 'fixed-table');
        if (!origin.querySelector('thead') && thead) {
            origin.insertBefore(thead, origin.querySelector('tbody'));
        }
        if (!origin.querySelector('colgroup') && colgroup) {
            origin.insertBefore(colgroup, origin.firstChild);
        }

        if (originParent) {
            if (originNext) originParent.insertBefore(origin, originNext);
            else originParent.appendChild(origin);
        }
        container.style.removeProperty('--iggrid-header-scroll-gutter');
        container.classList.remove('has-header-scroll-gutter');
        container.remove();
    };

    const refresh = () => {
        applyShellHeight();
        syncScrollGutter();
    };

    return {
        destroy,
        refresh,
        getSelectedIndex: rowSelection.getSelectedIndex,
        setSelectedIndex: rowSelection.setSelectedIndex,
        clearSelection: rowSelection.clearSelection,
    };
}

export function useFixedTable(
    tableRef: Ref<any>,
    layoutOptions: Ref<FixedTableOptions> | ComputedRef<FixedTableOptions>,
    selection?: {
        selectedIndex?: Ref<number | undefined>;
        onSelectionChange?: (index: number) => void;
    },
    hooks?: {
        /** DOM ????E Etooltip ??E rebind ? */
        onRemounted?: () => void;
    },
): {
    getSelectedIndex: () => number;
    setSelectedIndex: (index: number) => void;
    clearSelection: () => void;
} {
    let mount: FixedTableMount | null = null;

    const buildOptions = (): FixedTableOptions => ({
        ...layoutOptions.value,
        selectedIndex: selection?.selectedIndex?.value,
        onSelectionChange: selection?.onSelectionChange,
    });

    const init = async () => {
        await nextTick();
        mount?.destroy();
        mount = null;
        const table = tableRef.value;
        if (!table) return;
        mount = mountFixedTable(table, buildOptions());
        hooks?.onRemounted?.();
    };

    onMounted(() => {
        void init();
    });

    watch(
        layoutOptions,
        () => {
            void init();
        },
        {deep: true},
    );

    if (selection?.selectedIndex) {
        watch(selection.selectedIndex, (idx) => {
            if (!mount) return;
            if (idx == null || idx < 0) mount.clearSelection();
            else mount.setSelectedIndex(idx);
        });
    }

    onBeforeUnmount(() => {
        mount?.destroy();
        mount = null;
    });

    return {
        getSelectedIndex: () => mount?.getSelectedIndex() ?? -1,
        setSelectedIndex: (index: number) => mount?.setSelectedIndex(index),
        clearSelection: () => mount?.clearSelection(),
    };
}

/** B?Em?t global cï¿½ng khai */
export const common_ui_fixed_table_useFixedTable = {
    useFixedTable,
    mountFixedTable,
} as const;

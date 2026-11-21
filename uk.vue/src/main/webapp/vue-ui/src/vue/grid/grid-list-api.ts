/**
 * NtsGridList ? API imperative t??ng thich jQuery gridlist-jquery-ext
 */
import type {ComputedRef, Ref} from 'vue';
import type {GridListModelValue, GridRowRecord, GridSelectedRow} from './grid-types';

export interface GridListSwitchValueArg {
    rowId: unknown;
    columnKey: string;
    value: unknown;
}

/** Option inject createGridListApi */
export interface GridListApiOptions {
    outerRef: Ref<HTMLElement | null>;
    scrollId: Ref<string> | ComputedRef<string>;
    getSelected: () => GridSelectedRow | GridSelectedRow[] | undefined;
    setSelected: (id: GridListModelValue) => void;
    selectAll: () => void;
    deselectAll: () => void;
    getDataSource: () => GridRowRecord[];
    setDataSource: (rows: GridRowRecord[]) => void;
    primaryKey: () => string;
}

export interface GridListTooltipOptions {
    iggridColumns: Array<Record<string, unknown>>;
    showLimited?: boolean;
    tooltip?: boolean;
}

export interface GridListDeleteButtonOptions {
    deleteField: string;
}

export function createGridListApi(options: GridListApiOptions) {
    let selectingEnabled = true;
    let scrollWhenBinding = false;
    let deleteColumnField: string | null = null;
    let tooltipFeature: Record<string, unknown> | null = null;

    function scrollToSelected(): void {
        const el = options.outerRef.value;
        if (!el) return;
        const row = el.querySelector(
            '.ui-iggrid-record.selected, tr.selected, .cell-selected',
        ) as HTMLElement | null;
        const scrollId =
            typeof options.scrollId === 'object' && 'value' in options.scrollId
                ? options.scrollId.value
                : String(options.scrollId);
        const scroll = (el.querySelector(`#${CSS.escape(scrollId)}`) ?? el) as HTMLElement;
        if (!row) return;
        const cRect = scroll.getBoundingClientRect();
        const rRect = row.getBoundingClientRect();
        if (rRect.top < cRect.top) {
            scroll.scrollTop -= cRect.top - rRect.top;
        } else if (rRect.bottom > cRect.bottom) {
            scroll.scrollTop += rRect.bottom - cRect.bottom;
        }
    }

    function setSwitchValue(rowId: unknown, columnKey: string, selectedValue: unknown): void {
        const el = options.outerRef.value;
        if (!el) return;
        const row = el.querySelector(`[data-id="${String(rowId)}"]`) as HTMLElement | null;
        const control = row?.querySelector('.ntsControl') as HTMLElement | null;
        if (!control) return;
        control.querySelectorAll('.nts-switch-button').forEach((btn) => {
            btn.classList.remove('selected');
        });
        const match = control.querySelector(
            `.nts-switch-button[data-value="${String(selectedValue)}"]`,
        ) as HTMLElement | null;
        match?.classList.add('selected');
        control.setAttribute('data-value', String(selectedValue));
        el.dispatchEvent(
            new CustomEvent('switchvaluechanged', {
                detail: {columnKey, rowKey: rowId, value: selectedValue},
            }),
        );
    }

    /** $.fn.ntsGridList(action) ? dispatch legacy */
    function ntsGridList(action: string, param?: unknown): unknown {
        switch (action) {
            case 'setupDeleteButton': {
                const p = param as GridListDeleteButtonOptions;
                deleteColumnField = p.deleteField;
                return p;
            }
            case 'setupScrollWhenBinding':
                scrollWhenBinding = true;
                return undefined;
            case 'setupTooltip': {
                const p = param as GridListTooltipOptions;
                const colSettings: { columnKey: string; allowTooltips: boolean }[] = [];
                for (const c of p.iggridColumns ?? []) {
                    if (c.hidden === undefined || c.hidden === false) {
                        if (p.showLimited) {
                            colSettings.push({columnKey: String(c.key), allowTooltips: true});
                            const css = String(c.columnCssClass ?? '');
                            c.columnCssClass = css.includes('text-limited') ? css : `${css} text-limited`.trim();
                        } else {
                            colSettings.push({columnKey: String(c.key), allowTooltips: false});
                        }
                    }
                }
                tooltipFeature = {
                    name: 'Tooltips',
                    columnSettings: colSettings,
                    visibility: 'overflow',
                    showDelay: 10,
                    hideDelay: 10,
                };
                return tooltipFeature;
            }
            case 'setupMergeCell':
                return (param as { features?: Array<{ name: string }> })?.features?.find(
                    (f) => f.name === 'CellMerging',
                );
            case 'setupMultiHeader': {
                const p = param as { columns?: Array<{ group?: unknown[] }> };
                const isGroupHeader = p.columns?.some((c) => c.group && Array.isArray(c.group));
                return isGroupHeader ? {name: 'MultiColumnHeaders'} : undefined;
            }
            case 'getSelected':
                return options.getSelected();
            case 'setSelected':
                options.setSelected(param as GridListModelValue);
                return undefined;
            case 'getDataSource':
                return options.getDataSource();
            case 'setDataSource':
                options.setDataSource(param as GridRowRecord[]);
                return undefined;
            case 'deselectAll':
                options.deselectAll();
                return undefined;
            default:
                return undefined;
        }
    }

    function ntsGridListFeature(feature: string, action: string, params?: unknown[]): unknown {
        if (feature === 'switch' && action === 'setValue' && params?.[0]) {
            const [rowId, columnKey, value] = params[0] as [unknown, string, unknown];
            setSwitchValue(rowId, columnKey, value);
        }
        return undefined;
    }

    return {
        setupSelecting: () => {
            selectingEnabled = true;
        },
        unsetupSelecting: () => {
            selectingEnabled = false;
        },
        getSelected: options.getSelected,
        getSelectedValue: options.getSelected,
        setSelected: options.setSelected,
        setSelectedValue: options.setSelected,
        setDataSource: options.setDataSource,
        getDataSource: options.getDataSource,
        selectAll: options.selectAll,
        deselectAll: options.deselectAll,
        scrollToSelected,
        setSwitchValue,
        setupDeleteButton: (param: GridListDeleteButtonOptions) => {
            deleteColumnField = param.deleteField;
            return param;
        },
        setupScrollWhenBinding: () => {
            scrollWhenBinding = true;
        },
        setupTooltip: (param: GridListTooltipOptions) => ntsGridList('setupTooltip', param),
        setupMergeCell: (param: { features?: Array<{ name: string }> }) =>
            ntsGridList('setupMergeCell', param),
        setupMultiHeader: (param: { columns?: Array<{ group?: unknown[] }> }) =>
            ntsGridList('setupMultiHeader', param),
        afterDataRendered: () => {
            if (scrollWhenBinding) scrollToSelected();
        },
        ntsGridList,
        ntsGridListFeature,
        isSelectingEnabled: () => selectingEnabled,
        getDeleteColumnField: () => deleteColumnField,
        getTooltipFeature: () => tooltipFeature,
        getOuterElement: () => options.outerRef.value,
    };
}

export type GridListApi = ReturnType<typeof createGridListApi>;

/** NtsGridList.vue defineExpose ? ki?u template ref */
export type NtsGridListExpose = GridListApi & {
    getOuterElement: () => HTMLElement | null;
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_grid_gridListApi = {
    createGridListApi,
} as const;

/**
 * NtsGrid passthrough ? API t??ng thich igGrid/igGridSelection khi không co ntsControls
 */
import type {GridListModelValue, GridSelectionId, IgGridSelectionRow} from './grid-types';
import type {GridListApi} from './grid-list-api';
import type {NtsGridOptions} from '../tgrid/adapter/types';
import {isSelectionMultiple} from './grid-column-map';

/** Option inject createGridPassthroughApi */
export interface GridPassthroughOptions {
    getOptions: () => NtsGridOptions;
    getDataSource: () => Record<string, unknown>[];
    setDataSource: (rows: Record<string, unknown>[]) => void;
    getSelected: () => GridListModelValue | undefined;
    setSelected: (id: GridListModelValue) => void;
    getMultiple: () => boolean;
    setMultiple: (v: boolean) => void;
    getOuterElement: () => HTMLElement | null;
    gridListApi: () => GridListApi | null;
}

function toSelectionRow(id: GridSelectionId, index = 0): IgGridSelectionRow {
    return {id, index};
}

export function createGridPassthroughApi(options: GridPassthroughOptions) {
    function dispatch(name: string): void {
        options.getOuterElement()?.dispatchEvent(new CustomEvent(name));
    }

    function igGrid(action: unknown, param?: unknown, param2?: unknown): unknown {
        if (action != null && typeof action === 'object') {
            const opts = action as NtsGridOptions;
            if (opts.dataSource) {
                options.setDataSource([...opts.dataSource]);
            }
            if (opts.features) {
                options.setMultiple(isSelectionMultiple(opts.features));
            }
            return options.getOuterElement();
        }
        if (action === 'option') {
            if (param2 === undefined) {
                const key = String(param);
                if (key === 'dataSource') return options.getDataSource();
                if (key === 'primaryKey') return options.getOptions().primaryKey;
                if (key === 'columns') return options.getOptions().columns;
                return undefined;
            }
            if (param === 'dataSource') {
                options.setDataSource([...(param2 as Record<string, unknown>[])]);
                return options.getOuterElement();
            }
            if (param === 'columns') {
                return options.getOuterElement();
            }
        }
        return undefined;
    }

    function igGridSelection(action: string, param?: unknown, param2?: unknown): unknown {
        switch (action) {
            case 'option':
                if (param2 === undefined && param === 'multipleSelection') {
                    return options.getMultiple();
                }
                if (param === 'multipleSelection' && param2 !== undefined) {
                    options.setMultiple(Boolean(param2));
                    return options.getOuterElement();
                }
                return undefined;
            case 'selectedRow': {
                const s = options.getSelected();
                if (s == null) return null;
                if (Array.isArray(s)) {
                    const id = s[0];
                    return id == null ? null : toSelectionRow(id);
                }
                return toSelectionRow(s);
            }
            case 'selectedRows': {
                const s = options.getSelected();
                if (!Array.isArray(s)) {
                    return s == null ? [] : [toSelectionRow(s)];
                }
                return s.map((id, index) => toSelectionRow(id, index));
            }
            case 'selectRowById':
                options.setSelected(param as GridListModelValue);
                dispatch('selectionchanged');
                dispatch('selectChange');
                return options.getOuterElement();
            case 'deselectRowById': {
                const s = options.getSelected();
                if (Array.isArray(s)) {
                    options.setSelected(s.filter((id) => id !== param));
                } else if (s === param) {
                    options.setSelected(options.getMultiple() ? [] : '');
                }
                return options.getOuterElement();
            }
            case 'clearSelection':
                options.gridListApi()?.ntsGridList?.('deselectAll');
                dispatch('selectionchanged');
                return options.getOuterElement();
            default:
                return undefined;
        }
    }

    return {
        igGrid,
        igGridSelection,
        dataBind: () => dispatch('iggriddatarendered'),
        attr: (name: string, value?: string): unknown => {
            const el = options.getOuterElement();
            if (!el) return undefined;
            if (value === undefined) return el.getAttribute(name);
            el.setAttribute(name, value);
            return el;
        },
        dispatch,
        ntsGridList: (action: string, param?: unknown) =>
            options.gridListApi()?.ntsGridList?.(action, param),
    };
}

export type GridPassthroughApi = ReturnType<typeof createGridPassthroughApi>;

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_grid_gridPassthroughApi = {
    createGridPassthroughApi,
} as const;

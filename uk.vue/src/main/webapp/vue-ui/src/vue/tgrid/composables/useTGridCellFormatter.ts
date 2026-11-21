/**
 * CellColor / TextColor / TextStyle / HeaderStyles — ntsgrid color.CellFormatter equivalent
 */
import {computed, type Ref} from 'vue';
import {findFeature} from './utils';
import type {TGridOptions, TGridRowId} from '../types';

const NTS_TEXT_COLOR = 'TextColor';
const NTS_TEXT_STYLE = 'TextStyle';
const NTS_HEADER_STYLES = 'HeaderStyles';
const NTS_CELL_COLOR = 'CellColor';

interface TextColorFeature {
    rowId: string;
    columnKey: string;
    color: string;
    colorsTable: Record<string, unknown>[];
}

interface TextStyleFeature {
    rowId: string;
    columnKey: string;
    style: string;
    styles: Record<string, unknown>[];
}

interface HeaderStyleColumn {
    key: string;
    backgroundColor?: string;
    color?: string;
    cssClass?: string;
}

function groupByField<T extends Record<string, unknown>>(
    rows: T[],
    rowField: string,
    colField: string,
): Record<string, Record<string, T[]>> {
    const out: Record<string, Record<string, T[]>> = {};
    for (const row of rows) {
        const rid = String(row[rowField] ?? '');
        const ck = String(row[colField] ?? '');
        if (!out[rid]) out[rid] = {};
        if (!out[rid][ck]) out[rid][ck] = [];
        out[rid][ck].push(row);
    }
    return out;
}

export function useTGridCellFormatter(optionsRef: Ref<TGridOptions>) {
    const textColorFt = computed(() =>
        findFeature(optionsRef.value.features, NTS_TEXT_COLOR) as TextColorFeature | undefined,
    );
    const textStyleFt = computed(() =>
        findFeature(optionsRef.value.features, NTS_TEXT_STYLE) as TextStyleFeature | undefined,
    );
    const headerStylesFt = computed(() =>
        findFeature(optionsRef.value.features, NTS_HEADER_STYLES) as
            | { columns?: HeaderStyleColumn[] }
            | undefined,
    );
    const cellColorFt = computed(() => findFeature(optionsRef.value.features, NTS_CELL_COLOR) as
        | TextColorFeature
        | undefined);

    const cellColorMap = computed(() => {
        const ft = cellColorFt.value;
        if (!ft?.colorsTable) return null;
        return groupByField(ft.colorsTable, ft.rowId, ft.columnKey);
    });

    const textColorMap = computed(() => {
        const ft = textColorFt.value;
        if (!ft?.colorsTable) return null;
        return groupByField(ft.colorsTable, ft.rowId, ft.columnKey);
    });

    const textStyleMap = computed(() => {
        const ft = textStyleFt.value;
        if (!ft?.styles) return null;
        return groupByField(ft.styles, ft.rowId, ft.columnKey);
    });

    const headerStyleMap = computed(() => {
        const cols = headerStylesFt.value?.columns ?? [];
        const map = new Map<string, HeaderStyleColumn>();
        for (const c of cols) map.set(c.key, c);
        return map;
    });

    function getCellTextStyle(rowId: TGridRowId, columnKey: string): Record<string, string> {
        const style: Record<string, string> = {};
        const ft = textColorFt.value;
        const map = textColorMap.value;
        if (ft && map) {
            const entry = map[String(rowId)]?.[columnKey]?.[0] as Record<string, unknown> | undefined;
            const colorVal = entry?.[ft.color] as string | undefined;
            if (typeof colorVal === 'string' && colorVal.startsWith('#')) {
                style.color = colorVal;
            }
        }
        return style;
    }

    function getCellTextClasses(rowId: TGridRowId, columnKey: string): string[] {
        const classes: string[] = [];
        const colorFt = textColorFt.value;
        const colorMap = textColorMap.value;
        if (colorFt && colorMap) {
            const entry = colorMap[String(rowId)]?.[columnKey]?.[0] as Record<string, unknown> | undefined;
            const colorVal = entry?.[colorFt.color] as string | undefined;
            if (typeof colorVal === 'string' && !colorVal.startsWith('#')) {
                classes.push(colorVal);
            }
        }
        const styleFt = textStyleFt.value;
        const styleMap = textStyleMap.value;
        if (styleFt && styleMap) {
            const entry = styleMap[String(rowId)]?.[columnKey]?.[0] as Record<string, unknown> | undefined;
            const cls = entry?.[styleFt.style] as string | undefined;
            if (typeof cls === 'string') classes.push(cls);
        }
        return classes;
    }

    function getHeaderStyle(columnKey: string): Record<string, string> {
        const col = headerStyleMap.value.get(columnKey);
        if (!col) return {};
        const style: Record<string, string> = {};
        if (col.backgroundColor) style.backgroundColor = col.backgroundColor;
        if (col.color) style.color = col.color;
        return style;
    }

    function getHeaderClass(columnKey: string): string[] {
        const col = headerStyleMap.value.get(columnKey);
        return col?.cssClass ? [col.cssClass] : [];
    }

    function getCellBackgroundStyle(rowId: TGridRowId, columnKey: string): Record<string, string> {
        const style: Record<string, string> = {};
        const ft = cellColorFt.value;
        const map = cellColorMap.value;
        if (ft && map) {
            const entry = map[String(rowId)]?.[columnKey]?.[0] as Record<string, unknown> | undefined;
            const colorVal = entry?.[ft.color] as string | undefined;
            if (typeof colorVal === 'string' && colorVal.startsWith('#')) {
                style.backgroundColor = colorVal;
            }
        }
        return style;
    }

    function getCellBackgroundClasses(rowId: TGridRowId, columnKey: string): string[] {
        const classes: string[] = [];
        const ft = cellColorFt.value;
        const map = cellColorMap.value;
        if (ft && map) {
            const entry = map[String(rowId)]?.[columnKey]?.[0] as Record<string, unknown> | undefined;
            const colorVal = entry?.[ft.color] as string | undefined;
            if (typeof colorVal === 'string' && !colorVal.startsWith('#')) {
                classes.push(colorVal);
            }
        }
        return classes;
    }

    return {
        cellColorFt,
        getCellTextStyle,
        getCellTextClasses,
        getCellBackgroundStyle,
        getCellBackgroundClasses,
        getHeaderStyle,
        getHeaderClass,
    };
}

export const common_ui_tgrid_composables_useTGridCellFormatter = {
    useTGridCellFormatter,
} as const;

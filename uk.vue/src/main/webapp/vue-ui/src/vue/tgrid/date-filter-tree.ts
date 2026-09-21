/** DateFilter ? buildTreeFromSourcetgrid.ts DateFilter equivalent */

import {normalizeDateKey} from './filter-options';
import {TGRID_I18N} from './tgrid-i18n';

export const BLANK_DATE_KEY = '__BLANK__';

export interface DayNode {
    key: string;
    raw: unknown;
    day: number;
    label: string;
}

export interface MonthNode {
    year: number;
    month: number;
    label: string;
    days: DayNode[];
}

export interface YearNode {
    year: number;
    months: MonthNode[];
}

export interface DateFilterTreeData {
    tree: YearNode[];
    allDayKeys: string[];
    dayKeyToRawValues: Map<string, Set<any>>;
    hasBlank: boolean;
}

function isBlankRaw(v: unknown): boolean {
    if (v === null || v === undefined) return true;
    if (typeof v === 'string' && v.trim() === '') return true;
    return false;
}

function formatDayLabel(key: string): string {
    if (key.length !== 8) return key;
    const y = key.slice(0, 4);
    const m = key.slice(4, 6);
    const d = key.slice(6, 8);
    return `${y}/${m}/${d}`;
}

/** flt DateFilter.buildTreeFromSource */
export function buildDateFilterTree(
    source: Record<string, any>[],
    columnKey: string,
): DateFilterTreeData {
    const dayKeyToRawValues = new Map<string, Set<any>>();
    const yearMap = new Map<number, Map<number, Map<string, DayNode>>>();

    const addBlank = (raw: unknown) => {
        if (!dayKeyToRawValues.has(BLANK_DATE_KEY)) {
            dayKeyToRawValues.set(BLANK_DATE_KEY, new Set());
        }
        dayKeyToRawValues.get(BLANK_DATE_KEY)!.add(raw);
    };

    for (const row of source) {
        const raw = row[columnKey];
        if (isBlankRaw(raw)) {
            addBlank(raw);
            continue;
        }
        const k = normalizeDateKey(raw);
        if (!k) {
            addBlank(raw);
            continue;
        }
        if (!dayKeyToRawValues.has(k)) dayKeyToRawValues.set(k, new Set());
        dayKeyToRawValues.get(k)!.add(raw);

        const y = parseInt(k.slice(0, 4), 10);
        const mo = parseInt(k.slice(4, 6), 10) - 1;
        const d = parseInt(k.slice(6, 8), 10);

        if (!yearMap.has(y)) yearMap.set(y, new Map());
        const monthMap = yearMap.get(y)!;
        if (!monthMap.has(mo)) monthMap.set(mo, new Map());
        const dayMap = monthMap.get(mo)!;
        if (!dayMap.has(k)) {
            dayMap.set(k, {key: k, raw, day: d, label: formatDayLabel(k)});
        }
    }

    const tree: YearNode[] = Array.from(yearMap.entries())
        .sort(([a], [b]) => b - a)
        .map(([year, months]) => ({
            year,
            months: Array.from(months.entries())
                .sort(([a], [b]) => a - b)
                .map(([month, dayMap]) => ({
                    year,
                    month,
                    label: TGRID_I18N.monthNames[month],
                    days: Array.from(dayMap.values()).sort((a, b) => a.day - b.day),
                })),
        }));

    const allDayKeys: string[] = [];
    tree.forEach((y) => y.months.forEach((m) => m.days.forEach((d) => allDayKeys.push(d.key))));
    const hasBlank = dayKeyToRawValues.has(BLANK_DATE_KEY);
    if (hasBlank) allDayKeys.push(BLANK_DATE_KEY);

    return {tree, allDayKeys, dayKeyToRawValues, hasBlank};
}

/** selected dayKey —— filter valuesraw */
export function dayKeysToFilterValues(
    selectedKeys: Set<string>,
    dayKeyToRawValues: Map<string, Set<any>>,
): unknown[] {
    const values: unknown[] = [];
    for (const key of selectedKeys) {
        const raws = dayKeyToRawValues.get(key);
        if (raws) raws.forEach((v) => values.push(v));
    }
    return values;
}

/** state.values —— selected day keys */
export function filterValuesToDayKeys(
    values: unknown[] | undefined,
    dayKeyToRawValues: Map<string, Set<any>>,
): Set<string> {
    const selected = new Set<string>();
    if (!values?.length) return selected;

    for (const [dayKey, raws] of dayKeyToRawValues.entries()) {
        for (const raw of raws) {
            if (values.some((v) => v === raw || (v == null && raw == null))) {
                selected.add(dayKey);
                break;
            }
        }
    }
    return selected;
}

export function dayKeysForYear(tree: YearNode[], year: number): string[] {
    const node = tree.find((y) => y.year === year);
    if (!node) return [];
    return node.months.flatMap((m) => m.days.map((d) => d.key));
}

export function dayKeysForMonth(tree: YearNode[], year: number, month: number): string[] {
    const yNode = tree.find((y) => y.year === year);
    const mNode = yNode?.months.find((m) => m.month === month);
    return mNode?.days.map((d) => d.key) ?? [];
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_date_filter_tree = {
    BLANK_DATE_KEY,
    buildDateFilterTree,
    dayKeysForMonth,
    dayKeysForYear,
    dayKeysToFilterValues,
    filterValuesToDayKeys,
} as const;

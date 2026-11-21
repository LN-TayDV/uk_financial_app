/** flt FilterOptions ? tgrid.ts ALL_FILTER_OPTIONS equivalent */
import {TGRID_I18N} from './tgrid-i18n';

export type FilterTarget = 'text' | 'number' | 'date' | 'time' | 'score';

export interface FilterOptionDef {
    value: string;
    label: string;
    targets: FilterTarget[];
    requiresInput?: boolean;
    apply?: (cellValue: any, filterValue: any) => boolean;
    specialHandler?: (rows: Record<string, any>[], columnKey: string) => Record<string, any>[];
}

export interface AdvancedFilterState {
    enabled?: boolean;
    type?: string;
    value?: string;
    valueTo?: string;
    /** DateFilter ? YYYYMMDD */
    date?: string;
    from?: string;
    to?: string;
    timeValue?: { from?: string | number | null; to?: string | number | null } | string | number | null;
}

const TIME_BE_SCALE = 1;

export function parseHHmmToMinutes(timeStr: any): number | null {
    const s = String(timeStr ?? '').trim();
    if (!s) return null;
    const parts = s.split(':');
    if (parts.length !== 2) return null;
    const h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    if (Number.isNaN(h) || Number.isNaN(m) || m < 0 || m > 59) return null;
    return h * 60 + m;
}

export function normalizeTimeCellToMinutes(cellValue: any): number | null {
    if (cellValue === null || cellValue === undefined) return null;
    if (typeof cellValue === 'string' && cellValue.includes(':')) {
        return parseHHmmToMinutes(cellValue);
    }
    const n = typeof cellValue === 'number' ? cellValue : parseFloat(String(cellValue));
    if (Number.isNaN(n)) return null;
    return Math.floor(n / TIME_BE_SCALE);
}

function normalizeFilterMinutes(filterValue: any): number | null {
    if (filterValue === null || filterValue === undefined) return null;
    if (typeof filterValue === 'number') return Number.isNaN(filterValue) ? null : filterValue;
    const s = String(filterValue).trim();
    if (!s) return null;
    if (s.includes(':')) return parseHHmmToMinutes(s);
    const n = parseInt(s, 10);
    return Number.isNaN(n) ? null : n;
}

export function normalizeDateKey(v: unknown): string | null {
    if (v === null || v === undefined) return null;
    if (typeof v === 'string') {
        const s = v.trim();
        if (!s) return null;
        if (/^\d{8}$/.test(s)) return s;
        const d = new Date(s);
        if (Number.isNaN(d.getTime())) return null;
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}${m}${day}`;
    }
    if (v instanceof Date) {
        if (Number.isNaN(v.getTime())) return null;
        const y = v.getFullYear();
        const m = String(v.getMonth() + 1).padStart(2, '0');
        const day = String(v.getDate()).padStart(2, '0');
        return `${y}${m}${day}`;
    }
    return null;
}

const ALL_FILTER_OPTIONS: FilterOptionDef[] = [
    {
        value: 'equals', label: TGRID_I18N.filterOption.equals, targets: ['text'], requiresInput: true,
        apply: (c, f) => String(c ?? '').toLowerCase() === String(f ?? '').toLowerCase()
    },
    {
        value: 'doesNotEquals', label: TGRID_I18N.filterOption.notEquals, targets: ['text'], requiresInput: true,
        apply: (c, f) => String(c ?? '').toLowerCase() !== String(f ?? '').toLowerCase()
    },
    {
        value: 'beginWith', label: TGRID_I18N.filterOption.startsWith, targets: ['text'], requiresInput: true,
        apply: (c, f) => String(c ?? '').toLowerCase().startsWith(String(f ?? '').toLowerCase())
    },
    {
        value: 'endWith', label: TGRID_I18N.filterOption.endsWith, targets: ['text'], requiresInput: true,
        apply: (c, f) => String(c ?? '').toLowerCase().endsWith(String(f ?? '').toLowerCase())
    },
    {
        value: 'contains', label: TGRID_I18N.filterOption.contains, targets: ['text'], requiresInput: true,
        apply: (c, f) => String(c ?? '').toLowerCase().includes(String(f ?? '').toLowerCase())
    },
    {
        value: 'doesNotContain', label: TGRID_I18N.filterOption.notContains, targets: ['text'], requiresInput: true,
        apply: (c, f) => !String(c ?? '').toLowerCase().includes(String(f ?? '').toLowerCase())
    },

    {
        value: 'equals', label: TGRID_I18N.filterOption.equals, targets: ['number'], requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 === n2;
        }
    },
    {
        value: 'doesNotEquals', label: TGRID_I18N.filterOption.notEquals, targets: ['number'], requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 !== n2;
        }
    },
    {
        value: 'greaterThan', label: TGRID_I18N.filterOption.greaterThan, targets: ['number'], requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 > n2;
        }
    },
    {
        value: 'greaterThanOrEqualTo',
        label: TGRID_I18N.filterOption.greaterOrEqual,
        targets: ['number'],
        requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 >= n2;
        }
    },
    {
        value: 'lessThan', label: TGRID_I18N.filterOption.lessThan, targets: ['number'], requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 < n2;
        }
    },
    {
        value: 'lessThanOrEqualTo',
        label: TGRID_I18N.filterOption.lessOrEqual,
        targets: ['number'],
        requiresInput: true,
        apply: (c, f) => {
            const n1 = parseFloat(String(c));
            const n2 = parseFloat(String(f));
            return !Number.isNaN(n1) && !Number.isNaN(n2) && n1 <= n2;
        }
    },
    {value: 'between', label: TGRID_I18N.filterOption.between, targets: ['number'], requiresInput: true},
    {
        value: 'top10', label: TGRID_I18N.filterOption.top10, targets: ['number'], requiresInput: false,
        specialHandler: (data, col) =>
            [...data].sort((a, b) => parseFloat(String(b[col])) - parseFloat(String(a[col]))).slice(0, 10)
    },
    {
        value: 'aboveAverage', label: TGRID_I18N.filterOption.aboveAverage, targets: ['number'], requiresInput: false,
        specialHandler: (data, col) => {
            const vals = data.map((r) => parseFloat(String(r[col]))).filter((v) => !Number.isNaN(v));
            const avg = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
            return data.filter((r) => {
                const v = parseFloat(String(r[col]));
                return !Number.isNaN(v) && v > avg;
            });
        }
    },
    {
        value: 'belowAverage', label: TGRID_I18N.filterOption.belowAverage, targets: ['number'], requiresInput: false,
        specialHandler: (data, col) => {
            const vals = data.map((r) => parseFloat(String(r[col]))).filter((v) => !Number.isNaN(v));
            const avg = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
            return data.filter((r) => {
                const v = parseFloat(String(r[col]));
                return !Number.isNaN(v) && v < avg;
            });
        }
    },

    {
        value: 'specificTime', label: TGRID_I18N.filterOption.specificTime, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv === fv;
        }
    },
    {
        value: 'notSpecificTime',
        label: TGRID_I18N.filterOption.notSpecificTime,
        targets: ['time'],
        requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv !== fv;
        }
    },
    {
        value: 'before', label: TGRID_I18N.filterOption.before, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv < fv;
        }
    },
    {
        value: 'after', label: TGRID_I18N.filterOption.after, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv > fv;
        }
    },
    {
        value: 'beforeOrEqual', label: TGRID_I18N.filterOption.onOrBefore, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv <= fv;
        }
    },
    {
        value: 'afterOrEqual', label: TGRID_I18N.filterOption.onOrAfter, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = normalizeFilterMinutes(f);
            return cv !== null && fv !== null && cv >= fv;
        }
    },
    {
        value: 'between', label: TGRID_I18N.filterOption.between, targets: ['time'], requiresInput: true,
        apply: (c, f) => {
            const cv = normalizeTimeCellToMinutes(c);
            const fv = f as { from?: any; to?: any };
            const from = normalizeFilterMinutes(fv?.from);
            const to = normalizeFilterMinutes(fv?.to);
            if (cv === null || from === null || to === null) return false;
            return cv >= Math.min(from, to) && cv <= Math.max(from, to);
        }
    },

    {
        value: 'equals', label: TGRID_I18N.filterOption.equals, targets: ['date'], requiresInput: true,
        apply: (c, f) => normalizeDateKey(c) === normalizeDateKey(f)
    },
    {
        value: 'after', label: TGRID_I18N.filterOption.after, targets: ['date'], requiresInput: true,
        apply: (c, f) => {
            const ck = normalizeDateKey(c);
            const fk = normalizeDateKey(f);
            if (!ck || !fk) return false;
            return ck > fk;
        }
    },
    {
        value: 'before', label: TGRID_I18N.filterOption.before, targets: ['date'], requiresInput: true,
        apply: (c, f) => {
            const ck = normalizeDateKey(c);
            const fk = normalizeDateKey(f);
            if (!ck || !fk) return false;
            return ck < fk;
        }
    },
    {
        value: 'between', label: TGRID_I18N.filterOption.withinRange, targets: ['date'], requiresInput: true,
        apply: (c, f) => {
            const ck = normalizeDateKey(c);
            const fv = f as { from?: string; to?: string };
            const from = normalizeDateKey(fv?.from);
            const to = normalizeDateKey(fv?.to);
            if (!ck || !from || !to) return false;
            const start = from > to ? to : from;
            const end = from > to ? from : to;
            return ck >= start && ck <= end;
        }
    },
];

export const FilterOptions = {
    getByType(...targets: FilterTarget[]) {
        const out: { value: string; label: string }[] = [];
        const seen = new Set<string>();
        for (const t of targets) {
            for (const o of ALL_FILTER_OPTIONS) {
                if (o.targets.includes(t) && !seen.has(o.value)) {
                    out.push({value: o.value, label: o.label});
                    seen.add(o.value);
                }
            }
        }
        return out;
    },
    getNoInputOptions(...targets: FilterTarget[]) {
        const set = new Set<string>();
        for (const t of targets) {
            for (const o of ALL_FILTER_OPTIONS) {
                if (o.targets.includes(t) && o.requiresInput === false) set.add(o.value);
            }
        }
        return Array.from(set);
    },
    findByValue(value: string, ...targets: FilterTarget[]) {
        if (targets.length) {
            for (const t of targets) {
                const found = ALL_FILTER_OPTIONS.find((o) => o.value === value && o.targets.includes(t));
                if (found) return found;
            }
        }
        return ALL_FILTER_OPTIONS.find((o) => o.value === value);
    },
};

export function applyAdvancedFilter(
    data: Record<string, any>[],
    columnKey: string,
    filterType: string,
    target: FilterTarget,
    value: string,
    valueTo?: string,
    timeValue?: AdvancedFilterState['timeValue'],
): Record<string, any>[] {
    const option = FilterOptions.findByValue(filterType, target);
    if (!option) return data;

    const noInput = FilterOptions.getNoInputOptions(target);
    if (noInput.includes(filterType)) {
        return option.specialHandler ? option.specialHandler(data, columnKey) : data;
    }

    if (target === 'number' && filterType === 'between') {
        const from = parseFloat(value);
        const to = parseFloat(valueTo ?? '');
        if (Number.isNaN(from) || Number.isNaN(to)) return data;
        return data.filter((row) => {
            const n = parseFloat(String(row[columnKey]));
            return !Number.isNaN(n) && n >= Math.min(from, to) && n <= Math.max(from, to);
        });
    }

    if (target === 'date' && filterType === 'between') {
        const filterVal = {from: value, to: valueTo ?? ''};
        return data.filter((row) => option.apply!(row[columnKey], filterVal));
    }

    if (target === 'date') {
        return data.filter((row) => option.apply!(row[columnKey], value));
    }

    if (target === 'time' && filterType === 'between') {
        const tv = typeof timeValue === 'object' ? timeValue : {from: value, to: valueTo};
        return data.filter((row) => option.apply!(row[columnKey], tv));
    }

    if (!value.trim() && target !== 'time') return data;

    if (target === 'time') {
        const fv = filterType === 'between' ? timeValue : value;
        return data.filter((row) => option.apply!(row[columnKey], fv));
    }

    if (option.apply) {
        return data.filter((row) => option.apply!(row[columnKey], value));
    }
    return data;
}

export function getFilterTitle(target: FilterTarget): string {
    switch (target) {
        case 'number':
            return TGRID_I18N.filterTitle.number;
        case 'date':
            return TGRID_I18N.filterTitle.date;
        case 'time':
            return TGRID_I18N.filterTitle.time;
        default:
            return TGRID_I18N.filterTitle.text;
    }
}

export function resolveFilterTarget(
    colDataType?: string,
    override?: string,
): FilterTarget {
    const dt = override ?? colDataType ?? 'text';
    if (dt === 'number') return 'number';
    if (dt === 'date') return 'date';
    if (dt === 'time') return 'time';
    return 'text';
}

export function allowsDetailFilter(target: FilterTarget): boolean {
    return target === 'text' || target === 'number' || target === 'date' || target === 'time';
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_filter_options = {
    FilterOptions,
    allowsDetailFilter,
    applyAdvancedFilter,
    getFilterTitle,
    normalizeDateKey,
    normalizeTimeCellToMinutes,
    parseHHmmToMinutes,
    resolveFilterTarget,
} as const;

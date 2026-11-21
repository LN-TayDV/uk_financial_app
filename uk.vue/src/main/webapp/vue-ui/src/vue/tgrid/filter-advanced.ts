/** flt ? Advanced filter state / hasAdvancedFiltertgrid.ts Filter classesequivalent */

import {type AdvancedFilterState, FilterOptions, type FilterTarget, parseHHmmToMinutes,} from './filter-options';

export function defaultFilterType(target: FilterTarget): string {
    if (target === 'time') return 'specificTime';
    if (target === 'date') return 'equals';
    return 'equals';
}

/** legacy getAdvancedFilterState Å® Vue form model */
export interface AdvancedFilterForm {
    type: string;
    value: string;
    valueTo: string;
    dateFrom: string;
    dateTo: string;
    timeValue: string;
    timeFrom: string;
    timeTo: string;
}

export function loadAdvancedForm(
    target: FilterTarget,
    saved?: AdvancedFilterState,
): AdvancedFilterForm {
    const type = saved?.type ?? defaultFilterType(target);
    const form: AdvancedFilterForm = {
        type,
        value: saved?.value ?? '',
        valueTo: saved?.valueTo ?? '',
        dateFrom: saved?.from ?? saved?.date ?? saved?.value ?? '',
        dateTo: saved?.to ?? saved?.valueTo ?? '',
        timeValue: '',
        timeFrom: '',
        timeTo: '',
    };

    if (target === 'time') {
        const tv = saved?.timeValue;
        if (typeof tv === 'object' && tv) {
            form.timeFrom = minutesToTimeInput(tv.from);
            form.timeTo = minutesToTimeInput(tv.to);
        } else if (tv != null && tv !== '') {
            form.timeValue = minutesToTimeInput(tv);
        } else if (saved?.value) {
            form.timeValue = String(saved.value);
        }
    }

    return form;
}

export function minutesToTimeInput(v: unknown): string {
    if (v == null || v === '') return '';
    if (typeof v === 'string' && v.includes(':')) return v;
    const n = typeof v === 'number' ? v : parseInt(String(v), 10);
    if (Number.isNaN(n)) return '';
    const h = Math.floor(n / 60);
    const m = n % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function timeInputToMinutes(v: string): number | null {
    return parseHHmmToMinutes(v);
}

/** flt TextFilter / NumberFilter / DateFilter / TimeFilter.hasAdvancedFilter */
export function hasAdvancedFilter(target: FilterTarget, form: AdvancedFilterForm): boolean {
    const noInput = FilterOptions.getNoInputOptions(target);
    if (noInput.includes(form.type)) return true;

    switch (target) {
        case 'number':
            if (noInput.includes(form.type)) return true;
            return !!(form.value?.trim());

        case 'date':
            if (form.type === 'between') {
                return !!(form.dateFrom?.trim() && form.dateTo?.trim());
            }
            return !!(form.dateFrom?.trim());

        case 'time':
            if (form.type === 'between') {
                return timeInputToMinutes(form.timeFrom) != null && timeInputToMinutes(form.timeTo) != null;
            }
            return timeInputToMinutes(form.timeValue) != null;

        default:
            return !!(form.value?.trim());
    }
}

export function formToAdvancedState(
    target: FilterTarget,
    form: AdvancedFilterForm,
    enabled: boolean,
): AdvancedFilterState {
    const base: AdvancedFilterState = {
        enabled,
        type: form.type,
    };

    if (target === 'date') {
        return {
            ...base,
            date: form.dateFrom,
            from: form.dateFrom,
            to: form.dateTo,
            value: form.dateFrom,
            valueTo: form.dateTo,
        };
    }

    if (target === 'time') {
        if (form.type === 'between') {
            return {
                ...base,
                timeValue: {
                    from: timeInputToMinutes(form.timeFrom),
                    to: timeInputToMinutes(form.timeTo),
                },
            };
        }
        return {
            ...base,
            timeValue: timeInputToMinutes(form.timeValue),
            value: form.timeValue,
        };
    }

    return {
        ...base,
        value: form.value,
        valueTo: form.valueTo,
    };
}

export function advancedToApplyParams(
    target: FilterTarget,
    advanced: AdvancedFilterState,
): {
    value: string;
    valueTo?: string;
    timeValue?: AdvancedFilterState['timeValue'];
} {
    if (target === 'date') {
        if (advanced.type === 'between') {
            return {value: advanced.from ?? advanced.value ?? '', valueTo: advanced.to ?? advanced.valueTo ?? ''};
        }
        return {value: advanced.from ?? advanced.date ?? advanced.value ?? ''};
    }

    if (target === 'time') {
        return {value: advanced.value ?? '', valueTo: advanced.valueTo, timeValue: advanced.timeValue};
    }

    return {value: advanced.value ?? '', valueTo: advanced.valueTo};
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_filter_advanced = {
    advancedToApplyParams,
    defaultFilterType,
    formToAdvancedState,
    hasAdvancedFilter,
    loadAdvancedForm,
    minutesToTimeInput,
    timeInputToMinutes,
} as const;

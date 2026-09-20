import {deepEqual} from '../../util/object';

/** ï¿½ï¿½ï¿½ï¿½ UI ï¿½^ */

export type IconState = 'SELECT' | 'UNSELECT';

export function resolveIconName(
    baseIcon: string,
    opts: {
        disabled?: boolean;
        active?: boolean;
        selected?: boolean;
    },
): string {
    const {disabled, active, selected} = opts;
    if (disabled) return `${baseIcon}_UNSELECT`;
    if (active || selected) return `${baseIcon}_SELECT`;
    return `${baseIcon}_UNSELECT`;
}

export interface SelectableState<T = any> {
    modelValue?: T | T[];
    value?: T;
    multiple?: boolean;
}

export function toggleSelectableState<T>(
    current: T | T[] | undefined,
    value: T,
    multiple?: boolean,
): T | T[] {
    if (!multiple) return value;
    const list = Array.isArray(current) ? [...current] : current !== undefined ? [current] : [];
    const idx = list.findIndex((c) => deepEqual(c, value));
    if (idx >= 0) list.splice(idx, 1);
    else list.push(value);
    return list;
}

export function isSelected<T>(current: T | T[] | undefined, value: T, multiple?: boolean): boolean {
    if (multiple && Array.isArray(current)) {
        return current.some((c) => deepEqual(c, value));
    }
    return deepEqual(current, value);
}

/** ï¿½Oï¿½ï¿½ï¿½[ï¿½oï¿½ï¿½ï¿½ï¿½ï¿½Jï¿½Êiwindow.nts.uk ? registerNtsUkGlobals ï¿½ï¿½ï¿½Qï¿½ÆBï¿½íœï¿½sï¿½Âj */
export const common_ui_core_types = {
    isSelected,
    resolveIconName,
    toggleSelectableState,
} as const;

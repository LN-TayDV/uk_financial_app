import {deepEqual} from '../../util/object';

/** ���� UI �^ */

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

/** �O���[�o�����J�ʁiwindow.nts.uk ? registerNtsUkGlobals ���Q�ƁB�폜�s�j */
export const common_ui_core_types = {
    isSelected,
    resolveIconName,
    toggleSelectableState,
} as const;

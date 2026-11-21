/**
 * v-button.ts links / schedules — chuyn state (KO 1:1)
 */
import {deepEqual} from '../../../util/object';

/** KO v-button: mousedown / click cùng toggle */
export function toggleVButtonState(
    current: unknown | unknown[] | undefined,
    value: unknown | undefined,
): unknown | unknown[] {
    if (value === undefined) {
        return !current;
    }
    if (Array.isArray(current)) {
        const list = [...current];
        const idx = list.findIndex((c) => deepEqual(c, value));
        if (idx >= 0) list.splice(idx, 1);
        else list.push(value);
        return list;
    }
    return value;
}

export function isVButtonSelected(
    state: unknown | unknown[] | undefined,
    value: unknown | undefined,
): boolean {
    if (value === undefined) return !!state;
    if (Array.isArray(state)) return state.some((c) => deepEqual(c, value));
    return deepEqual(state, value);
}

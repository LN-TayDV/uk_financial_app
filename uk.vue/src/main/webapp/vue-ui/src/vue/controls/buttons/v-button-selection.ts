/**
 * v-button.ts links / schedules â€Echuyá»ƒn state (KO 1:1)
 */
import {deepEqual} from '../../../util/object';

/** KO v-button: mousedown / click cÃ¹ng toggle */
export function toggleVButtonState(
    current: any | any[] | undefined,
    value: any | undefined,
): any | any[] {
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
    state: any | any[] | undefined,
    value: any | undefined,
): boolean {
    if (value === undefined) return !!state;
    if (Array.isArray(state)) return state.some((c) => deepEqual(c, value));
    return deepEqual(state, value);
}

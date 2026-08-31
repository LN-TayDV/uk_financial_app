import {computed} from 'vue';

import type {TGridColumn, TGridNtsControl} from '../types';
import {normalizeControlType} from '../control-types';
import type {TGridCoreApi} from './useTGridCore';

/** dkn ? control registry */
export function useTGridControls(core: TGridCoreApi) {
    const controlsMap = computed(() => {
        const m = new Map<string, TGridNtsControl>();
        core.options.value.ntsControls?.forEach((c) => m.set(c.name, c));
        return m;
    });

    /** dkn.getControlName */
    function getControlName(col: TGridColumn, row: Record<string, any>): string | null {
        if (col.ntsControls && typeof col.control === 'function') {
            return col.control(row, col.key);
        }
        return col.ntsControl ?? null;
    }

    function getControlDef(name: string | null | undefined): TGridNtsControl | undefined {
        if (!name) return undefined;
        return controlsMap.value.get(name);
    }

    /** dkn.findType + getControlDef.controlType */
    function getControlType(col: TGridColumn, row: Record<string, any>): string {
        const name = getControlName(col, row);
        const def = getControlDef(name);
        return normalizeControlType(def?.controlType);
    }

    return {
        controlsMap,
        getControlName,
        getControlDef,
        getControlType,
    };
}

export type TGridControlsApi = ReturnType<typeof useTGridControls>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridControls = {
    useTGridControls,
} as const;

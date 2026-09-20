/**
 * ntsgrid ? $.fn.ntsGrid('action') Å® Vue API dispatch
 */
import {NTS_GRID_ACTION} from './constants';
import type {NtsGridActionName, NtsGridVueApi} from './types';

/** jQuery ntsAction equivalent */
export function dispatchNtsGridVueAction(
    api: NtsGridVueApi | null | undefined,
    method: string,
    params: any[],
): any {
    if (!api) {
        console.warn(`[ntsGrid] Vue API not ready for action "${method}"`);
        return undefined;
    }

    switch (method as NtsGridActionName) {
        case NTS_GRID_ACTION.UPDATE_ROW:
            api.updateRow?.(params[0], params[1] as Record<string, any>);
            return undefined;
        case NTS_GRID_ACTION.SET_STATE:
            api.setState?.(params[0], params[1] as string, params[2] as string[]);
            return undefined;
        case NTS_GRID_ACTION.ENABLE_CONTROL:
            api.enableNtsControlAt?.(params[0], params[1] as string, params[2] as string | undefined);
            return undefined;
        case NTS_GRID_ACTION.DISABLE_CONTROL:
            api.disableNtsControlAt?.(params[0], params[1] as string, params[2] as string | undefined);
            return undefined;
        case NTS_GRID_ACTION.CHECK_ALL:
            api.checkAll?.(params[0] as string);
            return undefined;
        case NTS_GRID_ACTION.UNCHECK_ALL:
            api.uncheckAll?.(params[0] as string);
            return undefined;
        case NTS_GRID_ACTION.CLEAR_ROW_STATES:
            api.clearRowStates?.(params[0] as any[]);
            return undefined;
        case NTS_GRID_ACTION.DESTROY:
            api.destroy?.();
            return undefined;
        case NTS_GRID_ACTION.ERRORS:
            return api.errors?.(params[0] as boolean | undefined) ?? [];
        case NTS_GRID_ACTION.UPDATED_CELLS:
            return api.updatedCells?.(params[0] as boolean | undefined) ?? [];
        case NTS_GRID_ACTION.SELECTED_SHEET:
            return api.selectedSheet?.();
        case NTS_GRID_ACTION.ENABLE_ALL_CONTROLS:
            api.enableNtsControls?.(params[0] as string, params[1] as string | undefined, params[2] as boolean | undefined);
            return undefined;
        case NTS_GRID_ACTION.DISABLE_ALL_CONTROLS:
            api.disableNtsControls?.(params[0] as string, params[1] as string | undefined, params[2] as boolean | undefined);
            return undefined;
        case NTS_GRID_ACTION.DIRECT_ENTER:
            api.directEnter?.(params[0] as string | boolean);
            return undefined;
        case NTS_GRID_ACTION.HEADER_TEXT:
            api.setHeaderText?.(params[0] as string, params[1] as string, params[2] as string | undefined);
            return undefined;
        case NTS_GRID_ACTION.RESET_ORIG_DS:
            api.resetOrigDataSource?.(params[0] as Record<string, any>[] | undefined);
            return undefined;
        default:
            console.warn(`[NtsGrid] unknown action "${method}"`);
            return undefined;
    }
}

/** Global export surface */
export const common_ui_ntsgrid_actions = {
    dispatchNtsGridVueAction,
} as const;

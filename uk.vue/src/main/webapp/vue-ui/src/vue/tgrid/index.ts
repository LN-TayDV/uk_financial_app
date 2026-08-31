export * from './types';
export * from './adapter';
export * from './constants';
export * from './theme-defaults';
export * from './control-types';
export * from './control-options';
export * from './cell-colors';
export * from './api/tGridApi';
export * from './grid-layout';
export {useTGrid} from './useTGrid';
export type {TGridApi, TGridTemplateApi} from './useTGrid';
export type {NtsTGridExpose} from './api/tGridApi';
export {domRef, eventTargetEl} from './dom-ref';
export type {TGridDomRef} from './dom-ref';
export {default as NtsTGrid} from './NtsTGrid.vue';
export {createTGridOptions, tgridIdentityFix, tgridPaging} from './create-tgrid-options';

import {createTGridOptions as createTGridOptionsFn} from './create-tgrid-options';

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_index = {
    createTGridOptions: createTGridOptionsFn,
} as const;

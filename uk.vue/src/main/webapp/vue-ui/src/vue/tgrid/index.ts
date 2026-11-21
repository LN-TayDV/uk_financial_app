/**
 * TGrid - Vue Grid Component
 *
 * Public API exports
 */

// Main component
export {default as NtsTGrid} from './NtsTGrid.vue';

// Core composable
export {useTGrid} from './useTGrid';
export type {TGridApi, TGridTemplateApi} from './useTGrid';

// API types
export type {NtsTGridExpose} from './api/tGridApi';

// Types (centralized in types/)
export * from './types/index';

// Adapter
export * from './adapter';
export {createTGridOptions, tgridIdentityFix, tgridPaging} from './create-tgrid-options';

// Composable exports (barrel from composables/)
export * from './composables';

// Utils
export {domRef, eventTargetEl} from './dom-ref';
export type {TGridDomRef} from './dom-ref';

// Layout & Formatting
export * from './grid-layout';

// Control
export * from './control-types';
export * from './control-options';

// Theme
export * from './theme-defaults';
export {CELL_COLOR, CELL_COLOR_ALL} from './cell-colors';

// Constants
export * from './constants';

// Import for side effects (global registration)
import {createTGridOptions as createTGridOptionsFn} from './create-tgrid-options';

/** Global export surface window.nts.uk registerNtsUkGlobals used by do not remove */
export const common_ui_tgrid_index = {
    createTGridOptions: createTGridOptionsFn,
} as const;

/**

 * ttl ? Tooltip / error tooltiptgrid.ts INFOBULLE equivalent

 */

import {computed, ref, type Ref} from 'vue';

import {FEATURE, type TGridOptions} from '../types';

import {findFeature} from './utils';

import {
    CELL_OVERFLOW_TOOLTIP_MAX_WIDTH,
    type CellOverflowTooltipState,
    getCellTooltipMeasureEl,
    isCellTextOverflowed,
    isTextOverflowed,
    resolveCellTooltipPosition,
} from '../../shared/cell-overflow-tooltip';


export const TOOLTIP_MAX_WIDTH = CELL_OVERFLOW_TOOLTIP_MAX_WIDTH;


export type TGridTooltipState = CellOverflowTooltipState;


export {isTextOverflowed, isCellTextOverflowed, getCellTooltipMeasureEl, resolveCellTooltipPosition};


const TGRID_BOUNDS = ['.nts-tgrid'];


export function useTGridTooltip(optionsRef: Ref<TGridOptions>) {

    const tooltipFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.INFOBULLE));

    const tooltipEnabled = computed(() => !!tooltipFeature.value);

    const showErrorTooltip = computed(() => !!(tooltipFeature.value as { error?: boolean } | undefined)?.error);


    const state = ref<TGridTooltipState>({

        visible: false,

        text: '',

        left: 0,

        top: 0,

        maxWidth: TOOLTIP_MAX_WIDTH,

        minWidth: 0,

    });


    function showAt(text: string, anchor: HTMLElement): void {

        if (!tooltipEnabled.value || !text) return;

        const pos = resolveCellTooltipPosition(anchor, text, TGRID_BOUNDS);

        state.value = {

            visible: true,

            text,

            ...pos,

        };

    }


    function hide(): void {

        state.value = {...state.value, visible: false};

    }


    function onCellMouseEnter(text: string | undefined, el: HTMLElement): void {

        if (!text) return;

        showAt(text, el);

    }


    function onCellMouseLeave(): void {

        hide();

    }


    return {

        tooltipEnabled,

        showErrorTooltip,

        tooltipState: state,

        showAt,

        hide,

        onCellMouseEnter,

        onCellMouseLeave,

    };

}


export type TGridTooltipApi = ReturnType<typeof useTGridTooltip>;


export const common_ui_tgrid_composables_useTGridTooltip = {

    useTGridTooltip,

    isTextOverflowed,

    getCellTooltipMeasureEl,

    resolveCellTooltipPosition,

} as const;


import type {Directive, DirectiveBinding} from 'vue';

import {ensureSortable} from '../sortable/load-sortable';


type DraggableValue = boolean | Record<string, any> | undefined;


/** draggable-ko-ext ? wrapper jQuery UI .draggable */

function resolveDraggableOptions(
    binding: DirectiveBinding<DraggableValue>,
): Record<string, any> | false {

    const v = binding.value;

    if (v === false) return false;

    if (typeof v === 'object' && v !== null) {

        if ('enabled' in v && (v as { enabled?: boolean }).enabled === false) return false;

        return v;

    }

    return {};

}


function initDraggable(el: HTMLElement, binding: DirectiveBinding<DraggableValue>): void {

    if (!$.fn?.draggable) return;


    const $el = $(el);

    const options = resolveDraggableOptions(binding);


    $el.css({top: '', left: '', right: '', bottom: ''});


    if ($el.data('draggable')) {

        $el.draggable('destroy');

    }


    if (options === false) return;


    if (options && Object.keys(options).length > 0) {

        $el.draggable(options);

    } else {

        $el.draggable();

    }

}


export const vDraggable: Directive<HTMLElement, DraggableValue> = {

    mounted(el, binding) {

        const state = {binding};

        ensureSortable()

            .then(() => initDraggable(el, state.binding))

            .catch(() => undefined);

        (el as HTMLElement & { _ukDragState?: typeof state; _ukDragRefresh?: () => void })._ukDragState =

            state;

        (el as HTMLElement & { _ukDragRefresh?: () => void })._ukDragRefresh = () =>

            initDraggable(el, state.binding);

    },

    updated(el, binding) {

        const state = (el as HTMLElement & { _ukDragState?: { binding: DirectiveBinding<DraggableValue> } })

            ._ukDragState;

        if (!state) return;

        state.binding = binding;

        (el as HTMLElement & { _ukDragRefresh?: () => void })._ukDragRefresh?.();

    },

    unmounted(el) {

        if ($.fn?.draggable && $(el).data('draggable')) {

            $(el).draggable('destroy');

        }

        delete (el as HTMLElement & { _ukDragState?: any; _ukDragRefresh?: () => void })._ukDragState;

        delete (el as HTMLElement & { _ukDragRefresh?: () => void })._ukDragRefresh;

    },

};


/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */

export const common_ui_directives_vDraggable = {

    vDraggable,

} as const;


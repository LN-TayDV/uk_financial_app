/**

 * accordion-ko-ext.ts ? ?y quy?n cho jQuery UI .accordion (animation 1:1)

 */

import type {Ref} from 'vue';

import {isNumber} from '@/number';

import {type AccordionDomController, mountNtsAccordionDom} from './accordion-dom';
import {ensureAccordion} from './load-accordion';


export interface NtsAccordionBindingData {

    active?: Ref<number | false> | number | false;

    animate?: boolean | Record<string, any>;

    collapsible?: boolean;

    event?: string;

    header?: string;

    heightStyle?: string;

    enable?: boolean;

    activate?: (event: any, ui: any) => void;

    create?: (event: any, ui: any) => void;

}


const controllers = new WeakMap<HTMLElement, AccordionDomController>();


function unwrap<T>(value: T | Ref<T>): T {

    if (value !== null && typeof value === 'object' && 'value' in (value as Ref<T>)) {

        return (value as Ref<T>).value;

    }

    return value as T;

}


function isReactiveActive(
    active: NtsAccordionBindingData['active'],
): active is Ref<number | false> {

    return active !== null && typeof active === 'object' && 'value' in (active as Ref<number | false>);

}


function resolveRealActive(active: NtsAccordionBindingData['active']): number | false {

    const source = active !== undefined ? active : false;

    const raw = unwrap(source);

    return isNumber(raw) ? Number(raw) : raw;

}


function toDomOptions(element: HTMLElement, data: NtsAccordionBindingData) {
    const active = data.active !== undefined ? data.active : false;

    return {
        active: resolveRealActive(active),
        animate: data.animate !== undefined ? unwrap(data.animate) : {},
        collapsible: data.collapsible !== undefined ? unwrap(data.collapsible) : true,
        event: data.event !== undefined ? unwrap(data.event) : 'click',
        header: data.header !== undefined ? unwrap(data.header) : '> li > :first-child,> :not(li):even',
        heightStyle: data.heightStyle !== undefined ? unwrap(data.heightStyle) : 'content',
        enable: data.enable !== undefined ? unwrap(data.enable) : true,
        onActiveChange: (idx: number | false) => {
            if (isReactiveActive(active)) {
                active.value = idx;
            }
        },
        activate: data.activate,
        create: data.create,
    };
}


/** ko.bindingHandlers['ntsAccordion'].init */

export function ntsAccordionInit(element: HTMLElement, data: NtsAccordionBindingData): void {
    void ensureAccordion().then(() => {
        const controller = mountNtsAccordionDom(element, toDomOptions(element, data));
        controllers.set(element, controller);
    });
}


/** ko.bindingHandlers['ntsAccordion'].update */

export function ntsAccordionUpdate(element: HTMLElement, data: NtsAccordionBindingData): void {

    const controller = controllers.get(element);

    if (!controller) return;

    controller.update(toDomOptions(element, data));

}


export function ntsAccordionRefresh(element: HTMLElement): void {

    controllers.get(element)?.refresh();

}


export function ntsAccordionDestroy(element: HTMLElement): void {

    controllers.get(element)?.destroy();

    controllers.delete(element);

}


/** Bề mặt global cong khai */

export const common_ui_controls_layout_nts_accordion_ko_ext = {

    ntsAccordionDestroy,

    ntsAccordionInit,

    ntsAccordionRefresh,

    ntsAccordionUpdate,

} as const;


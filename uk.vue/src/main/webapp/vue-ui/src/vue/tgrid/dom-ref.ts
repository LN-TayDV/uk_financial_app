import {ref, type Ref} from 'vue';

/** Vue template ref ? DOM element (IntelliJ / legacy compatibility */
export type TGridDomRef = Ref<any>;

/** DOM template ref */
export function domRef(initial: any = null): TGridDomRef {
    return ref<any>(initial);
}

/** Event.target ? DOM element from target (text node ï¿½ï¿½ parentElement) */
export function eventTargetEl(e: Event): any {
    return eventDomElement(e.target) ?? e.target;
}

/** Resolve EventTarget to Element ? closest() fails on text nodes */
export function eventDomElement(target: EventTarget | null | undefined): Element | null {
    if (target == null) return null;
    if (typeof (target as Element).closest === 'function') {
        return target as Element;
    }
    const node = target as Node;
    if (node.nodeType === 3 || node.nodeType === 8) {
        return (node as ChildNode).parentElement;
    }
    return null;
}

export const common_ui_tgrid_dom_ref = {
    domRef,
    eventTargetEl,
    eventDomElement,
} as const;

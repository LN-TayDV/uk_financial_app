import {ref, type Ref} from 'vue';

/** Vue template ref — DOM element (IntelliJ / legacy compatibility) */
export type TGridDomRef = Ref<HTMLElement | null>;

/** DOM template ref */
export function domRef(initial: HTMLElement | null = null): TGridDomRef {
    return ref<HTMLElement | null>(initial);
}

/** Event.target — DOM element from target (text node — parentElement) */
export function eventTargetEl(e: Event): HTMLElement | null {
    return eventDomElement(e.target) as HTMLElement | null ?? e.target as HTMLElement | null;
}

/** Resolve EventTarget to Element — closest() fails on text nodes */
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

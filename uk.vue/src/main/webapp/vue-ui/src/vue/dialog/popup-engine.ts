/**

 * ntsPopup ? tri?n khai Vue/DOM (theo popup-jquery-ext: bam trigger, khong modal)

 */

import type {PopupPosition, PopupSetting} from './popup-types';


interface PopupState {

    setting: PopupSetting;

    triggerClick?: (e: Event) => void;

    windowMouseDown?: (e: MouseEvent) => void;

    reposition?: () => void;

}


const states = new WeakMap<HTMLElement, PopupState>();

const DATA_DESTROY = 'ntsPopupDestroy';


/** Gi?i CSS selector / element */

function resolveElement(ref: string | HTMLElement | undefined): HTMLElement | null {

    if (!ref) return null;

    if (typeof ref === 'string') {

        const sel = ref.trim();

        if (!sel) return null;

        try {

            return document.querySelector(sel);

        } catch {

            return document.querySelector(`.${sel}`);

        }

    }

    return ref;

}


function edgeOffset(edge: string, rect: DOMRect, horizontal: boolean): number {

    const e = edge.toLowerCase();

    if (horizontal) {

        if (e === 'right') return rect.right;

        if (e === 'center') return rect.left + rect.width / 2;

        return rect.left;

    }

    if (e === 'bottom') return rect.bottom;

    if (e === 'center') return rect.top + rect.height / 2;

    return rect.top;

}


function parseEdges(value: string | undefined, fallbackH: string, fallbackV: string): [string, string] {

    const parts = (value ?? '').trim().split(/\s+/).filter(Boolean);

    if (parts.length === 0) return [fallbackH, fallbackV];

    if (parts.length === 1) return [parts[0], parts[0]];

    return [parts[0], parts[1]];

}


function flipEdge(edge: string, horizontal: boolean): string {

    const e = edge.toLowerCase();

    if (horizontal) {

        if (e === 'left') return 'right';

        if (e === 'right') return 'left';

        return e;

    }

    if (e === 'top') return 'bottom';

    if (e === 'bottom') return 'top';

    return e;

}


/**

 * T??ng ???ng jQuery UI position ? my/at/of + collision(flip/fit)

 * T?a ?? fixed (khong b? ?nh h??ng offset parent)

 */

export function applyPopupPosition(panel: HTMLElement, position: PopupPosition): void {

    const ofEl = resolveElement(position.of);

    if (!ofEl) return;


    const anchor = ofEl.getBoundingClientRect();

    let [atH, atV] = parseEdges(position.at, 'left', 'bottom');

    let [myH, myV] = parseEdges(position.my, 'left', 'top');


    const place = (aH: string, aV: string, mH: string, mV: string) => {

        let left = edgeOffset(aH, anchor, true);

        let top = edgeOffset(aV, anchor, false);

        const panelW = panel.offsetWidth;

        const panelH = panel.offsetHeight;


        if (mH === 'right') left -= panelW;

        else if (mH === 'center') left -= panelW / 2;

        if (mV === 'bottom') top -= panelH;

        else if (mV === 'center') top -= panelH / 2;


        return {left, top, panelW, panelH};

    };


    let {left, top, panelW, panelH} = place(atH, atV, myH, myV);

    const collision = (position.collision ?? '').toLowerCase();

    const pad = 5;

    const minX = pad;

    const minY = pad;

    const maxX = window.innerWidth - pad;

    const maxY = window.innerHeight - pad;


    if (collision.includes('flip')) {

        if (left + panelW > maxX || left < minX) {

            atH = flipEdge(atH, true);

            myH = flipEdge(myH, true);

            ({left, top, panelW, panelH} = place(atH, atV, myH, myV));

        }

        if (top + panelH > maxY || top < minY) {

            atV = flipEdge(atV, false);

            myV = flipEdge(myV, false);

            ({left, top} = place(atH, atV, myH, myV));

        }

    }


    if (collision.includes('fit')) {

        if (left + panelW > maxX) left = maxX - panelW;

        if (top + panelH > maxY) top = maxY - panelH;

        if (left < minX) left = minX;

        if (top < minY) top = minY;

    }


    panel.style.position = 'fixed';

    panel.style.left = `${left}px`;

    panel.style.top = `${top}px`;

}


function checkIsInPopup(target: Element, panel: HTMLElement): boolean {

    let boundedPoint: DOMRect | undefined;

    const combo = (target as HTMLElement).closest?.('.ui-igcombo-dropdown');

    if (combo) {

        boundedPoint = combo.getBoundingClientRect();

    } else {

        const dp = (target as HTMLElement).closest?.('.datepicker-dropdown');

        if (dp) boundedPoint = dp.getBoundingClientRect();

    }

    if (!boundedPoint) return false;

    const wrapper = document.elementFromPoint(boundedPoint.left, boundedPoint.top - 1);

    return !!(wrapper && (panel === wrapper || panel.contains(wrapper)));

}


function isInsideTrigger(target: Element, trigger: string | HTMLElement | undefined): boolean {

    const el = resolveElement(trigger);

    if (!el) return false;

    return el === target || el.contains(target);

}


function isPanelHidden(panel: HTMLElement): boolean {

    return panel.style.visibility === 'hidden';

}


function attachRepositionListeners(panel: HTMLElement): void {

    const state = states.get(panel);

    if (!state || state.reposition) return;


    const reposition = () => {

        if (!isPanelHidden(panel) && state.setting.position) {

            applyPopupPosition(panel, state.setting.position);

        }

    };


    window.addEventListener('scroll', reposition, true);

    window.addEventListener('resize', reposition);

    state.reposition = reposition;

}


function detachRepositionListeners(panel: HTMLElement): void {

    const state = states.get(panel);

    if (!state?.reposition) return;

    window.removeEventListener('scroll', state.reposition, true);

    window.removeEventListener('resize', state.reposition);

    state.reposition = undefined;

}


function showPanel(panel: HTMLElement): void {

    const state = states.get(panel);

    panel.style.visibility = 'visible';

    if (state?.setting.position) {

        applyPopupPosition(panel, state.setting.position);

        attachRepositionListeners(panel);

    }

}


function hidePanel(panel: HTMLElement): void {

    detachRepositionListeners(panel);

    panel.style.visibility = 'hidden';

    panel.style.top = '-9999px';

    panel.style.left = '-9999px';

}


function destroyPanel(panel: HTMLElement): void {

    const state = states.get(panel);

    hidePanel(panel);

    if (state?.triggerClick) {

        const trigger = resolveElement(state.setting.trigger);

        trigger?.removeEventListener('click', state.triggerClick);

    }

    if (state?.windowMouseDown) {

        window.removeEventListener('mousedown', state.windowMouseDown);

    }

    states.delete(panel);

    delete (panel as HTMLElement & { [DATA_DESTROY]?: () => void })[DATA_DESTROY];

}


function defaultOfTarget(panel: HTMLElement): HTMLElement | undefined {

    const siblings = panel.parentElement?.querySelectorAll<HTMLElement>('.show-popup');

    if (!siblings?.length) return undefined;

    for (const el of siblings) {

        if (el !== panel) return el;

    }

    return undefined;

}


function defaultTrigger(panel: HTMLElement): string | HTMLElement | undefined {

    return panel.parentElement?.querySelector<HTMLElement>('.show-popup') ?? undefined;

}


/** T??ng ???ng legacy popup-jquery-ext init */

export function mountPopupPanel(panel: HTMLElement, option: PopupSetting = {}): () => void {

    const ofDefault = defaultOfTarget(panel);

    const triggerDefault = defaultTrigger(panel);


    const setting: PopupSetting = {

        trigger: option.trigger ?? triggerDefault ?? '',

        position: {

            my: 'left top',

            at: 'left bottom',

            of: option.position?.of ?? ofDefault ?? triggerDefault,

            collision: option.position?.collision ?? 'flipfit',

            ...option.position,

        },

        showOnStart: option.showOnStart ?? false,

        dismissible: option.dismissible ?? true,

    };


    panel.classList.add('popup-panel');

    panel.style.display = '';


    const triggerClick = (e: Event) => {

        e.preventDefault();

        togglePopupPanel(panel);

    };

    const windowMouseDown = (e: MouseEvent) => {

        const target = e.target as Element;

        if (

            panel.contains(target)

            || isInsideTrigger(target, setting.trigger)

            || checkIsInPopup(target, panel)

        ) {

            return;

        }

        hidePanel(panel);

    };


    if (setting.trigger) {

        const triggerEl = resolveElement(setting.trigger);

        triggerEl?.addEventListener('click', triggerClick);

    }


    if (setting.dismissible) {

        window.addEventListener('mousedown', windowMouseDown);

    }


    const destroy = () => destroyPanel(panel);

    states.set(panel, {setting, triggerClick, windowMouseDown});

    (panel as HTMLElement & { [DATA_DESTROY]?: () => void })[DATA_DESTROY] = destroy;


    if (setting.showOnStart) showPanel(panel);

    else hidePanel(panel);


    return destroy;

}


export function showPopupPanel(panel: HTMLElement): void {

    showPanel(panel);

}


export function hidePopupPanel(panel: HTMLElement): void {

    hidePanel(panel);

}


export function togglePopupPanel(panel: HTMLElement): void {

    if (isPanelHidden(panel)) showPanel(panel);

    else hidePanel(panel);

}


export function destroyPopupPanel(panel: HTMLElement): void {

    const fn = (panel as HTMLElement & { [DATA_DESTROY]?: () => void })[DATA_DESTROY];

    if (fn) fn();

    else destroyPanel(panel);

}


/** B? m?t global cong khai */

export const common_ui_dialog_popup_engine = {

    applyPopupPosition,

    destroyPopupPanel,

    hidePopupPanel,

    mountPopupPanel,

    showPopupPanel,

    togglePopupPanel,

} as const;


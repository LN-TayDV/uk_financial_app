/** Tooltip dismiss — hide immediately on scroll/wheel, shared by Tree / GridList / TGrid */

const SCROLLABLE_OVERFLOW = /auto|scroll|overlay/;
const DISMISS_CAPTURE = {capture: true, passive: true} as const;

/** root ???E??????????E?Ecroll ?????E??????E??E*/
export function collectScrollTargets(root: HTMLElement): HTMLElement[] {
    const targets = new Set<HTMLElement>();
    const walk = (el: HTMLElement) => {
        let style: CSSStyleDeclaration;
        try {
            style = getComputedStyle(el);
        } catch {
            return;
        }
        const {overflow, overflowX, overflowY} = style;
        const scrollable =
            SCROLLABLE_OVERFLOW.test(overflow) ||
            SCROLLABLE_OVERFLOW.test(overflowX) ||
            SCROLLABLE_OVERFLOW.test(overflowY);
        if (
            scrollable &&
            (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth)
        ) {
            targets.add(el);
        }
        for (let i = 0; i < el.children.length; i++) {
            const child = el.children[i];
            if (child instanceof HTMLElement) walk(child);
        }
    };
    walk(root);
    return [...targets];
}

export interface OverflowTooltipDismissHandle {
    refreshScrollTargets: () => void;
    unbind: () => void;
}

/** wheel / touchmove / scroll ? tooltip ???? */
export function bindOverflowTooltipDismiss(
    root: HTMLElement,
    onDismiss: () => void,
): OverflowTooltipDismissHandle {
    let scrollTargets: HTMLElement[] = [];

    const refreshScrollTargets = () => {
        for (const el of scrollTargets) {
            el.removeEventListener('scroll', onDismiss);
        }
        scrollTargets = collectScrollTargets(root);
        for (const el of scrollTargets) {
            el.addEventListener('scroll', onDismiss, {passive: true});
        }
    };

    root.addEventListener('wheel', onDismiss, DISMISS_CAPTURE);
    root.addEventListener('touchmove', onDismiss, DISMISS_CAPTURE);
    refreshScrollTargets();

    return {
        refreshScrollTargets,
        unbind: () => {
            root.removeEventListener('wheel', onDismiss, DISMISS_CAPTURE);
            root.removeEventListener('touchmove', onDismiss, DISMISS_CAPTURE);
            for (const el of scrollTargets) {
                el.removeEventListener('scroll', onDismiss);
            }
            scrollTargets = [];
        },
    };
}

export const common_ui_shared_overflowTooltipDismiss = {
    collectScrollTargets,
    bindOverflowTooltipDismiss,
} as const;

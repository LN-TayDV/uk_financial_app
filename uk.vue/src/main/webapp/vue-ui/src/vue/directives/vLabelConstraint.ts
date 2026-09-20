import type {Directive, DirectiveBinding} from 'vue';

import {bindOverflowTooltipDismiss, type OverflowTooltipDismissHandle,} from '../shared/overflow-tooltip-dismiss';

type PopperHost = HTMLElement & {
    __ukConstraintPopper?: HTMLElement | null;
    __ukConstraintDismiss?: OverflowTooltipDismissHandle | null;
};

/** label-constraint binding â€Etooltip rÃ ng buá»™c c-form-label.ts / formlabel */
function hideConstraint(el: PopperHost): void {
    el.__ukConstraintDismiss?.unbind();
    el.__ukConstraintDismiss = null;
    el.__ukConstraintPopper?.remove();
    el.__ukConstraintPopper = null;
}

function showConstraint(el: PopperHost, html: string): void {
    hideConstraint(el);
    if (!html) return;

    const popper = document.createElement('div');
    popper.className = 'constraint';
    popper.innerHTML = `<span>${html}</span>`;
    document.body.appendChild(popper);
    el.__ukConstraintPopper = popper;

    const bound = el.getBoundingClientRect();
    const pbound = popper.getBoundingClientRect();
    const top = bound.top - pbound.height - 8;
    const bottom = bound.top + bound.height + 8;

    if (top < 0) popper.classList.add('below');

    popper.style.top = `${top >= 0 ? top : bottom}px`;
    popper.style.left = `${bound.left + bound.width / 2 - pbound.width / 2 + 4}px`;

    // ã‚¹ã‚¯ãƒ­ãƒ¼ãƒ«ä¸­ã‚Emouseleave ãŒé…ã‚Œã‚‹ â€Eå³éžè¡¨ç¤º
    el.__ukConstraintDismiss = bindOverflowTooltipDismiss(document.documentElement, () => {
        hideConstraint(el);
    });
}

function bindConstraint(el: PopperHost, binding: DirectiveBinding<string | undefined>): void {
    const onEnter = () => showConstraint(el, binding.value ?? '');
    const onLeave = () => hideConstraint(el);

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    (el as PopperHost & { __ukConstraintOff?: () => void }).__ukConstraintOff = () => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        hideConstraint(el);
    };
}

export const vLabelConstraint: Directive<PopperHost, string | undefined> = {
    mounted(el, binding) {
        bindConstraint(el, binding);
    },
    updated(el, binding) {
        (el as PopperHost & { __ukConstraintOff?: () => void }).__ukConstraintOff?.();
        bindConstraint(el, binding);
    },
    unmounted(el) {
        (el as PopperHost & { __ukConstraintOff?: () => void }).__ukConstraintOff?.();
        delete (el as PopperHost & { __ukConstraintOff?: () => void }).__ukConstraintOff;
    },
};

/** Bá»Emáº·t global cÃ´ng khai (window.nts.uk â€EÄ‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_ui_directives_vLabelConstraint = {
    vLabelConstraint,
} as const;

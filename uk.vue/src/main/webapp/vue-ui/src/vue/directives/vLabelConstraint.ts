import type {Directive, DirectiveBinding} from 'vue';

import {bindOverflowTooltipDismiss, type OverflowTooltipDismissHandle,} from '../shared/overflow-tooltip-dismiss';

type PopperHost = HTMLElement & {
    __ukConstraintPopper?: HTMLElement | null;
    __ukConstraintDismiss?: OverflowTooltipDismissHandle | null;
};

/** label-constraint binding  Etooltip ràng buộc c-form-label.ts / formlabel */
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

    // スクロール中めEmouseleave が遅れる  E即非表示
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

/** BềEmặt global công khai (window.nts.uk  Eđược registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vLabelConstraint = {
    vLabelConstraint,
} as const;

import {onUnmounted, ref, type Ref} from 'vue';

/** Popper tooltip rang bu?c (t??ng ???ng label-constraint, ch? DOM API) */
export function useConstraintPopper(anchorRef: Ref<any>) {
    const popperEl = ref<any>(null);

    const show = (html: string) => {
        hide();
        const anchor = anchorRef.value;
        if (!anchor || !html) return;

        const popper = document.createElement('div');
        popper.className = 'constraint';
        popper.innerHTML = `<span>${html}</span>`;
        document.body.appendChild(popper);
        popperEl.value = popper;

        const bound = anchor.getBoundingClientRect();
        const pbound = popper.getBoundingClientRect();
        const top = bound.top - pbound.height - 8;
        const bottom = bound.top + bound.height + 8;

        if (top < 0) popper.classList.add('below');

        popper.style.top = `${top >= 0 ? top : bottom}px`;
        popper.style.left = `${bound.left + bound.width / 2 - pbound.width / 2 + 4}px`;
    };

    const hide = () => {
        popperEl.value?.remove();
        popperEl.value = null;
    };

    onUnmounted(hide);

    return {show, hide};
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_composables_usePopper = {
    useConstraintPopper,
} as const;

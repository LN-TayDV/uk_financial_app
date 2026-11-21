import type {Directive, DirectiveBinding} from 'vue';

/** v-layout floating binding ? g?n .floating-btn len chinh element */
type FloatingOptions = {
    enabled?: boolean;
    top?: number | string;
    left?: number | string;
    right?: number | string;
    bottom?: number | string;
};

const px = (v: number | string | undefined) => {
    if (v == null) return '';
    return `${v}px`.replace(/(px){2,}/, 'px').replace(/ptpx/, 'pt').replace(/%px/, '%');
};

const apply = (el: HTMLElement, binding: DirectiveBinding<boolean | FloatingOptions | undefined>) => {
    const raw = binding.value;
    const enabled = raw !== false;
    let top: number | string | undefined;
    let left: number | string | undefined;
    let right: number | string | undefined;
    let bottom: number | string | undefined;

    if (raw && typeof raw === 'object') {
        if (raw.enabled === false) {
            el.classList.remove('floating-btn');
            el.style.top = '';
            el.style.left = '';
            el.style.right = '';
            el.style.bottom = '';
            return;
        }
        top = raw.top;
        left = raw.left;
        right = raw.right;
        bottom = raw.bottom;
    }

    const isEnabled = raw !== false && !(typeof raw === 'object' && raw.enabled === false);
    if (isEnabled) el.classList.add('floating-btn');
    else el.classList.remove('floating-btn');

    el.style.top = isEnabled ? px(top) : '';
    el.style.left = isEnabled ? px(left) : '';
    el.style.right = isEnabled ? px(right) : '';
    el.style.bottom = isEnabled ? px(bottom) : '';
};

export const vFloating: Directive = {
    mounted(el, binding) {
        apply(el as HTMLElement, binding);
    },
    updated(el, binding) {
        apply(el as HTMLElement, binding);
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vFloating = {
    vFloating,
} as const;

import type {Directive, DirectiveBinding} from 'vue';

/** click-ko-ext SafeClick ? timeClick m?c ??nh 500ms */
type ClickHandler = (e: MouseEvent) => void;

type ClickBinding =
    | ClickHandler
    | {
    handler: ClickHandler;
    stop?: boolean;
    prevent?: boolean;
    timeClick?: number;
};

export const vClick: Directive<HTMLElement, ClickBinding> = {
    mounted(el, binding: DirectiveBinding<ClickBinding>) {
        let lastPreventTime = Date.now();

        const run = (e: MouseEvent) => {
            const v = binding.value;
            const handler = typeof v === 'function' ? v : v?.handler;
            if (!handler) return;

            const elapsed = Date.now() - lastPreventTime;
            const timeClick = typeof v === 'object' ? v.timeClick : undefined;
            const threshold = typeof timeClick === 'number' ? timeClick : 500;

            if (elapsed > threshold) {
                if (typeof v === 'object' && v.prevent) e.preventDefault();
                if (typeof v === 'object' && v.stop) e.stopPropagation();
                handler(e);
            }

            lastPreventTime = Date.now();
        };

        el.addEventListener('click', run);
        (el as HTMLElement & { _ukClickCleanup?: () => void })._ukClickCleanup = () =>
            el.removeEventListener('click', run);
    },
    unmounted(el) {
        (el as HTMLElement & { _ukClickCleanup?: () => void })._ukClickCleanup?.();
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vClick = {
    vClick,
} as const;

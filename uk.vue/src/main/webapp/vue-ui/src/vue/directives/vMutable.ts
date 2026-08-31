import type {Directive, DirectiveBinding} from 'vue';
import {type MaybeRef, unref, watch} from 'vue';
import {getErrors} from '../errors/useErrors';

/** mutable-ko-ext ? b?t/t?t disabled theo l?i loi ho?c dev ch? ??nh */
export const vMutable: Directive<HTMLElement, boolean | MaybeRef<boolean | undefined> | undefined> = {
    mounted(el, binding: DirectiveBinding<boolean | MaybeRef<boolean | undefined> | undefined>) {
        const errorsVm = getErrors();

        const apply = () => {
            const enable = unref(binding.value);
            const hasKibanError = errorsVm.occurs.value;

            if (hasKibanError || enable === false) {
                el.setAttribute('disabled', 'disabled');
            } else {
                el.removeAttribute('disabled');
            }
        };

        const stopErrors = watch(() => errorsVm.occurs.value, apply);
        const stopEnable = watch(
            () => unref(binding.value),
            () => apply(),
        );
        apply();

        (el as HTMLElement & { _ukMutableStop?: () => void })._ukMutableStop = () => {
            stopErrors();
            stopEnable();
        };
    },
    updated(el, binding) {
        const errorsVm = getErrors();
        const enable = unref(binding.value);
        if (errorsVm.occurs.value || enable === false) {
            el.setAttribute('disabled', 'disabled');
        } else {
            el.removeAttribute('disabled');
        }
    },
    unmounted(el) {
        (el as HTMLElement & { _ukMutableStop?: () => void })._ukMutableStop?.();
    },
};

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_directives_vMutable = {
    vMutable,
} as const;

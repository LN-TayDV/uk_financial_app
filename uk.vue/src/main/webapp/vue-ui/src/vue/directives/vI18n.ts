import type {Directive} from 'vue';
import {getMessage, resolveI18nKey} from '@/vue/composables/useI18n';

/** T??ng ???ng i18n-ko-ext */
export const vI18n: Directive<HTMLElement, string> = {
    mounted(el, binding) {
        const params = (binding.arg ? [] : (binding.value as { params?: any[] })?.params) ?? binding.modifiers;
        const type = el.getAttribute('data-i18n-type') ?? 'text';
        const key = typeof binding.value === 'string' ? binding.value : (binding.value as { key: string }).key;
        const render = () => {
            const p = Array.isArray(binding.value) ? binding.value : undefined;
            if (type === 'message') {
                el.textContent = getMessage(key, p as any[]);
            } else {
                el.textContent = resolveI18nKey(key);
            }
        };
        render();
        (el as HTMLElement & { __i18nRender?: () => void }).__i18nRender = render;
    },
    updated(el, binding) {
        (el as HTMLElement & { __i18nRender?: () => void }).__i18nRender?.();
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vI18n = {
    vI18n,
} as const;

import {onMounted, onUnmounted, type Ref} from 'vue';

/** Phat hi?n click ngoai element (thay document.click jQuery) */
export function useClickOutside(
    targetRef: Ref<any>,
    onOutside: () => void,
): void {
    const handler = (evt: MouseEvent) => {
        const el = targetRef.value;
        if (!el) return;
        const t = evt.target as Node | null;
        if (t && !el.contains(t)) onOutside();
    };

    onMounted(() => document.addEventListener('click', handler, true));
    onUnmounted(() => document.removeEventListener('click', handler, true));
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_composables_useClickOutside = {
    useClickOutside,
} as const;

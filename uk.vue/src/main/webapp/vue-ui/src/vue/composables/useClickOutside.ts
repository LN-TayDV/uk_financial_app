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

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_composables_useClickOutside = {
    useClickOutside,
} as const;

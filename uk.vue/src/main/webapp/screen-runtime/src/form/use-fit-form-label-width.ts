/**
 * Vue helper â€” re-fit form label column on mount / DOM / locale-driven text changes.
 */
import {
    nextTick,
    onBeforeUnmount,
    onMounted,
    unref,
    watch,
    type MaybeRefOrGetter,
    type Ref,
} from 'vue';
import {
    applyFormLabelColumnWidth,
    type FitFormLabelColumnOptions,
} from './fit-form-label-column';

function resolveEl(
    source: MaybeRefOrGetter<HTMLElement | null | undefined> | Ref<HTMLElement | null | undefined>,
): HTMLElement | null {
    const v = typeof source === 'function' ? source() : unref(source);
    return v ?? null;
}

export function useFitFormLabelWidth(
    root: MaybeRefOrGetter<HTMLElement | null | undefined> | Ref<HTMLElement | null | undefined>,
    options: FitFormLabelColumnOptions = {},
): {refit: () => void} {
    let observer: MutationObserver | null = null;
    let ro: ResizeObserver | null = null;
    let scheduled = false;

    const refit = (): void => {
        const el = resolveEl(root);
        if (!el || typeof document === 'undefined') return;
        applyFormLabelColumnWidth(el, options);
    };

    const schedule = (): void => {
        if (scheduled) return;
        scheduled = true;
        void nextTick(() => {
            scheduled = false;
            refit();
        });
    };

    const bind = (el: HTMLElement | null): void => {
        observer?.disconnect();
        ro?.disconnect();
        observer = null;
        ro = null;
        if (!el) return;

        observer = new MutationObserver(schedule);
        observer.observe(el, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['class', 'required'],
        });

        if (typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(schedule);
            ro.observe(el);
        }
        schedule();
    };

    onMounted(() => {
        bind(resolveEl(root));
        watch(
            () => resolveEl(root),
            (el) => bind(el),
        );
    });

    onBeforeUnmount(() => {
        observer?.disconnect();
        ro?.disconnect();
        observer = null;
        ro = null;
    });

    return {refit};
}

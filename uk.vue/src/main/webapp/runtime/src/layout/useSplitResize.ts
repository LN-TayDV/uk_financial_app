import {onUnmounted, ref, type Ref} from 'vue';

export type SplitDirection = 'horizontal' | 'vertical';

type SplitResizeOptions = {
    containerRef: Ref<HTMLElement | null>;
    initialRatio?: number;
    minRatio?: number;
    maxRatio?: number;
    direction?: SplitDirection;
};

/** Pointer-driven split ratio for AppSplitLayout */
export function useSplitResize(options: SplitResizeOptions) {
    const ratio = ref(options.initialRatio ?? 40);
    const minRatio = options.minRatio ?? 20;
    const maxRatio = options.maxRatio ?? 80;
    const direction = options.direction ?? 'horizontal';
    let dragging = false;

    const clampRatio = (value: number): number => Math.min(maxRatio, Math.max(minRatio, value));

    const updateRatioFromPointer = (clientX: number, clientY: number): void => {
        const container = options.containerRef.value;
        if (!container) {
            return;
        }
        const rect = container.getBoundingClientRect();
        const pct =
            direction === 'horizontal'
                ? ((clientX - rect.left) / rect.width) * 100
                : ((clientY - rect.top) / rect.height) * 100;
        ratio.value = clampRatio(pct);
    };

    const onDividerPointerDown = (event: PointerEvent): void => {
        dragging = true;
        (event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
        updateRatioFromPointer(event.clientX, event.clientY);
    };

    const onDividerPointerMove = (event: PointerEvent): void => {
        if (!dragging) {
            return;
        }
        updateRatioFromPointer(event.clientX, event.clientY);
    };

    const onDividerPointerUp = (event: PointerEvent): void => {
        dragging = false;
        (event.currentTarget as HTMLElement | null)?.releasePointerCapture?.(event.pointerId);
    };

    onUnmounted(() => {
        dragging = false;
    });

    return {
        ratio,
        onDividerPointerDown,
        onDividerPointerMove,
        onDividerPointerUp,
    };
}

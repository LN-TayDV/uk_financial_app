import {nextTick, onMounted, onUnmounted, type Ref, watch, type WatchSource} from 'vue';
import {resolveGridScrollGutterPx} from './grid-constants';

/** Äo gutter thanh cuá»™n dá»c â€” Æ°u tiÃªn CSS --hr-scrollbar-size */
function measureScrollGutter(scrollEl: HTMLElement): number {
    const measured = Math.max(0, scrollEl.offsetWidth - scrollEl.clientWidth);
    if (measured > 0) {
        return measured;
    }
    const overflowY = getComputedStyle(scrollEl).overflowY;
    const reservesGutter = overflowY === 'scroll'
        || (overflowY === 'auto' && scrollEl.scrollHeight > scrollEl.clientHeight + 1);
    return reservesGutter ? resolveGridScrollGutterPx() : 0;
}

export type IgGridHeaderScrollSyncOptions = {
    /** Báº­t Ä‘á»“ng bá»™ scrollLeft header â†” body khi cÃ³ scroll ngang */
    horizontalScroll?: () => boolean;
};

/**
 * Header igGrid cá»‘ Ä‘á»‹nh â€” Ä‘á»“ng bá»™ gutter vÃ  scroll ngang vá»›i vÃ¹ng body
 */
export function useIgGridHeaderScrollSync(
    outerRef: Ref<HTMLElement | null>,
    enabled: () => boolean,
    deps: WatchSource<unknown>[] = [],
    options: IgGridHeaderScrollSyncOptions = {},
): void {
    let ro: ResizeObserver | undefined;
    let bodyScrollEl: HTMLElement | null = null;

    const syncGutter = (): void => {
        const outer = outerRef.value;
        if (!outer) {
            return;
        }
        if (!enabled()) {
            outer.style.removeProperty('--iggrid-header-scroll-gutter');
            return;
        }
        const scroll = outer.querySelector<HTMLElement>('.ui-iggrid-scrolldiv');
        if (!scroll) {
            outer.style.removeProperty('--iggrid-header-scroll-gutter');
            return;
        }
        const gutter = measureScrollGutter(scroll);
        outer.style.setProperty('--iggrid-header-scroll-gutter', `${gutter}px`);
    };

    const syncHeaderScrollLeft = (): void => {
        const outer = outerRef.value;
        if (!outer || !options.horizontalScroll?.()) {
            return;
        }
        const bodyScroll = outer.querySelector<HTMLElement>('.ui-iggrid-scrolldiv');
        const headerScroll = outer.querySelector<HTMLElement>('.ui-iggrid-header-scrolldiv');
        if (!bodyScroll || !headerScroll) {
            return;
        }
        headerScroll.scrollLeft = bodyScroll.scrollLeft;
    };

    const onBodyScroll = (): void => {
        syncHeaderScrollLeft();
    };

    const bindBodyScroll = (): void => {
        const outer = outerRef.value;
        if (!outer) {
            return;
        }
        const scroll = outer.querySelector<HTMLElement>('.ui-iggrid-scrolldiv');
        if (scroll === bodyScrollEl) {
            return;
        }
        bodyScrollEl?.removeEventListener('scroll', onBodyScroll);
        bodyScrollEl = scroll;
        bodyScrollEl?.addEventListener('scroll', onBodyScroll, {passive: true});
    };

    const scheduleSync = (): void => {
        void nextTick(() => {
            bindBodyScroll();
            syncGutter();
            syncHeaderScrollLeft();
        });
    };

    onMounted(() => {
        scheduleSync();
        ro = new ResizeObserver(scheduleSync);
        const outer = outerRef.value;
        if (outer) {
            ro.observe(outer);
            const scroll = outer.querySelector('.ui-iggrid-scrolldiv');
            if (scroll) {
                ro.observe(scroll);
            }
        }
    });

    if (deps.length) {
        watch(deps, scheduleSync, {deep: true});
    }

    onUnmounted(() => {
        ro?.disconnect();
        bodyScrollEl?.removeEventListener('scroll', onBodyScroll);
        bodyScrollEl = null;
        outerRef.value?.style.removeProperty('--iggrid-header-scroll-gutter');
    });
}

/**
 * Äá»“ng bá»™ chiá»u rá»™ng NtsSearchBox theo Ä‘á»‘i tÆ°á»£ng comId (Tree / GridList / ListBox)
 */
import {onBeforeUnmount, onMounted, type Ref, watch} from 'vue';

export const SEARCH_TREE_MIN_WIDTH_PX = 280;

/** TÃ¬m khung hiá»ƒn thá»‹ thá»±c cá»§a Ä‘á»‘i tÆ°á»£ng tÃ¬m kiáº¿m */
export function resolveSearchTargetShell(target: HTMLElement): HTMLElement {
    if (target.classList.contains('ig-tree-background')) {
        return target;
    }
    const tree = target.querySelector<HTMLElement>('.ig-tree-background');
    if (tree) {
        return tree;
    }

    if (target.classList.contains('nts-gridlist') && target.classList.contains('ui-iggrid')) {
        return target;
    }
    const grid =
        target.closest<HTMLElement>('.nts-gridlist.ui-iggrid')
        ?? target.querySelector<HTMLElement>('.nts-gridlist.ui-iggrid');
    if (grid) {
        return grid;
    }

    if (target.classList.contains('listbox-wrapper')) {
        return target;
    }
    const listbox =
        target.closest<HTMLElement>('.listbox-wrapper')
        ?? target.querySelector<HTMLElement>('.listbox-wrapper');
    if (listbox) {
        return listbox;
    }

    return target;
}

/** Äo chiá»u rá»™ng khung â€” Tree cÃ³ thá»ƒ khÃ³a bá»Ÿi gtt-tree-has-width */
export function measureSearchTargetWidth(shell: HTMLElement): number {
    if (shell.classList.contains('ig-tree-background') && shell.classList.contains('gtt-tree-has-width')) {
        const locked = shell.offsetWidth;
        if (locked > 0) {
            return locked;
        }
    }
    const width = shell.offsetWidth;
    return width > 0 ? width : 0;
}

export function resolveSearchBoxWidthPx(
    shell: HTMLElement,
    options: { isIgTree: boolean; minTreeWidth?: number },
): number {
    let width = measureSearchTargetWidth(shell);
    if (!width) {
        return 0;
    }
    if (options.isIgTree && !shell.classList.contains('gtt-tree-has-width')) {
        width = Math.max(width, options.minTreeWidth ?? SEARCH_TREE_MIN_WIDTH_PX);
    }
    return width;
}

export function applySearchBoxWrapperWidth(wrapper: HTMLElement, widthPx: number): void {
    const css = `${widthPx}px`;
    wrapper.style.width = css;
    wrapper.style.minWidth = css;
    wrapper.style.maxWidth = css;
    wrapper.style.boxSizing = 'border-box';
}

export function clearSearchBoxWrapperWidth(wrapper: HTMLElement | null): void {
    if (!wrapper) {
        return;
    }
    wrapper.style.removeProperty('width');
    wrapper.style.removeProperty('min-width');
    wrapper.style.removeProperty('max-width');
    wrapper.style.removeProperty('box-sizing');
}

export interface UseSearchBoxWidthSyncOptions {
    wrapperRef: Ref<HTMLElement | null>;
    comId: () => string | undefined;
    shouldSync: () => boolean;
    isIgTreeTarget: () => boolean;
}

export function useSearchBoxWidthSync(options: UseSearchBoxWidthSyncOptions): void {
    let targetResizeObserver: ResizeObserver | undefined;
    let targetAttachFrame = 0;
    let syncWidthRaf = 0;
    let lastSyncedWidthPx = 0;

    const syncWidthFromTarget = (): void => {
        if (!options.shouldSync()) {
            return;
        }
        const wrapper = options.wrapperRef.value;
        const comId = options.comId();
        const target = comId ? document.getElementById(comId) : null;
        if (!wrapper || !target) {
            return;
        }
        const shell = resolveSearchTargetShell(target);
        const width = resolveSearchBoxWidthPx(shell, {isIgTree: options.isIgTreeTarget()});
        if (!width || Math.abs(width - lastSyncedWidthPx) < 2) {
            return;
        }
        lastSyncedWidthPx = width;
        applySearchBoxWrapperWidth(wrapper, width);
    };

    const detach = (): void => {
        if (targetAttachFrame) {
            cancelAnimationFrame(targetAttachFrame);
            targetAttachFrame = 0;
        }
        if (syncWidthRaf) {
            cancelAnimationFrame(syncWidthRaf);
            syncWidthRaf = 0;
        }
        lastSyncedWidthPx = 0;
        targetResizeObserver?.disconnect();
        targetResizeObserver = undefined;
        clearSearchBoxWrapperWidth(options.wrapperRef.value);
    };

    const attach = (): void => {
        detach();
        const comId = options.comId();
        if (!comId || !options.shouldSync()) {
            return;
        }

        const tryAttach = (): void => {
            const target = document.getElementById(comId);
            if (!target) {
                targetAttachFrame = requestAnimationFrame(tryAttach);
                return;
            }
            const shell = resolveSearchTargetShell(target);
            if (options.isIgTreeTarget() && !shell.classList.contains('gtt-tree-has-width')) {
                targetAttachFrame = requestAnimationFrame(tryAttach);
                return;
            }
            syncWidthFromTarget();
            targetResizeObserver = new ResizeObserver(() => {
                if (syncWidthRaf) {
                    cancelAnimationFrame(syncWidthRaf);
                }
                syncWidthRaf = requestAnimationFrame(() => {
                    syncWidthRaf = 0;
                    syncWidthFromTarget();
                });
            });
            targetResizeObserver.observe(shell);
        };

        tryAttach();
    };

    onMounted(attach);
    onBeforeUnmount(detach);
    watch(() => [options.comId(), options.shouldSync()] as const, attach);
}

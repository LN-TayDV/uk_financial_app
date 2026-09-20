/**
 * Overlay loading toÃ n viewport â€” port tá»‘i thiá»ƒu `nts.uk.ui.block`
 * (`grayout` / `invisible` / `clear`).
 *
 * Stack/ref-count: hide chá»‰ khi stack rá»—ng (soft-nav + ajax lá»“ng nhau).
 * z-index trÃªn content/header, dÆ°á»›i `.nts-dialog-layer` / `.nts-modal-layer`.
 */
export const SCREEN_LOADING_ROOT_ID = 'uk-screen-loading';

export type ScreenLoadingMode = 'grayout' | 'invisible';

const ROOT_CLASS = 'uk-screen-loading';
const INVISIBLE_CLASS = 'uk-screen-loading--invisible';
const SPINNER_CLASS = 'uk-screen-loading__spinner';
const MODAL_LAYER_SELECTOR = '.nts-dialog-layer, .nts-modal-layer';

const stack: ScreenLoadingMode[] = [];
let rootEl: HTMLElement | null = null;
let keyListenerBound = false;

function canUseDom(): boolean {
    return typeof document !== 'undefined' && !!document.body;
}

function anyGrayout(): boolean {
    return stack.includes('grayout');
}

function onBusyKeyDown(event: KeyboardEvent): void {
    if (!canUseDom()) {
        return;
    }
    if (document.querySelector(MODAL_LAYER_SELECTOR)) {
        return;
    }
    event.preventDefault();
    event.stopPropagation();
}

function bindBusyKeyboard(active: boolean): void {
    if (typeof document === 'undefined') {
        return;
    }
    if (active && !keyListenerBound) {
        document.addEventListener('keydown', onBusyKeyDown, true);
        keyListenerBound = true;
        return;
    }
    if (!active && keyListenerBound) {
        document.removeEventListener('keydown', onBusyKeyDown, true);
        keyListenerBound = false;
    }
}

function ensureRoot(): HTMLElement | null {
    if (!canUseDom()) {
        return null;
    }
    if (rootEl?.isConnected) {
        return rootEl;
    }
    const existing = document.getElementById(SCREEN_LOADING_ROOT_ID);
    if (existing) {
        rootEl = existing;
        return rootEl;
    }
    const el = document.createElement('div');
    el.id = SCREEN_LOADING_ROOT_ID;
    el.className = `${ROOT_CLASS} blockUI blockOverlay`;
    el.setAttribute('role', 'progressbar');
    el.setAttribute('aria-busy', 'true');
    el.setAttribute('aria-label', 'Loading');
    const spinner = document.createElement('div');
    spinner.className = SPINNER_CLASS;
    spinner.setAttribute('aria-hidden', 'true');
    el.appendChild(spinner);
    document.body.appendChild(el);
    rootEl = el;
    return el;
}

function syncDom(): void {
    if (!canUseDom()) {
        return;
    }
    const active = stack.length > 0;
    bindBusyKeyboard(active);
    document.body.setAttribute('aria-busy', active ? 'true' : 'false');

    if (!active) {
        if (rootEl?.isConnected) {
            rootEl.remove();
        }
        rootEl = null;
        return;
    }

    const el = ensureRoot();
    if (!el) {
        return;
    }
    el.classList.toggle(INVISIBLE_CLASS, !anyGrayout());
    el.hidden = false;
}

function push(mode: ScreenLoadingMode): void {
    stack.push(mode);
    syncDom();
}

function pop(): void {
    if (stack.length === 0) {
        return;
    }
    stack.pop();
    syncDom();
}

/** Overlay + spinner (tÆ°Æ¡ng Ä‘Æ°Æ¡ng `nts.uk.ui.block.grayout`) */
export function showScreenLoading(): void {
    push('grayout');
}

/** Overlay trong suá»‘t, cháº·n pointer (tÆ°Æ¡ng Ä‘Æ°Æ¡ng `block.invisible`) */
export function invisibleScreenLoading(): void {
    push('invisible');
}

/** Giáº£m stack 1; gá»¡ overlay khi count = 0 (tÆ°Æ¡ng Ä‘Æ°Æ¡ng `block.clear`) */
export function hideScreenLoading(): void {
    pop();
}

export const grayout = showScreenLoading;
export const clear = hideScreenLoading;

export const SCREEN_LOADING_TIMEOUT_MS = 15_000;

export async function withScreenLoading<T>(
    work: () => Promise<T>,
    timeoutMs = SCREEN_LOADING_TIMEOUT_MS,
): Promise<T> {
    showScreenLoading();
    let watchdog: ReturnType<typeof setTimeout> | undefined;
    try {
        if (timeoutMs > 0) {
            watchdog = setTimeout(() => {
                if (isScreenLoadingActive()) {
                    console.warn(`[screen-loading] timeout ${timeoutMs}ms â€” clear overlay`);
                    resetScreenLoading();
                }
            }, timeoutMs);
        }
        return await work();
    } finally {
        if (watchdog !== undefined) {
            clearTimeout(watchdog);
        }
        if (isScreenLoadingActive()) {
            hideScreenLoading();
        }
    }
}

export function isScreenLoadingActive(): boolean {
    return stack.length > 0;
}

export function getScreenLoadingCount(): number {
    return stack.length;
}

/** Test / HMR â€” gá»¡ overlay dÃ¹ stack lá»‡ch */
export function resetScreenLoading(): void {
    stack.length = 0;
    syncDom();
}

export function useScreenLoading() {
    return {
        show: showScreenLoading,
        hide: hideScreenLoading,
        grayout: showScreenLoading,
        clear: hideScreenLoading,
        invisible: invisibleScreenLoading,
        withLoading: withScreenLoading,
        isActive: isScreenLoadingActive,
    };
}

export const screenLoading = {
    show: showScreenLoading,
    hide: hideScreenLoading,
    grayout: showScreenLoading,
    clear: hideScreenLoading,
    invisible: invisibleScreenLoading,
    withLoading: withScreenLoading,
    isActive: isScreenLoadingActive,
    count: getScreenLoadingCount,
    reset: resetScreenLoading,
} as const;

export const common_ui_feedback_screen_loading = screenLoading;

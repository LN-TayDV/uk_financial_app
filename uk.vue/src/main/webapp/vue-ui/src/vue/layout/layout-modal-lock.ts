/**
 * Modal è¡¨ç¤ºä¸­ã¯èƒŒé¢ãƒ¬ã‚¤ã‚¢ã‚¦ãƒˆãEå†è¨ˆç®—ã‚’æ­¢ã‚ã‚‹EEk-vue-modal-openEE
 */

let lockCount = 0;

const APP_ROOT_ID = 'app';

const hasBlockingOverlay = (): boolean =>
    document.body.querySelector('.nts-dialog-layer, .nts-modal-layer, .uk-popup-overlay.modal') != null;

/** #app é…ä¸‹ãEæ“ä½œã‚’æ­¢ã‚ã‚‹ â€Einert + uk-vue-modal-open */
function setAppInteractionBlocked(blocked: boolean): void {
    const root = document.documentElement;
    const app = document.getElementById(APP_ROOT_ID);

    if (blocked) {
        root.classList.add('uk-vue-modal-open');
        app?.setAttribute('inert', '');
        app?.setAttribute('aria-hidden', 'true');
        return;
    }

    root.classList.remove('uk-vue-modal-open');
    app?.removeAttribute('inert');
    app?.removeAttribute('aria-hidden');
}

/** èƒŒé¢ãƒ¬ã‚¤ã‚¢ã‚¦ãƒˆå›ºå®Eâ€Erelease ã‚’å¿Ešå‘¼ã¶ */
export function acquireLayoutModalLock(): () => void {
    lockCount += 1;
    setAppInteractionBlocked(true);
    return () => {
        lockCount = Math.max(0, lockCount - 1);
        scheduleReleaseLayoutModalLock();
    };
}

export function scheduleReleaseLayoutModalLock(): void {
    window.setTimeout(() => {
        if (lockCount === 0 && !hasBlockingOverlay()) {
            setAppInteractionBlocked(false);
        }
    }, 0);
}

/** é«˜ã•ã‚¤ãƒ³ãƒ©ã‚¤ãƒ³æ›´æ–° â€EåŒå€¤ãªã‚EDOM è§¦ã‚‰ãªãE¼ˆã‚¸ãƒ£ãƒ³ãƒ—é˜²æ­¢EE*/
export function applyStablePixelHeight(el: HTMLElement, heightPx: number, cache: { last: number }): boolean {
    const h = Math.max(0, Math.floor(heightPx));
    if (cache.last === h) {
        return false;
    }
    cache.last = h;
    const px = `${h}px`;
    el.style.height = px;
    el.style.minHeight = px;
    return true;
}

export function clearStablePixelHeight(el: HTMLElement, cache: { last: number }): void {
    cache.last = -1;
    el.style.height = '';
    el.style.minHeight = '';
}

/** ResizeObserver é€£æ‰“ã‚’ 1 ãƒ•ãƒ¬ãƒ¼ãƒ ã«ã¾ã¨ã‚ã‚‹ */
export function createRafHeightScheduler(run: () => void): () => void {
    let scheduled = false;
    return () => {
        if (scheduled) {
            return;
        }
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            run();
        });
    };
}

/**
 * Modal 陦ｨ遉ｺ荳ｭ縺ｯ閭碁擇繝ｬ繧､繧｢繧ｦ繝医・蜀崎ｨ育ｮ励ｒ豁｢繧√ｋ・・k-vue-modal-open・・
 */

let lockCount = 0;

const APP_ROOT_ID = 'app';

const hasBlockingOverlay = (): boolean =>
    document.body.querySelector('.nts-dialog-layer, .nts-modal-layer, .uk-popup-overlay.modal') != null;

/** #app 驟堺ｸ九・謫堺ｽ懊ｒ豁｢繧√ｋ 窶・inert + uk-vue-modal-open */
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

/** 閭碁擇繝ｬ繧､繧｢繧ｦ繝亥崋螳・窶・release 繧貞ｿ・★蜻ｼ縺ｶ */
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

/** 鬮倥＆繧､繝ｳ繝ｩ繧､繝ｳ譖ｴ譁ｰ 窶・蜷悟､縺ｪ繧・DOM 隗ｦ繧峨↑縺・ｼ医ず繝｣繝ｳ繝鈴亟豁｢・・*/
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

/** ResizeObserver 騾｣謇薙ｒ 1 繝輔Ξ繝ｼ繝縺ｫ縺ｾ縺ｨ繧√ｋ */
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

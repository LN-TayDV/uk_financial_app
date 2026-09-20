import {type ComputedRef, onMounted, onUnmounted, type Ref} from 'vue';
import {
    applyStablePixelHeight,
    clearStablePixelHeight,
    createRafHeightScheduler,
    scheduleReleaseLayoutModalLock,
} from './layout-modal-lock';

/** ?ang hi?n th? modal ? c? ??nh layout ngay sau click */
const isLayoutFrozenForModal = (): boolean =>
    document.documentElement.classList.contains('uk-vue-modal-open') ||
    document.body.querySelector('.nts-dialog-layer, .nts-modal-layer') != null;

/**
 * Chi?u cao ui-contents ? t??ng ???ng base.web ui-contents binding update
 */
export function useContentsAreaHeight(
    elementRef: Ref<any>,
    options?: { enabled?: Ref<boolean> | ComputedRef<boolean>; bottomOffset?: number },
): void {
    const bottomOffset = options?.bottomOffset ?? 0;
    const contentsCache = {last: -1};
    const shellCaches = {
        wrapper: {last: -1},
        masterContent: {last: -1},
    };

    const update = () => {
        if (options?.enabled?.value === false) {
            const el = elementRef.value;
            if (el) {
                clearStablePixelHeight(el, contentsCache);
            }
            return;
        }
        const el = elementRef.value;
        if (!el) return;

        if (el.closest('.demo-shell-preview, .demo-floating-preview')) {
            clearStablePixelHeight(el, contentsCache);
            return;
        }

        // uk-vue-app ? ??ng b? chi?u cao shell v?i viewport r?i gan contents-area
        if (document.documentElement.classList.contains('uk-vue-app')) {
            if (!isLayoutFrozenForModal()) {
                syncUkVueAppShellHeights(shellCaches);
            }
            if (syncUkVueAppContentsHeight(el, contentsCache)) {
                return;
            }
            clearStablePixelHeight(el, contentsCache);
            return;
        }

        // Khi modal hi?n th? c? ??nh chi?u cao ? tranh nh?y do ResizeObserver
        if (isLayoutFrozenForModal()) {
            return;
        }

        const masterContent = el.closest('#master-content') as HTMLElement | null;
        const mb = el.nextElementSibling as HTMLElement | null;
        const footerH = mb ? mb.getBoundingClientRect().height : bottomOffset;

        // Trong master-content kh?p chi?u cao con l?i c?a cha (100vh co th? tran vai px gay scroll)
        if (masterContent) {
            const mcRect = masterContent.getBoundingClientRect();
            const elRect = el.getBoundingClientRect();
            const topInParent = elRect.top - mcRect.top;
            const available = masterContent.clientHeight - topInParent - footerH;
            applyStablePixelHeight(el, available, contentsCache);
            return;
        }

        const top = el.getBoundingClientRect().top;
        const off = mb ? footerH || 20 : 20;
        const h = Math.max(0, window.innerHeight - Math.floor(top + off - 2));
        applyStablePixelHeight(el, h, contentsCache);
    };

    const scheduleUpdate = createRafHeightScheduler(update);

    let ro: ResizeObserver | undefined;
    let modalObserver: MutationObserver | undefined;

    onMounted(() => {
        scheduleUpdate();
        window.addEventListener('resize', scheduleUpdate);
        ro = new ResizeObserver(scheduleUpdate);
        const parent = elementRef.value?.parentElement;
        if (parent) ro.observe(parent);
        const header = document.getElementById('header');
        const fn = document.getElementById('functions-area');
        const masterContent = document.getElementById('master-content');
        if (header) ro.observe(header);
        if (fn) ro.observe(fn);
        if (masterContent) ro.observe(masterContent);

        // Tinh l?i chi?u cao sau khi ?ong modal
        modalObserver = new MutationObserver(() => {
            if (!isLayoutFrozenForModal()) {
                scheduleReleaseLayoutModalLock();
                scheduleUpdate();
            }
        });
        modalObserver.observe(document.body, {childList: true});
        modalObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });
    });

    onUnmounted(() => {
        window.removeEventListener('resize', scheduleUpdate);
        ro?.disconnect();
        modalObserver?.disconnect();
    });
}

/** Co ph?i #contents-area khong */
const isContentsAreaEl = (el: HTMLElement): boolean =>
    el.id === 'contents-area' ||
    el.classList.contains('contents-area') ||
    el.id.startsWith('contents-area');

/** uk-vue-app ? c?n chu?i #app ¨ master-wrapper ¨ master-content theo 100dvh */
const syncUkVueAppShellHeights = (shellCaches: {
    wrapper: { last: number };
    masterContent: { last: number };
}): void => {
    const app = document.getElementById('app');
    const wrapper = document.getElementById('master-wrapper');
    const masterContent = document.getElementById('master-content');
    const header = document.getElementById('header');
    if (!app || !wrapper || !masterContent) {
        return;
    }

    const appH = Math.max(
        app.clientHeight,
        document.documentElement.clientHeight,
        window.innerHeight,
    );
    applyStablePixelHeight(wrapper, appH, shellCaches.wrapper);

    const headerH = header?.offsetHeight ?? 0;
    const mcH = Math.max(0, appH - headerH);
    applyStablePixelHeight(masterContent, mcH, shellCaches.masterContent);
};

/**
 * uk-vue-app ? gan chi?u cao con l?i #master-content cho contents-area
 * (tranh kho?ng tr?ng d??i viewport)
 */
const syncUkVueAppContentsHeight = (el: HTMLElement, cache: { last: number }): boolean => {
    if (!isContentsAreaEl(el)) {
        return false;
    }

    const masterContent = el.closest('#master-content') as HTMLElement | null;
    if (!masterContent) {
        return false;
    }

    const bottomBar = masterContent.querySelector<HTMLElement>(
        '.functions-area-bottom, [id^="functions-area-bottom"]',
    );
    const footerH = bottomBar?.offsetHeight ?? 0;

    const mcRect = masterContent.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const topInParent = elRect.top - mcRect.top;
    const available = masterContent.clientHeight - topInParent - footerH;
    applyStablePixelHeight(el, available, cache);
    return true;
};

/**
 * ƒ‚[ƒ_ƒ‹’¼‘O ? Œ»Ý‚Ì shell / contents ‚‚³‚ð inline ŒÅ’è‚µ‚Ä‚©‚ç uk-vue-modal-open
 * iƒNƒŠƒbƒNŒã‚Ì ResizeObserver ÄŒvŽZ‚Å‰¡‚¸‚êEƒKƒ^‚Â‚«‚ªo‚é‚Ì‚ð–h‚®j
 */
export function flushUkVueAppLayoutHeights(): void {
    if (!document.documentElement.classList.contains('uk-vue-app')) {
        return;
    }

    const shellCaches = {
        wrapper: {last: -1},
        masterContent: {last: -1},
    };
    syncUkVueAppShellHeights(shellCaches);

    const contents = document.getElementById('contents-area');
    if (contents) {
        syncUkVueAppContentsHeight(contents, {last: -1});
    }
}

/** ƒ‚[ƒ_ƒ‹’† ? one-panel ‚Ì padding ‚ðƒNƒŠƒbƒNŽž“_‚ÅŒÅ’èilegacy 80px ã‘‚«‘Îôj */
export function freezeUkVueAppShellPadding(): void {
    if (!document.documentElement.classList.contains('uk-vue-app')) {
        return;
    }

    const contents = document.getElementById('contents-area');
    if (contents) {
        contents.style.setProperty('padding', '0', 'important');
        contents.style.setProperty('scrollbar-gutter', 'stable', 'important');
    }

    const onePanel = document.querySelector<HTMLElement>(
        '#contents-area .one-panel, .contents-area .one-panel, .uk-app-screen-body',
    );
    if (!onePanel) {
        return;
    }

    const pad = getComputedStyle(onePanel).padding;
    if (pad) {
        onePanel.style.setProperty('padding', pad, 'important');
    }
}

export function releaseUkVueAppShellPadding(): void {
    const contents = document.getElementById('contents-area');
    if (contents) {
        contents.style.removeProperty('padding');
        contents.style.removeProperty('scrollbar-gutter');
    }

    const onePanel = document.querySelector<HTMLElement>(
        '#contents-area .one-panel, .contents-area .one-panel, .uk-app-screen-body',
    );
    onePanel?.style.removeProperty('padding');
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_layout_useContentsAreaHeight = {
    useContentsAreaHeight,
} as const;

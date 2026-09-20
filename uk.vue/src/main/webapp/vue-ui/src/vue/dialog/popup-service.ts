/**
 * popup-jquery-ext / ntsPopup ? tri?n khai Vue DOM
 * popup = bam trigger / openPopup(modal:true) = modal gi?a man hinh
 */
import {destroyPopupPanel, hidePopupPanel, mountPopupPanel, showPopupPanel, togglePopupPanel,} from './popup-engine';
import type {PopupOpenOptions, PopupSetting} from './popup-types';
import {acquireLayoutModalLock} from '../layout/layout-modal-lock';
import {viLocale} from '@/locale/vi';

export type {PopupOpenOptions, PopupPosition, PopupSetting} from './popup-types';

function resolveTrigger(panel: HTMLElement, trigger?: PopupSetting['trigger']): PopupSetting['trigger'] {
    if (trigger) return trigger;
    return panel.parentElement?.querySelector<HTMLElement>('.show-popup') ?? '';
}

function buildOptions(panel: HTMLElement, option: PopupSetting = {}): PopupSetting {
    const trigger = resolveTrigger(panel, option.trigger);
    const ofTarget = option.position?.of ?? trigger ?? undefined;
    return {
        ...option,
        trigger,
        position: {
            my: 'left top',
            at: 'left bottom',
            collision: 'flipfit',
            of: ofTarget,
            ...option.position,
        },
    };
}

/** ntsPopup init ? ??t panel g?n trigger */
export function initPopup(panel: HTMLElement, option: PopupSetting = {}): Promise<() => void> {
    const destroy = mountPopupPanel(panel, buildOptions(panel, option));
    return Promise.resolve(destroy);
}

export function showPopup(panel: HTMLElement): Promise<void> {
    showPopupPanel(panel);
    return Promise.resolve();
}

export function hidePopup(panel: HTMLElement): Promise<void> {
    hidePopupPanel(panel);
    return Promise.resolve();
}

export function togglePopup(panel: HTMLElement): Promise<void> {
    togglePopupPanel(panel);
    return Promise.resolve();
}

export function destroyPopup(panel: HTMLElement): Promise<void> {
    destroyPopupPanel(panel);
    return Promise.resolve();
}

let popupHost: HTMLElement | null = null;

function ensureHost(): HTMLElement {
    if (!popupHost) {
        popupHost = document.createElement('div');
        popupHost.id = 'uk-vue-popup-host';
        popupHost.className = 'uk-popup-host';
        document.body.appendChild(popupHost);
    }
    return popupHost;
}

type PopupChrome = {
    panel: HTMLElement;
    closeBtn: HTMLButtonElement | null;
    dismissible: boolean;
};

/** DOM chrome dung chung ? modal & anchored (class CSS ? popup-shim.scss) */
function buildPopupChrome(contentEl: HTMLElement, options: PopupOpenOptions, panelClass: string): PopupChrome {
    const dismissible = options.dismissible !== false;
    const panel = document.createElement('div');
    panel.className = panelClass;
    if (options.width) {
        panel.style.width = `${options.width}px`;
    }
    if (options.height) {
        panel.style.height = `${options.height}px`;
    }

    const showHead = Boolean(options.title) || dismissible;
    let closeBtn: HTMLButtonElement | null = null;

    if (showHead) {
        const head = document.createElement('div');
        head.className = 'uk-popup-title';
        if (options.title) {
            const titleText = document.createElement('span');
            titleText.className = 'uk-popup-title__text';
            titleText.textContent = options.title;
            head.appendChild(titleText);
        } else {
            head.classList.add('uk-popup-title--actions-only');
        }
        if (dismissible) {
            closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'uk-popup-close';
            closeBtn.setAttribute('aria-label', viLocale.common.close);
            closeBtn.innerHTML = '<span class="uk-popup-close__icon" aria-hidden="true">&times;</span>';
            head.appendChild(closeBtn);
        }
        panel.appendChild(head);
    }

    const body = document.createElement('div');
    body.className = 'uk-popup-body';
    body.appendChild(contentEl);
    panel.appendChild(body);

    return {panel, closeBtn, dismissible};
}

function openModalPopup(contentEl: HTMLElement, options: PopupOpenOptions): () => void {
    const host = ensureHost();
    const releaseLayoutLock = acquireLayoutModalLock();
    const overlay = document.createElement('div');
    overlay.className = 'uk-popup-overlay modal';

    const {panel, closeBtn, dismissible} = buildPopupChrome(contentEl, options, 'uk-popup-panel');
    overlay.appendChild(panel);
    host.appendChild(overlay);

    const close = () => {
        overlay.remove();
        releaseLayoutLock();
        options.onClose?.();
    };

    closeBtn?.addEventListener('click', close);
    if (dismissible) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                close();
            }
        });
    }

    return close;
}

/** Hi?n th? g?n trigger ? API g?c c?a popup */
function openAnchoredPopup(contentEl: HTMLElement, options: PopupOpenOptions): () => void {
    const {panel, dismissible} = buildPopupChrome(contentEl, options, 'popup-panel uk-popup-anchored');
    document.body.appendChild(panel);

    const anchor = options.anchor ?? options.position?.of;
    const destroy = mountPopupPanel(panel, {
        trigger: anchor,
        dismissible,
        showOnStart: true,
        position: {
            my: options.position?.my ?? 'left top',
            at: options.position?.at ?? 'left bottom',
            of: anchor,
            collision: options.position?.collision ?? 'flipfit',
        },
    });

    return () => {
        destroy();
        panel.remove();
        options.onClose?.();
    };
}

/**
 * Popup ??ng
 * - modal: true ï¿½Â¨ gi?a man hinh (modal)
 * - modal: false + anchor ï¿½Â¨ bam trigger (t??ng ???ng ntsPopup)
 */
export function openPopup(contentEl: HTMLElement, options: PopupOpenOptions = {}): () => void {
    const anchor = options.anchor ?? options.position?.of;
    if (options.modal === true || !anchor) {
        return openModalPopup(contentEl, options);
    }
    return openAnchoredPopup(contentEl, options);
}

export function closeAllPopups(): void {
    popupHost?.replaceChildren();
    document.querySelectorAll<HTMLElement>('.uk-popup-anchored').forEach((panel) => {
        destroyPopupPanel(panel);
        panel.remove();
    });
}

/** Bề mặt global cong khai */
export const common_ui_dialog_popup_service = {
    closeAllPopups,
    destroyPopup,
    hidePopup,
    initPopup,
    openPopup,
    showPopup,
    togglePopup,
} as const;

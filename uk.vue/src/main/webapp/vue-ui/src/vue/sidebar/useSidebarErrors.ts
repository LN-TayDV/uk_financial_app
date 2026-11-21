/**
 * Memento l?i khi ??i tab ? t??ng ???ng sidebar-jquery-ext
 */
import * as errorsApi from '../errors/error-service';
import type {ErrorViewModelMemento} from '../errors/useErrors';

const errorMementos: Record<number, ErrorViewModelMemento> = {};
let currentTabIndex: number | undefined;

export function stashSidebarTabErrors(tabIndex: number | undefined): void {
    if (tabIndex === undefined) return;
    errorMementos[tabIndex] = errorsApi.stashMemento();
}

export function restoreSidebarTabErrors(tabIndex: number): void {
    if (errorMementos[tabIndex] !== undefined) {
        errorsApi.restoreFrom(errorMementos[tabIndex]);
    }
}

export function setSidebarCurrentTab(index: number, isInit = false): void {
    if (!isInit && currentTabIndex !== undefined) {
        stashSidebarTabErrors(currentTabIndex);
    }
    if (!isInit) {
        restoreSidebarTabErrors(index);
    }
    currentTabIndex = index;
}

/** V? tri thong bao l?i (??n gi?n ? không ph? thuộc jQuery position) */
export function repositionSidebarErrors(headerEl: HTMLElement | null): void {
    window.setTimeout(() => {
        const notifier = document.getElementById('func-notifier-errors');
        if (!notifier || !headerEl) return;
        const rect = headerEl.getBoundingClientRect();
        notifier.classList.add('show-immediately');
        notifier.style.position = 'fixed';
        notifier.style.left = `${rect.left + 145}px`;
        notifier.style.top = `${rect.top + 44}px`;
        notifier.classList.remove('show-immediately');
    }, 10);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_sidebar_useSidebarErrors = {
    repositionSidebarErrors,
    restoreSidebarTabErrors,
    setSidebarCurrentTab,
    stashSidebarTabErrors,
} as const;

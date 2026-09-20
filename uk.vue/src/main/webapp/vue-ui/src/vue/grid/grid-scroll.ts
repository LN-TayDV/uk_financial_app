/** listbox-hiring ? ??ng b? class CSS khi cu?n */
export function refreshHiringListScroll(scrollHost: HTMLElement | null): void {
    if (!scrollHost) return;
    let overflow = scrollHost.scrollHeight > scrollHost.clientHeight + 1;
    if (!overflow) {
        const innerSelectors = [
            '[id$="_displayContainer"].ui-iggrid-scrolldiv',
            '[id$="_scrollContainer"]',
            '.ui-iggrid-scrolldiv',
            'table.ntsListboxHiring.ui-iggrid-table',
        ].join(', ');
        scrollHost.querySelectorAll(innerSelectors).forEach((el) => {
            if (el instanceof HTMLElement && el.scrollHeight > el.clientHeight + 1) {
                overflow = true;
            }
        });
    }
    scrollHost.classList.toggle('list-box-hiring_grid_scrollContainer', overflow);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_grid_gridScroll = {
    refreshHiringListScroll,
} as const;

/**
 * searchbox-jquery-ext setupSearchScroll ? cho Vue grid/tree
 */
export type SearchScrollControlType = 'iggrid' | 'igtreegrid' | 'igtree';

function findScrollContainer(el: HTMLElement): HTMLElement {
    return (
        el.querySelector<HTMLElement>('.ui-iggrid-scrolldiv')
        ?? el.querySelector<HTMLElement>('.ui-igtree-scrollbody')
        ?? el.querySelector<HTMLElement>('.ig-tree-background')
        ?? el
    );
}

function scrollElementIntoView(container: HTMLElement, target: HTMLElement): void {
    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    if (tRect.top < cRect.top) {
        container.scrollTop -= cRect.top - tRect.top + 4;
    } else if (tRect.bottom > cRect.bottom) {
        container.scrollTop += tRect.bottom - cRect.bottom + 4;
    }
}

/** Hi?n th? hang/o ?a ch?n trong vung cu?n */
export function exposeSelectedRow(control: HTMLElement, _virtualization?: boolean): void {
    const selectedCell = control.querySelector<HTMLElement>('.ui-iggrid-selectedcell');
    const selected =
        selectedCell?.closest<HTMLElement>('tr.ui-iggrid-record')
        ?? control.querySelector<HTMLElement>('.cell-selected')
        ?? control.querySelector<HTMLElement>('tr.selected')
        ?? control.querySelector<HTMLElement>('.tree-node-row.ui-state-active')
        ?? control.querySelector<HTMLElement>('.ui-igtree-node.ui-state-active')
        ?? control.querySelector<HTMLElement>('.tree-node.selected');
    if (!selected) return;
    const container = findScrollContainer(control);
    scrollElementIntoView(container, selected);
}

/**
 * T??ng ???ng $.fn.setupSearchScroll ? cu?n theo selectChange / selectionchanged
 */
export function setupSearchScroll(
    control: HTMLElement,
    controlType: string,
    virtualization?: boolean,
): () => void {
    const type = controlType.toLowerCase();
    const handler = () => {
        if (type === 'igtreegrid') {
            const active = control.querySelector<HTMLElement>('.ui-igtreegrid-active');
            active?.scrollIntoView({block: 'nearest'});
            return;
        }
        if (type === 'igtree') {
            const active =
                control.querySelector<HTMLElement>('.tree-node-row.ui-state-active')
                ?? control.querySelector<HTMLElement>('.ui-igtree-node.ui-state-active');
            if (active) scrollElementIntoView(findScrollContainer(control), active);
            return;
        }
        exposeSelectedRow(control, virtualization);
    };

    control.addEventListener('selectChange', handler);
    control.addEventListener('selectionchanged', handler);
    control.addEventListener('selectionChange', handler);

    return () => {
        control.removeEventListener('selectChange', handler);
        control.removeEventListener('selectionchanged', handler);
        control.removeEventListener('selectionChange', handler);
    };
}

export const common_ui_search_search_scroll = {
    exposeSelectedRow,
    setupSearchScroll,
} as const;

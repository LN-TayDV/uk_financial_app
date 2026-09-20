/**
 * TÆ°Æ¡ng Ä‘Æ°Æ¡ng dialog-jquery-ext dialogPositionControl / jQuery UI .dialog draggable
 */
import {ensureSortable} from '../sortable/load-sortable';

/** Hiá»ƒn thá»Eláº§n Ä‘áº§u â€Egiá»¯a viewport (tÆ°Æ¡ng Ä‘Æ°Æ¡ng ntsDialogEx centerUp) */
export function centerDialogElement(dialog: HTMLElement): void {
    dialog.style.position = 'fixed';
    dialog.style.margin = '0';
    dialog.classList.add('nts-dialog-positioned');

    const height = dialog.offsetHeight || dialog.getBoundingClientRect().height;
    const width = dialog.offsetWidth || dialog.getBoundingClientRect().width;
    const top = Math.max(0, (window.innerHeight - height) / 2);
    const left = Math.max(0, (window.innerWidth - width) / 2);

    dialog.style.top = `${top}px`;
    dialog.style.left = `${left}px`;
}

/** Teleport layer â€EjQuery draggable ã¯ position:fixed ã‚’å£Šã™ãŸã‚ native ã®ã¿ */
function isDialogLayerHost(dialog: HTMLElement): boolean {
    return !!dialog.closest('.nts-dialog-layer, .nts-modal-layer');
}

/** KÃ©o báº±ng title bar (hÃ nh vi máº·c Ä‘á»‹nh legacy jQuery UI dialog) */
export async function enableDialogDrag(dialog: HTMLElement): Promise<() => void> {
    if (isDialogLayerHost(dialog)) {
        return attachNativeDialogDrag(dialog);
    }

    await ensureSortable().catch(() => undefined);

    if ($.fn?.draggable) {
        const $dialog = $(dialog);
        if ($dialog.data('draggable')) {
            $dialog.draggable('destroy');
        }

        centerDialogElement(dialog);

        $dialog.draggable({
            handle: '.ui-dialog-titlebar',
            containment: 'window',
            scroll: false,
            drag: (_event: any, ui: any) => {
                if (ui.position.top < 0) {
                    ui.position.top = 0;
                }
            },
        });

        return () => {
            if ($dialog.data('draggable')) {
                $dialog.draggable('destroy');
            }
        };
    }

    return attachNativeDialogDrag(dialog);
}

/** Fallback khi chÆ°a náº¡p jQuery UI */
function attachNativeDialogDrag(dialog: HTMLElement): () => void {
    const titleBar = dialog.querySelector('.ui-dialog-titlebar') as HTMLElement | null;
    if (!titleBar) return () => {
    };

    centerDialogElement(dialog);
    titleBar.style.cursor = 'move';

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origTop = 0;
    let origLeft = 0;

    const onMove = (e: MouseEvent) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        let top = origTop + dy;
        let left = origLeft + dx;
        const h = dialog.offsetHeight;
        const w = dialog.offsetWidth;
        top = Math.max(0, Math.min(top, window.innerHeight - h));
        left = Math.max(0, Math.min(left, window.innerWidth - w));
        dialog.style.top = `${top}px`;
        dialog.style.left = `${left}px`;
    };

    const onUp = () => {
        dragging = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
    };

    const onDown = (e: MouseEvent) => {
        if (e.button !== 0) return;
        e.preventDefault();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = dialog.getBoundingClientRect();
        origTop = rect.top;
        origLeft = rect.left;
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    };

    titleBar.addEventListener('mousedown', onDown);

    return () => {
        titleBar.removeEventListener('mousedown', onDown);
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
    };
}

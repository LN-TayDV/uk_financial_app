/**
 * Dialog PDF preview ? tri?n khai Vue (khong ph? thu?c jQuery UI dialog)
 */
import {createApp, h} from 'vue';
import {viLocale} from '@/locale/vi';
import NtsPdfPreview from '../NtsPdfPreview.vue';

export function openPdfPreviewDialog(fileIds: string[], files: { name: string; url: string }[]): void {
    const overlay = document.createElement('div');
    overlay.className = 'nts-pdf-preview-overlay';

    const panel = document.createElement('div');
    panel.className = 'nts-pdf-preview-dialog-panel';

    const toolbar = document.createElement('div');
    toolbar.className = 'nts-pdf-preview-dialog-footer';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'normal';
    closeBtn.textContent = viLocale.common.close;
    toolbar.appendChild(closeBtn);

    const body = document.createElement('div');
    body.className = 'nts-pdf-preview-dialog-body';
    panel.appendChild(body);
    panel.appendChild(toolbar);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const pdfUrls = files.map((f) => f.url);
    const app = createApp({
        render: () =>
            h(NtsPdfPreview, {
                fileIds,
                files: files.map((f) => ({name: f.name, url: f.url})),
            }),
    });
    app.mount(body);

    const destroy = () => {
        app.unmount();
        overlay.remove();
        pdfUrls.forEach((url) => URL.revokeObjectURL(url));
    };
    closeBtn.addEventListener('click', destroy);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) destroy();
    });
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_fileupload_open_pdf_preview_dialog = {
    openPdfPreviewDialog,
} as const;

/**
 * Thông báo PDF preview — chuỗi hiển thị tiếng Việt
 */
import {viLocale} from '@/locale/vi';

export function formatPdfFileNotFoundMessage(fileIds: string[]): string {
    const ids = fileIds.filter(Boolean).join(', ');
    return viLocale.pdf.fileNotFound(ids);
}

export const common_ui_pdf_preview_messages = {
    formatPdfFileNotFoundMessage,
} as const;

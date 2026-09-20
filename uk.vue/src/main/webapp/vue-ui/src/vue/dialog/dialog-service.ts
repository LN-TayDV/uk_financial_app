/** T?ng service t??ng ???ng dialog-ko-ext (UI do host ho?c component khac cung c?p) */

export type DialogLevel = 'info' | 'caution' | 'error' | 'alert' | 'confirm';

export interface DialogMessage {
    messageId?: string;
    message?: string;
    messageParams?: any[];
}

export interface DialogService {
    info(msg: DialogMessage): Promise<void>;

    /** base.web nts.uk.ui.dialog.caution */
    caution(msg: DialogMessage): Promise<void>;

    error(msg: DialogMessage | unknown): Promise<void>;

    alertError(messageId: string): Promise<void>;

    confirm(msg: DialogMessage): Promise<boolean>;
}

/** Runtime host app inject qua setDialogService */
let dialogService: DialogService | null = null;

export function setDialogService(service: DialogService): void {
    dialogService = service;
}

export function getDialogService(): DialogService {
    if (!dialogService) {
        throw new Error('DialogService is not registered. Call setDialogService() from the host app.');
    }
    return dialogService;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_dialog_dialog_service = {
    getDialogService,
    setDialogService,
} as const;

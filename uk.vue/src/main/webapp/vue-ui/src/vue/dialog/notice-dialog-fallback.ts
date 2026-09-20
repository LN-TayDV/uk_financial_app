/**
 * Dialog lá»—i/cáº£nh bÃ¡o legacy â€” fallback khÃ´ng phá»¥ thuá»™c jQuery UI
 */
export interface NoticeDialogMessage {
    messageId?: string;
    message?: string;
    messageParams?: any[];
}

function resolveText(message: NoticeDialogMessage): string {
    if (message.message) return message.message;
    if (message.messageId) {
        return nts.uk.resource.getMessage(message.messageId, message.messageParams as string[] | undefined);
    }
    return '';
}

/** Dialog lá»—i legacy nts.uk.ui.dialog.error */
export function showLegacyDialogError(message: NoticeDialogMessage): void {
    const legacyDialog = (window as Window & {
        nts?: { uk?: { ui?: { dialog?: { error?: (m: NoticeDialogMessage) => void } } } }
    }).nts
        ?.uk?.ui?.dialog;
    if (legacyDialog?.error) {
        legacyDialog.error(message);
        return;
    }
    window.alert(resolveText(message));
}

/** Dialog cáº£nh bÃ¡o legacy nts.uk.ui.dialog.alert */
export function showLegacyDialogAlert(message: string): void {
    const legacyDialog = (window as Window & {
        nts?: { uk?: { ui?: { dialog?: { alert?: (m: string) => void } } } }
    }).nts
        ?.uk?.ui?.dialog;
    if (legacyDialog?.alert) {
        legacyDialog.alert(message);
        return;
    }
    window.alert(message);
}

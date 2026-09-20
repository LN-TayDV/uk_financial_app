/**
 * Implementation tháº­t cá»§a DialogService cho production uk.fn â€” thay báº£n demo
 * (view/demo/001/a/catalog/bootstrap/dialog-service.ts) chá»‰ dÃ¹ng window.alert/confirm.
 * Gá»i 1 láº§n tá»« ensureCommonSyncBootstrap() â€” singleton toÃ n app, khÃ´ng phá»¥ thuá»™c mÃ n nÃ o.
 */
import {type DialogMessage, type DialogService, setDialogService} from 'nts.uk.vue.web';
import {openScreenServiceDialog} from './screen-dialog-service-state';

let registered = false;

function resolveText(msg: DialogMessage): string {
    if (msg.message) {
        return msg.message;
    }
    if (msg.messageId) {
        try {
            return nts.uk.resource.getMessage(msg.messageId, msg.messageParams as string[] | undefined);
        } catch {
            return msg.messageId;
        }
    }
    return '';
}

const screenDialogService: DialogService = {
    async info(msg) {
        await openScreenServiceDialog('info', resolveText(msg));
    },
    async caution(msg) {
        await openScreenServiceDialog('caution', resolveText(msg));
    },
    async error(msg) {
        const text =
            typeof msg === 'object' && msg !== null && ('message' in msg || 'messageId' in msg) ?
                resolveText(msg as DialogMessage)
            :   String(msg);
        await openScreenServiceDialog('error', text);
    },
    async alertError(messageId) {
        await openScreenServiceDialog('alert', messageId);
    },
    async confirm(msg) {
        return openScreenServiceDialog('confirm', resolveText(msg));
    },
};

/** Idempotent â€” gá»i nhiá»u láº§n (nhiá»u láº§n mount mÃ n) chá»‰ set 1 láº§n */
export function registerScreenDialogService(): void {
    if (registered) {
        return;
    }
    registered = true;
    setDialogService(screenDialogService);
}

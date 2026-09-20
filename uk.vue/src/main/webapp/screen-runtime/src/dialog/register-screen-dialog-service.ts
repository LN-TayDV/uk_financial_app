/**
 * Implementation thật của DialogService cho production uk.fn — thay bản demo
 * (view/demo/001/a/catalog/bootstrap/dialog-service.ts) chỉ dùng window.alert/confirm.
 * Gọi 1 lần từ ensureCommonSyncBootstrap() — singleton toàn app, không phụ thuộc màn nào.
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

/** Idempotent — gọi nhiều lần (nhiều lần mount màn) chỉ set 1 lần */
export function registerScreenDialogService(): void {
    if (registered) {
        return;
    }
    registered = true;
    setDialogService(screenDialogService);
}

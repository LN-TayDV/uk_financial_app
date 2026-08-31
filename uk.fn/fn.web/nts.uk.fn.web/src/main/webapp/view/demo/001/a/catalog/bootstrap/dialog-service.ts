/**
 * For demo DialogService — getDialogService() behavior check
 */
import {type DialogMessage, type DialogService, setDialogService} from 'nts.uk.vue.web';

function resolveText(msg: DialogMessage): string {
    if (msg.message) return msg.message;
    if (msg.messageId) {
        try {
            return nts.uk.resource.getMessage(msg.messageId, msg.messageParams as string[] | undefined);
        } catch {
            return msg.messageId;
        }
    }
    return '';
}

const demoDialogService: DialogService = {
    async info(msg) {
        window.alert(`[info] ${resolveText(msg)}`);
    },
    async caution(msg) {
        window.alert(`[caution] ${resolveText(msg)}`);
    },
    async error(msg) {
        const text =
            typeof msg === 'object' && msg !== null && 'message' in msg
                ? resolveText(msg as DialogMessage)
                : String(msg);
        window.alert(`[error] ${text}`);
    },
    async alertError(messageId) {
        window.alert(`[alertError] ${messageId}`);
    },
    async confirm(msg) {
        return window.confirm(`[confirm] ${resolveText(msg)}`);
    },
};

export function registerDemoDialogService(): void {
    setDialogService(demoDialogService);
}

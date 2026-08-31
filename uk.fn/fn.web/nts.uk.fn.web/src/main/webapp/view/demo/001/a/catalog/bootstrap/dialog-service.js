"use strict";
Object.defineProperty(exports, "__esModule", {value: true});
exports.registerDemoDialogService = void 0;
/**
 * For demo DialogService — getDialogService() behavior check
 */
const nts_uk_vue_web_1 = require("nts.uk.vue.web");

function resolveText(msg) {
    if (msg.message)
        return msg.message;
    if (msg.messageId) {
        try {
            return nts.uk.resource.getMessage(msg.messageId, msg.messageParams);
        } catch {
            return msg.messageId;
        }
    }
    return '';
}

const demoDialogService = {
    async info(msg) {
        window.alert(`[info] ${resolveText(msg)}`);
    },
    async caution(msg) {
        window.alert(`[caution] ${resolveText(msg)}`);
    },
    async error(msg) {
        const text = typeof msg === 'object' && msg !== null && 'message' in msg
            ? resolveText(msg)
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

function registerDemoDialogService() {
    (0, nts_uk_vue_web_1.setDialogService)(demoDialogService);
}

exports.registerDemoDialogService = registerDemoDialogService;

/** MsgB_1 / Msg_3512 â€” nháº­n diá»‡n khÃ³a tá»« Ä‘iá»ƒn thÃ´ng bÃ¡o */
const RESOURCE_MESSAGE_ID = /^Msg([A-Za-z]_)?\d+$/;

export function isResourceMessageId(value: string | undefined | null): boolean {
    if (!value) {
        return false;
    }
    return RESOURCE_MESSAGE_ID.test(value.trim());
}

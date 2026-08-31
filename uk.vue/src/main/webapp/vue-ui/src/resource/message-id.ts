/** MsgB_1 / Msg_3512 — nhận diện khóa từ điển thông báo */
const RESOURCE_MESSAGE_ID = /^Msg([A-Za-z]_)?\d+$/;

export function isResourceMessageId(value: string | undefined | null): boolean {
    if (!value) {
        return false;
    }
    return RESOURCE_MESSAGE_ID.test(value.trim());
}

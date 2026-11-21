/**
 * Nhận diện khóa từ điển thông báo dùng chung.
 *
 * Quy ước hệ thống: `Msg_1` → `Msg_N`, không phân biệt theo màn hình.
 * Biến thể cũ của platform: `MsgB_1` / `Msg_1528`.
 */
const RESOURCE_MESSAGE_ID = /^Msg_?\d+$|^Msg[A-Za-z]_\d+$/;

export function isResourceMessageId(value: string | undefined | null): boolean {
    if (!value) {
        return false;
    }
    return RESOURCE_MESSAGE_ID.test(value.trim());
}
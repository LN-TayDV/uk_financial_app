/**
 * Store thông báo dùng chung cho toàn bộ UK app — cùng mẫu reactive() singleton + hàm mệnh lệnh
 * đã dùng cho screen-dialog-service-state.ts (không có Pinia/Vuex trong repo này, không tự thêm mới).
 * UkNotificationWidget chỉ đọc state này — không tự chứa business rule.
 */
import {reactive} from 'vue';
import type {UkNotification, UkNotificationInput} from './notification.types';

export interface NotificationServiceState {
    notifications: UkNotification[];
}

export const notificationServiceState = reactive<NotificationServiceState>({
    notifications: [],
});

let seq = 0;
function nextId(): string {
    seq += 1;
    return `notif-${Date.now()}-${seq}`;
}

function logicalKey(code: string, key?: string): string {
    return key ? `${code}::${key}` : code;
}

/**
 * Publish một điều kiện nghiệp vụ. Cùng (code + key) → cập nhật notification hiện có tại chỗ
 * (không tạo bản sao mỗi lần render/poll) và tự đưa resolved về false nếu trước đó đã resolved
 * rồi điều kiện lại phát sinh.
 */
export function publishNotification(input: UkNotificationInput): UkNotification {
    const {key, ...rest} = input;
    const wantedKey = logicalKey(input.code, key);
    const existing = notificationServiceState.notifications.find(
        (n) => logicalKey(n.code, n.source.entityId) === wantedKey,
    );
    if (existing) {
        existing.severity = rest.severity;
        existing.title = rest.title;
        existing.message = rest.message;
        existing.source = rest.source;
        existing.actionable = rest.actionable;
        existing.action = rest.action;
        existing.metadata = rest.metadata;
        existing.resolved = false;
        existing.timestamp = Date.now();
        return existing;
    }
    const created: UkNotification = {
        ...rest,
        id: nextId(),
        timestamp: Date.now(),
        read: false,
        resolved: false,
    };
    notificationServiceState.notifications.push(created);
    return created;
}

/** Điều kiện nghiệp vụ đã hết — đánh dấu resolved, không xoá khỏi lịch sử ngay */
export function resolveNotification(code: string, key?: string): void {
    const wantedKey = logicalKey(code, key);
    const target = notificationServiceState.notifications.find(
        (n) => logicalKey(n.code, n.source.entityId) === wantedKey,
    );
    if (target) {
        target.resolved = true;
    }
}

export function markNotificationRead(id: string): void {
    const target = notificationServiceState.notifications.find((n) => n.id === id);
    if (target) {
        target.read = true;
    }
}

export function dismissNotification(id: string): void {
    const idx = notificationServiceState.notifications.findIndex((n) => n.id === id);
    if (idx !== -1) {
        notificationServiceState.notifications.splice(idx, 1);
    }
}

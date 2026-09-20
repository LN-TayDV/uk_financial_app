/**
 * Store thÃ´ng bÃ¡o dÃ¹ng chung cho toÃ n bá»™ UK app â€” cÃ¹ng máº«u reactive() singleton + hÃ m má»‡nh lá»‡nh
 * Ä‘Ã£ dÃ¹ng cho screen-dialog-service-state.ts (khÃ´ng cÃ³ Pinia/Vuex trong repo nÃ y, khÃ´ng tá»± thÃªm má»›i).
 * UkNotificationWidget chá»‰ Ä‘á»c state nÃ y â€” khÃ´ng tá»± chá»©a business rule.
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
 * Publish má»™t Ä‘iá»u kiá»‡n nghiá»‡p vá»¥. CÃ¹ng (code + key) â†’ cáº­p nháº­t notification hiá»‡n cÃ³ táº¡i chá»—
 * (khÃ´ng táº¡o báº£n sao má»—i láº§n render/poll) vÃ  tá»± Ä‘Æ°a resolved vá» false náº¿u trÆ°á»›c Ä‘Ã³ Ä‘Ã£ resolved
 * rá»“i Ä‘iá»u kiá»‡n láº¡i phÃ¡t sinh.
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

/** Äiá»u kiá»‡n nghiá»‡p vá»¥ Ä‘Ã£ háº¿t â€” Ä‘Ã¡nh dáº¥u resolved, khÃ´ng xoÃ¡ khá»i lá»‹ch sá»­ ngay */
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

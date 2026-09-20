/**
 * Model chung cho Global Notification Widget â€” má»i module publish qua cÃ¹ng má»™t shape,
 * khÃ´ng tá»± váº½ badge/banner riÃªng cho cÃ¡c cáº£nh bÃ¡o cross-module.
 */

export type NotificationSeverity = 'CRITICAL' | 'ERROR' | 'WARNING' | 'INFO' | 'SUCCESS';

export interface NotificationSource {
    module: string;
    screen: string;
    rule: string;
    entityId?: string;
}

export interface NotificationAction {
    label: string;
    screenId: string;
}

export interface UkNotification {
    id: string;
    code: string;
    severity: NotificationSeverity;
    title: string;
    message: string;
    source: NotificationSource;
    timestamp: number;
    read: boolean;
    resolved: boolean;
    persistent: boolean;
    actionable: boolean;
    action?: NotificationAction;
    metadata?: Record<string, unknown>;
}

/** Input cho publishNotification â€” id/timestamp/read/resolved do store tá»± quáº£n lÃ½ */
export type UkNotificationInput = Omit<UkNotification, 'id' | 'timestamp' | 'read' | 'resolved'> & {
    /** KhoÃ¡ Ä‘á»‹nh danh logic (vd: bankId, partnerId) â€” ghÃ©p vá»›i `code` Ä‘á»ƒ chá»‘ng trÃ¹ng láº·p má»—i láº§n render */
    key?: string;
};

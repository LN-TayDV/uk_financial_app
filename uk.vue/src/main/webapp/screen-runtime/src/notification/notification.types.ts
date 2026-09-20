/**
 * Model chung cho Global Notification Widget — mọi module publish qua cùng một shape,
 * không tự vẽ badge/banner riêng cho các cảnh báo cross-module.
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

/** Input cho publishNotification — id/timestamp/read/resolved do store tự quản lý */
export type UkNotificationInput = Omit<UkNotification, 'id' | 'timestamp' | 'read' | 'resolved'> & {
    /** Khoá định danh logic (vd: bankId, partnerId) — ghép với `code` để chống trùng lặp mỗi lần render */
    key?: string;
};

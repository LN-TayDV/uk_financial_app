<script lang="ts" setup>
/**
 * Global Notification Widget — cột 2/12 của mọi màn hình (xem ScreenLayout.vue).
 * Chỉ đọc notificationServiceState + gọi navigateToScreenId khi bấm [Xem] — không tự chứa
 * business rule; các module publish điều kiện của mình qua publishNotification().
 */
import {computed} from 'vue';
import {
    dismissNotification,
    markNotificationRead,
    notificationServiceState,
} from '../notification/notification-service-state';
import type {NotificationSeverity, UkNotification} from '../notification/notification.types';
import {navigateToScreenId} from '../url/routing-navigate';

defineOptions({name: 'UkNotificationWidget'});

const SEVERITY_ORDER: Record<NotificationSeverity, number> = {
    CRITICAL: 0,
    ERROR: 1,
    WARNING: 2,
    INFO: 3,
    SUCCESS: 4,
};

const visibleNotifications = computed<UkNotification[]>(() =>
    notificationServiceState.notifications
        .filter((n) => !n.resolved)
        .slice()
        .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || b.timestamp - a.timestamp),
);

const unreadCount = computed(() => visibleNotifications.value.filter((n) => !n.read).length);

function onView(n: UkNotification): void {
    markNotificationRead(n.id);
    if (n.action) {
        navigateToScreenId(n.action.screenId);
    }
}

function onDismiss(n: UkNotification): void {
    dismissNotification(n.id);
}
</script>

<template>
    <widget class="uk-notification-widget" title="Thông báo">
        <template #title>
            <div class="uk-notification-widget__title">
                <span>Thông báo</span>
                <span v-if="unreadCount > 0" class="uk-notification-widget__count">{{ unreadCount }}</span>
            </div>
        </template>

        <div v-if="visibleNotifications.length === 0" class="uk-notification-widget__empty">
            Không có thông báo cần xử lý.
        </div>

        <ul v-else class="uk-notification-widget__list">
            <li
                v-for="n in visibleNotifications"
                :key="n.id"
                class="uk-notification-widget__item"
                :class="[
                    `uk-notification-widget__item--${n.severity.toLowerCase()}`,
                    {'uk-notification-widget__item--unread': !n.read},
                ]"
            >
                <div class="uk-notification-widget__item-head">
                    <span class="uk-notification-widget__dot" aria-hidden="true"/>
                    <span class="uk-notification-widget__item-title">{{ n.title }}</span>
                </div>
                <p class="uk-notification-widget__item-message">{{ n.message }}</p>
                <div class="uk-notification-widget__item-actions">
                    <button
                        v-if="n.actionable && n.action"
                        type="button"
                        class="uk-notification-widget__link"
                        @click="onView(n)"
                    >Xem</button>
                    <button
                        v-if="!n.persistent"
                        type="button"
                        class="uk-notification-widget__link uk-notification-widget__link--muted"
                        @click="onDismiss(n)"
                    >Bỏ qua</button>
                </div>
            </li>
        </ul>
    </widget>
</template>

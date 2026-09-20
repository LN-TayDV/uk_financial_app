<script lang="ts" setup>
/**
 * Global Notification Widget â€” cá»™t 2/12 cá»§a má»i mÃ n hÃ¬nh (xem ScreenLayout.vue).
 * DÃ¹ng Ä‘Ãºng component Widget cÃ³ sáºµn (nts.uk.vue.web) â€” má»—i notification lÃ  Má»˜T <widget> riÃªng
 * (100 thÃ´ng bÃ¡o â†’ 100 widget xáº¿p chá»“ng), khÃ´ng gá»™p chung vÃ o 1 widget + list ná»™i bá»™.
 * Chá»‰ Ä‘á»c notificationServiceState + gá»i navigateToScreenId khi báº¥m [Xem] â€” khÃ´ng tá»± chá»©a
 * business rule; cÃ¡c module publish Ä‘iá»u kiá»‡n cá»§a mÃ¬nh qua publishNotification().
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
    <div class="uk-notification-widget">
        <h3 class="uk-notification-widget__heading">
            ThÃ´ng bÃ¡o
            <span v-if="unreadCount > 0" class="uk-notification-widget__count">{{ unreadCount }}</span>
        </h3>

        <widget v-if="visibleNotifications.length === 0" title="ThÃ´ng bÃ¡o">
            <widget-content fixed>
                <p class="uk-notification-widget__empty">KhÃ´ng cÃ³ thÃ´ng bÃ¡o cáº§n xá»­ lÃ½.</p>
            </widget-content>
        </widget>

        <widget
            v-for="n in visibleNotifications"
            :key="n.id"
            :class="[
                `uk-notification-widget__item--${n.severity.toLowerCase()}`,
                {'uk-notification-widget__item--unread': !n.read},
            ]"
            :title="n.title"
        >
            <widget-content fixed>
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
                    >Bá» qua</button>
                </div>
            </widget-content>
        </widget>
    </div>
</template>

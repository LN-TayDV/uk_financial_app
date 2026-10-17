<template>
    <screen-template>
        <div class="home">
            <!-- Header -->
            <header class="home-header">
                <h1 class="home-title">{{ t('HOM001_1') }}</h1>
                <p class="home-subtitle">{{ t('HOM001_2') }}</p>
            </header>

            <!-- Metrics Cards -->
            <section aria-label="Financial KPIs" aria-live="polite" class="kpi-strip" role="region">
                <div
                    v-for="kpi in kpiMetrics"
                    :key="kpi.id"
                    :class="['kpi-card', `kpi-card--${getCardVariant(kpi.id)}`]"
                >
                    <div class="kpi-content">
                        <p class="kpi-label">{{ t(kpi.labelKey) }}</p>
                        <p :class="['kpi-value', kpi.valueClass || '']">{{ kpi.value }}</p>
                        <p v-if="kpi.footerKey" class="kpi-trend kpi-trend--positive">{{ t(kpi.footerKey) }}</p>
                    </div>
                    <div :class="getKpiIconClass(kpi.id)" class="kpi-icon">
                        <svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round" stroke-linejoin="round"
                                  stroke-width="2"/>
                        </svg>
                    </div>
                </div>
            </section>

            <!-- Alerts Section -->
            <section class="alerts-section">
                <h2 class="section-title">{{ t('HOM001_61') }}</h2>
                <div class="alerts-list">
                    <div v-for="alert in alerts" :key="alert.id" :class="['alert', `alert--${alert.type}`]">
                        <div class="alert-icon">
                            <svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path v-if="alert.type === 'warning'"
                                      d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                      stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                                <path v-else-if="alert.type === 'success'"
                                      d="M9 12l2 2 4-4M7 8h14M7 16h14"
                                      stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                                <path v-else
                                      d="M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496"
                                      stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="alert-content">
                            <p class="alert-title">{{ t(alert.titleKey) }}</p>
                            <p class="alert-message">{{ t(alert.messageKey) }}</p>
                            <div v-if="alert.sourceKey" class="alert-source">
                                {{ t(alert.sourceKey) }}
                            </div>
                            <div class="alert-actions">
                                <button
                                    v-for="(action, idx) in alert.actions"
                                    :key="idx"
                                    :class="['btn', `btn--${action.variant}`, 'btn--sm']"
                                    @click="action.nav ? navigateTo(action.nav) : () => dismissAlert(alert.id)"
                                >{{ t(action.labelKey) }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Quick Actions -->
            <section class="quick-actions">
                <h2 class="section-title">{{ t('HOM001_108') }}</h2>
                <div class="actions-grid">
                    <article
                        v-for="action in quickActions"
                        :key="action.id"
                        :class="['action-card', `action-card--${action.buttonVariant}`]"
                    >
                        <div class="action-header">
                            <div :class="`action-icon--${action.buttonVariant}`" class="action-icon">
                                <span class="action-emoji">{{ action.icon }}</span>
                            </div>
                            <div>
                                <p class="action-title">{{ t(action.titleKey) }}</p>
                                <p class="action-desc">{{ t(action.descKey) }}</p>
                            </div>
                        </div>
                        <div class="action-footer">
                            <button
                                :class="['btn', `btn--${action.buttonVariant}`, 'btn--block']"
                                @click="navigateTo(action.navPath)"
                            >{{ t(action.buttonLabelKey) }}
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            <!-- Recent Activity -->
            <section class="recent-activity">
                <div class="section-header">
                    <h2 class="section-title">{{ t('HOM001_117') }}</h2>
                    <button class="btn btn--outline btn--sm">{{ t('HOM001_118') }}</button>
                </div>
                <div class="activity-list">
                    <article v-for="activity in recentActivities" :key="activity.id" class="activity-item">
                        <div :class="`activity-time--${getTimeColorClass(activity.icon)}`" class="activity-time">
                            {{ activity.time }}
                        </div>
                        <div class="activity-content">
                            <p class="activity-title">{{ t(activity.titleKey) }}</p>
                            <p class="activity-desc">{{ t(activity.descKey) }}</p>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {alerts, dismissAlert, kpiMetrics, loadData, quickActions, recentActivities, t} from './hom001.vm'
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'

const router = useRouter()

function navigateTo(path: string) {
    router.push(path)
}

function getCardVariant(id: string): string {
    const variants: Record<string, string> = {
        '1': 'primary',
        '2': 'success',
        '3': 'warning',
        '4': 'info'
    }
    return variants[id] || 'primary'
}

function getKpiIconClass(id: string): string {
    const classes: Record<string, string> = {
        '1': 'kpi-icon--info',
        '2': 'kpi-icon--success',
        '3': 'kpi-icon--warning',
        '4': 'kpi-icon--primary'
    }
    return classes[id] || 'kpi-icon--primary'
}

// Map activity emoji to time color class
function getTimeColorClass(icon: string): string {
    const map: Record<string, string> = {
        '📊': 'primary',
        '📈': 'success',
        '⚠': 'warning'
    }
    return map[icon] || 'primary'
}

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./hom001.style.css"></style>

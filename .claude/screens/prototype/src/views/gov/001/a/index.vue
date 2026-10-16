<template>
    <screen-template :title="t('GOV001_1')" screen-id="GOV001A">
        <div class="gov001">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('GOV001_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onExport">{{ t('GOV001_9') }}</button>
                        <button class="btn btn--primary" @click="() => showLockModal = true">{{
                                t('GOV001_2')
                            }}
                        </button>
                    </div>
                </header>

                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">Tổng kỳ</div>
                        <div class="kpi-card__value">{{ periods.length }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">Đã chốt</div>
                        <div class="kpi-card__value">{{ periods.filter(p => p.locked).length }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">Chưa chốt</div>
                        <div class="kpi-card__value">{{ periods.filter(p => !p.locked).length }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">Đã chứng thực</div>
                        <div class="kpi-card__value">{{ periods.filter(p => p.certified).length }}</div>
                    </div>
                </div>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('GOV001_10') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>Kỳ</th>
                                <th>{{ t('GOV001_11') }}</th>
                                <th>{{ t('GOV001_12') }}</th>
                                <th>{{ t('GOV001_13') }}</th>
                                <th>Trạng thái</th>
                                <th>{{ t('GOV001_30') }}</th>
                                <th>Hành động</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="p in periods" :key="p.id">
                                <td><strong>{{ p.periodName }}</strong></td>
                                <td class="num">{{ p.txCount }}</td>
                                <td class="num">{{ p.adjCount }}</td>
                                <td>{{ p.lastUpdated }}</td>
                                <td>
                                        <span :class="p.locked ? 'badge--ok' : 'badge--warning'" class="badge">
                                            {{
                                                p.locked ? t('GOV001_4').replace('{period}', p.periodName) : t('GOV001_5')
                                            }}
                                        </span>
                                </td>
                                <td>
                                    <span v-if="p.certified" class="badge badge--cert">CERT</span>
                                    <span v-else>—</span>
                                </td>
                                <td>
                                    <button v-if="!p.locked" class="btn btn--success btn--sm"
                                            @click="onLockPeriod(p.id)">{{ t('GOV001_7') }}
                                    </button>
                                    <button v-else class="btn btn--danger btn--sm" @click="onUnlockPeriod(p.id)">
                                        {{ t('GOV001_8') }}
                                    </button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showLockModal" class="modal-overlay" @click.self="showLockModal = false">
                <div class="modal">
                    <h3 class="modal__title">{{ t('GOV001_2') }}</h3>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('GOV001_14') }}</label>
                            <select v-model="selectedPeriod" class="form-input">
                                <option v-for="p in periods.filter(x => !x.locked)" :key="p.id" :value="p.id">
                                    {{ p.periodName }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div class="modal__actions">
                        <button class="btn btn--outline" @click="showLockModal = false">{{
                                t('GOV001_CANCEL')
                            }}
                        </button>
                        <button class="btn btn--primary" @click="confirmLock">{{ t('GOV001_15') }}</button>
                    </div>
                </div>
            </div>

            <div v-if="showUnlockModal" class="modal-overlay" @click.self="showUnlockModal = false">
                <div class="modal">
                    <h3 class="modal__title">{{ t('GOV001_17') }}</h3>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('GOV001_18') }}</label>
                            <textarea v-model="unlockReason" class="form-input" rows="3"></textarea>
                        </div>
                    </div>
                    <div class="modal__actions">
                        <button class="btn btn--outline" @click="showUnlockModal = false">{{
                                t('GOV001_CANCEL')
                            }}
                        </button>
                        <button class="btn btn--danger" @click="confirmUnlock">{{ t('GOV001_6') }}</button>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    confirmLock,
    confirmUnlock,
    loadData,
    onExport,
    onLockPeriod,
    onUnlockPeriod,
    periods,
    selectedPeriod,
    showLockModal,
    showToast,
    showUnlockModal,
    t,
    toastMessage,
    toastType,
    unlockReason
} from './gov001.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./gov001.style.css"></style>

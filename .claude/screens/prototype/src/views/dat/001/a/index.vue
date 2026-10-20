<template>
    <screen-template :title="t('DAT001_3')" screen-id="DAT001A">
        <div class="dat001">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: Kỳ / Dải + TT133 + CERT + Tabs + Actions ===== -->
            <header class="z-cmd">
                <div class="period-group">
                    <label class="period-label">{{ t('DAT001_1') }}</label>
                    <select v-model="selectedPeriod.id" class="period-select" @change="onPeriodChange">
                        <option v-for="p in periods" :key="p.id" :value="p.id">
                            {{ p.label }}<span v-if="p.isCurrent"> · {{ t('DAT001_18') }}</span>
                        </option>
                    </select>
                    <span class="period-range">{{ t('DAT001_2') }}</span>
                </div>

                <div class="std-cert">
                    <span class="std-label">TT133</span>
                    <span class="cert-badge" :class="certClass">{{ getCertLabel(certificationStatus) }}</span>
                </div>

                <div class="tab-strip">
                    <button
                        class="tab"
                        :class="{ 'tab--active': activeTab === 'current' }"
                        @click="setTab('current')"
                    >
                        {{ t('DAT001_18') }}
                    </button>
                    <button
                        class="tab"
                        :class="{ 'tab--active': activeTab === 'history' }"
                        @click="setTab('history')"
                    >
                        {{ t('DAT001_8') }}
                    </button>
                </div>

                <div class="cmd-actions">
                    <button class="cmd-btn" @click="goToBCTC">{{ t('DAT001_3').split('×')[0].trim() }}</button>
                    <button class="cmd-btn" @click="goToNH">NH</button>
                    <button class="cmd-btn" @click="goToARAP">AR/AP</button>
                    <button class="cmd-btn" @click="goToDrivers">Drivers</button>



                    <button class="cmd-btn cmd-btn--primary" @click="loadHistory">{{ t('DAT001_11') }}</button>
                    <button class="cmd-btn cmd-btn--primary" @click="certifyPeriod">{{ t('DAT001_13') }}</button>
                    <button class="cmd-btn cmd-btn--outline" @click="downloadTemplate">{{ t('DAT001_14') }}</button>
                </div>
            </header>

            <!-- ===== Z-SUB: KPI strip ===== -->
            <section class="z-sub">
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">Sẵn sàng</div>
                        <div class="kpi-card__value">{{ overallReadyPct }}%</div>
                        <div class="kpi-card__sub">{{ selectedPeriod.coverage }} / 8 pack Đủ</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">Lịch sử BCTC</div>
                        <div class="kpi-card__value">18/20</div>
                        <div class="kpi-card__sub">quý</div>
                    </div>
                    <div class="kpi-card kpi-card--alert">
                        <div class="kpi-card__label">Lỗ kỳ</div>
                        <div class="kpi-card__value kpi-card__value--danger">2</div>
                        <div class="kpi-card__sub">kỳ thiếu</div>
                    </div>
                </div>
            </section>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-spinner"></div>
                <span>{{ t('DAT001_16') }}</span>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('DAT001_16') }}
                <button class="cmd-btn cmd-btn--outline" @click="loadData">Thử lại</button>
            </div>
            <div v-if="screenState === 'MISSING_PERIOD'" class="state-missing">
                <span class="missing-icon">⚠</span>
                <span>Thiếu ≥1 kỳ trong dải — <a @click="goToHistoryImport" class="missing-link">nạp lịch sử (DATA-06)</a></span>
            </div>

            <!-- ===== Z-WORK ===== -->
            <section v-if="screenState === 'LOADED' || screenState === 'HISTORY'" class="z-work">

                <!-- Tab: Kỳ hiện tại (Ma trận) -->
                <div v-if="activeTab === 'current'" class="work-pane">
                    <div class="work-split">
                        <!-- Left: Ma trận Pack × Nguồn -->
                        <div class="matrix-pane">
                            <div class="pane-header">
                                <h3 class="pane-title">{{ t('DAT001_3') }} — {{ selectedPeriod.label }}</h3>
                                <button class="pane-btn" @click="refreshMatrix">{{ t('DAT001_9') }}</button>
                            </div>
                            <div class="pane-body">
                                <table class="matrix-table">
                                    <thead>
                                        <tr>
                                            <th class="pack-col">Pack</th>
                                            <th v-for="src in sources" :key="src.id" class="source-col">{{ src.name }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in matrixRows" :key="row.packId" class="matrix-row">
                                            <td class="pack-cell">
                                                <span class="pack-name">{{ row.packName }}</span>
                                                <span class="pack-status" :class="packStatusClass(row.overallStatus)">
                                                    {{ getPackStatusLabel(row.overallStatus) }}
                                                </span>
                                            </td>
                                            <td
                                                v-for="cell in row.cells"
                                                :key="cell.sourceId"
                                                class="cell"
                                                @click="cell.deepLink ? openSourceLink(cell.deepLink) : null"
                                                :class="[ 'cell--' + cell.status.toLowerCase(), cell.deepLink ? 'cell--clickable' : '' ]"
                                            >
                                                <span class="cell-badge">{{ cell.coveragePct }}%</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div class="cell-legend">
                                    <span class="legend-item"><span class="legend-dot legend--ok"></span> Đủ</span>
                                    <span class="legend-item"><span class="legend-dot legend--stale"></span> Lỗi thời</span>
                                    <span class="legend-item"><span class="legend-dot legend--missing"></span> Thiếu</span>
                                    <span class="legend-item"><span class="legend-dot legend--error"></span> Lỗi</span>
                                </div>
                            </div>
                        </div>

                        <!-- Right: Việc cần làm -->
                        <div class="todo-pane">
                            <div class="pane-header">
                                <h3 class="pane-title">{{ t('DAT001_5') }}</h3>
                                <button class="pane-btn" @click="goToBCTC">{{ t('DAT001_10') }}</button>
                            </div>
                            <div class="pane-body">
                                <ul class="todo-list">
                                    <li
                                        v-for="(todo, idx) in todoItems"
                                        :key="idx"
                                        class="todo-item"
                                        :class="todoItemClass(todo.priority)"
                                    >
                                        <span class="todo-priority" :class="todoPriorityClass(todo.priority)"></span>
                                        <span class="todo-text">{{ todo.action }}</span>
                                        <a v-if="todo.deepLink" @click="openSourceLink(todo.deepLink)" class="todo-link">→</a>
                                    </li>
                                </ul>
                                <div v-if="todoItems.length === 0" class="empty-todo">
                                    Không có việc cần làm.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tab: Lịch sử đa kỳ -->
                <div v-if="activeTab === 'history'" class="work-pane">
                    <div class="pane-header">
                        <h3 class="pane-title">{{ t('DAT001_8') }}</h3>
                        <button class="pane-btn" @click="loadData">{{ t('DAT001_9') }}</button>
                    </div>
                    <div class="pane-body">
                        <table class="history-table">
                            <thead>
                                <tr>
                                    <th>Kỳ</th>
                                    <th class="cell-center">BCTC</th>
                                    <th class="cell-center">AR/AP</th>
                                    <th class="cell-center">NH</th>
                                    <th class="cell-right">% Đủ</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in historyItems" :key="item.periodId" class="history-row">
                                    <td>{{ item.periodId }}</td>
                                    <td class="cell-center"><span :class="boolBadgeClass(item.bctc)">{{ item.bctc ? '✓' : '✗' }}</span></td>
                                    <td class="cell-center"><span :class="boolBadgeClass(item.arAp)">{{ item.arAp ? '✓' : '✗' }}</span></td>
                                    <td class="cell-center"><span :class="boolBadgeClass(item.nh)">{{ item.nh ? '✓' : '✗' }}</span></td>
                                    <td class="cell-right">{{ item.pctReady }}%</td>
                                </tr>
                            </tbody>
                        </table>
                        <div v-if="historyItems.some(h => h.pctReady < 100)" class="missing-banner">
                            ⚠ Thiếu ≥1 kỳ trong dải — <a @click="goToHistoryImport" class="banner-link">xem chi tiết (DATA-06)</a>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './dat001.style.css'
import {
    activeTab,
    certificationStatus,
    downloadTemplate,
    errorMessage,
    getCellStatusLabel,
    getCertLabel,
    getPackStatusLabel,
    historyItems,
    loadData,
    loadHistory,
    matrixRows,
    overallReadyPct,
    periods,
    refreshMatrix,
    screenState,
    selectPeriod,
    selectedPeriod,
    setTab,
    setError,
    setMissingPeriod,
    sources,
    todoItems,
    t,
} from './dat001.vm'

// Local UI state
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')
const router = useRouter()

// Pack status CSS class helper
const packStatusClass = (status: string) => `pack-status--${status.toLowerCase()}`

// Period change handler — find matching period and select it
function onPeriodChange(event: Event) {
    const target = event.target as HTMLSelectElement
    const p = periods.value.find(period => period.id === target.value)
    if (p) selectPeriod(p)
}

// Navigation actions
function goToBCTC() {
    router.push('/view/dat/002/a')
}

function goToNH() {
    router.push('/view/dat/003/a')
}

function goToARAP() {
    router.push('/view/dat/004/a')
}

function goToDrivers() {
    router.push('/view/dat/005/a')
}

function goToHistoryImport() {
    router.push('/view/dat/006/a')
}


function openSourceLink(deepLink: string) {
    router.push(deepLink)
}

function certifyPeriod() {
    if (certificationStatus.value === 'CERTIFIED') {
        showLocalToast('Kỳ đã được chốt số.', 'error')
        return
    }
    const hasError = matrixRows.value.some(row => row.overallStatus === 'ERROR')
    if (hasError) {
        showLocalToast('Không thể chốt: có ô Lỗi bắt buộc. Vui lòng sửa trước.', 'error')
        return
    }
    import('./dat001.vm').then(vm => {
        vm.publishDraft()
        showLocalToast('Đã publish nháp tổng hợp.', 'success')
    })
}

function showLocalToast(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// Boolean badge class for history table
function boolBadgeClass(val: boolean): string {
    return val ? 'bool--ok' : 'bool--missing'
}

// Todo item priority class
function todoItemClass(priority: 'HIGH' | 'MEDIUM' | 'LOW'): string {
    return `todo-item--${priority.toLowerCase()}`
}

function todoPriorityClass(priority: 'HIGH' | 'MEDIUM' | 'LOW'): string {
    return `todo-priority--${priority.toLowerCase()}`
}

// Cert badge class
function certClass(): string {
    return certificationStatus.value === 'CERTIFIED' ? 'cert-badge--certified' : 'cert-badge--draft'
}

// Expose
defineExpose({
    activeTab,
    certificationStatus,
    overallReadyPct,
    selectedPeriod,
    periods,
    sources,
    matrixRows,
    historyItems,
    todoItems,
    screenState,
    loadData,
    refreshMatrix,
    loadHistory,
    setTab,
    setError,
    setMissingPeriod,
    getCellStatusLabel,
    getPackStatusLabel,
    getCertLabel,
    packStatusClass,
    boolBadgeClass,
    todoItemClass,
    todoPriorityClass,
    certClass,
    goToBCTC,
    goToNH,
    goToARAP,
    goToDrivers,
    goToHistoryImport,
    certifyPeriod,
    showToast,
    toastMessage,
    toastType,
    t,
})
</script>

<style scoped src="./dat001.style.css"></style>
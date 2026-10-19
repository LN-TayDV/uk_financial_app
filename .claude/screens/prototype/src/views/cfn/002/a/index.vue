<template>
    <screen-template :title="t('CFN002_1')" screen-id="CFN002A">
        <div class="cfn002">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- Z-CMD: Analysis tabs + Period bar + Actions -->
            <header class="z-cmd">
                <div class="analysis-tabs">
                    <button
                        class="z-cmd__tab"
                        :class="{ 'z-cmd__tab--active': activeTab === 'zscore' }"
                        @click="activeTab = 'zscore'"
                    >
                        {{ t('CFN002_2') }}
                    </button>
                    <button
                        class="z-cmd__tab"
                        :class="{ 'z-cmd__tab--active': activeTab === 'covenant' }"
                        @click="activeTab = 'covenant'"
                    >
                        {{ t('CFN002_3') }}
                    </button>
                </div>

                <div class="period-bar">
                    <select v-model="periodRange" class="z-cmd__select" @change="reloadData">
                        <option value="12">{{ t('CFN002_5') }}</option>
                        <option value="8">{{ t('CFN002_6') }}</option>
                        <option value="4">{{ t('CFN002_7') }}</option>
                    </select>
                    <span class="period-bar__label">{{ t('CFN002_4') }}</span>
                </div>

                <div class="z-cmd__actions">
                    <select v-model="weightSet" class="z-cmd__select">
                        <option value="original">{{ t('CFN002_28') }}</option>
                        <option value="vn">{{ t('CFN002_29') }}</option>
                        <option value="public">{{ t('CFN002_28') }}</option>
                    </select>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="exportExcel">{{ t('CFN002_8') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="explainZ">{{ t('CFN002_9') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="goTsHub">{{ t('CFN002_10') }}</button>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="goSettings">{{ t('CFN002_11') }}</button>
                </div>
            </header>

            <!-- Z-SUB: Gauge Z + Zone label -->
            <section class="z-sub">
                <div class="gauge-card">
                    <div class="gauge-display">
                        <div class="gauge-value">{{ fmtNum(currentZScore) }}</div>
                        <div class="gauge-label">{{ t('CFN002_2') }}</div>
                    </div>
                    <div class="gauge-bar">
                        <div class="gauge-band gauge-band--safe"></div>
                        <div class="gauge-band gauge-band--grey"></div>
                        <div class="gauge-band gauge-band--danger"></div>
                        <div class="gauge-pointer" :style="{ left: gaugePointerLeft }"></div>
                        <div class="gauge-scale">
                            <span>DISTRESS (0)</span>
                            <span>GREY (1.81)</span>
                            <span>SAFE (2.99)</span>
                        </div>
                    </div>
                    <div class="zone-label">
                        {{ zoneText }} · {{ currentZScore >= 2.99 ? t('CFN002_14') : currentZScore >= 1.81 ? t('CFN002_15') : t('CFN002_16') }}
                    </div>
                </div>
            </section>

            <!-- Loading / Error / Empty states -->
            <div v-if="screenState === 'LOADING'" class="loading-state">
                <div class="loading-spinner"></div>
                <span>{{ t('CFN002_39') }}</span>
            </div>
            <div v-if="screenState === 'ERROR'" class="error-state">
                {{ t('CFN002_41') }}
                <button class="z-cmd__btn z-cmd__btn--secondary" @click="reloadData">{{ t('CFN002_42') }}</button>
            </div>
            <div v-if="screenState === 'EMPTY'" class="empty-state">
                {{ t('CFN002_40') }}
            </div>

            <!-- Z-WORK: Tab content -->
            <section v-if="screenState === 'LOADED'" class="z-work">

                <!-- Tab 1: Z-Score Analysis -->
                <div v-if="activeTab === 'zscore'" class="tab-content">
                    <div class="weighting-row">
                        <label class="weighting-label">{{ t('CFN002_27') }}:</label>
                        <select v-model="weightSet" class="weighting-select">
                            <option value="original">{{ t('CFN002_28') }}</option>
                            <option value="vn">{{ t('CFN002_29') }}</option>
                        </select>
                    </div>

                    <!-- Z-Score Table -->
                    <div class="table-card">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('CFN002_17') }}</th>
                                    <th class="cell-right">{{ t('CFN002_12') }}</th>
                                    <th class="cell-right">X1</th>
                                    <th class="cell-right">X2</th>
                                    <th class="cell-right">X3</th>
                                    <th class="cell-right">X4</th>
                                    <th class="cell-right">X5</th>
                                    <th class="cell-center">Vùng</th>
                                    <th class="cell-center">CERT</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="row in zScoreHistory"
                                    :key="row.period"
                                    @click="selectPeriod(row.period)"
                                    class="row--clickable"
                                >
                                    <td>{{ row.period }}</td>
                                    <td class="cell-right" :class="zoneClass(row.zScore)">{{ fmtNum(row.zScore) }}</td>
                                    <td class="cell-right">{{ fmtNum(row.x1, 3) }}</td>
                                    <td class="cell-right">{{ fmtNum(row.x2, 3) }}</td>
                                    <td class="cell-right">{{ fmtNum(row.x3, 3) }}</td>
                                    <td class="cell-right">{{ fmtNum(row.x4, 2) }}</td>
                                    <td class="cell-right">{{ fmtNum(row.x5, 2) }}</td>
                                    <td class="cell-center">
                                        <span :class="[ 'zone-badge', zoneBadgeClass(row.zScore) ]">
                                            {{ zoneShortText(row.zScore) }}
                                        </span>
                                    </td>
                                    <td class="cell-center">
                                        <span class="cert-badge cert-badge--ok">[●]</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="zone-legend">
                            <span>Vùng: </span>
                            <span class="legend-item legend--safe">SAFE &gt; 2.99</span>
                            <span class="legend-item legend--grey">GREY 1.81–2.99</span>
                            <span class="legend-item legend--danger">DISTRESS &lt; 1.81</span>
                        </div>
                    </div>

                    <!-- Z-Score Chart with zone bands -->
                    <div class="chart-card">
                        <div class="chart-card__header">
                            <h3 class="chart-card__title">{{ t('CFN002_36') }}</h3>
                        </div>
                        <div class="chart-card__body">
                            <div class="z-score-chart">
                                <svg class="z-chart" viewBox="0 0 600 250">
                                    <!-- Zone bands -->
                                    <rect x="40" y="40" width="520" height="60" fill="#fef2f2" opacity="0.3" />
                                    <rect x="40" y="100" width="520" height="60" fill="#fffbeb" opacity="0.3" />
                                    <rect x="40" y="160" width="520" height="50" fill="#f0fdf4" opacity="0.3" />
                                    <!-- Zone labels -->
                                    <text x="60" y="65" font-size="11" fill="#991b1b">DISTRESS &lt; 1.81</text>
                                    <text x="60" y="125" font-size="11" fill="#92400e">GREY 1.81–2.99</text>
                                    <text x="60" y="200" font-size="11" fill="#166534">SAFE &gt; 2.99</text>
                                    <!-- Z-score line -->
                                    <polyline
                                        points="60,180 140,170 220,160 300,150 380,140 460,130 540,125"
                                        fill="none"
                                        stroke="#2563eb"
                                        stroke-width="2"
                                    />
                                    <!-- Current period marker -->
                                    <circle cx="540" cy="125" r="5" fill="#2563eb" />
                                    <text x="540" y="110" font-size="11" fill="#2563eb" text-anchor="middle">Hiện tại</text>
                                    <!-- X axis -->
                                    <line x1="40" y1="210" x2="560" y2="210" stroke="#6b7280" stroke-width="1" />
                                    <text x="60" y="230" font-size="11" fill="#6b7280">2024-Q4</text>
                                    <text x="140" y="230" font-size="11" fill="#6b7280">2025-Q1</text>
                                    <text x="220" y="230" font-size="11" fill="#6b7280">2025-Q2</text>
                                    <text x="300" y="230" font-size="11" fill="#6b7280">2025-Q3</text>
                                    <text x="380" y="230" font-size="11" fill="#6b7280">2025-Q4</text>
                                    <text x="460" y="230" font-size="11" fill="#6b7280">2026-Q1</text>
                                    <text x="540" y="230" font-size="11" fill="#6b7280">2026-Q2</text>
                                    <!-- Y axis labels -->
                                    <text x="25" y="195" font-size="11" fill="#6b7280" text-anchor="end">0</text>
                                    <text x="25" y="135" font-size="11" fill="#6b7280" text-anchor="end">1.81</text>
                                    <text x="25" y="75" font-size="11" fill="#6b7280" text-anchor="end">2.99</text>
                                    <text x="15" y="45" font-size="11" fill="#6b7280" text-anchor="end">Z</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tab 2: Covenant Headroom -->
                <div v-if="activeTab === 'covenant'" class="tab-content">
                    <!-- Covenant KPI tiles -->
                    <div class="covenant-kpis">
                        <div class="kpi-tile">
                            <div class="kpi-tile__label">ICR</div>
                            <div class="kpi-tile__value">3.2x</div>
                            <div class="kpi-tile__sub">vs ngưỡng 2.0x · +60%</div>
                        </div>
                        <div class="kpi-tile">
                            <div class="kpi-tile__label">Debt/EBITDA</div>
                            <div class="kpi-tile__value">3.5x</div>
                            <div class="kpi-tile__sub">vs ngưỡng 4.0x · +13%</div>
                        </div>
                        <div class="kpi-tile">
                            <div class="kpi-tile__label">DSCR</div>
                            <div class="kpi-tile__value">1.5x</div>
                            <div class="kpi-tile__sub">vs ngưỡng 1.2x · +25%</div>
                        </div>
                        <div class="kpi-tile">
                            <div class="kpi-tile__label">Net Debt/EBITDA</div>
                            <div class="kpi-tile__value">2.1x</div>
                            <div class="kpi-tile__sub">vs ngưỡng 3.0x · +30%</div>
                        </div>
                    </div>

                    <!-- Covenant table -->
                    <div class="table-card">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Ngân hàng</th>
                                    <th class="cell-left">Chỉ tiêu</th>
                                    <th class="cell-right">Thực tế</th>
                                    <th class="cell-right">Ngưỡng</th>
                                    <th class="cell-right">Headroom %</th>
                                    <th class="cell-center">Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="row--ok">
                                    <td>Vietcombank</td>
                                    <td class="cell-left">ICR</td>
                                    <td class="cell-right">3.2x</td>
                                    <td class="cell-right">2.0x</td>
                                    <td class="cell-right">+60%</td>
                                    <td class="cell-center"><span class="status-badge status--ok">OK</span></td>
                                </tr>
                                <tr class="row--ok">
                                    <td>Vietcombank</td>
                                    <td class="cell-left">Debt/EBITDA</td>
                                    <td class="cell-right">3.5x</td>
                                    <td class="cell-right">4.0x</td>
                                    <td class="cell-right">-13%</td>
                                    <td class="cell-center"><span class="status-badge status--breach">BREACH ⚠</span></td>
                                </tr>
                                <tr class="row--ok">
                                    <td>Vietcombank</td>
                                    <td class="cell-left">DSCR</td>
                                    <td class="cell-right">1.5x</td>
                                    <td class="cell-right">1.2x</td>
                                    <td class="cell-right">+25%</td>
                                    <td class="cell-center"><span class="status-badge status--ok">OK</span></td>
                                </tr>
                                <tr class="row--breach">
                                    <td>BIDV</td>
                                    <td class="cell-left">ICR</td>
                                    <td class="cell-right">2.1x</td>
                                    <td class="cell-right">2.5x</td>
                                    <td class="cell-right">-16%</td>
                                    <td class="cell-center"><span class="status-badge status--breach">BREACH ⚠</span></td>
                                </tr>
                                <tr class="row--warning">
                                    <td>BIDV</td>
                                    <td class="cell-left">NetDebt/EBITDA</td>
                                    <td class="cell-right">4.2x</td>
                                    <td class="cell-right">4.0x</td>
                                    <td class="cell-right">+5%</td>
                                    <td class="cell-center"><span class="status-badge status--warning">WARNING</span></td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="table-caption">
                            Headroom % = (Thực tế − Ngưỡng) / Ngưỡng × 100 · OK (≥90%) | WARNING (50–90%) | BREACH (&lt; 50% hoặc vi phạm)
                        </div>
                    </div>
                </div>

            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNavigationContext } from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './cfn002.style.css'
import {
    currentZScore,
    debtMetrics,
    exportExcel,
    fmtNum,
    gaugePointerLeft,
    i18n,
    loadData,
    periodRange,
    screenState,
    showToast,
    showToastMsg,
    thresholds,
    toastMessage,
    toastType,
    weightSet,
    zoneBadgeClass,
    zoneClass,
    zoneShortText,
    zoneText,
    zComponents,
    zScoreHistory,
    zScoreZone,
    t,
} from './cfn002.vm'

const route = useRoute()
const { updateCurrentParams: navUpdate } = useNavigationContext()

// State
export const activeTab = ref<'zscore' | 'covenant'>('zscore')

// Watch route params
watch(
    () => route.query,
    (q) => {
        if (q.range !== undefined) periodRange.value = String(q.range)
    },
    { immediate: true }
)

function reloadData() {
    loadData()
}

function selectPeriod(period: string) {
    showToastMsg(`Chọn kỳ ${period} — cập nhật gauge Z-Score.`, 'info')
}

function explainZ() {
    showToastMsg('Z = 0.717·X1 + 0.847·X2 + 3.107·X3 + 0.420·X4 + 0.998·X5 (ALTMAN_VN_PRIVATE).', 'info')
}

function goTsHub() {
    showToastMsg('Điều hướng đến TS Hub.', 'info')
}

function goSettings() {
    showToastMsg('Mở SET-CFN-02 cấu hình covenant.', 'info')
}

// Expose
defineExpose({
    activeTab,
    gaugePointerLeft,
    zoneText,
    reloadData,
    selectPeriod,
    explainZ,
    goTsHub,
    goSettings,
    zoneClass,
    zoneBadgeClass,
    zoneShortText,
    currentZScore,
    debtMetrics,
    thresholds,
    zScoreHistory,
    zComponents,
    zScoreZone,
    fmtNum,
    t,
    showToast,
    showToastMsg,
    toastMessage,
    toastType,
    exportExcel,
    weightSet,
    periodRange,
})
</script>

<style scoped src="./cfn002.style.css"></style>
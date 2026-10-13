<template>
    <screen-template :title="i18n.vi.CFN002_1" screen-id="CFN002A">
        <div class="cfn002">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ i18n.vi.CFN002_1 }}</div>
                <div class="cmd-bar__right">
                    <select v-model="periodRange" class="select">
                        <option value="12">{{ i18n.vi.CFN002_5 }}</option>
                        <option value="8">{{ i18n.vi.CFN002_6 }}</option>
                        <option value="4">{{ i18n.vi.CFN002_7 }}</option>
                    </select>
                    <select v-model="weightSet" class="select">
                        <option value="original">{{ i18n.vi.CFN002_28 }}</option>
                        <option value="vn">{{ i18n.vi.CFN002_29 }}</option>
                    </select>
                    <button class="btn btn--primary" @click="exportExcel">{{ i18n.vi.CFN002_8 }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div :class="'kpi-card--' + zScoreZone" class="kpi-card">
                    <div class="kpi-card__label">{{ i18n.vi.CFN002_12 }}</div>
                    <div class="kpi-card__value">{{ fmtNum(currentZScore) }}</div>
                    <div class="kpi-card__sub">{{
                            zScoreZone === 'safe' ? i18n.vi.CFN002_14 : zScoreZone === 'warning' ? i18n.vi.CFN002_15 : i18n.vi.CFN002_16
                        }}
                    </div>
                </div>
                <div class="kpi-card kpi-card--safe">
                    <div class="kpi-card__label">{{ i18n.vi.CFN002_3 }}</div>
                    <div class="kpi-card__value">{{ fmtNum(covenantHeadroom) }}%</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ i18n.vi.CFN002_30 }}</div>
                    <div :class="debtMetrics.icr >= thresholds.icr ? 'positive' : 'danger'" class="kpi-card__value">
                        {{ fmtNum(debtMetrics.icr) }}x
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ i18n.vi.CFN002_32 }}</div>
                    <div :class="debtMetrics.dscr >= thresholds.dscr ? 'positive' : 'danger'" class="kpi-card__value">
                        {{ fmtNum(debtMetrics.dscr) }}
                    </div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeTab === 'score' }" class="tab"
                                @click="setActiveTab('score')">{{ i18n.vi.CFN002_36 }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'components' }" class="tab"
                                @click="setActiveTab('components')">{{ i18n.vi.CFN002_18 }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'debt' }" class="tab"
                                @click="setActiveTab('debt')">Nợ / EBITDA
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'formula' }" class="tab"
                                @click="setActiveTab('formula')">{{ i18n.vi.CFN002_45 }}
                        </button>
                    </div>
                </div>
                <div class="card__body">
                    <!-- Z-Score History Tab -->
                    <div v-if="activeTab === 'score'">
                        <div :class="'zone-indicator--' + zScoreZone" class="zone-indicator">
                            <span>{{
                                    i18n.vi.CFN002_13
                                }}: {{
                                    zScoreZone === 'safe' ? i18n.vi.CFN002_14 : zScoreZone === 'warning' ? i18n.vi.CFN002_15 : i18n.vi.CFN002_16
                                }}</span>
                        </div>
                        <div class="chart-placeholder" style="margin-top: 16px;">
                            <span>{{ i18n.vi.CFN002_36 }} - {{ periodRange }} {{ i18n.vi.CFN002_17 }}</span>
                        </div>
                        <table class="data-table" style="margin-top: 16px;">
                            <thead>
                            <tr>
                                <th>{{ i18n.vi.CFN002_17 }}</th>
                                <th class="num">{{ i18n.vi.CFN002_12 }}</th>
                                <th class="num">X1</th>
                                <th class="num">X2</th>
                                <th class="num">X3</th>
                                <th class="num">X4</th>
                                <th class="num">X5</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in zScoreHistory" :key="row.period">
                                <td>{{ row.period }}</td>
                                <td :class="row.zScore >= 2.9 ? 'positive' : row.zScore >= 1.2 ? 'warning' : 'danger'"
                                    class="num">
                                    {{ fmtNum(row.zScore) }}
                                </td>
                                <td class="num">{{ fmtNum(row.x1, 3) }}</td>
                                <td class="num">{{ fmtNum(row.x2, 3) }}</td>
                                <td class="num">{{ fmtNum(row.x3, 3) }}</td>
                                <td class="num">{{ fmtNum(row.x4, 3) }}</td>
                                <td class="num">{{ fmtNum(row.x5, 3) }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Components Tab -->
                    <div v-if="activeTab === 'components'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ i18n.vi.CFN002_18 }}</th>
                                <th class="num">{{ i18n.vi.CFN002_19 }}</th>
                                <th class="num">{{ i18n.vi.CFN002_20 }}</th>
                                <th class="num">{{ i18n.vi.CFN002_21 }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="comp in zComponents" :key="comp.code">
                                <td>{{ comp.name }}</td>
                                <td class="num">{{ fmtNum(comp.weight, 1) }}</td>
                                <td class="num">{{ fmtNum(comp.value, 3) }}</td>
                                <td class="num positive">{{ fmtNum(comp.contribution, 2) }}</td>
                            </tr>
                            <tr style="font-weight: 600; background: #f8fafc;">
                                <td>Z-Score</td>
                                <td></td>
                                <td></td>
                                <td class="num">{{ fmtNum(currentZScore) }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Debt Metrics Tab -->
                    <div v-if="activeTab === 'debt'">
                        <div class="metrics-grid">
                            <div class="metric-box">
                                <div class="metric-box__label">{{ i18n.vi.CFN002_30 }}</div>
                                <div :class="debtMetrics.icr >= thresholds.icr ? 'positive' : 'danger'"
                                     class="metric-box__value">
                                    {{ fmtNum(debtMetrics.icr) }}x
                                </div>
                                <div class="kpi-card__sub">{{ i18n.vi.CFN002_34 }}: {{ fmtNum(thresholds.icr) }}x</div>
                            </div>
                            <div class="metric-box">
                                <div class="metric-box__label">{{ i18n.vi.CFN002_31 }}</div>
                                <div :class="debtMetrics.debtEbitda <= thresholds.debtEbitda ? 'positive' : 'danger'"
                                     class="metric-box__value">
                                    {{ fmtNum(debtMetrics.debtEbitda) }}x
                                </div>
                                <div class="kpi-card__sub">{{ i18n.vi.CFN002_34 }}: {{
                                        fmtNum(thresholds.debtEbitda)
                                    }}x
                                </div>
                            </div>
                            <div class="metric-box">
                                <div class="metric-box__label">{{ i18n.vi.CFN002_32 }}</div>
                                <div :class="debtMetrics.dscr >= thresholds.dscr ? 'positive' : 'danger'"
                                     class="metric-box__value">
                                    {{ fmtNum(debtMetrics.dscr) }}
                                </div>
                                <div class="kpi-card__sub">{{ i18n.vi.CFN002_34 }}: {{ fmtNum(thresholds.dscr) }}</div>
                            </div>
                            <div class="metric-box">
                                <div class="metric-box__label">{{ i18n.vi.CFN002_33 }}</div>
                                <div
                                    :class="debtMetrics.netDebtEbitda <= thresholds.netDebtEbitda ? 'positive' : 'danger'"
                                    class="metric-box__value">
                                    {{ fmtNum(debtMetrics.netDebtEbitda) }}x
                                </div>
                                <div class="kpi-card__sub">{{ i18n.vi.CFN002_34 }}: {{
                                        fmtNum(thresholds.netDebtEbitda)
                                    }}x
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Formula Tab -->
                    <div v-if="activeTab === 'formula'">
                        <div class="formula-box">
                            <p><strong>Z = 1.2*X1 + 1.4*X2 + 3.3*X3 + 0.6*X4 + 1.0*X5</strong></p>
                            <p style="margin-top: 12px;">
                                X1 = Vốn lưu động / Tổng tài sản<br/>
                                X2 = Lợi nhuận giữ lại / Tổng tài sản<br/>
                                X3 = EBIT / Tổng tài sản<br/>
                                X4 = Giá trị thị trường VCSH / Tổng nợ<br/>
                                X5 = Doanh thu / Tổng tài sản
                            </p>
                        </div>
                        <div style="margin-top: 16px;">
                            <p><strong>Vùng Z-Score:</strong></p>
                            <ul style="margin-top: 8px; padding-left: 20px;">
                                <li>Z &ge; 2.9: <strong style="color: var(--uk-app-success);">Vùng An toàn</strong></li>
                                <li>1.2 &le; Z &lt; 2.9: <strong style="color: var(--uk-app-warning);">Vùng Cảnh
                                    báo</strong></li>
                                <li>Z &lt; 1.2: <strong style="color: var(--uk-app-danger);">Vùng Nguy hiểm</strong>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    covenantHeadroom,
    currentZScore,
    debtMetrics,
    exportExcel,
    fmtNum,
    i18n,
    loadData,
    periodRange,
    setActiveTab,
    showToast,
    thresholds,
    toastMessage,
    toastType,
    weightSet,
    zComponents,
    zScoreHistory,
    zScoreZone
} from './cfn002.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn002.style.css"></style>

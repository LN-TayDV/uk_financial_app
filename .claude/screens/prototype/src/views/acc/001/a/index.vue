<template>
    <screen-template>
        <template #actions>
            <select v-model="period" :aria-label="t('ACC001_3')" class="filter-select" style="min-width:150px">
                <option value="ACC001_PERIOD_Q3">{{ t('ACC001_PERIOD_Q3') }}</option>
                <option value="ACC001_PERIOD_Q2">{{ t('ACC001_PERIOD_Q2') }}</option>
                <option value="ACC001_PERIOD_Q1">{{ t('ACC001_PERIOD_Q1') }}</option>
            </select>
            <button class="btn btn--outline" type="button" @click="exportData()">
                <span aria-hidden="true">↓</span>
                <span>{{ t('ACC001_4') }}</span>
            </button>
            <button class="btn btn--outline" type="button" @click="refreshData()" aria-label="Làm mới dữ liệu">
                <span aria-hidden="true">↻</span>
                <span>{{ t('ACC001_REFRESH') }}</span>
            </button>
        </template>

        <div class="acc001">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('ACC001_2') }}</h1>
                <p class="screen-subtitle">{{ t('ACC001_1') }}</p>
            </header>

            <!-- KPI Strip -->
            <div aria-live="polite" class="kpi-strip" role="region">
                <div class="kpi-card kpi-card--positive">
                    <div class="kpi-card__label">{{ t('ACC001_5') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalInflow.value) }}<span
                        class="kpi-card__unit"> {{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__indicator kpi-card__indicator--positive">
                        <span aria-hidden="true">▲</span>
                        <span>+0%</span>
                    </div>
                </div>
                <div class="kpi-card kpi-card--negative">
                    <div class="kpi-card__label">{{ t('ACC001_6') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalOutflow.value) }}<span
                        class="kpi-card__unit"> {{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__indicator kpi-card__indicator--negative">
                        <span aria-hidden="true">▼</span>
                        <span>+0%</span>
                    </div>
                </div>
                <div :class="movementsData.netFlow.value >= 0 ? 'kpi-card--positive' : 'kpi-card--negative'"
                     class="kpi-card">
                    <div class="kpi-card__label">{{ t('ACC001_7') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.netFlow.value) }}<span class="kpi-card__unit"> {{
                            t('ACC001_91')
                        }}</span></div>
                    <div v-if="movementsData.netFlow.value >= 0"
                         class="kpi-card__indicator kpi-card__indicator--positive">
                        <span aria-hidden="true">▲</span>
                        <span>Dư cương</span>
                    </div>
                    <div v-else class="kpi-card__indicator kpi-card__indicator--negative">
                        <span aria-hidden="true">▼</span>
                        <span>Thiếu hụt</span>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('ACC001_8') }}</div>
                    <div class="kpi-card__value">{{ movementsData.safetyThreshold.value.toFixed(0) }}<span
                        class="kpi-card__unit"> {{ t('ACC001_91') }}</span></div>
                    <div v-if="movementsData.breachDate" class="kpi-card__indicator kpi-card__indicator--negative">
                        <span aria-hidden="true">⚠</span>
                        <span>{{ t('ACC001_44') }}: {{ movementsData.breachDate }}</span>
                    </div>
                    <div v-else class="kpi-card__indicator kpi-card__indicator--positive">
                        <span aria-hidden="true">✓</span>
                        <span>{{ t('ACC001_45') }}</span>
                    </div>
                </div>
            </div>

            <!-- Tab + Chart -->
            <div class="chart-section" role="region">
                <div class="chart-header">
                    <div>
                        <div class="chart-title">{{ chartTitle }}</div>
                        <div class="chart-caption">{{ chartCaption }}</div>
                    </div>
                    <div class="tab-list" role="tablist">
                        <button :class="{ 'tab--active': activeTab === 'list' }" class="tab" role="tab"
                                @click="switchTab('list')">{{ t('ACC001_12') }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'category' }" class="tab" role="tab"
                                @click="switchTab('category')">{{ t('ACC001_11') }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'trend' }" class="tab" role="tab"
                                @click="switchTab('trend')">{{ t('ACC001_9') }}
                        </button>
                    </div>
                </div>

                <!-- List tab (default) -->
                <div v-if="activeTab === 'list'" class="tab-content">
                    <div class="chart-caption">{{ t('ACC001_12_caption') }}</div>
                </div>

                <!-- Category tab -->
                <div v-if="activeTab === 'category'" class="tab-content">
                    <div class="chart-split">
                        <div aria-live="polite" class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_70') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_5') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{
                                        fmtSigned(categoryData.totalInflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_6') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{
                                        fmtSigned(categoryData.totalOutflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_7') }}</span>
                                <span class="summary-row__value">{{
                                        fmtSigned(categoryData.totalInflow.value - categoryData.totalOutflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_71') }}</span>
                                <span class="summary-row__value">{{ categoryData.transactionCount }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_72') }}</span>
                                <span class="summary-row__value">{{ largestCategory }}</span>
                            </div>
                            <div class="legend">
                                <span class="legend__item"><span
                                    class="legend__swatch legend__swatch--inflow"></span><span>{{
                                        t('ACC001_24')
                                    }}</span></span>
                                <span class="legend__item"><span
                                    class="legend__swatch legend__swatch--outflow"></span><span>{{
                                        t('ACC001_25')
                                    }}</span></span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_73') }}</span>
                            </div>
                            <svg :aria-label="t('ACC001_73')" class="chart-echarts" role="img" viewBox="0 0 600 280">
                                <!-- Y axis grid -->
                                <line v-for="gy in gridYs" :key="'gy' + gy" :y1="gy" :y2="gy" stroke="#e2e8f0"
                                      stroke-width="1"
                                      x1="40" x2="590"/>
                                <!-- Bars -->
                                <g v-for="cat in categoryBars" :key="cat.category">
                                    <rect :height="cat.inH" :x="cat.inX" :y="cat.inY" fill="#16a34a" rx="2" width="40">
                                        <title>{{ t('FLOW_CATEGORY.' + cat.category) }} — {{ t('ACC001_24') }}: {{
                                            cat.inflow }}</title>
                                    </rect>
                                    <rect :height="cat.outH" :x="cat.outX" :y="cat.outY" fill="#dc2626" rx="2"
                                          width="40">
                                        <title>{{ t('FLOW_CATEGORY.' + cat.category) }} — {{ t('ACC001_25') }}: {{
                                            cat.outflow }}</title>
                                    </rect>
                                    <text :x="cat.labelX" fill="#64748b" font-size="11" text-anchor="middle" y="272">
                                        {{ t('FLOW_CATEGORY.' + cat.category) }}
                                    </text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Trend tab -->
                <div v-if="activeTab === 'trend'" class="tab-content">
                    <div class="chart-split">
                        <div aria-live="polite" class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_74') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_83') }}</span>
                                <span class="summary-row__value">{{ trendData.breachDate ?? t('ACC001_87') }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_75') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{
                                        fmtSigned(trendData.summary.avgDailyInflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_76') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{
                                        fmtSigned(trendData.summary.avgDailyOutflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_77') }}</span>
                                <span class="summary-row__value">{{
                                        fmtSigned(trendData.summary.peakInflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_78') }}</span>
                                <span class="summary-row__value">{{
                                        fmtSigned(trendData.summary.peakOutflow.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_79') }}</span>
                                <span class="summary-row__value">{{
                                        fmtSigned(trendData.summary.avgBalance.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_80') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{
                                        fmtSigned(trendData.summary.minCumulative.value)
                                    }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_81') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{
                                        fmtSigned(trendData.summary.maxCumulative.value)
                                    }}</span>
                            </div>
                            <div class="legend">
                                <span class="legend__item"><span
                                    class="legend__swatch legend__swatch--cumulative"></span><span>{{
                                        t('ACC001_84')
                                    }}</span></span>
                                <span class="legend__item"><span
                                    class="legend__swatch legend__swatch--threshold"></span><span>{{
                                        t('ACC001_85')
                                    }}</span></span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_86') }}</span>
                            </div>
                            <svg :aria-label="t('ACC001_10')" class="chart-echarts" role="img" viewBox="0 0 600 280">
                                <!-- Y axis grid -->
                                <line v-for="gy in trendGridYs" :key="'tgy' + gy" :y1="gy" :y2="gy" stroke="#e2e8f0"
                                      stroke-width="1"
                                      x1="40" x2="590"/>
                                <!-- Threshold dashed line -->
                                <line :x1="40" :y1="thresholdY" :y2="thresholdY" stroke="#dc2626" stroke-dasharray="6 4"
                                      stroke-width="1.5" x2="590">
                                    <title>{{ t('ACC001_85') }}: {{ SAFETY_THRESHOLD }}</title>
                                </line>
                                <!-- Cumulative polyline -->
                                <polyline :points="trendPolyline" fill="none" stroke="#3b82f6" stroke-linejoin="round"
                                          stroke-width="2.5"/>
                                <!-- Points + labels -->
                                <g v-for="p in trendSvgPoints" :key="p.date">
                                    <circle :cx="p.x" :cy="p.y" :fill="p.isBreachDate ? '#dc2626' : '#3b82f6'"
                                            :r="p.isBreachDate ? 6 : 4">
                                        <title>{{ p.date }} — {{ t('ACC001_93') }}: {{ p.cumulative }}</title>
                                    </circle>
                                    <text v-if="p.showLabel" :x="p.x" :y="p.y - 12" fill="#64748b" font-size="10"
                                          text-anchor="middle">{{ p.cumulative.toFixed(1) }}
                                    </text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Filter + Table -->
            <div class="table-section" role="region">
                <div class="filter-bar" role="search">
                    <div class="filter-group">
                        <label class="filter-label" for="acc001-filter-category">{{ t('ACC001_13') }}</label>
                        <select id="acc001-filter-category" v-model="filterCategory" class="filter-select">
                            <option value="">{{ t('ACC001_12') === 'Danh sách' ? 'Tất cả' : 'All' }}</option>
                            <option value="OPERATING">{{ t('ACC001_57') }}</option>
                            <option value="INVESTING">{{ t('ACC001_58') }}</option>
                            <option value="FINANCING">{{ t('ACC001_59') }}</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label class="filter-label" for="acc001-filter-status">{{ t('ACC001_14') }}</label>
                        <select id="acc001-filter-status" v-model="filterStatus" class="filter-select">
                            <option value="">{{ t('ACC001_12') === 'Danh sách' ? 'Tất cả' : 'All' }}</option>
                            <option value="COMPLETED">{{ t('ACC001_47') }}</option>
                            <option value="PENDING">{{ t('ACC001_48') }}</option>
                            <option value="BREACH">{{ t('ACC001_44') }}</option>
                            <option value="FAILED">{{ t('ACC001_49') }}</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label class="filter-label" for="acc001-filter-type">{{ t('ACC001_15') }}</label>
                        <select id="acc001-filter-type" v-model="filterType" class="filter-select">
                            <option value="">{{ t('ACC001_12') === 'Danh sách' ? 'Tất cả' : 'All' }}</option>
                            <option value="INFLOW">{{ t('ACC001_24') }}</option>
                            <option value="OUTFLOW">{{ t('ACC001_25') }}</option>
                        </select>
                    </div>
                    <div aria-hidden="true" class="filter-divider"></div>
                    <div class="filter-group">
                        <button class="btn btn--outline" type="button" @click="applyFilters()">{{
                                t('ACC001_29')
                            }}
                        </button>
                        <button class="btn btn--outline" type="button" @click="clearFilters()">{{
                                t('ACC001_30')
                            }}
                        </button>
                    </div>
                </div>

                <div role="region">
                    <div class="data-table-wrap">
                        <table class="data-table" role="grid">
                            <thead>
                            <tr role="row">
                                <th class="sortable" scope="col" @click="sortBy('date')">{{ t('ACC001_17') }}</th>
                                <th scope="col">{{ t('ACC001_95') }}</th>
                                <th class="sortable" scope="col" @click="sortBy('type')">{{ t('ACC001_15') }}</th>
                                <th scope="col">{{ t('ACC001_13') }}</th>
                                <th class="sortable" scope="col" @click="sortBy('amount')">{{ t('ACC001_18') }}</th>
                                <th class="sortable" scope="col" @click="sortBy('netAmount')">{{ t('ACC001_96') }}</th>
                                <th class="sortable" scope="col" @click="sortBy('cumulative')">{{ t('ACC001_97') }}</th>
                                <th scope="col">{{ t('ACC001_14') }}</th>
                                <th scope="col">{{ t('ACC001_52') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-if="movementsData.statements.length === 0">
                                <td colspan="9">
                                    <div class="state-empty">
                                        <div class="state-empty__icon">📋</div>
                                        <div class="state-empty__message">{{ t('ACC001_36') }}</div>
                                    </div>
                                </td>
                            </tr>
                            <tr
                                v-for="s in movementsData.statements"
                                :key="s.id"
                                :class="{ 'row--breach': s.isBreachDate, 'row--clickable': true }"
                                tabindex="0"
                                @click="viewStatement(s.id)"
                                @keydown.enter="viewStatement(s.id)"
                            >
                                <td>{{ s.date }}</td>
                                <td><span class="ref-code">{{ s.reference || '—' }}</span></td>
                                <td>
                                        <span
                                            :class="s.type === 'INFLOW' ? 'type-badge--inflow' : 'type-badge--outflow'"
                                            class="type-badge">
                                            {{ t('TRANSACTION_TYPE.' + s.type) }}
                                        </span>
                                </td>
                                <td>{{ t('FLOW_CATEGORY.' + s.category) }}</td>
                                <td class="num"><span class="amount--neutral">{{ s.amount.toFixed(1) }} {{ t('ACC001_91') }}</span>
                                </td>
                                <td class="num">
                                        <span
                                            :class="(s.netAmount ?? 0) >= 0 ? 'amount--positive' : 'amount--negative'">
                                            {{ fmtSigned(s.netAmount ?? 0) }} {{ t('ACC001_91') }}
                                        </span>
                                </td>
                                <td class="num">
                                        <span :class="cumClass(s.cumulative ?? 0)">
                                            <strong>{{ (s.cumulative ?? 0).toFixed(1) }}</strong> {{ t('ACC001_91') }}
                                            <span v-if="s.isBreachDate" :title="t('ACC001_94')"
                                                  class="breach-mark">⚠</span>
                                        </span>
                                </td>
                                <td>
                                        <span :class="'badge--' + s.status.toLowerCase()" class="badge">
                                            {{ t('MOVEMENT_STATUS.' + s.status) }}
                                        </span>
                                </td>
                                <td>{{ s.description }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="pagination-bar" role="navigation">
                        <div class="pagination-info">
                            <span>{{ t('ACC001_35') }}</span>
                            <strong>{{ movementsData.pagination.total }}</strong>
                            <span>{{ t('ACC001_90') }}</span>
                        </div>
                        <div class="pagination-nav" role="group">
                            <button :disabled="movementsData.pagination.current <= 1" class="page-btn" type="button"
                                    @click="prevPage()">‹
                            </button>
                            <span>{{ movementsData.pagination.current }}</span>
                            <span>/</span>
                            <span>{{ movementsData.pagination.totalPages }}</span>
                            <button :disabled="movementsData.pagination.current >= movementsData.pagination.totalPages"
                                    class="page-btn"
                                    type="button"
                                    @click="nextPage()">›
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './acc001.style.css'
import {
    activeTab,
    applyFilters,
    categoryData,
    clearFilters,
    exportData,
    filterCategory,
    filterStatus,
    filterType,
    fmtNum,
    fmtSigned,
    movementsData,
    nextPage,
    period,
    prevPage,
    refreshData,
    SAFETY_THRESHOLD,
    sortBy,
    switchTab,
    t,
    trendData,
    viewStatement
} from './acc001.vm'

// Chart title/caption by tab
const chartTitle = computed(() => {
    if (activeTab.value === 'category') return t('ACC001_CAT_TITLE')
    if (activeTab.value === 'trend') return t('ACC001_10')
    return t('ACC001_2')
})
const chartCaption = computed(() => {
    if (activeTab.value === 'category') return 'Q3-2026'
    if (activeTab.value === 'trend') return 'Q3-2026'
    return t('ACC001_12_caption')
})

// Cumulative cell class (breach detection)
function cumClass(cumVal: number): string {
    if (cumVal < 120) return 'amount--negative cum--below'
    if (cumVal >= 150) return 'amount--positive'
    return 'amount--neutral'
}

// Largest category label
const largestCategory = computed(() => {
    const cats = categoryData.value.categories
    let max = cats[0]
    for (const c of cats) if (c.inflow + c.outflow > max.inflow + max.outflow) max = c
    return t('FLOW_CATEGORY.' + max.category)
})

// ---- Category bar chart geometry (SVG) ----
const categoryBars = computed(() => {
    const cats = categoryData.value.categories
    const maxVal = Math.max(...cats.flatMap(c => [c.inflow, c.outflow]), 1)
    const groupW = (600 - 60) / cats.length
    const top = 20, bottom = 250
    return cats.map((c, i) => {
        const gx = 50 + i * groupW
        const inH = Math.round((c.inflow / maxVal) * (bottom - top))
        const outH = Math.round((c.outflow / maxVal) * (bottom - top))
        return {
            category: c.category,
            inflow: c.inflow,
            outflow: c.outflow,
            inX: gx,
            inY: bottom - inH,
            inH,
            outX: gx + 46,
            outY: bottom - outH,
            outH,
            labelX: gx + 43
        }
    })
})
const gridYs = [20, 76, 132, 188, 244]

// ---- Trend line chart geometry (SVG) ----
const trendSvgPoints = computed(() => {
    const pts = trendData.value.points
    if (pts.length === 0) return []
    const maxVal = Math.max(...pts.map(p => p.cumulative), SAFETY_THRESHOLD) * 1.1
    const minVal = Math.min(...pts.map(p => p.cumulative), 0)
    const top = 20, bottom = 250
    const span = maxVal - minVal || 1
    const stepX = pts.length > 1 ? (590 - 40) / (pts.length - 1) : 0
    return pts.map((p, i) => {
        const x = 40 + i * stepX
        const y = bottom - ((p.cumulative - minVal) / span) * (bottom - top)
        return {
            date: p.date,
            cumulative: p.cumulative,
            x: Math.round(x),
            y: Math.round(y),
            isBreachDate: p.isBreachDate,
            showLabel: i === 0 || i === pts.length - 1 || p.isBreachDate
        }
    })
})
const trendPolyline = computed(() => trendSvgPoints.value.map(p => `${p.x},${p.y}`).join(' '))
const trendGridYs = [20, 76, 132, 188, 244]
const thresholdY = computed(() => {
    const pts = trendData.value.points
    if (pts.length === 0) return 250
    const maxVal = Math.max(...pts.map(p => p.cumulative), SAFETY_THRESHOLD) * 1.1
    const minVal = Math.min(...pts.map(p => p.cumulative), 0)
    const span = maxVal - minVal || 1
    return Math.round(250 - ((SAFETY_THRESHOLD - minVal) / span) * (250 - 20))
})
</script>

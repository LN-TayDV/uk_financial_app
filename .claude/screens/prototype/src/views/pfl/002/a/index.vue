<template>
    <screen-template>
        <div class="pfl002">
            <!-- Z-CMD: Header with Back, Title, Actions -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <button class="btn--back" @click="goBack()">
                        ← {{ t('PFL002A_21') }}
                    </button>
                    <h1 class="screen-title">{{ livePortfolio.name }}</h1>
                </div>
                <div class="screen-actions">
                    <button class="btn btn--outline" @click="handleEditPortfolio">{{ t('PFL002A_6') }}</button>
                    <button class="btn btn--danger" @click="openDeletePortfolio()">{{ t('PFL002A_7') }}</button>
                    <button :disabled="exporting" class="btn btn--outline" @click="exportExcel()">
                        <span v-if="exporting" class="spinner"></span>{{ t('PFL002A_50') }}
                    </button>
                </div>
            </header>

            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Loading skeleton (full screen) -->
            <template v-if="loading">
                <div class="skeleton-kpi-strip">
                    <div v-for="i in 4" :key="i" class="skeleton-kpi"></div>
                </div>
                <div class="skeleton-tabs"></div>
                <div class="skeleton-card"></div>
            </template>

            <!-- Not found state -->
            <div v-else-if="notFound" class="error-state" role="alert">
                <p class="error-state__message">{{ t('PFL002A_96') }}: {{ portfolioId }}</p>
                <button class="btn btn--outline" @click="goBack()">{{ t('PFL002A_21') }}</button>
            </div>

            <!-- Error state -->
            <div v-else-if="error" class="error-state" role="alert">
                <p class="error-state__message">{{ t('PFL002A_12') }}</p>
                <button class="btn btn--outline" @click="retry()">{{ t('PFL002A_13') }}</button>
            </div>

            <template v-else>
                <!-- Z-SUB: KPI Strip per SPEC: [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [Số vị thế] -->
                <section aria-live="polite" class="kpi-strip" role="region">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_2') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(livePortfolio.totalValue) }} {{ livePortfolio.currency }}</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ livePortfolio.gainPct.toFixed(2) }}% {{ t('PFL002A_27').toLowerCase() }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_3') }}</div>
                        <div class="kpi-card__value kpi-card__value--positive">+{{ fmtMoney(livePortfolio.totalGain) }} {{ livePortfolio.currency }}</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ livePortfolio.gainPct.toFixed(2) }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_4') }}</div>
                        <div class="kpi-card__value kpi-card__value--positive">+{{ performance.metrics.totalReturn.toFixed(1) }}%</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ excess.toFixed(1) }}% {{ t('PFL002A_29').toLowerCase() }} · {{ t('PFL002A_25') }}: +{{ performance.metrics.ytd.toFixed(1) }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_26') }}</div>
                        <div class="kpi-card__value">{{ livePortfolio.positionCount }}</div>
                        <div class="kpi-card__detail">{{ livePortfolio.positionCount }} {{ t('PFL002A_15').toLowerCase() }} · {{ fmtMoney(livePortfolio.cashBalance) }} {{ t('PFL002A_58').toLowerCase() }}</div>
                    </div>
                </section>

                <!-- Z-WORK: Tab Bar -->
                <div class="tabs" role="tablist">
                    <button
                        v-for="def in tabDefs"
                        :key="def.id"
                        :class="{ active: activeTab === def.id }"
                        class="tab"
                        role="tab"
                        @click="setTab(def.id)"
                    >{{ t(def.key) }}</button>
                </div>

                <!-- Overview tab -->
                <div v-if="activeTab === 'overview'" class="tab-panel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_24') }}</h2>
                        </div>
                        <div class="card__body">
                            <div :aria-label="t('PFL002A_24')" class="chart-placeholder" role="img">
                                <div>{{ t('PFL002A_24') }} — {{ t('PFL002A_28') }}: {{ performance.portfolio.join(' → ') }} ({{ t('PFL002A_75') }}: {{ t('PFL002A_76') }})</div>
                                <div class="chart-legend">
                                    <span class="chart-legend__item">
                                        <span class="chart-legend__line" style="background: var(--primary);"></span>{{ t('PFL002A_28') }}
                                    </span>
                                    <span class="chart-legend__item">
                                        <span class="chart-legend__line" style="background: var(--text-light);"></span>{{ t('PFL002A_29') }}
                                    </span>
                                </div>
                            </div>
                            <div class="metric-cards">
                                <div class="metric-card">
                                    <div class="metric-card__value">+{{ performance.metrics.totalReturn.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_4') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">+{{ performance.metrics.ytd.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_30') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">+{{ performance.metrics.oneYear.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_31') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">+{{ performance.metrics.cagr3y.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_87') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.alpha >= 0 ? '+' : '' }}{{ performance.metrics.alpha.toFixed(2) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_88') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.beta.toFixed(2) }}</div>
                                    <div class="metric-card__label">{{ t('PFL002A_89') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.sharpe.toFixed(2) }}</div>
                                    <div class="metric-card__label">{{ t('PFL002A_90') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.maxDrawdown.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_91') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.volatility.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_32') }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_33') }}</h2>
                            <button class="btn btn--outline" @click="setTab('transactions')">{{ t('PFL002A_34') }} →</button>
                        </div>
                        <div class="card__body">
                            <div class="activity-list">
                                <div v-for="act in recentActivity" :key="act.date + act.symbol" class="activity-item">
                                    <span class="activity-item__date">{{ act.date }}</span>
                                    <span class="activity-item__desc">{{ act.type === 'BUY' ? t('PFL002A_79') : t('PFL002A_80') }} {{ act.symbol }}</span>
                                    <span :class="act.type === 'BUY' ? 'amount--negative' : 'amount--positive'">
                                        {{ act.type === 'BUY' ? '-' : '+' }}{{ fmtMoney(act.amount) }}
                                    </span>
                                    <span :class="'badge--' + act.status" class="badge">
                                        {{ act.status === 'filled' ? t('PFL002A_40') : t('PFL002A_41') }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Positions tab -->
                <div v-if="activeTab === 'positions'" class="tab-panel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_42') }} ({{ livePositions.length }} {{ t('PFL002A_37').toLowerCase() }})</h2>
                            <button class="btn btn--primary" @click="openAddPosition()">+ {{ t('PFL002A_8') }}</button>
                        </div>

                        <div v-if="livePositions.length === 0" class="empty-state">
                            <div class="empty-state__title">{{ t('PFL002A_9') }}</div>
                            <button class="btn btn--primary" @click="openAddPosition()">+ {{ t('PFL002A_10') }}</button>
                        </div>

                        <table v-else class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('PFL002A_37') }}</th>
                                <th class="cell-right">{{ t('PFL002A_18') }}</th>
                                <th class="cell-right">{{ t('PFL002A_19') }}</th>
                                <th class="cell-right">{{ t('PFL002A_43') }}</th>
                                <th class="cell-right">{{ t('PFL002A_20') }}</th>
                                <th class="cell-right">{{ t('PFL002A_44') }}</th>
                                <th class="cell-right">{{ t('PFL002A_45') }}</th>
                                <th class="cell-right">{{ t('PFL002A_5') }}</th>
                                <th class="cell-right">{{ t('PFL002A_46') }}</th>
                                <th>{{ t('PFL002A_47') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="pos in livePositions" :key="pos.symbol">
                                <td>
                                    <strong>{{ pos.symbol }}</strong>
                                    <div style="color: var(--text-light); font-size: 12px;">{{ pos.name }}</div>
                                </td>
                                <td class="cell-right">{{ formatQuantity(pos.quantity) }}</td>
                                <td class="cell-right">{{ fmtMoney(pos.avgCost) }}</td>
                                <td class="cell-right">{{ fmtMoney(pos.currentPrice) }}</td>
                                <td class="cell-right">{{ fmtMoney(pos.marketValue) }}</td>
                                <td class="cell-right">{{ pos.weight.toFixed(2) }}%</td>
                                <td :class="positionGainPct(pos) >= 0 ? 'amount--positive' : 'amount--negative'" class="cell-right">
                                    {{ positionGainPct(pos) >= 0 ? '+' : '' }}{{ positionGainPct(pos).toFixed(2) }}%
                                </td>
                                <td :class="pos.dayPct >= 0 ? 'amount--positive' : 'amount--negative'" class="cell-right">
                                    {{ pos.dayPct >= 0 ? '+' : '' }}{{ pos.dayPct.toFixed(1) }}%
                                </td>
                                <td>
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 12px;" @click="openClosePosition(pos)">
                                        {{ t('PFL002A_39') }}
                                    </button>
                                </td>
                            </tr>
                            <!-- Cash row -->
                            <tr>
                                <td>{{ t('PFL002A_48') }}</td>
                                <td class="cell-right">—</td>
                                <td class="cell-right">—</td>
                                <td class="cell-right">—</td>
                                <td class="cell-right">{{ fmtMoney(livePortfolio.cashBalance) }}</td>
                                <td class="cell-right">{{ cashPct }}%</td>
                                <td class="cell-right">—</td>
                                <td class="cell-right">—</td>
                                <td class="cell-right">—</td>
                                <td></td>
                            </tr>
                            <!-- Total row -->
                            <tr class="total-row">
                                <td>{{ t('PFL002A_49') }}</td>
                                <td class="cell-right"></td>
                                <td class="cell-right"></td>
                                <td class="cell-right"></td>
                                <td class="cell-right">{{ fmtMoney(livePortfolio.totalValue) }}</td>
                                <td class="cell-right">100%</td>
                                <td class="cell-right amount--positive">+{{ fmtMoney(livePortfolio.totalGain) }}</td>
                                <td class="cell-right amount--positive">+{{ livePortfolio.gainPct.toFixed(2) }}%</td>
                                <td :class="dayChangePct >= 0 ? 'amount--positive' : 'amount--negative'" class="cell-right">
                                    {{ dayChangePct >= 0 ? '+' : '' }}{{ dayChangePct.toFixed(2) }}%
                                </td>
                                <td></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Transactions tab -->
                <div v-if="activeTab === 'transactions'" class="tab-panel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_16') }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="filter-bar">
                                <div class="filter-group">
                                    <label for="pfl002-filter-type">{{ t('PFL002A_36') }}</label>
                                    <select id="pfl002-filter-type" v-model="filterType" class="filter-select">
                                        <option value="all">{{ t('PFL002A_51') }}</option>
                                        <option value="BUY">{{ t('PFL002A_79') }}</option>
                                        <option value="SELL">{{ t('PFL002A_80') }}</option>
                                        <option value="DIV">{{ t('PFL002A_52') }}</option>
                                        <option value="FEE">{{ t('PFL002A_56') }}</option>
                                    </select>
                                </div>
                                <div class="filter-group">
                                    <label for="pfl002-filter-security">{{ t('PFL002A_57') }}</label>
                                    <input id="pfl002-filter-security" v-model="filterSecurity" class="filter-input" placeholder="VCB" type="text"/>
                                </div>
                                <div class="filter-group">
                                    <label for="pfl002-filter-from">{{ t('PFL002A_53') }}</label>
                                    <input id="pfl002-filter-from" v-model="filterFrom" class="filter-input" type="date"/>
                                </div>
                                <div class="filter-group">
                                    <label for="pfl002-filter-to">{{ t('PFL002A_54') }}</label>
                                    <input id="pfl002-filter-to" v-model="filterTo" class="filter-input" type="date"/>
                                </div>
                            </div>

                            <div v-if="filteredTransactions.length === 0" class="empty-state">
                                <div class="empty-state__title">{{ t('PFL002A_11') }}</div>
                            </div>

                            <table v-else class="data-table">
                                <thead>
                                <tr>
                                    <th>{{ t('PFL002A_35') }}</th>
                                    <th>{{ t('PFL002A_36') }}</th>
                                    <th>{{ t('PFL002A_37') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_18') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_38') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_55') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_56') }}</th>
                                    <th>{{ t('PFL002A_39') }}</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="tx in filteredTransactions" :key="tx.date + tx.symbol">
                                    <td>{{ tx.date }}</td>
                                    <td>
                                        <span v-if="tx.type === 'BUY'" class="badge badge--buy">{{ t('PFL002A_79') }}</span>
                                        <span v-else-if="tx.type === 'SELL'" class="badge badge--sell">{{ t('PFL002A_80') }}</span>
                                        <span v-else>{{ tx.type }}</span>
                                    </td>
                                    <td>{{ tx.symbol }}</td>
                                    <td class="cell-right">{{ formatQuantity(tx.quantity) }}</td>
                                    <td class="cell-right">{{ fmtMoney(tx.price) }}</td>
                                    <td class="cell-right">{{ fmtMoney(tx.amount) }}</td>
                                    <td class="cell-right">{{ fmtMoney(tx.fee) }}</td>
                                    <td>
                                        <span :class="'badge--' + tx.status" class="badge">
                                            {{ tx.status === 'filled' ? t('PFL002A_40') : t('PFL002A_41') }}
                                        </span>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Allocation tab -->
                <div v-if="activeTab === 'allocation'" class="tab-panel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_17') }} — {{ t('PFL002A_49') }}: {{ fmtMoney(livePortfolio.totalValue / 10) }}M {{ livePortfolio.currency }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="alloc-list">
                                <div v-for="a in allocation" :key="a.symbol" class="alloc-item">
                                    <div class="alloc-item__name">
                                        <strong>{{ a.symbol === 'CASH' ? t('PFL002A_58') : a.name }}</strong>
                                        <span class="alloc-item__sector">{{ a.sector }}</span>
                                    </div>
                                    <div>
                                        <div class="alloc-item__value">{{ fmtMoney(a.value) }}</div>
                                        <div class="alloc-item__pct">{{ a.pct.toFixed(1) }}%</div>
                                        <div class="alloc-bar">
                                            <div :style="{ background: a.color, width: Math.min(a.pct * 2, 100) + '%' }" class="alloc-bar__fill"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_59') }}</h2>
                        </div>
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('PFL002A_60') }}</th>
                                <th class="cell-right">{{ t('PFL002A_61') }}</th>
                                <th class="cell-right">{{ t('PFL002A_62') }}</th>
                                <th class="cell-right">{{ t('PFL002A_63') }}</th>
                                <th>{{ t('PFL002A_39') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="st in sectorTargets" :key="st.sector">
                                <td>{{ st.sector }}</td>
                                <td class="cell-right">{{ st.target.toFixed(1) }}%</td>
                                <td class="cell-right">{{ st.actual.toFixed(1) }}%</td>
                                <td class="cell-right">{{ st.actual - st.target >= 0 ? '+' : '' }}{{ (st.actual - st.target).toFixed(1) }}%</td>
                                <td>
                                    <span :class="'status-tag--' + st.status" class="status-tag">
                                        {{ st.status === 'overweight' ? t('PFL002A_64') : st.status === 'near' ? t('PFL002A_65') : t('PFL002A_66') }}
                                    </span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="rebalance-panel">
                        <h3>{{ t('PFL002A_67') }}</h3>
                        <div class="rebalance-summary">
                            <div class="rebalance-summary__item">
                                <span class="rebalance-summary__label">{{ t('PFL002A_71') }}</span>
                                <span class="rebalance-summary__value">{{ rebalance.totalTrades }}</span>
                            </div>
                            <div class="rebalance-summary__item">
                                <span class="rebalance-summary__label">{{ t('PFL002A_72') }}</span>
                                <span class="rebalance-summary__value">{{ fmtMoney(rebalance.net) }}</span>
                            </div>
                            <div class="rebalance-summary__item">
                                <span class="rebalance-summary__label">{{ t('PFL002A_73') }}</span>
                                <span class="rebalance-summary__value">{{ fmtMoney(rebalance.estFees) }}</span>
                            </div>
                        </div>
                        <div v-if="rebalance.trades.length > 0" class="trade-table">
                            <table class="data-table">
                                <thead>
                                <tr>
                                    <th>{{ t('PFL002A_70') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_69') }}</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="tr in rebalance.trades" :key="tr.sourceTarget">
                                    <td>{{ tr.sourceTarget }}</td>
                                    <td class="cell-right">{{ fmtMoney(Math.abs(tr.amount)) }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <button class="btn btn--primary" :disabled="rebalancing" @click="runRebalance()">
                            <span v-if="rebalancing" class="spinner"></span>{{ t('PFL002A_68') }}
                        </button>
                    </div>
                </div>

                <!-- Performance tab -->
                <div v-if="activeTab === 'performance'" class="tab-panel">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_92') }}</h2>
                        </div>
                        <div class="card__body">
                            <!-- Period chips -->
                            <div class="period-chips">
                                <button
                                    v-for="p in periodDefs"
                                    :key="p.id"
                                    :class="{ active: activePeriod === p.id }"
                                    class="period-chip"
                                    @click="setPeriod(p.id)"
                                >{{ t(p.key) }}</button>
                            </div>

                            <!-- Chart placeholder -->
                            <div :aria-label="t('PFL002A_92')" class="chart-placeholder" role="img" style="height: 300px;">
                                <div>{{ t('PFL002A_92') }} — {{ t('PFL002A_28') }} vs {{ t('PFL002A_29') }} (normalized base=100)</div>
                                <div class="chart-legend">
                                    <span class="chart-legend__item">
                                        <span class="chart-legend__line" style="background: var(--primary);"></span>{{ t('PFL002A_28') }}
                                    </span>
                                    <span class="chart-legend__item">
                                        <span class="chart-legend__line" style="background: var(--text-light);"></span>{{ t('PFL002A_29') }}
                                    </span>
                                </div>
                            </div>

                            <!-- Metric cards -->
                            <div class="metric-cards">
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.totalReturn >= 0 ? '+' : '' }}{{ performance.metrics.totalReturn.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_4') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.ytd >= 0 ? '+' : '' }}{{ performance.metrics.ytd.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_30') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.oneYear >= 0 ? '+' : '' }}{{ performance.metrics.oneYear.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_31') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.cagr3y >= 0 ? '+' : '' }}{{ performance.metrics.cagr3y.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_87') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.alpha >= 0 ? '+' : '' }}{{ performance.metrics.alpha.toFixed(2) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_88') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.beta.toFixed(2) }}</div>
                                    <div class="metric-card__label">{{ t('PFL002A_89') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.sharpe.toFixed(2) }}</div>
                                    <div class="metric-card__label">{{ t('PFL002A_90') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.maxDrawdown.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_91') }}</div>
                                </div>
                                <div class="metric-card">
                                    <div class="metric-card__value">{{ performance.metrics.volatility.toFixed(1) }}%</div>
                                    <div class="metric-card__label">{{ t('PFL002A_32') }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <!-- Delete Confirm Modal -->
            <div :class="{ active: deleteConfirmOpen }" class="modal-overlay modal--danger" @click.self="closeDeleteConfirm">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002A_93') }}</h2>
                        <button class="modal__close" @click="closeDeleteConfirm">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p>{{ t('PFL002A_95') }} <strong>{{ livePortfolio.name }}</strong> {{ t('PFL002A_94') }}</p>
                        <p class="modal-warning">{{ t('PFL002A_94') }} — {{ t('PFL002A_27') }}</p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteConfirm">{{ t('PFL002A_81') }}</button>
                        <button class="btn btn--danger" @click="handleConfirmDeletePortfolio">{{ t('PFL002A_7') }}</button>
                    </div>
                </div>
            </div>

            <!-- Add Position Modal -->
            <div :class="{ active: addPositionModalOpen }" class="modal-overlay" @click.self="closeAddPositionModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002A_10') }}</h2>
                        <button class="modal__close" @click="closeAddPositionModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL002A_37') }}</label>
                            <input v-model="newPosSymbol" class="form-input" placeholder="VCB" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL002A_37') }} {{ t('PFL002A_37').toLowerCase() }}</label>
                            <input v-model="newPosName" class="form-input" placeholder="Vietcombank" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL002A_18') }}</label>
                            <input v-model.number="newPosQty" class="form-input" type="number" min="1"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL002A_19') }}</label>
                            <input v-model.number="newPosAvgCost" class="form-input" type="number" min="0" step="100"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL002A_43') }}</label>
                            <input v-model.number="newPosPrice" class="form-input" type="number" min="0" step="100"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL002A_60') }}</label>
                            <input v-model="newPosSector" class="form-input" placeholder="Tài chính" type="text"/>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeAddPositionModal">{{ t('PFL002A_81') }}</button>
                        <button class="btn btn--primary" @click="handleAddPosition">{{ t('PFL002A_82') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import {useModalHost} from '@/composables/useModalHost'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import Pfl002bModal from '@/views/pfl/002/b/index.vue'
import './pfl002.style.css'
import {
    activePeriod,
    activeTab,
    addPositionModalOpen,
    allocation,
    cashPct,
    closeAddPositionModal,
    closeDeleteConfirm,
    closeEditPortfolio,
    confirmDeletePortfolio,
    confirmDeletePosition,
    dayChangePct,
    deleteConfirmOpen,
    deletePosition,
    editingName,
    exportExcel,
    exporting,
    fmtMoney,
    formatQuantity,
    initPortfolioData,
    livePortfolio,
    livePositions,
    loading,
    notFound,
    openAddPosition,
    openClosePosition,
    openDeletePortfolio,
    performance,
    periodDefs,
    positionGainPct,
    rebalance,
    rebalancing,
    recentActivity,
    retry,
    runRebalance,
    saveAddPosition,
    saveEditPortfolio,
    sectorTargets,
    setPeriod,
    setTab,
    showToast,
    t,
    tabDefs,
    toast,
    transactions,
    type Transaction,
    error,
    updatePortfolio
} from './pfl002.vm'

const {goBack} = useNavigationContext()
const modalHost = useModalHost()

const route = useRoute()
const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

// Khởi tạo dữ liệu danh mục theo portfolioId từ route query (PFL-001A → PFL-002A).
initPortfolioData(portfolioId.value)

// Khi portfolioId thay đổi (quay lại màn con với ID khác), tải lại dữ liệu tương ứng.
watch(portfolioId, (newId) => {
    initPortfolioData(newId)
})

// Transaction filters (local state)
const filterType = ref('all')
const filterSecurity = ref('')
const filterFrom = ref('')
const filterTo = ref('')

const filteredTransactions = computed<Transaction[]>(() => {
    return transactions.value.filter((tx: Transaction) => {
        if (filterType.value !== 'all' && tx.type !== filterType.value) return false
        if (filterSecurity.value.trim() && !tx.symbol.toLowerCase().includes(filterSecurity.value.trim().toLowerCase())) return false
        return true
    })
})

// Benchmark excess return
const excess = computed(() => {
    const bench = performance.value.benchmark
    const benchReturn = (bench[bench.length - 1] / bench[0] - 1) * 100
    return performance.value.metrics.totalReturn - benchReturn
})

// Add position form state
const newPosSymbol = ref('')
const newPosName = ref('')
const newPosQty = ref(0)
const newPosAvgCost = ref(0)
const newPosPrice = ref(0)
const newPosSector = ref('')

function handleAddPosition() {
    saveAddPosition(
        newPosSymbol.value,
        newPosName.value,
        newPosQty.value,
        newPosAvgCost.value,
        newPosPrice.value,
        newPosSector.value
    )
    // reset form
    newPosSymbol.value = ''
    newPosName.value = ''
    newPosQty.value = 0
    newPosAvgCost.value = 0
    newPosPrice.value = 0
    newPosSector.value = ''
}

function handleConfirmDeletePortfolio() {
    confirmDeletePortfolio()
    goBack()
}

async function handleEditPortfolio() {
    if (!portfolioId.value) return
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'EDIT', portfolioId: portfolioId.value},
            {
                saved: () => {
                    showToast(t('PFL002A_97'), 'success')
                    // Reload portfolio data
                    initPortfolioData(portfolioId.value)
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'editPortfolio'
        )
    } catch (error) {
        console.error('Failed to open edit portfolio modal:', error)
    }
}

// Template-bound refs/functions (invoked in template; read here to satisfy noUnusedLocals)
void closeAddPositionModal
void closeDeleteConfirm
void closeEditPortfolio
void confirmDeletePosition
void deletePosition
void editingName
void saveEditPortfolio
void showToast
void toast
void updatePortfolio
void handleAddPosition
void handleConfirmDeletePortfolio
void handleEditPortfolio
</script>

<style scoped src="./pfl002.style.css"></style>
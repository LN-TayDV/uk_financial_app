<template>
    <screen-template
        screen-id="PFL002"
        :title="portfolio.name + ' — ' + t('PFL002A_1')"
        :subtitle="t('PFL002A_23') + ': ' + portfolio.name + ' · ' + portfolio.currency"
    >
        <template #actions>
            <button class="btn btn--outline" @click="openEditPortfolio()">{{ t('PFL002A_6') }}</button>
            <button class="btn btn--danger" @click="openDeletePortfolio()">{{ t('PFL002A_7') }}</button>
            <button class="btn btn--outline" :disabled="exporting" @click="exportExcel()">
                <span v-if="exporting" class="spinner"></span>{{ t('PFL002A_50') }}
            </button>
        </template>

        <div class="pfl002">
            <!-- Breadcrumb & back -->
            <div class="header">
                <div class="header__left">
                    <nav class="breadcrumb">
                        <a @click="goBack">{{ t('PFL002A_74') }}</a>
                        <span> / </span>
                        <span>{{ t('PFL002A_1') }}</span>
                    </nav>
                    <div>
                        <button class="btn--back" @click="goBack">← {{ t('PFL002A_21') }}</button>
                    </div>
                </div>
            </div>

            <!-- Loading skeleton -->
            <template v-if="loading">
                <span class="skeleton-line" style="width: 100%; height: 14px; margin-bottom: 12px;">{{ t('PFL002A_22') }}</span>
                <div class="kpi-strip">
                    <div v-for="i in 4" :key="i" class="skeleton-line skeleton-kpi"></div>
                </div>
                <div class="skeleton-line skeleton-card"></div>
            </template>

            <!-- Error state -->
            <div v-else-if="error" class="error-state" role="alert">
                <p class="error-state__message">{{ t('PFL002A_12') }}</p>
                <button class="btn btn--outline" @click="retry()">{{ t('PFL002A_13') }}</button>
            </div>

            <template v-else>
                <!-- KPI Strip -->
                <section class="kpi-strip" role="region" aria-live="polite">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_2') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(portfolio.totalValue) }} {{ portfolio.currency }}</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ portfolio.gainPct.toFixed(2) }}% {{ t('PFL002A_27').toLowerCase() }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_3') }}</div>
                        <div class="kpi-card__value kpi-card__value--positive">+{{ fmtMoney(portfolio.totalGain) }} {{ portfolio.currency }}</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ portfolio.gainPct.toFixed(2) }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_4') }}</div>
                        <div class="kpi-card__value kpi-card__value--positive">+{{ performance.metrics.totalReturn.toFixed(1) }}%</div>
                        <div class="kpi-card__detail kpi-card__detail--positive">▲ {{ excess.toFixed(1) }}% {{ t('PFL002A_29').toLowerCase() }} · {{ t('PFL002A_25') }}: +{{ performance.metrics.ytd.toFixed(1) }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('PFL002A_26') }}</div>
                        <div class="kpi-card__value">{{ portfolio.positionCount }}</div>
                        <div class="kpi-card__detail">{{ portfolio.positionCount }} {{ t('PFL002A_15').toLowerCase() }} · {{ fmtMoney(portfolio.cashBalance) }} {{ t('PFL002A_58').toLowerCase() }}</div>
                    </div>
                </section>

                <!-- Tabs -->
                <div class="tabs" role="tablist">
                    <button
                        v-for="def in tabDefs"
                        :key="def.id"
                        class="tab"
                        :class="{ active: activeTab === def.id }"
                        role="tab"
                        @click="setTab(def.id)"
                    >{{ t(def.key) }}</button>
                </div>

                <!-- Overview tab -->
                <div v-if="activeTab === 'overview'">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_24') }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="chart-placeholder" role="img" :aria-label="t('PFL002A_24')">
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
                                    <span class="badge" :class="'badge--' + act.status">
                                        {{ act.status === 'filled' ? t('PFL002A_40') : t('PFL002A_41') }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Positions tab -->
                <div v-if="activeTab === 'positions'">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_42') }} ({{ positions.length }} {{ t('PFL002A_37').toLowerCase() }})</h2>
                            <button class="btn btn--primary" @click="openAddPosition()">+ {{ t('PFL002A_8') }}</button>
                        </div>

                        <div v-if="positions.length === 0" class="empty-state">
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
                                <tr v-for="pos in positions" :key="pos.symbol">
                                    <td>
                                        <strong>{{ pos.symbol }}</strong>
                                        <div style="color: var(--text-light); font-size: 12px;">{{ pos.name }}</div>
                                    </td>
                                    <td class="cell-right">{{ formatQuantity(pos.quantity) }}</td>
                                    <td class="cell-right">{{ fmtMoney(pos.avgCost) }}</td>
                                    <td class="cell-right">{{ fmtMoney(pos.currentPrice) }}</td>
                                    <td class="cell-right">{{ fmtMoney(pos.marketValue) }}</td>
                                    <td class="cell-right">{{ pos.weight.toFixed(2) }}%</td>
                                    <td class="cell-right amount--positive">+{{ fmtMoney(pos.unrealizedGain) }}</td>
                                    <td class="cell-right" :class="positionGainPct(pos) >= 0 ? 'amount--positive' : 'amount--negative'">
                                        {{ positionGainPct(pos) >= 0 ? '+' : '' }}{{ positionGainPct(pos).toFixed(2) }}%
                                    </td>
                                    <td class="cell-right" :class="pos.dayPct >= 0 ? 'amount--positive' : 'amount--negative'">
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
                                    <td class="cell-right">{{ fmtMoney(portfolio.cashBalance) }}</td>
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
                                    <td class="cell-right">{{ fmtMoney(portfolio.totalValue) }}</td>
                                    <td class="cell-right">100%</td>
                                    <td class="cell-right amount--positive">+{{ fmtMoney(portfolio.totalGain) }}</td>
                                    <td class="cell-right amount--positive">+{{ portfolio.gainPct.toFixed(2) }}%</td>
                                    <td class="cell-right" :class="dayChangePct >= 0 ? 'amount--positive' : 'amount--negative'">
                                        {{ dayChangePct >= 0 ? '+' : '' }}{{ dayChangePct.toFixed(2) }}%
                                    </td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Transactions tab -->
                <div v-if="activeTab === 'transactions'">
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
                                    <input id="pfl002-filter-security" v-model="filterSecurity" type="text" class="filter-input" placeholder="VCB" />
                                </div>
                                <div class="filter-group">
                                    <label for="pfl002-filter-from">{{ t('PFL002A_53') }}</label>
                                    <input id="pfl002-filter-from" v-model="filterFrom" type="date" class="filter-input" />
                                </div>
                                <div class="filter-group">
                                    <label for="pfl002-filter-to">{{ t('PFL002A_54') }}</label>
                                    <input id="pfl002-filter-to" v-model="filterTo" type="date" class="filter-input" />
                                </div>
                            </div>

                            <div v-if="transactions.length === 0" class="empty-state">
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
                                            <span class="badge" :class="'badge--' + tx.status">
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
                <div v-if="activeTab === 'allocation'">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_17') }} — {{ t('PFL002A_49') }}: {{ fmtMoney(portfolio.totalValue / 10) }}M {{ portfolio.currency }}</h2>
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
                                            <div class="alloc-bar__fill" :style="{ background: a.color, width: Math.min(a.pct * 2, 100) + '%' }"></div>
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
                                        <span class="status-tag" :class="'status-tag--' + st.status">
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
                                <span class="rebalance-summary__value">{{ fmtMoney(rebalance.net) }} {{ portfolio.currency }}</span>
                            </div>
                            <div class="rebalance-summary__item">
                                <span class="rebalance-summary__label">{{ t('PFL002A_73') }}</span>
                                <span class="rebalance-summary__value">{{ fmtMoney(rebalance.estFees) }} {{ portfolio.currency }}</span>
                            </div>
                        </div>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('PFL002A_36') }}</th>
                                    <th>{{ t('PFL002A_70') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_69') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(tr, idx) in rebalance.trades" :key="idx">
                                    <td>
                                        <span class="badge" :class="tr.side === 'BUY' ? 'badge--buy' : 'badge--sell'">
                                            {{ tr.side === 'BUY' ? t('PFL002A_79') : t('PFL002A_80') }}
                                        </span>
                                    </td>
                                    <td>{{ tr.sourceTarget }}</td>
                                    <td class="cell-right" :class="tr.amount >= 0 ? 'amount--positive' : 'amount--negative'">
                                        {{ tr.amount >= 0 ? '+' : '' }}{{ fmtMoney(tr.amount) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <button class="btn btn--success" :disabled="rebalancing" @click="runRebalance()">
                            <span v-if="rebalancing" class="spinner"></span>{{ t('PFL002A_68') }}
                        </button>
                    </div>
                </div>

                <!-- Performance tab -->
                <div v-if="activeTab === 'performance'">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('PFL002A_24') }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="period-chips" role="group">
                                <button
                                    v-for="def in periodDefs"
                                    :key="def.id"
                                    class="period-chip"
                                    :class="{ active: activePeriod === def.id }"
                                    @click="setPeriod(def.id)"
                                >{{ t(def.key) }}</button>
                            </div>

                            <div class="chart-placeholder" role="img" :aria-label="t('PFL002A_24')">
                                <div>
                                    {{ t('PFL002A_28') }}: {{ performance.portfolio.join(' → ') }} | {{ t('PFL002A_29') }}: {{ performance.benchmark.join(' → ') }} ({{ t('PFL002A_75') }}: {{ t('PFL002A_76') }})
                                </div>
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
                </div>
            </template>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './pfl002.style.css'
import {
    t,
    portfolio, positions, transactions, recentActivity, performance,
    allocation, sectorTargets, rebalance,
    loading, error, activeTab, activePeriod, exporting, rebalancing,
    tabDefs, periodDefs,
    setTab, setPeriod, retry, exportExcel, runRebalance,
    openAddPosition, openClosePosition, openEditPortfolio, openDeletePortfolio,
    fmtMoney, formatQuantity, positionGainPct, cashPct, dayChangePct,
    type Transaction
} from './pfl002.vm'

const router = useRouter()

// Transaction filters (local state)
const filterType = ref('all')
const filterSecurity = ref('')
const filterFrom = ref('')
const filterTo = ref('')

const filteredTransactions = computed<Transaction[]>(() => {
    return transactions.value.filter(tx => {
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

function goBack() {
    router.push({ name: 'PFL001' })
}
</script>

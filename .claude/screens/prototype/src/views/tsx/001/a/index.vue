<template>
    <screen-template :title="tabTitle" screen-id="TSX001A" :subtitle="tabSubtitle">
        <div :class="{ 'is-loading': isLoading }" class="tsx001">
            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
            <p class="provenance-notice">{{ t('TSX001A_PROV_NOTICE') }}</p>

            <!-- Command Bar (Z-CMD) — bộ lọc dùng chung cho cả 3 tab -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ tabTitle }}</h1>
                    <p class="tsx-shared-subtitle">{{ tabSubtitle }}</p>
                </div>
                <div class="tsx-shared-header-right">
                    <!-- Tab navigation -->
                    <div class="tsx-shared-tabs" role="tablist" aria-label="Chọn tab workspace">
                        <button
                            v-for="tab in tabs"
                            :key="tab.id"
                            class="tsx-shared-tab"
                            :class="{'tsx-shared-tab--active': activeTab === tab.id}"
                            :aria-selected="activeTab === tab.id"
                            role="tab"
                            @click="setActiveTab(tab.id)"
                        >{{ tab.label }}</button>
                    </div>

                    <!-- Bộ lọc dải kỳ (dùng chung) -->
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX001A_FILTER_FROM') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="fromPeriod"
                                :disabled="isLoading"
                                @change="onFromChange"
                            >
                                <option v-for="p in availablePeriods" :key="`from-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX001A_FILTER_TO') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="toPeriod"
                                :disabled="isLoading"
                                @change="onToChange"
                            >
                                <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>
                        <label class="tsx-shared-field tsx-shared-checkbox">
                            <input
                                type="checkbox"
                                :checked="certifiedOnly"
                                :disabled="isLoading"
                                @change="onCertifiedToggle"
                            />
                            <span>{{ t('TSX001A_FILTER_CERTIFIED_ONLY') }}</span>
                        </label>
                    </div>

                    <!-- Hành động theo tab -->
                    <div class="tsx-shared-actions">
                        <button
                            v-if="isTab('overview')"
                            class="tsx-shared-btn tsx-shared-btn--outline"
                            type="button"
                            @click="setActiveTab('matrix')"
                        >{{ t('TSX001A_ACTION_MATRIX') }}</button>
                        <button
                            v-if="isTab('overview')"
                            class="tsx-shared-btn tsx-shared-btn--outline"
                            type="button"
                            @click="goCompare"
                        >{{ t('TSX001A_ACTION_COMPARE') }}</button>
                        <button
                            v-if="isTab('overview')"
                            class="tsx-shared-btn tsx-shared-btn--primary"
                            type="button"
                            @click="goExport"
                        >{{ t('TSX001A_ACTION_EXPORT') }}</button>
                        <button
                            v-if="activeTab === 'matrix'"
                            class="tsx-shared-btn tsx-shared-btn--outline"
                            type="button"
                            @click="setActiveTab('overview')"
                        >{{ t('TSX001A_ACTION_BACK_TO_OVERVIEW') }}</button>
                        <button
                            v-if="activeTab === 'matrix'"
                            class="tsx-shared-btn tsx-shared-btn--primary"
                            type="button"
                            @click="setActiveTab('variance')"
                        >{{ t('TSX001A_ACTION_TO_VARIANCE') }}</button>
                        <button
                            v-if="activeTab === 'variance'"
                            class="tsx-shared-btn tsx-shared-btn--outline"
                            type="button"
                            @click="setActiveTab('overview')"
                        >{{ t('TSX001A_ACTION_BACK_TO_OVERVIEW') }}</button>
                    </div>

                    <!-- FX chỉ hiển thị ở tab Overview -->
                    <button
                        v-if="isTab('overview')"
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        @click="goFx"
                    >{{ t('TSX001A_ACTION_FX') }}</button>
                </div>
            </header>

            <!-- Loading / Error / Empty (dùng chung) -->
            <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="getStateLabel">
                <div class="tsx-shared-skeleton"></div>
                <div class="tsx-shared-skeleton"></div>
            </div>
            <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">{{ t('TSX001A_RETRY') }}</button>
            </div>
            <div v-else-if="isEmpty" class="tsx-shared-empty">
                <p class="tsx-shared-empty__title">{{ t('TSX001A_EMPTY') }}</p>
                <p class="tsx-shared-empty__hint">{{ t('TSX001A_EMPTY_HINT') }}</p>
            </div>

            <!-- Content (Z-WORK) -->
            <div v-else class="tsx001-content">

                <!-- ============ TAB: TỔNG QUAN (overview) ============ -->
                <section v-if="isTab('overview')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-kpi-heading">
                    <h2 id="tsx001-kpi-heading" class="tsx-shared-section-title">{{ t('TSX001A_SECTION_KPI') }} <span class="evidence-badge evidence--derived">DERIVED</span></h2>
                    <div class="kpi-row" role="list" :aria-label="t('TSX001A_SECTION_KPI')">
                        <article v-for="tile in kpiTiles" :key="tile.key" class="kpi-tile" role="listitem">
                            <header class="kpi-tile__head">
                                <span class="kpi-tile__label">{{ tile.label }} <span class="evidence-badge evidence--finref">FINANCIAL_REFERENCE</span></span>
                                <span class="badge" :class="tile.certStatus === 'Đã chốt' ? 'badge--ok' : 'badge--warn'">{{ certLabel(tile.certStatus) }}</span>
                            </header>
                            <p class="kpi-tile__value">{{ fmtValue(tile.value, tile.unit, tile.scale) }}</p>
                            <p class="kpi-tile__delta" :class="deltaClass(tile.deltaPct)">{{ fmtDelta(tile.deltaPct) }}</p>
                            <p v-if="tile.zone" class="kpi-tile__zone">{{ zoneLabel(tile.zone) }} <span class="evidence-badge evidence--finref">FINANCIAL_REFERENCE</span></p>
                            <button class="btn btn--ghost btn--sm" type="button" @click="openExplain(tile.explainCode)">{{ t('TSX001A_EXPLAIN_OPEN') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></button>
                            <button class="btn btn--ghost btn--sm" type="button" :title="t('TSX001A_DETAIL_HINT')" @click="openMetricDetailFor(tile.metricCode, tile.periodId ?? undefined)">{{ t('TSX001A_DETAIL_OPEN') }} <span class="evidence-badge evidence--mock">MOCK</span></button>
                        </article>
                    </div>
                </section>

                <section v-if="isTab('overview')" class="tsx-shared-grid-2">
                    <!-- Chart -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-chart-heading">
                        <h2 id="tsx001-chart-heading" class="tsx-shared-section-title">{{ t('TSX001A_SECTION_CHART') }} <span class="evidence-badge evidence--derived">DERIVED</span></h2>
                        <svg class="tsx-chart" :viewBox="`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`" role="img" :aria-label="t('TSX001A_SECTION_CHART')">
                            <title>{{ t('TSX001A_SECTION_CHART') }}</title>
                            <line class="tsx-chart__axis" :x1="28" :y1="CHART_HEIGHT - 28" :x2="CHART_WIDTH - 28" :y2="CHART_HEIGHT - 28" />
                            <polyline v-for="series in chartSeries" :key="series.key" class="tsx-chart__line" :points="series.points.map(p => `${p.x},${p.y}`).join(' ')" :style="{stroke: series.color}" />
                        </svg>
                        <ul class="tsx-legend">
                            <li v-for="series in chartSeries" :key="series.key" class="tsx-legend__item">
                                <span class="tsx-legend__swatch" :style="{background: series.color}" aria-hidden="true"></span>
                                <span>{{ series.label }} <span class="evidence-badge evidence--finref">FINANCIAL_REFERENCE</span></span>
                            </li>
                        </ul>
                    </section>

                    <!-- Explain card -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-explain-heading">
                        <h2 id="tsx001-explain-heading" class="tsx-shared-section-title">{{ t('TSX001A_SECTION_EXPLAIN') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></h2>
                        <div v-if="explainLoading" class="explain-loading">{{ t('TSX001A_EXPLAIN_LOADING') }}</div>
                        <div v-else-if="explainError" class="explain-error">{{ explainError }}</div>
                        <div v-else-if="explainCard">
                            <p class="explain__decision">{{ explainCard.decisionLine }}</p>
                            <p class="explain__formula">
                                <span class="explain__label">{{ t('TSX001A_EXPLAIN_FORMULA') }}</span>
                                {{ explainCard.formula }}
                            </p>
                            <h3 class="explain__label">{{ t('TSX001A_EXPLAIN_INPUTS') }}</h3>
                            <dl class="explain-defs">
                                <div v-for="(input, idx) in explainCard.inputs" :key="idx" class="explain-defs__row">
                                    <dt>{{ input.label }}</dt>
                                    <dd>{{ input.value }}</dd>
                                </div>
                            </dl>
                            <p class="explain__note">
                                <span class="explain__label">{{ t('TSX001A_EXPLAIN_NOTE') }}</span>
                                {{ explainCard.note }}
                            </p>
                            <p><span class="badge badge--warn">{{ t('TSX001A_EXPLAIN_STUB') }}</span></p>
                            <button class="btn btn--ghost" type="button" @click="closeExplain">{{ t('TSX001A_EXPLAIN_CLOSE') }}</button>
                        </div>
                        <div v-else class="explain-stub">{{ t('TSX001A_EXPLAIN_STUB') }}</div>
                    </section>
                </section>

                <!-- Metric table (native table per mock) -->
                <section v-if="isTab('overview')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-matrix-heading">
                    <h2 id="tsx001-matrix-heading" class="tsx-shared-section-title">{{ t('TSX001A_SECTION_TABLE') }} <span class="evidence-badge evidence--mock">MOCK</span></h2>
                    <div class="tsx-shared-table-scroll">
                        <table class="tsx-shared-table tsx-shared-table--left">
                            <caption class="tsx-shared-sr-only">{{ t('TSX001A_SECTION_TABLE') }}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('TSX001A_CATALOG_ACTIVE') }}</th>
                                    <th v-for="p in orderedPeriodIds" :key="p" scope="col">{{ p }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in metricRows" :key="row.code">
                                    <th scope="row">{{ row.label }}</th>
                                    <td v-for="(val, idx) in row.values" :key="`${row.code}-${idx}`" :class="val == null ? 'is-missing' : ''">
                                        {{ val == null ? '—' : fmtValue(val, row.unit as MetricUnit, row.scale) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p class="section-note">{{ t('TSX001A_MISSING_VALUE') }} = {{ t('TSX001A_NO_VALUE') }} <span class="evidence-badge evidence--mock">MOCK</span></p>
                </section>

                <!-- Available metrics catalog -->
                <section v-if="isTab('overview')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-catalog-heading">
                    <h2 id="tsx001-catalog-heading" class="tsx-shared-section-title">{{ t('TSX001A_CATALOG_ACTIVE') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></h2>
                    <p v-if="!activeMetrics.length" class="tsx-shared-muted">{{ t('TSX001A_CATALOG_NONE') }}</p>
                    <ul v-else class="tsx-shared-list metric-list">
                        <li v-for="m in activeMetrics" :key="m.code" class="metric-list__item">
                            <span class="metric-code">{{ m.code }}</span>
                            <span class="metric-name">{{ m.name }}</span>
                            <span class="metric-meta">{{ m.group }} · {{ m.phase }}</span>
                        </li>
                    </ul>
                </section>

                <!-- ============ TAB: MA TRẬN CHỈ TIÊU (matrix, nội dung TSX-002a) ============ -->
                <section v-else-if="isTab('matrix')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-data-status-heading">
                    <h2 id="tsx002-data-status-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SECTION_DATA_STATUS') }} <span class="evidence-badge evidence--mock">MOCK</span></h2>
                    <p class="tsx-shared-hint">
                        <span class="tsx-shared-data-badge" :class="dataStatusBadgeClass(overallDataStatus)">
                            {{ dataStatusLabel(overallDataStatus) }}
                        </span>
                        {{ dataStatusNotice }}
                    </p>
                </section>

                <section v-else-if="isTab('matrix')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-matrix-heading">
                    <h2 id="tsx002-matrix-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SECTION_MATRIX') }} <span class="evidence-badge evidence--derived">DERIVED</span></h2>
                    <div class="tsx-shared-table-scroll">
                        <table class="tsx-shared-table">
                            <caption class="tsx-shared-sr-only">{{ t002('TSX002A_SECTION_MATRIX') }}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{{ t002('TSX002A_SECTION_MATRIX') }}</th>
                                    <th v-for="p in orderedPeriodIds" :key="p" scope="col">
                                        <span class="tsx-shared-period">{{ p }}</span>
                                        <span class="tsx-shared-badge" :class="certStatusByPeriod.get(p) === 'Đã chốt' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'">
                                            {{ certLabel(certStatusByPeriod.get(p) ?? '') }}
                                        </span>
                                        <span class="tsx-shared-badge tsx-shared-badge--inline" :class="dataStatusBadgeClass(dataStatusByPeriod.get(p) ?? null)">
                                            {{ dataStatusLabel(dataStatusByPeriod.get(p) ?? null) }}
                                        </span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in matrixRows" :key="row.code">
                                    <th scope="row">
                                        <span class="tsx-shared-metric-code">{{ row.code }}</span>
                                        <span class="tsx-shared-metric-label">{{ row.label }}</span>
                                        <span v-if="row.modelLabel" class="tsx-shared-model-label">{{ row.modelLabel }}</span>
                                    </th>
                                    <td
                                        v-for="(cell, idx) in row.cells"
                                        :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                        class="tsx002-cell"
                                        :class="[
                                            cell.level !== undefined ? `tsx-shared-heat-level-${cell.level}` : '',
                                            cell.missing ? 'tsx-shared-heat-missing' : ''
                                        ]"
                                        :title="cellTitle(row.code, cell, orderedPeriodIds[idx])"
                                    >
                                        <button
                                            class="tsx002-cell__open"
                                            type="button"
                                            :title="t002('TSX002A_DETAIL_HINT')"
                                            @click="openMetricDetailFor(row.code, orderedPeriodIds[idx])"
                                        >
                                            {{ fmtValue(cell.value, row.unit as MetricUnit, 1) }}
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section v-else-if="isTab('matrix')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-legend-heading">
                    <h2 id="tsx002-legend-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SECTION_LEGEND') }} <span class="evidence-badge evidence--derived">DERIVED</span></h2>
                    <ul class="tsx002-legend">
                        <li class="tsx002-legend__item">
                            <span class="tsx002-legend__swatch tsx-shared-heat-level-0"></span>
                            <span>{{ t002('TSX002A_LEGEND_LOW') }}</span>
                        </li>
                        <li class="tsx002-legend__item">
                            <span class="tsx002-legend__swatch tsx-shared-heat-level-1"></span>
                            <span>{{ t002('TSX002A_LEGEND_MEDIUM_LOW') }}</span>
                        </li>
                        <li class="tsx002-legend__item">
                            <span class="tsx002-legend__swatch tsx-shared-heat-level-2"></span>
                            <span>{{ t002('TSX002A_LEGEND_MEDIUM_HIGH') }}</span>
                        </li>
                        <li class="tsx002-legend__item">
                            <span class="tsx002-legend__swatch tsx-shared-heat-level-3"></span>
                            <span>{{ t002('TSX002A_LEGEND_HIGH') }}</span>
                        </li>
                    </ul>
                    <p class="tsx-shared-hint">{{ t002('TSX002A_LEGEND_NOTE') }}</p>
                </section>

                <!-- Provenance: công thức · nguồn · phạm vi · giới hạn -->
                <section v-else-if="isTab('matrix')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-prov-heading">
                    <h2 id="tsx002-prov-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SECTION_PROVENANCE') }} <span class="evidence-badge evidence--finref">FINANCIAL_REFERENCE</span></h2>
                    <div class="tsx002-prov-grid">
                        <article
                            v-for="pack in packProvenance"
                            :key="pack.pack"
                            class="tsx002-prov-card"
                        >
                            <h3 class="tsx-shared-subsection-title">{{ pack.packLabel }}</h3>
                            <dl class="tsx-shared-deflist">
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t002('TSX002A_PROV_MODEL') }}</dt>
                                    <dd class="tsx002-prov-text">{{ pack.label ?? '—' }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t002('TSX002A_PROV_FORMULA') }}</dt>
                                    <dd class="tsx002-prov-formula">{{ pack.formula ?? '—' }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t002('TSX002A_PROV_SOURCE') }}</dt>
                                    <dd class="tsx002-prov-text">{{ pack.source ?? '—' }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t002('TSX002A_PROV_SCOPE') }}</dt>
                                    <dd class="tsx002-prov-text">{{ pack.scope ?? '—' }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t002('TSX002A_PROV_LIMITATIONS') }}</dt>
                                    <dd class="tsx002-prov-text">{{ pack.limitations ?? '—' }}</dd>
                                </div>
                            </dl>
                        </article>
                    </div>
                </section>

                <!-- Nguồn dữ liệu của từng kỳ -->
                <section v-else-if="isTab('matrix')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-source-heading">
                    <h2 id="tsx002-source-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SOURCE_OF_PERIOD') }} <span class="evidence-badge evidence--mock">MOCK</span></h2>
                    <ul class="tsx-shared-list">
                        <li v-for="src in periodSources" :key="src.periodId" class="tsx002-source-row">
                            <span class="tsx-shared-period">{{ src.periodId }}</span>
                            <span class="tsx002-source-text">
                                {{ src.sourceLabel ?? '—' }}
                                <template v-if="src.entityName"> · {{ src.entityName }}</template>
                                <template v-if="src.accountingStandard">
                                    · {{ t002('TSX002A_SOURCE_STANDARD') }}: {{ src.accountingStandard }}
                                </template>
                                <template v-if="src.currency">
                                    · {{ t002('TSX002A_SOURCE_CURRENCY') }}: {{ src.currency }}
                                </template>
                                <template v-if="src.filedAt">
                                    · {{ t002('TSX002A_SOURCE_FILED_AT') }}: {{ src.filedAt }}
                                </template>
                                <template v-if="src.periodEnd">
                                    · {{ t002('TSX002A_SOURCE_PERIOD_END') }}: {{ src.periodEnd }}
                                </template>
                            </span>
                        </li>
                    </ul>
                </section>

                <!-- Danh mục nguồn ngoài -->
                <section
                    v-else-if="activeTab === 'matrix' && sourceCatalogView.length"
                    class="tsx-shared-section tsx-shared-card"
                    aria-labelledby="tsx002-source-catalog-heading"
                >
                    <h2 id="tsx002-source-catalog-heading" class="tsx-shared-section-title">{{ t002('TSX002A_SECTION_SOURCE_CATALOG') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></h2>
                    <ul class="tsx-shared-list">
                        <li v-for="cat in sourceCatalogView" :key="cat.sourceId" class="tsx002-catalog-row">
                            <span class="tsx-shared-period">{{ cat.sourceId }}</span>
                            <span class="tsx002-catalog-text">
                                {{ cat.label }}
                                <template v-if="cat.accountingStandard">
                                    · {{ t002('TSX002A_SOURCE_STANDARD') }}: {{ cat.accountingStandard }}
                                </template>
                                <template v-if="cat.currency">
                                    · {{ t002('TSX002A_SOURCE_CURRENCY') }}: {{ cat.currency }}
                                </template>
                                <template v-if="cat.periodGrain">
                                    · {{ cat.periodGrain }}
                                </template>
                                <template v-if="cat.mappedCodeCount">
                                    · {{ t002('TSX002A_SOURCE_CATALOG_MAPPED') }}: {{ cat.mappedCodeCount }}
                                </template>
                                <template v-if="cat.requiredParams.length">
                                    · {{ t002('TSX002A_SOURCE_CATALOG_PARAMS') }}:
                                    {{ cat.requiredParams.map(p => p.name).join(', ') }}
                                </template>
                                <template v-if="cat.sourceReference">
                                    · {{ cat.sourceReference }}
                                </template>
                                <template v-if="cat.licenseNote">
                                    · {{ cat.licenseNote }}
                                </template>
                                <template v-if="cat.limitations">
                                    · {{ t002('TSX002A_SOURCE_CATALOG_LIMITATIONS') }}: {{ cat.limitations }}
                                </template>
                            </span>
                        </li>
                    </ul>
                </section>

                <!-- ============ TAB: BIẾN ĐỘNG THEO KỲ (variance, nội dung TSX-002b) ============ -->
                <section v-else-if="isTab('variance')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002b-variance-heading">
                    <h2 id="tsx002b-variance-heading" class="tsx-shared-section-title">{{ t002b('TSX002B_SECTION_VARIANCE') }}</h2>
                    <div class="tsx-shared-table-scroll">
                        <table class="tsx-shared-table">
                            <caption class="tsx-shared-sr-only">{{ t002b('TSX002B_SECTION_VARIANCE') }}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{{ t002b('TSX002B_SECTION_VARIANCE') }}</th>
                                    <th v-for="p in orderedPeriodIds" :key="p" scope="col">{{ p }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in varianceRows" :key="row.code">
                                    <th scope="row">
                                        <span class="tsx-shared-metric-code">{{ row.code }}</span>
                                        <span class="tsx-shared-metric-label">{{ row.label }}</span>
                                    </th>
                                    <td
                                        v-for="(cell, idx) in row.cells"
                                        :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                        :class="['tsx-shared-delta', deltaClass(cell.deltaPct), cell.missing ? 'is-missing' : '']"
                                        :title="cell.missing ? t002b('TSX002B_MISSING') : undefined"
                                    >
                                        {{ fmtDelta(cell.deltaPct) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p class="tsx-shared-hint">{{ t002b('TSX002B_METHOD') }}</p>
                </section>

                <section v-else-if="isTab('variance')" class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002b-highlight-heading">
                    <h2 id="tsx002b-highlight-heading" class="tsx-shared-section-title">{{ t002b('TSX002B_SECTION_HIGHLIGHT') }}</h2>
                    <p v-if="!highlights.length" class="tsx-shared-muted">{{ t002b('TSX002B_HIGHLIGHT_EMPTY') }}</p>
                    <div v-else class="tsx-shared-table-scroll">
                        <table class="tsx-shared-table">
                            <caption class="tsx-shared-sr-only">{{ t002b('TSX002B_SECTION_HIGHLIGHT') }}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{{ t002b('TSX002B_HIGHLIGHT_RANK') }}</th>
                                    <th scope="col">{{ t002b('TSX002B_HIGHLIGHT_METRIC') }}</th>
                                    <th scope="col">{{ t002b('TSX002B_HIGHLIGHT_PERIOD') }}</th>
                                    <th scope="col">{{ t002b('TSX002B_HIGHLIGHT_DELTA') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in highlights" :key="`${item.code}-${item.periodId}`">
                                    <th scope="row">{{ index + 1 }}</th>
                                    <td>
                                        <span class="tsx-shared-metric-code">{{ item.code }}</span>
                                        <span class="tsx-shared-metric-label">{{ item.label }}</span>
                                    </td>
                                    <td>{{ item.periodId }}</td>
                                    <td :class="deltaClass(item.deltaPct)">{{ fmtDelta(item.deltaPct) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

            </div>

            <!-- Footer (Z-ACTION) -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">
                    {{ tabActionHint }}
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX001A_MOCK_NOTICE') }}</span>
                </p>
                <div class="tsx-shared-action-bar__buttons">
                    <button
                        v-if="isTab('overview')"
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        @click="goFx"
                    >{{ t('TSX001A_ACTION_FX') }}</button>
                </div>
            </footer>

            <!-- Explain Card Modal -->
            <div v-if="explainOpen" class="explain-modal" role="dialog" aria-modal="true" aria-labelledby="explain-title">
                <div class="explain-card">
                    <header class="explain-header">
                        <h3 id="explain-title">{{ t('TSX001A_SECTION_EXPLAIN') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span></h3>
                        <button class="explain-close" @click="closeExplain" aria-label="Close">✕</button>
                    </header>
                    <div v-if="explainLoading" class="explain-loading">{{ t('TSX001A_EXPLAIN_LOADING') }}</div>
                    <div v-else-if="explainError" class="explain-error">{{ explainError }}</div>
                    <div v-else-if="explainCard">
                        <dl class="explain-defs">
                            <div><dt>{{ t('TSX001A_EXPLAIN_FORMULA') }}</dt><dd class="explain-formula">{{ explainCard.formula }}</dd></div>
                            <div><dt>{{ t('TSX001A_EXPLAIN_INPUTS') }}</dt><dd class="explain-inputs">{{ explainCard.inputs?.join(', ') || t('TSX001A_NO_EXPLAIN') }}</dd></div>
                            <div><dt>{{ t('TSX001A_EXPLAIN_NOTE') }}</dt><dd class="explain-note">{{ explainCard.note }}</dd></div>
                        </dl>
                    </div>
                    <div v-else class="explain-stub">{{ t('TSX001A_EXPLAIN_STUB') }}</div>
                </div>
            </div>

            <!-- Metric Detail Workspace -->
            <MetricDetailWorkspace
                :open="detailOpen"
                :detail="detailData"
                :definitions="detailDefinitions"
                :loading="detailState === 'LOADING'"
                :error="detailError"
                :active-tab="detailTab"
                @update:active-tab="onDetailTabChange"
                @close="closeMetricDetail"
                @pick="pickMetric"
                @change-period="changeDetailPeriod"
                @open-metric="openMetricAt"
            />
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, onMounted, watch} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import MetricDetailWorkspace from '@/components/tsx/MetricDetailWorkspace.vue'
import type {TsxDetailTab} from '@/views/tsx/tsxMetricDetail'
import {
    changeDetailPeriod,
    closeMetricDetail,
    detailData,
    detailDefinitions,
    detailError,
    detailOpen,
    detailState,
    detailTab,
    openMetricAt,
    pickMetric,
} from '@/views/tsx/tsxMetricDetailState'
import type {MetricUnit} from './tsx001.vm'
import {
    activeMetrics,
    activeTab,
    availablePeriods,
    certLabel,
    certifiedOnly,
    CHART_HEIGHT,
    CHART_WIDTH,
    chartSeries,
    closeExplain,
    certStatusByPeriod,
    dataStatusBadgeClass,
    dataStatusByPeriod,
    dataStatusLabel,
    dataStatusNotice,
    overallDataStatus,
    deltaClass,
    fmtDelta,
    fmtValue,
    fromPeriod,
    getStateLabel,
    explainCard,
    explainError,
    explainLoading,
    explainOpen,
    isEmpty,
    isError,
    isLoading,
    isMock,
    kpiTiles,
    matrixRows,
    metricRows,
    onFilterChange,
    onRetry,
    openExplain,
    openMetricDetailFor,
    orderedPeriodIds,
    periodSources,
    packProvenance,
    setActiveTab,
    sourceCatalogView,
    syncTabFromQuery,
    t,
    t002,
    t002b,
    toPeriod,
    varianceRows,
    highlights,
    cellTitle,
    zoneLabel,
    loadData,
} from './tsx001.vm'

const router = useRouter()
const route = useRoute()
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error' | 'info'>('success')

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
    onFilterChange()
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
    onFilterChange()
}

function onCertifiedToggle(event: Event) {
    certifiedOnly.value = (event.target as HTMLInputElement).checked
    onFilterChange()
}

function isTab(tabId: string): boolean {
    return activeTab.value === tabId
}

function goCompare() { router.push({name: 'TSX003A', query: {from: fromPeriod.value, to: toPeriod.value}}) }
function goExport() { router.push({name: 'TSX001C', query: {from: fromPeriod.value, to: toPeriod.value}}) }
function goFx() { router.push({name: 'TSX001B', query: {from: fromPeriod.value, to: toPeriod.value}}) }

/** Tab definitions — thứ tự hiển thị trong tab bar. */
const tabs = computed(() => [
    {id: 'overview' as const, label: t('TSX001A_TAB_OVERVIEW')},
    {id: 'matrix' as const, label: t('TSX001A_TAB_MATRIX')},
    {id: 'variance' as const, label: t('TSX001A_TAB_VARIANCE')},
])

/** Tiêu đề trang theo tab hiện tại. */
const tabTitle = computed(() => {
    switch (activeTab.value) {
        case 'overview': return t('TSX001A_TITLE')
        case 'matrix': return t002('TSX002A_TITLE')
        case 'variance': return t002b('TSX002B_TITLE')
    }
})

/** Phụ đề trang theo tab hiện tại. */
const tabSubtitle = computed(() => {
    switch (activeTab.value) {
        case 'overview': return t('TSX001A_SUBTITLE')
        case 'matrix': return t002('TSX002A_SUBTITLE')
        case 'variance': return t002b('TSX002B_SUBTITLE')
    }
})

/** Hành động gợi ý theo tab. */
const tabActionHint = computed(() => {
    switch (activeTab.value) {
        case 'overview': return t('TSX001A_ACTION_HINT')
        case 'matrix': return t002('TSX002A_ACTION_HINT')
        case 'variance': return t002b('TSX002B_ACTION_HINT')
    }
})

// Sync tab from ?tab= query param on mount and on route change
onMounted(() => {
    syncTabFromQuery()
    loadData()
})

watch(
    () => route.query.tab,
    () => {
        syncTabFromQuery()
    },
)
</script>

<style scoped src="./tsx001.style.css"></style>
<style src="../../tsx.shared.css"></style>
<style>
/* ── Tab bar ── */
.tsx-shared-tabs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 10px;
}

.tsx-shared-tab {
    display: inline-flex;
    align-items: center;
    height: 30px;
    padding: 0 12px;
    border: 1px solid var(--tsx-border);
    border-radius: var(--tsx-radius);
    background: var(--tsx-card-bg);
    color: var(--tsx-text);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--tsx-transition);
    white-space: nowrap;
}

.tsx-shared-tab:hover:not(.tsx-shared-tab--active) {
    background: var(--tsx-bg);
    border-color: var(--tsx-primary);
}

.tsx-shared-tab--active {
    background: var(--tsx-primary);
    color: #fff;
    border-color: var(--tsx-primary);
}

/* Matrix cell overrides — button fills the cell */
.tsx002-cell__open {
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    font-variant-numeric: inherit;
    text-align: inherit;
    cursor: pointer;
    display: block;
    text-decoration: none;
}

.tsx002-cell__open:hover {
    text-decoration: underline;
    text-underline-offset: 2px;
}

/* Legend swatches */
.tsx002-legend {
    display: flex;
    gap: var(--space-lg);
    list-style: none;
    padding: 0;
    margin: var(--space-md) 0 0 0;
    flex-wrap: wrap;
}

.tsx002-legend__item {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    font-size: 12px;
    color: var(--tsx-text-light);
}

.tsx002-legend__swatch {
    width: 18px;
    height: 12px;
    border-radius: 3px;
    display: inline-block;
    border: 1px solid var(--tsx-border);
}

/* Provenance grid */
.tsx002-prov-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-md);
}

.tsx002-prov-card {
    border: 1px solid var(--tsx-border);
    border-radius: var(--tsx-radius);
    padding: var(--space-md);
    background: var(--tsx-bg);
}

.tsx002-prov-formula {
    font-family: 'Noto Sans Mono', monospace;
    font-size: 11px;
    background: var(--tsx-card-bg);
    padding: var(--space-xs) var(--space-sm);
    border-radius: var(--tsx-radius-sm);
    border: 1px solid var(--tsx-border);
    word-break: break-all;
    max-width: 100%;
}

.tsx002-prov-text {
    font-weight: 400;
    color: var(--tsx-text);
    word-break: break-word;
    max-width: 100%;
}

/* Source rows */
.tsx002-source-row {
    display: flex;
    gap: var(--space-md);
    align-items: baseline;
    font-size: 12px;
    padding: var(--space-sm) 0;
    border-bottom: 1px dashed var(--tsx-border);
}

.tsx002-source-row .tsx-shared-period {
    display: inline-block;
    min-width: 80px;
    font-weight: 600;
}

.tsx002-source-text {
    color: var(--tsx-text-light);
    flex: 1;
}

/* Source catalog rows */
.tsx002-catalog-row {
    display: flex;
    gap: var(--space-md);
    align-items: baseline;
    font-size: 12px;
    padding: var(--space-sm) var(--space-md);
    border-radius: var(--tsx-radius-sm);
    background: var(--tsx-bg);
    border: 1px solid var(--tsx-border);
}

.tsx002-catalog-row .tsx-shared-period {
    display: inline-block;
    min-width: 120px;
    font-weight: 600;
    color: var(--tsx-primary);
}

.tsx002-catalog-text {
    color: var(--tsx-text-light);
    flex: 1;
}
</style>
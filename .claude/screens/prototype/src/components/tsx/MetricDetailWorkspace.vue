<!--
  MetricDetailWorkspace.vue
  ─────────────────────────
  Màn *Chi tiết chỉ tiêu* (Metric Detail Workspace) — **dùng chung cho 8 màn TSX**.

  Vì sao là component dùng chung
  ------------------------------
  8 màn TSX đều cần nhìn **cùng một** chỉ tiêu nhưng mỗi màn chỉ thấy một phần.
  Nếu mỗi màn tự dựng, cùng một con số sẽ hiện khác nhau giữa các màn.
  ⇒ **Một** hợp đồng (`MetricDetailDto`) + **một** endpoint (`/insight/metric-detail`).

  Nguyên tắc bất di bất dịch
  --------------------------
  1. Component này **chỉ hiển thị** — không tự gọi API, không tự tính toán.
     State do `useMetricDetailWorkspace()` (`@/views/tsx/tsxMetricDetail`) sở hữu.
  2. **Thiếu dữ liệu ≠ 0** — mọi ô thiếu hiện `—` kèm lý do (`status`/`reason` là mã ổn định).
  3. **Không bịa dữ liệu nguồn** — `sourceFacts` rỗng ⇒ hiện thông báo, không dựng filing giả.
  4. **Công thức không tính lại ở UI** — `steps` / `consistency` do Domain tính sẵn.

  ⚠ Overlay dùng `position: fixed` (không Teleport, không `ModalHost`) để không bị giới hạn
    560px của `ModalHost.vue` và để test được.
-->
<template>
    <div
        v-if="open"
        class="tsxmd-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="t('TSXMD_TITLE')"
    >
        <div class="tsxmd-panel">
            <!-- Z-CMD -->
            <header class="tsxmd-header">
                <div class="tsxmd-header__main">
                    <h2 class="tsxmd-title">
                        <template v-if="detail">
                            <span class="tsxmd-code">{{ detail.metric.code }}</span>
                            <span class="tsxmd-title__text">{{ detail.metric.label }}</span>
                        </template>
                        <template v-else>{{ t('TSXMD_TITLE') }}</template>
                    </h2>
                    <p v-if="detail" class="tsxmd-subtitle">{{ detail.metric.description }}</p>
                    <p v-else class="tsxmd-subtitle">{{ t('TSXMD_PICKER_HINT') }}</p>
                </div>

                <div class="tsxmd-header__actions">
                    <label v-if="detail && periodOptions.length" class="tsxmd-field">
                        <span class="tsxmd-field__label">{{ t('TSXMD_COL_PERIOD') }}</span>
                        <select
                            class="tsxmd-select"
                            :value="detail.periodId"
                            @change="onPeriodChange"
                        >
                            <option v-for="p in periodOptions" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </label>
                    <button class="tsxmd-btn tsxmd-btn--outline" type="button" @click="emit('close')">
                        {{ t('TSXMD_CLOSE') }}
                    </button>
                </div>
            </header>

            <!-- Tabs -->
            <nav v-if="detail" class="tsxmd-tabs" role="tablist">
                <button
                    v-for="tab in TSX_DETAIL_TABS"
                    :key="tab.key"
                    class="tsxmd-tab"
                    :class="{'is-active': activeTab === tab.key}"
                    type="button"
                    role="tab"
                    :aria-selected="activeTab === tab.key"
                    @click="emit('update:activeTab', tab.key)"
                >
                    {{ t(tab.labelKey) }}
                </button>
            </nav>

            <!-- Z-WORK -->
            <main class="tsxmd-body">
                <div
                    v-if="loading"
                    class="tsxmd-state"
                    role="status"
                    :aria-label="t('TSXMD_LOADING')"
                >
                    <div class="tsxmd-skeleton"></div>
                </div>

                <div v-else-if="error" class="tsxmd-state tsxmd-state--error" role="alert">
                    <p class="tsxmd-state__text">{{ error }}</p>
                </div>

                <!-- Chế độ chọn chỉ tiêu (màn không hiển thị giá trị chỉ tiêu) -->
                <div v-else-if="!detail" class="tsxmd-picker">
                    <h3 class="tsxmd-section-title">{{ t('TSXMD_PICKER_TITLE') }}</h3>
                    <p v-if="!definitions.length" class="tsxmd-hint">{{ t('TSXMD_PICKER_EMPTY') }}</p>
                    <ul v-else class="tsxmd-picker__list">
                        <li v-for="def in definitions" :key="def.code">
                            <button
                                class="tsxmd-picker__item"
                                type="button"
                                @click="emit('pick', def.code)"
                            >
                                <span class="tsxmd-code">{{ def.code }}</span>
                                <span class="tsxmd-picker__label">{{ def.label }}</span>
                                <span class="tsxmd-picker__desc">{{ def.description }}</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <div v-else class="tsxmd-content">
                    <!-- ══ Tab: Tổng quan ══ -->
                    <template v-if="activeTab === 'overview'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_VALUE') }}</h3>
                            <p class="tsxmd-value">
                                {{ fmtMetricValue(detail.value.value, detail.value.unit, detail.value.scale) }}
                                <span class="tsxmd-value__status">{{ statusLabel(detail.value.status) }}</span>
                            </p>
                            <p v-if="detail.value.reason" class="tsxmd-hint">
                                {{ reasonLabel(detail.value.reason) }}
                            </p>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_COMPARISON') }}</h3>
                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_LABEL') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_PERIOD') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_VALUE') }}</th>
                                            <th scope="col">Δ</th>
                                            <th scope="col">Δ%</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="cmp in detail.comparisons" :key="cmp.kind">
                                            <th scope="row">{{ cmp.label }}</th>
                                            <td>{{ cmp.periodId ?? t('TSXMD_NO_VALUE') }}</td>
                                            <td :class="{'is-missing': cmp.value === null}">
                                                {{ fmtMetricValue(cmp.value, cmp.unit, cmp.scale) }}
                                            </td>
                                            <td :class="{'is-missing': cmp.delta === null}">
                                                {{ cmp.delta === null
                                                    ? t('TSXMD_NO_VALUE')
                                                    : fmtMetricValue(cmp.delta, cmp.unit, cmp.scale) }}
                                            </td>
                                            <td :class="{'is-missing': cmp.deltaPct === null}">
                                                {{ fmtDeltaPct(cmp.deltaPct) }}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_DATA_STATUS') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_SECTION_DATA_STATUS') }}</dt>
                                    <dd>
                                        <span class="tsxmd-badge" :class="dataStatusClass(detail.dataStatus)">
                                            {{ dataStatusLabel(detail.dataStatus) }}
                                        </span>
                                    </dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>Provenance</dt>
                                    <dd>
                                        <span class="tsxmd-badge" :class="provenanceClass(detail.provenanceStatus)">
                                            {{ provenanceStatusLabel(detail.provenanceStatus) }}
                                        </span>
                                    </dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_STATUS') }}</dt>
                                    <dd>{{ detail.certStatus }}</dd>
                                </div>
                            </dl>
                        </section>

                        <section v-if="detail.warnings.length" class="tsxmd-card tsxmd-card--warn">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_WARNINGS') }}</h3>
                            <ul class="tsxmd-list">
                                <li v-for="w in detail.warnings" :key="w" class="tsxmd-hint">{{ w }}</li>
                            </ul>
                        </section>
                    </template>

                    <!-- ══ Tab: Lịch sử ══ -->
                    <template v-else-if="activeTab === 'history'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_TAB_HISTORY') }}</h3>
                            <p class="tsxmd-hint">{{ t('TSXMD_HISTORY_HINT') }}</p>
                            <p v-if="historyValueCount === 1" class="tsxmd-hint">
                                {{ t('TSXMD_HISTORY_SINGLE_POINT') }}
                            </p>
                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_PERIOD') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_VALUE') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_STATUS') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr
                                            v-for="p in detail.history"
                                            :key="p.periodId"
                                            class="tsxmd-row--clickable"
                                            :class="{'is-current': p.periodId === detail.periodId}"
                                            tabindex="0"
                                            role="button"
                                            :aria-label="`${t('TSXMD_COL_PERIOD')} ${p.periodId}`"
                                            @click="emit('change-period', p.periodId)"
                                            @keydown.enter="emit('change-period', p.periodId)"
                                        >
                                            <th scope="row">{{ p.periodId }}</th>
                                            <td :class="{'is-missing': p.value === null}">
                                                {{ fmtMetricValue(p.value, p.unit, p.scale) }}
                                            </td>
                                            <td>
                                                <span class="tsxmd-badge" :class="dataStatusClass(p.dataStatus)">
                                                    {{ dataStatusLabel(p.dataStatus) }}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </template>

                    <!-- ══ Tab: Biểu đồ ══ -->
                    <template v-else-if="activeTab === 'chart'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_TAB_CHART') }}</h3>
                            <p class="tsxmd-hint">{{ t('TSXMD_CHART_HINT') }}</p>

                            <p v-if="historyValueCount === 0" class="tsxmd-hint">
                                {{ t('TSXMD_CHART_EMPTY') }}
                            </p>
                            <p v-else-if="historyValueCount === 1" class="tsxmd-hint">
                                {{ t('TSXMD_CHART_SINGLE_POINT') }}
                            </p>

                            <svg
                                v-if="historyPoints.length"
                                class="tsxmd-chart"
                                :viewBox="`0 0 ${chartWidth} ${chartHeight}`"
                                role="img"
                                :aria-label="t('TSXMD_TAB_CHART')"
                            >
                                <title>{{ t('TSXMD_TAB_CHART') }}</title>
                                <line
                                    class="tsxmd-chart__axis"
                                    :x1="0"
                                    :y1="chartHeight - 28"
                                    :x2="chartWidth - 28"
                                    :y2="chartHeight - 28"
                                />
                                <polyline
                                    v-for="(seg, idx) in historySegments"
                                    :key="`seg-${idx}`"
                                    class="tsxmd-chart__line"
                                    :points="seg"
                                />
                                <circle
                                    v-for="pt in historyPoints.filter(p => p.value !== null)"
                                    :key="pt.periodId"
                                    class="tsxmd-chart__dot"
                                    :class="{'is-current': pt.periodId === detail.periodId}"
                                    :cx="pt.x"
                                    :cy="pt.y"
                                    r="3"
                                    tabindex="0"
                                    role="button"
                                    :aria-label="`${pt.periodId} — ${pt.display}`"
                                    @click="emit('change-period', pt.periodId)"
                                    @keydown.enter="emit('change-period', pt.periodId)"
                                >
                                    <title>{{ pt.periodId }} — {{ pt.display }}</title>
                                </circle>
                                <text
                                    v-if="historyPoints.length"
                                    class="tsxmd-chart__label"
                                    x="0"
                                    y="10"
                                >{{ chartMaxLabel }}</text>
                                <text
                                    v-if="historyPoints.length"
                                    class="tsxmd-chart__label"
                                    x="0"
                                    :y="chartHeight - 32"
                                >{{ chartMinLabel }}</text>
                                <text
                                    v-if="historyPoints.length"
                                    class="tsxmd-chart__label"
                                    x="0"
                                    :y="chartHeight - 6"
                                >{{ historyPoints[0].periodId }}</text>
                                <text
                                    v-if="historyPoints.length > 1"
                                    class="tsxmd-chart__label"
                                    :x="chartWidth - 28"
                                    :y="chartHeight - 6"
                                    text-anchor="end"
                                >{{ historyPoints[historyPoints.length - 1].periodId }}</text>
                            </svg>

                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_PERIOD') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_VALUE') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_SOURCE') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr
                                            v-for="p in detail.history"
                                            :key="`chart-${p.periodId}`"
                                            class="tsxmd-row--clickable"
                                            :class="{'is-current': p.periodId === detail.periodId}"
                                            tabindex="0"
                                            role="button"
                                            :aria-label="`${t('TSXMD_COL_PERIOD')} ${p.periodId}`"
                                            @click="emit('change-period', p.periodId)"
                                            @keydown.enter="emit('change-period', p.periodId)"
                                        >
                                            <th scope="row">{{ p.periodId }}</th>
                                            <td :class="{'is-missing': p.value === null}">
                                                {{ fmtMetricValue(p.value, p.unit, p.scale) }}
                                            </td>
                                            <td class="tsxmd-table__text">{{ p.sourceId ?? '—' }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </template>

                    <!-- ══ Tab: Bảng đầu vào ══ -->
                    <template v-else-if="activeTab === 'inputs'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_INPUTS') }}</h3>
                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_CODE') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_LABEL') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_ROLE') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_UNIT') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_VALUE') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_SOURCE') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in detail.inputs" :key="row.code">
                                            <th scope="row">
                                                <button
                                                    v-if="isOpenableMetric(row.code)"
                                                    class="tsxmd-link-button"
                                                    type="button"
                                                    :title="t('TSXMD_OPEN_METRIC')"
                                                    @click="emit('open-metric', row.code, detail.periodId)"
                                                >
                                                    {{ row.code }}
                                                </button>
                                                <template v-else>{{ row.code }}</template>
                                            </th>
                                            <td class="tsxmd-table__text">{{ row.label }}</td>
                                            <td>{{ roleLabel(row.role) }}</td>
                                            <td>{{ unitLabel(row.unit) }}</td>
                                            <td :class="{'is-missing': row.value === null}">
                                                {{ row.value === null
                                                    ? t('TSXMD_NO_VALUE')
                                                    : fmtMetricValue(row.value, row.unit, 1) }}
                                            </td>
                                            <td class="tsxmd-table__text">
                                                <template v-if="row.sourceTag">{{ row.sourceTag }}</template>
                                                <template v-else-if="row.derived">{{ row.derivedRule ?? '—' }}</template>
                                                <template v-else>—</template>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </template>

                    <!-- ══ Tab: Ma trận ══ -->
                    <template v-else-if="activeTab === 'matrix'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_MATRIX') }}</h3>
                            <p class="tsxmd-hint">{{ t('TSXMD_MATRIX_HINT') }}</p>
                            <p class="tsxmd-hint">{{ t('TSXMD_MATRIX_CELL_HINT') }}</p>
                            <div v-if="detail.matrix.rows.length" class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_CODE') }}</th>
                                            <th v-for="c in detail.matrix.columns" :key="c" scope="col">{{ c }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in detail.matrix.rows" :key="row.code">
                                            <th scope="row">
                                                <span class="tsxmd-code">{{ row.code }}</span>
                                                <span class="tsxmd-table__text">{{ row.label }}</span>
                                            </th>
                                            <td
                                                v-for="c in detail.matrix.columns"
                                                :key="`${row.code}-${c}`"
                                                :class="{
                                                    'is-missing': cellValue(row.code, c) === null,
                                                    'is-clickable': isOpenableMetric(row.code),
                                                }"
                                                :title="cellTitle(row.code, c)"
                                            >
                                                <button
                                                    v-if="isOpenableMetric(row.code)"
                                                    class="tsxmd-link-button"
                                                    type="button"
                                                    :title="t('TSXMD_OPEN_METRIC')"
                                                    @click="emit('open-metric', row.code, c)"
                                                >
                                                    {{ fmtMetricValue(cellValue(row.code, c), row.unit, row.scale) }}
                                                </button>
                                                <template v-else>
                                                    {{ fmtMetricValue(cellValue(row.code, c), row.unit, row.scale) }}
                                                </template>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p v-else class="tsxmd-hint">{{ t('TSXMD_EMPTY_MATRIX') }}</p>
                        </section>
                    </template>

                    <!-- ══ Tab: Công thức ══ -->
                    <template v-else-if="activeTab === 'formula'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_STEPS') }}</h3>
                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">#</th>
                                            <th scope="col">{{ t('TSXMD_COL_EXPRESSION') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_RESULT') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_NOTE') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="s in detail.steps" :key="s.index">
                                            <th scope="row">{{ s.index }}</th>
                                            <td class="tsxmd-table__text tsxmd-formula">{{ s.expression }}</td>
                                            <td :class="{'is-missing': s.value === null}">
                                                {{ fmtMetricValue(s.value, s.unit, s.scale) }}
                                            </td>
                                            <td class="tsxmd-table__text">{{ s.note }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_CHECKS') }}</h3>
                            <div class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">{{ t('TSXMD_COL_CHECK') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_EXPECTED') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_ACTUAL') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_STATUS') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="c in detail.consistency" :key="c.checkId">
                                            <th scope="row" class="tsxmd-table__text">{{ c.label }}</th>
                                            <td>{{ c.expected === null ? t('TSXMD_NO_VALUE') : c.expected }}</td>
                                            <td>{{ c.actual === null ? t('TSXMD_NO_VALUE') : c.actual }}</td>
                                            <td>
                                                <span class="tsxmd-badge" :class="checkClass(c.status)">
                                                    {{ consistencyLabel(c.status) }}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_MODEL') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_LABEL') }}</dt>
                                    <dd>{{ detail.model.label ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_EXPRESSION') }}</dt>
                                    <dd class="tsxmd-formula">{{ detail.model.formula ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_REFERENCE') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.source ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_SCOPE') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.scope ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_LIMIT') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.limitations ?? '—' }}</dd>
                                </div>
                            </dl>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_DEPENDENCIES') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_DEPENDS_ON') }}</dt>
                                    <dd>{{ detail.dependencies.dependsOn.join(', ') || '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_DEPENDENTS') }}</dt>
                                    <dd>{{ detail.dependencies.dependents.join(', ') || '—' }}</dd>
                                </div>
                            </dl>
                        </section>
                    </template>

                    <!-- ══ Tab: Dữ liệu nguồn ══ -->
                    <template v-else-if="activeTab === 'source'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_SOURCE_FACTS') }}</h3>
                            <div v-if="detail.sourceFacts.length" class="tsxmd-toolbar">
                                <label class="tsxmd-field">
                                    <span class="tsxmd-field__label">{{ t('TSXMD_FILTER_SOURCE') }}</span>
                                    <input
                                        v-model="sourceFilter"
                                        class="tsxmd-input"
                                        type="search"
                                        :placeholder="t('TSXMD_FILTER_SOURCE')"
                                    />
                                </label>
                                <span class="tsxmd-hint">{{ t('TSXMD_SORT_HINT') }}</span>
                            </div>
                            <div v-if="detail.sourceFacts.length" class="tsxmd-table-scroll">
                                <table class="tsxmd-table">
                                    <thead>
                                        <tr>
                                            <th scope="col">
                                                <button
                                                    class="tsxmd-sort"
                                                    type="button"
                                                    @click="toggleSourceSort('code')"
                                                >{{ t('TSXMD_COL_CODE') }} {{ sortMark('code') }}</button>
                                            </th>
                                            <th scope="col">
                                                <button
                                                    class="tsxmd-sort"
                                                    type="button"
                                                    @click="toggleSourceSort('tag')"
                                                >{{ t('TSXMD_COL_TAG') }} {{ sortMark('tag') }}</button>
                                            </th>
                                            <th scope="col">{{ t('TSXMD_COL_UNIT') }}</th>
                                            <th scope="col">
                                                <button
                                                    class="tsxmd-sort"
                                                    type="button"
                                                    @click="toggleSourceSort('value')"
                                                >{{ t('TSXMD_COL_VALUE') }} {{ sortMark('value') }}</button>
                                            </th>
                                            <th scope="col">{{ t('TSXMD_COL_ACCESSION') }}</th>
                                            <th scope="col">
                                                <button
                                                    class="tsxmd-sort"
                                                    type="button"
                                                    @click="toggleSourceSort('filed')"
                                                >{{ t('TSXMD_COL_FILED') }} {{ sortMark('filed') }}</button>
                                            </th>
                                            <th scope="col">{{ t('TSXMD_COL_DERIVED') }}</th>
                                            <th scope="col">{{ t('TSXMD_COL_FILING') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="f in sortedSourceFacts" :key="f.internalCode">
                                            <th scope="row">{{ f.internalCode }}</th>
                                            <td class="tsxmd-table__text">{{ f.tag ?? '—' }}</td>
                                            <td>{{ f.unit ?? '—' }}</td>
                                            <td :class="{'is-missing': f.value === null}">
                                                {{ f.value === null ? t('TSXMD_NO_VALUE') : f.value }}
                                            </td>
                                            <td class="tsxmd-table__text">{{ f.accession ?? '—' }}</td>
                                            <td>{{ f.filed ?? '—' }}</td>
                                            <td>{{ f.derived ? (f.derivedRule ?? '✓') : '—' }}</td>
                                            <td>
                                                <a
                                                    v-if="f.filingUrl"
                                                    class="tsxmd-link"
                                                    :href="f.filingUrl"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >{{ f.accession ?? '↗' }}</a>
                                                <span v-else>—</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p v-else class="tsxmd-hint">{{ t('TSXMD_NO_SOURCE_FACTS') }}</p>
                            <p
                                v-if="detail.sourceFacts.length && !sortedSourceFacts.length"
                                class="tsxmd-hint"
                            >{{ t('TSXMD_FILTER_EMPTY') }}</p>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_PERIOD_SOURCE') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_SOURCE') }}</dt>
                                    <dd>{{ detail.source?.sourceLabel ?? detail.source?.sourceId ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_FILED') }}</dt>
                                    <dd>{{ detail.source?.filedAt ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_SCOPE') }}</dt>
                                    <dd>{{ detail.source?.accountingStandard ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_UNIT') }}</dt>
                                    <dd>{{ detail.source?.currency ?? '—' }}</dd>
                                </div>
                            </dl>
                        </section>
                    </template>

                    <!-- ══ Tab: Provenance ══ -->
                    <template v-else-if="activeTab === 'provenance'">
                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_MODEL') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>Model</dt>
                                    <dd>{{ detail.model.modelId ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_EXPRESSION') }}</dt>
                                    <dd class="tsxmd-formula">{{ detail.model.formula ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_REFERENCE') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.source ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_SCOPE') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.scope ?? '—' }}</dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_LIMIT') }}</dt>
                                    <dd class="tsxmd-table__text">{{ detail.model.limitations ?? '—' }}</dd>
                                </div>
                            </dl>
                        </section>

                        <section class="tsxmd-card">
                            <h3 class="tsxmd-section-title">{{ t('TSXMD_SECTION_DATA_STATUS') }}</h3>
                            <dl class="tsxmd-deflist">
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_SECTION_DATA_STATUS') }}</dt>
                                    <dd>
                                        <span class="tsxmd-badge" :class="dataStatusClass(detail.dataStatus)">
                                            {{ dataStatusLabel(detail.dataStatus) }}
                                        </span>
                                    </dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>Provenance</dt>
                                    <dd>
                                        <span class="tsxmd-badge" :class="provenanceClass(detail.provenanceStatus)">
                                            {{ provenanceStatusLabel(detail.provenanceStatus) }}
                                        </span>
                                    </dd>
                                </div>
                                <div class="tsxmd-deflist__row">
                                    <dt>{{ t('TSXMD_COL_ACCESSION') }}</dt>
                                    <dd>{{ detail.source?.accessionNumbers?.join(', ') || '—' }}</dd>
                                </div>
                            </dl>
                        </section>
                    </template>
                </div>
            </main>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import type {MetricDefinitionDto, MetricDetailDto} from '@/services/tsxFixtures'
import {
    TSX_DETAIL_TABS,
    consistencyLabel,
    dataStatusLabel,
    fmtDeltaPct,
    fmtMetricValue,
    provenanceStatusLabel,
    reasonLabel,
    roleLabel,
    statusLabel,
    t,
    unitLabel,
    type TsxDetailTab,
} from '@/views/tsx/tsxMetricDetail'

const props = withDefaults(
    defineProps<{
        /** Mở/đóng workspace. */
        open: boolean
        /** Chỉ tiêu đang xem — `null` ở chế độ chọn chỉ tiêu. */
        detail: MetricDetailDto | null
        /** Danh sách chỉ tiêu hỗ trợ (chế độ `picker`). */
        definitions?: MetricDefinitionDto[]
        /** Đang tải dữ liệu. */
        loading?: boolean
        /** Thông báo lỗi (đã dịch). */
        error?: string | null
        /** Tab đang mở — dùng `v-model:active-tab`. */
        activeTab?: TsxDetailTab
    }>(),
    {definitions: () => [], loading: false, error: null, activeTab: 'overview'},
)

const emit = defineEmits<{
    (e: 'close'): void
    (e: 'update:activeTab', tab: TsxDetailTab): void
    (e: 'pick', metricCode: string): void
    (e: 'change-period', periodId: string): void
    /** Mở 1 chỉ tiêu khác (ô ma trận · dòng đầu vào) tại đúng kỳ. */
    (e: 'open-metric', metricCode: string, periodId: string): void
}>()

const chartWidth = 320
const chartHeight = 90

/** Khoá sắp xếp của bảng dữ liệu nguồn. */
type SourceSortKey = 'code' | 'tag' | 'value' | 'filed'
const sourceSortKey = ref<SourceSortKey>('code')
const sourceSortDir = ref<'asc' | 'desc'>('asc')
/** Bộ lọc bảng dữ liệu nguồn (mã · tag · số báo cáo). */
const sourceFilter = ref('')

/** Các kỳ có thể chọn — lấy từ chuỗi lịch sử của chính chỉ tiêu. */
const periodOptions = computed<string[]>(() => props.detail?.history.map(p => p.periodId) ?? [])

/** Số kỳ **có giá trị** — quyết định có vẽ được xu hướng hay không. */
const historyValueCount = computed<number>(
    () => (props.detail?.history ?? []).filter(p => p.value !== null).length,
)

/** Điểm biểu đồ (SVG) — kỳ thiếu dữ liệu vẫn giữ chỗ (không nối qua). */
const historyPoints = computed(() => {
    const history = props.detail?.history ?? []
    const withValue = history.filter(p => p.value !== null)
    if (withValue.length === 0) return []
    const values = withValue.map(p => (p.value as number) * p.scale)
    const min = Math.min(...values)
    const max = Math.max(...values)
    const span = max - min || 1
    const step = history.length > 1 ? chartWidth / (history.length - 1) : chartWidth
    return history.map((p, idx) => {
        if (p.value === null) {
            return {
                periodId: p.periodId,
                x: idx * step,
                y: 0,
                value: null,
                display: '',
                unit: p.unit,
                scale: p.scale,
            }
        }
        const scaled = (p.value as number) * p.scale
        const y = chartHeight - 10 - ((scaled - min) / span) * (chartHeight - 20)
        return {
            periodId: p.periodId,
            x: idx * step,
            y,
            value: p.value,
            display: fmtMetricValue(p.value, p.unit, p.scale),
            unit: p.unit,
            scale: p.scale,
        }
    })
})

/** Nhãn trục tung — định dạng đúng thang đo của chỉ tiêu. */
const chartMaxLabel = computed<string>(() => {
    const pt = historyPoints.value.find(p => p.value !== null)
    return pt ? fmtMetricValue(pt.value, pt.unit, pt.scale) : ''
})

const chartMinLabel = computed<string>(() => {
    const pts = historyPoints.value.filter(p => p.value !== null)
    if (!pts.length) return ''
    const min = Math.min(...pts.map(p => (p.value as number) * p.scale))
    return fmtMetricValue(min, pts[0].unit, pts[0].scale)
})

/** Các đoạn liên tiếp có giá trị (đứt quãng khi kỳ thiếu dữ liệu). */
const historySegments = computed(() => {
    const segments: string[] = []
    let current: string[] = []
    for (const pt of historyPoints.value) {
        if (pt.value === null) {
            if (current.length > 1) segments.push(current.join(' '))
            current = []
            continue
        }
        current.push(`${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    }
    if (current.length > 1) segments.push(current.join(' '))
    return segments
})

function cellValue(rowCode: string, columnId: string): number | null {
    const cell = props.detail?.matrix.cells.find(
        c => c.rowCode === rowCode && c.columnId === columnId,
    )
    return cell?.value ?? null
}

function cellTitle(rowCode: string, columnId: string): string | undefined {
    const cell = props.detail?.matrix.cells.find(
        c => c.rowCode === rowCode && c.columnId === columnId,
    )
    if (!cell) return undefined
    if (cell.value === null) return reasonLabel(cell.reason) || undefined
    return undefined
}

/**
 * Mã chỉ tiêu có **workspace** hay không.
 *
 * ⚠ Chỉ mã nằm trong registry (`definitions`) mới bấm được — dòng nguồn thô
 *   (`kind = source`) hoặc mã suy diễn nội bộ **không** có workspace ⇒ không
 *   tạo nút bấm giả.
 */
function isOpenableMetric(code: string): boolean {
    if (!code) return false
    return props.definitions.some(d => d.code === code)
}

/** Bảng dữ liệu nguồn — lọc theo mã · tag · số báo cáo. */
const filteredSourceFacts = computed(() => {
    const facts = props.detail?.sourceFacts ?? []
    const q = sourceFilter.value.trim().toLowerCase()
    if (!q) return facts
    return facts.filter(f =>
        [f.internalCode, f.tag, f.accession, f.sourceName]
            .filter(Boolean)
            .some(v => String(v).toLowerCase().includes(q)),
    )
})

/** Bảng dữ liệu nguồn — sắp xếp theo cột đang chọn. */
const sortedSourceFacts = computed(() => {
    const dir = sourceSortDir.value === 'asc' ? 1 : -1
    const key = sourceSortKey.value
    return [...filteredSourceFacts.value].sort((a, b) => {
        switch (key) {
            case 'tag':
                return dir * String(a.tag ?? '').localeCompare(String(b.tag ?? ''))
            case 'value':
                return dir * ((a.value ?? Number.NEGATIVE_INFINITY) - (b.value ?? Number.NEGATIVE_INFINITY))
            case 'filed':
                return dir * String(a.filed ?? '').localeCompare(String(b.filed ?? ''))
            case 'code':
            default:
                return dir * a.internalCode.localeCompare(b.internalCode)
        }
    })
})

/** Đổi cột sắp xếp — bấm lần 2 đảo chiều. */
function toggleSourceSort(key: SourceSortKey): void {
    if (sourceSortKey.value === key) {
        sourceSortDir.value = sourceSortDir.value === 'asc' ? 'desc' : 'asc'
        return
    }
    sourceSortKey.value = key
    sourceSortDir.value = 'asc'
}

/** Ký hiệu chiều sắp xếp hiện tại (▲ / ▼). */
function sortMark(key: SourceSortKey): string {
    if (sourceSortKey.value !== key) return ''
    return sourceSortDir.value === 'asc' ? '▲' : '▼'
}

function dataStatusClass(status: string | null): string {
    if (status === 'real') return 'is-ok'
    if (status === 'fixture') return 'is-warn'
    return ''
}

function provenanceClass(status: string | null): string {
    if (status === 'verified') return 'is-ok'
    if (status === 'partial') return 'is-warn'
    return ''
}

function checkClass(status: string): string {
    if (status === 'PASS') return 'is-ok'
    if (status === 'FAIL') return 'is-error'
    return ''
}

function onPeriodChange(event: Event): void {
    emit('change-period', (event.target as HTMLSelectElement).value)
}
</script>

<style src="./tsxMetricDetail.style.css"></style>

<script lang="ts" setup>
/**
 * Scenario & công cụ — nts-tab-panel + catalog-ts-api-card (pattern demo catalog).
 */
import {computed} from 'vue';
import {
    CALCULATOR_NAV_TOOLS,
    toNtsTabSource,
} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-catalog-data';
import FormulaApiDocsPanel from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaApiDocsPanel.vue';
import type {FormulaCatalogInfo} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';

defineOptions({name: 'FormulaScenarioToolsPanel'});

const activeTab = defineModel<string>({required: true});
const baselineDebt = defineModel<number>('baselineDebt', {required: true});
const debtLevels = defineModel<string>('debtLevels', {required: true});
const gordon = defineModel<{ dividend1: number; requiredReturn: number; growth: number }>('gordon', {required: true});
const npv = defineModel<{ rate: number; cashFlows: string }>('npv', {required: true});
const bsm = defineModel<{
    spot: number;
    strike: number;
    riskFreeRate: number;
    timeToMaturity: number;
    volatility: number;
    dividendYield: number;
}>('bsm', {required: true});
const dollarVar = defineModel<{ portfolioValue: number; meanReturn: number; stdDev: number; zScore: number }>(
    'dollarVar',
    {required: true},
);
const capital = defineModel<{
    ebit: number;
    firmValue: number;
    sharesOutstanding: number;
    costOfDebt: number;
    taxRate: number;
    riskFreeRate: number;
    unleveredBeta: number;
    marketReturn: number;
}>('capital', {required: true});
const apv = defineModel<{
    ufcf1: number;
    ufcf2: number;
    unleveredCost: number;
    discountRate: number;
    directDistressFraction: number;
    indirectDistressPv: number;
}>('apv', {required: true});
const portfolio = defineModel<{
    w1: number;
    w2: number;
    r1: number;
    r2: number;
    cov11: number;
    cov12: number;
    cov22: number;
    std1: number;
    std2: number;
    beta1: number;
    beta2: number;
    riskFree: number;
    portfolioValue: number;
}>('portfolio', {required: true});

const props = defineProps<{
    catalogInfo: FormulaCatalogInfo | null;
    sampleApiUrl: string;
    loading: boolean;
    quickResult: Record<string, unknown> | null;
    minWaccResult: Record<string, unknown> | null;
    maxApvResult: Record<string, unknown> | null;
    rebalanceResult: Record<string, unknown> | null;
    leverageTableRows: Array<Record<string, string | number>>;
    apvTableRows: Array<Record<string, string | number>>;
    rebalanceTrades: Array<Record<string, string | number>>;
    fmtNum: (v: unknown, digits?: number) => string;
}>();

const emit = defineEmits<{
    loadCatalog: [];
    calcGordon: [];
    calcNpv: [];
    calcBsm: [];
    calcVar: [];
    runDebtScenarios: [];
    runMinWacc: [];
    runApvSweep: [];
    runMaxApv: [];
    runRebalanceTangency: [];
    runIntegrated: [];
}>();

const toolsTabSource = computed(() => toNtsTabSource(CALCULATOR_NAV_TOOLS, {compact: true}));

const minWaccLabel = computed(() =>
    props.minWaccResult
        ? `debt=${props.fmtNum(props.minWaccResult.debt)}, WACC=${props.fmtNum(props.minWaccResult.wacc, 6)}, EPS=${props.fmtNum(props.minWaccResult.eps, 4)}`
        : '',
);

const maxApvLabel = computed(() =>
    props.maxApvResult
        ? `debt=${props.fmtNum(props.maxApvResult.debt)}, APV=${props.fmtNum(props.maxApvResult.apvFull, 2)}`
        : '',
);

const rebalanceLabel = computed(() =>
    props.rebalanceResult
        ? `Sharpe=${props.fmtNum(props.rebalanceResult.sharpeRatio, 4)}, σp=${props.fmtNum(props.rebalanceResult.stdDev, 4)}, VaR=${props.fmtNum(props.rebalanceResult.dollarVar, 0)}`
        : '',
);

const quickResultText = computed(() =>
    props.quickResult ? JSON.stringify(props.quickResult, null, 2) : '',
);
</script>

<template>
    <article class="catalog-ts-api-card fin-calc__shell fin-calc__shell--tools">
        <header class="catalog-ts-api-card__head">
            <h3 class="catalog-ts-api-card__title">Scenario &amp; Tools : Công cụ tính toán</h3>
            <span class="catalog-i18n-card__desc">(Tính nhanh, đòn bẩy, APV, danh mục, API)</span>
        </header>
        <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
            <nts-tab-panel
                v-model="activeTab"
                :data-source="toolsTabSource"
                class="fin-calc__tools-tabs"
                direction="horizontal"
            >
                <div v-show="activeTab === 'overview'" class="catalog-tabs-panel">
                    <FormulaApiDocsPanel
                        :catalog-info="catalogInfo"
                        :loading="loading"
                        :sample-api-url="sampleApiUrl"
                        @load-catalog="emit('loadCatalog')"
                    />
                </div>

                <div v-show="activeTab === 'quick'" class="catalog-tabs-panel">
                    <div class="fin-calc__quick-gallery">
                        <article class="catalog-ts-api-card fin-calc__scenario-card fin-calc__scenario-card--compact">
                            <header class="catalog-ts-api-card__head">
                                <h3 class="catalog-ts-api-card__title">#53 Gordon growth</h3>
                            </header>
                            <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                                <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                    <div>
                                        <nts-form-label text="D1"/>
                                        <nts-number-editor v-model="gordon.dividend1" name="gordon_d1"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="r"/>
                                        <nts-number-editor v-model="gordon.requiredReturn" name="gordon_r"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="g"/>
                                        <nts-number-editor v-model="gordon.growth" name="gordon_g"/>
                                    </div>
                                </div>
                                <div class="fin-calc__actions">
                                    <button class="demo-btn proceed" type="button" @click="emit('calcGordon')">Tính
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article class="catalog-ts-api-card fin-calc__scenario-card fin-calc__scenario-card--compact">
                            <header class="catalog-ts-api-card__head">
                                <h3 class="catalog-ts-api-card__title">#62 NPV</h3>
                            </header>
                            <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                                <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                    <div>
                                        <nts-form-label text="rate"/>
                                        <nts-number-editor v-model="npv.rate" name="npv_rate"/>
                                    </div>
                                    <div class="fin-calc__criteria-wide">
                                        <nts-form-label text="cashFlows"/>
                                        <nts-text-editor v-model="npv.cashFlows" name="npv_flows"/>
                                    </div>
                                </div>
                                <div class="fin-calc__actions">
                                    <button class="demo-btn proceed" type="button" @click="emit('calcNpv')">Tính
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article class="catalog-ts-api-card fin-calc__scenario-card fin-calc__scenario-card--compact">
                            <header class="catalog-ts-api-card__head">
                                <h3 class="catalog-ts-api-card__title">#106 BSM call</h3>
                            </header>
                            <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                                <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                    <div>
                                        <nts-form-label text="S"/>
                                        <nts-number-editor v-model="bsm.spot" name="bsm_s"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="K"/>
                                        <nts-number-editor v-model="bsm.strike" name="bsm_k"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="σ"/>
                                        <nts-number-editor v-model="bsm.volatility" name="bsm_sigma"/>
                                    </div>
                                </div>
                                <div class="fin-calc__actions">
                                    <button class="demo-btn proceed" type="button" @click="emit('calcBsm')">Tính
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article class="catalog-ts-api-card fin-calc__scenario-card fin-calc__scenario-card--compact">
                            <header class="catalog-ts-api-card__head">
                                <h3 class="catalog-ts-api-card__title">#221 Dollar VaR</h3>
                            </header>
                            <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                                <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                    <div>
                                        <nts-form-label text="V"/>
                                        <nts-number-editor v-model="dollarVar.portfolioValue" name="var_v"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="σ"/>
                                        <nts-number-editor v-model="dollarVar.stdDev" name="var_sigma"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="z"/>
                                        <nts-number-editor v-model="dollarVar.zScore" name="var_z"/>
                                    </div>
                                </div>
                                <div class="fin-calc__actions">
                                    <button class="demo-btn proceed" type="button" @click="emit('calcVar')">Tính
                                    </button>
                                </div>
                            </div>
                        </article>
                    </div>
                    <pre v-if="quickResultText" class="fin-calc__detail-meta">{{ quickResultText }}</pre>
                </div>

                <div v-show="activeTab === 'leverage'" class="catalog-tabs-panel">
                    <article class="catalog-ts-api-card fin-calc__scenario-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Kịch bản đòn bẩy</h3>
                            <span class="catalog-i18n-card__desc">#487–#489 — RWJ Ch.16</span>
                        </header>
                        <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                            <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                <div>
                                    <nts-form-label text="EBIT"/>
                                    <nts-number-editor v-model="capital.ebit" name="lev_ebit"/>
                                </div>
                                <div>
                                    <nts-form-label text="Firm V"/>
                                    <nts-number-editor v-model="capital.firmValue" name="lev_v"/>
                                </div>
                                <div>
                                    <nts-form-label text="Kd"/>
                                    <nts-number-editor v-model="capital.costOfDebt" name="lev_kd"/>
                                </div>
                                <div>
                                    <nts-form-label text="T"/>
                                    <nts-number-editor v-model="capital.taxRate" name="lev_tax"/>
                                </div>
                                <div>
                                    <nts-form-label text="βu"/>
                                    <nts-number-editor v-model="capital.unleveredBeta" name="lev_beta"/>
                                </div>
                                <div>
                                    <nts-form-label text="Nợ cơ sở (D)"/>
                                    <nts-number-editor v-model="baselineDebt" name="lev_debt0"/>
                                </div>
                                <div class="fin-calc__criteria-wide">
                                    <nts-form-label text="Quét mức nợ"/>
                                    <nts-text-editor v-model="debtLevels" name="lev_sweep"/>
                                </div>
                            </div>
                            <div class="fin-calc__actions">
                                <button class="demo-btn proceed" type="button" @click="emit('runDebtScenarios')">#487
                                    Quét nợ
                                </button>
                                <button class="demo-btn" type="button" @click="emit('runMinWacc')">#489 WACC tối thiểu
                                </button>
                            </div>
                            <app-metric-card v-if="minWaccResult" :value="minWaccLabel" label="WACC tối thiểu"/>
                            <div v-if="leverageTableRows.length" class="fin-calc__table-wrap">
                                <table class="catalog-table">
                                    <thead>
                                    <tr>
                                        <th>Nợ</th>
                                        <th>WACC</th>
                                        <th>EPS</th>
                                        <th>DFL</th>
                                        <th>P distress</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr v-for="(row, i) in leverageTableRows" :key="i">
                                        <td>{{ row.debt }}</td>
                                        <td>{{ row.wacc }}</td>
                                        <td>{{ row.eps }}</td>
                                        <td>{{ row.dfl }}</td>
                                        <td>{{ row.distress }}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </article>
                </div>

                <div v-show="activeTab === 'apv'" class="catalog-tabs-panel">
                    <article class="catalog-ts-api-card fin-calc__scenario-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Kịch bản APV</h3>
                            <span class="catalog-i18n-card__desc">#439–#444, #492–#493 — BMA Ch.18</span>
                        </header>
                        <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                            <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                <div>
                                    <nts-form-label text="UFCF₁"/>
                                    <nts-number-editor v-model="apv.ufcf1" name="apv_ufcf1"/>
                                </div>
                                <div>
                                    <nts-form-label text="UFCF₂"/>
                                    <nts-number-editor v-model="apv.ufcf2" name="apv_ufcf2"/>
                                </div>
                                <div>
                                    <nts-form-label text="Ku"/>
                                    <nts-number-editor v-model="apv.unleveredCost" name="apv_ku"/>
                                </div>
                                <div>
                                    <nts-form-label text="r (shield)"/>
                                    <nts-number-editor v-model="apv.discountRate" name="apv_r"/>
                                </div>
                                <div>
                                    <nts-form-label text="Tỷ lệ distress"/>
                                    <nts-number-editor v-model="apv.directDistressFraction" name="apv_distress"/>
                                </div>
                            </div>
                            <div class="fin-calc__actions">
                                <button class="demo-btn proceed" type="button" @click="emit('runApvSweep')">#492 Quét
                                    APV
                                </button>
                                <button class="demo-btn" type="button" @click="emit('runMaxApv')">#493 APV tối đa
                                </button>
                            </div>
                            <app-metric-card v-if="maxApvResult" :value="maxApvLabel" label="APV tối đa"/>
                            <div v-if="apvTableRows.length" class="fin-calc__table-wrap">
                                <table class="catalog-table">
                                    <thead>
                                    <tr>
                                        <th>Nợ</th>
                                        <th>APV</th>
                                        <th>WACC</th>
                                        <th>PV lá chắn</th>
                                        <th>PV distress</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr v-for="(row, i) in apvTableRows" :key="i">
                                        <td>{{ row.debt }}</td>
                                        <td>{{ row.apvFull }}</td>
                                        <td>{{ row.wacc }}</td>
                                        <td>{{ row.pvTaxShield }}</td>
                                        <td>{{ row.pvDistress }}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </article>
                </div>

                <div v-show="activeTab === 'portfolio'" class="catalog-tabs-panel">
                    <article class="catalog-ts-api-card fin-calc__scenario-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Tái cân bằng danh mục</h3>
                            <span class="catalog-i18n-card__desc">#496–#505 — BKM Ch.7</span>
                        </header>
                        <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                            <div class="app-inquiry-layout__criteria-grid fin-calc__criteria-grid">
                                <div>
                                    <nts-form-label text="w₁"/>
                                    <nts-number-editor v-model="portfolio.w1" name="pf_w1"/>
                                </div>
                                <div>
                                    <nts-form-label text="w₂"/>
                                    <nts-number-editor v-model="portfolio.w2" name="pf_w2"/>
                                </div>
                                <div>
                                    <nts-form-label text="E(r₁)"/>
                                    <nts-number-editor v-model="portfolio.r1" name="pf_r1"/>
                                </div>
                                <div>
                                    <nts-form-label text="E(r₂)"/>
                                    <nts-number-editor v-model="portfolio.r2" name="pf_r2"/>
                                </div>
                                <div>
                                    <nts-form-label text="Rf"/>
                                    <nts-number-editor v-model="portfolio.riskFree" name="pf_rf"/>
                                </div>
                                <div>
                                    <nts-form-label text="V"/>
                                    <nts-number-editor v-model="portfolio.portfolioValue" name="pf_v"/>
                                </div>
                            </div>
                            <div class="fin-calc__actions">
                                <button class="demo-btn proceed" type="button" @click="emit('runRebalanceTangency')">
                                    #498 Tái cân bằng →
                                    tangency
                                </button>
                            </div>
                            <app-metric-card v-if="rebalanceResult" :value="rebalanceLabel"
                                             label="Danh mục tiếp tuyến"/>
                            <div v-if="rebalanceTrades.length" class="fin-calc__table-wrap">
                                <table class="catalog-table">
                                    <thead>
                                    <tr>
                                        <th>Tài sản</th>
                                        <th>w hiện tại</th>
                                        <th>w mục tiêu</th>
                                        <th>Giao dịch $</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr v-for="(row, i) in rebalanceTrades" :key="i">
                                        <td>{{ row.asset }}</td>
                                        <td>{{ row.from }}</td>
                                        <td>{{ row.to }}</td>
                                        <td>{{ row.trade }}</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </article>
                </div>

                <div v-show="activeTab === 'integrated'" class="catalog-tabs-panel">
                    <article class="catalog-ts-api-card fin-calc__scenario-card">
                        <header class="catalog-ts-api-card__head">
                            <h3 class="catalog-ts-api-card__title">Phân tích tích hợp</h3>
                            <span class="catalog-i18n-card__desc">#506 — quét nợ + WACC tối thiểu + tái cân bằng tangency</span>
                        </header>
                        <div class="catalog-ts-api-card__body fin-calc__scenario-body">
                            <p class="fin-calc__lead">
                                Dùng input từ tab Đòn bẩy, APV và Danh mục trong một lần gọi API.
                            </p>
                            <div class="fin-calc__actions">
                                <button class="demo-btn proceed" type="button" @click="emit('runIntegrated')">
                                    Chạy phân tích tích hợp
                                </button>
                            </div>
                        </div>
                    </article>
                </div>
            </nts-tab-panel>
        </div>
    </article>
</template>

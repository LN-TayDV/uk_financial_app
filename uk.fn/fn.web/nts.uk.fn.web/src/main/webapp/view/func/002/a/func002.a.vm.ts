/**
 * FUNC002 A — Mô hình Kinh tế lượng (Econometric Model Workbench)
 *
 * Sibling to func/001/a (Formula Library), per FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md
 * (Option 4, APPROVED). Phase A scope: Regression tab fully live (OLS/NLS, real backend
 * estimation); Time Series/Volatility/Multivariate tabs list their models' registry_status
 * (mostly REGISTRY_ONLY — Architecture Contract point 9: no mocked results); Results tab hosts
 * the Model Run Record audit trail + the Quantification composer (Model Run Output -> Formula
 * Evaluate -> Result, Architecture Contract point 1).
 *
 * Manual model selection only (Architecture Contract point 5) — this VM never auto-picks a model;
 * it only filters/annotates by live registry_status + eligibility.
 */
import {Bean, ScreenModel, defineScreenRegistration} from '@common/screen';
import {computed, ref} from 'vue';
import './func002.a.style.scss';
import {
    type EligibilityResultDto,
    type ModelRunRecordDto,
    type ModelSpecDto,
    type QuantificationRecordDto,
    fetchQuantifications,
    fetchRegistry,
    fetchRuns,
    formatEconRequestError,
    parseSeriesText,
    postEligibility,
    postEstimate,
    postQuantify,
} from './econometrics/utils/econometrics-api';

export type Func002Tab = 'regression' | 'timeseries' | 'volatility' | 'multivariate' | 'results';

const FUNC002_A_REG = defineScreenRegistration({
    path: 'func/002/a',
    layout: {screenTitle: 'Mô hình Kinh tế lượng'},
});

const FAMILY_BY_TAB: Record<Exclude<Func002Tab, 'results'>, string> = {
    regression: 'REGRESSION',
    timeseries: 'TIME_SERIES',
    volatility: 'VOLATILITY',
    multivariate: 'MULTIVARIATE',
};

@Bean(FUNC002_A_REG)
export class Func002A extends ScreenModel {
    readonly activeTab = ref<Func002Tab>('regression');
    readonly tabs = computed(() => [
        {id: 'regression', title: 'Hồi quy'},
        {id: 'timeseries', title: 'Chuỗi thời gian'},
        {id: 'volatility', title: 'Biến động'},
        {id: 'multivariate', title: 'Đa biến'},
        {id: 'results', title: 'Kết quả & Định lượng'},
    ]);

    // ── Model Registry (loaded once on mount; UI reads registry_status live, never hard-coded) ──
    readonly registry = ref<ModelSpecDto[]>([]);
    readonly registryLoading = ref(false);
    readonly registryError = ref<string | null>(null);

    modelsForFamily(family: string): ModelSpecDto[] {
        return this.registry.value.filter((m) => m.model_family === family);
    }

    readonly modelsForActiveTab = computed(() => {
        const tab = this.activeTab.value;
        if (tab === 'results') return [];
        return this.modelsForFamily(FAMILY_BY_TAB[tab]);
    });

    // ── Regression / Time-series estimation workspace (shared by OLS/NLS/ADF — Phase A scope) ──
    readonly selectedModelId = ref<string>('FE-M-001');
    readonly dependentName = ref('Y');
    readonly dependentValuesText = ref('12.0, 13.5, 11.0, 15.0, 14.2, 16.8, 13.1, 17.5');
    readonly independentName = ref('X1');
    readonly independentValuesText = ref('1.2, 1.3, 1.1, 1.5, 1.4, 1.6, 1.25, 1.7');
    readonly nlsForm = ref<'power' | 'exponential' | 'logarithmic'>('power');
    readonly adfLags = ref<number | null>(null);

    readonly selectedModel = computed(() => this.registry.value.find((m) => m.model_id === this.selectedModelId.value) ?? null);

    readonly eligibility = ref<EligibilityResultDto | null>(null);
    readonly eligibilityLoading = ref(false);
    readonly eligibilityError = ref<string | null>(null);

    readonly estimateLoading = ref(false);
    readonly estimateError = ref<string | null>(null);
    readonly lastRun = ref<ModelRunRecordDto | null>(null);

    private buildSeries() {
        const dependent = {
            name: this.dependentName.value || 'Y',
            values: parseSeriesText(this.dependentValuesText.value),
            frequency: 'quarterly' as const,
            qualityFlag: 'uncertified' as const,
        };
        const independents =
            this.selectedModelId.value === 'FE-M-007'
                ? []
                : [
                      {
                          name: this.independentName.value || 'X1',
                          values: parseSeriesText(this.independentValuesText.value),
                          frequency: 'quarterly' as const,
                          qualityFlag: 'uncertified' as const,
                      },
                  ];
        return {dependent, independents};
    }

    async checkEligibility(): Promise<void> {
        this.eligibilityLoading.value = true;
        this.eligibilityError.value = null;
        try {
            const {dependent, independents} = this.buildSeries();
            this.eligibility.value = await postEligibility({
                modelId: this.selectedModelId.value,
                series: [dependent, ...independents],
            });
        } catch (e) {
            this.eligibility.value = null;
            this.eligibilityError.value = formatEconRequestError(e);
        } finally {
            this.eligibilityLoading.value = false;
        }
    }

    async runEstimate(): Promise<void> {
        this.estimateLoading.value = true;
        this.estimateError.value = null;
        this.lastRun.value = null;
        try {
            const {dependent, independents} = this.buildSeries();
            this.lastRun.value = await postEstimate({
                modelId: this.selectedModelId.value,
                dependent,
                independents,
                form: this.selectedModelId.value === 'FE-M-002' ? this.nlsForm.value : undefined,
                lags: this.selectedModelId.value === 'FE-M-007' ? this.adfLags.value ?? undefined : undefined,
                estimatedBy: 'user',
            });
            await this.refreshRuns();
        } catch (e) {
            this.estimateError.value = formatEconRequestError(e);
        } finally {
            this.estimateLoading.value = false;
        }
    }

    // ── Results & Quantification tab ──
    readonly runs = ref<ModelRunRecordDto[]>([]);
    readonly runsLoading = ref(false);
    readonly runsError = ref<string | null>(null);

    async refreshRuns(): Promise<void> {
        this.runsLoading.value = true;
        this.runsError.value = null;
        try {
            this.runs.value = await fetchRuns();
        } catch (e) {
            this.runsError.value = formatEconRequestError(e);
        } finally {
            this.runsLoading.value = false;
        }
    }

    readonly quantifications = ref<QuantificationRecordDto[]>([]);

    async refreshQuantifications(): Promise<void> {
        try {
            this.quantifications.value = await fetchQuantifications();
        } catch {
            // non-critical — leave list as-is, surfaced via quantifyError on explicit submit only
        }
    }

    readonly quantifyRunId = ref<string>('');
    readonly quantifyOutputField = ref<string>('');
    readonly quantifyQuestion = ref<string>('');
    readonly quantifyFormulaNumber = ref<number>(513);
    readonly quantifyTargetParamKey = ref<string>('coefficient');
    readonly quantifyExtraParamsText = ref<string>('standardError=1.0');
    readonly quantifyLoading = ref(false);
    readonly quantifyError = ref<string | null>(null);
    readonly quantifyResult = ref<QuantificationRecordDto | null>(null);

    private parseExtraParams(): Record<string, number> {
        const out: Record<string, number> = {};
        for (const pair of this.quantifyExtraParamsText.value.split(',')) {
            const [k, v] = pair.split('=').map((s) => s.trim());
            if (k && v !== undefined && Number.isFinite(Number(v))) out[k] = Number(v);
        }
        return out;
    }

    async submitQuantify(): Promise<void> {
        this.quantifyLoading.value = true;
        this.quantifyError.value = null;
        this.quantifyResult.value = null;
        try {
            this.quantifyResult.value = await postQuantify({
                questionVi: this.quantifyQuestion.value || 'Định lượng từ Model Run',
                runId: this.quantifyRunId.value,
                outputField: this.quantifyOutputField.value,
                formulaNumber: this.quantifyFormulaNumber.value,
                formulaParams: this.parseExtraParams(),
                targetParamKey: this.quantifyTargetParamKey.value,
                certifiedBy: 'user',
            });
            await this.refreshQuantifications();
        } catch (e) {
            this.quantifyError.value = formatEconRequestError(e);
        } finally {
            this.quantifyLoading.value = false;
        }
    }

    setTab(tab: Func002Tab): void {
        this.activeTab.value = tab;
        if (tab === 'results' && this.runs.value.length === 0) {
            void this.refreshRuns();
            void this.refreshQuantifications();
        }
    }

    init(): void {
        // registry load deferred to mount (network call)
    }

    mount(): void {
        void this.loadRegistry();
    }

    private async loadRegistry(): Promise<void> {
        this.registryLoading.value = true;
        try {
            this.registry.value = await fetchRegistry();
        } catch (e) {
            this.registryError.value = formatEconRequestError(e);
        } finally {
            this.registryLoading.value = false;
        }
    }

    destroy(): void {
        // no cleanup needed
    }
}

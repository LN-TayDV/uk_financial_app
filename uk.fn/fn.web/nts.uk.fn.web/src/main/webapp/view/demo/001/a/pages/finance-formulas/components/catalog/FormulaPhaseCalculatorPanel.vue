<script lang="ts" setup>
import {computed, onMounted, ref, watch} from 'vue';
import {
    FORMULA_FULL_CATALOG,
    type FormulaCatalogEntry,
} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';
import {
    fetchEvaluateSpecs,
    fmtNum,
    formatRequestError,
    type FormulaEvalSpecDto,
    type FormulaEvaluateResponse,
    postFormulaEvaluate,
} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';
import type {FormulaPhaseDef} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-phases';
import {
    formulaEntryMatchesQuery,
    parseFormulaDesc
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-desc-parser';
import {formulaIdentityLabel} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import {resolveFormulaEquation} from '@view/demo/001/a/pages/finance-formulas/utils/formula-equation-resolve';
import FormulaParamForm from '@view/demo/001/a/pages/finance-formulas/components/form/FormulaParamForm.vue';
import FormulaListItem from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaListItem.vue';
import FormulaCatalogIdentity
    from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaCatalogIdentity.vue';
import {
    parseFlowCsv,
    resolveFlowDefaults,
    validateEvaluateFlows,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-eval-flow-defaults';

defineOptions({name: 'FormulaPhaseCalculatorPanel'});

const props = defineProps<{
    phase: FormulaPhaseDef;
    initialFormulaNum?: number;
}>();

const search = ref('');
const selectedNum = ref<number | null>(null);
const specs = ref<FormulaEvalSpecDto[]>([]);
const paramValues = ref<Record<string, number>>({});
const cashFlows = ref('');
const cashFlows2 = ref('');
const cashFlows3 = ref('');
const loading = ref(false);
const result = ref<FormulaEvaluateResponse | null>(null);
const error = ref('');

const phaseFormulas = computed(() =>
    FORMULA_FULL_CATALOG.filter((e) => e.num >= props.phase.start && e.num <= props.phase.end),
);

const specByNum = computed(() => {
    const map = new Map<number, FormulaEvalSpecDto>();
    for (const s of specs.value) map.set(s.formulaNumber, s);
    return map;
});

const filtered = computed(() => {
    const q = search.value.trim();
    if (!q) return phaseFormulas.value;
    return phaseFormulas.value.filter((e) => formulaEntryMatchesQuery(e, q));
});

const selectedEntry = computed(() =>
    selectedNum.value != null
        ? phaseFormulas.value.find((e) => e.num === selectedNum.value) ?? null
        : null,
);

const selectedSpec = computed(() =>
    selectedNum.value != null ? specByNum.value.get(selectedNum.value) ?? null : null,
);

const selectedParsed = computed(() =>
    selectedEntry.value ? parseFormulaDesc(selectedEntry.value.desc) : null,
);

const selectedIdentity = computed(() => {
    if (!selectedEntry.value || !selectedParsed.value) return null;
    return formulaIdentityLabel(
        selectedEntry.value.num,
        selectedParsed.value.title,
        selectedEntry.value.desc,
    );
});

const selectedEquation = computed(() =>
    selectedEntry.value ? resolveFormulaEquation(selectedEntry.value.num, selectedEntry.value.desc) : null,
);

const canCalculate = computed(() => props.phase.evaluateReady && selectedSpec.value != null);

const loadSpecs = async () => {
    if (!props.phase.evaluateReady) {
        specs.value = [];
        return;
    }
    try {
        specs.value = await fetchEvaluateSpecs(props.phase.id);
    } catch (e) {
        error.value = formatRequestError(e);
    }
};

const applySpecDefaults = (spec: FormulaEvalSpecDto) => {
    const vals: Record<string, number> = {};
    for (const p of spec.params) {
        vals[p.key] = Number(p.defaultValue);
    }
    paramValues.value = vals;
    const flows = resolveFlowDefaults(spec.formulaNumber, spec);
    cashFlows.value = flows.cashFlows;
    cashFlows2.value = flows.cashFlows2;
    cashFlows3.value = flows.cashFlows3;
};

const selectFormula = (entry: FormulaCatalogEntry) => {
    selectedNum.value = entry.num;
    result.value = null;
    error.value = '';
    const spec = specByNum.value.get(entry.num);
    if (spec) applySpecDefaults(spec);
};

const parseFlows = parseFlowCsv;

const runEvaluate = async () => {
    if (!selectedNum.value || !selectedSpec.value) return;
    const flowError = validateEvaluateFlows(selectedSpec.value, {
        cashFlows: cashFlows.value,
        cashFlows2: cashFlows2.value,
        cashFlows3: cashFlows3.value,
    });
    if (flowError) {
        error.value = flowError;
        return;
    }
    loading.value = true;
    error.value = '';
    result.value = null;
    try {
        const body: Parameters<typeof postFormulaEvaluate>[0] = {
            formulaNumber: selectedNum.value,
            params: {...paramValues.value},
        };
        if (selectedSpec.value.requiresCashFlows) {
            body.cashFlows = parseFlows(cashFlows.value);
        }
        if (selectedSpec.value.requiresCashFlows2) {
            body.cashFlows2 = parseFlows(cashFlows2.value);
        }
        if (selectedSpec.value.requiresCashFlows3) {
            body.cashFlows3 = parseFlows(cashFlows3.value);
        }
        result.value = await postFormulaEvaluate(body);
        if (result.value && !result.value.supported && result.value.message) {
            error.value = result.value.message;
        }
    } catch (e) {
        error.value = formatRequestError(e);
    } finally {
        loading.value = false;
    }
};

watch(
    () => specs.value,
    () => {
        if (selectedNum.value == null) return;
        const spec = specByNum.value.get(selectedNum.value);
        if (spec) applySpecDefaults(spec);
    },
);

watch(
    () => props.phase.id,
    () => {
        selectedNum.value = null;
        result.value = null;
        void loadSpecs();
    },
);

watch(
    () => props.initialFormulaNum,
    (num) => {
        if (num == null) return;
        if (num < props.phase.start || num > props.phase.end) return;
        const entry = phaseFormulas.value.find((e) => e.num === num);
        if (entry) selectFormula(entry);
    },
    {immediate: true},
);

onMounted(() => {
    void loadSpecs();
});
</script>

<template>
    <div class="fin-calc fin-calc--phase fin-calc__panel-shell">
        <app-master-detail-layout
            :master-width="380"
            class="catalog-fin-layout__frame fin-calc__panel-split fin-calc__phase-layout fin-calc__workspace-pair"
        >
            <template #master>
                <div
                    class="fin-calc__workspace-col-head fin-calc__panel-master-toolbar fin-calc__master-search fin-calc__master-search--compact">
                    <nts-text-editor v-model="search" name="FormulaSearch" placeholder="Tìm #, mô tả…"/>
                </div>
                <div class="fin-calc__workspace-col-scroll fin-calc__phase-master-scroll">
                    <ul
                        aria-label="Danh sách công thức"
                        class="app-master-detail__list fin-calc__master-list fin-calc__phase-master-list"
                        role="listbox"
                    >
                        <FormulaListItem
                            v-for="entry in filtered"
                            :key="entry.num"
                            :active="selectedNum === entry.num"
                            :entry="entry"
                            @select="selectFormula(entry)"
                        />
                    </ul>
                </div>
            </template>

            <section
                v-if="selectedEntry"
                class="app-master-detail__detail-prose fin-calc__panel-detail fin-calc__phase-detail fin-calc__workspace-col-body"
            >
                <div v-if="canCalculate && selectedSpec"
                     class="fin-calc__phase-detail-shell fin-calc__workspace-col-body">
                    <div class="fin-calc__workspace-col-scroll fin-calc__phase-detail-scroll">
                        <header
                            v-if="selectedIdentity"
                            class="fin-calc__phase-detail-head fin-calc__catalog-preview-head"
                        >
                            <FormulaCatalogIdentity
                                :equation="selectedEquation"
                                :identity="selectedIdentity"
                                equation-variant="head"
                                layout="detail-head"
                            />
                        </header>
                        <FormulaParamForm
                            v-model:cash-flows="cashFlows"
                            v-model:cash-flows2="cashFlows2"
                            v-model:cash-flows3="cashFlows3"
                            v-model:param-values="paramValues"
                            :formula-number="selectedNum"
                            :spec="selectedSpec"
                        />
                        <p v-if="result && !result.supported" class="fin-calc__message fin-calc__message--warn">
                            {{ result.message }}
                        </p>
                    </div>
                    <footer class="fin-calc__workspace-col-foot fin-calc__calc-actions-bar">
                        <div class="fin-calc__calc-actions">
                            <button
                                :disabled="loading"
                                class="demo-btn proceed fin-calc__calc-btn"
                                type="button"
                                @click="runEvaluate"
                            >
                                {{ loading ? 'Đang tính…' : 'Tính toán' }}
                            </button>
                            <div
                                :aria-hidden="!result?.supported"
                                :class="{'fin-calc__result--empty': !result?.supported}"
                                aria-live="polite"
                                class="fin-calc__result fin-calc__result--beside"
                            >
                                <span v-if="result?.supported" class="fin-calc__result-value">
                                    {{ fmtNum(result.result, 6) }}
                                </span>
                            </div>
                        </div>
                    </footer>
                </div>

                <p v-else class="fin-calc__message fin-calc__message--warn">
                    Công thức này chưa có máy tính evaluate.
                    Dùng tab <strong>Tài liệu API</strong> hoặc scenario nếu có REST.
                </p>

                <p v-if="error" class="fin-calc__message fin-calc__message--error">{{ error }}</p>
            </section>

            <section v-else
                     class="app-master-detail__detail-prose fin-calc__panel-detail fin-calc__phase-detail fin-calc__workspace-col-body fin-calc__empty">
                ← Chọn công thức
            </section>
        </app-master-detail-layout>
    </div>
</template>

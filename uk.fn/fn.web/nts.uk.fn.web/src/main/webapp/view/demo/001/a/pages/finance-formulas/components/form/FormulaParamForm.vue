<script lang="ts" setup>
import {computed} from 'vue';
import type {FormulaEvalSpecDto} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';
import {
    buildHeadline,
    cashFlowHint,
    paramIdentityLabel,
    paramIdentityLabelCashFlow,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import {type FlowField, flowSemantics,} from '@view/demo/001/a/pages/finance-formulas/utils/formula-eval-flow-defaults';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';

defineOptions({name: 'FormulaParamForm'});

const props = defineProps<{
    spec: FormulaEvalSpecDto;
    formulaNumber: number | null;
}>();

const paramValues = defineModel<Record<string, number>>('paramValues', {required: true});
const cashFlows = defineModel<string>('cashFlows', {default: ''});
const cashFlows2 = defineModel<string>('cashFlows2', {default: ''});
const cashFlows3 = defineModel<string>('cashFlows3', {default: ''});

const paramFields = computed(() =>
    props.spec.params.map((p) => ({
        ...p,
        lbl: paramIdentityLabel(p.key, p.label),
    })),
);

const semantics = computed(() =>
    props.formulaNumber != null ? flowSemantics(props.formulaNumber, props.spec) : null,
);

function flowFieldLabel(field: FlowField) {
    const sem = semantics.value?.[field];
    if (sem) {
        const abbrev = field === 'cashFlows' ? 'CF' : field === 'cashFlows2' ? 'CF2' : 'CF3';
        return {abbrev, en: sem.en, vi: sem.vi, headline: buildHeadline(abbrev, sem.en)};
    }
    const lbl = paramIdentityLabelCashFlow(field);
    return {
        abbrev: lbl.abbrev,
        en: lbl.en,
        vi: lbl.vi,
        headline: lbl.headline,
    };
}

function flowFieldHint(field: FlowField) {
    return semantics.value?.[field]?.hint ?? cashFlowHint(field);
}
</script>

<template>
    <div class="fin-calc__calc-fields-grid fin-calc__calc-fields">
        <label v-for="p in paramFields" :key="p.key" class="fin-calc__field fin-calc__field--col-4">
            <div class="fin-calc__field-head">
                <FormulaIdentityBlock
                    :abbrev="p.lbl.abbrev"
                    :en="p.lbl.en"
                    :headline="p.lbl.headline"
                    :vi="p.lbl.vi"
                />
            </div>
            <div class="fin-calc__field-input">
                <nts-number-editor v-model="paramValues[p.key]" :name="p.key"/>
            </div>
        </label>

        <label v-if="spec.requiresCashFlows" class="fin-calc__field fin-calc__field--col-4 fin-calc__field--cf">
            <div class="fin-calc__field-head">
                <FormulaIdentityBlock v-bind="flowFieldLabel('cashFlows')"/>
            </div>
            <p class="fin-calc__field-desc">{{ flowFieldHint('cashFlows') }}</p>
            <div class="fin-calc__field-input">
                <nts-text-editor v-model="cashFlows" name="cashFlows"/>
            </div>
        </label>
        <label v-if="spec.requiresCashFlows2" class="fin-calc__field fin-calc__field--col-4 fin-calc__field--cf">
            <div class="fin-calc__field-head">
                <FormulaIdentityBlock v-bind="flowFieldLabel('cashFlows2')"/>
            </div>
            <p class="fin-calc__field-desc">{{ flowFieldHint('cashFlows2') }}</p>
            <div class="fin-calc__field-input">
                <nts-text-editor v-model="cashFlows2" name="cashFlows2"/>
            </div>
        </label>
        <label v-if="spec.requiresCashFlows3" class="fin-calc__field fin-calc__field--col-4 fin-calc__field--cf">
            <div class="fin-calc__field-head">
                <FormulaIdentityBlock v-bind="flowFieldLabel('cashFlows3')"/>
            </div>
            <p class="fin-calc__field-desc">{{ flowFieldHint('cashFlows3') }}</p>
            <div class="fin-calc__field-input">
                <nts-text-editor v-model="cashFlows3" name="cashFlows3"/>
            </div>
        </label>
    </div>
</template>

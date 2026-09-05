<script lang="ts" setup>
import {computed} from 'vue';
import FormulaEquation from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaEquation.vue';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';
import FormulaPathInputNote from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathInputNote.vue';
import type {EnrichedPathStep} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-flow';
import {pathInputKindCss} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-flow';
import {
    formatIdentityModalTitle,
    paramIdentityLabel,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';

defineOptions({name: 'FormulaPathStepModal'});

const props = defineProps<{
    modelValue: boolean;
    step: EnrichedPathStep | null;
    canOpenCalculator?: boolean;
}>();

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
    openCalculator: [];
}>();

const modalTitleText = computed(() => {
    if (!props.step) return 'Chi tiết bước';
    return formatIdentityModalTitle(props.step.formulaNumber, props.step.title);
});

const outputIdentity = computed(() => {
    if (!props.step) return null;
    const id = paramIdentityLabel(props.step.outputDef.key, props.step.outputDef.label);
    if (!id.vi && props.step.outputDef.meaning?.trim()) {
        return {headline: id.headline, vi: props.step.outputDef.meaning.trim()};
    }
    return id;
});

const close = () => {
    emit('update:modelValue', false);
};
</script>

<template>
    <nts-modal
        :close-on-overlay-click="true"
        :model-value="modelValue"
        dialog-class="fin-calc__modal fin-calc__modal--path"
        height="auto"
        width="min(720px, 94vw)"
        @update:model-value="emit('update:modelValue', $event)"
    >
        <template #title>
            <span v-if="step">{{ modalTitleText }}</span>
            <span v-else>Chi tiết bước</span>
        </template>

        <article v-if="step" class="fin-calc__panel-body">
            <section class="fin-calc__panel-eq-block">
                <h5 class="fin-calc__panel-section-title">Công thức</h5>
                <FormulaEquation :equation="step.equation" variant="head"/>
                <p v-if="step.linkFromPrior" class="fin-calc__panel-note">{{ step.linkFromPrior }}</p>
            </section>

            <section>
                <h5 class="fin-calc__panel-section-title">Input — bấm từng dòng để xem lấy số ở đâu</h5>
                <div class="fin-path-input-note-list">
                    <FormulaPathInputNote
                        v-for="input in step.enrichedInputs"
                        :key="input.id"
                        :kind-css="pathInputKindCss(input)"
                        :note="input.dataThinking.fetchNote"
                    />
                </div>
            </section>

            <section class="fin-calc__output-block">
                <h5 class="fin-calc__panel-section-title">Đầu ra</h5>
                <div class="fin-calc__output-line">
                    <code>{{ step.outputDef.key }}</code>
                    <FormulaIdentityBlock v-if="outputIdentity" v-bind="outputIdentity"/>
                </div>
            </section>
        </article>

        <template #footer>
            <button class="no large" type="button" @click="close">Đóng</button>
            <button
                v-if="canOpenCalculator"
                class="proceed large"
                type="button"
                @click="emit('openCalculator')"
            >
                Mở calculator
            </button>
        </template>
    </nts-modal>
</template>

<script lang="ts" setup>

import {computed, ref} from 'vue';

import type {CalculationPathDef} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';

import FormulaPathMindMapCanvas
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathMindMapCanvas.vue';

import FormulaPathPyramidView
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathPyramidView.vue';

import FormulaPathStepModal from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathStepModal.vue';

import FormulaPathInputNote from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathInputNote.vue';

import FormulaEquation from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaEquation.vue';

import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';

import {calculatorTabForFormula} from '@view/demo/001/a/pages/finance-formulas/utils/formula-calculator-routing';

import {
    DATA_SOURCE_KIND_ORDER,
    DATA_SOURCE_SCENARIOS,
    DATA_SOURCE_TAXONOMY,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';

import {
    buildRecursivePathTree,
    collectLeavesByKind,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';

import {
    buildRunbookChecklist,
    type EnrichedPathStep,
    enrichPathSteps,
    pathInputKindCss,
    SOURCE_KIND_META,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-flow';

import {
    formulaIdentityLabel,
    paramIdentityLabel,
    sourceKindChipLabel,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';


defineOptions({name: 'FormulaPathFlowchart'});


const props = defineProps<{

    path: CalculationPathDef;

    onOpenFormula?: (formulaNumber: number) => void;

    /** Chế độ đơn giản — chỉ header + cây tư duy (panel 2 cột) */

    simple?: boolean;

}>();


const steps = computed(() => enrichPathSteps(props.path));

const checklist = computed(() => buildRunbookChecklist(props.path));

const traceRoot = computed(() => buildRecursivePathTree(props.path));

const leafSummary = computed(() => collectLeavesByKind(traceRoot.value));

const finalOutput = computed(() => props.path.steps.at(-1)?.outputDef);


const modalOpen = ref(false);

const modalFormulaNum = ref<number | null>(null);


const modalStep = computed(() => {

    if (modalFormulaNum.value == null) return null;

    return steps.value.find((s) => s.formulaNumber === modalFormulaNum.value) ?? null;

});


function canOpenInCalculator(num: number): boolean {

    return calculatorTabForFormula(num) != null;

}


function openFormulaDetail(num: number) {

    modalFormulaNum.value = num;

    modalOpen.value = true;

}


function openCalculatorFromModal() {

    if (modalFormulaNum.value != null && canOpenInCalculator(modalFormulaNum.value)) {

        props.onOpenFormula?.(modalFormulaNum.value);

        modalOpen.value = false;

    }

}


function checklistKindClass(kind: string): string {

    if (kind === 'evaluate' || kind === 'done') return kind;

    return SOURCE_KIND_META[kind as keyof typeof SOURCE_KIND_META]?.css ?? kind;

}


function stepIdentity(step: EnrichedPathStep) {

    return formulaIdentityLabel(step.formulaNumber, step.title);

}


function outputIdentity(step: EnrichedPathStep) {

    const id = paramIdentityLabel(step.outputDef.key, step.outputDef.label);

    if (!id.vi && step.outputDef.meaning?.trim()) {

        return {headline: id.headline, vi: step.outputDef.meaning.trim()};

    }

    return id;

}

</script>


<template>

    <article :class="{'fin-path-runbook--simple': simple}" class="fin-path-flow fin-path-runbook">

        <header v-if="!simple" class="fin-path-flow__header fin-path-flow__header--compact">

            <div class="fin-path-flow__header-top">

                <span class="fin-path-flow__domain">Phase {{ path.phase }}</span>

                <h4 class="fin-path-flow__name">{{ path.name }}</h4>

            </div>

            <div class="fin-path-runbook__target fin-path-runbook__target--inline fin-calc__panel-eq-block">

                <FormulaEquation :equation="path.target" variant="head"/>

            </div>

            <p v-if="!simple" class="fin-path-flow__summary">{{ path.summary }}</p>

            <div v-if="!simple" class="fin-path-runbook__target">

                <span class="fin-calc__panel-section-title">Output cuối dev cần</span>

                <div class="fin-calc__panel-eq-block">

                    <FormulaEquation :equation="path.target" variant="head"/>

                </div>

                <span class="fin-calc__panel-note">{{ path.targetMeaning }}</span>

            </div>

        </header>


        <section v-if="simple" class="fin-path-pyramid-scroll">
            <FormulaPathPyramidView
                :on-open-formula="openFormulaDetail"
                :path="path"
                :steps="steps"
            />
        </section>

        <section v-else class="fin-path-runbook__mindmap">

            <div v-if="!simple && leafSummary.size" class="fin-path-runbook__leaf-summary">

                <span class="fin-path-runbook__leaf-summary-label">Lá ngoài:</span>

                <span

                    v-for="[kind, nodes] in leafSummary"

                    :key="kind"

                    :class="`fin-path-runbook__leaf-chip--${DATA_SOURCE_TAXONOMY[kind].css}`"

                    class="fin-path-runbook__leaf-chip"

                >

                    {{ DATA_SOURCE_TAXONOMY[kind].short }} ×{{ nodes.length }}

                </span>

            </div>

            <FormulaPathMindMapCanvas :on-open-formula="openFormulaDetail" :path="path" :root="traceRoot"/>

        </section>


        <FormulaPathStepModal

            v-model="modalOpen"

            :can-open-calculator="modalFormulaNum != null && canOpenInCalculator(modalFormulaNum)"

            :step="modalStep"

            @open-calculator="openCalculatorFromModal"

        />


        <template v-if="!simple">

            <details class="fin-path-runbook__legend-fold">

                <summary class="fin-path-runbook__fold-summary">Chú thích 9 loại nguồn &amp; kịch bản</summary>

                <section aria-label="Taxonomy nguồn dữ liệu" class="fin-path-runbook__legend">

                    <span class="fin-path-runbook__legend-title">9 loại nguồn — phán đoán IN→OUT:</span>

                    <span

                        v-for="kind in DATA_SOURCE_KIND_ORDER"

                        :key="kind"

                        :class="`fin-path-runbook__legend-item--${DATA_SOURCE_TAXONOMY[kind].css}`"

                        class="fin-path-runbook__legend-item"

                    >

                {{ sourceKindChipLabel(kind) }}

            </span>

                </section>


                <section class="fin-path-runbook__scenarios">

                    <h5 class="fin-calc__panel-section-title">Kịch bản domain (510 công thức)</h5>

                    <div class="fin-path-runbook__scenario-grid">

                        <article v-for="sc in DATA_SOURCE_SCENARIOS" :key="sc.id"
                                 class="fin-path-runbook__scenario-card">

                            <strong>{{ sc.title }}</strong>

                            <p>{{ sc.when }}</p>

                            <div class="fin-path-runbook__scenario-kinds">

                        <span

                            v-for="k in sc.kinds"

                            :key="k"

                            :class="`fin-path-runbook__scenario-badge--${DATA_SOURCE_TAXONOMY[k].css}`"

                            class="fin-path-runbook__scenario-badge"

                        >

                            {{ DATA_SOURCE_TAXONOMY[k].short }}

                        </span>

                            </div>

                        </article>

                    </div>

                </section>

            </details>


            <details class="fin-path-runbook__checklist-fold">

                <summary class="fin-path-runbook__fold-summary">① Checklist dev (mở rộng)</summary>

                <section class="fin-path-runbook__checklist">

                    <ol class="fin-path-runbook__checklist-list">

                        <li

                            v-for="item in checklist"

                            :key="item.order"

                            :class="`fin-path-runbook__checklist-item--${checklistKindClass(item.kind)}`"

                            class="fin-path-runbook__checklist-item"

                        >

                            <div class="fin-path-runbook__checklist-head">

                                <span class="fin-path-runbook__checklist-num">{{ item.order }}</span>

                                <strong class="fin-calc__identity-headline">{{ item.title }}</strong>

                                <button

                                    v-if="item.formulaNumber"

                                    class="fin-path-runbook__open-btn"

                                    type="button"

                                    @click="openFormulaDetail(item.formulaNumber!)"

                                >

                                    Mở #{{ item.formulaNumber }}

                                </button>

                            </div>

                            <p class="fin-path-runbook__checklist-detail">{{ item.detail }}</p>

                        </li>

                    </ol>

                </section>

            </details>


            <details class="fin-path-runbook__steps-fold">

                <summary class="fin-path-runbook__fold-summary">③ Chi tiết từng bước evaluate (mở rộng)</summary>

                <section class="fin-path-runbook__steps">

                    <h5 class="fin-calc__panel-section-title">Bước evaluate</h5>


                    <article v-for="step in steps" :key="step.id" class="fin-path-runbook__step">

                        <header class="fin-path-runbook__step-head">

                            <span class="fin-path-runbook__step-num">Bước {{ step.stepIndex + 1 }}</span>

                            <button

                                class="fin-path-runbook__step-formula"

                                type="button"

                                @click="openFormulaDetail(step.formulaNumber)"

                            >

                                <FormulaIdentityBlock v-bind="stepIdentity(step)"/>

                            </button>

                            <code class="fin-path-runbook__step-api">{{ step.devApiHint }}</code>

                        </header>


                        <p class="fin-path-runbook__step-action">{{ step.devStepAction }}</p>

                        <div class="fin-calc__panel-eq-block">

                            <FormulaEquation :equation="step.equation" variant="head"/>

                        </div>


                        <div class="fin-path-runbook__inputs">

                            <h5 class="fin-calc__panel-section-title">Param — lấy số ở đâu?</h5>

                            <div class="fin-path-input-note-list">

                                <div

                                    v-for="input in step.enrichedInputs"

                                    :key="input.id"

                                    class="fin-path-runbook__input-item"

                                >

                                    <FormulaPathInputNote

                                        :kind-css="pathInputKindCss(input)"

                                        :note="input.dataThinking.fetchNote"

                                    />

                                    <div

                                        v-if="input.fromFormulaNumber || input.sourceFormulaNumber"

                                        class="fin-path-runbook__input-actions"

                                    >

                                        <button

                                            v-if="input.fromFormulaNumber"

                                            class="fin-path-runbook__open-btn"

                                            type="button"

                                            @click="openFormulaDetail(input.fromFormulaNumber!)"

                                        >

                                            ← #{{ input.fromFormulaNumber }}

                                        </button>

                                        <button

                                            v-else-if="input.sourceFormulaNumber"

                                            class="fin-path-runbook__open-btn"

                                            type="button"

                                            @click="openFormulaDetail(input.sourceFormulaNumber!)"

                                        >

                                            Tính #{{ input.sourceFormulaNumber }}

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>


                        <section class="fin-calc__output-block">

                            <h5 class="fin-calc__panel-section-title">Lưu output</h5>

                            <div class="fin-calc__output-line">

                                <code>{{ step.outputDef.key }}</code>

                                <FormulaIdentityBlock v-bind="outputIdentity(step)"/>

                            </div>

                            <span v-if="step.stepIndex < steps.length - 1" class="fin-calc__source-meta">

                        → feed bước {{ step.stepIndex + 2 }}

                    </span>

                        </section>

                    </article>

                </section>

            </details>


            <footer v-if="finalOutput && !simple" class="fin-path-flow__footer">

                <span class="fin-path-flow__footer-tag">④ Kết quả cuối</span>

                <FormulaIdentityBlock

                    :headline="finalOutput.label"

                    :vi="finalOutput.meaning"

                />

            </footer>

        </template>

    </article>

</template>


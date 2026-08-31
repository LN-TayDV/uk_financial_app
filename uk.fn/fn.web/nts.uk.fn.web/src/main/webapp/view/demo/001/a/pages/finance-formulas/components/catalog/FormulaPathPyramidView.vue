<script lang="ts" setup>
import {computed} from 'vue';
import type {CalculationPathDef} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import FormulaEquation from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaEquation.vue';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';
import FormulaPathInputNote from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathInputNote.vue';
import {type EnrichedPathStep, PATH_ROADMAP_UI,} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-flow';
import {pathDetailCopy} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-list-labels';
import {formulaIdentityLabel} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';

defineOptions({name: 'FormulaPathPyramidView'});

const props = defineProps<{
    path: CalculationPathDef;
    steps: EnrichedPathStep[];
    onOpenFormula?: (formulaNumber: number) => void;
}>();

const ui = PATH_ROADMAP_UI;
const lastStepIndex = computed(() => props.steps.length - 1);
const detail = computed(() => pathDetailCopy(props.path));

function stepIdentity(step: EnrichedPathStep) {
    return formulaIdentityLabel(step.formulaNumber, step.title);
}

function stepThinking(step: EnrichedPathStep) {
    return step.dataThinking;
}

function dataSources(step: EnrichedPathStep) {
    return stepThinking(step)?.dataSources ?? [];
}
</script>

<template>
    <div aria-label="Lộ trình tính toán" class="fin-path-roadmap" role="list">
        <header class="fin-path-roadmap__head">
            <span class="fin-path-roadmap__domain">Phase {{ path.phase }} · {{ detail.domain }}</span>
            <h4 class="fin-path-roadmap__title">{{ detail.title }}</h4>
            <p v-if="detail.summary" class="fin-path-roadmap__summary">{{ detail.summary }}</p>
            <p class="fin-path-roadmap__flow-hint">{{ ui.intro }}</p>

            <div class="fin-path-roadmap__target fin-calc__panel-eq-block">
                <span class="fin-path-roadmap__block-label">Mục tiêu cuối</span>
                <FormulaEquation :equation="path.target" variant="head"/>
                <span class="fin-calc__panel-note">{{ detail.targetMeaning }}</span>
            </div>
        </header>

        <ol class="fin-path-roadmap__track">
            <li
                v-for="step in steps"
                :key="step.id"
                class="fin-path-roadmap__node"
                role="listitem"
            >
                <div class="fin-path-roadmap__node-head">
                    <span class="fin-path-roadmap__node-num">Bước {{ step.stepIndex + 1 }}</span>
                    <FormulaIdentityBlock
                        :headline="stepIdentity(step).headline"
                        :vi="stepIdentity(step).vi"
                    />
                    <p class="fin-path-roadmap__node-desc">{{ stepThinking(step)?.what }}</p>
                </div>

                <section class="fin-path-roadmap__block fin-path-roadmap__block--in">
                    <h5 class="fin-path-roadmap__block-label">{{ ui.inLabel }}</h5>
                    <ul v-if="dataSources(step).length" class="fin-path-roadmap__in-list">
                        <li
                            v-for="item in dataSources(step)"
                            :key="`${step.id}-${item.id}`"
                            class="fin-path-roadmap__in-row"
                        >
                            <FormulaPathInputNote
                                :kind-css="item.kindCss"
                                :note="item.fetchNote"
                                compact
                            />
                        </li>
                    </ul>
                    <p v-else class="fin-path-roadmap__empty">Không cần nhập thêm — dùng kết quả các bước trước.</p>
                </section>

                <div aria-hidden="true" class="fin-path-roadmap__arrow">
                    <span class="fin-path-roadmap__arrow-label">{{ ui.flowDown }}</span>
                </div>

                <section class="fin-path-roadmap__block fin-path-roadmap__block--calc">
                    <h5 class="fin-path-roadmap__block-label">{{ ui.calcLabel }} · #{{ step.formulaNumber }}</h5>
                    <FormulaEquation :display-mode="true" :equation="step.equation" variant="list"/>
                </section>

                <div aria-hidden="true" class="fin-path-roadmap__arrow fin-path-roadmap__arrow--out">
                    <span class="fin-path-roadmap__arrow-label">ra</span>
                </div>

                <section class="fin-path-roadmap__block fin-path-roadmap__block--out">
                    <h5 class="fin-path-roadmap__block-label">{{ ui.outLabel }}</h5>
                    <p class="fin-path-roadmap__out-text">{{ stepThinking(step)?.outputSummary }}</p>
                </section>

                <section class="fin-path-roadmap__block fin-path-roadmap__block--next">
                    <h5 class="fin-path-roadmap__block-label">{{ ui.nextLabel }}</h5>
                    <p class="fin-path-roadmap__next-text">{{ stepThinking(step)?.next }}</p>
                </section>

                <footer v-if="onOpenFormula" class="fin-path-roadmap__node-foot">
                    <button
                        class="fin-path-roadmap__detail-btn"
                        type="button"
                        @click="onOpenFormula(step.formulaNumber)"
                    >
                        Chi tiết công thức · #{{ step.formulaNumber }}
                    </button>
                </footer>

                <div
                    v-if="step.stepIndex < lastStepIndex"
                    aria-hidden="true"
                    class="fin-path-roadmap__link-down"
                />
            </li>
        </ol>
    </div>
</template>

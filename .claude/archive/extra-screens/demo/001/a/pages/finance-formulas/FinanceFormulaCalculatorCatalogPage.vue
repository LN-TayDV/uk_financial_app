<script lang="ts" setup>

/**

 * fn-func Formula Calculator — máy tính công thức tài chính (#1–#510).

 * REST: nts.uk.fn.web → ctx/func/formula/*

 */

import {computed, nextTick, ref} from 'vue';

import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';

import {
    CALCULATOR_NAV_CATALOG,
    toNtsTabSource,
} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-catalog-data';

import {FORMULA_PHASES} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-phases';

import FormulaFullCatalogPanel
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaFullCatalogPanel.vue';

import FormulaPhaseCalculatorPanel
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPhaseCalculatorPanel.vue';

import FormulaCalculationPathsPanel
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaCalculationPathsPanel.vue';

import {
    handleFormulaCatalogSelect,
    openFormulaByNumber
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-calculator-routing';


defineOptions({name: 'FinanceFormulaCalculatorCatalogPage'});


const activeTab = ref(CALCULATOR_NAV_CATALOG[0]?.id ?? 'all-formulas');

const phaseJumpNum = ref<number | undefined>();

const catalogTabSource = computed(() => toNtsTabSource(CALCULATOR_NAV_CATALOG, {compact: true}));

const activePhase = computed(() => FORMULA_PHASES.find((p) => p.tabId === activeTab.value));


const onSelectFormula = (entry: Parameters<typeof handleFormulaCatalogSelect>[0]) => {

    handleFormulaCatalogSelect(
        entry,

        (tab) => {

            activeTab.value = tab;

        },

        (num) => {

            phaseJumpNum.value = num;

        },
    );

};


const onOpenFormulaFromPath = (num: number) => {

    phaseJumpNum.value = undefined;

    void nextTick(() => {

        openFormulaByNumber(
            num,

            (tab) => {

                activeTab.value = tab;

            },

            (formulaNum) => {

                phaseJumpNum.value = formulaNum;

            },
        );

    });

};

</script>


<template>

    <CatalogPageLayout :built-in-docs-only="true">

        <template #demo>

            <article class="catalog-ts-api-card fin-calc__shell fin-calc__shell--workspace">

                <div class="fin-calc__workspace">

                    <nts-tab-panel

                        v-model="activeTab"

                        :data-source="catalogTabSource"

                        class="fin-calc__workspace-tabs"

                        direction="horizontal"

                    >

                        <div

                            v-show="activeTab === 'all-formulas'"

                            class="catalog-tabs-panel fin-calc__workspace-panel fin-calc__workspace-panel--catalog"

                        >

                            <FormulaFullCatalogPanel :on-select-formula="onSelectFormula"/>

                        </div>

                        <div

                            v-show="activeTab === 'calc-paths'"

                            class="catalog-tabs-panel fin-calc__workspace-panel fin-calc__workspace-panel--paths"

                        >

                            <FormulaCalculationPathsPanel :on-open-formula="onOpenFormulaFromPath"/>

                        </div>

                        <div

                            v-if="activePhase"

                            :key="activePhase.tabId"

                            class="catalog-tabs-panel fin-calc__workspace-panel fin-calc__workspace-panel--phase"

                        >

                            <FormulaPhaseCalculatorPanel

                                :initial-formula-num="phaseJumpNum"

                                :phase="activePhase"

                            />

                        </div>

                    </nts-tab-panel>

                </div>

            </article>

        </template>

    </CatalogPageLayout>

</template>


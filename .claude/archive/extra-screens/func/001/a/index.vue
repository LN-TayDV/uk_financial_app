<script lang="ts" setup>
import FinanceFormulaCalculatorCatalogPage
    from '@view/func/001/a/finance-formulas/FinanceFormulaCalculatorCatalogPage.vue';

const vm = getModel('FUNC001_A');
</script>

<template>
    <app-page-layout
        align="start"
        class="func001-a-page fin-calc-page--split-scroll"
        subtitle="Máy tính 510 công thức tài chính — LaTeX, lộ trình, kịch bản"
    >
        <FinanceFormulaCalculatorCatalogPage/>
    </app-page-layout>
</template>

<style>
/* L-SPLIT-SCROLL: khóa overflow trang — cuộn chỉ trong 2 pane workspace */
.func001-a-page.fin-calc-page--split-scroll.uk-app-page,
.func001-a-page.fin-calc-page--split-scroll .uk-app-gallery,
.func001-a-page.fin-calc-page--split-scroll .catalog-page-layout,
.func001-a-page.fin-calc-page--split-scroll .catalog-page-layout__main {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
}

.func001-a-page.fin-calc-page--split-scroll .uk-app-gallery,
.func001-a-page.fin-calc-page--split-scroll .catalog-page-layout,
.func001-a-page.fin-calc-page--split-scroll .catalog-page-layout__main,
.func001-a-page.fin-calc-page--split-scroll .fin-calc__shell--workspace {
    flex: 1 1 0%;
    min-height: 0;
    max-height: 100%;
}
</style>

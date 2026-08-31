<script lang="ts" setup>
import {
    DATA_SOURCE_KIND_ORDER,
    DATA_SOURCE_TAXONOMY,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {sourceKindChipLabel, sourceKindTooltip,} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';

defineOptions({name: 'FormulaPathMindMapLegend'});
</script>

<template>
    <aside aria-label="Chú thích loại nguồn" class="fin-mindmap-legend">
        <div class="fin-mindmap-legend__chips">
            <span
                v-for="kind in DATA_SOURCE_KIND_ORDER"
                :key="kind"
                :class="`fin-mindmap-legend__chip--${DATA_SOURCE_TAXONOMY[kind].css}`"
                :title="sourceKindTooltip(kind)"
                class="fin-mindmap-legend__chip"
            >
                {{ sourceKindChipLabel(kind) }}
            </span>
        </div>
    </aside>
</template>

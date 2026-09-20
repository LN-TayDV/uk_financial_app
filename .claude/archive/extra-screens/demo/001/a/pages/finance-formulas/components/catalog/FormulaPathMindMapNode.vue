<script lang="ts" setup>
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import type {RecursiveSourceNode} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';
import {sourceKindTooltip} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';

defineOptions({name: 'FormulaPathMindMapNode'});

const props = defineProps<{
    node: RecursiveSourceNode;
    compact?: boolean;
    onOpenFormula?: (formulaNumber: number) => void;
}>();

const meta = DATA_SOURCE_TAXONOMY[props.node.kind];
</script>

<template>
    <article
        :class="[
            `fin-mindmap__node--${node.kind}`,
            {
                'fin-mindmap__node--root': node.depth === 0,
                'fin-mindmap__node--compact': compact,
            },
        ]"
        class="fin-mindmap__node"
    >
        <header class="fin-mindmap__node-head">
            <span v-if="node.stepOrder" class="fin-mindmap__step">B{{ node.stepOrder }}</span>
            <span
                :class="`fin-mindmap__badge--${node.kind}`"
                :title="sourceKindTooltip(node.kind)"
                class="fin-mindmap__badge"
            >
                {{ meta.short }}
            </span>
            <span class="fin-mindmap__label-wrap">
                <FormulaIdentityBlock :headline="node.label" :vi="node.labelVi"/>
            </span>
        </header>
        <p v-if="node.stepOrder && node.kind === 'output'" class="fin-mindmap__hub-tag fin-mindmap__hub-tag--sr">ĐẦU RA</p>
        <p v-else-if="node.stepOrder && node.isLeaf" class="fin-mindmap__hub-tag fin-mindmap__hub-tag--sr">ĐẦU VÀO</p>
        <p v-if="!compact" :title="node.dataOrigin" class="fin-mindmap__origin">{{ node.dataOrigin }}</p>
        <p v-if="!compact && node.devAction && node.depth > 0" class="fin-mindmap__action">{{ node.devAction }}</p>
        <button
            v-if="node.formulaNumber && onOpenFormula"
            class="fin-mindmap__open"
            type="button"
            @click.stop="onOpenFormula(node.formulaNumber!)"
        >
            Chi tiết · {{ node.formulaNumber }}
        </button>
    </article>
</template>

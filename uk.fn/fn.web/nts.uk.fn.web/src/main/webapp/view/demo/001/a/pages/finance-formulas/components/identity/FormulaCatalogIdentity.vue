<script lang="ts" setup>
import type {IdentityLabel} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';
import FormulaEquation from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaEquation.vue';

defineOptions({name: 'FormulaCatalogIdentity'});

withDefaults(
    defineProps<{
        abbrev?: string | null;
        en?: string;
        vi?: string | null;
        identity?: IdentityLabel | null;
        equation?: string | null;
        equationVariant?: 'list' | 'table' | 'head';
        layout?: 'list-row' | 'detail-head' | 'table-cell';
        headline?: string;
    }>(),
    {
        equationVariant: 'list',
        layout: 'list-row',
    },
);
</script>

<template>
    <div
        :class="`fin-calc__catalog-identity--${layout}`"
        class="fin-calc__catalog-identity"
    >
        <FormulaIdentityBlock
            v-if="identity"
            :abbrev="identity.abbrev"
            :en="identity.en"
            :headline="identity.headline"
            :vi="identity.vi"
        />
        <FormulaIdentityBlock
            v-else
            :abbrev="abbrev"
            :en="en"
            :headline="headline"
            :vi="vi"
        />
        <FormulaEquation
            v-if="equation"
            :equation="equation"
            :variant="equationVariant"
            class="fin-calc__catalog-identity-eq"
        />
    </div>
</template>

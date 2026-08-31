<script lang="ts" setup>
import {computed} from 'vue';
import type {FormulaCatalogEntry} from '@view/func/001/a/finance-formulas/data/finance-formula-full-catalog';
import {parseFormulaDesc} from '@view/func/001/a/finance-formulas/utils/formula-desc-parser';
import {formulaIdentityLabel} from '@view/func/001/a/finance-formulas/utils/formula-i18n-vi';
import {resolveFormulaEquation} from '@view/func/001/a/finance-formulas/utils/formula-equation-resolve';
import FormulaCatalogIdentity
    from '@view/func/001/a/finance-formulas/components/identity/FormulaCatalogIdentity.vue';

defineOptions({name: 'FormulaListItem'});

const props = defineProps<{
    entry: FormulaCatalogEntry;
    active?: boolean;
}>();

defineEmits<{
    select: [];
}>();

const parsed = computed(() => parseFormulaDesc(props.entry.desc));

const identity = computed(() =>
    formulaIdentityLabel(props.entry.num, parsed.value.title, props.entry.desc),
);

const equation = computed(() => resolveFormulaEquation(props.entry.num, props.entry.desc));
</script>

<template>
    <li
        :class="{
            'is-active': active,
            'fin-calc__list-item--eval': entry.hasEvaluate,
            'fin-calc__list-item--reserved': parsed.reserved,
        }"
    >
        <button class="app-master-detail__list-btn fin-calc__list-btn" type="button" @click="$emit('select')">
            <FormulaCatalogIdentity
                :equation="equation"
                :identity="identity"
                equation-variant="list"
                layout="list-row"
            />
        </button>
    </li>
</template>

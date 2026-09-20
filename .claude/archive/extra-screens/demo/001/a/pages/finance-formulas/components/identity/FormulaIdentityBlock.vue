<script lang="ts" setup>
import {computed} from 'vue';

defineOptions({name: 'FormulaIdentityBlock'});

const props = defineProps<{
    abbrev?: string | null;
    en?: string;
    vi?: string | null;
    /** Dòng 1 — tên tiếng Anh */
    headline?: string;
}>();

const englishLine = computed(() => props.headline?.trim() || props.en?.trim() || '');

const tooltip = computed(() => [englishLine.value, props.vi?.trim()].filter(Boolean).join(' · '));
</script>

<template>
    <div :title="tooltip" class="fin-calc__identity-block">
        <span v-if="englishLine" class="fin-calc__identity-headline fin-calc__identity-headline--en">
            {{ englishLine }}
        </span>
        <span v-if="vi" class="fin-calc__identity-vi">{{ vi }}</span>
    </div>
</template>

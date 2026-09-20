<script lang="ts" setup>
/**
 * Pattern A/B list â€” [Biá»ƒu Ä‘á»“] â†’ modal â†’ chart bound to same option/data.
 * Mounts `<nts-chart>` only while open (ECharts on demand).
 */
import {computed} from 'vue';
import AppShellDialog from './AppShellDialog.vue';

/**
 * Optional `#picker` slot: for a modal opened over more than one candidate chart, pass a small
 * chart-switcher (e.g. `nts-tab-panel` direction="horizontal") here â€” it renders above the chart,
 * inside this same modal, so switching the picker swaps the chart in place without closing/reopening.
 * Purely additive: existing single-chart callers that don't pass this slot are unaffected.
 */
defineOptions({name: 'TableChartModal'});

const props = withDefaults(
    defineProps<{
        title?: string;
        option: Record<string, unknown>;
        width?: number | string;
        chartHeight?: string | number;
    }>(),
    {
        title: 'Biá»ƒu Ä‘á»“',
        width: 720,
        chartHeight: '360px',
    },
);

const open = defineModel<boolean>({default: false});

const openBool = computed({
    get: () => open.value === true,
    set: (v: boolean) => {
        open.value = v === true;
    },
});
</script>

<template>
    <AppShellDialog v-model="openBool" :title="title" :width="width">
        <div v-if="$slots.picker" class="uk-table-chart-modal__picker">
            <slot name="picker"/>
        </div>
        <div class="uk-table-chart-modal__host">
            <nts-chart v-if="openBool" :option="option" :height="chartHeight" width="100%"/>
        </div>
        <template #actions>
            <nts-button text="ÄÃ³ng" variant="primary" @click="openBool = false"/>
        </template>
    </AppShellDialog>
</template>

<style scoped>
.uk-table-chart-modal__host {
    min-height: 280px;
}
.uk-table-chart-modal__picker {
    margin: 0 0 12px;
}
</style>

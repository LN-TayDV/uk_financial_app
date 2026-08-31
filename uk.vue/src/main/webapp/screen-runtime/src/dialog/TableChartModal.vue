<script lang="ts" setup>
/**
 * Pattern A/B list — [Biểu đồ] → modal → chart bound to same option/data.
 * Mounts `<nts-chart>` only while open (ECharts on demand).
 */
import {computed} from 'vue';
import AppShellDialog from './AppShellDialog.vue';

defineOptions({name: 'TableChartModal'});

const props = withDefaults(
    defineProps<{
        title?: string;
        option: Record<string, unknown>;
        width?: number | string;
        chartHeight?: string | number;
    }>(),
    {
        title: 'Biểu đồ',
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
        <div class="uk-table-chart-modal__host">
            <nts-chart v-if="openBool" :option="option" :height="chartHeight" width="100%"/>
        </div>
        <template #actions>
            <nts-button text="Đóng" variant="primary" @click="openBool = false"/>
        </template>
    </AppShellDialog>
</template>

<style scoped>
.uk-table-chart-modal__host {
    min-height: 280px;
}
</style>

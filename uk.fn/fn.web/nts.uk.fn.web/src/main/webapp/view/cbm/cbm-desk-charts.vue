<script lang="ts" setup>
/** Shared CHARTDAT chart strip for CBM desks (Wave 10). */
defineProps<{
    charts: Array<{
        id: string;
        title: string;
        sheet?: string;
        excelName?: string;
        option: Record<string, unknown>;
    }>;
}>();
</script>

<template>
    <section v-if="charts.length" aria-label="Biểu đồ CHARTDAT" class="cbm-desk-charts">
        <p class="cbm-desk-block__title">Biểu đồ (Excel *_CHARTDAT)</p>
        <div
            v-for="ch in charts"
            :key="ch.id"
            class="cbm-desk-charts__item"
        >
            <p class="cbm-desk-charts__title">
                {{ ch.title }}
                <span v-if="ch.excelName" class="cbm-desk-note"> · {{ ch.excelName }}</span>
            </p>
            <nts-chart :option="ch.option" height="260px" width="100%"/>
        </div>
    </section>
</template>

<style scoped>
.cbm-desk-charts {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}

.cbm-desk-charts__item {
    min-width: 0;
}

.cbm-desk-charts__title {
    margin: 0 0 4px;
    font-size: 0.85rem;
    font-weight: 600;
}
</style>

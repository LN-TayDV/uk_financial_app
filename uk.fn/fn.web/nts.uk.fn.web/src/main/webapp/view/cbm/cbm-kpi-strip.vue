<script lang="ts" setup>
import type {FmtCell} from './cbm-format';

defineProps<{
    items: Array<{ label: string; cell: FmtCell; hint?: string }>;
}>();
</script>

<template>
    <section v-if="items.length" aria-label="Chỉ số chính" class="cbm-kpi-strip">
        <div v-for="(it, i) in items" :key="i" class="cbm-kpi-strip__item">
            <p class="cbm-kpi-strip__label">{{ it.label }}</p>
            <p :class="{'is-neg': it.cell.neg}" class="cbm-kpi-strip__value">{{ it.cell.text }}</p>
            <p v-if="it.hint" class="cbm-kpi-strip__hint">{{ it.hint }}</p>
        </div>
    </section>
</template>

<style scoped>
.cbm-kpi-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 8px 16px;
    min-width: 0;
    padding: 8px 0;
    border-top: 1px solid var(--uk-app-border, #e5e7eb);
    border-bottom: 1px solid var(--uk-app-border, #e5e7eb);
}

.cbm-kpi-strip__label {
    margin: 0;
    font-size: 0.75rem;
    opacity: 0.75;
}

.cbm-kpi-strip__value {
    margin: 2px 0 0;
    font-size: 1.15rem;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    text-align: right;
}

.cbm-kpi-strip__value.is-neg {
    color: var(--uk-app-danger, #b91c1c);
}

.cbm-kpi-strip__hint {
    margin: 0;
    font-size: 0.7rem;
    opacity: 0.65;
    text-align: right;
}
</style>

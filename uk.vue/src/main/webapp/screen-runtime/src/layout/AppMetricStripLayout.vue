<script lang="ts" setup>
/**
 * Metric strip — KPI row above main content (inquiry / work pages)
 */
defineOptions({name: 'AppMetricStripLayout'});

withDefaults(
    defineProps<{
      /** Number of metric columns (auto-fit when omitted) */
      columns?: number;
    }>(),
    {},
);
</script>

<template>
  <div class="app-metric-strip-layout">
    <div
        v-if="$slots.metrics"
        :style="columns ? { '--app-metric-columns': String(columns) } : undefined"
        class="app-metric-strip-layout__strip"
    >
      <slot name="metrics"/>
    </div>
    <div class="app-metric-strip-layout__body">
      <slot/>
      <slot name="content"/>
    </div>
  </div>
</template>

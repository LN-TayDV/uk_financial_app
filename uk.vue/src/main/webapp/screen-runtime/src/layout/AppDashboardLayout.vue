<script lang="ts" setup>
/**
 * Dashboard grid â€” Stripe / Grafana widget board
 */
defineOptions({name: 'AppDashboardLayout'});

withDefaults(
    defineProps<{
      /** Grid column count (1â€“6) */
      columns?: number;
      /** Grid gap (px) */
      gap?: number;
    }>(),
    {
      columns: 3,
      gap: 16,
    },
);
</script>

<template>
  <div
      :style="{
            '--app-dashboard-columns': String(columns),
            '--app-dashboard-gap': `${gap}px`,
        }"
      class="app-dashboard"
  >
    <header v-if="$slots.header" class="app-dashboard__header">
      <slot name="header"/>
    </header>
    <div class="app-dashboard__grid">
      <slot/>
    </div>
    <footer v-if="$slots.footer" class="app-dashboard__footer">
      <slot name="footer"/>
    </footer>
  </div>
</template>

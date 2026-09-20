<script lang="ts" setup>
/**
 * Dashboard cell â€” use inside AppDashboardLayout grid
 */
defineOptions({name: 'AppDashboardTile'});

withDefaults(
    defineProps<{
      title?: string;
      /** Column span (1â€“6) */
      span?: number;
      /** Row span */
      rowSpan?: number;
    }>(),
    {
      span: 1,
      rowSpan: 1,
    },
);
</script>

<template>
  <article
      :style="{ gridColumn: `span ${span}`, gridRow: `span ${rowSpan}` }"
      class="app-dashboard__cell"
  >
    <header v-if="title || $slots.header" class="app-dashboard__cell-head">
      <slot name="header">
        <h4 v-if="title" class="app-dashboard__cell-title">{{ title }}</h4>
      </slot>
    </header>
    <div class="app-dashboard__cell-body">
      <slot/>
    </div>
  </article>
</template>

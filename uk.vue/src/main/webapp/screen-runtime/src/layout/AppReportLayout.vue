<script lang="ts" setup>
/**
 * Report viewer — compact toolbar + full-width preview canvas (statements, ledgers)
 */
defineOptions({name: 'AppReportLayout'});

withDefaults(
    defineProps<{
      title?: string;
      subtitle?: string;
    }>(),
    {},
);
</script>

<template>
  <div class="app-report-layout">
    <header v-if="$slots.header || title" class="app-report-layout__head">
      <slot name="header">
        <div class="app-report-layout__title-block">
          <h2 v-if="title" class="app-report-layout__title">{{ title }}</h2>
          <p v-if="subtitle" class="app-report-layout__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </header>

    <div v-if="$slots.toolbar" class="app-report-layout__toolbar">
      <slot name="toolbar"/>
    </div>

    <div class="app-report-layout__canvas">
      <slot/>
      <slot name="preview"/>
    </div>
  </div>
</template>

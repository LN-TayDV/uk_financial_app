<script lang="ts" setup>
/**
 * Metric card — use inside AppMetricStripLayout
 */
import type {AppMetricTone} from './app-layout.types';

defineOptions({name: 'AppMetricCard'});

withDefaults(
    defineProps<{
      label?: string;
      value?: string;
      delta?: string;
      tone?: AppMetricTone;
    }>(),
    {
      tone: 'neutral',
    },
);
</script>

<template>
  <article :class="`is-${tone}`" class="app-metric-card">
        <span v-if="label || $slots.label" class="app-metric-card__label">
            <slot name="label">{{ label }}</slot>
        </span>
    <strong class="app-metric-card__value">
      <slot>{{ value }}</slot>
    </strong>
    <span v-if="delta || $slots.delta" class="app-metric-card__delta">
            <slot name="delta">{{ delta }}</slot>
        </span>
  </article>
</template>

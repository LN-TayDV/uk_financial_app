<script lang="ts" setup>
/**
 * Tableâ€–Chart pairing â€” fixed 50/50, auto-stack below `stackBelow` (R4).
 * Not for reconciliation/compare UI (variable ratio, divider) â€” see AppCompareLayout for that.
 */
defineOptions({name: 'AppPairLayout'});

withDefaults(
    defineProps<{
      /** Viewport width (px) below which panes stack vertically instead of 50/50 */
      stackBelow?: number;
    }>(),
    {
      stackBelow: 960,
    },
);
</script>

<template>
  <div
      :style="{'--app-pair-stack-below': `${stackBelow}px`}"
      class="app-pair"
  >
    <div class="app-pair__primary">
      <slot name="primary"/>
    </div>
    <div class="app-pair__secondary">
      <slot name="secondary"/>
    </div>
  </div>
</template>

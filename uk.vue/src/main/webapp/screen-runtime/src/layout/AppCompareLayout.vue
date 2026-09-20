<script lang="ts" setup>
/**
 * Compare page â€” dual pane for reconciliation / before-after review
 */
import {computed} from 'vue';

defineOptions({name: 'AppCompareLayout'});

const props = withDefaults(
    defineProps<{
      leftTitle?: string;
      rightTitle?: string;
      /** Left pane width ratio (0.2â€“0.8) */
      leftRatio?: number;
    }>(),
    {
      leftRatio: 0.5,
    },
);

const clampedRatio = computed(() => Math.min(0.8, Math.max(0.2, props.leftRatio)));
const leftFr = computed(() => clampedRatio.value);
const rightFr = computed(() => 1 - clampedRatio.value);
</script>

<template>
  <div
      :style="{
            gridTemplateColumns: `minmax(0, ${leftFr}fr) 36px minmax(0, ${rightFr}fr)`,
        }"
      class="app-compare-layout"
  >
    <section class="app-compare-layout__pane app-compare-layout__pane--left">
      <header v-if="$slots['left-header'] || leftTitle" class="app-compare-layout__pane-head">
        <slot name="left-header">
          <h3 v-if="leftTitle" class="app-compare-layout__pane-title">{{ leftTitle }}</h3>
        </slot>
      </header>
      <div class="app-compare-layout__pane-body">
        <slot name="left"/>
      </div>
    </section>

    <div aria-hidden="true" class="app-compare-layout__divider">
      <slot name="divider">
        <span class="app-compare-layout__divider-icon">â‡„</span>
      </slot>
    </div>

    <section class="app-compare-layout__pane app-compare-layout__pane--right">
      <header v-if="$slots['right-header'] || rightTitle" class="app-compare-layout__pane-head">
        <slot name="right-header">
          <h3 v-if="rightTitle" class="app-compare-layout__pane-title">{{ rightTitle }}</h3>
        </slot>
      </header>
      <div class="app-compare-layout__pane-body">
        <slot name="right"/>
      </div>
    </section>
  </div>
</template>

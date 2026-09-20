<script lang="ts" setup>
/**
 * Resizable split pane â€” VS Code / Figma style dual panels
 */
import {computed, ref} from 'vue';
import type {SplitDirection} from './useSplitResize';
import {useSplitResize} from './useSplitResize';

defineOptions({name: 'AppSplitLayout'});

const props = withDefaults(
    defineProps<{
      /** Start pane size (% of container) */
      initialRatio?: number;
      minRatio?: number;
      maxRatio?: number;
      direction?: SplitDirection;
    }>(),
    {
      initialRatio: 42,
      minRatio: 18,
      maxRatio: 82,
      direction: 'horizontal',
    },
);

const rootRef = ref<HTMLElement | null>(null);

const {ratio, onDividerPointerDown, onDividerPointerMove, onDividerPointerUp} = useSplitResize({
  containerRef: rootRef,
  initialRatio: props.initialRatio,
  minRatio: props.minRatio,
  maxRatio: props.maxRatio,
  direction: props.direction,
});

const startStyle = computed(() => {
  if (props.direction === 'horizontal') {
    return {flexBasis: `${ratio.value}%`, width: `${ratio.value}%`};
  }
  return {flexBasis: `${ratio.value}%`, height: `${ratio.value}%`};
});

const endStyle = computed(() => {
  if (props.direction === 'horizontal') {
    return {flexBasis: `${100 - ratio.value}%`, width: `${100 - ratio.value}%`};
  }
  return {flexBasis: `${100 - ratio.value}%`, height: `${100 - ratio.value}%`};
});

defineExpose({ratio, rootRef});
</script>

<template>
  <div
      ref="rootRef"
      :class="`is-${direction}`"
      class="app-split"
  >
    <div :style="startStyle" class="app-split__start">
      <slot name="start"/>
      <slot name="primary"/>
    </div>

    <div
        :aria-orientation="direction === 'horizontal' ? 'vertical' : 'horizontal'"
        :aria-valuenow="Math.round(ratio)"
        class="app-split__divider"
        role="separator"
        tabindex="0"
        @pointercancel="onDividerPointerUp"
        @pointerdown="onDividerPointerDown"
        @pointermove="onDividerPointerMove"
        @pointerup="onDividerPointerUp"
    />

    <div :style="endStyle" class="app-split__end">
      <slot name="end"/>
      <slot name="secondary"/>
    </div>
  </div>
</template>

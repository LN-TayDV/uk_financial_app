<script lang="ts" setup>
/**
 * Master-detail â€” list pane + detail pane (Outlook, Salesforce record view)
 */
import {ref} from 'vue';

defineOptions({name: 'AppMasterDetailLayout'});

withDefaults(
    defineProps<{
      /** Master pane width (px) */
      masterWidth?: number;
      /** Hide master pane (detail full width) */
      masterCollapsed?: boolean;
    }>(),
    {
      masterWidth: 320,
      masterCollapsed: false,
    },
);

const detailRef = ref<HTMLElement | null>(null);

const scrollDetailToTop = (behavior: ScrollBehavior = 'auto'): void => {
  detailRef.value?.scrollTo?.({top: 0, behavior});
};

defineExpose({scrollDetailToTop, detailRef});
</script>

<template>
  <div :class="{ 'is-master-collapsed': masterCollapsed }" class="app-master-detail">
    <aside
        v-if="$slots.master && !masterCollapsed"
        :style="{ flexBasis: `${masterWidth}px`, width: `${masterWidth}px` }"
        class="app-master-detail__master"
    >
      <header v-if="$slots['master-header']" class="app-master-detail__master-head">
        <slot name="master-header"/>
      </header>
      <div class="app-master-detail__master-body">
        <slot name="master"/>
      </div>
    </aside>

    <section class="app-master-detail__detail">
      <header v-if="$slots['detail-header']" class="app-master-detail__detail-head">
        <slot name="detail-header"/>
      </header>
      <div ref="detailRef" class="app-master-detail__detail-body">
        <slot/>
        <slot name="detail"/>
      </div>
    </section>
  </div>
</template>

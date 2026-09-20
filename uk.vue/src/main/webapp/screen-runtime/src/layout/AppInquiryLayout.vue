<script lang="ts" setup>
/**
 * Inquiry page — collapsible search criteria + results grid (banking inquiry screens)
 */
import {ref, watch} from 'vue';

defineOptions({name: 'AppInquiryLayout'});

const props = withDefaults(
    defineProps<{
      /** Criteria panel heading */
      criteriaTitle?: string;
      /** Start with criteria collapsed */
      criteriaCollapsed?: boolean;
    }>(),
    {
      criteriaTitle: 'Search criteria',
      criteriaCollapsed: false,
    },
);

const collapsed = ref(props.criteriaCollapsed);

watch(
    () => props.criteriaCollapsed,
    (value) => {
      collapsed.value = value;
    },
);

const toggleCriteria = (): void => {
  collapsed.value = !collapsed.value;
};

const resultsRef = ref<HTMLElement | null>(null);

const scrollResultsToTop = (behavior: ScrollBehavior = 'auto'): void => {
  resultsRef.value?.scrollTo?.({top: 0, behavior});
};

defineExpose({collapsed, toggleCriteria, scrollResultsToTop, resultsRef});
</script>

<template>
  <div class="app-inquiry-layout">
    <section
        v-if="$slots.criteria || $slots['criteria-actions']"
        :class="{ 'is-collapsed': collapsed }"
        class="app-inquiry-layout__criteria"
    >
      <header class="app-inquiry-layout__criteria-head">
        <button
            :aria-expanded="!collapsed"
            class="app-inquiry-layout__toggle"
            type="button"
            @click="toggleCriteria"
        >
          <span aria-hidden="true" class="app-inquiry-layout__toggle-icon">{{ collapsed ? '▸' : '▾' }}</span>
          <slot name="criteria-header">
            <span class="app-inquiry-layout__criteria-title">{{ criteriaTitle }}</span>
          </slot>
        </button>
        <div v-if="$slots['criteria-actions'] && !collapsed" class="app-inquiry-layout__criteria-bar">
          <slot name="criteria-actions"/>
        </div>
      </header>
      <div v-show="!collapsed" class="app-inquiry-layout__criteria-body">
        <slot name="criteria"/>
      </div>
    </section>

    <section class="app-inquiry-layout__results">
      <header v-if="$slots['results-header']" class="app-inquiry-layout__results-head">
        <slot name="results-header"/>
      </header>
      <div ref="resultsRef" class="app-inquiry-layout__results-body">
        <slot/>
        <slot name="results"/>
      </div>
    </section>
  </div>
</template>

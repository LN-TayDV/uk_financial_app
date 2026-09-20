<script lang="ts" setup>
/**
 * Toolbar page â€” breadcrumb rail + action bar + scroll body (SAP Fiori / Material)
 */
import type {AppBreadcrumbItem} from './app-layout.types';

defineOptions({name: 'AppToolbarLayout'});

withDefaults(
    defineProps<{
      title?: string;
      subtitle?: string;
      breadcrumbs?: AppBreadcrumbItem[];
    }>(),
    {
      breadcrumbs: () => [],
    },
);
</script>

<template>
  <div class="app-toolbar-layout">
    <div
        v-if="$slots.breadcrumb || breadcrumbs.length || title"
        class="app-toolbar-layout__crumb"
    >
      <slot name="breadcrumb">
        <nav v-if="breadcrumbs.length" aria-label="Breadcrumb" class="app-toolbar-layout__breadcrumb">
          <template v-for="(item, index) in breadcrumbs" :key="`${item.label}-${index}`">
            <span v-if="index > 0" aria-hidden="true" class="app-toolbar-layout__sep">/</span>
            <a v-if="item.href" :href="item.href" class="app-toolbar-layout__crumb-link">{{ item.label }}</a>
            <span v-else class="app-toolbar-layout__crumb-text">{{ item.label }}</span>
          </template>
        </nav>
        <div v-if="title" class="app-toolbar-layout__title-block">
          <h2 class="app-toolbar-layout__title">{{ title }}</h2>
          <p v-if="subtitle" class="app-toolbar-layout__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </div>

    <div v-if="$slots.toolbar" class="app-toolbar-layout__bar">
      <slot name="toolbar"/>
    </div>

    <div class="app-toolbar-layout__body">
      <slot/>
    </div>

    <footer v-if="$slots.footer" class="app-toolbar-layout__footer">
      <slot name="footer"/>
    </footer>
  </div>
</template>

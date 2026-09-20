<script lang="ts" setup>
/**
 * Tabbed record detail — header + tab rail + scroll body (account / customer sections)
 */
defineOptions({name: 'AppTabbedDetailLayout'});

withDefaults(
    defineProps<{
      title?: string;
      subtitle?: string;
    }>(),
    {},
);
</script>

<template>
  <div class="app-tabbed-detail">
    <header v-if="$slots.header || title" class="app-tabbed-detail__head">
      <slot name="header">
        <div class="app-tabbed-detail__title-block">
          <h2 v-if="title" class="app-tabbed-detail__title">{{ title }}</h2>
          <p v-if="subtitle" class="app-tabbed-detail__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
    </header>

    <nav v-if="$slots.tabs" class="app-tabbed-detail__tabs" role="tablist">
      <slot name="tabs"/>
    </nav>

    <div v-if="$slots.actions" class="app-tabbed-detail__actions">
      <slot name="actions"/>
    </div>

    <div class="app-tabbed-detail__body">
      <slot/>
      <slot name="panel"/>
    </div>
  </div>
</template>

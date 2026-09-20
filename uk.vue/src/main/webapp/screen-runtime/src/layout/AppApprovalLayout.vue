<script lang="ts" setup>
/**
 * Approval page — status banner + meta row + actions + document (+ optional history)
 */
import type {AppApprovalStatusTone} from './app-layout.types';

defineOptions({name: 'AppApprovalLayout'});

withDefaults(
    defineProps<{
      title?: string;
      subtitle?: string;
      statusLabel?: string;
      statusTone?: AppApprovalStatusTone;
    }>(),
    {
      statusTone: 'pending',
    },
);
</script>

<template>
  <div class="app-approval-layout">
    <header class="app-approval-layout__banner">
      <div class="app-approval-layout__intro">
        <slot name="status">
                    <span
                        v-if="statusLabel"
                        :class="`is-${statusTone}`"
                        class="app-fin-status"
                    >
                        {{ statusLabel }}
                    </span>
        </slot>
        <div v-if="$slots.header || title" class="app-approval-layout__title-block">
          <slot name="header">
            <h2 v-if="title" class="app-approval-layout__title">{{ title }}</h2>
            <p v-if="subtitle" class="app-approval-layout__subtitle">{{ subtitle }}</p>
          </slot>
        </div>
      </div>
      <div v-if="$slots.meta" class="app-approval-layout__meta">
        <slot name="meta"/>
      </div>
    </header>

    <div v-if="$slots.actions" class="app-approval-layout__actions">
      <slot name="actions"/>
    </div>

    <div :class="{ 'has-history': $slots.history }" class="app-approval-layout__main">
      <section class="app-approval-layout__document">
        <slot/>
        <slot name="document"/>
      </section>
      <aside v-if="$slots.history" class="app-approval-layout__history">
        <header v-if="$slots['history-header']" class="app-approval-layout__history-head">
          <slot name="history-header"/>
        </header>
        <div class="app-approval-layout__history-body">
          <slot name="history"/>
        </div>
      </aside>
    </div>
  </div>
</template>

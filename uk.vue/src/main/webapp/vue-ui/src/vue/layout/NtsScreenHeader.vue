<script lang="ts" setup>
/**
 * Toolbar hÃ ng Ä‘áº§u mÃ n phÃ¢n tÃ­ch â€” chuáº©n hoÃ¡ pattern Ä‘Ã£ láº·p láº¡i tay á»Ÿ 16 mÃ n
 * (period badge + Export + "?"-explain + link nguá»“n dá»¯ liá»‡u + deep-link chÃ©o mÃ n).
 */
defineOptions({name: 'NtsScreenHeader'});

withDefaults(
    defineProps<{
      periodLabel?: string;
      periodValue?: string;
      exportText?: string;
      explainText?: string;
      dataSourceText?: string;
      deepLinkText?: string;
    }>(),
    {
      periodLabel: 'Ká»³ phÃ¢n tÃ­ch (asOf)',
    },
);

const emit = defineEmits<{
  export: [];
  'toggle-explain': [];
  'data-source': [];
  'deep-link': [];
}>();
</script>

<template>
  <div class="nts-screen-header">
    <slot name="period">
      <div v-if="periodValue" class="nts-screen-header__field">
        <nts-form-label :text="periodLabel"/>
        <span class="nts-screen-header__period-badge">{{ periodValue }}</span>
      </div>
    </slot>
    <slot name="badges"/>
    <slot name="fields"/>
    <nts-button v-if="exportText" :text="exportText" @click="() => emit('export')"/>
    <nts-button v-if="explainText" :text="explainText" @click="() => emit('toggle-explain')"/>
    <nts-button v-if="dataSourceText" :text="dataSourceText" @click="() => emit('data-source')"/>
    <nts-button-link v-if="deepLinkText" :text="deepLinkText" @click="() => emit('deep-link')"/>
    <slot/>
  </div>
</template>

<script lang="ts" setup>
/**
 * Toolbar hàng đầu màn phân tích — chuẩn hoá pattern đã lặp lại tay ở 16 màn
 * (period badge + Export + "?"-explain + link nguồn dữ liệu + deep-link chéo màn).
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
      periodLabel: 'Kỳ phân tích (asOf)',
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

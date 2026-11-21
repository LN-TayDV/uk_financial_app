<script lang="ts" setup>
/**
 * wiget-ko-ext binding `widget`  EchềE.widget-container (nội dung do component màn hình định nghĩa)
 *
 * Ví dụ pattern:
 * - Classic: #title hoặc prop title + <widget-content>
 * - Portal cpg-*: slot header cpg-000-a + widget-content
 * - ChềEiframe: <widget-content src="..." />
 */
import './widget.scss';
import NtsWidgetTitle from './NtsWidgetTitle.vue';

defineOptions({name: 'NtsWidget', inheritAttrs: false});

defineProps<{
    /** Dùng demo/KTG đơn giản. Portal production chèn cpg-000 v.v. qua slot #title */
    title?: string;
}>();
</script>

<template>
    <div class="widget-container cf" v-bind="$attrs">
        <slot name="title">
            <NtsWidgetTitle v-if="title" :text="title"/>
        </slot>
        <slot/>
    </div>
</template>

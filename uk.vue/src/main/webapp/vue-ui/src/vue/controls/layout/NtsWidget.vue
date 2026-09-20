<script lang="ts" setup>
/**
 * wiget-ko-ext binding `widget` â€Echá»E.widget-container (ná»™i dung do component mÃ n hÃ¬nh Ä‘á»‹nh nghÄ©a)
 *
 * VÃ­ dá»¥ pattern:
 * - Classic: #title hoáº·c prop title + <widget-content>
 * - Portal cpg-*: slot header cpg-000-a + widget-content
 * - Chá»Eiframe: <widget-content src="..." />
 */
import './widget.scss';
import NtsWidgetTitle from './NtsWidgetTitle.vue';

defineOptions({name: 'NtsWidget', inheritAttrs: false});

defineProps<{
    /** DÃ¹ng demo/KTG Ä‘Æ¡n giáº£n. Portal production chÃ¨n cpg-000 v.v. qua slot #title */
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

<script lang="ts" setup>
/** 1 section  Eh3 + div (cấu trúc mặc định sample/template.js / ntsAccordion) */
defineOptions({name: 'NtsAccordionItem'});
</script>

<template>
    <h3>
        <span class="nts-accordion-header-label">
            <slot name="header"/>
        </span>
        <span v-if="$slots.status" class="status">
            <slot name="status"/>
        </span>
        <span v-if="$slots.close" class="close-button ui-icon ui-icon-closethick">
            <slot name="close"/>
        </span>
    </h3>
    <div class="nts-accordion-content">
        <slot/>
    </div>
</template>

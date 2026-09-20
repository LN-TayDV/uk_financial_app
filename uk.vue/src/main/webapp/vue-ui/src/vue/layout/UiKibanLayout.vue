<script lang="ts" setup>
/** v-layout kb â€Ebase.xhtml: #kiban-wrapper.view + ntsErrorDialog */
defineOptions({name: 'UiKibanLayout'});

withDefaults(defineProps<{ preview?: boolean }>(), {preview: false});
</script>

<template>
    <div :id="preview ? undefined : 'kiban-wrapper'" class="view">
        <slot/>
    </div>
</template>

<script lang="ts" setup>
/** v-layout ui-contents / contents-area */
import {computed, ref} from 'vue';
import {useContentsAreaHeight} from './useContentsAreaHeight';

defineOptions({name: 'UiContents'});

const props = withDefaults(
    defineProps<{
        /** Khi false thÃ¬ chiá»u cao tá»± Ä‘á»™ng (preview trong demo) */
        fixedHeight?: boolean;
        preview?: boolean;
    }>(),
    {fixedHeight: true, preview: false},
);

const rootEl = ref<any>(null);
useContentsAreaHeight(rootEl, {
    enabled: computed(() => props.fixedHeight && !props.preview),
});
</script>

<template>
    <div
        :id="preview ? undefined : 'contents-area'"
        ref="rootEl"
        :class="{ 'demo-contents-auto': !fixedHeight || preview }"
        class="contents-area uk-app-canvas"
    >
        <slot/>
    </div>
</template>

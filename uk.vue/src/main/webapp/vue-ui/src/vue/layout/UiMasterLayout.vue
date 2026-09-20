<script lang="ts" setup>/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng v-layout vm / #master-wrapper */
import UiHeader from '@/vue/layout/UiHeader.vue';
import UiMasterNotification from '@/vue/layout/UiMasterNotification.vue';

defineOptions({name: 'UiMasterLayout'});

withDefaults(defineProps<{ preview?: boolean }>(), {preview: false});
</script>

<template>
    <div
        :id="preview ? undefined : 'master-wrapper'"
        :class="{ 'demo-shell-preview': preview }"
        class="view"
    >
        <ui-master-notification v-if="!preview"/>
        <slot name="header">
            <ui-header/>
        </slot>
        <div :id="preview ? undefined : 'master-content'" class="master-content">
            <slot/>
        </div>
    </div>
</template>

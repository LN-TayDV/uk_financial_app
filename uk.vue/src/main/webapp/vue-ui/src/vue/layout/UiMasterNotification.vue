<script lang="ts" setup>
/** v-layout ui-master-notification — #operation-general-info (bao gồm c-notification) */
import NtsNotification from '../feedback/NtsNotification.vue';

defineOptions({name: 'UiMasterNotification', inheritAttrs: false});
</script>

<template>
    <NtsNotification master-chrome v-bind="$attrs">
        <slot/>
    </NtsNotification>
</template>

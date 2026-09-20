<script lang="ts" setup>
/** v-layout pg-name */
import {computed} from 'vue';
import {resolveI18nKey} from '../composables/useI18n';
import NtsSvgIcon from '../feedback/NtsSvgIcon.vue';

defineOptions({name: 'UiPgName'});

const props = defineProps<{
    /** Resource ID hoáº·c chuá»—i hiá»ƒn thá»E*/
    name?: string | boolean;
    back?: string;
}>();

const emit = defineEmits<{ back: [] }>();

const title = computed(() => {
    if (props.name === false || props.name == null) return '';
    if (props.name === true) return '';
    return resolveI18nKey(String(props.name));
});

const onClick = () => {
    if (props.back) emit('back');
};
</script>

<template>
    <div :class="{ navigator: !!back }" class="pg-name" @click="onClick">
        <NtsSvgIcon v-if="back" :height="20" :width="20" name="ARROW_LEFT_SQUARE"/>
        <span>{{ title }}</span>
        <slot/>
    </div>
</template>

<script lang="ts" setup>
/** NhÃ£n form â€” port formlabel-ko-ext; chá»¯ hiá»ƒn thá»‹ qua i18n BE hoáº·c viLocale */
import {computed} from 'vue';
import {viLocale} from '@/locale/vi';
import {useI18nText} from '../../composables/useI18n';
import {getConstraint} from '../../validation/validators';

defineOptions({name: 'NtsFormLabel'});

const props = defineProps<{
    html?: string;
    text?: string;
    constraint?: string;
    required?: boolean;
    enable?: boolean;
}>();

const htmlText = useI18nText(() => props.html ?? props.text ?? '');
const constraintText = computed(() => props.constraint ?? '');

/** Báº¯t buá»™c: props.required hoáº·c constraint BE */
const isRequired = computed(() => {
    if (props.required) return true;
    const meta = getConstraint(constraintText.value);
    return meta?.required === true;
});
</script>

<template>
    <label
        :class="{
            required: isRequired,
            'has-constraint': !!constraintText,
            disabled: props.enable === false,
        }"
        class="form-label"
    >
        <span class="text">
            <span class="text-body" v-html="htmlText"/>
            <sub v-if="isRequired" class="required-mark">{{ viLocale.formLabel.requiredMark }}</sub>
        </span>
    </label>
</template>

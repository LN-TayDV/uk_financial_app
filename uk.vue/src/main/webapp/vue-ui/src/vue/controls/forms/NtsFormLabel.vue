<script lang="ts" setup>
/** Nhãn form — port formlabel-ko-ext; chữ hiển thị qua i18n BE hoặc viLocale */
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

/** Bắt buộc: props.required hoặc constraint BE */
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

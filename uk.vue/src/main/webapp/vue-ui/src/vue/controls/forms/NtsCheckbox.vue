<script lang="ts" setup>
/** Tương đương checkbox-ko-ext / ntsCheckBox */

import {computed, ref} from 'vue';

import {useI18nText} from '../../composables/useI18n';

import {deepEqual} from '../../../util/object';

import {isSelected, toggleSelectableState} from '../../core/types';

defineOptions({name: 'NtsCheckbox'});

type CheckboxModel = boolean | unknown | any[];

const props = withDefaults(
    defineProps<{

        modelValue?: CheckboxModel;

        name?: string;

        text?: string;

        optionText?: string;

        optionValue?: string;

        value?: any;

        readonly?: boolean;

        disabled?: boolean;

        enable?: boolean;

        style?: 'normal' | string;

        tabindex?: number | string;

        /** KO textAlign  E'left' thì class text-left */
        textAlign?: string;

        /** Lỗi validation  E.error / .checkbox-wrappers.error */
        error?: boolean;

        multiple?: boolean;

        /** ÁETGrid  Elegacy label.ntsCheckBox + span.box */

        variant?: 'default' | 'grid';

    }>(),

    {style: 'normal', enable: true, multiple: false, variant: 'default'},
);

const emit = defineEmits<{

    'update:modelValue': [value: CheckboxModel];

    change: [value: CheckboxModel];

}>();

const inputRef = ref<any>(null);

const displayName = useI18nText(() => props.name);

const optionLabel = computed(() => {

    const opt = props.value;

    const key = props.text || props.optionText;

    if (opt && key && typeof opt === 'object' && key in (opt as object)) {

        return String((opt as Record<string, any>)[key]);

    }

    return props.text || props.optionText || '';

});

const resolvedValue = computed(() => {

    if (props.optionValue !== undefined && props.value && typeof props.value === 'object') {

        return (props.value as Record<string, any>)[props.optionValue];

    }

    return props.value !== undefined ? props.value : true;

});

const checked = computed(() => {

    const v = resolvedValue.value;

    if (props.multiple || Array.isArray(props.modelValue)) {

        return isSelected(props.modelValue, v, true);

    }

    if (typeof props.modelValue === 'boolean' && props.value === undefined) {

        return props.modelValue;

    }

    return deepEqual(props.modelValue, v);

});

const isDisabled = computed(() => props.disabled || props.readonly || props.enable === false);

const labelText = computed(() => displayName.value || optionLabel.value);

const wrapperClass = computed(() => [
    'checkbox-wrapper',
    'nts-input',
    `style-${props.style}`,
    labelText.value ? 'with-text' : 'without-text',
    props.textAlign === 'left' ? 'text-left' : '',
    props.error ? 'error' : '',
]);

const onChange = () => {

    if (isDisabled.value) return;

    let next: CheckboxModel;

    const v = resolvedValue.value;

    if (props.multiple || Array.isArray(props.modelValue)) {

        next = toggleSelectableState(
            Array.isArray(props.modelValue) ? props.modelValue : [],

            v,

            true,
        ) as any[];

    } else if (props.value === undefined) {

        next = !props.modelValue;

    } else {

        next = v;

    }

    emit('update:modelValue', next as any);

    emit('change', next as any);

};
</script>

<template>

    <!-- TGrid  Etgrid.ts checkBox(): label.ntsCheckBox -->

    <label

        v-if="variant === 'grid'"

        class="ntsCheckBox"

        tabindex="-1"

        @mousedown.prevent

        @click.stop

    >

        <input

            ref="inputRef"

            :checked="checked"

            :disabled="isDisabled"

            tabindex="-1"

            type="checkbox"

            @change="onChange"

        />

        <span class="box"/>

        <span v-if="labelText" class="label">{{ labelText }}</span>

    </label>

    <!-- KO ntsCheckBox: label.checkbox-wrapper > input + span -->
    <label v-else :class="wrapperClass" tabindex="-1">
        <input
            ref="inputRef"
            :checked="checked"
            :disabled="isDisabled"
            :tabindex="tabindex"
            type="checkbox"
            @change="onChange"
            @click.stop
        />
        <span>{{ labelText }}</span>
    </label>

</template>


<script lang="ts" setup>
/**
 * Ã” nháº­p nhiá»u dÃ²ng â€” port editor-ko-ext ntsMultilineEditor
 */
import {countHalf} from '../../../text/count-half';

defineOptions({name: 'NtsMultilineEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        rows?: number;
        constraint?: { maxLength?: number };
        enable?: boolean;
        readonly?: boolean;
        error?: boolean;
    }>(),
    {modelValue: '', rows: 3, enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
    change: [value: string];
}>();

const onInput = (e: Event) => {
    let v = (e.target as HTMLTextAreaElement).value;
    const max = props.constraint?.maxLength;
    if (max && countHalf(v) > max) v = v.slice(0, max);
    emit('update:modelValue', v);
    emit('change', v);
};
</script>

<template>
    <span :class="{ error }" class="nts-editor-wrapped ntsControl">
        <textarea
            :disabled="!enable"
            :readonly="readonly"
            :rows="rows"
            :value="modelValue"
            class="nts-editor nts-input"
            @input="onInput"
        />
    </span>
</template>

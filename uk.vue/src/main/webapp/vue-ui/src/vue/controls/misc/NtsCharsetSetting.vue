<script lang="ts" setup>
/**
 * charset-setting-ko-ext â€EntsComboBox (tÆ°Æ¡ng Ä‘Æ°Æ¡ng igCombo)
 */
import {computed} from 'vue';
import NtsComboBox from '../forms/NtsComboBox.vue';

defineOptions({name: 'NtsCharsetSetting'});

/** nts.uk.enums.NtsCharset */
const NTS_CHARSET_OPTIONS = [
    {value: 1, fieldName: 'UTF8', localizedName: 'UTF-8'},
    {value: 2, fieldName: 'UTF8_WITH_BOM', localizedName: 'UTF-8 BOM'},
    {value: 3, fieldName: 'SHIFT_JIS', localizedName: 'Shift-JIS'},
] as const;

const props = withDefaults(
    defineProps<{
        /** KO value: 1 | 2 | 3 */
        modelValue?: number | null;
        enable?: boolean;
    }>(),
    {modelValue: 1, enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: number];
    change: [value: number];
}>();

const charsetOptions = [...NTS_CHARSET_OPTIONS];

const selected = computed({
    get: () => props.modelValue ?? 1,
    set: (v: any) => {
        const n = Number(v);
        if (Number.isNaN(n)) return;
        emit('update:modelValue', n as any);
        emit('change', n as any);
    },
});
</script>

<template>
    <div class="ntsControl nts-charset-setting" tabindex="0">
        <NtsComboBox
            v-model="selected"
            :editable="false"
            :enable="enable"
            :options="charsetOptions"
            :visible-items-count="5"
            :width="160"
            options-text="localizedName"
            options-value="value"
        />
    </div>
</template>

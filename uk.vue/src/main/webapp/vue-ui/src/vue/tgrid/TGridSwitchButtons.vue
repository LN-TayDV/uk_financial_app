<script lang="ts" setup>
/** ntsgrid-jquery-ext SwitchButtons — nts-switch-container */
import {computed} from 'vue';

const props = defineProps<{
    modelValue?: unknown;
    options?: Record<string, unknown>[];
    optionsText?: string;
    optionsValue?: string;
    distinction?: Record<string, unknown[]>;
    rowId?: string | number;
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: unknown): void;
}>();

const textKey = () => props.optionsText ?? 'name';
const valueKey = () => props.optionsValue ?? 'code';

const visibleOptions = computed(() => {
    const opts = props.options ?? [];
    const dist = props.distinction;
    if (dist && props.rowId != null && dist[String(props.rowId)]) {
        const allowed = new Set(dist[String(props.rowId)]);
        return opts.filter((o) => allowed.has(o[valueKey()]));
    }
    return opts;
});

function select(opt: Record<string, unknown>) {
    if (props.disabled) return;
    emit('update:modelValue', opt[valueKey()]);
}
</script>

<template>
    <div class="nts-switch-container">
        <button
            v-for="(opt, i) in visibleOptions"
            :key="i"
            :class="{ selected: opt[valueKey()] === modelValue }"
            :disabled="disabled"
            class="nts-switch-button"
            tabindex="-1"
            type="button"
            @click.stop="select(opt)"
        >
            {{ opt[textKey()] }}
        </button>
    </div>
</template>

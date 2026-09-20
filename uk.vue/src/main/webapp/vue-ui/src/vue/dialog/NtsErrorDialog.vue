<script lang="ts" setup>
/** Báº£ng lá»—i (#error-board) â€” port dialog-ko-ext ntsErrorDialog */
import {computed, toValue} from 'vue';
import NtsDialog from './NtsDialog.vue';
import {focusErrorControl, focusGridCellError, isGridCellError} from '../errors/error-focus';
import type {ErrorListItemExt} from '../errors/useErrors';
import {resolveErrorMessageText} from '../errors/resolve-error-i18n';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsErrorDialog'});

const props = defineProps<{
    modelValue?: boolean;
    errors?: ErrorListItemExt[];
    /** panel â€” lá»›p con trong modal cha (z-index cao hÆ¡n ná»™i dung modal) */
    compose?: 'layer' | 'panel';
}>();

const emit = defineEmits<{ 'update:modelValue': [open: boolean] }>();

/** ScreenModel bind Ref â€” unwrap Ä‘á»ƒ NtsDialog / v-for nháº­n giÃ¡ trá»‹ thuáº§n */
const dialogOpen = computed({
    get: () => Boolean(toValue(props.modelValue)),
    set: (open: boolean) => emit('update:modelValue', open),
});

const displayErrors = computed((): ErrorListItemExt[] => {
    const raw = toValue(props.errors);
    if (!Array.isArray(raw)) {
        return [];
    }
    return raw.filter((err): err is ErrorListItemExt => err != null && typeof err === 'object');
});

const close = () => {
    dialogOpen.value = false;
};

const dialogTitle = computed(() => viLocale.errors.dialogTitle);
const closeLabel = computed(() => viLocale.common.close);
const messageColumnLabel = computed(() => viLocale.errors.messageColumn);
const codeColumnLabel = computed(() => viLocale.errors.codeColumn);

const messageForRow = (err: ErrorListItemExt): string => resolveErrorMessageText(err);

const errorCodeForRow = (err: ErrorListItemExt): string => {
    const legacyCode = (err as {code?: unknown}).code;
    return err.errorCode ?? (typeof legacyCode === 'string' ? legacyCode : '');
};

/** Click dÃ²ng lá»—i â€” focus control hoáº·c Ã´ grid (giá»¯ dialog má»Ÿ) */
const onErrorRowClick = (err: ErrorListItemExt) => {
    if (isGridCellError(err)) {
        focusGridCellError(err);
        return;
    }
    if (!err.$control) return;
    focusErrorControl(err.$control);
};
</script>

<template>
    <NtsDialog
        :compose="compose ?? 'layer'"
        :modal="false"
        :model-value="dialogOpen"
        :title="dialogTitle"
        error
        width="auto"
        @update:model-value="dialogOpen = $event"
    >
        <div id="error-board">
            <table class="nts-error-board-table">
                <thead>
                <tr>
                    <th>{{ messageColumnLabel }}</th>
                    <th>{{ codeColumnLabel }}</th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="(err, i) in displayErrors"
                    :key="i"
                    class="error-board-row"
                    @click="onErrorRowClick(err)"
                >
                    <td class="nts-error-board-table__msg-cell">{{ messageForRow(err) }}</td>
                    <td class="nts-error-board-table__code-cell">{{ errorCodeForRow(err) }}</td>
                </tr>
                </tbody>
            </table>
        </div>
        <template #footer>
            <button type="button" @click="close">{{ closeLabel }}</button>
        </template>
    </NtsDialog>
</template>

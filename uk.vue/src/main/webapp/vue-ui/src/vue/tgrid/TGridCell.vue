<script lang="ts" setup>
import {computed, nextTick, ref, watch} from 'vue';

import type {TGridColumn, TGridNtsControl, TGridRow, TGridRowId, TGridCellValue} from './types';

import {CONTROL_TYPE, normalizeControlType} from './control-types';

import {comboDisplayLabel, getOptionKeys, referDisplayLabel, resolveComboOptions,} from './control-options';

import {datePickerUiFormat, formatGridDateDisplay} from './grid-date-format';

import {formatGridTimeDisplay} from './grid-time-format';

import {formatDisplayValue} from './tgrid-display-utils';

import {CELL_COLOR} from './cell-colors';

import NtsCheckbox from '../controls/forms/NtsCheckbox.vue';

import TGridRamassEditor from './TGridRamassEditor.vue';

import TGridSwitchButtons from './TGridSwitchButtons.vue';

import TGridMCombo from './TGridMCombo.vue';

import TGridMButton from './TGridMButton.vue';

import TGridLinkLabel from './TGridLinkLabel.vue';

import TGridReferCell from './TGridReferCell.vue';

import TGridImageCell from './TGridImageCell.vue';
import {getCellTooltipMeasureEl, isCellTextOverflowed} from './composables/useTGridTooltip';
import {domRef} from './dom-ref';

const props = defineProps<{
    column: TGridColumn;
    row: TGridRow;
    rowIndex: number;
    rowId: TGridRowId;
    value: TGridCellValue;
    controlName: string | null;
    controlDef?: TGridNtsControl;

    disabled?: boolean;

    stateClasses?: string[];

    error?: boolean;

    selected?: boolean;

    editing?: boolean;

    colspan?: number;

    rowspan?: number;

    mergeClasses?: string[];

    textStyle?: Record<string, string>;

    textClasses?: string[];

    backgroundStyle?: Record<string, string>;

    backgroundClasses?: string[];

    hideZero?: boolean;

    tooltipText?: string;

    /** FEATURE.INFOBULLE  E省略時に全斁E��ールチッチE*/
    tooltipEnabled?: boolean;

}>();

const emit = defineEmits<{
    (e: 'change', value: TGridCellValue): void;
    (e: 'commit', value: TGridCellValue): void;
    (e: 'select', event: MouseEvent): void;
    (e: 'dblselect', event: MouseEvent): void;
    (e: 'deleteRow', rowId: TGridRowId): void;
    (e: 'tooltipEnter', text: string, anchor: HTMLElement): void;
    (e: 'tooltipLeave'): void;
}>();

const inputRef = domRef();

/** TextBox / Time  Elocal draft avoids controlled-input reset during edit */
const editDraft = ref('');

const controlType = computed(() => normalizeControlType(props.controlDef?.controlType));

const textKey = computed(() => getOptionKeys(props.controlDef).textKey);

const valueKey = computed(() => getOptionKeys(props.controlDef).valueKey);

const comboOptions = computed(() =>

    resolveComboOptions(props.controlDef, props.row, props.rowId),
);

const isCheckbox = computed(() => controlType.value === CONTROL_TYPE.CHECKBOX);

const isSwitchButtons = computed(() => controlType.value === CONTROL_TYPE.SWITCH_BUTTONS);

const isCombo = computed(() => controlType.value === CONTROL_TYPE.COMBOBOX);

const isDate = computed(() =>

    controlType.value === CONTROL_TYPE.DATE_PICKER || props.column.dataType === 'date',
);

const isTime = computed(() => props.column.dataType === 'time');

const isLabel = computed(() =>

    controlType.value === CONTROL_TYPE.LABEL || props.controlName === 'Label',
);

const isLinkLabel = computed(() => controlType.value === CONTROL_TYPE.LINK_LABEL);

const isButton = computed(() => controlType.value === CONTROL_TYPE.BUTTON);

const isDeleteButton = computed(() => controlType.value === CONTROL_TYPE.DELETE_BUTTON);

const isReferButton = computed(() => controlType.value === CONTROL_TYPE.REFER_BUTTON);

const isFlexImage = computed(() => controlType.value === CONTROL_TYPE.FLEX_IMAGE);

const isImage = computed(() => controlType.value === CONTROL_TYPE.IMAGE);

const isTextBox = computed(() =>

    controlType.value === CONTROL_TYPE.TEXTBOX && !isLabel.value && !isDate.value && !isTime.value,
);

/** Cột control / sềE/ ngày  Ecăn giữa ô (legacy mgrid) */
const isCenterAligned = computed(
    () =>
        isCheckbox.value
        || isSwitchButtons.value
        || isButton.value
        || isDeleteButton.value
        || isDate.value
        || isTime.value
        || isCombo.value
        || isReferButton.value,
);

/** Cột số/tiền tệ căn phải — chuẩn ngành (Ant Design/Material Design), xem 03-grid-tree-list.md */
const isRightAligned = computed(() => props.column.dataType === 'number');

const dateFormatKind = computed(() => props.controlDef?.format ?? 'ymd');

const datePickerValue = computed(() => formatGridDateDisplay(props.value, dateFormatKind.value));

const datePickerUiFmt = computed(() => datePickerUiFormat(dateFormatKind.value));

const checkboxLabel = computed(() => {

    const opt = props.controlDef?.optionsMap as Record<string, any> | undefined;

    const key = props.controlDef?.optionsText;

    if (opt && key && key in opt) return String(opt[key]);

    return props.controlDef?.text ?? '';

});

const referLabel = computed(() =>

    referDisplayLabel(props.controlDef, props.value, props.rowId),
);

const displayText = computed(() => {

    if (props.hideZero && props.column.formatter) {
        const raw = formatDisplayValue(props.value, props.column, true, props.column.formatter, props.row);
        if (raw === '') return '';
    }

    if (props.column.formatter) return props.column.formatter(props.value, props.row);

    if (isCombo.value) return comboDisplayLabel(props.controlDef, props.value, comboOptions.value);

    if (isReferButton.value) return referLabel.value;

    if (isDate.value && props.value) return formatGridDateDisplay(props.value, dateFormatKind.value);

    if (isTime.value && props.value) return formatGridTimeDisplay(props.value);

    if (props.hideZero) {
        return formatDisplayValue(props.value, props.column, true, undefined, props.row);
    }

    if (props.value == null) return '';

    return String(props.value);

});

const buttonText = computed(() =>

    props.controlDef?.text ?? (props.value != null ? String(props.value) : ''),
);

const cellClass = computed(() => {
    const base: Record<string, boolean> = {
        mcell: true,
        tcell: true,
        [CELL_COLOR.Error]: !!props.error,
        'cell-selected': !!props.selected,
        'nts-control': !!(
            props.editing && (isTextBox.value || isCombo.value || isDate.value || isTime.value)
        ),
        'tgrid-cell-control': !!(
            isCheckbox.value
            || isSwitchButtons.value
            || isButton.value
            || isDeleteButton.value
            || isCombo.value
            || isReferButton.value
        ),
        mlabel: isLabel.value,
        'halign-left': !isLinkLabel.value && !isCenterAligned.value && !isRightAligned.value,
        'halign-center': isCenterAligned.value || isLinkLabel.value,
        'halign-right': isRightAligned.value && !isLinkLabel.value && !isCenterAligned.value,
        'mgrid-checkbox-cell': isCheckbox.value,
    };
    for (const s of props.stateClasses ?? []) base[s] = true;
    for (const s of props.mergeClasses ?? []) base[s] = true;
    for (const s of props.textClasses ?? []) base[s] = true;
    for (const s of props.backgroundClasses ?? []) base[s] = true;
    return base;
});

const cellStyle = computed(() => ({
    ...(props.backgroundStyle ?? {}),
    ...(props.textStyle ?? {}),
}));

watch(
    () => props.editing,

    async (v) => {

        if (!v) return;

        if (isTextBox.value || isTime.value) {
            editDraft.value = displayText.value;
        }

        await nextTick();

        if (isTextBox.value || isTime.value) {

            inputRef.value?.focus();

            inputRef.value?.select();

        }

    },
);

const onSelect = (e: MouseEvent) => emit('select', e as TGridCellValue);

const onDblSelect = (e: MouseEvent) => emit('dblselect', e as TGridCellValue);

const isOverflowTooltipCandidate = computed(
    () =>
        !isCheckbox.value &&
        !isButton.value &&
        !isDeleteButton.value &&
        !isImage.value &&
        !isFlexImage.value &&
        !isSwitchButtons.value,
);

const onCellMouseEnter = (e: MouseEvent) => {
    const td = e.currentTarget as HTMLElement;
    if (props.tooltipText) {
        emit('tooltipEnter', props.tooltipText as TGridCellValue, td as TGridCellValue);
        return;
    }
    if (!props.tooltipEnabled || !isOverflowTooltipCandidate.value) return;
    const text = displayText.value;
    if (!text?.trim()) return;
    const measureEl = getCellTooltipMeasureEl(td);
    if (isCellTextOverflowed(td)) {
        emit('tooltipEnter', text, td as TGridCellValue);
    }
};

const onCellMouseLeave = () => {
    emit('tooltipLeave');
};

const emitProcessed = (value: TGridCellValue, asCommit = false) => {

    emit('change', value as TGridCellValue);

    if (asCommit) emit('commit', value as TGridCellValue);

};

const onInputKeydown = (e: KeyboardEvent) => {

    if (e.key === 'Enter') {

        emitProcessed(editDraft.value, true);

    }

};

const onMeditBlur = () => {
    emitProcessed(editDraft.value, true);
};

const onButtonClick = () => {

    props.controlDef?.click?.(props.row, props.rowId, props.column.key);

};

const onDeleteClick = () => {

    if (props.controlDef?.deleteRow) {

        props.controlDef.deleteRow(props.row, props.rowId, props.column.key);

    } else {

        emit('deleteRow', props.rowId as TGridCellValue);

    }

};

const onLinkClick = () => {

    props.controlDef?.click?.(props.rowId, props.column.key);

};

const onReferClick = () => {

    const args = {

        value: props.value,

        rowId: props.rowId,

        rowValue: props.row,

        itemList: comboOptions.value,

    };

    props.controlDef?.click?.(args);

};

const onImageClick = () => {

    props.controlDef?.click?.(props.column.key, props.rowId);

};
</script>

<template>

    <td
        :class="cellClass"
        :colspan="colspan && colspan > 1 ? colspan : undefined"
        :data-tg-col-key="column.key"
        :data-tg-row-id="String(rowId)"
        :rowspan="rowspan && rowspan > 1 ? rowspan : undefined"
        :style="cellStyle"
        @dblclick="onDblSelect"
        @mousedown="onSelect"
        @mouseenter="onCellMouseEnter"
        @mouseleave="onCellMouseLeave"
    >

        <NtsCheckbox

            v-if="isCheckbox"

            :enable="!disabled"

            :model-value="!!value"

            :text="checkboxLabel || undefined"

            variant="grid"

            @update:model-value="emitProcessed($event)"

        />

        <TGridSwitchButtons

            v-else-if="isSwitchButtons"

            :disabled="disabled"

            :distinction="controlDef?.distinction"

            :model-value="value"

            :options="controlDef?.options"

            :options-text="controlDef?.optionsText"

            :options-value="controlDef?.optionsValue"

            :row-id="rowId"

            @update:model-value="emitProcessed($event)"

        />

        <TGridMCombo

            v-else-if="isCombo && editing"

            :display-mode="controlDef?.displayMode"

            :enable="!disabled"

            :model-value="value"

            :options="comboOptions"

            :options-text="textKey"

            :options-value="valueKey"

            @commit="emitProcessed($event, true)"

            @update:model-value="emitProcessed($event, true)"

        />

        <TGridRamassEditor

            v-else-if="isDate && editing"

            :date-format="datePickerUiFmt"

            :enable="!disabled"

            :model-value="datePickerValue"

            @commit="emitProcessed($event, true)"

        />

        <div v-else-if="isTime && editing" class="medit-container">

            <input

                ref="inputRef"

                v-model="editDraft"

                :disabled="disabled"

                class="medit halign-center medit-active"

                type="text"

                @blur="onMeditBlur"

                @keydown="onInputKeydown"

            />

        </div>

        <div v-else-if="isTextBox && editing" class="medit-container">

            <input

                ref="inputRef"

                v-model="editDraft"

                :disabled="disabled"

                class="medit halign-center medit-active"

                type="text"

                @blur="onMeditBlur"

                @keydown="onInputKeydown"

            />

        </div>

        <TGridMButton

            v-else-if="isButton"

            :disabled="disabled"

            :text="buttonText"

            @click="onButtonClick"

        />

        <TGridMButton

            v-else-if="isDeleteButton"

            :disabled="disabled"

            :text="buttonText"

            @click="onDeleteClick"

        />

        <TGridReferCell

            v-else-if="isReferButton"

            :button-text="controlDef?.text ?? '...'"

            :disabled="disabled"

            :label="referLabel"

            :label-before="controlDef?.labelPosition === 'before'"

            @click="onReferClick"

        />

        <TGridLinkLabel

            v-else-if="isLinkLabel"

            :disabled="disabled"

            :text="displayText"

            @click="onLinkClick"

        />

        <TGridImageCell

            v-else-if="isFlexImage"

            :clickable="!!controlDef?.click"

            :disabled="disabled"

            :source="controlDef?.source"

            @click="onImageClick"

        />

        <TGridImageCell

            v-else-if="isImage"

            :clickable="true"

            :disabled="disabled"

            :source="controlDef?.source"

            @click="onImageClick"

        />

        <span v-else-if="isLabel" class="mlabel">{{ displayText }}</span>

        <span v-else class="mlabel">{{ displayText }}</span>

    </td>

</template>


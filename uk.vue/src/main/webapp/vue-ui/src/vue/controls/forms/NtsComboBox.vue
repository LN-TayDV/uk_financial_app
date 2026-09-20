<script lang="ts" setup>
/**
 * combobox-ko-ext / ntsComboBox â€” DOM igCombo + base.css (khÃ´ng phá»¥ thuá»™c jQuery)
 */
import {toRefs} from 'vue';

import type {ComboColumn} from './combobox/combobox.types';
import NtsComboBoxDropdown from './combobox/NtsComboBoxDropdown.vue';
import {useNtsComboBox} from './combobox/use-nts-combobox';

defineOptions({name: 'NtsComboBox'});

export type {ComboColumn} from './combobox/combobox.types';

const props = withDefaults(
    defineProps<{
        modelValue?: string | number | boolean | null;
        options?: Record<string, string | number | boolean | null | undefined>[];
        optionsText?: string;
        optionsValue?: string;
        columns?: ComboColumn[];
        enable?: boolean;
        editable?: boolean;
        required?: boolean;
        name?: string;
        nullText?: string;
        visibleItemsCount?: number;
        dropDownAttachedToBody?: boolean;
        width?: number | string;
        /** KO selectFirstIfNull â€” máº·c Ä‘á»‹nh true */
        selectFirstIfNull?: boolean;
    }>(),
    {
        options: () => [],
        enable: true,
        editable: false,
        required: false,
        dropDownAttachedToBody: true,
        selectFirstIfNull: true,
    },
);

const emit = defineEmits<{
    'update:modelValue': [value: string | number | boolean | null];
    change: [value: string | number | boolean | null];
}>();

const {
    modelValue,
    options,
    optionsText,
    optionsValue,
    columns,
    enable,
    editable,
    required,
    nullText,
    visibleItemsCount,
    dropDownAttachedToBody,
    width,
    selectFirstIfNull,
} = toRefs(props);

const {
    open,
    rootRef,
    dropdownRef,
    filterText,
    valueKey,
    columns: effectiveColumns,
    filtered,
    selectedRow,
    hasError,
    wrapperStyle,
    listNeedsScroll,
    listHolderStyle,
    comboModeClass,
    showColumnStyle,
    listColumnStyle,
    dropdownAttachedStyle,
    dropdownInlineStyle,
    toggleOpen,
    select,
    onKeydown,
} = useNtsComboBox(
    {
        get modelValue() {
            return modelValue.value ?? null;
        },
        get options() {
            return options.value ?? [];
        },
        get optionsText() {
            return optionsText.value;
        },
        get optionsValue() {
            return optionsValue.value;
        },
        get columns() {
            return columns.value;
        },
        get enable() {
            return enable.value ?? true;
        },
        get editable() {
            return editable.value ?? false;
        },
        get required() {
            return required.value ?? false;
        },
        get nullText() {
            return nullText.value;
        },
        get visibleItemsCount() {
            return visibleItemsCount.value;
        },
        get dropDownAttachedToBody() {
            return dropDownAttachedToBody.value ?? true;
        },
        get width() {
            return width.value;
        },
        get selectFirstIfNull() {
            return selectFirstIfNull.value ?? true;
        },
    },
    {
        onUpdate: (value) => emit('update:modelValue', value as string | number | boolean | null),
        onChange: (value) => emit('change', value as string | number | boolean | null),
    },
);
</script>

<template>
    <div
        ref="rootRef"
        :class="{error: hasError, 'ui-state-disabled': !enable}"
        :style="wrapperStyle"
        class="ui-igcombo-wrapper ntsControl nts-vue-combo"
        :role="enable ? 'combobox' : undefined"
        :aria-expanded="enable ? open : undefined"
        :aria-haspopup="enable ? 'listbox' : undefined"
        :aria-disabled="!enable"
        tabindex="0"
        @keydown="onKeydown"
    >
        <div
            :class="[comboModeClass, {'ui-state-active': open}]"
            class="ui-igcombo ui-widget ui-state-default ui-corner-all ui-unselectable"
        >
            <div aria-hidden="true" class="nts-toggle-dropdown">
                <template v-if="selectedRow">
                    <div class="nts-combo-item">
                        <div
                            v-for="(col, i) in effectiveColumns"
                            :key="col.prop"
                            :class="[
                                `nts-column nts-combo-column-${i}`,
                                col.prop.toLowerCase(),
                                col.toggle || '',
                            ]"
                            :style="showColumnStyle(col, i, effectiveColumns.length)"
                        >
                            {{ selectedRow[col.prop] }}&nbsp;
                        </div>
                    </div>
                </template>
                <div v-else-if="nullText" class="nts-combo-column">
                    {{ nullText }}
                </div>
            </div>

            <div
                :aria-disabled="!enable"
                class="ui-igcombo-button ui-state-default ui-unselectable ui-igcombo-button-ltr"
                @click.stop="toggleOpen"
            >
                <div class="ui-igcombo-buttonicon">â–¼</div>
            </div>

            <div
                aria-hidden="true"
                class="ui-igcombo-clear ui-state-default ui-unselectable"
            >
                <div class="ui-igcombo-clearicon"/>
            </div>

            <div
                aria-hidden="true"
                class="ui-igcombo-fieldholder ui-igcombo-fieldholder-ltr ui-corner-left nts-combo-main-field"
            >
                <input
                    class="ui-igcombo-field ui-corner-all"
                    readonly
                    tabindex="-1"
                    type="text"
                />
            </div>

            <input
                :value="modelValue == null ? '' : String(modelValue)"
                class="ui-igcombo-hidden-field"
                type="hidden"
            />
        </div>

        <Teleport v-if="dropDownAttachedToBody" to="body">
            <div
                v-show="open && enable"
                ref="dropdownRef"
                :style="dropdownAttachedStyle"
                class="ui-igcombo-dropdown ui-widget ui-widget-content ui-corner-all ui-igcombo-orientation-bottom nts-vue-combo-dd"
            >
                <NtsComboBoxDropdown
                    :columns="effectiveColumns"
                    :editable="editable"
                    :filter-text="filterText"
                    :filtered="filtered"
                    :list-column-style="listColumnStyle"
                    :list-holder-style="listHolderStyle"
                    :list-needs-scroll="listNeedsScroll"
                    :model-value="modelValue ?? null"
                    :value-key="valueKey"
                    @select="select"
                    @update:filter-text="filterText = $event"
                />
            </div>
        </Teleport>

        <div
            v-else
            v-show="open && enable"
            ref="dropdownRef"
            :style="dropdownInlineStyle"
            class="ui-igcombo-dropdown ui-widget ui-widget-content ui-corner-all ui-igcombo-orientation-bottom nts-vue-combo-dd"
        >
            <NtsComboBoxDropdown
                :columns="effectiveColumns"
                :editable="editable"
                :filter-text="filterText"
                :filtered="filtered"
                :list-column-style="listColumnStyle"
                :list-holder-style="listHolderStyle"
                :list-needs-scroll="listNeedsScroll"
                :model-value="modelValue ?? null"
                :value-key="valueKey"
                @select="select"
                @update:filter-text="filterText = $event"
            />
        </div>
    </div>
</template>

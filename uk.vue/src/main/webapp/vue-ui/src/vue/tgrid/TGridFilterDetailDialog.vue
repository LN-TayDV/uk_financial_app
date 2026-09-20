<script lang="ts" setup>
import {computed, ref, watch} from 'vue';
import NtsComboBox from '../controls/forms/NtsComboBox.vue';
import NtsDatePicker from '../controls/forms/NtsDatePicker.vue';
import NtsTimeEditor from '../controls/forms/NtsTimeEditor.vue';
import NtsDialog from '../dialog/NtsDialog.vue';
import {FilterOptions, type FilterTarget, getFilterTitle, normalizeDateKey,} from './filter-options';
import {type AdvancedFilterForm, formToAdvancedState, hasAdvancedFilter, loadAdvancedForm,} from './filter-advanced';
import type {TGridTemplateApi} from './useTGrid';
import {forceCloseNtsDatePicker} from './filter-detail-dom';
import {TGRID_I18N} from './tgrid-i18n';

/** tgrid.ts createFilterDropdown â€EvisibleItemsCount: 7 */
const FILTER_COMBO_VISIBLE_ITEMS = 7;

const props = defineProps<{
    grid: TGridTemplateApi;
    columnKey: string;
}>();

const emit = defineEmits<{
    (e: 'close'): void;
}>();

const ntsDialogRef = ref<InstanceType<typeof NtsDialog> | null>(null);

const form = ref<AdvancedFilterForm>({
    type: 'equals',
    value: '',
    valueTo: '',
    dateFrom: '',
    dateTo: '',
    timeValue: '',
    timeFrom: '',
    timeTo: '',
});

/** date displayNtsDatePicker */
const dateFromDisplay = ref<string | null>('');
const dateToDisplay = ref<string | null>('');

const target = computed(() => props.grid.getFilterTarget(props.columnKey));
const title = computed(() => getFilterTitle(target.value));
const filterOptions = computed(() => FilterOptions.getByType(target.value));
const noInputOptions = computed(() => FilterOptions.getNoInputOptions(target.value));
const comboItems = computed(() =>
    filterOptions.value.map((o) => ({code: o.value, name: o.label})),
);

const isBetween = computed(() => form.value.type === 'between');
const isTime = computed(() => target.value === 'time');
const isNumber = computed(() => target.value === 'number');
const isDate = computed(() => target.value === 'date');
const isText = computed(() => target.value === 'text');
const needsInput = computed(() => !noInputOptions.value.includes(form.value.type));

/** flt.createFilterDropdown â€Esingle / range view toggle */
const showSinglePanel = computed(() => needsInput.value && !(isBetween.value && !isText.value));
const showRangePanel = computed(() => needsInput.value && isBetween.value && (isNumber.value || isDate.value));
const showTimeRangePanel = computed(() => needsInput.value && isBetween.value && isTime.value);

/** DateFilter â€Etype remount datepicker on type change */
const datePickerMountKey = computed(() => `${form.value.type}-${needsInput.value}`);

const numberPlaceholder = TGRID_I18N.numberPlaceholder;
const textPlaceholder = TGRID_I18N.textPlaceholder;

function dialogScope(): ParentNode | null {
    return ntsDialogRef.value?.getDialogElement?.() ?? null;
}

function yyyymmddToDisplay(v: string): string {
    const s = v.trim();
    if (/^\d{8}$/.test(s)) {
        return `${s.slice(0, 4)}/${s.slice(4, 6)}/${s.slice(6, 8)}`;
    }
    return s;
}

function syncDateDisplayFromForm() {
    dateFromDisplay.value = form.value.dateFrom ? yyyymmddToDisplay(form.value.dateFrom) : '';
    dateToDisplay.value = form.value.dateTo ? yyyymmddToDisplay(form.value.dateTo) : '';
}

function syncFormDatesFromDisplay() {
    form.value.dateFrom = normalizeDateKey(dateFromDisplay.value) ?? '';
    form.value.dateTo = normalizeDateKey(dateToDisplay.value) ?? '';
}

watch(
    () => props.columnKey,
    () => {
        const saved = props.grid.getCurrentAdvancedState(props.columnKey);
        form.value = loadAdvancedForm(target.value, saved);
        syncDateDisplayFromForm();
    },
    {immediate: true},
);

watch(dateFromDisplay, () => {
    form.value.dateFrom = normalizeDateKey(dateFromDisplay.value) ?? '';
});
watch(dateToDisplay, () => {
    form.value.dateTo = normalizeDateKey(dateToDisplay.value) ?? '';
});

/** TimeFilter â€Ebetween reset values on toggletgrid.ts L12917â€E2923 */
watch(
    () => form.value.type,
    (next, prev) => {
        if (target.value !== 'time' || next === prev) return;
        if (next === 'between') {
            form.value.timeValue = '';
        } else {
            form.value.timeFrom = '';
            form.value.timeTo = '';
        }
    },
);

function onFilterTypeChange(code: any) {
    form.value.type = String(code ?? defaultType(target.value));
}

/** createFilterDropdown â€Emousedown: close DatePicker before Combo interaction */
function onFilterTypeHostMousedown() {
    forceCloseNtsDatePicker(dialogScope());
}

function closeDialog() {
    forceCloseNtsDatePicker(dialogScope());
    emit('close');
}

function defaultType(t: FilterTarget): string {
    if (t === 'time') return 'specificTime';
    if (t === 'date') return 'equals';
    return 'equals';
}

function apply() {
    syncFormDatesFromDisplay();
    const enabled = hasAdvancedFilter(target.value, form.value);
    const advanced = formToAdvancedState(target.value, form.value, enabled);
    const sort = props.grid.getCurrentFilterState(props.columnKey).sortOrder;
    props.grid.applyColumnAdvancedFilter(props.columnKey, advanced, sort);
    closeDialog();
}

function cancel() {
    closeDialog();
}

function onDialogOpenChange(open: boolean) {
    if (!open) {
        cancel();
    }
}

function onKeydownEnter(e: KeyboardEvent) {
    e.stopPropagation();
    e.preventDefault();
    apply();
}

function onKeydownEscape(e: KeyboardEvent) {
    e.stopPropagation();
    cancel();
}
</script>

<template>
    <!-- flt.openFilterDetailDialog â€Ents-dialog + legacy DOM structure -->
    <NtsDialog
        ref="ntsDialogRef"
        :close-on-overlay-click="true"
        :model-value="true"
        :title="title"
        :width="480"
        dialog-class="tgrid-filter-detail-dialog mgrid-filter-detail-dialog"
        draggable
        @update:model-value="onDialogOpenChange"
    >
        <div class="filter-detail-content mgrid-filter-detail-body" data-tgrid-filter-detail>
            <div class="filter-option-select">
                <label>{{ TGRID_I18N.filterType }}</label>
                <div class="filter-type-host" @mousedown.capture="onFilterTypeHostMousedown">
                    <NtsComboBox
                        :columns="[{ prop: 'name' }]"
                        :editable="false"
                        :enable="true"
                        :model-value="form.type"
                        :options="comboItems"
                        :required="true"
                        :select-first-if-null="false"
                        :visible-items-count="FILTER_COMBO_VISIBLE_ITEMS"
                        class="filter-type-combobox"
                        drop-down-attached-to-body
                        options-text="name"
                        options-value="code"
                        @update:model-value="onFilterTypeChange"
                    />
                </div>
            </div>

            <!-- TextFilter.createFilterInput -->
            <div v-if="showSinglePanel" class="filter-value-input">
                <template v-if="isText">
                    <label>{{ TGRID_I18N.value }}</label>
                    <input
                        v-model="form.value"
                        :placeholder="textPlaceholder"
                        class="filter-text-input"
                        type="text"
                        @keydown.enter="onKeydownEnter"
                        @keydown.esc="onKeydownEscape"
                    />
                </template>

                <template v-else-if="isNumber">
                    <label>{{ TGRID_I18N.value }}</label>
                    <input
                        v-model="form.value"
                        :placeholder="numberPlaceholder"
                        class="filter-text-input filter-detail-number-input"
                        type="number"
                        @keydown.enter="onKeydownEnter"
                        @keydown.esc="onKeydownEscape"
                    />
                </template>

                <template v-else-if="isDate">
                    <label>{{ TGRID_I18N.value }}</label>
                    <NtsDatePicker
                        :key="`date-single-${datePickerMountKey}`"
                        v-model="dateFromDisplay"
                        :auto-hide="true"
                        accept-japanese-calendar
                        class="filter-detail-date-picker"
                        date-format="DD/MM/YYYY"
                        value-format="YYYYMMDD"
                    />
                </template>

                <template v-else-if="isTime">
                    <label>{{ TGRID_I18N.value }}</label>
                    <div class="filter-search-timeEditor">
                        <NtsTimeEditor
                            v-model="form.timeValue"
                            class="filter-text-input"
                            input-format="time"
                            width="100%"
                        />
                    </div>
                </template>
            </div>

            <!-- NumberFilter / DateFilter.createFilterInputs â€Erange -->
            <div v-if="showRangePanel" class="filter-range-input">
                <div class="filter-range-item">
                    <label>{{ TGRID_I18N.value }}</label>
                    <input
                        v-if="isNumber"
                        v-model="form.value"
                        :placeholder="numberPlaceholder"
                        class="filter-text-input filter-detail-number-input"
                        type="number"
                        @keydown.enter="onKeydownEnter"
                        @keydown.esc="onKeydownEscape"
                    />
                    <NtsDatePicker
                        v-else-if="isDate"
                        :key="`date-from-${datePickerMountKey}`"
                        v-model="dateFromDisplay"
                        :auto-hide="true"
                        accept-japanese-calendar
                        class="filter-detail-date-picker"
                        date-format="DD/MM/YYYY"
                        value-format="YYYYMMDD"
                    />
                </div>
                <span class="filter-range-sep"> {{ TGRID_I18N.rangeTo }} </span>
                <div class="filter-range-item">
                    <label>{{ TGRID_I18N.value }}</label>
                    <input
                        v-if="isNumber"
                        v-model="form.valueTo"
                        :placeholder="numberPlaceholder"
                        class="filter-text-input filter-detail-number-input"
                        type="number"
                        @keydown.enter="onKeydownEnter"
                        @keydown.esc="onKeydownEscape"
                    />
                    <NtsDatePicker
                        v-else-if="isDate"
                        :key="`date-to-${datePickerMountKey}`"
                        v-model="dateToDisplay"
                        :auto-hide="true"
                        accept-japanese-calendar
                        class="filter-detail-date-picker"
                        date-format="DD/MM/YYYY"
                        value-format="YYYYMMDD"
                    />
                </div>
            </div>

            <!-- TimeFilter.createTimeRangeInput -->
            <div v-if="showTimeRangePanel" class="filter-value-range">
                <div class="filter-range-col">
                    <label>{{ TGRID_I18N.value }}</label>
                    <div class="filter-search-timeEditor">
                        <NtsTimeEditor
                            v-model="form.timeFrom"
                            class="filter-text-input"
                            input-format="time"
                            width="100%"
                        />
                    </div>
                </div>
                <div class="filter-range-sep">{{ TGRID_I18N.rangeTo }}</div>
                <div class="filter-range-col">
                    <label>{{ TGRID_I18N.value }}</label>
                    <div class="filter-search-timeEditor">
                        <NtsTimeEditor
                            v-model="form.timeTo"
                            class="filter-text-input"
                            input-format="time"
                            width="100%"
                        />
                    </div>
                </div>
            </div>
        </div>

        <template #footer>
            <button class="proceed filter-apply-btn" type="button" @click="apply">{{ TGRID_I18N.apply }}</button>
            <button class="normal" type="button" @click="cancel">{{ TGRID_I18N.cancel }}</button>
        </template>
    </NtsDialog>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue';
import {
    BLANK_DATE_KEY,
    buildDateFilterTree,
    type DateFilterTreeData,
    dayKeysForMonth,
    dayKeysForYear,
    dayKeysToFilterValues,
    filterValuesToDayKeys,
} from './date-filter-tree';
import {TGRID_I18N} from './tgrid-i18n';

const props = defineProps<{
    source: Record<string, unknown>[];
    columnKey: string;
    initialValues?: string[];
}>();

const emit = defineEmits<{
    (e: 'update:values', values: string[]): void;
}>();

const expandedYears = ref<Set<number>>(new Set());
const expandedMonths = ref<Set<string>>(new Set());
const selectedKeys = ref<Set<string>>(new Set());

const treeData = computed<DateFilterTreeData>(() =>
    buildDateFilterTree(props.source, props.columnKey),
);

watch(
    () => [props.columnKey, props.source, props.initialValues] as const,
    () => {
        const st = props.initialValues;
        if (st?.length) {
            selectedKeys.value = filterValuesToDayKeys(st, treeData.value.dayKeyToRawValues);
        } else {
            selectedKeys.value = new Set(treeData.value.allDayKeys);
        }
        const years = treeData.value.tree.map((y) => y.year);
        expandedYears.value = years.length ? new Set([years[0]]) : new Set();
        expandedMonths.value = new Set();
    },
    {immediate: true},
);

function emitValues() {
    emit('update:values', dayKeysToFilterValues(selectedKeys.value, treeData.value.dayKeyToRawValues) as string[]);
}

function toggleExpandYear(year: number) {
    const next = new Set(expandedYears.value);
    if (next.has(year)) next.delete(year);
    else next.add(year);
    expandedYears.value = next;
}

function toggleExpandMonth(year: number, month: number) {
    const id = `${year}-${month}`;
    const next = new Set(expandedMonths.value);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    expandedMonths.value = next;
}

function isYearExpanded(year: number) {
    return expandedYears.value.has(year);
}

function isMonthExpanded(year: number, month: number) {
    return expandedMonths.value.has(`${year}-${month}`);
}

function isChecked(key: string) {
    return selectedKeys.value.has(key);
}

function setKeys(keys: string[], checked: boolean) {
    const next = new Set(selectedKeys.value);
    keys.forEach((k) => (checked ? next.add(k) : next.delete(k)));
    selectedKeys.value = next;
    emitValues();
}

function toggleKey(key: string) {
    setKeys([key], !selectedKeys.value.has(key));
}

const allChecked = computed({
    get: () =>
        treeData.value.allDayKeys.length > 0
        && treeData.value.allDayKeys.every((k) => selectedKeys.value.has(k)),
    set: (v: boolean) => setKeys(treeData.value.allDayKeys, v),
});

function yearChecked(year: number): boolean | 'indeterminate' {
    const keys = dayKeysForYear(treeData.value.tree, year);
    if (!keys.length) return false;
    const n = keys.filter((k) => selectedKeys.value.has(k)).length;
    if (n === 0) return false;
    if (n === keys.length) return true;
    return 'indeterminate';
}

function monthChecked(year: number, month: number): boolean | 'indeterminate' {
    const keys = dayKeysForMonth(treeData.value.tree, year, month);
    if (!keys.length) return false;
    const n = keys.filter((k) => selectedKeys.value.has(k)).length;
    if (n === 0) return false;
    if (n === keys.length) return true;
    return 'indeterminate';
}

function onYearChange(year: number, e: Event) {
    setKeys(dayKeysForYear(treeData.value.tree, year), (e.target as HTMLInputElement).checked);
}

function onMonthChange(year: number, month: number, e: Event) {
    setKeys(dayKeysForMonth(treeData.value.tree, year, month), (e.target as HTMLInputElement).checked);
}
</script>

<template>
    <!-- DateFilter.drawFilterItemList  Elegacy _tgrid.scss date-filter-tree -->
    <div class="filter-list date-filter-tree">
        <div class="filter-item">
            <div class="checkbox-wrapper nts-input style-normal with-text">
                <label class="ntsCheckBox">
                    <input v-model="allChecked" type="checkbox"/>
                    <span class="mgrid-filter-item-text">{{ TGRID_I18N.selectAll }}</span>
                </label>
            </div>
        </div>

        <div v-if="treeData.hasBlank" class="filter-item">
            <div class="checkbox-wrapper nts-input style-normal with-text">
                <label class="ntsCheckBox">
                    <input
                        :checked="isChecked(BLANK_DATE_KEY)"
                        type="checkbox"
                        @change="toggleKey(BLANK_DATE_KEY)"
                    />
                    <span class="mgrid-filter-item-text">{{ TGRID_I18N.blank }}</span>
                </label>
            </div>
        </div>

        <div v-for="y in treeData.tree" :key="y.year" class="tree-node year-node">
            <div class="filter-item filter-group-year">
                <span
                    :class="{ open: isYearExpanded(y.year) }"
                    class="filter-toggle"
                    @click.stop="toggleExpandYear(y.year)"
                />
                <div class="checkbox-wrapper nts-input style-normal with-text">
                    <label class="ntsCheckBox">
                        <input
                            :checked="yearChecked(y.year) === true"
                            :indeterminate="yearChecked(y.year) === 'indeterminate'"
                            type="checkbox"
                            @change="onYearChange(y.year, $event)"
                        />
                        <span class="mgrid-filter-item-text">{{ TGRID_I18N.formatYearLabel(y.year) }}</span>
                    </label>
                </div>
            </div>

            <div v-show="isYearExpanded(y.year)" class="filter-group-children">
                <div v-for="m in y.months" :key="`${y.year}-${m.month}`" class="tree-node month-node">
                    <div class="filter-item filter-group-month">
                        <span
                            :class="{ open: isMonthExpanded(y.year, m.month) }"
                            class="filter-toggle"
                            @click.stop="toggleExpandMonth(y.year, m.month)"
                        />
                        <div class="checkbox-wrapper nts-input style-normal with-text">
                            <label class="ntsCheckBox">
                                <input
                                    :checked="monthChecked(y.year, m.month) === true"
                                    :indeterminate="monthChecked(y.year, m.month) === 'indeterminate'"
                                    type="checkbox"
                                    @change="onMonthChange(y.year, m.month, $event)"
                                />
                                <span class="mgrid-filter-item-text">{{ m.label }}</span>
                            </label>
                        </div>
                    </div>

                    <div v-show="isMonthExpanded(y.year, m.month)" class="filter-group-children">
                        <div v-for="d in m.days" :key="d.key" class="filter-item">
                            <div class="checkbox-wrapper nts-input style-normal with-text">
                                <label class="ntsCheckBox">
                                    <input
                                        :checked="isChecked(d.key)"
                                        type="checkbox"
                                        @change="toggleKey(d.key)"
                                    />
                                    <span class="mgrid-filter-item-text">{{ TGRID_I18N.formatDayLabel(d.day) }}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

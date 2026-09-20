<script lang="ts" setup>
/** Panel dropdown NtsComboBox â€” dÃ¹ng chung Teleport / inline */
import {viLocale} from '@/locale/vi';

import type {ComboColumn, ComboOption, ComboScalar} from './combobox.types';

defineOptions({name: 'NtsComboBoxDropdown'});

defineProps<{
    editable: boolean;
    filterText: string;
    filtered: ComboOption[];
    columns: ComboColumn[];
    valueKey: string;
    modelValue: ComboScalar;
    listNeedsScroll: boolean;
    listHolderStyle: Record<string, string>;
    listColumnStyle: (col: ComboColumn) => Record<string, string>;
}>();

const emit = defineEmits<{
    'update:filterText': [value: string];
    select: [row: ComboOption];
}>();
</script>

<template>
    <div v-if="editable" class="ui-igcombo-fieldholder nts-combo-filter ntsControl">
        <input
            :placeholder="viLocale.common.search"
            :value="filterText"
            autocomplete="off"
            class="ui-igcombo-field ui-corner-all nts-input"
            tabindex="-1"
            type="text"
            @input="emit('update:filterText', ($event.target as HTMLInputElement).value)"
            @click.stop
        />
    </div>
    <div class="ui-igcombo-list">
        <ul
            :class="['ui-igcombo-listitemholder', {'uk-scrollable': listNeedsScroll}]"
            :style="listHolderStyle"
        >
            <li
                v-for="(row, idx) in filtered"
                :key="String(row[valueKey] ?? idx)"
                :class="{'ui-state-active': row[valueKey] === modelValue}"
                class="ui-igcombo-listitem ui-state-default ui-unselectable"
                @click="emit('select', row)"
            >
                <div class="nts-combo-item">
                    <div
                        v-for="(col, i) in columns"
                        :key="col.prop"
                        :class="[
                            `nts-column nts-combo-column-${i}`,
                            col.prop.toLowerCase(),
                            col.toggle || '',
                        ]"
                        :style="listColumnStyle(col)"
                    >
                        {{ row[col.prop] }}&nbsp;
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

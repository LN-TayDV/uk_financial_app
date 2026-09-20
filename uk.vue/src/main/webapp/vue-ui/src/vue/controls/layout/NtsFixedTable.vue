<script lang="ts" setup>
/**
 * å›ºå®šï¿½EãƒEï¿½ï¿½ãƒEï¿½Eãƒ–ãƒ« â€Efixed-table-jquery-ext.ts / _fixedtable.scss 1:1
 */
import {computed, nextTick, onMounted, ref, toRef} from 'vue';
import {useFixedTable} from '../../fixed-table/useFixedTable';
import {resolveGttShellHeightPx} from '../../grid/gtt-shell-size';
import OverflowTooltipHost from '../../shared/OverflowTooltipHost.vue';
import {useOverflowTooltip} from '../../shared/useOverflowTooltip';

defineOptions({name: 'NtsFixedTable'});

const props = withDefaults(
    defineProps<{
        height?: number | string;
        width?: number | string;
        /** KO rows â€Eå¤–æž  = rows ÃE30 + header 30 */
        rows?: number;
        autoResize?: boolean;
        /** Chá»n báº±ng click hÃ ng (giao diá»‡n tÆ°Æ¡ng Ä‘Æ°Æ¡ng NtsGridList) */
        selectable?: boolean;
        /** Chá»Esá»EhÃ ng Ä‘Æ°á»£c chá»n (báº¯t Ä‘áº§u tá»« 0) */
        modelValue?: number;
        /** çœç•¥ã‚»ãƒ« hover tooltip */
        enableTooltip?: boolean;
    }>(),
    {
        height: 'auto',
        selectable: false,
        enableTooltip: true,
    },
);

const emit = defineEmits<{
    'update:modelValue': [index: number];
    selectionChange: [index: number];
    rowClick: [index: number];
}>();

const tableRef = ref<any>(null);

const resolvedHeight = computed(() =>
    resolveGttShellHeightPx({
        height: props.height,
        rows: props.rows,
        includeHeader: true,
    }),
);

const layoutOptions = computed(() => ({
    height: resolvedHeight.value != null ? resolvedHeight.value : props.height,
    width: props.width,
    autoResize: props.autoResize,
    selectable: props.selectable,
}));

const api = useFixedTable(tableRef, layoutOptions, {
    selectedIndex: toRef(props, 'modelValue'),
    onSelectionChange: (index) => {
        emit('update:modelValue', index as any);
        emit('selectionChange', index as any);
        emit('rowClick', index as any);
    },
}, {
    onRemounted: () => {
        nextTick(() => rebindCellTooltip());
    },
});

const {state: cellTooltipState, rebind: rebindCellTooltip} = useOverflowTooltip(
    () => (tableRef.value as HTMLElement | null)?.closest?.('.nts-fixed-table') ?? null,
    {
        resolveCell: (el) => {
            const td = el.closest('td') as HTMLElement | null;
            if (!td?.closest('.nts-fixed-table')) return null;
            return td;
        },
        boundsSelectors: ['.nts-fixed-table'],
        enabled: () => props.enableTooltip,
    },
);

onMounted(() => {
    nextTick(() => {
        nextTick(() => rebindCellTooltip());
    });
});

defineExpose({
    getSelectedIndex: api.getSelectedIndex,
    setSelectedIndex: api.setSelectedIndex,
    clearSelection: api.clearSelection,
});
</script>

<template>
    <table ref="tableRef">
        <slot/>
    </table>
    <OverflowTooltipHost
        v-if="enableTooltip"
        :left="cellTooltipState.left"
        :max-width="cellTooltipState.maxWidth"
        :min-width="cellTooltipState.minWidth"
        :text="cellTooltipState.text"
        :top="cellTooltipState.top"
        :visible="cellTooltipState.visible"
    />
</template>

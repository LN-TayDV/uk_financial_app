<script lang="ts" setup>
/**
 * listbox-hiring-ko-ext â€Echo mÃ n tuyá»ƒn dá»¥ng (cá»™t icon + listbox-hiring-wrapper)
 */
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';
import {refreshHiringListScroll} from '../../grid/grid-scroll';
import {randomId} from '../../../util/browser';
import NtsGridList from '../../grid/NtsGridList.vue';
import type {GridColumn} from '../../grid/grid-types';
import {columnWidthFromLength, GRID_MAX_WIDTH_CHAR, resolveGridScrollGutterPx} from '../../grid/grid-constants';
import {NUMBERED_ICON_BASE} from '../../static-path';

defineOptions({name: 'NtsListboxHiring'});

const props = withDefaults(
    defineProps<{
        id?: string;
        options?: Record<string, any>[];
        modelValue?: any;
        optionsValue?: string;
        optionsText?: string;
        columns?: GridColumn[];
        rows?: number;
        width?: number | string;
        enable?: boolean;
        /** çœç•¥ã‚»ãƒ« hover tooltip */
        enableTooltip?: boolean;
        isShowColumnIcon?: boolean;
        miniMode?: boolean;
    }>(),
    {options: () => [], rows: 10, enable: true, enableTooltip: true, isShowColumnIcon: true, miniMode: false},
);

const emit = defineEmits<{
    'update:modelValue': [value: any];
    selectionChange: [value: any];
}>();

const wrapperId = computed(() => props.id ?? `listbox_hiring_${randomId()}`);
const pk = () => props.optionsValue ?? 'code';
const textKey = () => props.optionsText ?? 'name';

/** åˆECSS â€Etext-limited ã§è¡Œå¹Eï¿½ï¿½å†Eï¿½ï¿½ã«å¼•ãä¼¸ã°ã•ã‚ŒãªãE*/
const withTextLimited = (css?: string) => {
    const base = (css ?? 'nts-column').trim();
    return base.includes('text-limited') ? base : `${base} text-limited`.trim();
};

/** width æŒEï¿½ï¿½æ™‚ â€Eåç§°åˆ—ãŒ shell å¹Eï¿½ï¿½ã£ã±ãEï¿½ï¿½è¡Œï¿½Eä¼¸ã³ãªãEï¿½ï¿½E*/
const hiringNameColWidth = (): number | undefined => {
    const w = props.width;
    if (w == null || w === '') return undefined;
    const shell = typeof w === 'number' ? w : parseInt(String(w), 10);
    if (!Number.isFinite(shell) || shell <= 0) return undefined;
    let avail = shell;
    if (props.isShowColumnIcon) avail -= 14;
    avail -= resolveGridScrollGutterPx();
    return Math.max(avail, 40);
};

function hiringIconUrl(iconNo: string): string {
    const base = `${NUMBERED_ICON_BASE}/`;
    const name = String(iconNo).trim();
    if (!name) return '';
    if (name.includes('://') || name.startsWith('/')) return name;
    return `${base}${name}.svg`;
}

function formatIconCell(val: any): string {
    const path = val == null || val === '' ? null : hiringIconUrl(String(val));
    if (!path) return '';
    return `<span class="nts-listbox-hiring-icon-cell"><i class="img-icon" style="display:inline-block;background-image:url(${path});background-size:contain;width:13px;height:13px;vertical-align:middle;"></i></span>`;
}

const igColumns = computed((): GridColumn[] => {
    if (props.columns?.length) {
        return props.columns
            .filter((c) => props.isShowColumnIcon || (c.key ?? c.prop) !== 'icon')
            .map((c) => {
                const key = c.key ?? c.prop ?? '';
                if (key === 'icon') {
                    return {
                        ...c,
                        key,
                        headerText: '',
                        columnCssClass: 'nts-listbox-hiring-col-icon',
                        formatter: (v: any, row?: Record<string, any>) => formatIconCell(v ?? row?.iconNo),
                    };
                }
                return {...c, key, headerText: '', columnCssClass: withTextLimited(c.columnCssClass ?? 'nts-column')};
            });
    }
    const cols: GridColumn[] = [
        {
            key: pk(),
            hidden: true,
            width: columnWidthFromLength(GRID_MAX_WIDTH_CHAR),
        },
    ];
    if (props.isShowColumnIcon) {
        cols.push({
            key: 'icon',
            width: 14,
            headerText: '',
            columnCssClass: 'nts-column nts-listbox-hiring-col-icon',
            formatter: (v, row) => formatIconCell(v ?? row?.iconNo),
        });
    }
    cols.push({
        key: textKey(),
        length: 10,
        width: hiringNameColWidth(),
        headerText: '',
        columnCssClass: withTextLimited('nts-column'),
    });
    return cols;
});

const gridRows = computed(() => props.rows);

const tableClass = computed(() => {
    const base = 'ntsListboxHiring ntsControl ui-iggrid-table';
    return props.miniMode ? `${base} mini-mode` : base;
});

const wrapperRef = ref<any>(null);
const gridRef = ref<InstanceType<typeof NtsGridList> | null>(null);
let resizeObserver: ResizeObserver | undefined;

const GRID_CMD = 'nts-gridlist-cmd';

const refreshScrollClass = () => {
    const host = (wrapperRef.value as any)?.querySelector('[id$="_grid_scrollContainer"]') as any;
    refreshHiringListScroll(host ?? null);
};

const onGridCmd = (e: Event) => {
    const detail = (e as CustomEvent<{ action?: string }>).detail;
    if (detail?.action === 'selectAll') gridRef.value?.selectAll();
    else if (detail?.action === 'deselectAll') gridRef.value?.deselectAll();
};

onMounted(() => {
    refreshScrollClass();
    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => refreshScrollClass());
        const host = wrapperRef.value?.querySelector('[id$="_grid_scrollContainer"]');
        if (host) resizeObserver.observe(host);
    }
    window.addEventListener('resize', refreshScrollClass);
    wrapperRef.value?.addEventListener(GRID_CMD, onGridCmd);
});

onUnmounted(() => {
    resizeObserver?.disconnect();
    window.removeEventListener('resize', refreshScrollClass);
    wrapperRef.value?.removeEventListener(GRID_CMD, onGridCmd);
});

defineExpose({
    selectAll: () => gridRef.value?.selectAll(),
    deselectAll: () => gridRef.value?.deselectAll(),
    getSelected: () => gridRef.value?.getSelected(),
    setSelected: (id: any) => gridRef.value?.setSelected(id),
});

watch(() => [props.options, props.rows, props.modelValue], refreshScrollClass, {deep: true});
</script>

<template>
    <div
        :id="wrapperId"
        ref="wrapperRef"
        :class="{ disabled: !enable }"
        class="listbox-wrapper listbox-hiring-wrapper"
        tabindex="0"
    >
        <NtsGridList
            :id="`${wrapperId}_grid`"
            ref="gridRef"
            :columns="igColumns"
            :data-source="options"
            :enable="enable"
            :enable-tooltip="enableTooltip"
            :model-value="modelValue"
            :primary-key="pk()"
            :rows="gridRows"
            :show-header="false"
            :table-class="tableClass"
            :width="width"
            @update:model-value="emit('update:modelValue', $event as any); emit('selectionChange', $event as any)"
        />
    </div>
</template>

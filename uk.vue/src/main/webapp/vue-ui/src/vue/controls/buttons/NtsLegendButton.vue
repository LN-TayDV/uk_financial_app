<script lang="ts" setup>
/** legendbutton-ko-ext ntsLegendButton */
import {nextTick, onMounted, onUnmounted, ref} from 'vue';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsLegendButton'});

export interface LegendItem {
    color?: string;
    colorCode?: string;
    label?: string;
    labelText?: string;
}

const props = withDefaults(
    defineProps<{
        items?: LegendItem[];
        enable?: boolean;
    }>(),
    {items: () => [], enable: true},
);

const LEGEND_TEXT = viLocale.common.legend;
const LEGEND_SIZE = 18;

const btnRef = ref<any>(null);
const panelRef = ref<any>(null);
const open = ref(false);
const panelPos = ref({top: 0, left: 0});

const itemColor = (item: LegendItem) => item.color ?? item.colorCode ?? '#ccc';
const itemLabel = (item: LegendItem) => item.label ?? item.labelText ?? '';

const updatePanelPosition = async () => {
    await nextTick();
    const btn = btnRef.value;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    // KO: jQuery position my left top / at left bottom (tá»a Ä‘á»Edocument)
    panelPos.value = {
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
    };
};

/** KO: click hiá»ƒn thá»Epanel (khÃ´ng pháº£i toggle) */
const onClick = async () => {
    if (!props.enable) return;
    open.value = true;
    await updatePanelPosition();
};

const onOutside = (e: MouseEvent) => {
    const t = e.target as Node;
    if (btnRef.value?.contains(t) || panelRef.value?.contains(t)) return;
    open.value = false;
};

onMounted(() => {
    document.addEventListener('mousedown', onOutside, true);
});

onUnmounted(() => {
    document.removeEventListener('mousedown', onOutside, true);
});
</script>

<template>
    <button ref="btnRef" :disabled="!enable" class="nts-legend-button-trigger" type="button" @click="onClick">
        {{ LEGEND_TEXT }}
    </button>
    <Teleport to="body">
        <div
            v-show="open"
            ref="panelRef"
            :style="{ top: `${panelPos.top}px`, left: `${panelPos.left}px` }"
            class="nts-legendbutton-panel"
        >
            <div v-for="(item, i) in items" :key="i" class="legend-item">
                <div
                    :style="{
                        backgroundColor: itemColor(item),
                        width: `${LEGEND_SIZE}px`,
                        height: `${LEGEND_SIZE}px`,
                    }"
                    class="legend-item-symbol"
                />
                <div class="legend-item-label">{{ itemLabel(item) }}</div>
            </div>
            <slot/>
        </div>
    </Teleport>
</template>

<script lang="ts" setup>
/**
 * functionpanel-ko-ext ntsFunctionPanel
 * Header/má»¥c: ntsLinkButton plain (tÆ°Æ¡ng Ä‘Æ°Æ¡ng legacy <a class="function-item">)
 */
import {computed, onMounted, ref} from 'vue';
import {randomId} from '../../../util/browser';
import {
    formatFunctionPanelWidth,
    type FunctionPanelItem,
    resolveFunctionPanelItems,
    shouldCloseFunctionPanelOnLeave,
} from './function-panel-logic';
import NtsLinkButton from '../buttons/NtsLinkButton.vue';

defineOptions({name: 'NtsFunctionPanel'});

export type {FunctionPanelItem};

const props = withDefaults(
    defineProps<{
        items?: FunctionPanelItem[];
        dataSource?: FunctionPanelItem[];
        headerText?: string;
        width?: number | string;
        enable?: boolean;
        readonly?: boolean;
        /** header mega menu â€” má»Ÿ/Ä‘Ã³ng controlled tá»« cha */
        open?: boolean;
    }>(),
    {items: () => [], headerText: '', width: 100, enable: true, readonly: true},
);

const emit = defineEmits<{
    'update:open': [open: boolean];
}>();

const panelId = ref('');
/** true = áº©n má»¥c (KO: .function-item-container.hide) */
const itemsHidden = ref(true);

const isControlledOpen = computed(() => props.open !== undefined);

const itemsVisible = computed({
    get: () => (isControlledOpen.value ? !!props.open : !itemsHidden.value),
    set: (visible: boolean) => {
        if (isControlledOpen.value) {
            emit('update:open', visible);
            return;
        }
        itemsHidden.value = !visible;
    },
});

const list = computed(() => resolveFunctionPanelItems(props.dataSource, props.items));

const panelWidth = computed(() => formatFunctionPanelWidth(props.width));

const toggleItems = () => {
    if (props.readonly) return;
    itemsVisible.value = !itemsVisible.value;
};

const hideItems = () => {
    itemsVisible.value = false;
};

const onPanelMouseLeave = (event: MouseEvent): void => {
    const panel = event.currentTarget as HTMLElement;
    if (isControlledOpen.value) {
        if (shouldCloseFunctionPanelOnLeave(true, event.relatedTarget, panel)) {
            emit('update:open', false);
        }
        return;
    }
    if (!props.readonly) {
        hideItems();
    }
};

const onItemClick = (item: FunctionPanelItem) => {
    if (item.enable === false || !props.enable) return;
    item.action?.();
    hideItems();
};

onMounted(() => {
    panelId.value = randomId();
});
</script>

<template>
    <div
        :id="panelId"
        :style="{ width: panelWidth }"
        class="ntsControl ntsFunctionPanel"
        @click="readonly ? $event.preventDefault() : undefined"
        @mouseleave="onPanelMouseLeave"
    >
        <div class="function-header">
            <div class="function-icon"/>
            <div class="function-link">
                <NtsLinkButton :action="toggleItems" class="header-link function-item" plain>
                    {{ headerText }}
                </NtsLinkButton>
            </div>
        </div>
        <div v-show="itemsVisible" class="function-items">
            <div
                v-for="(item, idx) in list"
                :key="idx"
                :data-idx="idx"
                :style="{ width: panelWidth }"
                class="function-item-container"
            >
                <div class="function-icon">
                    <img v-if="item.icon" :src="item.icon" alt="" class="ft-icon" style="margin-left: 15px"/>
                </div>
                <div class="function-link">
                    <NtsLinkButton
                        :id="`${panelId}-${idx}`"
                        :action="() => onItemClick(item)"
                        class="function-item"
                        plain
                    >
                        {{ item.text }}
                    </NtsLinkButton>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
/**
 * Sidebar CPS â€Etriá»ƒn khai Vue (tÆ°Æ¡ng Ä‘Æ°Æ¡ng sidebar-jquery-ext)
 */
import {computed, onMounted, onUnmounted, ref} from 'vue';
import {repositionSidebarErrors, setSidebarCurrentTab} from '../../sidebar/useSidebarErrors';

defineOptions({name: 'NtsSidebar'});

export interface SidebarTab {
    id: string;
    label?: string;
    divider?: boolean;
    disabled?: boolean;
    hidden?: boolean;
}

export interface SidebarActivateInfo {
    oldIndex: number;
    newIndex: number;
}

const activeIndex = defineModel<number>('active', {default: 0});

const props = withDefaults(
    defineProps<{
        tabs?: SidebarTab[];
    }>(),
    {
        tabs: () => [],
    },
);

const emit = defineEmits<{
    activate: [event: Event, info: SidebarActivateInfo];
    beforeActivate: [event: Event, info: SidebarActivateInfo];
}>();

/** KO: thuá»™c tÃ­nh disabled lÃ  "disabled" / "true" thÃ¬ vÃ´ hiá»‡u click */
function isNavDisabled(disabled?: boolean): boolean {
    return disabled === true;
}

const headerRefs = ref<Record<string, HTMLElement | null>>({});
const tabOverrides = ref<Record<number, { disabled?: boolean; hidden?: boolean }>>({});

const effectiveTabs = computed(() =>
    props.tabs.map((tab, index) => ({
        ...tab,
        disabled: tabOverrides.value[index]?.disabled ?? tab.disabled,
        hidden: tabOverrides.value[index]?.hidden ?? tab.hidden,
    })),
);

function patchTab(index: number, patch: { disabled?: boolean; hidden?: boolean }): void {
    tabOverrides.value = {
        ...tabOverrides.value,
        [index]: {...tabOverrides.value[index], ...patch},
    };
}

function setHeaderRef(id: string, el: HTMLElement | null): void {
    headerRefs.value[id] = el;
}

function activateTab(index: number, event?: Event, isInit = false): void {
    const tab = effectiveTabs.value[index];
    if (!tab || tab.divider) return;

    const oldIndex = activeIndex.value;
    const info: SidebarActivateInfo = {oldIndex, newIndex: index};

    // KO: beforeActivate â†Eactive â†Eactivate
    if (!isInit && event) {
        emit('beforeActivate', event as any, info as any);
    }

    setSidebarCurrentTab(index, isInit);
    activeIndex.value = index;

    if (headerRefs.value[tab.id]) {
        repositionSidebarErrors(headerRefs.value[tab.id]);
    }

    if (!isInit && event) {
        emit('activate', event as any, info as any);
    }
}

function onNavClick(event: Event, index: number, tab: SidebarTab): void {
    event.preventDefault();
    if (isNavDisabled(tab.disabled)) return;
    // KO: active chá»Ekhi cÃ³ href
    if (tab.id) {
        activateTab(index, event);
    }
}

onMounted(() => {
    document.documentElement.classList.add('sidebar-html');
    activateTab(activeIndex.value, undefined, true);
});

onUnmounted(() => {
    document.documentElement.classList.remove('sidebar-html');
});

defineExpose({
    enable: (index: number) => patchTab(index, {disabled: false}),
    disable: (index: number) => patchTab(index, {disabled: true}),
    show: (index: number) => patchTab(index, {hidden: false}),
    hide: (index: number) => {
        if (activeIndex.value === index) {
            activateTab(0);
        }
        patchTab(index, {hidden: true});
    },
    active: (index: number) => activateTab(index),
    getCurrent: () => activeIndex.value,
    reactive: () => activateTab(activeIndex.value),
});
</script>

<template>
    <div class="nts-sidebar-root">
        <table id="sidebar" class="nts-sidebar">
            <tbody>
            <tr>
                <td id="sidebar-area">
                    <nav class="navigator">
                        <ul>
                            <li v-for="(tab, index) in effectiveTabs" :key="tab.divider ? `divider-${index}` : tab.id">
                                <div v-if="tab.divider" class="divider"/>
                                <a
                                    v-else
                                    :class="{ active: activeIndex === index }"
                                    :disabled="tab.disabled ? 'disabled' : undefined"
                                    :href="`#${tab.id}`"
                                    :style="tab.hidden ? { display: 'none' } : undefined"
                                    @click="onNavClick($event, index, tab)"
                                >
                                    {{ tab.label }}
                                </a>
                            </li>
                        </ul>
                    </nav>
                </td>
                <td class="sidebar-content">
                    <template v-for="(tab, index) in effectiveTabs" :key="tab.id">
                        <div
                            v-if="!tab.divider"
                            :id="tab.id"
                            :class="{ disappear: activeIndex !== index }"
                            role="tabpanel"
                        >
                            <div
                                :ref="(el) => setHeaderRef(tab.id, el as HTMLElement | null)"
                                class="sidebar-content-header"
                            >
                                <slot :name="`${tab.id}-header`" :tab="tab"/>
                            </div>
                            <slot :name="tab.id" :tab="tab"/>
                        </div>
                    </template>
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

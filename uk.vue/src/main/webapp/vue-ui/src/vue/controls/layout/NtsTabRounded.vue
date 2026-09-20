<script lang="ts" setup>
/** tabrounded-ko-ext tab-rounded */
import {computed} from 'vue';

defineOptions({name: 'NtsTabRounded'});

export interface RoundedTab {
    id: string;
    title: string;
}

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        tabs?: RoundedTab[];
        /** hover ã§ active åˆEï¿½ï¿½ï¿½Eï¿½Eeader mega menu ç”¨ï¿½Eï¿½E*/
        selectOnHover?: boolean;
    }>(),
    {tabs: () => [], selectOnHover: false},
);

const emit = defineEmits<{ 'update:modelValue': [id: string] }>();

const active = computed({
    get: () => props.modelValue ?? props.tabs[0]?.id,
    set: (v) => emit('update:modelValue', v as string as any),
});

const selectTab = (tabId: string): void => {
    active.value = tabId;
};
</script>

<template>
    <div class="tab-rounded nts-tab-rounded">
        <ul class="tab-list">
            <li
                v-for="tab in tabs"
                :key="tab.id"
                :class="{ active: active === tab.id }"
                @click="selectTab(tab.id)"
                @mouseenter="selectOnHover && selectTab(tab.id)"
            >
                {{ tab.title }}
            </li>
        </ul>
        <div class="tab-rounded-content">
            <slot/>
        </div>
    </div>
</template>

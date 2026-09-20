<script lang="ts" setup>
/** dropdown-content â€Emá»¥c dropdown functional v-button.ts */
import {resolveI18nKey} from '../../composables/useI18n';

defineOptions({name: 'NtsDropdownContent'});

const props = withDefaults(
    defineProps<{
        items?: string[];
        selectedIndex?: number;
    }>(),
    {items: () => [], selectedIndex: -1},
);

const emit = defineEmits<{
    select: [key: string];
}>();
</script>

<template>
    <div>
        <ul>
            <li
                v-for="(item, idx) in props.items"
                :key="item"
                :class="{ selected: idx === props.selectedIndex }"
                @click="emit('select', item as any)"
            >
                {{ resolveI18nKey(item) }}
            </li>
        </ul>
    </div>
</template>

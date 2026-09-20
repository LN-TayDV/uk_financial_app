<script lang="ts" setup>
/** Financial Layouts — 大きいモーダルでライブプレビュー（別タブ遷移なし） */
import {computed} from 'vue';
import CatalogFinLayoutPreviewHost from './CatalogFinLayoutPreviewHost.vue';
import {findCatalogNavItemById} from './catalog-nav-config';

defineOptions({name: 'CatalogFinLayoutModal'});

const props = defineProps<{
    modelValue: boolean;
    navItemId: string | null;
}>();

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
}>();

const item = computed(() => (props.navItemId ? findCatalogNavItemById(props.navItemId) : null));
const title = computed(() => item.value?.label ?? 'Layout preview');

const close = (): void => {
    emit('update:modelValue', false);
};
</script>

<template>
    <nts-modal
        :close-on-overlay-click="false"
        :model-value="modelValue"
        :title="title"
        dialog-class="catalog-fin-layout-modal"
        height="min(720px, 88vh)"
        width="min(1120px, 94vw)"
        @update:model-value="emit('update:modelValue', $event)"
    >
        <CatalogFinLayoutPreviewHost
            v-if="modelValue && navItemId"
            :nav-item-id="navItemId"
        />
        <template #footer>
            <button class="no large" type="button" @click="close">Close</button>
        </template>
    </nts-modal>
</template>

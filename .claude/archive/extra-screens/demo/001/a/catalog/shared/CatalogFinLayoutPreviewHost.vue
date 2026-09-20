<script lang="ts" setup>
/** モーダル内 — 分割画面と同じ catalog ページを描画 */
import {computed} from 'vue';
import {provideFinLayoutModalUsage} from './catalog-fin-layout-modal-context';
import {FIN_LAYOUT_MODAL_USAGE} from './catalog-modal-usage';
import {resolveFinLayoutPreview} from './catalog-fin-layout-preview';
import {provideSplitCatalogContext} from './split-catalog-context';

defineOptions({name: 'CatalogFinLayoutPreviewHost'});

const props = defineProps<{
    navItemId: string;
}>();

provideSplitCatalogContext(props.navItemId);
provideFinLayoutModalUsage(FIN_LAYOUT_MODAL_USAGE);

const preview = computed(() => resolveFinLayoutPreview(props.navItemId));
</script>

<template>
    <div class="catalog-fin-layout-modal__stage component-catalog-demo">
        <component
            :is="preview.component"
            v-if="preview"
            :key="navItemId"
            :section="preview.section"
        />
    </div>
</template>

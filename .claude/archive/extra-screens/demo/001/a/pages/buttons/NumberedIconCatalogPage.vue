<script lang="ts" setup>
/** nts-icon — numbered SVG icon catalog */
import {computed, ref} from 'vue';
import {demoNumberedIconIds} from '@view/demo/001/a/catalog/bootstrap/feedback-icons';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'NumberedIconCatalogPage'});

const search = ref('');
const selectedId = ref<string | number>(demoNumberedIconIds[0]);
const iconWidth = ref(32);
const iconHeight = ref(32);

const filteredIds = computed(() => {
    const q = search.value.trim().toLowerCase();
    if (!q) return demoNumberedIconIds;
    return demoNumberedIconIds.filter((id) => String(id).toLowerCase().includes(q));
});

const usageCode = computed(
    () =>
        `<nts-icon :no="${JSON.stringify(selectedId.value)}" :width="${iconWidth.value}" :height="${iconHeight.value}" />`,
);

const vueUsage = `<nts-icon :no="'1'" :width="24" :height="24" />`;

const resultRows = computed(() => [
    {label: 'selected :no', value: String(selectedId.value)},
    {label: 'width', value: String(iconWidth.value)},
    {label: 'height', value: String(iconHeight.value)},
]);

const selectIcon = (id: string | number): void => {
    selectedId.value = id;
};

const copyUsage = async (): Promise<void> => {
    try {
        await navigator.clipboard.writeText(usageCode.value);
    } catch {
        /* clipboard unsupported */
    }
};
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Numbered Icon</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--icon-gallery">
                        <div class="catalog-icon-gallery catalog-icon-gallery--split">
                            <div class="catalog-icon-gallery__toolbar">
                                <input
                                    v-model="search"
                                    class="catalog-icon-gallery__search"
                                    placeholder="Tìm số icon…"
                                    type="search"
                                />
                                <span class="catalog-icon-gallery__count">{{ filteredIds.length }} / {{
                                        demoNumberedIconIds.length
                                    }}</span>
                            </div>

                            <div class="catalog-icon-gallery__preview">
                                <div class="catalog-icon-gallery__preview-icon">
                                    <nts-icon :height="iconHeight" :no="selectedId" :width="iconWidth"/>
                                </div>
                                <div class="catalog-icon-gallery__preview-meta">
                                    <code class="catalog-icon-gallery__preview-id">:no="{{ selectedId }}"</code>
                                    <pre class="catalog-icon-gallery__preview-code">{{ usageCode }}</pre>
                                    <button class="demo-btn catalog-icon-gallery__copy" type="button"
                                            @click="copyUsage">Sao chép
                                    </button>
                                </div>
                            </div>

                            <div class="catalog-icon-gallery__grid">
                                <button
                                    v-for="id in filteredIds"
                                    :key="id"
                                    :class="{ 'catalog-icon-gallery__cell--active': selectedId === id }"
                                    :title="String(id)"
                                    class="catalog-icon-gallery__cell"
                                    type="button"
                                    @click="selectIcon(id)"
                                >
                                    <nts-icon :height="28" :no="id" :width="28"/>
                                    <span class="catalog-icon-gallery__cell-label">{{ id }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <label class="catalog-icon-gallery__size-field">
                    width
                    <input v-model.number="iconWidth" class="demo-input" max="64" min="12" type="number"/>
                </label>
                <label class="catalog-icon-gallery__size-field">
                    height
                    <input v-model.number="iconHeight" class="demo-input" max="64" min="12" type="number"/>
                </label>
            </div>
        </template>

        <template #note>
            <b>Vue Usage:</b><br/>
            <code>nts-icon</code> <code>:no</code> Icon ID (stringon Number) set .
            SVG <code>icons/numbered/*.svg</code> được phục vụ từ <code>/lib/nittsu/ui/style/stylesheets/images/icons/numbered/</code>
            (vue-ui/public/lib).
            Grid, preview, and copy code update from selection.
        </template>
    </CatalogPageLayout>
</template>

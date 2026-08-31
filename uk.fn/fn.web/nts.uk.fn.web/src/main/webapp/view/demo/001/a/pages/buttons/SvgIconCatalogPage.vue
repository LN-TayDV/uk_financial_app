<script lang="ts" setup>
/** svg-icon — インライン SVG アイコンカタログ */
import {computed, ref} from 'vue';
import {SVG_ICONS} from 'nts.uk.vue.web';
import {sortSvgIconNames} from '@view/demo/001/a/catalog/bootstrap/feedback-icons';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'SvgIconCatalogPage'});

const allNames = sortSvgIconNames(Object.keys(SVG_ICONS));
const search = ref('');
const selectedName = ref(allNames[0] ?? 'ARROW_LEFT_SQUARE');
const iconWidth = ref(28);
const iconHeight = ref(28);

const filteredNames = computed(() => {
    const q = search.value.trim().toLowerCase();
    if (!q) return allNames;
    return allNames.filter((name) => name.toLowerCase().includes(q));
});

const usageCode = computed(
    () =>
        `<svg-icon name="${selectedName.value}" :width="${iconWidth.value}" :height="${iconHeight.value}" />`,
);

const vueUsage = `<svg-icon name="ARROW_LEFT_SQUARE" :width="20" :height="20" />`;

const resultRows = computed(() => [
    {label: 'selected name', value: selectedName.value},
    {label: 'width', value: String(iconWidth.value)},
    {label: 'height', value: String(iconHeight.value)},
    {label: 'total icons', value: String(allNames.length)},
]);

const selectIcon = (name: string): void => {
    selectedName.value = name;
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
                        <h3 class="catalog-ts-api-card__title">SVG Icon</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--icon-gallery">
                        <div class="catalog-icon-gallery catalog-icon-gallery--split">
                            <div class="catalog-icon-gallery__toolbar">
                                <input
                                    v-model="search"
                                    class="catalog-icon-gallery__search"
                                    placeholder="Tìm tên icon…"
                                    type="search"
                                />
                                <span class="catalog-icon-gallery__count">{{
                                        filteredNames.length
                                    }} / {{ allNames.length }}</span>
                            </div>

                            <div class="catalog-icon-gallery__preview">
                                <div class="catalog-icon-gallery__preview-icon">
                                    <svg-icon :height="iconHeight" :name="selectedName" :width="iconWidth"/>
                                </div>
                                <div class="catalog-icon-gallery__preview-meta">
                                    <code class="catalog-icon-gallery__preview-id">name="{{ selectedName }}"</code>
                                    <pre class="catalog-icon-gallery__preview-code">{{ usageCode }}</pre>
                                    <button class="demo-btn catalog-icon-gallery__copy" type="button"
                                            @click="copyUsage">Sao chép
                                    </button>
                                </div>
                            </div>

                            <div class="catalog-icon-gallery__grid">
                                <button
                                    v-for="name in filteredNames"
                                    :key="name"
                                    :class="{ 'catalog-icon-gallery__cell--active': selectedName === name }"
                                    :title="name"
                                    class="catalog-icon-gallery__cell"
                                    type="button"
                                    @click="selectIcon(name)"
                                >
                                    <svg-icon :height="28" :name="name" :width="28"/>
                                    <span class="catalog-icon-gallery__cell-label">{{ name }}</span>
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
            <b>Tag:</b> <code>svg-icon</code> — vẽ SVG inline từ <code>SVG_ICONS</code>.<br/>
            <b>Dùng cho:</b> layout (<code>pg-name</code> mũi tên quay lại), icon thanh công cụ.
        </template>
    </CatalogPageLayout>
</template>

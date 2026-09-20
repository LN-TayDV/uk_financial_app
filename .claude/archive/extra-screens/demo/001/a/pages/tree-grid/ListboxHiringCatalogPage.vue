<script lang="ts" setup>
/** sample/component/listbox-hiring/listbox-hiring.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {
    buildDemoHiringRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_LISTBOX_HIRING_WIDTH,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'ListboxHiringCatalogPage'});

const selected = ref('001');
const enable = ref(true);
const enableTooltip = ref(true);
const rows = buildDemoHiringRows(24, true);

const vueUsage = `<nts-listbox-hiring
 v-model="selected"
 :options="rows"
 primary-key="code"
 primary-text="name"
 :rows="5"
 :width="${DEMO_LISTBOX_HIRING_WIDTH}"
 :enable="enable"
 :is-show-column-icon="false"
/>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
    {label: 'enable', value: String(enable.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Listbox Hiring</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">Dòng <strong>001</strong> — tên dài.
                            {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}
                        </p>
                        <label class="checkbox-wrapper nts-input">
                            <input v-model="enable" type="checkbox"/>
                            <span>Bật</span>
                        </label>

                        <nts-listbox-hiring
                            v-model="selected"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :is-show-column-icon="false"
                            :options="rows"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_LISTBOX_HIRING_WIDTH"
                            options-text="name"
                            options-value="code"
                        />
                        <code>selected: {{ selected }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="Bật (enable)"/>
                <nts-checkbox v-model="enableTooltip" text="Tooltip ô (enableTooltip)"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>

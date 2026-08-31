<script lang="ts" setup>
/** sample/component/listbox/listbox.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {
    buildDemoCodeNameRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_LEAD,
    DEMO_TOOLTIP_LIST_COLUMNS
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'ListboxCatalogPage'});

const listboxRef = ref<any>(null);
const singleRef = ref<any>(null);
const newItemName = ref('Trường mới');

const selected = ref('001');
const selectedMulti = ref<string[]>([]);
const enable = ref(true);
const enableTooltip = ref(true);
const rows = ref(buildDemoCodeNameRows(24, false, true));

const rowIds = computed(() => rows.value.map((r) => r.code));
const apiLog = ref('—');

const vueUsage = `<nts-list-box
 ref="listboxRef"
 v-model="selected"
 :options="rows"
 primary-key="code"
 primary-text="name"
 :rows="5"
 :columns="[{ key: 'code', width: 72 }, { key: 'name', width: 216 }]"
 @selection-changing="onChanging"
/>

listboxRef.value?.selectAll();
listboxRef.value?.setSelected('003');`;

const resultRows = computed(() => [
    {label: 'single', value: selected.value},
    {label: 'multi', value: selectedMulti.value.join(', ') || '—'},
    {label: 'rows', value: `${rows.value.length} mục`},
    {label: 'apiLog', value: apiLog.value},
]);

const addItem = (): void => {
    const next = String(rows.value.length + 1).padStart(3, '0');
    rows.value = [...rows.value, {code: next, name: newItemName.value || `Field${next}`, description: 'add'}];
    apiLog.value = `addItem → ${next}`;
};

const removeItem = (): void => {
    const id = selected.value;
    rows.value = rows.value.filter((r) => r.code !== id);
    if (!rows.value.some((r) => r.code === selected.value)) {
        selected.value = rows.value[0]?.code ?? '';
    }
    apiLog.value = `removeItem → ${id}`;
};

const prev = (): void => {
    const ids = rowIds.value;
    const idx = ids.indexOf(selected.value);
    if (idx > 0) selected.value = ids[idx - 1];
    singleRef.value?.setSelected(selected.value);
    apiLog.value = `prev → ${selected.value}`;
};

const next = (): void => {
    const ids = rowIds.value;
    const idx = ids.indexOf(selected.value);
    if (idx >= 0 && idx < ids.length - 1) selected.value = ids[idx + 1];
    singleRef.value?.setSelected(selected.value);
    apiLog.value = `next → ${selected.value}`;
};

const jump = (): void => {
    selected.value = '003';
    singleRef.value?.setSelected('003');
    apiLog.value = 'jump → 003';
};
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-list-box</code> — chọn đơn / đa chọn, nhiều cột, trước/sau/nhảy, thêm/xóa demo.
                {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">singleselect + multiplecolumn</h3>
                        <span class="catalog-i18n-card__desc">trước / sau / nhảy</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-list-box
                            id="catalog-listbox-single"
                            ref="singleRef"
                            v-model="selected"
                            :columns="[...DEMO_TOOLTIP_LIST_COLUMNS]"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :options="rows"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            primary-key="code"
                            primary-text="name"
                        />
                        <code class="catalog-ts-api-code">selected: {{ selected }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="prev">Trước</button>
                            <button class="demo-btn" type="button" @click="next">Sau</button>
                            <button class="demo-btn" type="button" @click="jump">Nhảy</button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chọn đa + ref API</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-list-box
                            id="catalog-listbox-multi"
                            ref="listboxRef"
                            v-model="selectedMulti"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :options="rows"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            multiple
                            primary-key="code"
                            primary-text="name"
                        />
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="listboxRef?.selectAll()">selectAll</button>
                            <button class="demo-btn" type="button" @click="listboxRef?.deselectAll()">deselectAll
                            </button>
                        </div>
                        <code class="catalog-ts-api-code">{{ selectedMulti.join(', ') || '—' }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">addItem / removeItem</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-text-editor v-model="newItemName" :constraint="{ max: 20 }" name="Name"/>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addItem">Thêm mục</button>
                            <button class="demo-btn" type="button" @click="removeItem">Xóa mục</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ apiLog }}</code>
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

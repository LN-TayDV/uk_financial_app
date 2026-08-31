<script lang="ts" setup>
/** sample/component/gridlist/gridlist.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {
    buildDemoCodeNameRemarksRows,
    buildDemoCodeNameRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_GRIDLIST_OVERFLOW_SHELL_WIDTH,
    DEMO_GRIDLIST_WIDE_COLUMNS,
    DEMO_GRIDLIST_WIDTH_AUTO_LEAD,
    DEMO_GRIDLIST_WIDTH_FILL_LEAD,
    DEMO_GRIDLIST_WIDTH_SCROLL_LEAD,
    DEMO_SEARCH_TREE_WIDTH,
    DEMO_TOOLTIP_GRID_COLUMNS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'GridlistCatalogPage'});

const columns = [...DEMO_TOOLTIP_GRID_COLUMNS];
const wideColumns = [...DEMO_GRIDLIST_WIDE_COLUMNS];
const wideRows = buildDemoCodeNameRemarksRows(12);

const initialRows = buildDemoCodeNameRows(24, false, true);

const rows = ref([...initialRows]);
const selected = ref('001');
const selectedMulti = ref<string[]>(['001', '003']);
const enable = ref(true);
const enableTooltip = ref(true);
const apiLog = ref('—');

const singleGridRef = ref<any>(null);
const multiGridRef = ref<any>(null);

const rowIds = computed(() => rows.value.map((r) => r.code));

const selectSome = (): void => {
    selectedMulti.value = ['002', '004'];
    multiGridRef.value?.setSelected(['002', '004']);
    apiLog.value = 'selectSome → 002, 004';
};

const deselectAll = (): void => {
    multiGridRef.value?.deselectAll();
    selectedMulti.value = [];
    apiLog.value = 'deselectAll';
};

const addItem = (): void => {
    const next = String(rows.value.length + 1).padStart(3, '0');
    rows.value = [...rows.value, {code: next, name: `New ${next}`}];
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

const updateItem = (): void => {
    rows.value = rows.value.map((r) =>
        r.code === selected.value ? {...r, name: `${r.name} (update)`} : r,
    );
    apiLog.value = `updateItem → ${selected.value}`;
};

const prev = (): void => {
    const ids = rowIds.value;
    const idx = ids.indexOf(selected.value);
    if (idx > 0) selected.value = ids[idx - 1];
    singleGridRef.value?.setSelected(selected.value);
    apiLog.value = `prev → ${selected.value}`;
};

const next = (): void => {
    const ids = rowIds.value;
    const idx = ids.indexOf(selected.value);
    if (idx >= 0 && idx < ids.length - 1) selected.value = ids[idx + 1];
    singleGridRef.value?.setSelected(selected.value);
    apiLog.value = `next → ${selected.value}`;
};

const jump = (): void => {
    selected.value = '003';
    singleGridRef.value?.setSelected('003');
    apiLog.value = 'jump → 003';
};

const dragRows = ref(buildDemoCodeNameRows(12));
const dragSelected = ref<string[]>(['D01', 'D02']);
const dragLog = ref('—');

const onRowReorder = (detail: { from: number; to: number; rows: typeof dragRows.value }): void => {
    dragRows.value = [...detail.rows];
    dragLog.value = `rowReorder: ${detail.from} → ${detail.to}`;
};

const vueUsage = `<nts-grid-list
 ref="gridRef"
 v-model="selected"
 :data-source="rows"
 :columns="columns"
 primary-key="code"
 :rows="5"
 :enable="enable"
 :enable-tooltip="enableTooltip"
/>

<!-- width 未指定 — 列幅合計が shell 幅 -->
<nts-grid-list :columns="columns" :data-source="rows" :rows="5" />

<!-- width 指定 + 列が収まる — 最終列が残り幅 -->
<nts-grid-list
 :columns="[{ key: 'code', width: 72 }, { key: 'name', width: 216 }]"
 :width="500"
 :data-source="rows"
 :rows="5"
/>

<!-- width 指定 + 列合計超過 — 横スクロール -->
<nts-grid-list
 :columns="[
   { key: 'code', headerText: 'Code', width: 120 },
   { key: 'name', headerText: 'Name', width: 200 },
   { key: 'remarks', headerText: 'Remarks', width: 250 },
 ]"
 :width="400"
 :data-source="rows"
 :rows="5"
/>

<!-- Multi-select -->
<nts-grid-list v-model="codes" :data-source="rows" multiple />

<!-- imperative API -->
gridRef.value?.setSelected('002');
gridRef.value?.deselectAll();
gridRef.value?.setDataSource(newRows);

<!-- dragsort -->
<nts-grid-list
 v-model="codes"
 :data-source="rows"
 multiple
 item-draggable
 @row-reorder="onReorder"
/>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value)},
    {label: 'selectedMulti', value: selectedMulti.value.join(', ') || '—'},
    {label: 'drag order', value: dragRows.value.map((r) => r.code).join(' → ')},
    {label: 'dragLog', value: dragLog.value},
    {label: 'apiLog', value: apiLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-grid-list</code> — chọn đơn · chọn đa và API mệnh lệnh (thêm / xóa / trước / sau)
                demo. {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">singleselect</h3>
                        <span class="catalog-i18n-card__desc">trước / sau / nhảy</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-grid-list
                            id="catalog-grid-single"
                            ref="singleGridRef"
                            v-model="selected"
                            :columns="columns"
                            :data-source="rows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            primary-key="code"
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
                        <h3 class="catalog-ts-api-card__title">Chọn đa</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-grid-list
                            id="catalog-grid-multi"
                            ref="multiGridRef"
                            v-model="selectedMulti"
                            :columns="columns"
                            :data-source="rows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            multiple
                            primary-key="code"
                        />
                        <code class="catalog-ts-api-code">selected: {{ selectedMulti.join(', ') || '—' }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="selectSome">Chọn một số</button>
                            <button class="demo-btn" type="button" @click="deselectAll">Bỏ chọn tất cả</button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">dataAction API</h3>
                        <span class="catalog-i18n-card__desc">thêm / cập nhật / xóa</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addItem">Thêm</button>
                            <button class="demo-btn" type="button" @click="updateItem">Cập nhật</button>
                            <button class="demo-btn" type="button" @click="removeItem">Xóa</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ apiLog }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Draggable</h3>
                        <span class="catalog-i18n-card__desc">item-draggable — kéo thả sắp xếp dòng</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-grid-list
                            v-model="dragSelected"
                            :columns="columns"
                            :data-source="dragRows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            item-draggable
                            multiple
                            primary-key="code"
                            @row-reorder="onRowReorder"
                        />
                        <code class="catalog-ts-api-code">{{ dragRows.map((r) => r.code).join(' → ') }}</code>
                        <code class="catalog-ts-api-code">{{ dragLog }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Width — auto</h3>
                        <span class="catalog-i18n-card__desc">không width — shell = tổng cột</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint" v-html="DEMO_GRIDLIST_WIDTH_AUTO_LEAD"/>
                        <nts-grid-list
                            v-model="selected"
                            :columns="columns"
                            :data-source="rows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            primary-key="code"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Width — cột cuối giãn</h3>
                        <span class="catalog-i18n-card__desc">width={{
                                DEMO_SEARCH_TREE_WIDTH
                            }} · Code 72 + Name giãn</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint" v-html="DEMO_GRIDLIST_WIDTH_FILL_LEAD"/>
                        <nts-grid-list
                            v-model="selected"
                            :columns="columns"
                            :data-source="rows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_SEARCH_TREE_WIDTH"
                            primary-key="code"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Width — cuộn ngang</h3>
                        <span class="catalog-i18n-card__desc">width={{
                                DEMO_GRIDLIST_OVERFLOW_SHELL_WIDTH
                            }} · tổng cột 570px</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint" v-html="DEMO_GRIDLIST_WIDTH_SCROLL_LEAD"/>
                        <nts-grid-list
                            v-model="selected"
                            :columns="wideColumns"
                            :data-source="wideRows"
                            :enable="enable"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_GRIDLIST_OVERFLOW_SHELL_WIDTH"
                            primary-key="code"
                        />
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

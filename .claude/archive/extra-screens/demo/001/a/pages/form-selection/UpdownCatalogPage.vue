<script lang="ts" setup>
/** sample/component/updown/updown.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UpdownCatalogPage'});

const log = ref('—');
const enable = ref(true);

const listRows = ref([
    {code: '001', name: 'John Smith'},
    {code: '002', name: 'Jane Doe'},
    {code: '003', name: 'Bob Lee'},
    {code: '004', name: 'Misaki Tanaka'},
]);
const listSelected = ref('002');

const gridRows = ref([
    {code: 'A01', name: 'FieldA'},
    {code: 'A02', name: 'FieldB'},
    {code: 'A03', name: 'FieldC'},
]);
const gridSelected = ref<string[]>(['A02']);

const columns = [
    {key: 'code', headerText: 'Mã', width: 80},
    {key: 'name', headerText: 'Tên', width: 140},
];

const moveInList = (dir: -1 | 1): void => {
    const ids = listRows.value.map((r) => r.code);
    const idx = ids.indexOf(listSelected.value);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= listRows.value.length) return;
    const rows = [...listRows.value];
    [rows[idx], rows[next]] = [rows[next], rows[idx]];
    listRows.value = rows;
    log.value = `list move-${dir < 0 ? 'up' : 'down'} → ${listSelected.value}`;
};

const moveInGrid = (dir: -1 | 1): void => {
    const sel = gridSelected.value[0];
    if (!sel) return;
    const idx = gridRows.value.findIndex((r) => r.code === sel);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= gridRows.value.length) return;
    const rows = [...gridRows.value];
    [rows[idx], rows[next]] = [rows[next], rows[idx]];
    gridRows.value = rows;
    log.value = `grid move-${dir < 0 ? 'up' : 'down'} → ${sel}`;
};

const vueUsage = `<!-- Button only -->
<nts-up-down :enable="enable" @move-up="onUp" @move-down="onDown" />

<!-- List sort (manual array swap) -->
<div class="catalog-updown-row">
 <nts-up-down :height="120" @move-up="moveUp" @move-down="moveDown" />
 <nts-list-box v-model="selected" :options="rows" primary-key="code" primary-text="name" />
</div>`;

const resultRows = computed(() => [
    {label: 'log', value: log.value},
    {label: 'list order', value: listRows.value.map((r) => r.code).join(' → ')},
    {label: 'grid order', value: gridRows.value.map((r) => r.code).join(' → ')},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-up-down</code> — nút độc lập và sắp xếp dòng list / grid (tương đương KO
                <code>ntsUpDown</code>).
                Xem thêm trang <strong>SwapList</strong>.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Độc lập</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-up-down
                            :enable="enable"
                            @move-up="log = 'move-up'"
                            @move-down="log = 'move-down'"
                        />
                        <code class="catalog-ts-api-code">sự kiện cuối: {{ log }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">List + UpDown</h3>
                        <span class="catalog-i18n-card__desc">chọn dòng rồi di chuyển lên/xuống</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-updown-row">
                            <nts-up-down :enable="enable" :height="120" @move-up="moveInList(-1)"
                                         @move-down="moveInList(1)"/>
                            <nts-list-box
                                v-model="listSelected"
                                :enable="enable"
                                :options="listRows"
                                :rows="5"
                                primary-key="code"
                                primary-text="name"
                            />
                        </div>
                        <code class="catalog-ts-api-code">{{ listSelected }} — {{
                                listRows.map((r) => r.code).join(', ')
                            }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Grid (chọn nhiều) + UpDown</h3>
                        <span class="catalog-i18n-card__desc">Kiểu legacy: grid — di chuyển dòng chọn đầu tiên</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-updown-row">
                            <nts-grid-list
                                v-model="gridSelected"
                                :columns="columns"
                                :data-source="gridRows"
                                :enable="enable"
                                :rows="4"
                                multiple
                                primary-key="code"
                            />
                            <nts-up-down :enable="enable" :height="120" @move-up="moveInGrid(-1)"
                                         @move-down="moveInGrid(1)"/>
                        </div>
                        <code class="catalog-ts-api-code">{{ gridRows.map((r) => r.code).join(' → ') }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="bật"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.catalog-updown-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}
</style>

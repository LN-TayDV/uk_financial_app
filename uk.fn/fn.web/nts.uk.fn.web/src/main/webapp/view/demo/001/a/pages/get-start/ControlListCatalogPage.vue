<script lang="ts" setup>
/** Bảng ánh xạ tài liệu thiết kế (JPN) → component Vue UK */
import {computed} from 'vue';
import {buildControlList} from '@view/demo/001/a/pages/_data/control-list-data';
import {useCatalogNavigate} from '@view/demo/001/a/catalog/bootstrap/use-catalog-navigate';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ControlListCatalogPage'});

const navigate = useCatalogNavigate();
const controls = computed(() => buildControlList());

const openDoc = (navId?: string, docPath?: string): void => {
    if (navId) {
        navigate(navId);
        return;
    }
    if (docPath && docPath !== '-') {
        navigate(docPath.replace(/\//g, '-').replace(/\.xhtml$/, ''));
    }
};

const vueUsage = `import { buildControlList } from '@view/demo/001/a/pages/_data/control-list-data';

const rows = buildControlList();
// nameInDesign → nameInCode (tag Vue) + properties[].api + catalogNavId`;

const resultRows = computed(() => [
    {label: 'rows', value: String(controls.value.length)},
    {label: 'constraint', value: 'constraint="SimpleName"'},
    {label: 'date display', value: 'dd/MM/yyyy, MM/yyyy'},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Danh sách control</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <h1>Danh sách control</h1>
                        <p class="catalog-ts-api-lead">
                            Bảng ánh xạ tên control trong tài liệu thiết kế (JPN) sang tag
                            <code>vue-ui</code>. Cột <strong>PrimitiveValue</strong> trong thiết kế
                            tương ứng prop <code>constraint="SimpleName"</code> trên editor —
                            map FQCN trong <code>defineConstraints</code> + <code>@Bean</code>.
                            Bấm tên component để mở trang demo catalog.
                        </p>
                        <ul class="hint catalog-ts-api-hints">
                            <li><strong>Ngày/giờ:</strong> hiển thị <code>dd/MM/yyyy</code>, tháng/năm
                                <code>MM/yyyy</code>; model API <code>YYYY/MM/DD</code>.
                            </li>
                            <li><strong>Số:</strong> dấu <code>.</code> phân cách nghìn, <code>,</code> thập phân (chuẩn
                                VN).
                            </li>
                            <li><strong>SSOT dữ liệu:</strong> <code>pages/_data/control-list-data.ts</code> — cập nhật
                                khi thêm component hoặc đổi prop public.
                            </li>
                        </ul>

                        <table id="control-list" class="catalog-table control-list-table">
                            <thead>
                            <tr>
                                <th class="col-design" rowspan="2">Tên trong thiết kế (JPN)</th>
                                <th class="col-component" rowspan="2">Tên component</th>
                                <th class="col-prop-head" colspan="2">Property trong thiết kế (JPN)</th>
                                <th class="col-api" rowspan="2">Tên API, Option</th>
                                <th class="col-remarks" rowspan="2">Ghi chú</th>
                            </tr>
                            <tr>
                                <th>Tên</th>
                                <th class="col-value">Giá trị</th>
                            </tr>
                            </thead>
                            <tbody>
                            <template v-for="row in controls" :key="row.nameInDesign">
                                <tr>
                                    <td :rowspan="row.properties.length || 1">{{ row.nameInDesign }}</td>
                                    <td :rowspan="row.properties.length || 1">
                                        <a
                                            v-if="row.catalogNavId"
                                            class="api link"
                                            href="#"
                                            @click.prevent="openDoc(row.catalogNavId)"
                                        >{{ row.nameInCode }}</a>
                                        <span v-else class="api">{{ row.nameInCode }}</span>
                                    </td>
                                    <template v-if="row.properties.length">
                                        <td>{{ row.properties[0].nameInDesign }}</td>
                                        <td>{{ row.properties[0].valueInDesign }}</td>
                                        <td><span class="api pre">{{ row.properties[0].api }}</span></td>
                                    </template>
                                    <template v-else>
                                        <td/>
                                        <td/>
                                        <td/>
                                    </template>
                                    <td :rowspan="row.properties.length || 1">{{ row.remarks }}</td>
                                </tr>
                                <tr v-for="(prop, idx) in row.properties.slice(1)" :key="`${row.nameInDesign}-${idx}`">
                                    <td>{{ prop.nameInDesign }}</td>
                                    <td>{{ prop.valueInDesign }}</td>
                                    <td><span class="api pre">{{ prop.api }}</span></td>
                                </tr>
                            </template>
                            </tbody>
                        </table>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>

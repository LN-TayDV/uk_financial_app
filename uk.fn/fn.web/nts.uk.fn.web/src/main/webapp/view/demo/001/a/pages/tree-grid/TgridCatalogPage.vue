<script lang="ts" setup>
/** nts-t-grid — Vue CatalogDemo (mgrid / tgrid equivalent) */
import {computed} from 'vue';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import CatalogCodeBlock from '@view/demo/001/a/catalog/shared/CatalogCodeBlock.vue';
import {
    TGRID_CATALOG_VUE_USAGE,
    TGRID_EDITING_USAGE,
    TGRID_FILTERING_USAGE,
    TGRID_NTS_CONTROLS_USAGE,
    TGRID_REF_API_USAGE,
    TGRID_TOOLTIP_USAGE,
    TGRID_VALIDATION_USAGE,
} from '@view/demo/001/a/catalog/shared/catalog-tgrid-usage';

defineOptions({name: 'TgridCatalogPage'});

const state = useDemoCatalogState();
const tgridRef = state.tgridRef;

const tgridErrors = computed(() => {
    const api: any = tgridRef.value;
    const errs = api?.errors?.(true);
    return (Array.isArray(errs) ? errs : []) as Array<{
        id: any;
        columnKey: string;
        message: string;
        messageId?: string;
    }>;
});

const resultRows = computed(() => [
    {label: 'log', value: state.tgridLog.value || '—'},
    {label: 'validation errors', value: String(tgridErrors.value.length)},
    {label: 'state demo rowId', value: String(state.tgridStateDemoRowId)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="TGRID_CATALOG_VUE_USAGE">
        <template #demo>
            <p class="catalog-ts-api-lead">
                Lưới trực tiếp phản ánh <code>catalog-state.ts</code> (<code>tgridOptions</code>).
                Dòng <strong>C001</strong> — <strong>Name</strong> / <strong>Memo</strong> / <strong>Edge</strong> dài
                (trang 1):
                hover text bị cắt để xem tooltip đầy đủ (<code>FEATURE.INFOBULLE</code>).
                <strong>Edge</strong> là cột ngoài cùng bên phải để thử tooltip biên.
                Dòng <strong>C002</strong> — <strong>Time = ddd</strong> không hợp lệ để demo validate.
            </p>

            <ol class="demo-cerror-steps">
                <li>
                    <strong>Sửa TextBox / Time</strong> — double-click ô, hoặc chọn + F2, hoặc gõ ký tự.
                    Cột Name · Qty · Date · Time.
                </li>
                <li>
                    <strong>Control trong ô</strong> — switch Mode · combo state · checkbox Flag · Date picker (click
                    ô).
                </li>
                <li>
                    <strong>Tooltip</strong> — <code>FEATURE.INFOBULLE</code>: hover ô Name/Memo/Edge
                    bị cắt (…) để xem full text.
                </li>
                <li>
                    <strong>Validate</strong> — chỉ theo <code>columns[].constraint</code>
                    (<code>primitiveValue</code> giống <code>nts-text-editor</code> /
                    <code>nts-number-editor</code>: <code>HalfInt</code>, <code>EmployeeCode</code>,
                    <code>Date</code>, …). Không suy từ <code>dataType</code>.
                    Options → <code>validate()</code> hoặc tự validate sau edit.
                </li>
                <li>
                    Lọc header chỉ trên <strong>Name · Qty · Date · Time</strong> (loại trừ cột control).
                </li>
            </ol>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">TGrid live demo</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">
                            Phân trang · cột cố định · tổng hợp · tooltip INFOBULLE · validation · ntsControls.
                        </p>

                        <table class="catalog-table tgrid-ctrl-table">
                            <thead>
                            <tr>
                                <th>cột</th>
                                <th>ntsControl</th>
                                <th>sửa</th>
                                <th>ràng buộc</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Code</td>
                                <td>LinkLabel</td>
                                <td>—</td>
                                <td>—</td>
                            </tr>
                            <tr>
                                <td>Name</td>
                                <td>TextBox</td>
                                <td>double-click / F2</td>
                                <td><code>required: true</code></td>
                            </tr>
                            <tr>
                                <td>Qty</td>
                                <td>TextBox</td>
                                <td>double-click / F2</td>
                                <td><code>HalfInt</code></td>
                            </tr>
                            <tr>
                                <td>Date</td>
                                <td>DatePicker</td>
                                <td>click → picker</td>
                                <td><code>Date</code></td>
                            </tr>
                            <tr>
                                <td>Time</td>
                                <td>TextBox</td>
                                <td>double-click / F2</td>
                                <td><code>StandardTimeWithDay</code></td>
                            </tr>
                            <tr>
                                <td>Mode</td>
                                <td>SwitchButtons</td>
                                <td>click segment</td>
                                <td>—</td>
                            </tr>
                            <tr>
                                <td>state</td>
                                <td>ComboBox</td>
                                <td>click → dropdown</td>
                                <td>—</td>
                            </tr>
                            <tr>
                                <td>Memo</td>
                                <td>Label</td>
                                <td>chỉ đọc · tooltip nếu bị cắt</td>
                                <td>—</td>
                            </tr>
                            <tr>
                                <td>Flag</td>
                                <td>CheckBox</td>
                                <td>click / Space</td>
                                <td>—</td>
                            </tr>
                            <tr>
                                <td>Edge</td>
                                <td>Label</td>
                                <td>chỉ đọc · tooltip cạnh phải</td>
                                <td>—</td>
                            </tr>
                            </tbody>
                        </table>

                        <div
                            id="demo-tgrid-host"
                            :ref="(el) => { state.tgridGridHostRef.value = el as HTMLElement | null }"
                        >
                            <nts-t-grid ref="tgridRef" :options="state.tgridOptions"/>
                        </div>

                        <section v-if="tgridErrors.length" class="catalog-section tgrid-error-panel">
                            <h4 class="catalog-section__title">Lỗi validation (lưới)</h4>
                            <table class="catalog-table tgrid-error-table">
                                <thead>
                                <tr>
                                    <th>Row ID</th>
                                    <th>Column key</th>
                                    <th>Thông báo</th>
                                    <th>Mã rule</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="(err, i) in tgridErrors" :key="`${err.id}-${err.columnKey}-${i}`">
                                    <td>{{ err.id }}</td>
                                    <td>{{ err.columnKey }}</td>
                                    <td>{{ err.message }}</td>
                                    <td>{{ err.messageId ?? '—' }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </section>

                        <p class="hint">
                            Thử: sửa Time dòng 2 → đặt <code>09:30</code> → lỗi xóa khi commit.
                            Hoặc Options → <strong>seed invalid Qty</strong> trên dòng 3.
                        </p>
                    </div>
                </article>
            </div>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">Sửa trực tiếp trong ô</h3>
                <CatalogCodeBlock :code="TGRID_EDITING_USAGE" label="editing" lang="typescript"/>
            </section>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">Validation ô</h3>
                <CatalogCodeBlock :code="TGRID_VALIDATION_USAGE" label="validation" lang="typescript"/>
            </section>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">Định nghĩa ntsControls</h3>
                <CatalogCodeBlock :code="TGRID_NTS_CONTROLS_USAGE" label="ntsControls" lang="typescript"/>
            </section>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">Lọc header</h3>
                <CatalogCodeBlock :code="TGRID_FILTERING_USAGE" label="FILTERING" lang="typescript"/>
            </section>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">Tooltip text bị cắt</h3>
                <CatalogCodeBlock :code="TGRID_TOOLTIP_USAGE" label="INFOBULLE" lang="typescript"/>
            </section>

            <section class="catalog-section catalog-section--code">
                <h3 class="catalog-section__title">ref API</h3>
                <CatalogCodeBlock :code="TGRID_REF_API_USAGE" label="tgridRef" lang="typescript"/>
            </section>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="demo-row">
                <button class="demo-btn" type="button" @click="state.runTgridValidate">validate()</button>
                <button class="demo-btn" type="button" @click="state.runTgridViewErrors">viewErrors()</button>
                <button class="demo-btn" type="button" @click="state.runTgridClearErrors">clearErrors()</button>
                <button class="demo-btn" type="button" @click="state.runTgridSeedInvalidQty">seed invalid Qty (row 3)
                </button>
            </div>
            <div class="demo-row">
                <button class="demo-btn" type="button" @click="state.runTgridCheckAll">checkAll(flag)</button>
                <button class="demo-btn" type="button" @click="state.runTgridUncheckAll">uncheckAll(flag)</button>
            </div>
            <div class="demo-row">
                <button class="demo-btn" type="button" @click="state.runTgridSetDisable">setState(qty, disable)</button>
                <button class="demo-btn" type="button" @click="state.runTgridSetLock">setState(name, lock)</button>
                <button class="demo-btn" type="button" @click="state.runTgridClearState">clearState</button>
                <button class="demo-btn" type="button" @click="state.runTgridDisableCell">disableNtsControlAt(status)
                </button>
                <button class="demo-btn" type="button" @click="state.runTgridEnableCell">enableNtsControlAt(status)
                </button>
            </div>
        </template>

        <template #note>
            <b>Bắt đầu nhanh</b><br/>
            1. <code>columns[].constraint</code> + <code>errorColumns</code> + <code>errorOccurred</code><br/>
            2. <code>ntsControls</code> dùng <code>TextBox</code> / <code>DatePicker</code> cho ô chỉnh sửa<br/>
            3. <code>tgridRef.value.validate(true)</code> · <code>viewErrors()</code> · <code>clearErrors()</code><br/>
            Nguồn: <code>catalog/bootstrap/catalog-state.ts</code>.
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.tgrid-error-panel {
    margin-top: 12px;
}

.tgrid-error-table td:nth-child(3) {
    max-width: 420px;
    word-break: break-word;
}
</style>

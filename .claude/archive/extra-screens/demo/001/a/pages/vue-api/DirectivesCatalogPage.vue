<script lang="ts" setup>
/** Vue Directives — CatalogDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'DirectivesCatalogPage'});

const extDateVal = ref(new Date(2026, 5, 5));
const extTimeMinutes = ref(540);
const extMutableEnable = ref(true);
const extLetItem = ref({label: 'In-scope item.label'});
const ukClickLog = ref('—');

const onUkClick = (): void => {
    ukClickLog.value = 'v-uk-click fires on';
};

const vueUsage = `<span v-i18n="'#[DEMO_TITLE]'">#[DEMO_TITLE]</span>

<div v-draggable="{ containment: 'parent' }" class="drag-box">drag</div>

<button v-uk-click="onSave" type="button">Save</button>

<span v-date="{ date: extDateVal, format: 'YYYY/MM/DD' }" />
<span v-time="{ time: extTimeMinutes, type: 'timewd' }" />

<button v-mutable="mutableOn" type="button">edit</button>

<nts-let :bindings="{ item: row }">
 <template #default="{ item }">{{ item.name }}</template>
</nts-let>`;

const resultRows = computed(() => [
    {label: 'v-uk-click', value: ukClickLog.value},
    {label: 'v-date (source)', value: extDateVal.value.toLocaleDateString('ja-JP')},
    {label: 'v-time (minutes)', value: String(extTimeMinutes.value)},
    {label: 'v-mutable enable', value: String(extMutableEnable.value)},
    {label: 'nts-let item', value: extLetItem.value.label},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-directive-gallery">
                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-i18n</code>
                        <span class="catalog-directive-card__desc">Chuyển key resource thành text hiển thị</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <div class="catalog-directive-card__row">
                            <span class="catalog-directive-card__label">kết quả</span>
                            <span v-i18n="'#[DEMO_TITLE]'" class="catalog-directive-card__value">#[DEMO_TITLE]</span>
                        </div>
                        <p class="catalog-directive-card__hint">key <code>#[DEMO_TITLE]</code> → chuỗi sau khi resolve
                            i18n</p>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-draggable</code>
                        <span class="catalog-directive-card__desc">Kéo trong phần tử cha</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <div class="catalog-directive-drag-stage">
                            <div v-draggable="{ containment: 'parent' }" class="catalog-directive-drag-box">
                                Kéo tại đây
                            </div>
                        </div>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-uk-click</code>
                        <span class="catalog-directive-card__desc">Handler click chuẩn UK (tương thích KO)</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <button v-uk-click="onUkClick" class="demo-btn proceed" type="button">Thử click</button>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-date</code>
                        <span class="catalog-directive-card__desc">Hiển thị định dạng ngày</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <div class="catalog-directive-card__row">
                            <span class="catalog-directive-card__label">Hiển thị</span>
                            <span
                                v-date="{ date: extDateVal, format: 'YYYY/MM/DD' }"
                                class="catalog-directive-card__value"
                            />
                        </div>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-time</code>
                        <span class="catalog-directive-card__desc">phút · khoảng thời gian hiển thị</span>
                    </header>
                    <div class="catalog-directive-card__body catalog-directive-card__body--stack">
                        <div class="catalog-directive-card__row">
                            <span class="catalog-directive-card__label">timewd</span>
                            <span
                                v-time="{ time: extTimeMinutes, type: 'timewd' }"
                                class="catalog-directive-card__value"
                            />
                        </div>
                        <div class="catalog-directive-card__row">
                            <span class="catalog-directive-card__label">duration</span>
                            <span v-time="{ time: 125, type: 'duration' }" class="catalog-directive-card__value"/>
                        </div>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">v-mutable</code>
                        <span class="catalog-directive-card__desc">Bật/tắt nút theo quyền sửa</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <button v-mutable="extMutableEnable" class="demo-btn" type="button">
                            Nút sửa (mutable)
                        </button>
                    </div>
                </article>

                <article class="catalog-directive-card">
                    <header class="catalog-directive-card__head">
                        <code class="catalog-directive-card__name">nts-let</code>
                        <span class="catalog-directive-card__desc">Slot inject bindings</span>
                    </header>
                    <div class="catalog-directive-card__body">
                        <nts-let :bindings="{ item: extLetItem }">
                            <template #default="{ item }">
                                <code>{{ (item as { label: string }).label }}</code>
                            </template>
                        </nts-let>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <nts-checkbox v-model="extMutableEnable" text="v-mutable = bật"/>
        </template>

        <template #note>
            <b>Ghi chú:</b><br/>
            Dùng component <code>nts-sortable</code> thay cho <code>v-sortable</code> (xem Layout → Sortable).
            Mỗi directive đăng ký qua <code>nts.uk.vue.web</code> — không cần import thêm trong screen VM.
        </template>
    </CatalogPageLayout>
</template>

<script lang="ts" setup>
/** screen-layout — outside shell for every financial screen */
import {computed} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ScreenLayoutCatalogPage'});

const vueUsage = `import { mountScreen } from '@common/screen';
import Screen from './my-screen.a.vm.vue';

void mountScreen(Screen, {
 layout: {
 screenTitle: 'Screen title',
 fixedHeight: true,
 },
});`;

const resultRows = computed(() => [
    {label: 'wrapper', value: 'ScreenLayout'},
    {label: 'package', value: '@common/screen'},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div id="screen-layout" class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Shell màn hình</h3>
                        <span class="catalog-i18n-card__desc">Header + toolbar + nội dung — mọi màn hình</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Mọi màn nghiệp vụ dùng <code>mountScreen(VM, { layout: { ... } })</code>.
                            <strong>ScreenLayout</strong> tự bọc VM. Đặt
                            <code>app-page-layout</code> (hoặc layout nội dung khác) bên trong VM.
                        </p>
                        <pre class="catalog-code-block">mountScreen
 └─ ScreenLayout
 ├─ ui-kiban-layout (ErrorDialog)
 └─ ui-master-layout
 ├─ ui-header
 ├─ ui-function-bar (#toolbar optional)
 ├─ ui-contents
 │ └─ VM (app-page-layout etc.)
 └─ ui-function-bar (#footer optional)</pre>
                        <ui-master-layout preview>
                            <template #header>
                                <ui-header
                                    company-name="Công ty mẫu"
                                    pg-name="Xem trước ScreenLayout"
                                    preview
                                    user-name="Người dùng demo"
                                />
                            </template>
                            <ui-contents :fixed-height="false" preview>
                                <app-page-layout subtitle="Vùng nội dung — mặc định dùng app-page-layout"
                                                 title="Tra cứu tài khoản">
                                    <section class="uk-app-form-section">
                                        <p class="uk-app-hint">Production: <code>view/ffr/001/a/index.vue</code></p>
                                    </section>
                                </app-page-layout>
                            </ui-contents>
                        </ui-master-layout>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>

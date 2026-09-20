<script lang="ts" setup>
/** sample/catalog/required-files.xhtml — uk.fn mapping */
import {computed} from 'vue';
import {catalogScreenUrl} from '@view/demo/001/a/catalog/shared/catalog-routing';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'RequiredFilesCatalogPage'});

const vueUsage = `import { Bean, ScreenModel } from '@common/screen';

@Bean({ path: 'ffr/001/a', layout: { screenTitle: '...' } })
class Ffr001A extends ScreenModel {
  init() {}
  mount() {}
  destroy() {}
}
// Auto: loads index.vue — no import, no mountBean`;

const resultRows = computed(() => [{label: 'guide', value: 'required-files'}]);
/** ドキュメント表示用 — viewScreenUrl SSOT */
const demoCatalogUrl = catalogScreenUrl('DEMO001_A');
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery required-files-page">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">File cần thiết để chạy màn hình</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Màn hình uk.fn dùng cấu trúc <strong>Vue 3 + Vite screen module</strong>.
                            Logic + bootstrap nằm trong <strong><code>*.vm.ts</code></strong> (ScreenModel +
                            <code>@Bean</code>).
                            <code>index.vue</code> chỉ là <strong>template</strong> — liên kết <code>*.vm.ts</code> qua
                            <code>src</code>.
                        </p>
                        <h3>Cấu trúc file khuyến nghị</h3>
                        <pre class="catalog-code-block">view/{module}/{screenId}/a/
 index.vue ← template only (src → vm.ts)
 {screenId}.a.vm.ts ← ScreenModel + @Bean (entry)
 {screenId}.a.style.css ← screen styles
 *.service.ts ← API (optional)</pre>
                        <table class="catalog-table required-files-map">
                            <thead>
                            <tr>
                                <th>File</th>
                                <th>Vai trò</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td><code>index.vue</code></td>
                                <td>Chỉ template — <code>&lt;script setup src="./xxx.vm.ts"&gt;</code></td>
                            </tr>
                            <tr>
                                <td><code>*.a.vm.ts</code></td>
                                <td>ScreenModel + <code>@Bean</code> — logic, binding, entry bootstrap</td>
                            </tr>
                            <tr>
                                <td><code>*.a.style.css</code></td>
                                <td>Style riêng của màn hình</td>
                            </tr>
                            <tr>
                                <td><code>*.service.ts</code>(optional)</td>
                                <td><code>useAjax</code> / <code>ajax</code> giao tiếp server</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">{screenId}.a.vm.ts</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
 <pre class="catalog-code-block">import { Bean, ScreenModel } from '@common/screen';

@Bean({ path: 'ffr/001/a', layout: { screenTitle: 'FFR 001 — A' } })
class Ffr001A extends ScreenModel {
 init() {}
 mount() {}
 destroy() {}
}</pre>
                        <p>Hướng dẫn đầy đủ: menu catalog <strong>Screen Bean (@Bean)</strong>.</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">ScreenModel + index.vue</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
 <pre class="catalog-code-block">// {screenId}.a.vm.ts — logic for template
import { ref, onMounted } from 'vue';
import { useAjax } from 'nts.uk.vue.web';

const rows = ref&lt;any[]&gt;([]);
const selected = ref&lt;string | null&gt;(null);

onMounted(async () => {
 const { data } = await useAjax('/api/sample/list');
 rows.value = data ?? [];
});

// index.vue — template ONLY
&lt;script setup lang="ts" src="./{screenId}.a.vm.ts"&gt;&lt;/script&gt;
&lt;template&gt;
 &lt;ui-contents&gt;
 &lt;nts-combo-box v-model="selected" :options="rows" /&gt;
 &lt;/ui-contents&gt;
&lt;/template&gt;</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">startup · build</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
 <pre class="catalog-code-block">cd src/main/webapp/common
npm install
npm run demo # Catalog demo/001/a
npm run screen:dev -- ffr/001
npm run screen:build -- ffr/001/a</pre>
                        <p class="hint">
                            URL ví dụ: <code>{{ demoCatalogUrl }}/</code>
                        </p>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>

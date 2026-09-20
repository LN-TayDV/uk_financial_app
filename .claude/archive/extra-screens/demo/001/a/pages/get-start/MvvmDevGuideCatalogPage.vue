<script lang="ts" setup>
/**
 * MVVM Dev Guide — hướng dẫn View + ViewModel cho dev mới
 */
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {
    MVVM_ANTI_PATTERNS,
    MVVM_API_ROWS,
    MVVM_BINDING_API_USAGE,
    MVVM_CONSTRAINTS_USAGE,
    MVVM_DEV_COMMANDS,
    MVVM_ERROR_GUARDS,
    MVVM_FOLDER_TREE,
    MVVM_GLOBALS_NOTE,
    MVVM_GUIDE_SECTIONS,
    MVVM_INDEX_VUE_USAGE,
    MVVM_QUICK_START_STEPS,
    MVVM_ROUTING_FLOW,
    MVVM_ROUTING_ROWS,
    MVVM_RUNTIME_LAYERS,
    MVVM_SCREEN_MODAL_USAGE,
    MVVM_SCREEN_TYPE_ROWS,
    MVVM_SETUP_VIEW_USAGE,
    MVVM_VM_TS_USAGE,
    SCREEN_CACHE_LAYERS,
    SCREEN_CACHE_USAGE,
} from '@view/demo/001/a/catalog/shared/catalog-mvvm-api';
import {NTS_MODAL_IMPERATIVE_USAGE} from '@view/demo/001/a/catalog/shared/catalog-modal-usage';

defineOptions({name: 'MvvmDevGuideCatalogPage'});

const lifecycleApiRows = [
    {method: 'init()', who: 'ScreenModel / ScreenModal', when: 'Trước render — constraint, state ban đầu'},
    {method: 'setupView()', who: 'index.vue hoặc runtime (modal)', when: 'Mỗi mount — provide/inject, modal params'},
    {method: 'mount()', who: 'ScreenModel', when: 'Sau DOM — API, grid, focus'},
    {method: 'destroy()', who: 'ScreenModel', when: 'Đóng màn — gỡ listener, popup'},
    {method: 'closeWith(result)', who: 'ScreenModal', when: 'Đóng popup, trả data về màn cha'},
    {method: 'cancelModal()', who: 'ScreenModal', when: 'Hủy popup, không trả data'},
];

const referenceScreens = [
    {path: 'view/ffr/001/a', role: 'Màn chính — constraint, mở modal'},
    {path: 'view/ffr/001/b', role: 'Modal — ScreenModal + registerOnly'},
    {path: 'view/demo/001/a', role: 'Hub catalog — setupView(), provide/inject'},
    {path: 'screen-runtime/docs/MVVM.md', role: 'Convention đầy đủ (repo)'},
    {path: 'docs/flowcharts/xem-luu-do.html#m04', role: 'Lưu đồ build @Bean / getModel'},
];

const resultRows = [
    {label: 'pattern', value: 'View + ViewModel'},
    {label: 'entry', value: 'getModel(screenId)'},
    {label: 'sample', value: 'ffr/001/a + b'},
];

const bindingApiRows = MVVM_API_ROWS.filter((row) =>
    [
        'getModel(screenId)',
        'v-model="vm.field"',
        'vmModel(vm, key)',
        'vmReadonly(() => vm.x)',
        'getVmRaw(vm)',
    ].includes(row.api),
);

function scrollToSection(id: string): void {
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
}
</script>

<template>
    <CatalogPageLayout>
        <template #demo>
            <div class="catalog-ts-api-gallery mvvm-dev-guide-page">
                <p class="catalog-ts-api-lead mvvm-dev-guide-lead">
                    Mỗi màn hình UK Vue gồm
                    <strong>View</strong> (<code>index.vue</code>) và
                    <strong>ViewModel</strong> (<code>*.vm.ts</code>).
                    Decorator <code>@Bean</code> đăng ký routing/title/constraint;
                    runtime giữ VM qua <code>getModel(screenId)</code>.
                    Logic, API, modal viết trong <code>*.vm.ts</code> —
                    template chỉ bind <code>vm.*</code> và gọi <code>vm.method()</code>.
                </p>

                <nav aria-label="Mục lục MVVM Dev Guide" class="mvvm-dev-guide-toc">
                    <button
                        v-for="section in MVVM_GUIDE_SECTIONS"
                        :key="section.id"
                        class="mvvm-dev-guide-toc__link"
                        type="button"
                        @click="scrollToSection(section.id)"
                    >
                        {{ section.label }}
                    </button>
                </nav>

                <!-- § Quick start -->
                <article id="quick-start" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bắt đầu nhanh — 3 bước</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <ol class="mvvm-dev-guide-steps">
                            <li
                                v-for="item in MVVM_QUICK_START_STEPS"
                                :key="item.step"
                                class="mvvm-dev-guide-step"
                            >
                                <span class="mvvm-dev-guide-step__badge">{{ item.step }}</span>
                                <div class="mvvm-dev-guide-step__content">
                                    <strong>{{ item.title }}</strong>
                                    <p>{{ item.desc }}</p>
                                    <pre class="catalog-code-block">{{ item.code }}</pre>
                                </div>
                            </li>
                        </ol>
                        <pre class="catalog-code-block catalog-code-block--muted">{{ MVVM_FOLDER_TREE }}</pre>
                    </div>
                </article>

                <!-- § Routing -->
                <article id="routing" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Routing — ProgramsManager + @Bean</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Mọi click link, menu, URL, hoặc <code>ntsModal</code> đều tra
                            <code>screenRoutingCatalog</code>. Dev <strong>không</strong> viết routing tay
                            trong <code>index.vue</code> — chỉ đăng ký đúng WAR + sync.
                        </p>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Nguồn</th>
                                <th>Định nghĩa</th>
                                <th>Dùng khi</th>
                                <th>Ví dụ</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in MVVM_ROUTING_ROWS" :key="row.source">
                                <td><code>{{ row.source }}</code></td>
                                <td>{{ row.defines }}</td>
                                <td>{{ row.when }}</td>
                                <td><code>{{ row.example }}</code></td>
                            </tr>
                            </tbody>
                        </table>
                        <pre class="catalog-code-block catalog-code-block--muted">{{ MVVM_ROUTING_FLOW }}</pre>
                    </div>
                </article>

                <!-- § Screen types -->
                <article id="screen-types" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chọn loại màn — làm gì khác nhau?</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Loại</th>
                                <th>Class</th>
                                <th>registerOnly</th>
                                <th>index.vue</th>
                                <th>Ví dụ</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in MVVM_SCREEN_TYPE_ROWS" :key="row.type">
                                <td><strong>{{ row.type }}</strong></td>
                                <td><code>{{ row.bean }}</code></td>
                                <td>{{ row.registerOnly }}</td>
                                <td>{{ row.indexVue }}</td>
                                <td><code>{{ row.example }}</code></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <!-- § Main screen -->
                <article id="main-screen" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màn chính — index.vue + *.vm.ts</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Runtime giữ <strong>1 instance VM</strong> theo <code>screenId</code>.
                            View lấy VM qua <code>getModel('FFR001_A')</code> — không tự <code>new</code> class.
                            Build tự inject global; sau sửa <code>@Bean</code> chạy
                            <code>npm run uk -- sync</code>.
                        </p>
                        <div class="mvvm-dev-guide-code-grid">
                            <div>
                                <h4 class="mvvm-dev-guide-code-grid__label">index.vue (View)</h4>
                                <pre class="catalog-code-block">{{ MVVM_INDEX_VUE_USAGE }}</pre>
                            </div>
                            <div>
                                <h4 class="mvvm-dev-guide-code-grid__label">*.vm.ts (ViewModel)</h4>
                                <pre class="catalog-code-block">{{ MVVM_VM_TS_USAGE }}</pre>
                            </div>
                        </div>
                    </div>
                </article>

                <!-- § Modal -->
                <article id="modal" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Modal popup — ScreenModal + ntsModal</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <ol class="mvvm-dev-guide-flow">
                            <li>Màn popup: folder riêng, <code>registerOnly: true</code>, <code>extends
                                ScreenModal</code></li>
                            <li>Màn cha: <code>ntsModal('ffr/001/b', params).onClosed(cb)</code></li>
                            <li>Runtime tạo <strong>VM mới mỗi lần mở</strong> — tự reset ref, gọi
                                <code>setupView()</code></li>
                            <li>Đóng: <code>closeWith(result)</code> hoặc <code>cancelModal()</code> → data về <code>onClosed</code>
                            </li>
                        </ol>
                        <pre class="catalog-code-block">{{ MVVM_SCREEN_MODAL_USAGE }}</pre>
                        <pre class="catalog-code-block">{{ NTS_MODAL_IMPERATIVE_USAGE }}</pre>
                    </div>
                </article>

                <!-- § Hub -->
                <article id="hub" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Hub / Catalog — setupView()</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Màn nhiều vùng con (catalog, sidebar + content) dùng <code>provide/inject</code>.
                            Gọi <code>vm.setupView()</code> ngay sau <code>getModel()</code> trong
                            <code>index.vue</code> — mỗi lần mount lại bind context.
                            Modal <strong>không</strong> gọi tay; runtime lo qua <code>ScreenModal</code>.
                        </p>
                        <pre class="catalog-code-block">{{ MVVM_SETUP_VIEW_USAGE }}</pre>
                    </div>
                </article>

                <!-- § Binding -->
                <article id="binding" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Binding — vm.* vs vmModel / vmReadonly</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p><strong>Ưu tiên</strong> <code>vm.field</code> và <code>v-model="vm.field"</code> trong
                            template.</p>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>API</th>
                                <th>Dùng khi</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in bindingApiRows" :key="row.api">
                                <td><code>{{ row.api }}</code></td>
                                <td>{{ row.when }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <pre class="catalog-code-block">{{ MVVM_BINDING_API_USAGE }}</pre>
                        <pre class="catalog-code-block catalog-code-block--muted">{{ MVVM_GLOBALS_NOTE }}</pre>
                    </div>
                </article>

                <!-- § Constraints -->
                <article id="constraints" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Constraint — defineConstraints → constraint="…"</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <pre class="catalog-code-block">{{ MVVM_CONSTRAINTS_USAGE }}</pre>
                    </div>
                </article>

                <!-- § Lifecycle -->
                <article id="lifecycle" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Lifecycle — method nào, lúc nào</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Method</th>
                                <th>Ai</th>
                                <th>Lúc nào</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in lifecycleApiRows" :key="row.method">
                                <td><code>{{ row.method }}</code></td>
                                <td>{{ row.who }}</td>
                                <td>{{ row.when }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <!-- § Errors -->
                <article id="errors" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Lỗi thường gặp — bắt ở bước nào</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Bước</th>
                                <th>Cơ chế</th>
                                <th>Phát hiện</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in MVVM_ERROR_GUARDS" :key="row.step">
                                <td>{{ row.step }}</td>
                                <td>{{ row.what }}</td>
                                <td>{{ row.finds }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <!-- § Anti-patterns -->
                <article id="anti-patterns" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nên / Không nên</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Không nên</th>
                                <th>Nên làm</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(row, i) in MVVM_ANTI_PATTERNS" :key="i">
                                <td>{{ row.bad }}</td>
                                <td>{{ row.good }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <!-- § Commands -->
                <article id="commands" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Lệnh dev thường dùng</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <pre class="catalog-code-block">{{ MVVM_DEV_COMMANDS }}</pre>
                        <details class="mvvm-dev-guide-details">
                            <summary>Cache CSS/JS — dev không gọi tay</summary>
                            <table class="catalog-table">
                                <thead>
                                <tr>
                                    <th>Loại</th>
                                    <th>Nội dung</th>
                                    <th>Cache</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="row in SCREEN_CACHE_LAYERS" :key="row.tier">
                                    <td>{{ row.tier }}</td>
                                    <td>{{ row.what }}</td>
                                    <td><code>{{ row.cache }}</code></td>
                                </tr>
                                </tbody>
                            </table>
                            <pre class="catalog-code-block catalog-code-block--muted">{{ SCREEN_CACHE_USAGE }}</pre>
                        </details>
                        <details class="mvvm-dev-guide-details">
                            <summary>Runtime MVVM (maintainer)</summary>
                            <pre class="catalog-code-block catalog-code-block--muted">{{ MVVM_RUNTIME_LAYERS }}</pre>
                        </details>
                    </div>
                </article>

                <!-- § API ref -->
                <article id="api-ref" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tra cứu API đầy đủ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>API</th>
                                <th>Layer</th>
                                <th>Dùng khi</th>
                                <th>Tránh</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in MVVM_API_ROWS" :key="row.api">
                                <td><code>{{ row.api }}</code></td>
                                <td>{{ row.layer }}</td>
                                <td>{{ row.when }}</td>
                                <td>{{ row.avoid ?? '—' }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <!-- § References -->
                <article id="references" class="catalog-ts-api-card mvvm-dev-guide-section">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màn mẫu & tài liệu</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Path</th>
                                <th>Nội dung</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in referenceScreens" :key="row.path">
                                <td><code>{{ row.path }}</code></td>
                                <td>{{ row.role }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <b>Global trong index.vue:</b> <code>getModel</code>, <code>vmModel</code>, <code>i18n</code> —
            khai báo <code>config/screen-globals.d.ts</code>, build tự inject.<br/>
            <b>Sau @Bean:</b> <code>npm run uk -- sync</code>.<br/>
            <b>Modal:</b> luôn <code>registerOnly: true</code> + <code>ScreenModal</code>.<br/>
            <b>Chi tiết platform:</b> Get Start → Screen Bean · BE Primitive Constraint · Style Stack.
        </template>
    </CatalogPageLayout>
</template>

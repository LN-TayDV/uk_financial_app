<script lang="ts" setup>
/**
 * Screen Bean guide — @Bean / defineScreenBean / ScreenModel (Modal–View–ViewModel)
 */
import {computed, onMounted, ref} from 'vue';
import {Bean, defineScreenBean, listScreenBeans, type ScreenBeanRegistration, ScreenModel,} from '@common/screen';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {NTS_MODAL_IMPERATIVE_USAGE} from '@view/demo/001/a/catalog/shared/catalog-modal-usage';

defineOptions({name: 'ScreenBeanCatalogPage'});

/** Catalog 用サンプル Bean — registry デモ（registerOnly; path không trong ROUTING_GRAPH → screenId bắt buộc） */
defineScreenBean({
    path: 'demo/catalog/bean-functional',
    screenId: 'CATALOG_BEAN_FUNCTIONAL',
    name: 'CatalogFunctionalBean',
    description: 'Functional defineScreenBean sample',
    registerOnly: true,
    init() {
    },
    mount() {
    },
    destroy() {
    },
});

@Bean({
    path: 'demo/catalog/bean-class',
    screenId: 'CATALOG_BEAN_CLASS',
    name: 'CatalogClassBean',
    description: 'Class @Bean decorator sample',
    registerOnly: true,
})
class CatalogClassBean extends ScreenModel {
    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }
}

const registryRows = ref<ScreenBeanRegistration[]>([]);

onMounted(() => {
    registryRows.value = listScreenBeans();
});

const lifecycleRows = [
    {phase: 'init', timing: 'Trước Vue createApp (entry chính)', use: 'Constraint, đăng ký service, khởi tạo state'},
    {phase: 'mount', timing: 'Sau khi DOM mount', use: 'Gọi API, khởi tạo grid, focus'},
    {phase: 'unmounted', timing: 'Trước khi gỡ DOM (tùy chọn)', use: 'Dừng watcher, đóng dialog'},
    {phase: 'destroy', timing: 'Sau khi gỡ DOM', use: 'Hủy popup, grid, listener'},
];

const fileRoleRows = [
    {file: 'index.vue', role: 'Template + getModel(screenId) + vmModel / setupView()'},
    {file: '*.vm.ts', role: 'ScreenModel + @Bean — logic, lifecycle, modal API'},
    {file: '*.style.css', role: 'Style màn hình (tùy chọn)'},
];

const screenNeedsRows = [
    {item: 'path', where: '@Bean', note: 'Screen ID — routing, registry modal'},
    {item: 'title', where: '@Bean', note: 'Nhãn header (tùy chọn)'},
    {item: 'shell', where: '@Bean', note: 'Bọc bằng ScreenLayout (mặc định true)'},
    {item: '@Bean', where: '*.vm.ts', note: 'Decorator trên class ScreenModel'},
    {item: 'ScreenModel', where: '*.vm.ts', note: 'Logic + binding — TypeScript'},
    {item: 'Template', where: 'index.vue', note: 'Markup + getModel — tag global, không import từng file'},
    {item: 'company / user name', where: 'Session / server', note: 'Không đặt trong Bean'},
];

const beanOptionRows = [
    {name: 'path', type: 'string', required: 'Có', desc: 'Screen ID — vd. ffr/003/a'},
    {name: 'title', type: 'string | boolean', required: 'Không', desc: 'Tên màn trên header; false để ẩn'},
    {name: 'shell', type: 'boolean', required: 'Không', desc: 'Dùng wrapper ScreenLayout (mặc định true)'},
    {name: 'fixedHeight', type: 'boolean', required: 'Không', desc: 'Shell: chiều cao nội dung cố định'},
    {name: 'showErrorButton', type: 'boolean', required: 'Không', desc: 'function-bar: c-error (mở dialog lỗi)'},
    {name: 'registerOnly', type: 'boolean', required: 'Không', desc: 'Màn phụ modal — chỉ đăng ký lifecycle'},
    {name: 'name', type: 'string', required: 'Không', desc: 'Tên hiển thị trong registry'},
    {name: 'description', type: 'string', required: 'Không', desc: 'Ghi chú tài liệu'},
    {
        name: 'constraints',
        type: 'ConstraintsDef',
        required: 'Không',
        desc: 'defineConstraints — tự load BE → view-context'
    },
];

const scaffoldCmd = 'cd src/main/webapp/common\nnpm run screen:scaffold -- ffr/003 a';

const vueUsageIndex = [
    '<!-- index.vue -->',
    '<script setup lang="ts">',
    "const vm = getModel('FFR001_A');",
    '</' + 'script>',
    '',
    '<template>',
    '  <nts-form-label text="Tuổi nghỉ hưu" constraint="RetirementAge"/>',
    '  <nts-number-editor',
    '      v-model="vm.retirementAge"',
    '      name="Tuổi nghỉ hưu"',
    '      constraint="RetirementAge"',
    '  />',
    '</' + 'template>',
].join('\n');

const vueUsageVmTs = [
    '// ffr001.a.vm.ts — defineConstraints + @Bean',
    "import { Bean, defineConstraints, ScreenModel } from '@common/screen';",
    "import { ref } from 'vue';",
    '',
    'export const FFR001_CONSTRAINTS = defineConstraints({',
    "    RetirementAge: 'application.domain.primitive.RetirementAge',",
    "    Year: 'nts.arc.time.calendar.Year',",
    '});',
    '',
    '@Bean({',
    "    screenId: 'FFR001_A',",
    "    path: 'ffr/001/a',",
    "    layout: { screenTitle: 'FFR 001 — A' },",
    '    constraints: FFR001_CONSTRAINTS,',
    '})',
    'export class Ffr001A extends ScreenModel {',
    '    readonly retirementAge = ref<number | null>(null);',
    '    init(): void {}',
    '    mount(): void {}',
    '    destroy(): void {}',
    '}',
].join('\n');

const navigationUsage = `// Java — application/web/navigation/
// ProgramMaster → ProgramGroup → ProgramSubGroup → Program (ProgramsManager)

// API: GET /webapi/navigation/tree
// FE: fetchNavigationTree() + header-navigation-menu (ScreenLayout)

import { fetchNavigationTree, navigateProgramLink } from '@common/screen';

const tree = await fetchNavigationTree();
// tree.masters / groups / subGroups / links / linksBySubGroup`;

const vueUsageFunctional = `import { defineScreenBean } from '@common/screen';
import Screen from './index.vue';

const bean = defineScreenBean({
    path: 'ffr/003/a',
    title: 'FFR003 A',
    init() {},
    mount() {},
    destroy() {},
});

void bean.mount(Screen);`;

const vueUsageModal = `// ffr/001/b — registerOnly 副画面（ScreenModal 推奨）
import { Bean, ScreenModal } from '@common/screen';
import { ref } from 'vue';

export type Ffr001BDialogParams = { name?: string };
export type Ffr001BDialogResult = { amount: number | null };

@Bean({
  screenId: 'FFR001_B',
  path: 'ffr/001/b',
  layout: { screenTitle: 'FFR 001 — B' },
  registerOnly: true,
})
export class Ffr001B extends ScreenModal<Ffr001BDialogParams, Ffr001BDialogResult> {
  readonly amount = ref<number | null>(null);
  closeDialog(): void { this.closeWith({ amount: this.amount.value }); }
  cancelDialog(): void { this.cancelModal(); }
}

${NTS_MODAL_IMPERATIVE_USAGE}`;

const autoSteps = [
    'discover-screen-modules → *.vm.ts をエントリにバンドル',
    'index.vue: getModel + グローバルタグ（screen-component-registry）',
    'init() → createApp → mount() → destroy() on teardown',
];

const fileStructure = `view/ffr/001/a/
  index.vue          ← template + getModel('FFR001_A')
  ffr001.a.vm.ts     ← @Bean ScreenModel（メインエントリ）
  ffr001.a.style.css`;

const resultRows = computed(() => [
    {label: 'registeredBeans', value: String(registryRows.value.length)},
    {label: 'pattern', value: '@Bean | defineScreenBean'},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsageIndex">
        <template #demo>
            <div class="catalog-ts-api-gallery screen-bean-page">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màn hình cần gì</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p>
                            Bean chỉ mang <strong>định danh + shell</strong>.
                            Tên công ty và người dùng lấy từ session đăng nhập — không cấu hình theo từng màn.
                        </p>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Mục</th>
                                <th>Vị trí</th>
                                <th>Ghi chú</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in screenNeedsRows" :key="row.item">
                                <td><code>{{ row.item }}</code></td>
                                <td>{{ row.where }}</td>
                                <td>{{ row.note }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">TS = logic · Vue = template</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Logic nằm trong <strong><code>*.vm.ts</code></strong> (<code>@Bean</code> +
                            <code>ScreenModel</code>).
                            <code>index.vue</code> dùng <code>getModel(screenId)</code> + tag kebab global
                            (<code>nts-form-label</code>, <code>app-page-layout</code>, …) — build tự inject import.
                            Màn hub / catalog gọi <code>vm.setupView()</code> cho provide/inject.
                        </p>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>File</th>
                                <th>Vai trò</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in fileRoleRows" :key="row.file">
                                <td><code>{{ row.file }}</code></td>
                                <td>{{ row.role }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">ScreenModel (*.vm.ts) + index.vue</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <pre class="catalog-code-block">{{ vueUsageVmTs }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Modal–View–ViewModel</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Lớp</th>
                                <th>File</th>
                                <th>Vai trò</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Bean</td>
                                <td><code>*.vm.ts</code></td>
                                <td><code>@Bean</code> + <code>ScreenModel</code> (entry)</td>
                            </tr>
                            <tr>
                                <td>Logic</td>
                                <td><code>*.vm.ts</code> (ScreenModel)</td>
                                <td>Rule nghiệp vụ, API, thân lifecycle</td>
                            </tr>
                            <tr>
                                <td>View</td>
                                <td><code>index.vue</code> + <code>*.vm.ts</code></td>
                                <td>Binding trong TS · markup trong Vue</td>
                            </tr>
                            <tr>
                                <td>Modal</td>
                                <td><code>ntsModal('ffr/001/b')</code></td>
                                <td>Màn phụ; bean <code>registerOnly</code></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Các phase lifecycle</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Phase</th>
                                <th>Thời điểm</th>
                                <th>Dùng khi</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in lifecycleRows" :key="row.phase">
                                <td><code>{{ row.phase }}()</code></td>
                                <td>{{ row.timing }}</td>
                                <td>{{ row.use }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bean registry (trực tiếp)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            <code>listScreenBeans()</code> trả về mọi bean đã đăng ký trong phiên trang này
                            (gồm cả sample catalog bên dưới).
                        </p>
                        <table v-if="registryRows.length" class="catalog-table">
                            <thead>
                            <tr>
                                <th>path</th>
                                <th>name</th>
                                <th>title</th>
                                <th>registerOnly</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="bean in registryRows" :key="bean.path">
                                <td><code>{{ bean.path }}</code></td>
                                <td>{{ bean.name }}</td>
                                <td>{{ bean.options.title ?? '—' }}</td>
                                <td>{{ bean.options.registerOnly ? 'yes' : 'no' }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <p v-else class="catalog-muted">Chưa có bean nào được đăng ký.</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">@Bean options</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Tùy chọn</th>
                                <th>Kiểu</th>
                                <th>Bắt buộc</th>
                                <th>Mô tả</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in beanOptionRows" :key="row.name">
                                <td><code>{{ row.name }}</code></td>
                                <td><code>{{ row.type }}</code></td>
                                <td>{{ row.required }}</td>
                                <td>{{ row.desc }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tự bootstrap (*.vm.ts)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Trong <code>*.vm.ts</code>, thêm <code>@Bean</code> ở cuối file (cùng file với ScreenModel).
                            Framework tự động:
                        </p>
                        <ol class="catalog-list">
                            <li v-for="step in autoSteps" :key="step">{{ step }}</li>
                        </ol>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">index.vue — getModel + global tags</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <pre class="catalog-code-block">{{ vueUsageIndex }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Pattern B — defineScreenBean (functional)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Không cần decorator / <code>experimentalDecorators</code>.
                            Cùng registry và lifecycle wiring.
                        </p>
                        <pre class="catalog-code-block">{{ vueUsageFunctional }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màn phụ modal (1 folder = 1 @Bean)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Màn cha gọi <code>ntsModal('ffr/001/b')</code>. Màn phụ
                            <code>ffr/001/b/ffr001.b.vm.ts</code> có <code>@Bean</code> riêng — <strong>không</strong>
                            khai báo bean thứ hai trên <code>*.vm.ts</code> của màn cha.
                            Lifecycle đăng ký khi <code>b</code> được load động.
                        </p>
                        <pre class="catalog-code-block">{{ vueUsageModal }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Scaffold màn hình mới</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <pre class="catalog-code-block">{{ scaffoldCmd }}</pre>
                        <h4>File được tạo</h4>
                        <pre class="catalog-code-block">{{ fileStructure }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Public API</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Export</th>
                                <th>Mục đích</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td><code>Bean</code></td>
                                <td>Class decorator — gắn metadata path / layout</td>
                            </tr>
                            <tr>
                                <td><code>defineScreenBean</code></td>
                                <td>Factory bean kiểu functional (hiện đại)</td>
                            </tr>
                            <tr>
                                <td><code>autoBootstrapBean</code></td>
                                <td>Khởi động thủ công (mặc định: tự động trong *.vm.ts)</td>
                            </tr>
                            <tr>
                                <td><code>ScreenModel</code></td>
                                <td>Base abstract — override init / mount / destroy</td>
                            </tr>
                            <tr>
                                <td><code>listScreenBeans</code></td>
                                <td>Liệt kê bean đã đăng ký</td>
                            </tr>
                            <tr>
                                <td><code>getScreenBean(path)</code></td>
                                <td>Tra bean theo screen path</td>
                            </tr>
                            <tr>
                                <td><code>fetchNavigationTree()</code></td>
                                <td>Load mega menu header từ GET navigation/tree</td>
                            </tr>
                            <tr>
                                <td><code>header-navigation-menu</code></td>
                                <td>Header ScreenLayout — popup master / group / subGroup</td>
                            </tr>
                            <tr>
                                <td><code>ProgramsManager</code></td>
                                <td>Java — đăng ký program trong ProgramSubGroup</td>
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
            <b>tsconfig:</b> class <code>@Bean</code> cần
            <code>experimentalDecorators: true</code> (đã bật trong screen tsconfig).<br/>
            <b>Quy tắc TS / Vue:</b> ScreenModel trong <code>*.vm.ts</code> — <code>index.vue</code> dùng
            <code>getModel</code> + tag global (build tự import).<br/>
            <b>Không đặt companyName trong Bean:</b> header session do platform điền, không cấu hình theo màn.<br/>
            <b>1 folder = 1 @Bean:</b> màn cha và màn phụ mỗi nơi một class trong folder riêng.<br/>
            <b>Modal:</b> <code>ntsModal('ffr/001/b')</code> load <code>b/*.vm.ts</code> — không thêm bean trên màn cha.<br/>
            <b>MVVM API chi tiết:</b> Get Start → <strong>MVVM Dev Guide</strong>.
        </template>
    </CatalogPageLayout>
</template>

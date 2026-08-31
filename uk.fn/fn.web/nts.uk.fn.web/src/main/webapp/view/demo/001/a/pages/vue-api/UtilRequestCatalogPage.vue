<script lang="ts" setup>
/** sample/utilities/requestulitility/request.xhtml — navigation + REST + program routing */
import {computed, onMounted, ref} from 'vue';
import {
    ajaxPost,
    buildWebApiUrl,
    clearTransferData,
    navigateTo,
    navigateToApp,
    readTransferData,
    resolvePath,
    STORAGE_KEY_TRANSFER_DATA,
    useAjax,
    useNavigate,
} from 'nts.uk.vue.web';
import {
    catalogProgramRows,
    catalogScreenUrl,
} from '@view/demo/001/a/catalog/shared/catalog-routing';
import {
    navigateToProgramId,
    navigateToProgramPath,
    listAllScreenRoutes,
    viewScreenUrlForProgramId,
    viewScreenUrlForScreenId,
} from '@common/screen';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilRequestCatalogPage'});

type NavTree = { links?: { id: string; label: string; path?: string }[] };

const pathInput = ref('view/demo/001/a');
const programIdInput = ref('DEMO001A');
const payloadJson = ref('{"orderId":"A-001","mode":"edit"}');
const targetWebApp = ref<'fn' | 'at'>('fn');
const crossAppPath = ref('view/at/sample');
const log = ref('—');

const transfer = ref<Record<string, unknown> | null>(null);
const ajaxSnippet = useAjax<NavTree>();
const navHelper = useNavigate<{ orderId?: string; mode?: string }>();

onMounted(() => {
    refreshTransfer();
    navHelper.consumeTransferData();
});

const refreshTransfer = (): void => {
    transfer.value = readTransferData<Record<string, unknown>>();
};

const resolvedPath = computed(() => resolvePath(pathInput.value));
const apiUrl = computed(() => buildWebApiUrl('navigation/tree'));
const programUrl = computed(() => {
    try {
        return viewScreenUrlForProgramId(programIdInput.value);
    } catch {
        return '(unknown programId — thêm vào ProgramsManager.java rồi uk sync)';
    }
});

const programRows = computed(() => catalogProgramRows());

const resultRows = computed(() => [
    {label: 'resolvePath', value: resolvedPath.value},
    {label: 'buildWebApiUrl', value: apiUrl.value},
    {label: 'viewScreenUrlForProgramId', value: programUrl.value},
    {
        label: 'readTransferData',
        value: transfer.value ? JSON.stringify(transfer.value) : '(none)',
    },
    {
        label: 'useNavigate.transferData',
        value: navHelper.transferData.value ? JSON.stringify(navHelper.transferData.value) : '(none)',
    },
    {
        label: 'ajaxPost links',
        value: ajaxSnippet.data.value?.links?.length != null ? String(ajaxSnippet.data.value.links.length) : '—',
    },
    {label: 'log', value: log.value},
]);

const runResolve = (): void => {
    log.value = `resolvePath('${pathInput.value}') → ${resolvedPath.value}`;
};

const runBuildApiUrl = (): void => {
    log.value = `buildWebApiUrl('navigation/tree') → ${apiUrl.value}`;
};

const runAjaxPost = async (): Promise<void> => {
    log.value = 'ajaxPost navigation/tree …';
    try {
        const res = await ajaxPost<NavTree>('navigation/tree');
        log.value = `ajaxPost OK — ${res.links?.length ?? 0} link(s)`;
    } catch (e) {
        log.value = `ajaxPost (BE chưa chạy?): ${String(e)}`;
    }
};

const runUseAjax = async (): Promise<void> => {
    log.value = 'useAjax.post …';
    try {
        await ajaxSnippet.post('navigation/tree');
        log.value = `useAjax OK — ${ajaxSnippet.data.value?.links?.length ?? 0} link(s)`;
    } catch (e) {
        log.value = `useAjax: ${String(e)}`;
    }
};

const runNavigate = (): void => {
    try {
        const data = JSON.parse(payloadJson.value) as Record<string, unknown>;
        data.sentAt = Date.now();
        navigateTo(`${window.location.pathname}?nav=util-request`, data);
    } catch {
        log.value = 'payload JSON không hợp lệ';
    }
};

const runNewTab = (): void => {
    sessionStorage.setItem(
        STORAGE_KEY_TRANSFER_DATA,
        JSON.stringify({utilDemo: 'new-tab', at: Date.now()}),
    );
    window.open(`${window.location.pathname}?nav=util-request`, '_blank');
    log.value = 'Đã mở tab mới — readTransferData() trên tab đó';
};

const runClearTransfer = (): void => {
    clearTransferData();
    navHelper.clearTransfer();
    refreshTransfer();
    log.value = 'clearTransferData()';
};

const runProgramUrl = (): void => {
    log.value = `viewScreenUrlForProgramId('${programIdInput.value}') → ${programUrl.value}`;
};

const runProgramNavigate = (): void => {
    log.value = `navigateToProgramId('${programIdInput.value}') — full reload`;
    navigateToProgramId(programIdInput.value);
};

const runProgramPathNavigate = (): void => {
    const entry = listAllScreenRoutes().find((e) => e.programId === programIdInput.value);
    if (!entry?.programPath) {
        log.value = 'Không có programPath trong routing catalog';
        return;
    }
    log.value = `navigateToProgramPath('${entry.programPath}')`;
    navigateToProgramPath(entry.programPath);
};

const runScreenIdUrl = (): void => {
    log.value = `viewScreenUrlForScreenId('DEMO001_A') → ${catalogScreenUrl('DEMO001_A')}`;
};

const runCrossApp = (): void => {
    log.value = `navigateToApp('${targetWebApp.value}', '${crossAppPath.value}') — demo only`;
    navigateToApp(targetWebApp.value, crossAppPath.value, {from: 'catalog'});
};

const vueUsage = `// ── REST (POST) ──
import { ajaxPost, useAjax, buildWebApiUrl } from 'nts.uk.vue.web';

const tree = await ajaxPost<{ links: unknown[] }>('navigation/tree');
const url = buildWebApiUrl('employee/find'); // /{webApp}/webapi/...

const { loading, data, post } = useAjax<MyDto>();
await post('hr/setting/get', { companyId: '001' });

// ── Chuyển màn + transfer ──
import { navigateTo, readTransferData, clearTransferData, useNavigate } from 'nts.uk.vue.web';

navigateTo('view/ffr/001/a', { orderId: 'A001' });

onMounted(() => {
  const payload = readTransferData<{ orderId: string }>();
  if (payload) clearTransferData();
});

const nav = useNavigate<{ orderId: string }>();
onMounted(() => nav.consumeTransferData());

// ── Program routing (Java SSOT — ProgramsManager.java) ──
import {
  viewScreenUrlForProgramId,
  navigateToProgramId,
  navigateToProgramPath,
  listAllScreenRoutes,
} from '@common/screen';

const href = viewScreenUrlForProgramId('DEMO001A');
navigateToProgramId('FFR001A');
const program = listAllScreenRoutes().find((e) => e.programId === 'DEMO001A');
navigateToProgramPath(program!.programPath!);

// ── WebApp khác ──
import { navigateToApp } from 'nts.uk.vue.web';
navigateToApp('at', 'view/hbm/001/a', { refId: 'x' });`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                <strong>Request</strong> gồm 3 nhóm: (1) gọi REST <code>webapi/</code>,
                (2) chuyển màn + truyền object qua <code>sessionStorage</code>,
                (3) routing theo <code>ProgramsManager.java</code> (sync bởi <code>uk sync</code>).
                Màn SPA đã load <code>common.bundle</code> có thể dùng thêm
                <code>navigateToViewPath</code> (soft navigation) — xem MVVM Dev Guide.
            </p>

            <table class="catalog-table catalog-request-matrix">
                <thead>
                <tr>
                    <th>Mục đích</th>
                    <th>API khuyến nghị</th>
                    <th>Ghi chú</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>Gọi BE lấy/lưu dữ liệu</td>
                    <td><code>ajaxPost</code> / <code>useAjax</code></td>
                    <td>Path không có prefix <code>webapi/</code> — framework tự thêm</td>
                </tr>
                <tr>
                    <td>Link tới màn theo Program ID</td>
                    <td><code>viewScreenUrlForProgramId</code></td>
                    <td>SSOT: <code>ProgramsManager.java</code></td>
                </tr>
                <tr>
                    <td>Chuyển màn + object</td>
                    <td><code>navigateTo</code> + <code>readTransferData</code></td>
                    <td>Full page reload (legacy UK)</td>
                </tr>
                <tr>
                    <td>Menu mega header</td>
                    <td><code>fetchNavigationTree</code> + <code>navigateProgramLink</code></td>
                    <td>BE trả <code>navigation/tree</code></td>
                </tr>
                </tbody>
            </table>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">REST — ajaxPost / useAjax</h3>
                        <span class="catalog-ts-api-card__desc">POST tới BE (demo: navigation/tree)</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <code class="catalog-ts-api-code">{{ apiUrl }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="runAjaxPost">
                                ajaxPost('navigation/tree')
                            </button>
                            <button
                                :disabled="ajaxSnippet.loading.value"
                                class="demo-btn"
                                type="button"
                                @click="runUseAjax"
                            >
                                useAjax().post ({{ ajaxSnippet.loading.value ? '…' : 'retry' }})
                            </button>
                            <button class="demo-btn" type="button" @click="runBuildApiUrl">
                                buildWebApiUrl
                            </button>
                        </div>
                        <p class="catalog-ts-api-card__hint">
                            Trong VM: <code>await ajaxPost('hr/xxx/save', body)</code>.
                            Lỗi validation BE → dialog lỗi UK.
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Registry program (Java)</h3>
                        <span class="catalog-ts-api-card__desc">@generated từ ProgramsManager</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>programId</th>
                                <th>pPath</th>
                                <th>view path</th>
                                <th>screenId</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in programRows" :key="row.programId">
                                <td><code>{{ row.programId }}</code></td>
                                <td><code>{{ row.programPath }}</code></td>
                                <td><code>{{ row.path }}</code></td>
                                <td><code>{{ row.screenId }}</code></td>
                            </tr>
                            </tbody>
                        </table>
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="programId"/>
                            <nts-text-editor v-model="programIdInput" :constraint="{ max: 20 }"/>
                        </div>
                        <code class="catalog-ts-api-code">URL: {{ programUrl }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runProgramUrl">
                                viewScreenUrlForProgramId
                            </button>
                            <button class="demo-btn proceed" type="button" @click="runProgramNavigate">
                                navigateToProgramId
                            </button>
                            <button class="demo-btn" type="button" @click="runProgramPathNavigate">
                                navigateToProgramPath
                            </button>
                            <button class="demo-btn" type="button" @click="runScreenIdUrl">
                                viewScreenUrlForScreenId
                            </button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">resolvePath</h3>
                        <span class="catalog-ts-api-card__desc">Path tương đối → URL tuyệt đối</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Đường dẫn tương đối"/>
                            <nts-text-editor v-model="pathInput" :constraint="{ max: 80 }"/>
                        </div>
                        <code class="catalog-ts-api-code">{{ resolvedPath }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runResolve">Run resolvePath</button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Truyền dữ liệu — navigateTo</h3>
                        <span class="catalog-ts-api-card__desc">sessionStorage key below</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <code class="catalog-ts-api-code">{{ STORAGE_KEY_TRANSFER_DATA }}</code>
                        <code class="catalog-ts-api-code">
                            readTransferData(): {{ transfer ? JSON.stringify(transfer) : '(none)' }}
                        </code>
                        <code class="catalog-ts-api-code">
                            useNavigate:
                            {{ navHelper.transferData.value ? JSON.stringify(navHelper.transferData.value) : '(none)' }}
                        </code>
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Payload JSON"/>
                            <nts-text-editor v-model="payloadJson" :constraint="{ max: 200 }"/>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="runNavigate">
                                navigateTo (same tab)
                            </button>
                            <button class="demo-btn" type="button" @click="runNewTab">Tab mới + transfer</button>
                            <button class="demo-btn" type="button" @click="refreshTransfer">Reload read</button>
                            <button class="demo-btn" type="button" @click="runClearTransfer">clearTransferData</button>
                        </div>
                        <p class="catalog-ts-api-card__hint">
                            Màn đích: <code>onMounted</code> → <code>readTransferData&lt;T&gt;()</code>,
                            xong gọi <code>clearTransferData()</code>.
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cross WebApp — navigateToApp</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-options-grid">
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">webAppId</span>
                                <select v-model="targetWebApp" class="demo-input">
                                    <option value="fn">fn</option>
                                    <option value="at">at</option>
                                </select>
                            </label>
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">path</span>
                                <input v-model="crossAppPath" class="demo-input" type="text"/>
                            </label>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runCrossApp">
                                navigateToApp (demo)
                            </button>
                        </div>
                        <p class="catalog-ts-api-card__hint">
                            Chuyển sang WebApp khác (vd. <code>nts.uk.at.web</code>).
                        </p>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <p class="catalog-ts-api-card__hint">
                Chọn <code>programId</code> trong bảng registry hoặc sửa payload JSON ở — demo.
            </p>
        </template>

        <template #note>
            <b>Thêm program mới:</b>
            <code>ProgramIdConsts</code> + <code>ProgramsManager.java</code>,
            <code>@Bean</code> khớp <code>pPath</code>, <code>npm run uk -- sync</code>.
            <br/>
            <b>Anti-pattern:</b> hardcode <code>/nts.uk.fn.web/view/...</code> —
            dùng <code>viewScreenUrlForProgramId</code> hoặc <code>resolvePath</code>.
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.catalog-request-matrix {
    margin-bottom: 1rem;
}

.catalog-request-matrix th:first-child,
.catalog-request-matrix td:first-child {
    white-space: nowrap;
}
</style>

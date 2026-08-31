<script lang="ts" setup>
/** Financial content layouts — simple pick guide (@common/screen) */
import {computed, ref} from 'vue';
import {FINANCIAL_LAYOUT_GUIDE} from '@common/screen';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import CatalogCodeBlock from '@view/demo/001/a/catalog/shared/CatalogCodeBlock.vue';
import {
    DIALOG_MODAL_COMPARE,
    FIN_LAYOUT_MODAL_WIRING_USAGE,
    MODAL_BEHAVIOR_NOTES,
    NTS_MODAL_BASIC_USAGE,
} from '@view/demo/001/a/catalog/shared/catalog-modal-usage';

defineOptions({name: 'LayoutPatternsCatalogPage'});

/** Một section = một màn demo/001/{screenId} — không render cả gallery */
const props = defineProps<{
    section?: string;
}>();

const showSection = (id: string): boolean => !props.section || props.section === id;

const selectedAccount = ref('ACC-1001');
const formAccountName = ref('Tài khoản vận hành');
const formGlCode = ref('1100-01');
const inquiryAccountNo = ref('1100-01');
const inquiryFromDate = ref('2026/06/01');
const inquiryToDate = ref('2026/06/08');
const detailTab = ref<'overview' | 'transactions' | 'limits'>('overview');

const accounts = [
    {id: 'ACC-1001', code: '1100-01', name: 'Tài khoản vận hành', balance: '¥12,480,000'},
    {id: 'ACC-1002', code: '2100-05', name: 'Phải trả thương mại', balance: '¥3,205,000'},
    {id: 'ACC-1003', code: '4100-02', name: 'Thu nhập phí', balance: '¥890,500'},
];

const activeAccount = computed(
    () => accounts.find((a) => a.id === selectedAccount.value) ?? accounts[0],
);

const breadcrumbs = [
    {label: 'Tài chính', href: '#'},
    {label: 'Thanh toán', href: '#'},
    {label: 'Phê duyệt'},
];

const layoutGuideVi: Record<string, { when: string; example: string }> = {
    screen: {
        when: 'Mọi màn nghiệp vụ — header, function bar, nội dung cuộn',
        example: '@Bean({ path, title }) + mountBean(Class, Index)',
    },
    page: {
        when: 'Mặc định — tiêu đề + một form hoặc grid (tra cứu, nhập đơn giản)',
        example: 'Tra cứu số dư tài khoản, bảo trì tham số',
    },
    workspace: {
        when: 'Menu module trái + panel làm việc chính (catalog, hub cài đặt)',
        example: 'Catalog component, bảo trì nhiều section',
    },
    'list-detail': {
        when: 'Chọn dòng bên trái, xem chi tiết bên phải',
        example: 'Danh sách khách hàng → chi tiết tài khoản',
    },
    entry: {
        when: 'Form đăng ký / sửa có help ngắn + thanh Lưu',
        example: 'Đăng ký tài khoản GL, master chi nhánh',
    },
    work: {
        when: 'Breadcrumb + action màn hình + grid hoặc panel bên dưới',
        example: 'Phê duyệt thanh toán, rà soát chứng từ',
    },
    inquiry: {
        when: 'Tiêu chí tìm kiếm trên (thu gọn) + grid kết quả bên dưới',
        example: 'Lịch sử giao dịch, tra cứu tài khoản, audit log',
    },
    'tabbed-detail': {
        when: 'Một bản ghi nhiều section — chuyển bằng tab',
        example: 'Tài khoản → tổng quan / giao dịch / hạn mức',
    },
    summary: {
        when: 'Trang chủ hoặc landing module — tile KPI dạng lưới',
        example: 'Dashboard treasury, tổng hợp ngày chi nhánh',
    },
    report: {
        when: 'Toolbar in/xuất + vùng xem trước full-width',
        example: 'Sao kê ngân hàng, trial balance GL, in chứng từ',
    },
    approval: {
        when: 'Badge trạng thái + meta chứng từ + action + tài liệu + lịch sử duyệt',
        example: 'Phê duyệt thanh toán, ký chứng từ sổ nhật ký',
    },
    compare: {
        when: 'Hai pane cạnh nhau để đối chiếu hoặc khớp số',
        example: 'Đối chiếu ngân hàng, GL vs sổ phụ',
    },
    'metric-strip': {
        when: 'Dải KPI trên grid hoặc panel — tổng hợp ngày gọn',
        example: 'Vị thế treasury trên hàng đợi thanh toán',
    },
};

const layoutTableRows = computed(() =>
    FINANCIAL_LAYOUT_GUIDE.map((row) => ({
        ...row,
        when: layoutGuideVi[row.id]?.when ?? row.when,
        example: layoutGuideVi[row.id]?.example ?? row.example,
    })),
);

const vueUsage = `<!-- 1. Screen shell (every screen) -->
mountScreen(MyScreen, { layout: { screenTitle: '...' } });

<!-- 2. Default content — title + form or grid -->
<app-page-layout title="Account inquiry">
  <nts-t-grid ... />
</app-page-layout>

<!-- 3. List + detail (inquiry) -->
<app-master-detail-layout :master-width="280">
  <template #master-header>Accounts</template>
  <template #master><!-- ul.app-master-detail__list + button.app-master-detail__list-btn --></template>
  <!-- detail -->
</app-master-detail-layout>`;

const resultRows = computed(() => [
    {label: 'selectedAccount', value: selectedAccount.value},
    {label: 'defaultLayout', value: 'app-page-layout'},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery catalog-fin-layout">
                <section v-if="showSection('layout-patterns')" id="layout-patterns"
                         class="catalog-layout-pick uk-app-panel">
                    <h3 class="catalog-ts-api-card__title">Cách chọn layout</h3>
                    <p class="catalog-i18n-card__desc">
                        Màn tài chính dùng <strong>shell cố định</strong> bên ngoài và
                        <strong>layout nội dung đơn giản</strong> bên trong. Bắt đầu với
                        <code>app-page-layout</code> trừ khi cần menu bên hoặc list+detail.
                    </p>
                    <pre class="catalog-code-block">ScreenLayout (header + toolbar + contents)
  └─ app-page-layout            ← default (simple inquiry / one grid)
  └─ app-workspace-layout       ← left menu + work area
  └─ app-inquiry-layout         ← criteria + results grid
  └─ app-master-detail-layout   ← list left, detail right
  └─ app-tabbed-detail-layout   ← record header + tabs
  └─ app-dashboard-layout       ← KPI summary tiles
  └─ app-report-layout          ← print toolbar + preview
  └─ app-approval-layout        ← status + voucher + history
  └─ app-compare-layout         ← reconciliation panes
  └─ app-metric-strip-layout    ← KPI strip + body
  └─ app-form-layout            ← master entry + Save bar
  └─ app-toolbar-layout         ← breadcrumb + actions + grid</pre>

                    <table class="catalog-table">
                        <thead>
                        <tr>
                            <th>Layout</th>
                            <th>Dùng khi</th>
                            <th>Ví dụ</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in layoutTableRows" :key="row.id">
                            <td>
                                <code>{{ row.tag }}</code>
                                <span v-if="row.primary" class="catalog-nav-badge">mặc định</span>
                            </td>
                            <td>{{ row.when }}</td>
                            <td>{{ row.example }}</td>
                        </tr>
                        </tbody>
                    </table>
                </section>

                <section v-if="showSection('layout-patterns')" id="layout-modal-guide"
                         class="catalog-layout-pick uk-app-panel">
                    <h3 class="catalog-ts-api-card__title">Modal xem trước lớn</h3>
                    <p class="catalog-i18n-card__desc">
                        Mục layout tài chính trên sidebar mở <strong>modal chặn tương tác</strong>
                        (<code>nts-modal</code>). Khi mở, <code>#app</code> được đặt
                        <code>inert</code> — không bấm sidebar hay nội dung chính cho đến khi
                        <strong>Đóng</strong>.
                    </p>
                    <CatalogCodeBlock :code="NTS_MODAL_BASIC_USAGE" label="nts-modal" lang="vue"/>
                    <CatalogCodeBlock
                        :code="FIN_LAYOUT_MODAL_WIRING_USAGE"
                        label="Catalog wiring (index + VM)"
                        lang="vue"
                    />
                    <CatalogCodeBlock :code="DIALOG_MODAL_COMPARE" label="nts-dialog vs nts-modal" lang="text"/>
                    <pre class="catalog-code-block">{{ MODAL_BEHAVIOR_NOTES }}</pre>
                </section>

                <article v-if="showSection('layout-inquiry')" id="layout-inquiry"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tra cứu</h3>
                        <span class="catalog-i18n-card__desc">Tìm giao dịch / tài khoản</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-inquiry-layout criteria-title="Tiêu chí tìm kiếm">
                            <template #criteria-actions>
                                <button class="demo-btn" type="button">Tìm kiếm</button>
                                <button class="demo-btn" type="button">Xóa</button>
                            </template>
                            <template #criteria>
                                <div class="app-inquiry-layout__criteria-grid">
                                    <div>
                                        <nts-form-label text="Số tài khoản"/>
                                        <nts-text-editor v-model="inquiryAccountNo"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="Từ ngày"/>
                                        <nts-text-editor v-model="inquiryFromDate"/>
                                    </div>
                                    <div>
                                        <nts-form-label text="Đến ngày"/>
                                        <nts-text-editor v-model="inquiryToDate"/>
                                    </div>
                                </div>
                            </template>
                            <template #results-header>Kết quả (3 dòng)</template>
                            <table class="app-fin-table">
                                <thead>
                                <tr>
                                    <th>Ngày</th>
                                    <th>Diễn giải</th>
                                    <th>Số tiền</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    <td>2026/06/07</td>
                                    <td>Chuyển khoản vào</td>
                                    <td>¥1,200,000</td>
                                </tr>
                                <tr>
                                    <td>2026/06/05</td>
                                    <td>Trừ phí</td>
                                    <td>¥-3,300</td>
                                </tr>
                                <tr>
                                    <td>2026/06/02</td>
                                    <td>Ghi có lương</td>
                                    <td>¥580,000</td>
                                </tr>
                                </tbody>
                            </table>
                        </app-inquiry-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-list-detail')" id="layout-list-detail"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Danh sách + chi tiết</h3>
                        <span class="catalog-i18n-card__desc">Tra cứu khách hàng / tài khoản</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fin-layout__frame">
                        <app-master-detail-layout :master-width="260">
                            <template #master-header>Tài khoản</template>
                            <template #master>
                                <ul class="app-master-detail__list">
                                    <li
                                        v-for="row in accounts"
                                        :key="row.id"
                                        :class="{ 'is-active': row.id === selectedAccount }"
                                    >
                                        <button
                                            class="app-master-detail__list-btn"
                                            type="button"
                                            @click="selectedAccount = row.id"
                                        >
                                            <strong>{{ row.code }}</strong>
                                            <span>{{ row.name }}</span>
                                        </button>
                                    </li>
                                </ul>
                            </template>
                            <template #detail-header>{{ activeAccount.name }}</template>
                            <section class="app-master-detail__detail-prose">
                                <div class="app-fin-meta-row">
                                    <div class="app-fin-meta-item">
                                        <span class="app-fin-meta-item__label">Mã GL</span>
                                        <span class="app-fin-meta-item__value">{{ activeAccount.code }}</span>
                                    </div>
                                    <div class="app-fin-meta-item">
                                        <span class="app-fin-meta-item__label">Số dư</span>
                                        <span class="app-fin-meta-item__value app-fin-amount is-credit">
                                            {{ activeAccount.balance }}
                                        </span>
                                    </div>
                                </div>
                            </section>
                        </app-master-detail-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-form')" id="layout-form"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nhập master</h3>
                        <span class="catalog-i18n-card__desc">Đăng ký tài khoản GL / chi nhánh</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-form-layout :aside-width="200">
                            <template #aside>
                                <p>Ghi chú chính sách ngắn. Giữ help text gọn — người vận hành đọc form trước.</p>
                            </template>
                            <nts-form-label text="Tên tài khoản"/>
                            <nts-text-editor v-model="formAccountName"/>
                            <nts-form-label text="Mã GL"/>
                            <nts-text-editor v-model="formGlCode"/>
                            <template #actions>
                                <button class="demo-btn" type="button">Đăng ký</button>
                                <button class="demo-btn" type="button">Hủy</button>
                            </template>
                        </app-form-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-tabbed-detail')" id="layout-tabbed-detail"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chi tiết theo tab</h3>
                        <span class="catalog-i18n-card__desc">Các section của bản ghi tài khoản</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fin-layout__frame">
                        <app-tabbed-detail-layout
                            :subtitle="`GL ${activeAccount.code} · Số dư ${activeAccount.balance}`"
                            :title="activeAccount.name"
                        >
                            <template #tabs>
                                <button
                                    :class="{ 'is-active': detailTab === 'overview' }"
                                    class="app-tabbed-detail__tab"
                                    type="button"
                                    @click="detailTab = 'overview'"
                                >
                                    Tổng quan
                                </button>
                                <button
                                    :class="{ 'is-active': detailTab === 'transactions' }"
                                    class="app-tabbed-detail__tab"
                                    type="button"
                                    @click="detailTab = 'transactions'"
                                >
                                    Giao dịch
                                </button>
                                <button
                                    :class="{ 'is-active': detailTab === 'limits' }"
                                    class="app-tabbed-detail__tab"
                                    type="button"
                                    @click="detailTab = 'limits'"
                                >
                                    Hạn mức
                                </button>
                            </template>
                            <section v-if="detailTab === 'overview'" class="app-tabbed-detail__panel">
                                <p><strong>Trạng thái:</strong> Hoạt động</p>
                                <p><strong>Chi nhánh:</strong> Tokyo HQ</p>
                            </section>
                            <section v-else-if="detailTab === 'transactions'" class="app-tabbed-detail__panel">
                                <p>5 giao dịch gần nhất — dùng layout tra cứu để tìm đầy đủ.</p>
                            </section>
                            <section v-else class="app-tabbed-detail__panel">
                                <p><strong>Hạn mức ngày:</strong> ¥50,000,000</p>
                                <p><strong>Đã dùng hôm nay:</strong> ¥12,480,000</p>
                            </section>
                        </app-tabbed-detail-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-summary')" id="layout-summary"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bảng tổng hợp</h3>
                        <span class="catalog-i18n-card__desc">KPI treasury / chi nhánh theo ngày</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-dashboard-layout :columns="3" :gap="10">
                            <app-dashboard-tile title="Vị thế tiền mặt">
                                <strong class="app-dashboard__cell-value">¥842M</strong>
                                <span class="app-dashboard__cell-delta">+2.1% so với hôm qua</span>
                            </app-dashboard-tile>
                            <app-dashboard-tile title="Chờ phê duyệt">
                                <strong class="app-dashboard__cell-value">14</strong>
                                <span class="app-dashboard__cell-delta">3 khẩn</span>
                            </app-dashboard-tile>
                            <app-dashboard-tile title="Rủi ro FX">
                                <strong class="app-dashboard__cell-value">USD 12.4M</strong>
                                <span class="app-dashboard__cell-delta">Trong hạn mức</span>
                            </app-dashboard-tile>
                        </app-dashboard-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-report')" id="layout-report"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Xem báo cáo</h3>
                        <span class="catalog-i18n-card__desc">In sao kê / sổ cái</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-report-layout subtitle="Kỳ: 2026/06/01 – 2026/06/08" title="Sao kê tài khoản">
                            <template #toolbar>
                                <button class="demo-btn" type="button">In</button>
                                <button class="demo-btn" type="button">Xuất PDF</button>
                                <button class="demo-btn" type="button">Xuất CSV</button>
                            </template>
                            <article class="app-report-layout__sheet">
                                <h4>Tài khoản vận hành (1100-01)</h4>
                                <p>Số dư đầu kỳ: ¥11,703,300</p>
                                <p>Số dư cuối kỳ: ¥12,480,000</p>
                                <p class="app-report-layout__note">Vùng xem trước — đặt iframe PDF hoặc HTML in tại
                                    đây.</p>
                            </article>
                        </app-report-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-approval')" id="layout-approval"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Phê duyệt</h3>
                        <span class="catalog-i18n-card__desc">Ký thanh toán / chứng từ</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-approval-layout
                            status-label="Chờ phê duyệt"
                            status-tone="pending"
                            subtitle="Gửi bởi bàn Treasury"
                            title="Chuyển khoản #PV-2026-0412"
                        >
                            <template #meta>
                                <div class="app-fin-meta-row">
                                    <div class="app-fin-meta-item">
                                        <span class="app-fin-meta-item__label">Số tiền</span>
                                        <span class="app-fin-meta-item__value app-fin-amount">¥48,500,000</span>
                                    </div>
                                    <div class="app-fin-meta-item">
                                        <span class="app-fin-meta-item__label">Ngày giá trị</span>
                                        <span class="app-fin-meta-item__value">2026/06/09</span>
                                    </div>
                                    <div class="app-fin-meta-item">
                                        <span class="app-fin-meta-item__label">Người thụ hưởng</span>
                                        <span class="app-fin-meta-item__value">ABC Trading Co.</span>
                                    </div>
                                </div>
                            </template>
                            <template #actions>
                                <button class="demo-btn" type="button">Phê duyệt</button>
                                <button class="demo-btn" type="button">Trả lại</button>
                                <button class="demo-btn" type="button">Từ chối</button>
                            </template>
                            <table class="app-fin-table">
                                <thead>
                                <tr>
                                    <th>Tài khoản</th>
                                    <th>Diễn giải</th>
                                    <th>Nợ</th>
                                    <th>Có</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    <td>1100-01</td>
                                    <td>Tài khoản vận hành</td>
                                    <td class="app-fin-table__num app-fin-amount is-debit">¥48,500,000</td>
                                    <td class="app-fin-table__num">—</td>
                                </tr>
                                <tr>
                                    <td>2100-05</td>
                                    <td>Phải trả thương mại</td>
                                    <td class="app-fin-table__num">—</td>
                                    <td class="app-fin-table__num app-fin-amount is-credit">¥48,500,000</td>
                                </tr>
                                </tbody>
                            </table>
                            <template #history-header>Lịch sử phê duyệt</template>
                            <template #history>
                                <ul class="app-approval-layout__timeline">
                                    <li><strong>Đã gửi</strong>Treasury · 2026/06/08 09:12</li>
                                    <li><strong>Đã kiểm</strong>Operations · 2026/06/08 10:05</li>
                                    <li><strong>Chờ quản lý</strong>—</li>
                                </ul>
                            </template>
                        </app-approval-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-compare')" id="layout-compare"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Đối chiếu</h3>
                        <span class="catalog-i18n-card__desc">Đối chiếu ngân hàng</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fin-layout__frame">
                        <app-compare-layout left-title="Sao kê ngân hàng" right-title="Tài khoản tiền GL">
                            <template #left>
                                <table class="app-fin-table">
                                    <thead>
                                    <tr>
                                        <th>Ngày</th>
                                        <th>Tham chiếu</th>
                                        <th>Số tiền</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr class="is-matched">
                                        <td>06/07</td>
                                        <td>WIRE-8821</td>
                                        <td class="app-fin-table__num app-fin-amount is-credit">¥1,200,000</td>
                                    </tr>
                                    <tr class="is-unmatched">
                                        <td>06/06</td>
                                        <td>FEE-0042</td>
                                        <td class="app-fin-table__num app-fin-amount is-debit">¥3,300</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </template>
                            <template #right>
                                <table class="app-fin-table">
                                    <thead>
                                    <tr>
                                        <th>Ngày</th>
                                        <th>Bút toán</th>
                                        <th>Số tiền</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr class="is-matched">
                                        <td>06/07</td>
                                        <td>JV-44102</td>
                                        <td class="app-fin-table__num app-fin-amount is-credit">¥1,200,000</td>
                                    </tr>
                                    <tr class="is-unmatched">
                                        <td>06/05</td>
                                        <td>JV-44088</td>
                                        <td class="app-fin-table__num app-fin-amount is-credit">¥580,000</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </template>
                        </app-compare-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-metric-strip')" id="layout-metric-strip"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Dải chỉ số</h3>
                        <span class="catalog-i18n-card__desc">Hàng KPI trên hàng đợi công việc</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-metric-strip-layout :columns="4">
                            <template #metrics>
                                <app-metric-card delta="+2.1% so với hôm qua" label="Vị thế tiền mặt" tone="up"
                                                 value="¥842M"/>
                                <app-metric-card delta="3 khẩn" label="Thanh toán chờ duyệt" tone="warn" value="14"/>
                                <app-metric-card delta="Trong hạn mức" label="Rủi ro FX" tone="neutral"
                                                 value="USD 12.4M"/>
                                <app-metric-card delta="-1 so với hôm qua" label="Chuyển khoản thất bại" tone="down"
                                                 value="2"/>
                            </template>
                            <table class="app-fin-table">
                                <thead>
                                <tr>
                                    <th>Hàng đợi</th>
                                    <th>Tham chiếu</th>
                                    <th>Số tiền</th>
                                    <th>Trạng thái</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    <td>Thanh toán</td>
                                    <td>PV-2026-0412</td>
                                    <td class="app-fin-table__num app-fin-amount">¥48,500,000</td>
                                    <td><span class="app-fin-status is-pending">Chờ duyệt</span></td>
                                </tr>
                                <tr>
                                    <td>Thanh toán</td>
                                    <td>PV-2026-0410</td>
                                    <td class="app-fin-table__num app-fin-amount">¥12,300,000</td>
                                    <td><span class="app-fin-status is-info">Đang rà soát</span></td>
                                </tr>
                                </tbody>
                            </table>
                        </app-metric-strip-layout>
                    </div>
                </article>

                <article v-if="showSection('layout-work')" id="layout-work"
                         class="catalog-ts-api-card catalog-ts-api-card--layout-preview">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Trang xử lý</h3>
                        <span class="catalog-i18n-card__desc">Phê duyệt thanh toán / chứng từ</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <app-toolbar-layout
                            :breadcrumbs="breadcrumbs"
                            subtitle="Rà soát chuyển khoản chờ duyệt"
                            title="Phê duyệt thanh toán"
                        >
                            <template #toolbar>
                                <button class="demo-btn" type="button">Phê duyệt</button>
                                <button class="demo-btn" type="button">Từ chối</button>
                                <button class="demo-btn" type="button">Xuất</button>
                            </template>
                            <article class="uk-app-panel">
                                <p>Thanh action dưới breadcrumb. Đặt grid hoặc tóm tắt read-only tại đây.</p>
                            </article>
                        </app-toolbar-layout>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>

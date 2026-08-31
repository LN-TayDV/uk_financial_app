# Screen layouts — khung màn hình (screen-runtime)

> Nguồn thật (SSOT): `uk.vue/src/main/webapp/screen-runtime/src/layout/register-screen-layouts.ts`  
> Bảng chọn layout: `.../financial-layout-guide.ts` (`FINANCIAL_LAYOUT_GUIDE` · `FINANCIAL_ARCHETYPE_TREE` · field `archetype` R-fin-L-*).  
> **Archetype:** [13-financial-layout-systems-library.md](./13-financial-layout-systems-library.md) + `Skill(fn-financial-layout)` **trước** khi gắn tag.
>
> **Mọi màn hình mới đều dựng từ đây trước** — chọn 1 shell + 1 content layout, KHÔNG viết CSS layout tay trong `index.vue`.

## Nguyên tắc 2 tầng (bắt buộc đọc trước khi viết `index.vue`)

```
Tầng 1 — shell:    <screen-layout> ...            (mọi màn, luôn có)
Tầng 2 — content:  <app-page-layout> / <app-workspace-layout> / ... bên trong slot
```

`ScreenLayout` bọc **mọi** màn nghiệp vụ (header + function bar + vùng cuộn). Bên trong nó, chọn **đúng 1** content layout theo bảng dưới — không tự dựng div/flex thay thế.

## Bảng chọn layout (từ `financial-layout-guide.ts`, giữ nguyên nội dung gốc)

| Tag | Tier | Dùng khi | Ví dụ | Mặc định |
|---|---|---|---|---|
| `screen-layout` | shell | Mọi màn nghiệp vụ — header, function bar, nội dung cuộn được | `@Bean({ path, title }) + mountBean(Class, Index)` | ✅ luôn dùng |
| `app-page-layout` | content | **Mặc định** — title + 1 form hoặc 1 grid (tra cứu, nhập liệu đơn giản) | Tra số dư tài khoản, bảo trì tham số | ✅ ưu tiên khi không rơi vào case đặc biệt |
| `app-workspace-layout` | shell | Menu trái + vùng làm việc chính | Catalog component, hub cài đặt nhiều mục | — |
| `app-master-detail-layout` | content | Chọn 1 dòng bên trái, xem chi tiết bên phải | Danh sách khách hàng → chi tiết tài khoản | — |
| `app-form-layout` | content | Form đăng ký/sửa + trợ giúp ngắn + thanh Lưu | Đăng ký tài khoản GL, master chi nhánh | — |
| `app-toolbar-layout` | content | Breadcrumb + action bar + grid/panel bên dưới | Duyệt thanh toán, review chứng từ | — |
| `app-inquiry-layout` | content | Điều kiện tìm kiếm (thu gọn được) + grid kết quả | Lịch sử giao dịch, tra cứu tài khoản, audit log | — |
| `app-tabbed-detail-layout` | content | 1 bản ghi, nhiều phần chuyển bằng tab | Tài khoản → tổng quan / giao dịch / hạn mức | — |
| `app-dashboard-layout` | content | Trang chủ/tổng quan module — lưới KPI phẳng | Dashboard treasury, tổng hợp chi nhánh theo ngày | — |
| `app-report-layout` | content | Toolbar in/export gọn + vùng preview full-width | Sao kê ngân hàng, bảng cân đối thử, in chứng từ | — |
| `app-approval-layout` | content | Badge trạng thái + meta + actions + tài liệu (+ lịch sử) | Duyệt thanh toán, ký chứng từ | — |
| `app-compare-layout` | content | 2 pane song song — đối chiếu | Đối chiếu ngân hàng, GL vs sổ chi tiết | — |
| `app-metric-strip-layout` | content | Dải KPI phía trên grid/panel — tổng hợp gọn | Vị thế treasury phía trên hàng đợi thanh toán | dùng cùng `app-metric-card` · prop `density="compact"` (14 R-chrome) · Pulse giữ `default` |

Component phụ trợ (dùng bên trong content layout ở trên, không đứng riêng):
| Tag | Dùng trong | Vai trò |
|---|---|---|
| `app-metric-card` | `app-dashboard-layout`, `app-metric-strip-layout` | 1 ô/thẻ KPI |
| `app-dashboard-tile` | `app-dashboard-layout` | 1 ô lưới dashboard (khác metric-card — tile tự do hơn) |
| `header-navigation-menu` | `app-workspace-layout` hoặc header custom | Menu điều hướng ngang/dọc |

## Áp cho các màn `fn-*` (đã triển khai — xem `.claude/docs/fn-financial-analysis/`)

FE scaffold (2026-07-13) dùng pattern **đơn giản hóa, nhất quán** cho toàn bộ 30 màn thay vì
chọn riêng từng loại layout content — dễ bảo trì hơn khi nhân rộng hàng loạt màn cùng lúc:

| Loại màn | Layout thật đã dùng |
|---|---|
| `fov001/a` Dashboard | `app-dashboard-layout` + `app-metric-strip-layout`/`app-metric-card` (5 đèn) + `app-dashboard-tile` |
| Mọi màn `a` nhiều tab (frp/frs/fst 001–004) | `app-page-layout` (`:max-width="1080"`) bọc `nts-tab-panel` — mỗi tab là 1 `<div v-if="vm.activeTab === '...'">` |
| Mọi màn Setting (`b`/`c`) | `app-page-layout` (`:max-width="720"`) bọc `app-form-layout` — `<section>` nhóm tham số + slot `#actions` nút Lưu |
| Tab dạng danh sách/bảng (Khoản vay & lịch trả nợ, Danh mục phái sinh...) | `nts-grid-list` **bên trong** tab của `nts-tab-panel** — không tách layout riêng |

`app-tabbed-detail-layout` / `app-master-detail-layout` / `app-inquiry-layout` /
`app-compare-layout` / `app-report-layout` **vẫn hợp lệ và có thể nâng cấp sang** khi một màn
cụ thể được làm sâu (Phase 1-2 BA/Coder thật, không còn scaffold) và cần đúng UX của layout đó —
bảng gợi ý ở trên vẫn dùng được lúc đó. Scaffold hiện tại ưu tiên tốc độ + nhất quán.

> **Tra bảng trên trước — nhưng không ép màn vào layout không hợp.** 16 layout ở đây là điểm
> khởi đầu tham khảo, không phải khuôn cứng nhắc. Nếu nội dung nghiệp vụ của 1 màn không khớp
> tự nhiên với bất kỳ layout nào (vd. cần bố cục lai giữa dashboard + form, hoặc 1 kiểu trình
> bày đặc thù cho nhóm màn phân tích tài chính), **cứ nghiên cứu/đề xuất layout mới phù hợp
> hơn** — đừng vặn nội dung cho vừa 1 layout sẵn có chỉ vì nó có sẵn. Layout mới vẫn nên: dùng
> lại các component tầng 2 (`nts-*`) bên trong, và nêu rõ lý do 16 layout hiện có không đáp ứng
> khi trình bày cho user.

## Ví dụ dựng khung màn (mẫu `app-page-layout`)

```vue
<template>
  <screen-layout>
    <app-page-layout title="Tra cứu số dư tài khoản" subtitle="..." :max-width="960">
      <nts-text-editor v-model="accountNo" />
    </app-page-layout>
  </screen-layout>
</template>
```

## Ví dụ `app-workspace-layout` (menu trái + nội dung)

```vue
<app-workspace-layout ref="workspaceRef" :sidebar-width="260">
  <template #sidebar><nav /></template>
  <main-content />
</app-workspace-layout>
```
Expose: `scrollMainTo(id)`, `scrollMainToTop()`, `mainRef`.

## Props chính từng layout (tra nhanh)

| Component | File | Props chính |
|---|---|---|
| `AppPageLayout` | `screen-runtime/src/layout/AppPageLayout.vue` | `title, subtitle, eyebrow, maxWidth (default 960)`, **PROMPT 3:** `layout` (`master-detail`\|`table-chart`\|`form`\|`wizard`\|`table`), `tabs`, `v-model:tab`; slots `#alert` `#actions` `#header` `#footer` + default body |
| `AppWorkspaceLayout` | `.../AppWorkspaceLayout.vue` | `sidebarWidth (default 260)` — slot `#sidebar` |
| `AppMasterDetailLayout` | `.../AppMasterDetailLayout.vue` | slot list + slot detail |
| `AppInquiryLayout` | `.../AppInquiryLayout.vue` | slot criteria (collapsible) + slot results |
| `AppTabbedDetailLayout` | `.../AppTabbedDetailLayout.vue` | header + tab rail + scroll body |
| `AppReportLayout` | `.../AppReportLayout.vue` | toolbar gọn + preview canvas full-width |
| `AppApprovalLayout` | `.../AppApprovalLayout.vue` | status banner + meta + actions + document (+history) |
| `AppCompareLayout` | `.../AppCompareLayout.vue` | 2 pane song song |
| `AppMetricStripLayout` | `.../AppMetricStripLayout.vue` | dải `app-metric-card` phía trên nội dung |
| `AppMetricCard` | `.../AppMetricCard.vue` | dùng bên trong `AppMetricStripLayout`/`AppDashboardLayout` |
| `AppSplitLayout` | `.../AppSplitLayout.vue` | 2 panel resize được (kiểu VS Code) |
| `AppDashboardLayout` | `.../AppDashboardLayout.vue` | lưới widget (kiểu Stripe/Grafana) |
| `AppDashboardTile` | `.../AppDashboardTile.vue` | 1 ô trong `AppDashboardLayout` |
| `AppFormLayout` | `.../AppFormLayout.vue` | help aside + fields + action bar dính đáy |
| `AppToolbarLayout` | `.../AppToolbarLayout.vue` | breadcrumb rail + action bar + scroll body |
| `ScreenLayout` | `.../ScreenLayout.vue` | shell mọi màn — không tự thay thế |

## AppPageLayout — mapping SoT uks.fe → prop/slot (PROMPT 3)

| Contract rule | Runtime |
|---------------|---------|
| R-shell-01 page-container | `screen-layout` + `app-page-layout` body |
| Title từ registration | `screen-layout` / `ui-header` pg-name — **không** tự `#title` slot thay program title |
| Area / #actions | slot `#actions` → Teleport `#functions-area .button-group` |
| R-tab-01 tabs ≠ Area | prop `tabs` + `v-model:tab` |
| R-status-01 alert | slot `#alert` (nút lỗi → dialog; cấm banner full-width) |
| R-body-* | prop `layout`: `master-detail` \| `table-chart` \| `form` \| `wizard` \| `table` |
| R-area-04 nút | `.uk-app-page-actions` chỉ `min-width:100px` |
| R-fmt-* | `screen-runtime/src/format/fmt.ts` — `fmtNum/fmtMoney/fmtPct/fmtRatio` + `ensureGridColumnFormats` |
| R-dlg-02 | `<app-shell-dialog>` title \| default content \| `#actions` footer · hoặc `shell-dialog.ts` → `getDialogService` |

Demo: catalog `demo/001/c` · `AppPageLayoutCatalogPage` bài "Shell SoT (PROMPT 3)".

## Cấm

- Không viết `<div class="flex ...">` tay để mô phỏng lại 1 layout **đã có sẵn** và **đã phù hợp** ở bảng trên — trường hợp đó thì dùng thẳng layout có sẵn.
- Không tạo layout mới **chỉ vì tiện/quen tay** khi 1 trong 16 layout content đã đáp ứng tốt. Nhưng khi layout có sẵn thật sự gượng ép (nội dung phải cắt xén hoặc vặn vẹo mới nhét vừa) → **được phép và nên** nghiên cứu layout mới, không cần cố dùng cho bằng được. Vẫn nêu ngắn gọn lý do các layout có sẵn không hợp khi báo cho user (không cần dừng chờ duyệt trước khi phác thảo ý tưởng, nhưng trước khi code thật cho `view/{module}/{screen}/` thì trình bày để user xác nhận).
- `ui-master-layout` / `ui-header` / `ui-kiban-layout` (từ `vue-ui`, xem file `04-dialog-feedback-layout.md`) là **app shell cấp toàn ứng dụng** — khác với `screen-layout` cấp màn; không nhầm hai lớp này.

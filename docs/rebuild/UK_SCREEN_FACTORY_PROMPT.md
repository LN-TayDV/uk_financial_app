# UK Screen Factory — Prompt đại tu (Kinjiro / 勤次郎)

> **Cách dùng:** Copy toàn bộ nội dung trong khối `MASTER PROMPT` bên dưới vào **Agent mode**, thêm block `TARGET` ở cuối nếu rebuild một màn cụ thể.

Liên quan: [SCREEN_REBUILD_PLAN.md](./SCREEN_REBUILD_PLAN.md) · [UK_SCREEN_ARCHETYPES.md](../research/UK_SCREEN_ARCHETYPES.md) · [CURRENT_SCREEN_VS_UK.md](../audit/CURRENT_SCREEN_VS_UK.md)

---

## Map ảnh Kinjiro → FN (tóm tắt)

| Mẫu | Kinjiro | UK Archetype | FN layout |
|-----|---------|--------------|-----------|
| 1 | Portal + widget sidebar | Hub Landing (7) | `app-dashboard-layout` |
| 2 | Master-detail + tab dọc | MD (5) + Tabbed (10) | `app-master-detail-layout` + `nts-tab-panel` |
| 3 | Sidebar workspace | Sidebar Workspace (3) | `app-workspace-layout` |
| 4 | Master-detail + form định nghĩa | MD (5) + Form (8) | `app-master-detail-layout` |
| 5 | Category list + nested grid | MD (5) | `app-master-detail-layout` |
| 6 | Code master + permission grid | MD (5) + matrix | `app-master-detail-layout` + grid |

---

## MASTER PROMPT

```text
# MASTER PROMPT — UK SCREEN FACTORY (ĐẠI TU THEO MẪU KINJIRO / UK COM)

## Mục tiêu

Tạo / đại tu màn hình Vue trong financial-app sao cho **nhìn và hành xử giống UK enterprise** (Kinjiro / 勤次郎 / Universal K):
- Header xanh + mega menu + search + user
- Function bar (新規 / 登録 / 削除…) đúng vùng
- Master-detail, sidebar workspace, form CRUD, tab dọc, grid quyền
- **Không** tự thiết kế layout mới nếu đã có archetype UK

---

## Nguồn chân lý (đọc trước khi code)

### UK COM reference (đọc, không copy mù)
C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view

Tìm màn tương đương trong COM:
- master/base.xhtml, master/sidebarpage.xhtml
- view/cas/001/a (master-detail)
- view/cps/018/a (hub landing)
- view/cps/010/a (search + list)
- view/cmm/001/a, view/cas/004/a (form CRUD)

### FN product (sửa code tại đây)
C:\Users\tay.dv_3si\Documents\Financial-app\financial-app\financial-app

### Docs bắt buộc
- docs/architecture/UK_SCREEN_SYSTEM.md
- docs/research/UK_SCREEN_ARCHETYPES.md
- docs/research/UK_COMPONENT_TAXONOMY.md
- docs/audit/CURRENT_SCREEN_VS_UK.md
- docs/rebuild/SCREEN_REBUILD_PLAN.md
- .claude/fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md
- .claude/fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md
- uk.vue/.../financial-layout-guide.ts

### Dev stack (không phá)
- docs/architecture/DEV_STACK_CANONICAL.md
- _tools/dev-be.cmd + _tools/dev-fe.cmd

---

## VISUAL GRAMMAR — MẪU KINJIRO

### Shell (luôn có)
| Vùng UK | Thành phần FN | Quy tắc |
|---------|---------------|---------|
| Header xanh | ScreenLayout → ui-master-layout | Logo, menu, search, user |
| Portal menu | HeaderNavigationMenu | Mega menu |
| #functions-area | ui-function-bar / #actions slot | Chỉ lệnh màn |
| #contents-area | app-*-layout | Nội dung nghiệp vụ |
| Error | nts-error-dialog | Không alert() |

### Command placement
- ❌ Toolbar inline giữa form body
- ✅ Function bar trên cùng contents (slot #actions của app-page-layout)

---

## COMPOSITION STACK (BẮT BUỘC)

@Bean(defineScreenRegistration({ path, layout: { screenTitle } }))
  → *.a.vm.ts (ScreenModel)
  → index.vue (getModel)
  → mountScreen → ScreenLayout
       → #actions → #functions-area
       → app-*-layout → nts-* components

Không bypass ScreenLayout. Không patch routing-graph.generated.ts.

---

## QUY TRÌNH 1 MÀN

1. Phân loại archetype + map Mẫu 1–6
2. Chọn layout từ financial-layout-guide.ts
3. Vẽ regions ASCII (#functions-area / #contents-area)
4. Sửa index.vue; giữ VM/API/@Bean
5. Wire programs.json / nav nếu cần
6. Validate smoke URL + console

---

## QUY TẮC CẤM

- KHÔNG layout custom khi đã có app-*-layout
- KHÔNG HTML table thay grid khi grid phù hợp (trừ báo cáo pivot)
- KHÔNG button-tab thay nts-tab-panel
- KHÔNG override chrome .nts-input bằng screen CSS
- KHÔNG commit trừ khi user yêu cầu

---

## OUTPUT MỖI MÀN

SCREEN: {ID}
Reference: Mẫu N
UK Archetype: ...
FN layout: ...
Files changed: ...
Smoke: PASS/FAIL
```

---

## TARGET block (thêm khi chạy 1 màn)

```text
TARGET: DATA101_A
REFERENCE: Mẫu 4 — 個人情報の選択項目の定義
COM PATH: view/cmm/001/a (nếu có)
TASK: Đại tu index.vue + function bar; giữ VM/API.
```

---

## Batch ưu tiên FN (2026-08)

| Screen | Mẫu | Ghi chú |
|--------|-----|---------|
| DATA101_A | 4 | MD + form — đã chuẩn |
| SYS104_A | 6 | Ma trận quyền |
| SYS101–106_A | 8 / 3 | Form settings |
| CF003_A | 4+report | Criteria → #actions |
| CF101_A | 2 | MD + grid (đã chuẩn) |
| HOME001_A | FN ext | KPI dashboard, không ép portal HR |

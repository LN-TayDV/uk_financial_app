# fn-cf-102 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/102/a/cf102.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4, invented — parent field-only) | Component/layout dự kiến |
|--------------------------------------------------|---------------------------|
| Grid kịch bản (inline edit) | `nts-grid`/`tgrid` — kiểm tra hỗ trợ inline edit trong catalog |
| Checkbox Mặc định | `nts-checkbox` trong cột grid |
| Form Thêm/Sửa | `nts-input`, `nts-number` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF102_A')` | Khởi tạo VM |
| 2 | `cf102.a.vm.ts` | `mount()` | Nạp mock `scenarios[]` + `nguongGoiY` |

### OP-02 — Thêm kịch bản

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="addScenario"` | — |
| 2 | `cf102.a.vm.ts` | `addScenario()` | Prompt tên, tạo dòng mock, nạp vào form |

### OP-03 — Lưu (đặt mặc định)

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="saveScenario"` | — |
| 2 | `cf102.a.vm.ts` | `saveScenario()` | Ghi đè + đảm bảo chỉ 1 mặc định |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Thiếu ngưỡng an toàn khi Lưu | Validation lỗi |
| Không có kịch bản mặc định | Warn — dùng Cơ sở đầu tiên (theo SPEC §10) |

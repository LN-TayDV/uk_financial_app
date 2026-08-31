# fn-cf-103 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE (dự kiến — Phase 2)

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/103/a/cf103.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, pattern tham chiếu `fov001.a.vm.ts` |

## 2. Layout / component dự kiến tái dùng

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Danh sách TCTD | `nts-grid`/`tgrid` |
| Modal Thêm/Sửa TCTD | `nts-dialog` (kiểm tra catalog có tương đương `.modalMask`/`.modalBox` không) |
| Checkbox loại hình (Forward/Swap/Option) | `nts-checkbox` multi-select trong modal |
| Biên độ giao dịch | `nts-number` (%) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CF103_A')` | Khởi tạo VM |
| 2 | `cf103.a.vm.ts` | `mount()` | Nạp mock `counterparties[]` + `bienDoGiaoDich` |

### OP-02 — Thêm/Sửa TCTD (modal)

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="addCounterparty"` / `editCounterparty(id)` | Mở modal |
| 2 | `cf103.a.vm.ts` | `saveCounterparty()` | Ghi đè/thêm vào mock list |

### OP-03 — Lưu biên độ giao dịch

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="saveBienDo"` | — |
| 2 | `cf103.a.vm.ts` | `saveBienDo()` | Cập nhật mock `bienDoGiaoDich` |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Chưa có TCTD nào | *"Chưa cấu hình TCTD được phép — mọi hợp đồng phái sinh trên MAIN-CF-04 sẽ bị cảnh báo."* |
| Xem MAIN-CF-04 | `router.push` sang `fn-cf-004` |

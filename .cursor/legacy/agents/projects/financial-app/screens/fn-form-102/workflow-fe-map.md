# fn-form-102 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/.../view/form/102/a/index.vue` |
| ScreenModel (VM) | `uk.fn/.../view/form/102/a/form102.a.vm.ts` |
| Style | `uk.fn/.../view/form/102/a/form102.a.style.css` |
| Mock data | Hard-code trong VM — 5 công thức mẫu (`buildFormulas()`) |

## 2. Layout / component tái dùng

| Vùng UI (SPEC §4) | Component/layout dùng thật |
|-------------------|------------------------------|
| Khung màn | `app-page-layout` (`:max-width="1100"`) |
| Chọn công thức | `nts-form-label` + `nts-combo-box` |
| Nhập giá trị biến (dynamic form) | `nts-form-label` + `nts-number-editor` (lặp theo `bienList`) |
| Kết quả | `nts-number-editor` (kỳ vọng), text out (thực tế), badge PASS/FAIL |
| Log từng bước | `<ol>` render `logTungBuoc` |
| Actions | `nts-button` (Chạy thử) / `nts-button-link` (Lưu test case) |
| Test case đã lưu | `nts-grid-list` |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["form102.a.vm.ts"]
  V --> M["buildFormulas() — 5 công thức, mặc định #4 OCF"]
```

### OP-03 — Chọn công thức khác

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `@update:model-value` trên `nts-combo-box` | Gọi `vm.chonCongThuc(Number(id))` |
| 2 | `form102.a.vm.ts` | `chonCongThuc()` | Nạp lại `giaTriBien`, reset kết quả/log |

### OP-05 — Chạy thử

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `vm.chayThu()` (nút "Chạy thử") | |
| 2 | `form102.a.vm.ts` | `chayThu()` | Validate đủ biến, compute + log |
| 3 | `form102.a.vm.ts` | `passFail` computed | Render badge PASS/FAIL |

### OP-06 — Lưu test case

| Bước | File | Method | Ghi chú |
|------|------|--------|---------|
| 1 | `index.vue` | `vm.luuTestCase()` (nút "Lưu test case", `:disabled="!vm.daChayThu"`) | |
| 2 | `form102.a.vm.ts` | `luuTestCase()` | Push vào `testCases`, dialog info |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

Không có điều hướng ra màn khác từ `SET-FORM-02` trong VM hiện tại — màn đích được `fn-form-001`
(Tính thử nâng cao) và `fn-form-002` (Chạy thử) tham chiếu tới qua `navigateToScreenId('FORM102_A')`
theo SPEC §3.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Thiếu biến khi Chạy thử (BA §2.5) | "Nhập đủ biến đầu vào." |
| FAIL | Badge đỏ `form102-a-badge--fail` |
| Lưu test case thành công | Dialog info "Đã lưu test case." |

# fn-cfo-010 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md).
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi.
>
> ⚠️ **Task này có 2 method nhóm: Method-01 (màn mới) + Method-02 (sửa 2 file có sẵn)**.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật; `cfo004.a.vm.ts`/`index.vue` (chỉ điều hướng 1 chiều, không sửa file) |

---

# Method-01 — `mount()` / load mock roll-forward 8 quý (màn mới)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["cfo010.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock 8 quý: Nguyên giá/CAPEX/Hao mòn LK/Khấu hao (2 thật khớp data002, 6 minh hoạ)"]
  MOCK --> CALC["computeRollForward() — verify Đóng=Mở+CAPEX (Nguyên giá), Đóng=Mở+Khấu hao (Hao mòn LK)"]
  CALC --> STATE[ref/computed state theo field BA §2.1]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock 8-quý + KPI hiện tại | Khởi tạo dữ liệu demo | ✅ |
| 2 | `rollForwardRows` (computed) | 8 điểm Nguyên giá/CAPEX/Hao mòn/Khấu hao → Net PP&E/ΔQoQ mỗi dòng | Bảng roll-forward | ✅ |
| 3 | `capexHienTai`/`netPpeHienTai`/`heSoTaiDauTu`/`deltaQoQ` (computed) | dòng kỳ hiện tại → 4 KPI card | KPI strip | ✅ |
| 4 | action handlers (BA §2.4) | user input → cập nhật state/điều hướng | Các nút hành động | ✅ |
| 5 | BE endpoint (BA §2.5) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào — chưa tồn tại, không được tạo.
- `cfo004.a.vm.ts`/`index.vue` — chỉ điều hướng TỚI, không sửa file đó.

---

# Method-02 — Thêm dữ liệu TSCĐ vào `fn-data-002` (⚠️ sửa 2 file đã tồn tại)

## Lưu đồ

```mermaid
flowchart LR
  D2["data002.a.vm.ts — PERIOD_VALUES + B01/B02/B03"] -->|thêm TSCD_NG, TSCD_HMLK, CAPEX, KHAU_HAO + 2 dòng memo| D2N["data002.a.vm.ts (updated)"]
  D2N --> C10["cfo010.a.vm.ts đọc field mới"]
  D102["data102.a.vm.ts — Data102MapRow[] + PACK_OPTIONS"] -->|thêm 4 dòng mapping + pack CAPEX-PPE| D102N["data102.a.vm.ts (updated)"]
```

## Ý nghĩa khối code

| # | Vị trí (file / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 6 | `data002.a.vm.ts` → `PERIOD_VALUES['2026-Q2']`/`['2026-Q1']` | thêm 4 key `TSCD_NG`, `TSCD_HMLK`, `CAPEX`, `KHAU_HAO` — giá trị theo business-analysis.md §2.2 dòng 2026-Q1/Q2 | Đưa dữ liệu TSCĐ vào flat union | ⚠️ (chỉ thêm, không sửa key khác) |
| 7 | `data002.a.vm.ts` → field-definition array (`FLAT_META` hoặc tương đương) | thêm 4 dòng định nghĩa field | Đăng ký field mới vào catalog | ⚠️ |
| 8 | `data002.a.vm.ts` → `B02_ROWS` | thêm dòng memo "Trong đó: Khấu hao TSCĐ" = 3,0 tỷ (Q2) / 3,0 tỷ (Q1) — **KHÔNG đổi giá trị `EBIT`/`Lợi nhuận sau thuế` đã có** | Hiển thị Khấu hao trong P&L | ⚠️ (rủi ro cao nhất của Method-02 — dễ vô tình đổi subtotal) |
| 9 | `data002.a.vm.ts` → `B03_DATA[...].rows` | thêm dòng memo "Trong đó: Mua sắm TSCĐ (CAPEX)" = 8,0 tỷ (Q2) / 7,5 tỷ (Q1) — **KHÔNG đổi giá trị dòng `II. Lưu chuyển tiền từ hoạt động đầu tư` đã có** | Hiển thị CAPEX trong CF | ⚠️ |
| 10 | `data102.a.vm.ts` → `buildMapRows()` | thêm 4 `Data102MapRow` (`TSCD_NG`/`TSCD_HMLK`/`CAPEX`/`KHAU_HAO`) | Đồng bộ mapping table | ⚠️ |
| 11 | `data102.a.vm.ts` → `PACK_OPTIONS` | thêm `'CAPEX-PPE'` (append vào array literal, giống cách `fn-apar-003` đã thêm `'WC-Inventory'`) | Đăng ký pack mới | ⚠️ |

### 🔒 Không đụng

- Dòng "TSCĐ (nguyên giá − hao mòn)" hiện có trong `B01_BREAKDOWN` — giữ nguyên 140/135 tỷ.
- Giá trị `EBIT`/`Lợi nhuận sau thuế` trong `B02_ROWS`, giá trị dòng `II.` trong `B03_DATA` — chỉ thêm
  dòng memo bên dưới/cạnh, không đổi số đã có.
- `apar001.a.vm.ts`, `apar002.a.vm.ts`, `apar003.a.vm.ts` — không liên quan CAPEX, không sửa.
- `cfo004.a.vm.ts`/`index.vue` — không sửa (khác với `apar001` ở task Inventory, task này KHÔNG có
  bước "đóng gap" nào ở màn khác).

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/cfo/010/a/index.vue` | Method-01 |
| `uk.fn/.../view/cfo/010/a/cfo010.a.vm.ts` | Method-01 |
| `uk.fn/.../view/data/002/a/data002.a.vm.ts` | Method-02 (#6, #7, #8, #9) |
| `uk.fn/.../view/data/102/a/data102.a.vm.ts` | Method-02 (#10, #11) |

---

# Checklist Coder

- [ ] Đã đọc BA §1.3 (cách tách Gross/Hao mòn + 5 giả định) trước khi bắt đầu
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA (đặc biệt Method-02 — chỉ thêm, không sửa số cũ)
- [ ] Verify roll-forward khớp công thức cho **cả 8 dòng**, không chỉ 2 dòng thật
- [ ] EBIT/LNST (B02) và tổng CF đầu tư (B03) **không đổi giá trị** sau khi thêm dòng memo
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/apar/003/a/`
- [ ] Test FE-only PASS cả `cfo010` (mới) VÀ regression `data002`/`data102` (test-matrix.md OP-06)

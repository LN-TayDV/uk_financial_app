# fn-apar-003 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md).
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi.
>
> ⚠️ **Task này có 2 method nhóm: Method-01 (màn mới) + Method-02 (sửa 3 file có sẵn)** — khác cấu
> trúc thường thấy ở các coder-map khác (chỉ 1 màn). Đọc cả 2 trước khi bắt đầu.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression (đặc biệt Method-02, ảnh hưởng màn khác) |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load mock Tồn kho + tính Turnover/DIO (màn mới)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["apar003.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock Tồn kho/GVHB 8 quý (2 thật khớp data002, 6 minh hoạ)"]
  MOCK --> CALC["computeTurnoverDio(tonKho, gvhb, prevTonKho) — BA §2.3"]
  CALC --> STATE[ref/computed state theo field BA §2.1]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock 8-quý + KPI hiện tại | Khởi tạo dữ liệu demo | ✅ |
| 2 | `trendRows` (computed) | 8 điểm tồn kho/GVHB → Turnover/DIO/ΔQoQ mỗi dòng | Bảng xu hướng | ✅ |
| 3 | `tonKhoHienTai`/`vongQuayHienTai`/`dioHienTai`/`deltaQoQ` (computed) | dòng kỳ hiện tại → 4 KPI card | KPI strip | ✅ |
| 4 | action handlers (BA §2.4) | user input → cập nhật state/điều hướng | Các nút hành động | ✅ |
| 5 | BE endpoint (BA §2.5) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `apar` — chưa tồn tại, không được tạo.

---

# Method-02 — Đóng gap CCC cross-screen (⚠️ sửa 3 file đã tồn tại)

## Lưu đồ

```mermaid
flowchart LR
  D2["data002.a.vm.ts — PERIOD_VALUES"] -->|thêm TON_KHO, GVHB| D2N["data002.a.vm.ts (updated)"]
  D2N --> A3["apar003.a.vm.ts đọc field mới"]
  D2N -->|DIO 16,9 tính ở apar003| A1["apar001.a.vm.ts — vm.ccc"]
  D102["data102.a.vm.ts — Data102MapRow[]"] -->|thêm 2 dòng mapping| D102N["data102.a.vm.ts (updated)"]
```

## Ý nghĩa khối code

| # | Vị trí (file / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 6 | `data002.a.vm.ts` → `PERIOD_VALUES['2026-Q2']`/`['2026-Q1']` | thêm 2 key `TON_KHO`, `GVHB` (giá trị lấy nguyên từ `B01_BREAKDOWN`/`B02_ROWS` đã có, KHÔNG đổi số) | Đưa Tồn kho/GVHB vào flat union | ⚠️ (file dùng chung nhiều màn — chỉ thêm key, không sửa key khác) |
| 7 | `data002.a.vm.ts` → `FLAT_FIELD_DEFS` (dòng 75-89) | thêm 2 dòng định nghĩa field (`code`, `nhanVN`, `packBatBuoc`, `nguonCotFile`) | Đăng ký field mới vào catalog | ⚠️ |
| 8 | `data102.a.vm.ts` → `buildMapRows()` | thêm 2 `Data102MapRow` (`id: 'TON_KHO'`/`'GVHB'`) | Đồng bộ mapping table | ⚠️ |
| 9 | `apar001.a.vm.ts` → `vm.ccc`/`vm.cccHint` computed | DSO(52) + DIO(đọc từ `data002` field mới, không import chéo VM apar003) − DPO(36) → "32,9 ngày" | Đóng gap CCC | ⚠️ (đổi hành vi hiển thị màn đã `fe-built`, PASS trước đó — phải re-test toàn bộ TM-01-* của `apar001`) |

### 🔒 Không đụng

- `data004.a.vm.ts` — không liên quan tồn kho, không sửa.
- `apar002.a.vm.ts` — DPO đã có sẵn, không cần sửa để đóng CCC.
- Bất kỳ key nào khác trong `PERIOD_VALUES`/`Data102MapRow[]` ngoài 2 field mới thêm.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/apar/003/a/index.vue` | Method-01 |
| `uk.fn/.../view/apar/003/a/apar003.a.vm.ts` | Method-01 |
| `uk.fn/.../view/data/002/a/data002.a.vm.ts` | Method-02 (#6, #7) |
| `uk.fn/.../view/data/102/a/data102.a.vm.ts` | Method-02 (#8) |
| `uk.fn/.../view/apar/001/a/apar001.a.vm.ts` | Method-02 (#9) |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA (đặc biệt Method-02 — chỉ thêm, không sửa số cũ)
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/apar/001/a/`
- [ ] Test FE-only PASS cả `apar003` (mới) VÀ regression `data002`/`data102`/`apar001` (test-matrix.md OP-06)

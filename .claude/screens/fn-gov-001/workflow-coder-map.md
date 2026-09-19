# fn-gov-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" dưới đây là placeholder cho VM method dùng mock data,
> KHÔNG phải endpoint BE có thể gọi. Coder chỉ viết `index.vue` + `*.vm.ts` với dữ liệu hard-code
> (pattern `data001.a.vm.ts`), không tạo route/@RestController nào.

---

## Cách dùng

```
1. BA user OK + file scope (chỉ FE, không BE)
2. Mở § "Method" tương ứng
3. Lưu đồ → I/O → bảng khối code (✅/⚠️/🔒)
4. Chỉ sửa ✅/⚠️ trong scope BA
5. Test FE-only PASS (test-matrix.md)
```

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load mock ma trận kỳ

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[gov001.a.vm.ts — ScreenModel]
  V --> MOCK[periodMatrix mock — spine 10 quý fn-data-001]
  MOCK --> DERIVE[packStatusOf/checklist derive theo kỳ chọn]
  DERIVE --> STATE[ref state: certifications, auditLog]
  STATE --> P
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | Không có — mock const `buildPeriodMatrix()` | `periodMatrix[]`, `certifications{}`, `selectedChecklist` (computed) |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `Gov001A.periodMatrix` | — → mock 10 kỳ (bctc/arAp/nh/wacc) | Ma trận sẵn sàng theo kỳ, khớp spine `fn-data-001` | ✅ |
| 2 | `packStatusOf(row)` (module fn) | row → `Đủ`/`Warn`/`Thiếu` | Suy luận trạng thái pack từ 4 cột readiness | ✅ |
| 3 | `Gov001A.selectedChecklist` (computed) | `selectedPeriodId` → 4 mục checklist | Derive checklist bắt buộc theo kỳ đang chọn | ✅ |

---

# Method-02 — `certifySingle()` / `confirmReopenSingle()`

## Lưu đồ

```mermaid
flowchart TD
  BTN[Bấm Chốt số kỳ] --> CHK{hasBlockingChecklist?}
  CHK -->|true| STOP1[Không làm gì — nút đã disable]
  CHK -->|false| STALE{hasStaleSelected?}
  STALE -->|true| CONFIRM[Dialog confirm]
  CONFIRM -->|Hủy| STOP2[Return]
  CONFIRM -->|OK| CERT
  STALE -->|false| CERT[Tạo CERT mock + ghi audit]
  CERT --> BADGE[Badge → Đã chốt]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `selectedPeriodId` | `certifications[periodId]` cập nhật, `auditLog` thêm dòng |
| BE | 🔒 N/A — chưa tồn tại (`POST /governance/certification/{periodId}/certify`) | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 4 | `Gov001A.certifySingle()` | `selectedPeriodId` → CERT mock, audit | Chốt 1 kỳ — block Thiếu, confirm Stale (SPEC §8 rule 1–3) | ✅ |
| 5 | `Gov001A.openReopenSingle()`/`confirmReopenSingle()` | `reopenReason` → badge "Mở lại", audit | Mở lại — bắt buộc lý do (SPEC §5 `LyDoMoLai`) | ✅ |
| 6 | `Gov001A.exportSinglePdf()` | mock cert hiện tại → file `.txt` | Xuất biên bản mock client-side | ✅ |
| — | BE endpoint `/governance/certification/*` | — | — | 🔒 Cấm tạo |

---

# Method-03 — Wizard (`wizardMatrix`, `applyPreset()`, `runBulkCertify()`)

## Lưu đồ

```mermaid
flowchart TD
  STEP1[Bước 1: chọn dải/preset] --> STEP2[Bước 2: wizardMatrix computed]
  STEP2 -->|packStatus Thiếu| SKIP[included=false, luôn Bỏ qua]
  STEP2 -->|packStatus Warn + AcceptStale| INCL[included=true, confirm stale]
  STEP2 -->|packStatus Đủ| INCL2[included=true]
  INCL & INCL2 --> STEP3[Bước 3: Chốt hàng loạt]
  STEP3 --> JOB[runBulkCertify — mock 1 kỳ lỗi cố định]
  JOB --> RESULT[lastBulkResult: succeeded/failed — không rollback OK]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `bulkFrom/bulkTo/grain/acceptStale/skipPeriodIds` | `wizardMatrix` (computed), `lastBulkResult` |
| BE | 🔒 N/A — chưa tồn tại (`POST /governance/certification/bulk/certify`) | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 7 | `Gov001A.applyPreset(preset)` | `'8Q'\|'12Q'\|'4Q'\|'spine'` → `bulkFrom/bulkTo` | Preset dải kỳ wizard bước 1 | ✅ |
| 8 | `Gov001A.wizardMatrix` (computed) | dải + `acceptStale` + `skipPeriodIds` → hàng ma trận + `included`/`actionLabel` | Ma trận sẵn sàng bước 2 (SPEC §8 rule 2–3) | ✅ |
| 9 | `Gov001A.runBulkCertify()` | kỳ `included=true` → CERT mock từng kỳ, 1 kỳ lỗi cố định demo | Chốt hàng loạt — partial success không rollback (SPEC §8 rule 4) | ✅ |
| 10 | `Gov001A.openReopenBulk()`/`confirmReopenBulk()` | `reopenReason` → badge "Mở lại" cho các kỳ đã chốt hàng loạt | Mở lại dải — bắt buộc lý do | ✅ |
| — | BE endpoint `/governance/certification/bulk/*` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `gov` — chưa tồn tại, không được tạo trong task này.
- Dải spine 10-quý gốc của `fn-data-001` (`buildHistory()` trong `data001.a.vm.ts`) — GOV chỉ đọc lại
  cùng giá trị, không được sửa file `data001.a.vm.ts` trong task này.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/gov/001/a/index.vue` | Method-01, 02, 03 |
| `view/gov/001/a/gov001.a.vm.ts` | Method-01, 02, 03 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không sửa `data001.a.vm.ts` (chỉ đọc lại giá trị spine, không đụng file nguồn)
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Test FE-only PASS (test-matrix.md)

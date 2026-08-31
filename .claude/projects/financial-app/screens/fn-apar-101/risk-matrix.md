# fn-apar-101 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend)

Màn `fn-apar-101` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code, nhưng **tên đối
tác phải khớp chính xác** với `fn-data-004`, và **hạn mức/%CK sớm là nguồn tham chiếu** cho
`fn-apar-001`/`fn-apar-002`. Rủi ro chính:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-APAR-101-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic" |
| R-FN-APAR-101-02 | Tên đối tác lệch `fn-data-004` (vd "Cty ABC" vs "Cty CP ABC") | Phá đối chiếu chéo giữa 3 màn |
| R-FN-APAR-101-03 | 2 tab hiện cùng lúc (bug "Tier 0" của SPA mock gốc) | Regression đã fix ở nhiều màn khác (CFO-01/02/04, DATA-01/04/05) |
| R-FN-APAR-101-04 | Field `DoiTac` dùng input tự do thay vì `<datalist>` | Cho phép gõ lệch tên, phá liên kết |
| R-FN-APAR-101-05 | Hạn mức/%CK sớm đổi không đồng bộ 2 màn kia | `fn-apar-001`/`002` dùng số minh hoạ trùng khớp, không tham chiếu runtime thật (Phase 0 mock độc lập theo từng file) — đổi 1 nơi phải soát cả 2 nơi kia |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC["SPEC.md SET-APAR-01"] --> BA[business-analysis.md]
  DATA004["data004.a.vm.ts (tên đối tác)"] --> BA
  BA --> VM["apar101.a.vm.ts mock"]
  VM --> UI[index.vue]
  VM -.số minh hoạ tham chiếu.-> APAR001["apar001.a.vm.ts"]
  VM -.số minh hoạ tham chiếu.-> APAR002["apar002.a.vm.ts"]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi tên đối tác trong VM | Lệch với `data004.a.vm.ts` → phá đối chiếu chéo | TM-01-* |
| Đổi hạn mức/%CK sớm | Không tự đồng bộ runtime sang `fn-apar-001`/`002` (Phase 0 độc lập) — phải sửa cả 3 file nếu đổi số | TM-01-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo `index.vue` + `*.vm.ts` |
| X-03 | Đặt sai field/kiểu so với SPEC §5 | Map field ↔ SPEC | Copy đúng tên field |
| X-08 | Regression cả màn khi sau này nối BE thật | Ghi case ở business-analysis.md §6 | Giữ tên field ổn định |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / master 9 đối tác + CRUD

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock đối tác | Tên lệch `data004` | Đối chiếu §2.2 business-analysis.md | ✅ |
| R01-02 | Tab switch | 2 panel hiện cùng lúc | Kiểm tra `v-if`/`v-show` theo `activeTab` | ✅ |
| R01-03 | CRUD Sửa/Thêm/Lưu/Hủy | Sai field/không wire | So khớp `cf101.a.vm.ts` pattern | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật**, xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-APAR-101-01…05
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock theo SPEC §5
- 🔒 không đụng: mọi ctx module BE mới; tên đối tác gốc trong `data004.a.vm.ts`

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock khớp tên trong SPEC §5
- [ ] Tên đối tác khớp `data004.a.vm.ts`, dùng `<datalist>`
- [ ] 2 tab tách panel riêng, không hiện cùng lúc
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS

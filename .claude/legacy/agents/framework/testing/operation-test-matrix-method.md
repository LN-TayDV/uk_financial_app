# Phương pháp — Ma trận test dự đoán bug theo thao tác màn hình

> **Mục đích:** Từ **thao tác UI thực tế** → dự đoán bug có thể phát sinh → ghi **ma trận test** trong file BA (`test-matrix.md` + `business-analysis.md`) để **BA và Coder cùng một hướng**, không phá API / regression.

**Áp dụng:** Phase 0 (bootstrap) + cập nhật khi phát hiện bug mới từ khách.

---

## 1. Ba lớp tài liệu (không trùng vai trò)

| Lớp | File | Câu hỏi trả lời |
|-----|------|-----------------|
| **Nghiệp vụ + case** | `business-analysis.md` | *Tại sao* sai? Entity/PK? validation gap? |
| **Rủi ro code** | `risk-matrix.md` | *Sửa khối nào* → domino API nào? Risk ID? 🔒? |
| **Test theo thao tác** | **`test-matrix.md`** | *User làm gì* → baseline + **predict** bug tương lai? |

> **Chống sửa ẩu BA/Coder:** [bug-prediction-matrix-rule.md](./bug-prediction-matrix-rule.md)

**Luồng đồng bộ:**

```
workflow.md (luồng UI + API)
        │
        ▼
Liệt kê OP-XX (thao tác màn hình)
        │
        ├─► business-analysis §2 — Case ID (T-xx, I-xx, E-xx…)
        ├─► risk-matrix — Risk ID (Rxx-xx, X-xx)
        └─► test-matrix — TM-xx (test case cụ thể)
```

---

## 2. Quy trình dự đoán bug từ thao tác (6 bước)

### Bước 1 — Liệt kê thao tác (OP catalog)

Đọc `workflow.md` Phần 1 (UI, luồng). Mỗi thao tác user = **1 OP**:

| OP ID | Mô tả ngắn | Trigger UI | API chính |
|-------|------------|------------|-----------|
| OP-01 | Load màn lần đầu | Mở route | API-01, 02 |
| OP-02 | Chọn item / đổi tab | Click tree, tab | API-02 |
| OP-03 | … | … | … |

**Quy tắc:** OP phải **quan sát được trên UI** — không chỉ “gọi API”.

### Bước 2 — Vẽ chuỗi API theo OP

Mỗi OP → sequence API (kể cả gọi lại, side-effect):

```
OP-04 Export:
  FE validate → API-03 (DB write!) → FE dialog → API-04 (Blob)
```

Ghi **thứ tự bắt buộc** (🔒) nếu có — vd. 2-step export, side-effect trước generate.

### Bước 3 — Áp dụng bộ quy tắc dự đoán bug (pattern)

| Pattern | Khi OP có… | Bug thường gặp | Kiểm tra |
|---------|------------|----------------|----------|
| **P-01 Load** | Mở màn | Empty list, NPE parse, default sai | Master thiếu, data lỗi format |
| **P-02 Switch context** | Đổi key/tab/item | Stale form state, branch switch sai key khác | Chọn A → B → A |
| **P-03 Master dependency** | Field phụ thuộc 締め日/bank/… | MsgQ_xxx, list rỗng im lặng | Thiếu master từng loại |
| **P-04 Write + generate** | POST export/save | Partial DB write, no rollback | Fail giữa chừng |
| **P-05 2-step commit** | Preview → confirm | User cancel nhưng DB đã ghi | Hủy dialog sau API-03 |
| **P-06 Encoding/file** | Download Blob | Thiếu BOM, zip name sai, trim byte | File reject bởi bên thứ 3 |
| **P-07 Concurrency** | 2 user / double click | PK collision (AUTONO), state leak | Parallel export |
| **P-08 FE-only validation** | Rule chỉ trên FE | Bypass qua API trực tiếp | Postman / curl |
| **P-09 PK composite** | Entity nhiều cột PK | Init đọc row A, export ghi row B | GINCD split, RKBN/SEQ |
| **P-10 Shared domain** | Monolith Ds/Generator | Sửa key A ảnh hưởng key B | Regression key family |

Mỗi dự đoán → gán **Case ID** (business-analysis) + **Risk ID** (risk-matrix).

### Bước 4 — Sinh ma trận test (TM-xx)

Mỗi dòng TM = **1 kịch bản test cụ thể**:

| Cột | Ý nghĩa |
|-----|---------|
| **TM-ID** | Mã duy nhất (`TM-01-03` = OP-01 case 3) |
| **OP** | Thao tác gốc |
| **Điều kiện / data** | Master, key, user role… |
| **Bước thực hiện** | Given/When |
| **Kỳ vọng** | Then — message, file, DB |
| **Bug dự đoán** | Mô tả nếu code sai |
| **Case ID** | Link business-analysis |
| **Risk ID** | Link risk-matrix |
| **Mức** | 🔴 / 🟠 / 🟡 / 🟢 |
| **Loại TM** | `baseline` (đang đúng) / `predict` (bug tương lai) |
| **Loại test** | `unit` / `manual` / `e2e` |
| **Chạy khi** | `always` / `fix API-0X` / `fix Entity Y` |

### Bước 5 — Map “fix task → test bắt buộc”

Bảng **Regression trigger** (cuối `test-matrix.md`):

| Sửa trong scope… | TM bắt buộc chạy | API domino |
|------------------|------------------|------------|
| API-02 init dates | TM-02-*, TM-04-* | 02, 03 |
| … | … | … |

BA §9 task **phải** trích TM-ID + Risk ID từ bảng này.

### Bước 6 — Coder verify sau fix

- [ ] Mọi TM-ID BA liệt kê → unit PASS hoặc manual tick
- [ ] API domino (risk-matrix §1) đã chạy
- [ ] Không TM mới fail ngoài scope (nếu fail → regression, quay Coder)

---

## 3. Phase 0 — Bootstrap màn mới

| # | Việc |
|---|------|
| 1 | OP catalog từ khảo sát FE (≥ load, save, search, export tùy màn) |
| 2 | Tạo `test-matrix.md` — mỗi OP critical: **≥1 baseline + ≥2 predict** |
| 3 | `test-case-catalog.md` — D1–D6, tag baseline/predict |
| 4 | Link từ `business-analysis.md` §7 |
| 5 | risk-matrix Risk ID ↔ TM-ID cross-ref |

**Mẫu đầy đủ:** [screens/{screenId}/test-matrix.md](../../projects/financial-app/screens/{screenId}/test-matrix.md)

---

## 4. BA task intake — dùng ma trận

Khi nhận task:

1. Xác định **OP** user đang làm (repro steps)
2. Tra **TM-ID** khớp bug dự đoán
3. §9 output: `Risk ID` + `TM regression: TM-xx, …` + `API domino: …`
4. Deliverable = kỳ vọng cột **Then** của TM tương ứng

**Coder** đọc cùng TM-ID → biết chính xác test nào không được fail sau fix.

---

## 5. Cập nhật khi có bug khách hàng

1. Thêm Case ID vào `business-analysis.md` §2
2. Thêm Risk ID vào `risk-matrix.md` nếu chưa có
3. Thêm dòng TM vào `test-matrix.md` — **bug thật = TM mới**
4. Unit test trong `src/test/java` map `TM-xx` trong comment `@DisplayName` hoặc class doc

---

*Tham chiếu: [standard-fix-process.md](../process/standard-fix-process.md) · [bareme.md](../process/bareme.md)*

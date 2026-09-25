# Ma trận dự đoán bug — BA & Coder (chống sửa ẩu / phá màn)

> **Mục đích:** Trước khi sửa 1 dòng code, BA và Coder **phải** map bug → TM → Risk → domino API.  
> **Cấm:** sửa bừa, sửa hoảng, refactor cả màn, phá API contract, ghi sai DB.  
> Liên kết: [test-case-philosophy.md](./testing/test-case-philosophy.md) · [operation-test-matrix-method.md](./testing/operation-test-matrix-method.md) · `{screenId}/test-matrix.md`

---

## 1. Nguyên tắc — không chấp nhận

| Hành vi | Hậu quả | Agent |
|---------|---------|-------|
| Sửa không map TM/Risk | Regression im lặng | **FAIL Review** |
| Refactor “cho nhanh” ngoài scope | Chết cả màn / API khác | **Cấm** |
| Đổi I/O JSON/Blob không qua BA | FE/BE lệch | **Cấm** |
| Sửa khối 🔒 side-effect export | DB corrupt, log sai | **Cấm** |
| Bỏ qua TM predict 🔴 trong scope | Bug tương lai quay lại | **FAIL Phase 4** |
| Patch thêm file khi test fail | Sửa bậy lan | **Logic gate → quay BA** |

---

## 2. BA — trước GATE (bắt buộc)

```
□ Repro → OP-xx (test-matrix §1)
□ Map TM baseline (hành vi đang đúng cần giữ)
□ Map TM predict 🔴 liên quan (bug có thể phát sinh / đã xảy ra)
□ Risk ID từ risk-matrix
□ API domino §1 — sửa API nào → test API nào
□ Files scope tối thiểu (§5)
□ Out of scope rõ (API/khối 🔒 không đụng)
□ §9 liệt kê TM baseline + TM predict regression
```

**Chưa map được TM** → thêm TM predict vào matrix + catalog trước khi Coder.

---

## 3. Coder — trước mở IDE (bắt buộc)

| # | Đọc | Mục đích |
|---|-----|----------|
| 1 | BA §9 TM + Risk | Biết **được sửa gì** |
| 2 | `test-matrix.md` §3 regression | TM **bắt buộc** sau fix |
| 3 | `test-case-catalog.md` D5 từng TM scope | Bug dự đoán — **không được phá** |
| 4 | `risk-matrix.md` domino + 🔒 | Không chạm side-effect order |
| 5 | `workflow-coder-map.md` § API | Surgical — đúng khối ✅ |

### Coder — trong lúc sửa

| ✅ Được | ❌ Cấm |
|---------|--------|
| Sửa 1–10 dòng trong khối ✅ | Rewrite method/class |
| Guard null / fix branch TM bug | “Tiện” sửa file lân cận |
| Giữ PK / transaction order 🔒 | Đổi thứ tự Generator export |
| Test TM §9 + domino | Comment out validation “tạm” |

---

## 4. Bộ câu hỏi dự đoán bug (mỗi OP — Phase 0 / BA)

Áp dụng pattern P-01…P-10 ([operation-test-matrix-method.md](./testing/operation-test-matrix-method.md)):

| # | Câu hỏi | Nếu YES → TM predict |
|---|---------|----------------------|
| Q1 | OP có **ghi DB** trước khi trả file? | P-04, P-05 — partial write, cancel |
| Q2 | OP có **đổi key/context** (tree, tab)? | P-02 — stale form |
| Q3 | Master thiếu / data lỗi format? | P-01, P-03 — NPE, default im lặng |
| Q4 | PK composite nhiều cột? | P-09 — init row ≠ export row |
| Q5 | Validation chỉ trên FE? | P-08 — bypass API |
| Q6 | 2 user / double-click? | P-07 — AUTONO collision |
| Q7 | File encoding / BOM / zip? | P-06 — bank reject |
| Q8 | Ds/Generator dùng chung nhiều key? | P-10 — fix A phá B |

**Mỗi YES** → ít nhất **1 TM predict** trong matrix + catalog D1–D6.

---

## 5. Ma trận hậu quả nếu sửa sai (Coder đọc trước commit)

| Sửa sai… | Hậu quả nghiêm trọng | TM ví dụ {ScreenId} |
|-----------|----------------------|-----------------|
| API-03 Generator order | DB ghi thiếu / log sai | TM-04-02 🔒 |
| API-04 ghi DB | Double side-effect | TM-04-04 |
| Init GINCD ≠ export | File FD sai ngân hàng | TM-03-01, TM-12-02 |
| Parse tree non-numeric | **NPE cả màn** | TM-01-02 |
| AUTONO concurrent | PK violation | TM-06-02, TM-13-01 |
| Encoding export | File reject | TM-04-01 |
| Bypass validate BE | Data leak / file rỗng | TM-09-01, TM-14-01 |

---

## 6. Khi panic / test fail — làm gì

```
Test fail / logic lạ
      │
      ▼
⛔ DỪNG — không sửa thêm file
      │
      ▼
Đối chiếu catalog D5 — bug dự đoán nào?
      │
      ▼
Fix surgical ĐÚNG TM — hoặc quay BA nếu scope sai
      │
      ▼
Regression TM §9 + domino — không báo xong nếu 🔴 fail
```

**Cấm:** sửa assert cho pass · xóa validation · `@SuppressWarnings` che lỗi nghiệp vụ.

---

## 7. Checklist nhanh (in BA / Coder output)

```markdown
### Bug prediction matching
- OP: OP-0X
- TM baseline giữ: TM-xx
- TM predict không phá: TM-yy (🔴)
- Risk: R… / X…
- Domino API: [01,02,03]
- 🔒 không đụng: …
- Cấm refactor ngoài scope: YES
```

---

*Đọc bắt buộc Phase 1 BA và Phase 2 Coder. Cập nhật S1–S12 khi đổi rule.*

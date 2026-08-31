# Tinh thần test case — financial-app Screen Agent

> **Đọc bắt buộc:** BA (Phase 1) · Coder (Phase 2) · Unit Test (Phase 4)  
> Liên kết: [agent-test-case-rule.md](./testing/agent-test-case-rule.md) · [operation-test-matrix-method.md](./testing/operation-test-matrix-method.md) · [unit-test-vigilance.md](./testing/unit-test-vigilance.md)

---

## 0. Hai tầng thực tế (mọi màn hình)

| Tầng | Thực tế | Hệ quả cho agent |
|------|---------|------------------|
| **A — Baseline** | Code hiện tại **đã được fix**, đang chạy đúng trên production/UAT | Catalog ghi Then (D3/D4) theo **code/UI thực tế** — không đoán ngược |
| **B — Coverage gap** | Tester + Dev **không cover hết** mọi thao tác / master / edge | Ma trận phải **dự đoán case bug tương lai** — không chỉ case đã từng lỗi |

**Hai tầng không mâu thuẫn:**

- Tầng A → regression: khóa hành vi đang đúng  
- Tầng B → predictive TM: cảnh báo chỗ **có thể** vỡ khi sửa / data lạ / user khác path  

Phase 0 bootstrap: viết **đủ cả hai loại TM** trong `test-matrix.md` + `test-case-catalog.md`.

---

## 1. Code hiện tại = baseline đúng (đã fix)

Test case mô tả hành vi **đang chạy đúng** — không phải spec giấy tờ chưa implement.

| ✅ | ❌ |
|----|-----|
| Khảo sát code + UI → ghi Then vào catalog | Viết Then theo “nên như thế này” chưa kiểm tra code |
| Regression TM baseline sau mỗi fix | Bỏ TM vì “chưa từng bug” |
| Surgical fix scope bug | Refactor cả màn “cho sạch” |

---

## 2. Dự đoán case bug tương lai (tester/dev không cover hết)

### Vì sao bắt buộc dự đoán?

- Manual test thường chỉ happy path  
- Dev test thường thiếu master lỗi, concurrent, cancel giữa chừng, bypass FE…  
- Bug **lần đầu** xuất hiện thường đã có trong TM dự đoán — nếu agent làm đúng Phase 0

### Hai loại TM (ghi rõ trong matrix + catalog)

| Loại | Tag | Mục đích | Then (D3/D4) |
|------|-----|----------|--------------|
| **Baseline** | `baseline` | Khóa hành vi **đang đúng** | Theo code hiện tại |
| **Predictive** | `predict` | Bug **có thể** phát sinh — chưa chắc đã lỗi | Kỳ vọng đúng nghiệp vụ + mô tả bug nếu code yếu (D5) |

Phương pháp sinh TM predict: [operation-test-matrix-method.md](./testing/operation-test-matrix-method.md) §2 pattern P-01…P-10 + risk-matrix + business-analysis.

### BA & Coder — đặc biệt lưu ý

| Role | Bắt buộc |
|------|----------|
| **BA** | §9 liệt kê TM baseline **và** TM predict liên quan bug/scope; nếu bug mới không map TM → **thêm TM predict** |
| **Coder** | Đọc TM predict 🔴 trong scope — fix **không được** làm vỡ D5; không “sửa tiện” ngoài TM |
| **Review** | Diff có chạm TM predict 🔴 không? Có refactor ngoài scope không? |

---

## 3. Bug phát sinh → map TM → surgical fix

```
[Bug / task mới]
      │
      ▼
Map OP → TM-ID (baseline hoặc predict)
      │
 ┌────┴─────┐
 │          │
TM có sẵn  TM thiếu → thêm TM predict + catalog
      │
      ▼
BA §9: TM scope + Risk + domino
      │
      ▼
Coder: surgical — chỉ vùng TM
      │
      ▼
Phase 4: regression TM scope; không phá TM ngoài scope
```

---

## 4. Catalog/Then sai sau fix → sửa catalog (BA OK)

| Tình huống | Hành động |
|------------|-----------|
| Hành vi đúng mới ≠ catalog cũ | BA xác nhận → sửa D3/D4 → Java (nếu có) |
| Chỉ đổi implementation, Then giữ | Catalog giữ — test pass |
| Predictive TM: code hiện tại yếu, fix đúng | Cập nhật D3/D4 baseline + giữ D5 làm regression |

---

## 5. Phase 4 Unit Test — **cổng logic** (không sửa bậy cả màn)

Khi đối chiếu catalog từng đoạn D1–D6, nếu phát hiện **đoạn code không hợp lý** (logic sai, contract lệch workflow, fix Coder mâu thuẫn BA):

```
Phát hiện logic không hợp lý tại đoạn X
        │
        ▼
   ⛔ DỪNG — KHÔNG sửa lan sang file/API khác
        │
        ▼
   Quay Phase 1 BA (hoặc Phase 2 Coder nếu BA đã rõ)
        │
        ▼
   BA làm lại scope / Then / TM
        │
        ▼
   Coder fix lại surgical theo BA mới
        │
        ▼
   Phase 4 chạy lại
```

| Phase 4 thấy… | Làm gì | Cấm |
|---------------|--------|-----|
| Assert không khớp catalog nhưng **code Coder đúng BA** | Sửa catalog D3/D4 (BA OK) | Sửa code production cho “test dễ” |
| **Logic Coder sai** vs workflow/coder-map | **Quay BA/Coder** | Patch thêm 10 file cho pass |
| TM predict 🔴 fail sau fix | Regression — quay Coder | Bỏ qua vì “chưa từng bug production” |
| Muốn refactor vì “nhìn xấu” | **Từ chối** — màn chưa bug | Rewrite cả màn |

Chi tiết vigilance: [unit-test-vigilance.md](./testing/unit-test-vigilance.md) § **Logic gate**.

---

## 6. Cấm refactor màn ổn

Màn **chưa phát sinh bug task hiện tại** → không refactor / rewrite rộng.  
Rủi ro: phá hàng chục TM baseline + predict chưa từng được tester chạm.

---

## 7. Tóm tắt một dòng

> **Baseline = code đã fix · Predict = case tương lai tester bỏ sót · Bug→TM · Surgical fix · Unit test là cổng logic — sai thì làm lại BA/Coder, không sửa bậy cả màn.**

---

## 8. Checklist agent (mọi task)

- [ ] TM baseline + TM predict liên quan đã đọc (test-matrix + catalog)
- [ ] Bug/task map được TM-ID
- [ ] Coder diff surgical — không refactor ngoài scope
- [ ] Phase 4: logic lạ → quay BA/Coder, không patch lan
- [ ] Regression TM scope PASS; TM 🔴 predict không bị phá
- [ ] Catalog cập nhật nếu Then đổi (BA OK)

---

## 9. Đồng bộ agent & giao hàng

- Thêm/sửa tinh thần test → [agent-sync-and-delivery.md](./quality/agent-sync-and-delivery.md) **S1–S12**
- **Chỉ user** báo giao hàng — chưa giao = còn lỗi/thiếu

---

*Đọc trước Phase 0 (viết matrix), Phase 1 BA, Phase 4 Test.*

# {SCREEN_ID} — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — dự đoán bug từ thao tác UI, không lệch hướng khi fix.  
> Phương pháp: [rules/operation-test-matrix-method.md](../operation-test-matrix-method.md)  
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | API | Pattern |
|----|---------------|-----|---------|
| OP-01 | Load màn | API-01, 02 | P-01 |
| OP-02 | {…} | | |

---

## 2. Ma trận test chi tiết

### OP-01 — {Mô tả}

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Case | Risk | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|------|------|-----|------|----------|
| TM-01-01 | | | | | | | 🟠 | unit | fix API-01 |

*(Lặp cho OP-02 … OP-0N)*

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc | API domino |
|-----------|-------------|------------|
| API-01 | TM-01-*, TM-02-01 | 01, 02 |
| | | |

---

## 4. Map TM ↔ Gradle / manual

| TM-ID | `./gradlew test{ScreenId}` | Manual E2E |
|-------|----------------------------|------------|
| TM-01-01 | `*TestClass*` | — |

---

## 5. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R… / X…
```

**Coder sau fix:**

- [ ] Chạy TM BA liệt kê
- [ ] `./gradlew test{ScreenId}` PASS
- [ ] Không TM 🔴 fail

---

Mẫu đầy đủ: [screens/{screenId}/test-matrix.md](./test-matrix.md)

# {SCREEN_ID} — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 1. Sơ đồ phụ thuộc API

```mermaid
flowchart LR
  A01[API-01] --> A02[API-02]
  A02 --> A03[API-03]
  {Vẽ thêm theo khảo sát}
```

| Sửa API | API domino | Test tối thiểu |
|---------|------------|----------------|
| 01 | | |
| 02 | | |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm API scope | Map API-0X | Chỉ file coder-map § đó |
| X-03 | Phá I/O contract | Deliverable field | Không đổi DTO shape |
| X-08 | Regression cả màn | §9 API regression | test{ScreenId} + manual |

---

## 3. Ma trận theo API

### API-01 — {path}

**Lưu đồ node → Risk ID → Coder # → BA confirm → Coder allowed**

| Risk ID | Lưu đồ node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|-------------|---------|-------------|-------------|-------|
| R01-01 | | | | | 🔒/⚠️/✅ |

*(Lặp API-02 … API-0N)*

---

## 4. Entity dùng chung

| Entity | API | Rủi ro | BA | Coder |
|--------|-----|--------|-----|-------|
| | | | | |

---

## 5. BA §9 template

- Risk ID: R…
- API regression: …
- I/O contract: giữ / đổi …
- 🔒 không đụng: …

---

## 6. Coder checklist

- [ ] Risk ID ↔ diff match
- [ ] API domino tested
- [ ] test{ScreenId} PASS

---

Mẫu đầy đủ: [screens/{screenId}/risk-matrix.md](./risk-matrix.md)

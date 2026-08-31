# Phase 4 Unit Test — Cảnh giác từng đoạn (VIGILANCE)

> **Tinh thần test:** [test-case-philosophy.md](./testing/test-case-philosophy.md) — baseline hiện tại, map bug→TM, sửa catalog nếu Then đổi, cấm refactor màn ổn.  
> Khi vào Phase 4, agent **KHÔNG** viết test theo cảm tính.  
> Mở **`test-matrix.md` + `test-case-catalog.md`** → xử lý **từng TM → từng đoạn D1–D6**.

---

## 1. Trước khi gõ code test

```
□ Đọc BA §9 — danh sách TM regression (chỉ scope task)
□ Mở test-matrix.md — hàng TM tương ứng (Then, Bug dự đoán, Risk)
□ Mở test-case-catalog.md — 6 đoạn D1–D6 cho từng TM
□ Mở risk-matrix §1 — API domino phải giữ
□ Xác định: TM này unit / manual / e2e (cột Test trong matrix)
```

**Cấm:** viết `*Test.java` cho TM `manual`/`e2e` — tick manual trong báo cáo.

---

## 2. Vòng lặp theo TM (bắt buộc)

Với **mỗi** TM-ID trong BA §9:

### Bước V1 — Đoạn D1 (Điều kiện)

- Data/master nào cần? (layout, 締め日, key family…)
- Arrange trong test **phản ánh đúng** D1 — không data “dễ pass” sai nghĩa

### Bước V2 — Đoạn D2 (When / hành vi)

- API/layer nào? Khớp workflow § API
- Act gọi đúng khối code Coder đã sửa

### Bước V3 — Đoạn D3–D4 (Then — tách từng assert)

| Một Then = một assert (hoặc một nhóm assert liên quan) |
|----------------------------------------------------------|

- Ghi trước: “Assert X vì catalog D3”
- **Không** gộp nhiều Then thành 1 test mơ hồ

### Bước V4 — Đoạn D5 (Bug dự đoán / baseline)

- Catalog D3/D4 mô tả hành vi **đang đúng** — test khóa baseline đó
- Bug fix: test phải **fail trước fix, pass sau** (hoặc catalog cập nhật nếu Then đổi — [test-case-philosophy.md](./testing/test-case-philosophy.md) §3)
- **Không** đổi assert/catalog chỉ vì refactor — phải có BA xác nhận Then mới

### Bước V5 — Đoạn D6 (Domino)

- Sau Act, field/API phụ thuộc còn đúng?
- Nếu sửa API-02 → chạy tối thiểu 1 assert liên quan API-03 payload (hoặc BA ghi out-of-scope)

### Bước V6 — Chạy & báo cáo

```bash
cd uks.be/financial-app && ./gradlew test{ScreenId}
```

| TM-ID | D3/D4 assert | PASS/FAIL | Manual? |
|-------|--------------|-----------|---------|

---

## 3. Checklist cảnh giác (không bỏ sót)

| # | Câu hỏi | Nếu NO → |
|---|---------|----------|
| C1 | Mỗi TM BA §9 đã có dòng báo cáo? | Quay lại V1 |
| C2 | Mỗi assert map được catalog D3/D4? | Tách test |
| C3 | Risk ID trong catalog khớp diff? | Đọc lại risk-matrix |
| C4 | Có test TM ngoài scope BA? | Xóa / tách PR |
| C6 | Chỉ manual mà viết unit giả? | Báo manual tick |
| C7 | Refactor ngoài scope bug trên màn chưa lỗi? | **Cấm** — [test-case-philosophy.md](./testing/test-case-philosophy.md) §6 |
| C8 | Catalog D3/D4 lệch code sau fix mà chưa sửa catalog? | Sửa catalog + BA OK |
| C9 | Logic Coder **không hợp lý** vs workflow/catalog? | **Quay BA/Coder** — [test-case-philosophy.md](./testing/test-case-philosophy.md) §5 |
| C10 | Sửa thêm file/API để “test pass” ngoài BA scope? | **Cấm** — surgical only |

---

## 4. Logic gate — Phase 4 không sửa bậy cả màn

Khi vigilance D1–D6 phát hiện **đoạn code không hợp lý**:

| Dấu hiệu | Hành động |
|----------|-----------|
| Fix Coder mâu thuẫn `workflow-coder-map` / BA Then | ⛔ Dừng → báo Review → **quay Phase 1 BA** |
| Assert đúng catalog nhưng catalog sai spec user | Quay BA — sửa catalog + GATE lại |
| Muốn sửa thêm 3 API “cho chắc” | **Cấm** — chỉ TM + domino BA §9 |
| TM predict 🔴 fail | Regression — quay Coder surgical, không rewrite |

**Output bắt buộc khi trigger logic gate:**

```markdown
### Logic gate triggered
- TM: TM-xx-xx
- Đoạn: D2/D3 — mô tả không hợp lý
- Quyết định: quay BA | quay Coder
- Cấm: patch lan file ngoài BA §5
```

---

## 5. Khi nào mới tạo file Java

| Tình huống | Hành động |
|------------|-----------|
| Task fix bug/enhancement, BA §9 có TM unit | Viết/cập nhật `*Test.java` **minimal** |
| Phase 0 bootstrap | **Không** tạo Java |
| TM chỉ manual | Không Java — E2E checklist |
| Chưa có task | **Không** tạo Java |

---

## 6. Output Phase 4 (bắt buộc)

```markdown
## Unit Test Report — {SCREEN_ID}

### TM scope (BA §9)
- TM-01-01, TM-04-01, ...

### Per-TM vigilance
| TM | D1 | D3/D4 asserts | D5 regression | D6 domino | Result |
|----|----|--------------|--------------|-----------|--------|
| TM-01-01 | layout OK | 3 asserts | R01-03 | — | PASS |

### Gradle
- Command: `./gradlew test{ScreenId}`
- Result: BUILD SUCCESSFUL / FAILED

### Manual TM (nếu có)
- TM-01-03: [ ] tick
```

---

*Liên kết: [agent-test-case-rule.md](./testing/agent-test-case-rule.md) · [test-standards.md](./testing/test-standards.md)*

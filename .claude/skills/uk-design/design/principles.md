# Core design principles

> Canonical rule: [`../RULES.md`](../RULES.md) §2 (SIMP / COMPLEXITY / HIER).
> Đây là phần diễn giải + lý do. Khi sửa rule → sửa **cả hai**, hoặc chỉ RULES.md nếu rule giữ nguyên.

---

## 1. Thứ tự quyết định (bất di bất dịch)

```text
BUSINESS TASK → INFORMATION HIERARCHY → USER FLOW
  → COMPONENT RELATIONSHIP → SPATIAL RELATIONSHIP
  → VISUAL HIERARCHY → INTERACTION → CSS
```

**Cấm:** `COMPONENT → ghép → container → spacing → screen`.
Không hỏi *"component đặt ở đâu?"* — hỏi *"user cần hiểu/thao tác theo thứ tự nào, và bố trí nào làm thứ tự đó tự nhiên nhất?"*

---

## 2. Priority stack

```text
USER TASK CLARITY
  > INFORMATION COMPLETENESS
  > VISUAL BEAUTY
  > SCREEN COUNT REDUCTION
```

Khi phải chọn giữa "nén vào 1 màn" và "tách nhiều màn tập trung" → **tách**. Burden of proof đè lên màn phức tạp.

---

## 3. SIMP — Kinjirou Simplicity (P0)

Lấy tinh thần *task focus · progressive disclosure · predictability* của Kinjirou.
**KHÔNG** clone màu / chrome / branding / màn hình Kinjirou.

| ID | Tóm tắt |
|----|----------|
| SIMP-001 | 1 màn = 1 việc chính. Nhiều việc độc lập → tách (màn con / tab / modal / drill / panel) |
| SIMP-002 | Bắt đầu từ task + input + output + action. Không bắt đầu từ "toàn diện" |
| SIMP-003 | Thêm khối mới → trả lời WHY trên màn này. Không có lý do → không đặt |
| SIMP-004 | Removal pass: bỏ hết thừa, kiểm tra còn hiểu task không |
| SIMP-005 | Viewport đầu trả lời 4 câu: ở đâu · đang làm gì · cần gì · tiếp theo gì |
| SIMP-006 | Trên-fold ≠ tất cả. L4/L5 được scroll / tab / drill |
| SIMP-007 | Drill-down thay dump đồng thời |
| SIMP-008 | 9 trigger tách màn (xem RULES.md) |
| SIMP-009 | Nav beats super-dashboard. Không gộp domain chỉ để giảm số màn |
| SIMP-010 | Đơn giản ≠ trống — không bỏ chức năng bắt buộc |

### Justification model (không có "max" cứng)

Mỗi khối lớn ghi lại: **purpose · câu hỏi trả lời · quyết định hỗ trợ · level · vì sao hiển thị**.
Yếu → MOVE / COLLAPSE / DRILL / REMOVE.

---

## 4. COMPLEXITY-001 — C1…C4

| Class | Ý nghĩa | Hành động |
|-------|---------|-----------|
| **C1** | Đơn giản | Làm |
| **C2** | Vừa | Làm |
| **C3** | Phức tạp | Phải **biện minh bằng ghi** tại sao gộp còn hợp lý hơn tách |
| **C4** | Quá phức tạp | **Redesign IA — KHÔNG polish** |

Tín hiệu C4: nhiều task độc lập + nhóm không liên quan cùng fold + chuyển đổi nhiều + mật độ cao + hierarchy yếu.

---

## 5. FINAL-SIMP-TEST (gate P0)

Chạy trước khi PASS:

- [ ] Mô tả được bằng **1 câu**
- [ ] **1** việc chính
- [ ] Primary rõ ràng
- [ ] Next action rõ
- [ ] Phần không liên quan đã tách
- [ ] Còn bỏ được gì không?
- [ ] Detail đi qua drill chứ không phải dump
- [ ] Không card/chart/tab thừa
- [ ] **Không** phải dashboard+report+table+workflow cùng lúc
- [ ] Cảm giác "công cụ tập trung", không phải slide PPT
- [ ] Tách thêm có giúp không?
- [ ] **Bớt 20–30% có tốt hơn không?** → YES = **NOT READY — đơn giản lại**

---

## 6. HIER — Hierarchy

### Evidence stack (L0–L5)

```text
L0 Context (kỳ, tiền tệ, filter)
L1 Primary decision / status
L2 Primary evidence (1 viz hoặc primary table)
L3 Explanation (driver, why)
L4 Supporting detail
L5 Raw data
```

### Task simplicity stack (T1–T5)

```text
T1 Việc hiện tại
T2 Thông tin bắt buộc
T3 Hành động chính
T4 Thông tin hỗ trợ
T5 Chi tiết tuỳ chọn
```

| ID | Rule |
|----|------|
| HIER-001 | Trọng số giảm dần L1/T1 → L5/T5 |
| HIER-002 | **Cấm** T4/T5 cùng trọng số với T1/T2 |
| HIER-003 | Test mắt nhe: chỉ thấy "card card card" → hỏng hierarchy |
| HIER-005 | Overview = *what* · Analysis = *why* · Detail = *which* · Action = *what to do* |
| HIER-006 | Màn composite: gán role PRIMARY/SUPPORTING/CONTEXTUAL/DETAIL/ACTION; **một** anchor |

---

## 7. PRIORITY KHI RULE XUNG ĐỘT

```text
1. Business correctness
2. User task clarity
3. Information hierarchy
4. UK Grammar
5. Financial UI rules
6. Existing design system
7. Visual consistency
8. Implementation convenience   ← LAST
```

Ngoài [`../RULES.md`](../RULES.md) §7 Conflict register: **không** âm thầm chọn — phải ghi bằng chứng.

---

## 8. RULE EVOLUTION — trước khi thêm bất kỳ rule nào

Các luật này là **quy trình siết rule** — dùng chúng để giữ `RULES.md` nhỏ và mạnh.

| ID | Luật |
|----|------|
| AUTH-04 | **Abstraction Test** — bắt buộc trước khi thêm rule |
| AUTH-05 | Một rule = một ID = một nơi. Không tạo parallel "design authority" |
| AUTH-06 | Rule được phép `KEEP / UPDATE / REPLACE / REMOVE / MERGE` — bất kỳ hướng nào |
| AUTH-07 | Đổi phạm vi rule (Vue ↔ SPA, Lane C ↔ E) → **bắt buộc** ghi vào `RULES.md` §7 Conflict register |

### AUTH-04 — Abstraction Test

1. Rule cũ nào đã phủ cùng ý chưa? → **MERGE**, không thêm.
2. `LAW.md` đã nói chưa? → không thêm trùng.
3. Áp dụng được >1 màn không? Nếu chỉ 1 màn → ghi vào note màn đó, **không thành rule**.
4. Có WHEN/MUST/không-MUST + VALIDATION không? Không → chưa phải rule.
5. Có ví dụ / anti-example không? Không → chưa sẵn sàng.

> 5 rule cùng ý → **MERGE**. Rule không quyết định được gì → **REMOVE**.
> Mục tiêu sau mỗi wave: **ít rule hơn, mạnh hơn.**

### AUTH-06 — Rule disposition

Khi sửa rule trong `RULES.md`, ghi disposition: `KEEP` · `UPDATE` · `REPLACE` · `REMOVE` · `MERGE` · `WEAKEN` · `STRENGTHEN`.
Rule format chuẩn: `WHEN / IF / THEN / BECAUSE / EXCEPTION / EVIDENCE`.

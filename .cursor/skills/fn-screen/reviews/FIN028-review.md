# FIN028 — UX Critical Review (BASELINE)

> **Status:** `BASELINE` — scaffold từ doc/content. **Không** phải gold (chỉ FIN009* đạt Critical+Visual ≥5 vòng + 2 clean).  
> Surface hint: `Click` · Title: FIN028 — UX/UI Spec (Screen)  
> Khi chạm surface: chạy skill `generate-screen-review` → thay file này bằng gold.

---

## Recursive Rounds

### Round 1 — Orientation (baseline)
**Câu hỏi ngược:** User làm gì đầu tiên?  
**Phát hiện (seed):** Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |  
Checklist R17: hero = question-only? Actions after data?

### Round 2 — Cognitive / museum (baseline)
**Câu hỏi ngược:** Museum / note trùng Focus?  
**Seed goals:**
- (chưa trích được mục tiêu — đọc lại doc khi gold)

### Round 3 — Actions & clicks (baseline)
**Câu hỏi ngược:** Primary vs util? Modal Result trùng Focus?  
**Seed risks:**
- (chưa trích risk — verify khi touch)

### Round 4 — 30s / empty / keyboard (baseline)
**Câu hỏi ngược:** 30s path? Skeleton? Leave-guard DirtyTime?  
**Phát hiện (seed):** Chưa audit runtime — đánh dấu khi touch SPA.

### Round 5 — Challenge (baseline)
**Câu hỏi ngược:** Bỏ Mode? Gộp Result? Progressive disclosure jargon?  
**Phát hiện (seed):** Áp checklist R16–R18 / R20 / R25 khi mở màn.

### Round 6 — Re-scan (stop candidate — baseline only)
**Kết quả:** Baseline không claim “2 clean rounds”. **STOP scaffold** — bắt buộc gold khi chạm.

### Round 7 — Reserved for gold
_(trống)_

---

## UX Problems (seed — verify on touch)

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| P01 | Chưa có hierarchy Primary/Util đã chứng minh trên runtime | Baseline chưa mở SPA | Có thể lệch R17 | High |
| P02 | Timebar / Mode / Grain có thể thừa với grain ≤1 | R18 chưa audit per-surface | Cognitive | Medium |
| P03 | Jargon / meta có thể museum | R16 chưa verify | Understandability | Medium |

---

## Business Problems (seed)

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| B01 | Decision question chưa gắn decision record | Content/doc gap hoặc chưa map CTA | Không lưu quyết định | Medium |

---

## Cognitive Load Analysis

| Zone | Load | Why |
|------|------|-----|
| Hero/question | TBD | Có câu hỏi — verify lean5 |
| Controls | TBD | R18 batch |
| Data / Position | TBD | R20/R25 |
| Actions | TBD | After-data? |

---

## Redundant / Missing (seed)

| Item | Note |
|------|------|
| Result modal vs Focus | Verify like FIN009 |
| Notes dưới bảng | Museum? |
| Skeleton / empty | Spec khi API |

Content blocks hint:
| (blocks TBD) | Đọc content khi gold |

---

## Visual Quality Review — BASELINE

> Chưa chạy 8-field Visual rounds. Khi gold: Layout · Scroll · Balance · Density · Comfort · Consistency · Adaptive; mỗi issue đủ 8 trường; stop sau 2 clean.

| Dimension | Seed note |
|-----------|-----------|
| Layout | Tab flush / panel border chỉ khi split (R25/R20) |
| Scroll | Một scroll owner |
| Balance | Actions sau data |
| Density | lean5 |
| Comfort | Không nested border kép |
| Consistency | Control Grammar |
| Adaptive | Mobile fold |

---

## Disposition

| Field | Value |
|-------|-------|
| Depth | BASELINE (not Depth=5 gold) |
| Next | `generate-screen-review` on touch |
| Gold reference | `FIN009-review.md` |

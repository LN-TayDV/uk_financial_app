# FIN009A — UX Critical Review (Modal Kết quả)

> Độc lập với M009-review · Giả định modal này **có thể không cần tồn tại**

## Recursive Rounds

| Round | Câu hỏi ngược | Phát hiện mới |
|-------|---------------|---------------|
| 1 | User mở A để làm gì mà L1 chưa có? | Nội dung ≈ Focus — dư |
| 2 | Có thể bỏ modal? | Có — inline Focus đủ |
| 3 | 30s path? | Thêm 2 click (mở+đóng) vô ích |
| 4 | Keyboard / empty? | Empty nếu Focus thiếu — thiếu empty copy riêng |
| 5 | Multi-tab? | Snapshot có thể stale vs L1 DirtyTime — thiếu banner |
| 6 | Issue mới? | Không |
| 7 | Issue mới? | Không → **STOP** |

---

## UX Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| A-P01 | Modal trùng L1 Focus | Action Result luôn được ensure | Click thừa, nhiễu IA | **Critical** |
| A-P02 | Không affordance “đây chỉ đọc lại” | Title chung “Kết quả” | User tưởng có số mới | **High** |
| A-P03 | Snapshot stale không báo | Copy-on-open không listen DirtyTime | Đọc kết luận cũ | **High** |
| A-P04 | Size lock cho nội dung ngắn | R19 áp mọi modal | Khoảng trắng lớn | **Medium** |

---

## Business Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| A-B01 | Không ghi nhận quyết định | Result chỉ echo copy | Không audit quyết định | **High** |
| A-B02 | Không phân biệt “kết luận hệ thống” vs “kết luận user” | Một khối text | BA/QA khó test | **Medium** |

---

## Cognitive Load Analysis

Thấp về nội dung, **cao về quyết định có nên mở** — chính sự tồn tại của A tăng load trên L1 (thêm 1 action).

---

## Redundant Components

Toàn bộ body Result nếu Focus L1 visible → **đề xuất deprecate FIN009A**.

---

## Missing Components

- Stale snapshot banner  
- CTA “Chuyển sang Thử giả định” (nếu giữ A)  
- Decision capture controls (nếu biến A thành “chốt quyết định”)

---

## Missing Business Rules

- Nếu giữ A: mở A khi Focus collapsed only  
- Stale nếu `parent.lastAppliedAt > snapshot.at` → warn  

---

## Missing Validation

Snapshot null → ERR_NO_PARENT (đã có) · thiếu stale check  

---

## Workflow Optimization

**Bỏ A** → 0 click.  
Hoặc đổi A thành “Chốt quyết định” (1 bước lưu) thay vì echo.

---

## UI Simplification

Deprecate · hoặc form 3 radio + Ghi nhận.

---

## Information Architecture

L1 Focus = result. Modal A không nằm trên critical path.

---

## Priority

Critical: A-P01 · High: A-P02, A-P03, A-B01 · Medium: còn lại

---

## Improvement Proposal

| ID | Proposal |
|----|----------|
| A-IP01 | Remove ensureBtn Result trên CFO-02 **hoặc** |
| A-IP02 | Đổi FIN009A = Decision Capture (Có/Không/Theo dõi) + persist |
| A-IP03 | Nếu giữ echo: thêm stale banner + link mở M009B |

---

## Persona Simulation

- **Mới:** Bấm Kết quả vì tưởng bắt buộc → thất vọng không có gì mới  
- **CFO nhanh:** Không bao giờ mở A  
- **QA:** Khó assert khác biệt A vs Focus  
- **Keyboard:** Thêm stop tab không cần thiết  

---

## Challenge Log

| Decision | Challenge |
|----------|-----------|
| Tồn tại modal Result | Bỏ được không? **Có.** Gộp Focus? **Nên.** Wizard? Không. AI? Có thể summarize L1 không cần A. |

---

## Visual Quality Issues

### Visual Rounds
V1 Layout: modal lớn / nội dung ngắn → whitespace dư · V2 Scroll: không cần scroll nhưng shell có thể vẫn lock height · V3 Hierarchy: không có điểm nhấn số · V4 Adaptive: md/lg size trống · V5 Consistency: OK token · V6–V7: không issue mới → **STOP Visual**

### V-FIN009A-01
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009A-01 |
| Severity | **High** |
| Location | `.fd-mflow__live` / dialog body |
| Current Behavior | Size-lock tạo khung cao; nội dung text ngắn → vùng trống lớn |
| Expected Behavior | Size theo nội dung (sm) hoặc deprecate modal |
| Root Cause | R19 measure max áp cả result ngắn |
| UX Impact | Cảm giác “rỗng”, mất balance |
| Improvement Proposal | A-IP01 deprecate hoặc force size `sm` |

### V-FIN009A-02
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009A-02 |
| Severity | **Medium** |
| Location | Live frame |
| Current Behavior | Có thể xuất hiện scrollbar dọc dù text < viewport |
| Expected Behavior | Không scrollbar khi content < max |
| Root Cause | min-height/flex fill |
| UX Impact | Scroll giả |
| Improvement Proposal | `overflow:auto` chỉ khi `scrollHeight > clientHeight` |

---

## Stop Record

Critical R6–7 sạch · Visual V6–V7 sạch · STOP. Khuyến nghị: **không ship A như hiện tại**.

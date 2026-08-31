# FIN009D — UX Critical Review (Modal Hướng dẫn)

> Howto · Độc lập

## Recursive Rounds

| Round | Câu hỏi ngược | Phát hiện mới |
|-------|---------------|---------------|
| 1 | Newbie mở D thay vì đọc UI? | Khi L1 rối — D là triệu chứng P01 M009 |
| 2 | D có làm user xong việc không? | Không — chỉ đọc; thiếu CTA sang Sim |
| 3 | Có nên contextual tip thay modal? | Nên coachmarks lần đầu |
| 4 | Nội dung generic vs màn? | Template dùng chung — thiếu DSCR/headroom |
| 5 | Phiền notification? | Mở nhầm từ hàng 4 actions |
| 6 | Mới? | Không |
| 7 | Mới? | Không → **STOP** |

---

## UX Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| D-P01 | Hướng dẫn generic | Một template decision | Không giải Z″/headroom | **High** |
| D-P02 | Không CTA tiếp theo | Chỉ Đóng | Dead-end | **Medium** |
| D-P03 | Trùng vai trò với Result | Cả hai “đọc chữ” | Nhầm A/D | **Medium** |
| D-P04 | Không “không hiện lại” | Không preference | Phiền | **Low** |

---

## Business Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| D-B01 | Không neo chính sách/CT | Howto UX-only | Kế toán không tin | **Medium** |

---

## Cognitive Load Analysis

Thấp nếu ngắn; **cao trên L1** vì chiếm 1 slot action.

---

## Redundant Components

Nếu có coachmark lần đầu → modal D ít cần trên daily path.

---

## Missing Components

- CTA «Thử giả định»  
- Checkbox «Không hiện lại»  
- Đoạn 3 bullets riêng CFO-02  
- Link Explain Z″  

---

## Missing Business Rules

- First-visit → tip; return visit → ẩn D khỏi primary row  

---

## Missing Validation

none critical  

---

## Workflow Optimization

L1 primary không gồm D; D trong menu Khác hoặc `?` header.

---

## UI Simplification

3 bullets + 1 CTA Sim + Đóng.

---

## Information Architecture

Help = icon header · không ngang hàng Sim.

---

## Priority

High: D-P01 · Medium: D-P02, D-P03, D-B01 · Low: D-P04

---

## Improvement Proposal

| ID | Proposal |
|----|----------|
| D-IP01 | Copy riêng MAIN-CFO-02 (DSCR/headroom/Sim) |
| D-IP02 | CTA mở M009B |
| D-IP03 | Move entry khỏi primary actions → icon |
| D-IP04 | localStorage dismiss |

---

## Persona Simulation

- **Mới:** Cần D — nhưng thất vọng vì generic  
- **Lâu năm:** Không mở  
- **Keyboard:** Muốn `?` rồi Esc  

---

## Challenge Log

| Decision | Challenge |
|----------|-----------|
| Modal howto | Coachmark thay? **Nên cho lần đầu.** Bỏ? Được với UI tự giải thích (IP01 M009). |

---

## Visual Quality Issues

### Visual Rounds
V1: modal text — whitespace OK nếu sm · V2: không cần scroll · V3: hierarchy list rõ · V4: comfort OK · V5: adaptive OK · V6–V7: không mới → **STOP Visual**

### V-FIN009D-01
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009D-01 |
| Severity | **Low** |
| Location | Dialog size vs 3–5 bullets |
| Current Behavior | Có thể mở rộng hơn nội dung (whitespace) |
| Expected Behavior | size `sm` cố định |
| Root Cause | default md |
| UX Impact | Hơi trống — không chặn task |
| Improvement Proposal | force sm cho howto |

### V-FIN009D-02
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009D-02 |
| Severity | **Medium** |
| Location | L1 entry (không phải trong modal) |
| Current Behavior | Nút Hướng dẫn chiếm slot ngang hàng primary — ảnh hưởng balance L1 |
| Expected Behavior | Icon `?` góc header |
| Root Cause | Top-actions parity |
| UX Impact | Visual weight L1 lệch (xem V-M009-01) |
| Improvement Proposal | D-IP03 |

---

## Stop Record

Critical R6–7 · Visual V6–V7 sạch · STOP.

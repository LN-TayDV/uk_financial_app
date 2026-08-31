# FIN009B — UX Critical Review (Modal Thử giả định)

> Sim utilization · Độc lập M009

## Recursive Rounds

| Round | Câu hỏi ngược | Phát hiện mới |
|-------|---------------|---------------|
| 1 | Việc đầu tiên trong modal? | Slider — OK; context paragraph dài |
| 2 | Quá nhiều viz? | Impact + KPI×3 + Chart + Series table = 4 vùng số cùng một giả định |
| 3 | Có thể bỏ vùng nào? | Series lịch sử trùng M009C; KPI trùng cột Impact |
| 4 | Undo / Preview / Confirm đóng khi DirtySim? | Thiếu Undo; đóng = mất draft không confirm |
| 5 | 1M rows / slow chart / offline? | Chart 180px cố định — OK quy mô; thiếu chart error; không retry |
| 6 | Mới? | Không |
| 7 | Mới? | Không → **STOP** |

---

## UX Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| B-P01 | 4 lớp output cho 1 slider | Demo “đủ đồ” | Cognitive overload trong modal | **Critical** |
| B-P02 | Đóng mất draft không Confirm | Close = discard im lặng | Mất thao tác | **High** |
| B-P03 | Không Undo slider | Không lịch sử giá trị | Lệch tay phải reset thủ công | **Medium** |
| B-P04 | Context paragraph jargon dài | Copy BA | Che slider | **Medium** |
| B-P05 | Forecast row italic dễ hiểu nhầm là thật | Style only | Quyết định sai | **High** |
| B-P06 | Không label “nháp — chưa ghi L1” | Thiếu state chip | Tưởng đã áp lên màn | **High** |

---

## Business Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| B-B01 | Công thức util→DSCR không neo CT trong modal | Chỉ demo JS | Audit không tái lập | **High** |
| B-B02 | Không so với ngưỡng bank riêng | Một threshold cứng | Sai ngữ cảnh TCTD | **Medium** |
| B-B03 | Không Commit path (chỉ future) | Demo | Không biến sim thành quyết định | **Medium** |

---

## Cognitive Load Analysis

Slider = low. **Output stack** = high (KPI+Impact+Chart+Table). Nên: Slider → Impact (primary) → Chart optional → Series link “Xem kiểm chứng” mở C.

---

## Redundant Components

- KPI tiles nếu Impact đã có cùng metric  
- Series table đầy đủ (chuyển C)  
- Legend dài nếu chỉ 2 series  

---

## Missing Components

- Chip «Nháp»  
- Confirm đóng khi DirtySim  
- Undo / Reset 72%  
- Chart error state  
- Link neo CT #399  

---

## Missing Business Rules

- util≥95% ⇒ warn “sát trần”  
- dscrSim &lt; 1.25 ⇒ status danger + disable Commit (future)  
- DirtySim + parent DirtyTime ⇒ block Commit  

---

## Missing Validation

- Non-numeric calc → ERR_SIM_CALC (có)  
- Missing chart host  
- Slider step accessibility (keyboard arrows)  

---

## Workflow Optimization

Open → kéo slider → đọc **một** Impact → Đóng/Commit.  
Bỏ bắt buộc đọc 4 vùng.

---

## UI Simplification

1. Default: slider + Impact + 1 KPI headroom.  
2. Chart/Series trong disclosure «Đồ thị & chuỗi».  
3. Banner «Nháp — đóng sẽ hủy».  

---

## Information Architecture

```
FIN009B
  Banner nháp
  Slider
  Impact (primary)
  [ ] Đồ thị & chuỗi
  Actions: Reset · (Future Commit) · Đóng
```

---

## Priority

Critical: B-P01 · High: B-P02, B-P05, B-P06, B-B01 · Medium: còn lại

---

## Improvement Proposal

| ID | Proposal |
|----|----------|
| B-IP01 | Collapse chart+series mặc định |
| B-IP02 | Confirm on close if DirtySim |
| B-IP03 | Chip Nháp + Reset |
| B-IP04 | Forecast badge «Ước tính» không chỉ italic |
| B-IP05 | data-fd-formula-refs trên impact caption |

---

## Persona Simulation

- **CFO nhanh:** Kéo slider nhìn headroom — bị phân tán bởi bảng chuỗi  
- **Kế toán:** Hỏi công thức — không thấy neo  
- **Mới:** Đóng mất số — bối rối  
- **Keyboard:** Range input OK nếu focus; thiếu Confirm trap  
- **Mobile:** 4 khối → scroll dài  

---

## Challenge Log

| Decision | Challenge |
|----------|-----------|
| Pair Impact‖Chart | Bỏ chart? Vẫn hiểu qua Impact. Gộp? Disclosure. |
| Series trong B | Chuyển C? **Có.** |
| No Commit | Wizard quyết định sau sim? Optional. |

---

## Visual Quality Issues

### Visual Rounds
V1: 4 khối stacked — dày · V2: nested scroll risk (live + table-wrap + chart) · V3: Impact‖Chart cân nhưng series dưới làm lệch balance · V4: slider OK comfort · V5: zoom 150% chart 180px cứng có thể clip · V6–V7: không mới → **STOP Visual**

### V-FIN009B-01
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009B-01 |
| Severity | **Critical** |
| Location | Modal live stack (KPI + Impact + Chart + Series) |
| Current Behavior | Bốn vùng số full-width xếp dọc — density cao, phải cuộn trong live |
| Expected Behavior | Slider + Impact (+1 KPI); chart/series collapse |
| Root Cause | Demo “đủ viz” |
| UX Impact | Nested scroll; mất hierarchy |
| Improvement Proposal | B-IP01 |

### V-FIN009B-02
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009B-02 |
| Severity | **High** |
| Location | Series `.table-wrap` trong live đã scroll |
| Current Behavior | Double scrollbar (live + table) khi nhiều hàng |
| Expected Behavior | Một scroll owner; table fit hoặc chỉ table scroll khi > max |
| Root Cause | Nested overflow |
| UX Impact | Cuộn khó, đọc đứt đoạn |
| Improvement Proposal | Series → disclosure hoặc chỉ `overflow` một cấp |

### V-FIN009B-03
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009B-03 |
| Severity | **Medium** |
| Location | Chart `height:180px` cố định |
| Current Behavior | Trên 2K/4K chart nhỏ; zoom 150% có thể chật pair |
| Expected Behavior | Min-height token + flex pair share |
| Root Cause | Inline height |
| UX Impact | Mất cân Impact‖Chart |
| Improvement Proposal | CSS `min-height: var(--fd-chart-min)` + pair stretch |

### V-FIN009B-04
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009B-04 |
| Severity | **Medium** |
| Location | Context paragraph trên slider |
| Current Behavior | Đoạn dài chiếm whitespace phía trên control chính |
| Expected Behavior | 1 dòng + «Chi tiết» |
| Root Cause | Copy BA |
| UX Impact | Slider bị đẩy xuống fold |
| Improvement Proposal | Rút context |

---

## Stop Record

Critical R6–7 · Visual V6–V7 sạch · STOP. Ship: B-IP01–B-IP04 + V-FIN009B-01/02.

# FIN009 — UX Critical Review

> Surface: `MAIN-CFO-02` L1 · Pack độc lập · **Không** chấp nhận thiết kế hiện tại là đúng  
> Roles applied: UX · UI · BA · Developer · QA · End User (CFO)

---

## Recursive Rounds

### Round 1 — First action & orientation
**Câu hỏi ngược:** User làm gì đầu tiên? Có biết thao tác ở đâu không?  
**Phát hiện mới:** Top actions trông như 4 “tab” ngang (Kết quả / Thử… / Số kiểm chứng / Hướng dẫn) cạnh Position — user mới không biết đâu là việc chính vs đọc số. Timebar (grain/mode/dates/presets/Áp dụng) chiếm hàng ngay dưới, tranh chú ý với câu hỏi.

### Round 2 — Cognitive load & museum
**Câu hỏi ngược:** Có nhìn quá nhiều thông tin không? Thông tin nào không cần ngay?  
**Phát hiện mới:** Hai khối note L1 («Headroom covenant đang thu hẹp…», «Việc nên xem xét tiếp») — museum / copy trùng Focus + evidence. Meta header 3 span (kỳ · phạm vi jargon DSCR/Z″ · nguồn) tăng jargon (R16 risk).

### Round 3 — Duplicate actions & clicks
**Câu hỏi ngược:** Hai nút cùng việc? Thao tác >3 click?  
**Phát hiện mới:** «Kết quả» (FIN009A) gần trùng nội dung Focus conclusion đã hiện L1 → modal dư. CTA Focus + top-actions cùng mở Sim. Time Apply = thêm 1 click sau preset (có thể auto-apply preset).

### Round 4 — 30s / keyboard / empty / slow
**Câu hỏi ngược:** Chỉ 30 giây? Chỉ bàn phím? Empty? API 10s?  
**Phát hiện mới:** 30s path bị timebar + 4 actions làm chậm. Không có skeleton/empty Position spec trong runtime demo. Không offline/Save-fail (readonly demo) — thiếu recovery spec khi nối API thật. Keyboard: không documented shortcut mở Sim (chỉ Tab dài).

### Round 5 — Challenge decisions
**Câu hỏi ngược:** Bỏ Mode? Gộp Kết quả vào Focus? Wizard?  
**Phát hiện mới:** `mode` SINGLE/RANGE/COMPARE ít cần cho daily CFO → ứng viên ẩn (R18). Không progressive disclosure cho Z″/Nợ-EBITDA (có thể collapse dưới DSCR). Thiếu Confirm khi rời màn lúc DirtyTime.

### Round 6 — Re-scan (stop candidate)
**Câu hỏi ngược:** Còn vấn đề *mới* chưa từng ghi?  
**Kết quả:** Không phát hiện issue ID mới — chỉ củng cố P01–P18 đã có Root Cause.

### Round 7 — Re-scan (stop)
**Câu hỏi ngược:** Persona + edge còn sót?  
**Kết quả:** Không issue mới. **STOP** (2 vòng liên tiếp sạch).

---

## UX Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| P01 | 4 top-actions cạnh nhau cạnh tranh “việc chính” | Runtime lift mọi modal opener thành hàng ngang giống tab | User mới không biết bắt đầu từ đâu; lệch Focus | **Critical** |
| P02 | Note museum vẫn có thể lộ L1 | Park không triệt để / copy còn trong section | Cognitive load; phá R17 | **Critical** |
| P03 | Timebar đầy control trước khi đọc Position | R18 “đủ bộ” áp cứng lên decision 30s | Trễ time-to-insight | **High** |
| P04 | Jargon Z″ / DSCR / headroom trên meta & bảng không có gloss L1 | Neo CT chỉ attribute; meta vẫn liệt kê mã | Người non-CFO bối rối | **High** |
| P05 | «Kết quả» trùng Focus | Action Result luôn ensure dù L1 đã có conclusion | Click thừa; modal A nghi dư | **High** |
| P06 | Không affordance “chỉ cần đọc bảng” | Mọi CTA ngang hàng | Tăng nhầm click vào Hướng dẫn | **Medium** |
| P07 | DirtyTime không cảnh báo khi đổi màn | Chưa có leave-guard | Mất kỳ đã chỉnh | **Medium** |
| P08 | Keyboard path dài tới Sim | Không shortcut / không focus default vào primary CTA | Power user chậm | **Medium** |
| P09 | Empty/Loading Position chưa thiết kế rõ trên L1 | Demo luôn có 4 rows | QA/API thật sẽ flash trống | **Medium** |
| P10 | Demo banner + crumbs + H1 + meta = 4 lớp chrome trước số | Shell + screen header chồng | Mobile/small height: fold dưới Position | **Low** |

---

## Business Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| B01 | Câu hỏi quyết định (“xin hạn mức?”) không gắn action “Khuyến nghị: Không/Có/Thử” | Focus là narrative, không phải decision record | Không lưu được quyết định | **High** |
| B02 | Ngưỡng covenant lấy từ đâu (SET-CFO-02) không hiện trên L1 | Thiếu link nguồn ngưỡng | Audit/BA không truy vết | **High** |
| B03 | Không rule chặn “xin hạn mức” khi headroom &lt; X% | Chỉ copy mềm | User vẫn có thể bỏ qua | **Medium** |
| B04 | Z″ cảnh báo nhưng không có next-step nghiệp vụ riêng | Gộp chung Focus DSCR | Bỏ sót distress signal | **Medium** |
| B05 | TimeApply refresh toàn màn nhưng không log “số đã đổi vì kỳ” | Thiếu audit delta | CFO không biết gì vừa đổi | **Low** |

---

## Cognitive Load Analysis

| Zone | Load | Why |
|------|------|-----|
| Header+meta | High | H1 dài + 3 meta + jargon |
| Timebar | High | ≥6 controls trước số |
| Top actions | High | 4 lựa chọn ngang hàng |
| Position | Medium | 4 rows × 5 cols — OK nếu đứng một mình |
| Notes dưới bảng | High nếu hiện | Trùng Focus/evidence |
| **Ideal 30s path** | Position + 1 primary CTA | Hiện tại bị chia 3 vùng tranh chú ý |

---

## Redundant Components

| Component | Why redundant | Proposal |
|-----------|---------------|----------|
| Modal FIN009A «Kết quả» | Trùng FIN009-014 Focus | Gộp: primary CTA = Sim; Result = expand Focus inline hoặc bỏ A |
| Note «Việc nên xem xét tiếp» | Trùng top-actions | Xóa khỏi L1 |
| Note «Headroom…» | Trùng series trong FIN009C/B | Chỉ trong FIN009C |
| Focus buttons nếu đã lift | Duplicate DOM | Chỉ render một nơi (top) |
| Mode COMPARE | Ít dùng daily | Ẩn mặc định / advanced |

---

## Missing Components

| Missing | Why needed | Priority |
|---------|------------|----------|
| Primary vs secondary action hierarchy | Visual weight cho «Thử…» | Critical |
| Gloss / “?” trên Z″ mở Explain không rời Position | R16 + understandability | High |
| Skeleton Position | API chậm | High |
| DirtyTime leave confirm | Bảo toàn kỳ | Medium |
| Decision chip (Không xin / Theo dõi / Thử) | Chốt quyết định 30s | High |
| Link «Ngưỡng từ SET-CFO-02» | Traceability | Medium |
| Offline / error toast khi refresh fail | Resilience | Medium |

---

## Missing Business Rules

| Rule gap | Proposal |
|----------|----------|
| Headroom &lt; 10% ⇒ primary = Sim, disable “đề xuất xin hạn mức” | BR-FIN009-HR10 |
| Z″ &lt; 2.9 ⇒ bắt buộc mở evidence hoặc acknowledge | BR-FIN009-Z |
| TimeApply phải ghi `lastAppliedAt` + diff summary | BR-FIN009-AUDIT |
| Commit sim (future) conflict với DirtyTime | đã phác ở FIN009B — thiếu trên L1 guard |

---

## Missing Validation

| Gap | Proposal |
|-----|----------|
| asOf ngoài range from–to | ERR_ASOF_OUT |
| Preset vs grain mismatch (24M + grain Q) | normalize hoặc warn |
| Position row count = 0 | Empty state + CTA Intake |
| Concurrent edit (multi-tab) | soft lock / reload banner |

---

## Workflow Optimization

**Hiện tại (ước lượng):** Sidebar → đọc H1 → (optional timebar 2–4 click) → đọc Position → chọn 1/4 actions → modal → đóng = **5–9 click** cho một insight.

**Đề xuất 30s path (≤3 click sau land):**
1. Land → Position + Focus (0 click)  
2. Primary: «Thử mức hạn» (1)  
3. Đóng (1)  
Time/Advanced/Evidence = progressive disclosure.

---

## UI Simplification

1. Top actions: **1 primary** + «Khác ▾» (Số kiểm chứng · Hướng dẫn) hoặc icon.  
2. Timebar: mặc định chỉ hiện **preset 8Q + Áp dụng**; grain/mode/dates trong «Tùy chỉnh kỳ».  
3. Meta: bỏ liệt kê mã chỉ số; giữ «Kỳ» + «Nguồn minh họa».  
4. Xóa note museum L1.  
5. Result: inline dưới Focus, không modal A (hoặc A chỉ khi Focus collapsed).

---

## Information Architecture

```
L1 (30s)
  H1 (câu hỏi)
  Position (DSCR focus; rows khác collapsible “Thêm chỉ số”)
  Focus (kết luận + 1 primary CTA)
  [Disclosure] Kỳ & dải
  [Disclosure] Số kiểm chứng / Hướng dẫn

Modal B — chỉ sim
Modal C — chỉ evidence
(Modal A — deprecate hoặc merge)
Modal D — howto ngắn
```

---

## Priority

- **Critical:** P01, P02  
- **High:** P03–P05, B01–B02, Missing primary hierarchy / decision chip / skeleton  
- **Medium:** P06–P09, B03–B04, DirtyTime, gloss  
- **Low:** P10, B05, banner stack  

---

## Improvement Proposal

| ID | Concrete change | Owner lens |
|----|-----------------|------------|
| IP01 | CSS/runtime: `.fd-top-actions` = 1×`btn-primary` (Sim) + menu «Thêm» | UX+Dev |
| IP02 | `applyMainBonePark`: force-hide sections title Headroom/Việc nên… trên L1 | Dev |
| IP03 | Timebar `data-fd-controls` CFO-02 → `preset,asOf` default; rest `data-fd-advanced` | BA+Dev |
| IP04 | Deprecate FIN009A hoặc đổi thành inline Focus expand | UX+BA |
| IP05 | Thêm decision chip 3 trạng thái + persist session | BA |
| IP06 | Link ngưỡng → `#SET-CFO-02` từ tooltip cột Ngưỡng | BA |
| IP07 | Skeleton 4-row Position khi `fd:data-refresh` | Dev |
| IP08 | `beforeunload`/hash change confirm nếu DirtyTime | Dev |
| IP09 | `?` trên Z″ → nested explain (không hash-jump) | Dev |
| IP10 | Empty Position → CTA «Mở nguồn BCTC» DATA-02 | BA |

---

## Persona Simulation

### Người mới (CFO tuần 1)
- **Nghĩ:** “Mình phải bấm tab nào?”  
- **Tìm:** Câu trả lời Có/Không xin hạn mức  
- **Bối rối:** 4 actions + timebar + Z″  
- **Thời gian:** ~90s mới tới Sim  
- **Click nhầm:** Hướng dẫn hoặc Kết quả  
- **Cần thêm:** Decision chip rõ

### Người dùng lâu năm
- **Nghĩ:** Vào nhìn DSCR headroom  
- **Tìm:** Preset 8Q quen  
- **Bối rối:** Ít — nhưng khó chịu note trùng  
- **Thời gian:** ~20s  
- **Click nhầm:** Hiếm  
- **Cần:** Shortcut mở Sim

### Quản lý (30s standup)
- **Nghĩ:** “Có an toàn không?”  
- **Tìm:** 1 câu + 1 số  
- **Bối rối:** Bảng 4 chỉ số  
- **Thời gian:** muốn ≤30s — hiện vượt nếu chỉnh kỳ  
- **Cần:** Focus lớn hơn timebar

### Kế toán
- **Nghĩ:** Ngưỡng lấy từ đâu? Số có khóa kỳ chưa?  
- **Tìm:** Link SET / GOV  
- **Bối rối:** Demo badge  
- **Cần:** Trace nguồn + period lock

### Nhân viên tín dụng hỗ trợ
- **Nghĩ:** Phải xuất evidence  
- **Tìm:** Số kiểm chứng  
- **Bối rối:** Không thấy export trên L1  
- **Cần:** Export trong FIN009C rõ hơn

### Thao tác rất nhanh / chỉ bàn phím
- **Nghĩ:** Tab tab tab…  
- **Bối rối:** Focus bị lift — thứ tự focus không đoán  
- **Cần:** `Alt+S` Sim, `Alt+E` Evidence

### Người lớn tuổi / màn nhỏ
- **Nghĩ:** Chữ meta nhỏ, hàng nút dày  
- **Bối rối:** Scroll mới thấy đủ bảng  
- **Cần:** Giảm chrome; font meta lớn hơn

### API chậm 10s / mất mạng
- **Nghĩ:** “Treo?”  
- **Bối rối:** Không skeleton/retry  
- **Cần:** Loading + Retry + last-good cache

---

## Challenge Log (mọi quyết định chính)

| Decision | Why here? | If remove? | If merge? | If menu/wizard/AI? | 30s / keyboard / 1M rows / empty / 10s API / offline / save fail / multi-tab |
|----------|-----------|------------|-----------|--------------------|------------------------------------------------------------------|
| 4 top actions | Runtime parity mọi modal | Mất lối evidence | 1 primary + menu | Menu tốt hơn wizard | 30s: quá nhiều; KB: chậm; 1M N/A; empty OK; slow: actions vẫn bấm được vào data cũ |
| Timebar full | R18 domain | Mất đổi kỳ | Preset-only default | Advanced drawer | 30s: ẩn; multi-tab: DirtyTime risk |
| Position 5 cols | Focus Pattern | Mất so ngưỡng | Card DSCR-only + “thêm” | AI summary optional | Empty cần state; 1M N/A (4 rows) |
| Modal Kết quả | “đọc kết luận” | Dùng Focus | Merge Focus | AI suggestion overlay | Đa phần dư |
| Notes L1 | Copy BA cũ | Sạch hơn | Vào C | — | Nên remove |
| Mode control | Grammar đủ | Daily OK | — | — | Ẩn |

---

## Visual Quality Issues

### Visual Rounds

| Round | Focus | Phát hiện mới |
|-------|--------|----------------|
| V1 | Layout / whitespace | Board L1 cao; timebar+actions chiếm fold trước Position |
| V2 | Scroll | Position 4 hàng có thể vẫn nằm trong container có max-height/scrollbar thừa (R23 defect nếu xuất hiện) |
| V3 | Balance / hierarchy | 4 actions ngang = visual weight ngang primary số; DSCR không đủ “hero” |
| V4 | Density / comfort / consistency | Meta 3 cột dày; gap timebar vs content có thể lệch token; click targets actions sát nhau |
| V5 | Adaptive 1366 / 1080 / 125% zoom | H1 dài wrap; actions wrap 2 hàng; sidebar+content chật |
| V6 | Re-scan Layout/Scroll/Spacing/Hierarchy | Không issue ID mới |
| V7 | Re-scan | Không issue ID mới → **STOP Visual** |

---

### V-FIN009-01

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-01 |
| Severity | **Critical** |
| Location | Top actions row (dưới header) |
| Current Behavior | 4 nút/tab ngang full-width cạnh nhau, cùng visual weight |
| Expected Behavior | 1 primary nổi (brand); secondary trong «Khác» hoặc icon — hierarchy rõ «nhìn đâu trước» |
| Root Cause | Runtime ensure mọi opener thành hàng ngang đồng cấp |
| UX Impact | Mất điểm nhìn đầu; tranh với Position |
| Improvement Proposal | IP01 — primary Sim + disclosure; CSS weight `btn-primary` only one |

### V-FIN009-02

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-02 |
| Severity | **Critical** |
| Location | Dưới Position — note blocks |
| Current Behavior | Khối chữ «Headroom…» / «Việc nên xem xét…» chiếm diện tích dọc, dày thông tin |
| Expected Behavior | L1 không hiện; chỉ Position+Focus; copy trong FIN009C |
| Root Cause | Park/museum chưa triệt |
| UX Impact | Density cao, whitespace “chết” bởi chữ phụ |
| Improvement Proposal | IP02 — hide/park; giải phóng chiều cao fold |

### V-FIN009-03

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-03 |
| Severity | **High** |
| Location | Timebar hàng 2 |
| Current Behavior | Nhiều control (grain/mode/dates/presets/Áp dụng) tạo vùng dày + khoảng trắng hàng |
| Expected Behavior | Preset+Áp dụng mặc định; advanced collapse — gap `--fd-gap-sm` đồng nhất |
| Root Cause | Control grammar full dump |
| UX Impact | Fold đẩy Position xuống; laptop nhỏ phải cuộn mới thấy số |
| Improvement Proposal | IP03 — progressive timebar |

### V-FIN009-04

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-04 |
| Severity | **High** |
| Location | Position `table.dd-position` / `.table-wrap` |
| Current Behavior | Có nguy cơ scrollbar dọc dù chỉ 4–5 hàng nếu shell/workspace gán max-height cứng |
| Expected Behavior | Cao theo nội dung; scrollbar **chỉ** khi vượt max (R23) |
| Root Cause | fit/rows-scroll áp khi không cần |
| UX Impact | Scrollbar giả → cảm giác dữ liệu dài, khó đọc |
| Improvement Proposal | Disable rows-scroll khi `tbody tr` ≤ threshold visible; height:auto |

### V-FIN009-05

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-05 |
| Severity | **High** |
| Location | Header meta (kỳ · phạm vi · nguồn) |
| Current Behavior | 3 cụm text ngang, phạm vi liệt kê jargon — dày, ít hierarchy |
| Expected Behavior | Kỳ + nguồn; chỉ số không nhồi meta |
| Root Cause | Meta dùng như legend CT |
| UX Impact | Không biết nhìn H1 hay meta trước |
| Improvement Proposal | Rút meta; gloss trên cột bảng |

### V-FIN009-06

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-06 |
| Severity | **Medium** |
| Location | Hàng top-actions buttons |
| Current Behavior | Nút sát nhau, chiều cao chuẩn nhưng hit-spacing hẹp khi wrap 2 hàng (zoom 125%) |
| Expected Behavior | Gap ≥ `--fd-gap-xs`; không wrap chồng label |
| Root Cause | Flex wrap không min-width |
| UX Impact | Click nhầm |
| Improvement Proposal | `flex-wrap` + `gap` token; overflow menu sớm hơn |

### V-FIN009-07

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-07 |
| Severity | **Medium** |
| Location | Main board vs sidebar (1366×768 / zoom 150%) |
| Current Behavior | Content hẹp; H1 wrap nhiều dòng; board có khoảng trắng dưới sau notes |
| Expected Behavior | Cân fold: số trong first screen; tránh chân trang trống lớn |
| Root Cause | Chrome stack + notes |
| UX Impact | Vừa chật vừa trống — mất balance |
| Improvement Proposal | IP02+IP03; giảm padding board dưới khi L1 ngắn |

### V-FIN009-08

| Field | Value |
|-------|-------|
| Issue ID | V-FIN009-08 |
| Severity | **Low** |
| Location | Badge «Ưu tiên» vs status cell |
| Current Behavior | Badge + chữ status cùng hàng — màu brand/neg cạnh nhau hơi cạnh tranh |
| Expected Behavior | Focus-row nền nhẹ + một tín hiệu status |
| Root Cause | Tag + status kép |
| UX Impact | Hierarchy hàng hơi ồn |
| Improvement Proposal | Chỉ tag hoặc chỉ tô status |

---

## Stop Record

| Criterion | Status |
|-----------|--------|
| ≥5 Critical rounds | ✓ (7) |
| Critical: 2 vòng không issue mới | ✓ Round 6–7 |
| Visual Quality Review | ✓ (7 vòng) |
| Visual: 2 vòng không issue Layout/Scroll/Spacing/Hierarchy mới | ✓ V6–V7 |
| Mỗi issue Root Cause + Impact + Proposal | ✓ |
| Visual issue đủ 8 trường | ✓ |
| Góc UX/UI/BA/Dev/QA/End User | ✓ |
| Persona simulation | ✓ |

**Kết luận:** FIN009 **không PASS sản phẩm** cho tới khi IP01–IP04 + **V-FIN009-01…04** được xử lý hoặc chấp nhận risk có chủ đích trong Accumulation Lock.

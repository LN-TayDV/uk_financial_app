# FIN009 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CFO-02` · **Không mô tả layout**  
> Depth-5 PASS vs FIN009A–D contracts

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN009 |
| SPA Hash | MAIN-CFO-02 |
| Screen Name | Cam kết vay / dư địa — quyết định hạn mức |
| Business Purpose | Đánh giá DSCR · Z″ · Nợ/EBITDA · quá hạn trước khi xin hạn mức thêm |
| Owner | CFO track / Product BA |
| Permission | role:cfo+ (demo: open) |

---

## Item Definition

### FIN009-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN009-001 |
| Tên | Câu hỏi quyết định |
| Business Meaning | Câu hỏi 30s của màn |
| Control Type | heading |
| Data Type | string |
| Source | markup |
| Validation | non-empty |
| Required | Yes |
| Default Value | Có nên vay thêm / xin hạn mức khi cam kết vay đang sát ngưỡng? |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always |
| Permission | viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | plain |
| Example | (H1 trên L1) |
| Business Rule | Đúng 1 H1 |
| Related Items | FIN009-010 |

### FIN009-002 — Period label

| Field | Value |
|---|---|
| ID | FIN009-002 |
| Tên | Kỳ dữ liệu |
| Business Meaning | periodId đang phân tích |
| Control Type | text |
| Data Type | periodId |
| Source | `data-dd-period` / FdTimeContext / SET-SYS-05 |
| Validation | valid quarter/month id |
| Required | Yes |
| Default Value | Quý II/2026 |
| Editable | Via timebar / SET-SYS-05 |
| ReadOnly | Display on L1 |
| Visible Condition | Always |
| Permission | viewer+ |
| Format | `Quý II/2026` |
| Example | Quý II/2026 |
| Business Rule | Đồng bộ **display** sau TimeApply; không phải modal state |
| Related Items | FIN009-003…FIN009-008 |

### FIN009-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN009-003 |
| Tên | Độ hạt |
| Business Meaning | Grain chuỗi |
| Control Type | select |
| Data Type | enum{M,Q} |
| Source | `data-fd-time=grain` |
| Validation | ∈ declared grains |
| Required | Yes on Apply |
| Default Value | Q |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Timebar visible |
| Permission | viewer+ |
| Business Rule | CFO domain ưu tiên Q |
| Related Items | FIN009-008 |

### FIN009-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN009-004 |
| Tên | Cách xem |
| Business Meaning | SINGLE / RANGE / COMPARE |
| Control Type | select |
| Data Type | enum |
| Source | `data-fd-time=mode` |
| Default Value | RANGE |
| Editable | Yes |
| Required | Yes on Apply |
| Validation | enum |
| Visible Condition | control grammar may hide |
| Business Rule | R18 — ẩn mode nếu không khai báo |
| Related Items | FIN009-006, FIN009-007 |

### FIN009-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN009-005 |
| Tên | Số tại ngày |
| Business Meaning | as-of date |
| Control Type | date |
| Data Type | date |
| Source | `data-fd-time=asOf` |
| Default Value | 2026-06-30 |
| Editable | Yes |
| Required | Yes on Apply |
| Validation | ISO date |
| Format | YYYY-MM-DD |
| Related Items | FIN009-002 |

### FIN009-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN009-006 |
| Tên | Từ ngày |
| Control Type | date |
| Data Type | date |
| Source | `data-fd-time=from` |
| Default Value | 2024-07-01 |
| Editable | Yes |
| Required | When mode=RANGE |
| Validation | from ≤ to |
| Visible Condition | RANGE |
| Related Items | FIN009-007, FIN009-008 |

### FIN009-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN009-007 |
| Tên | Đến ngày |
| Control Type | date |
| Data Type | date |
| Source | `data-fd-time=to` |
| Default Value | 2026-06-30 |
| Editable | Yes |
| Required | When mode=RANGE |
| Validation | to ≥ from |
| Related Items | FIN009-006, FIN009-008 |

### FIN009-008 — Time.preset

| Field | Value |
|---|---|
| ID | FIN009-008 |
| Tên | Preset dải |
| Control Type | button-group |
| Data Type | enum{4Q,8Q,24M} |
| Source | `data-fd-time-preset` |
| Default Value | 8Q |
| Editable | Yes |
| Business Rule | Set from/to rồi chờ Apply |
| Related Items | FIN009-006, FIN009-007 |

### FIN009-009 — Position grid

| Field | Value |
|---|---|
| ID | FIN009-009 |
| Tên | Tình hình cam kết vay (đo được) |
| Business Meaning | Bảng vị thế covenant |
| Control Type | grid |
| Data Type | table |
| Source | computed demo + BCTC minh họa |
| Editable | No |
| ReadOnly | Yes |
| Format | 5 cột Position |
| Business Rule | Đúng contract Position; 1 hàng focus |
| Related Items | FIN009-010…FIN009-013 |

### FIN009-010 — Row DSCR

| Field | Value |
|---|---|
| ID | FIN009-010 |
| Tên | DSCR |
| Business Meaning | Khả năng trả nợ · dòng ưu tiên |
| Control Type | grid-row |
| Data Type | ratio |
| Source | CT #399 / demo |
| Example | Value 1,35× · Threshold ≥1,25× · headroom 8% · Cần theo dõi |
| Editable | No |
| ReadOnly | Yes |
| Format | × · % headroom |
| Tooltip | Ưu tiên |
| Business Rule | Focus row; neo #399 |
| Related Items | FIN009-001, FIN009-014 |

### FIN009-011 — Row Z″

| Field | Value |
|---|---|
| ID | FIN009-011 |
| Tên | Z″ (distress) |
| Business Meaning | Altman Z″ |
| Control Type | grid-row |
| Data Type | number |
| Source | CT #236 |
| Example | 2,71 · ≥2,9 · −0,19 · Cảnh báo |
| Tooltip | `#236` via data-fd-ct |
| Editable | No |
| Business Rule | Chi tiết giải thích → modal explain / FIN009C — không jargon L1 |
| Related Items | FIN009C items |

### FIN009-012 — Row Nợ/EBITDA

| Field | Value |
|---|---|
| ID | FIN009-012 |
| Tên | Nợ / EBITDA |
| Control Type | grid-row |
| Data Type | ratio |
| Source | CT #397 |
| Example | 2,8× · ≤3,5× · headroom 20% · Cần theo dõi |
| Editable | No |

### FIN009-013 — Row Vay quá hạn > 3 tháng

| Field | Value |
|---|---|
| ID | FIN009-013 |
| Tên | Vay quá hạn > 3 tháng |
| Control Type | grid-row |
| Data Type | string\|count |
| Source | demo credit |
| Example | Không có · 0 khoản · Ổn |
| Editable | No |

### FIN009-014 — Focus conclusion

| Field | Value |
|---|---|
| ID | FIN009-014 |
| Tên | Kết luận Focus |
| Business Meaning | Việc cần làm sau Position |
| Control Type | text-block |
| Data Type | string |
| Source | rule engine demo |
| Example | DSCR còn dư địa 8% — đừng xin hạn mức trước khi thử / đối chiếu |
| Editable | No |
| Related Items | FIN009-010, FIN009B |

### FIN009-015 — Focus body

| Field | Value |
|---|---|
| ID | FIN009-015 |
| Tên | Focus supporting line |
| Control Type | text |
| Example | Headroom thu hẹp 3 quý |
| Editable | No |

### FIN009-015b — Park / xóa museum trong pack modal (2026-07-26)

| Field | Value |
|---|---|
| ID | FIN009-015b |
| Control Type | copy-park |
| Business Meaning | Dev/filing note không thuộc live Số kiểm chứng |
| Source | `_src/screens/MAIN-CFO-02` + `stripMuseumDevNotes` |
| Example (đã xóa/park) | `VB-14…` · `MAIN-CFO-05` · badge `#256 SME…` · disclaimer pháp lý → Explain |
| Visible Condition | Hidden on L1 + modal live; Explain nếu cần |

### FIN009-016 — Copy parked «Headroom covenant…»

| Field | Value |
|---|---|
| ID | FIN009-016 |
| Tên | Note headroom trend |
| Business Meaning | Copy kiểm chứng chuỗi 14%→10%→8% |
| Control Type | note |
| Source | markup section |
| Visible Condition | **Should be park/evidence** (Depth-5: không museum L1) |
| Editable | No |
| Related Items | FIN009C evidence series |

### FIN009-017 — Copy parked «Việc nên xem xét tiếp»

| Field | Value |
|---|---|
| ID | FIN009-017 |
| Tên | Note next actions |
| Business Meaning | Nhắc 1 cụm thao tác — không nhảy màn |
| Control Type | note |
| Visible Condition | Park / hidden |
| Business Rule | R5 — không sinh hash CTA |
| Related Items | FIN009 top actions |

---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Trigger | `#MAIN-CFO-02` / sidebar |
| Input | screen id |
| Business Logic | Activate section · declutter · park sim/evidence · ensure timebar row2 · refresh |
| Validation | section exists |
| Output | L1 Ready |
| Error | ERR_SCREEN |
| Permission | viewer+ |
| Audit | nav-log |

### Action — TimeApply

| Field | Value |
|---|---|
| Trigger | `data-fd-time-apply` |
| Input | FIN009-003…008 |
| Business Logic | FdTimeContext.set → filter series → repaint Position derived → `fd:data-refresh` → ProductModals.refresh |
| Validation | from≤to |
| Output | Updated FIN009-002/009…013 |
| Error | ERR_TIME_RANGE |
| Permission | viewer+ |
| Audit | time-apply |

### Action — OpenResult (→ FIN009A)

| Field | Value |
|---|---|
| Trigger | `data-fd-result` / tab Kết quả |
| Input | Snapshot FIN009-001,002,009…015 |
| Business Logic | One-way copy vào state FIN009A · open dialog |
| Output | FIN009A Ready |
| Permission | viewer+ |

### Action — OpenSim (→ FIN009B)

| Field | Value |
|---|---|
| Trigger | `data-fd-open-sim` / «Thử tăng dùng hạn mức» |
| Input | Snapshot Position + period |
| Business Logic | Init FIN009B draft; không sửa L1 |
| Output | FIN009B Ready |

### Action — OpenSupport (→ FIN009C)

| Field | Value |
|---|---|
| Trigger | `data-fd-open-support` |
| Input | Parked evidence packs |
| Business Logic | Move/show packs in FIN009C live · vtable |
| Output | FIN009C Ready |

### Action — OpenGuide (→ FIN009D)

| Field | Value |
|---|---|
| Trigger | `data-fd-guide` |
| Input | screen id |
| Business Logic | Open howto content in FIN009D |
| Output | FIN009D Ready |

---

## Business Workflow

NavigateIn
↓
Validate hash
↓
Load demo covenant dataset (periodId)
↓
Map → Position rows (DSCR,Z″,Debt/EBITDA,Arrears)
↓
Compute status + focus row
↓
Update View L1
↓
Cache FdTimeContext
↓
Ready

TimeApply
↓
Validate range
↓
Slice series 8Q (default)
↓
Recalc headroom displays
↓
Update Position + status
↓
Ready

---

## Data Interaction

### Time → Position

Source: FIN009-003…007  
↓  
Target: FIN009-009…013, FIN009-002  
↓  
Rule: filter/recompute demo metrics for selected range  
↓  
Timing: **on TimeApply only**  
↓  
Condition: valid from≤to

### Position → Focus

Source: FIN009-010 headroom  
↓  
Target: FIN009-014, FIN009-015  
↓  
Rule: if DSCR headroom &lt; 10% → warn copy “đừng xin hạn mức trước khi thử”  
↓  
Timing: after Position compute  
↓  
Condition: L1 Ready

### L1 → Modal (open)

Source: FIN009-002, FIN009-009…015  
↓  
Target: FIN009A/B/C/D snapshot keys  
↓  
Rule: structured copy-on-open  
↓  
Timing: on Open*  
↓  
Condition: modal closed

### Modal → L1

**Không writeback** trong demo.  
Close → L1 state giữ nguyên (kể cả nếu user kéo slider trong FIN009B).

| Trigger | Data | Chiều | Mapping | Refresh | Conflict | Rollback |
|---------|------|-------|---------|---------|----------|----------|
| Close FIN009B | none | Modal→L1 | — | none | Nếu L1 DirtyTime trong lúc mở: L1 giữ dirty; modal drop | Modal draft hủy |
| Close FIN009C | none | Modal→L1 | — | none | — | — |

---

## State Management

| State | UI change |
|-------|-----------|
| Loading | Time status busy |
| Ready | Position interactive |
| DirtyTime | Controls ≠ applied |
| Applied | After TimeApply |
| ModalOpen-A/B/C/D | Overlay; L1 inert |
| Failed | ERR on status |
| Readonly | All grids |

---

## Validation Rules

| Layer | Rule |
|-------|------|
| Frontend | from≤to; grain∈{M,Q}; preset∈{4Q,8Q,24M} |
| Cross Field | RANGE ⇒ from+to required |
| Business | Series length theo preset; DSCR threshold ≥1,25× (display) |
| Permission | OpenSim requires viewer+ |

---

## Error Messages

| Trigger | Code | Message | Recovery |
|---------|------|---------|----------|
| from>to | ERR_TIME_RANGE | Khoảng thời gian không hợp lệ | Sửa from/to |
| Missing asOf | ERR_PERIOD | Chưa có ngày chốt | Nhập asOf |
| Open modal fail | ERR_MODAL | Không mở được lớp kiểm chứng | Reload |

---

## Business Rules

1. **DSCR headroom %** là dòng ưu tiên (`data-fd-cov=dscr-head`) — không chỉ Pass/Fail DSCR.  
2. Headroom% = (DSCR − floor) / floor; demo floor 1,25× · actual 1,35× → 8%; ngưỡng nội bộ ≥15% (watch &lt;10%).  
3. Z″ neo #236 — giải thích không nằm L1.  
4. Không xin hạn mức khi headroom DSCR &lt; 15% (guidance Focus).  
5. Sim không ghi L1.  
6. R26: FIN009 content ≠ FIN009A–D content.  
7. Fed by SET-CFO-02 (floor/cam kết).

---

## Data Source

| Source | Items |
|--------|-------|
| `_src/screens/MAIN-CFO-02` | structure + demo rows |
| `MAIN-CFO-02` screen.js (nếu có) | sim helpers |
| formulas-map #399 #236 #397 | CT |
| FdTimeContext | time |
| SET-CFO-02 thresholds (future) | ngưỡng |

---

## Events

onLoad · onHashChange · onClick TimeApply · onClick Open* · onChange time controls · onResize

---

## CRUD Matrix

| Item | C | R | U | D | Execute |
|------|---|---|---|---|---------|
| FIN009-009 Position | — | ✓ | — | — | — |
| Time fields | — | ✓ | ✓ | — | TimeApply |
| Focus copy | — | ✓ | — | — | — |
| Modal snapshots | — | — | — | — | Open* (creates modal C) |

---

## Dependency Matrix

FIN009-003…007 → TimeApply → FIN009-009…013 → FIN009-014/015 → (optional) Open FIN009B  
FIN009-010 → Focus rule → FIN009-014  
Open* → Modal packs (independent graphs)

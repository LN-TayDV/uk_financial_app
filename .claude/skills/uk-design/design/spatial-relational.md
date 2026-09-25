# Spatial & relational grammar

> Canonical rule: [`../RULES.md`](../RULES.md) §2 (SPACE / REL).
> **Đây là file phải đọc trước khi chọn flex / grid / position.**

---

## 1. RELATIONAL — quan hệ trước (P0)

Component **không** độc lập. Quan hệ mới là kiến trúc.
Vị trí không gian được quyết định **một phần** bởi quan hệ với hàng xóm.

### Cặp bắt buộc phân tích

```text
FILTER ↔ RESULT
TABLE ↔ DETAIL        TABLE ↔ CHART        TABLE ↔ KPI
CHART  ↔ DETAIL       CHART ↔ TABLE
LIST   ↔ DETAIL       LIST ↔ FORM
MASTER ↔ DETAIL
SUMMARY ↔ DETAIL
KPI    ↔ ANALYSIS
ACTION ↔ RESULT
```

**Cấm:** đặt component rồi mới "nối" bằng CSS.

### REL-002 — 6 câu trước layout

```text
PRIMARY component là gì?
Ai giải thích nó?
Ai lọc nó?
Ai tóm tắt nó?
Ai cung cấp detail?
Ai cho phép hành động?
```

Sau đó mới chọn cấu trúc không gian. Chuỗi `FILTER → TABLE → DETAIL` **≠** `FILTER → CHART → TABLE` — phải theo semantic chain của việc chính.

### REL-003 — Role classes

| Class | Vai trò | Ví dụ (cash flow) |
|-------|---------|--------------------|
| **PRIMARY** | Anchor thị giác + task (giữ không gian) | Bảng dòng tiền |
| **SUPPORTING** | Giải thích / so sánh primary | Chart xu hướng |
| **CONTEXTUAL** | Scope: kỳ, tiền tệ, entity, filter | Chọn kỳ, tài khoản |
| **DETAIL** | Chiều sâu của object đang chọn | Panel chi tiết tài khoản |
| **ACTION** | Thao tác trên result/selection | Xuất báo cáo |

→ **Ghi role này vào design note / comment** khi reconstruct.

### REL-004 — Một anchor

Đúng **một** trong: `TABLE` · `CHART` · `FORM` · `DETAIL` · `DASHBOARD SUMMARY`.
Bảng + chart + KPI + detail + form cùng ngang nhau = **hỏng hierarchy** (HIER-002 / AP-FUI-005).

### Bốn case TABLE → DETAIL

| Case | Pattern | Khi nào |
|------|---------|---------|
| A | TABLE → click → DETAIL (navigate) | Detail là workflow riêng, full width |
| B | LIST → DETAIL | Collection nhỏ, identity-first |
| C | TABLE → side detail | Select↔inspect tần suất cao |
| D | TABLE → detail area bên dưới | Table cần full width, detail ngắn |
| E | TABLE → modal detail | Hiếm / confirm / picker |

### REL-005 — FILTER ↔ RESULT (P0)

Filter đặt **trước / trên** result mà nó điều khiển (`SPACE-014`).
**MUST** làm rõ result nó chi phối — cùng vùng / chung mép.
**Cấm** panel filter mồ côi khỏi bảng / chart của nó.

### REL-006 — MASTER/LIST/TABLE ↔ DETAIL (P0)

Master-detail canonical:

```text
┌─────────────┬──────────────────┐
│ MASTER/LIST │ DETAIL           │
│  (select)   │  selected item   │
└─────────────┴──────────────────┘
```

- Selection state phải thấy rõ
- Detail cập nhật theo selection
- Detail rỗng = **prompt nhẹ** ("Chọn một dòng…"), **không** void khổng lồ
- UK impl: `app-master-detail-layout` + `selectionMode:'row'` (`R-comp-03`)

**Cấm:** detail không liên quan cạnh list · hai master cạnh tranh · detail của object khác selection.

### REL-007…011 — quan hệ phụ

| ID | Rule | Cấp |
|----|------|-----|
| REL-007 | TABLE↔CHART: một bên PRIMARY, bên kia hỗ trợ; cùng họ đối tượng; **không** chart domain A cạnh table domain B cùng fold nếu không có mode switch | R |
| REL-008 | TABLE/KPI↔ANALYSIS: KPI/summary nằm trên hoặc cạnh bằng chứng giải thích nó. **Không** orphan KPI | R |
| REL-009 | LIST↔FORM: form sửa **đúng** entity đang chọn; tạo mới phải có mode "new" rõ ràng | R |
| REL-010 | ACTION↔RESULT: hành động chính tác động lên result/selection **đang nhìn thấy**, ở vùng dự đoán được | M |
| REL-011 | SUMMARY↔DETAIL: summary trả lời *what*, detail trả lời *which/why*. **Không** lặp full summary + full detail cùng trọng số | R |

### REL-TEST (gate P0)

1. Đã gọi tên primary?
2. Đã gọi tên quan hệ từng hàng xóm (filter/explain/detail/action)?
3. Chỉ một anchor?
4. selection → detail có rõ?
5. filter gắn chặt với result?
6. chart/table/KPI cùng đối tượng ngữ nghĩa?
7. action gắn với result đang thấy?

Fail bất kỳ → **thiết kế lại quan hệ trước khi đụng CSS**.

---

## 2. SPATIAL — không gian sau (P0)

> **Layout ≠ CSS stacking.** Vị trí đến từ scan → quyết định → thao tác của user.

### SPACE-002 — Layout chain

```text
USER TASK FLOW → COMPONENT RELATIONSHIPS → INFORMATION PRIORITY
  → VISUAL HIERARCHY → SPATIAL HIERARCHY → POSITION → SIZE → STYLE
```

**Cấm** chọn flex/grid/position trước. **Phải** có REL-001/002 pair trước khi đặt SPACE.
Phải biện minh REL trước spatial. **Cấm** coi layout là trang trí / lấp chỗ trống.

### SPACE-003 — Scan order mặc định

```text
CONTEXT → FILTER/SCOPE → PRIMARY RESULT → ANALYSIS → ACTION → DETAIL
```

Theo **task flow thật** khi khác — không phải template cứng.

### Không gian theo vai trò

| ID | Nội dung |
|----|----------|
| SPACE-004 | Task chính giữ trọng số mạnh nhất (diện tích + prominence + friction thấp). Không dành vùng lớn cho phụ/trang trí/rỗng/trùng |
| SPACE-005 | Size = tín hiệu ưu tiên. Cấm panel/dashboard rỗng khổng lồ chỉ để lấp trang |
| SPACE-006 | Whitespace hợp lệ: tách · nhóm · hierarchy · đọc · focus · hit-target. "Layout tự tạo ra" = **FAIL** |
| SPACE-007 | **Cấm leftover stretch.** Không đặt A,B,C rồi giãn C ăn hết phần còn lại. Định nghĩa trước: content width · reading column · interaction zone · result zone · secondary zone |
| SPACE-008 | **Cấm `width:100%` không lý do.** Cấm form 4 field ngắn full-viewport. Cấm bảng 3–5 cột ngắn giãn 1700px ô rỗng |

> **Lưu ý width (đã resolve — xem `../RULES.md` §7 C-01):** `LAW.md` quyết page width.
> Analysis desk = `1400`. Fill-width `2400` = **chỉ** màn grid-list/fleet rộng.
> Nhưng *bên trong page*, mọi width cột/form vẫn phải có chủ đích (SPACE-008).

### SPACE-009/010 — Form

- Thứ tự field = **workflow / nhóm ngữ nghĩa** (Identity · Context · Core · Optional · Advanced · Notes)
- **Cấm** thứ tự DB / API / DTO / Java
- Input ngắn (tiền tệ, ngày, trạng thái, tài khoản, NH, chi nhánh) → width vừa, không kéo dài
- **Một** chiến lược căn label cho cả form (label-left‖input hoặc label-top). **Cấm** trộn tùy tiện
- Nhóm theo nghĩa user (Account: bank/number/branch/currency)

### SPACE-011 — Bảng (không gian)

Trước khi dựng bảng, trả lời:
- Quyết định nào bảng hỗ trợ?
- Thứ tự scan?
- Cột chính?
- Dòng nào hành động được?
- Table-first hay summary+drill?

Chiều cao theo nội dung hoặc dataset lớn thật — **không** fix `500px` cho 4 dòng.
Master-detail: **không** detail rỗng khổng lồ (dùng light empty).

### SPACE-012 — Dashboard

```text
primary decision → primary signal → supporting → analysis → detail
```

**Cấm:** KPI wall · cards-to-fill · charts-to-fill.

### SPACE-013 — Context zone

```text
SCREEN CONTEXT → SCOPE → CONTENT
```

Kỳ · tiền tệ · đơn vị · tổ chức · entity (khi liên quan) gom thành **CONTEXT ZONE** trước result.
**Cấm** rải scope control không có interaction model. **Cấm** trộn title + filter + KPI + table + action vào một hàng không phân biệt.

### SPACE-014 — Filter & action

- Filter **trước** result nó điều khiển (trừ exception mạnh)
- Filter chính **≈3–5**; filter phụ/nâng cao lũy tiến
- Một hành động chính rõ khi task cần; đặt ở vùng dự đoán được (`#actions` / bar / contextual)
- **Cấm** 10–15 nút ngang hàng → nhóm primary / secondary / destructive / overflow
- Secondary **không** được ngang hàng primary

### SPACE-015 — Rhythm & alignment

- Nhịp dọc có chủ đích (section gap nhất quán)
- Khối lớn dùng chung lưới / mép (title · filter · primary · secondary)
- **Cấm** gap `4/30/8/50/6px` không hierarchy

### CRITERIA-GAP-001 — hàng criteria luôn cùng baseline

> **Conflict C-02:** giá trị gap lấy theo [`../../../LAW.md`](../../../LAW.md) §Gap (`--uk-app-gap: 15px`),
> **không** phải `12px` của bản cũ. Baseline `flex-end` giữ nguyên. Nếu `12px` tái xuất hiện trong code → reopen C-02.

**WHEN** hàng criteria / filter (`.cf-group-control` · `__fields` · inquiry criteria-bar) label-top

**THEN**
1. Gap đều mọi cặp field — dùng token `LAW.md` §Gap (`--uk-app-gap: 15px`), áp **mọi** con `.uk-app-field` / nút (combo, date-range, button) — không chỉ combo↔combo
2. Field `margin: 0`; control `max-width: 100%` + `box-sizing: border-box` — đo mép box field, không chỉ khe giữa 2 combo
3. Một baseline: `align-items: flex-end` (label-top) — đáy combo = đáy date = đáy nút
4. Cùng cao control = `BTN-HEIGHT-001`
5. Cùng khung field: label (hoặc spacer cùng cao) + control — cấm nút "trôi" lệch vì thiếu label

**MUST NOT**
- Chỉ thêm margin giữa `nts-combo-box`
- Nút criteria thấp/lệch baseline so với combo
- Override height 32/36/40 per-view
- `align-items: center` trên hàng label-top (trừ khi mọi field không có label)
- Date-range `margin-left` âm kéo đè field trước

**SoT CSS:** `buttons-shim.scss` (`.cf-group-control` / `__fields`)
**View guard (giữ đến khi bundle chắc):** hàng giữ `flex-direction: row` + `align-items: flex-end` + gap token. **Cấm** xóa row CSS chỉ vì "đã ghi SoT".
CF-002: hàng = `__fields` · CF-001 (không `__fields`): hàng = `.cf-group-control` — **không** copy `flex-direction: column` từ outer CF-002.
**VALIDATE:** mép phải box field A → mép trái box field B ≈ gap token; một đường ngang qua đáy control — thẳng. Spot CF-001 · CF-002 · HOME.

### SPACE-TEST (gate P0)

1. Biện minh được mọi vị trí/kích thước lớn?
2. Task chính có giữ không gian?
3. Còn leftover-stretch hoặc vanity 100% không?
4. Còn detail/panel rỗng khổng lồ không?
5. Width form/bảng có chủ đích?
6. Context zone có gom không?
7. Filter có trước result không?
8. Hành động chính có rõ mà không bị chrome cạnh tranh?

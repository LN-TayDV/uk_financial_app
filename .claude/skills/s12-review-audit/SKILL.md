---
name: s12-review-audit
description: Review/Audit skill — chạy checklist §36A, §36B, §36D trên SPEC.md. Mặc định READ-ONLY. Chỉ sửa khi user yêu cầu. Lệnh: /fn-review (hoặc /s12-review-audit) — chạy cho toàn bộ 68 màn hình. (Lệnh /step-4 đã được archive 2026-10-14; functionality tích hợp vào s12-review-audit.)
---

# s12-review-audit — Reviewer/Auditor SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG SỬA KHI CHƯA CÓ EVIDENCE.**

```
1. MỌI finding phải có file:line cụ thể — không "có vấn đề"
2. MỌI P0/P1 phải có rule reference (§36A-1, §36B-3, etc.)
3. MỌI fix phải chỉ rõ file nào sửa, dòng nào
4. KHÔNG BAO GIỜ: claim "section missing" khi chưa đọc file
5. KHÔNG BAO GIỜ: "đọc qua" — phải đọc thực sự bằng grep/read
6. KHÔNG BAO GIỜ: sửa file khi user chưa nói "fix"
7. KHI SPEC.md có §36A nhưng empty → vẫn FAIL
```

---

## 1. PURPOSE

Gate cuối cùng trước code. Bắt lỗi trước user.

---

## 2. AUDIT CHECKLIST

### §36A — Domain Traceability

```
[ ] §36A section present (search: "§36A" or "Domain Traceability")
[ ] Table has ≥10 rows
[ ] Table has columns: Screen Item | Type | Domain Source | DTO Field | Use Case | State(s)
[ ] Every row has Domain Source filled
[ ] Every row has DTO Field filled
[ ] Every row has Use Case reference
[ ] Every row has State(s) reference
```

### §36B — Canonical Standard

```
[ ] §36B section present
[ ] ≥13 checklist rows
[ ] All rows have PASS/FAIL status
[ ] Evidence provided for each FAIL
```

### §36D — I18N Compliance

```
[ ] §13 I18N keys section present
[ ] All keys use screen prefix (CTX-NNN_KEY)
[ ] No hardcoded text in wireframe
```

### §7 — DTO Definitions

```
[ ] TypeScript interface for every API endpoint
[ ] Every field has type annotation
[ ] Request DTO and Response DTO separated
```

### §9 — State Machine

```
[ ] State machine section present
[ ] ≥3 states defined
[ ] Transitions documented
[ ] Trigger events per transition
```

### §36E — Per-Screen Acceptance Statuses (6 trạng thái, định nghĩa MỘT LẦN ở đây)

> Định nghĩa chuẩn cho **mọi** gate downstream (SCREEN-MASTER GATE F/G/H/I, hard gate Q9,
> final acceptance). Không nơi nào khác được định nghĩa lại.

| Status | Meaning | Set by | Evidence artefact |
|---|---|---|---|
| `TECHNICAL_PASS` | `vue-tsc` / build / i18n parity / no `console.log` xanh **cho màn này** | `s13-evidence-audit` | command output + diff |
| `DOMAIN_PASS` | Mọi screen item trace về domain source; không có `DOMAIN_GAP` trong phạm vi màn | `s12` | `domain/design.md §6.1` + SPEC §10 |
| `FUNCTIONAL_PASS` | Action §6 và state §9 **được thực thi** và hành xử đúng như đặc tả | `s12` + `s10` | interaction review matrix + test refs |
| `DESIGN_REVIEW_PASS` | IA + visual + component review đã làm; không còn finding CRITICAL/HIGH mở | `s12` | review record §IA/§Visual/§Component |
| `UX_REVIEW_PASS` | Financial-UX fit + state coverage + usability verdict đã ghi | `s12` | review record §Financial UX/§States/§Critique |
| `SCREEN_ACCEPTANCE_PASS` | Cả 5 trạng thái trên đều đạt **cho màn này** | **SCREEN-MASTER GATE I** | review record header + issue register |

**Bất biến:** `TECHNICAL_PASS` **không** kéo theo bất kỳ trạng thái nào khác, và không
bao giờ kéo theo `SCREEN_ACCEPTANCE_PASS`. Đạt checklist kỹ thuật ≠ chất lượng sản phẩm.

**Quy tắc PASS:** một trạng thái chỉ được đặt `PASS` khi có artefact trỏ tới **và** artefact
đó không rỗng. Trạng thái không có artefact = chưa review, không phải PASS.

---

## 3. FINDING CLASSIFICATION

| Level | Meaning | Action |
|---|---|---|
| **P0** | Block — không thể code | STOP, báo user ngay |
| **P1** | Significant gap — cần fix trước code | Ghi nhận, fix nếu user yêu cầu |
| **P2** | Polish — có thể fix sau | Ghi nhận |

**Tên severity trong issue register** (`SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md`) là
**cùng một ladder**, đổi tên để đồng nhất với quy trình review:

| Register severity | s12 level | Chặn |
|---|---|---|
| CRITICAL | P0 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, `SCREEN_ACCEPTANCE_PASS` |
| HIGH | P1 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, `SCREEN_ACCEPTANCE_PASS` |
| MEDIUM | P2 | `SCREEN_ACCEPTANCE_PASS` (phải track) |
| LOW | (mới, dưới P2) | chỉ track |

ID format: `UX-{SCREEN_ID}-{seq}` (SCREEN_ID theo `resolve_screen_layout` — singleton `APA001`, sibling `PFL002E`).

---

# PART 2 — DESIGN & UX REVIEW (bắt buộc cho mọi màn)

> **Đây là phần làm cho một màn "đúng cấu trúc" trở thành "dùng được".** §36A/§36B/§36D
> ở trên kiểm tra **màn hình có đúng hình dạng không**. Part 2 kiểm tra **màn hình có
> làm được việc không**.
>
> **Phạm vi:** mọi màn bị đụng trong quá trình tái thiết kế (SCREEN-MASTER P9 trở đi), và
> mọi màn được đề xuất promotion. Không retro-block màn chưa ai đụng — xem rollout rule
> ở `WORKFLOW_DESIGN_REVIEW_AUDIT.md` §B.6.

## 2A. TEMPLATE & ARTEFACT

Artefact đầy đủ cho **một** màn: `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`,
điền theo 4 template:

| Template | Nội dung |
|---|---|
| `review/TEMPLATES/SCREEN_DESIGN_REVIEW_CHECKLIST.md` | 8 nhóm tiêu chí review (domain · IA · visual · financial UX · component · interaction · state · critique) |
| `review/TEMPLATES/COMPONENT_INTERACTION_REVIEW_MATRIX.md` | Ma trận component 4 nhóm A/B/C/D — chỉ component **thực sự có** trên màn |
| `review/TEMPLATES/SCREEN_DESIGN_CRITIQUE_REPORT.md` | Vòng phản biện độc lập (10 bước) |
| `review/TEMPLATES/SCREEN_ACCEPTANCE_EVIDENCE.md` | Bằng chứng nghiệm thu, kiểm chứng được |

Findings đi vào **register duy nhất** `review/UX_UI_ISSUE_REGISTER.md` (không tạo file
issue rải rác theo màn).

## 2B. DOMAIN & BUSINESS DESIGN REVIEW (§3.1 của directive)

Mỗi màn phải xác định, **lấy từ domain artifact chứ không từ màn hình**:

- Mục tiêu nghiệp vụ · đối tượng sử dụng · câu hỏi nghiệp vụ màn giải quyết ·
  thông tin người dùng **phải** thấy vs **có thể** thấy · hành động người dùng phải làm ·
  quan hệ Screen↔Domain↔Entity · dữ liệu vào/ra · business rule ràng buộc hiển thị &
  tương tác.

Chuỗi **Domain → Entity Research → Entity Model → Data → Calculation → Analytics →
Screen** phải chứng minh được không đứt đoạn cho màn này. Không thiết kế UI trước khi
hiểu nghiệp vụ; không tự sáng tạo field / rule / calculation / API.

→ Checklist §1 (10 mục) trong template.

## 2C. INFORMATION ARCHITECTURE REVIEW (§3.2)

§4 của SPEC phải trở thành **evaluative**, không chỉ descriptive. Bắt buộc ghi:
một **phương án bố cục thay thế** đã cân nhắc và lý do phương án hiện tại thắng.
"Đã được SPEC/prototype trước đó" **không phải** lý do hợp lệ.

Đánh giá: cấu trúc tổng thể · phân cấp thông tin · thứ tự nhóm nội dung · vị trí nhóm
chức năng · quan hệ thông tin chính/phụ · mật độ · khả năng đọc & so sánh · khả năng
điều hướng · cách tổ chức khi dữ liệu tăng.

→ Checklist §2 (10 mục, mục 2.10 là hàng chống neo bám).

## 2D. VISUAL DESIGN REVIEW (§3.3)

Chấm **theo tham chiếu** `LAW.md` MUST/MUST NOT + s7 catalog 13–16 — không chép lại luật:
grid & layout · spacing & alignment · typography · component sizing · colour · border &
elevation · visual hierarchy · responsive · nhất quán Design System · đọc được ở mật độ
dữ liệu cao.

**Luật riêng Finora:** không được đánh đổi chất lượng trình bày dữ liệu tài chính để lấy
giao diện trang trí.

→ Checklist §3 (12 mục).

## 2E. COMPONENT-LEVEL REVIEW (§3.4) — BẮT BUỘC

**Không được chỉ review tổng thể màn hình.** Phải xét **từng loại component thực sự
xuất hiện** trên màn, theo 4 nhóm:

- **A. Button & Actions** — Add/Create · Edit · Delete · Save · Cancel · Confirm · Apply ·
  Reset · Refresh · Export · Import · Navigation · Contextual
- **B. Input & Selection** — Input · Textarea · Combobox · Select · Multi-select · Dropdown ·
  Searchable dropdown · Date picker · Range picker · Checkbox · Radio · Switch
- **C. Data Presentation** — Table · Financial table · Ledger · Matrix · Chart · KPI ·
  Summary · Pagination · Sorting · Filtering · Column configuration
- **D. Overlay & Secondary** — Modal · Nested modal · Confirmation dialog · Popover ·
  Tooltip · Context menu · Setting menu · Drawer · Accordion · Tab · Filter panel

Với **mỗi** component, phán xử 9 câu hỏi: cần thiết không? · vị trí hợp lý không? · kích
thước & trình bày? · tên dễ hiểu? · chức năng rõ? · trạng thái đủ? · thao tác thừa/thiếu? ·
có phương án tương tác tốt hơn? · nhất quán Design System?

**Cấm** chỉ kiểm tra component "có tồn tại trong DOM/Vue template". Component có trong màn
mà không có dòng trong ma trận ⇒ review chưa hoàn tất.

Hành vi primitive của component do `s7/12-component-interaction-behavior.md` +
`s7/15-component-selection-matrix.md` sở hữu — ma trận này **tham chiếu**, không định nghĩa lại.

→ `COMPONENT_INTERACTION_REVIEW_MATRIX.md` + Checklist §5.

## 2F. FUNCTIONAL INTERACTION REVIEW (§3.5)

Phải kiểm tra **hành vi thực tế**, không phải khai báo:

Button thực sự làm đúng action · dropdown mở/chọn/đóng và cập nhật giá trị · combobox
xử lý danh sách dài và trạng thái rỗng · modal mở/đóng/xác nhận/hủy · form validation
đúng · delete có xác nhận khi cần · setting lưu và áp dụng · filter ảnh hưởng đúng tập
dữ liệu · sorting & pagination đúng · export đúng phạm vi.

**Cấm** button giả / interaction giả / component chỉ tồn tại để hoàn thành giao diện.

Nếu backend chưa có: phân loại rõ `MOCK` · `UNVERIFIED` · `DOMAIN_GAP`. **Không được tuyên
bố chức năng production đã hoàn thành.**

→ Checklist §6 (12 mục) + cột "Behaviour verified" của ma trận component.

## 2G. STATE & EDGE CASE REVIEW (§3.6)

Mỗi màn phải kiểm tra các trạng thái **phù hợp với nghiệp vụ**:

INITIAL · LOADING · EMPTY · POPULATED · ERROR · VALIDATION · EDITING · READ-ONLY ·
DISABLED · PERMISSION DENIED · SUCCESS · CONFIRMATION

Cộng các trạng thái phát sinh từ tương tác riêng của màn (mở modal, mở dropdown, mở
setting, áp filter, thêm/sửa/xoá) — mỗi trạng thái phải **được xử lý** và **điều được
tới được**.

**Không được chỉ kiểm tra trạng thái mặc định.** State "không cần" vẫn phải ghi lý do.

> Lưu ý: validator `validate_spec_structure.py` chỉ yêu cầu ≥3/4 state
> (INITIAL/LOADING/LOADED/ERROR) — đó là **sàn**, không phải mục tiêu. Sàn không thay
> thế cho review này.

→ Checklist §7.

## 2H. FINANCIAL PRODUCT UX REVIEW (§3.7)

Không áp tư duy CRUD cho mọi màn. Phải **đặt tên archetype** của màn và đánh giá sự phù
hợp:

financial statement · cash flow · portfolio allocation · performance attribution ·
scenario analysis · sensitivity analysis · correlation matrix · period comparison ·
reconciliation · ledger · transaction history · risk analysis

Đánh giá khả năng: đối chiếu giữa các kỳ · so sánh các đối tượng · theo dõi biến động ·
phát hiện bất thường · phân tích quan hệ · truy xuất nguồn dữ liệu · hiểu ngữ cảnh chỉ số.

**Cấm** thay bảng/ma trận bằng card chỉ vì dễ triển khai hoặc "có vẻ hiện đại".

Số tài chính: dùng `s4` §19.1 — thiếu dữ liệu ≠ 0 · money luôn có mã tiền tệ · phần trăm
luôn có scale · Δ có base xác định.

→ Checklist §4 (12 mục).

## 2I. DESIGN CRITIQUE & IMPROVEMENT LOOP (§3.8) — BẮT BUỘC

**Không được để Claude tự chấm thiết kế của mình bằng cách kiểm tra "có lỗi không".**
Phải có vòng phản biện độc lập, 10 bước:

1. Đánh giá theo yêu cầu nghiệp vụ
2. Đánh giá theo kiến trúc thông tin
3. Đánh giá theo chất lượng thị giác
4. Đánh giá từng component
5. Đánh giá hành vi tương tác
6. Đánh giá khả năng sử dụng thực tế
7. **Xác định điểm chưa tối ưu**
8. Đề xuất phương án cải thiện
9. Thực hiện cải thiện
10. **Kiểm tra lại sau cải thiện**

**Phải chủ động tìm vấn đề**, không chờ lỗi xuất hiện. Bước 7 phải có nội dung.

**Nếu không phát hiện vấn đề:** phải ghi rõ *đã kiểm tra những gì*, *bằng chứng nào hỗ trợ
kết luận*, và *vì sao giữ nguyên thiết kế*. "Không thấy vấn đề" không phải kết luận hợp lệ
khi không có bằng chứng.

**Không bắt buộc phải thay đổi mọi màn — nhưng bắt buộc phải review mọi màn.**

→ `SCREEN_DESIGN_CRITIQUE_REPORT.md` (10 bước, §5 bắt buộc có nội dung).

## 2J. STOP CONDITION (mở rộng)

Một màn **được review xong** khi:

- [ ] §36A / §36B / §36D / §7 / §9 PASS (như trên)
- [ ] Review record tồn tại tại `review/screens/{SCREEN_ID}.md`, **không rỗng**
- [ ] Checklist §1–§8 đầy đủ, mọi mục có verdict + evidence
- [ ] Ma trận component: mọi component có trên màn đều có dòng; cột "Behaviour verified"
      không còn `NO`
- [ ] §7 state: mọi trạng thái nghiệp vụ đánh dấu bắt buộc đều "handled + reachable"
- [ ] Critique report §5 có nội dung (hoặc bằng chứng giữ nguyên)
- [ ] Không còn finding CRITICAL/HIGH mở trong `UX_UI_ISSUE_REGISTER.md`
- [ ] 6 trạng thái nghiệm thu đã được đánh dấu (trừ `SCREEN_ACCEPTANCE_PASS` — GATE I chỉ)

**STOP — không tự mở rộng sang màn khác, không tự sửa ngoài phạm vi.**

---

## §EXCEL — Financial Calculation Verification (Damodaran)

> **Applies when:** auditing financial calculation code, formula implementation, or domain service
> **Source:** Damodaran workbooks (capstru.xlsx, fcffginzu.xlsx, wacccalc.xls)

### §EXCEL-01: Formula traceability to Damodaran cell

| | |
|---|---|
| **Check** | Every financial metric has source: file!cell reference |
| **Test** | grep cell reference in source code matches EXTRACTION_MATRIX |
| **Evidence** | `ICR → capstru.xlsx D7`, `d1 → fcffginzu.xlsx B20` |
| **P0 if** | Formula implemented but no Damodaran cell reference found |

### §EXCEL-02: WACC invariant — Kd_AT ≤ WACC ≤ Ke

| | |
|---|---|
| **Check** | Computed WACC satisfies: after-tax cost of debt ≤ WACC ≤ cost of equity |
| **Test** | `assert kd_at <= wacc <= ke` |
| **Evidence** | `capstru.xlsx C19 = C15*C18+C16*C17` → 0.0488 ≤ 0.0923 ≤ 0.111 |
| **P0 if** | WACC outside [Kd_AT, Ke] range |

### §EXCEL-03: Hamada — β_L ≥ β_U

| | |
|---|---|
| **Check** | Levered beta ≥ unlevered beta for positive D/E and positive tax |
| **Test** | `hamada_unlever(1.4, 0.4, 0.2) = 1.061; assert 1.4 >= 1.061` |
| **Evidence** | `capstru.xlsx B50 = B39/(1+B47/(1-B47)*(1-B46))` |
| **P0 if** | β_L < β_U (wrong formula direction — likely multiplication instead of division) |

### §EXCEL-04: Terminal Value — WACC > g

| | |
|---|---|
| **Check** | WACC must exceed terminal growth rate for Gordon Growth convergence |
| **Test** | `assert wacc > growth_rate` |
| **Evidence** | `fcffsimple.xlsx C19 = C11*(1+C18)/(C18-$C$16)` |
| **P0 if** | WACC ≤ growth rate (division by zero or negative TV) |

### §EXCEL-05: Country ERP lookup

| | |
|---|---|
| **Check** | Vietnam → 12.5%, US → 5.5% |
| **Test** | `assert country_erp("Vietnam") == 0.125; assert country_erp("US") == 0.055` |
| **Evidence** | `wacccalc.xls` Country ERP sheet (158 rows, 144 countries + 11 regional) |
| **P0 if** | Lookup returns wrong value or raises error for known country |

### §EXCEL-06: Tax rate lookup

| | |
|---|---|
| **Check** | Vietnam → 20%, US → 21% |
| **Test** | `assert tax_rate("Vietnam") == 0.20; assert tax_rate("US") == 0.21` |
| **Evidence** | `wacccalc.xls` Tax Rates sheet (175 rows, 161 countries) |
| **P0 if** | Lookup returns wrong value |

### §EXCEL-07: Synthetic rating — correct ICR band mapping

| | |
|---|---|
| **Check** | ICR 5.0 → Baa2/BBB, spread 1.6% (Large Mfg); ICR 3.5 → Ba1/BB+, spread 2.4% |
| **Test** | `grade, spread = synthetic_rating(5.0, "LARGE_MFG"); assert grade == "Baa2/BBB"` |
| **Evidence** | `capstru.xlsx D8 = VLOOKUP(D7,A15:D29,3)` |
| **P0 if** | Wrong grade or spread for given ICR |

### §EXCEL-08: Black-Scholes — d2 = d1 − σ×√T

| | |
|---|---|
| **Check** | d2 = d1 − volatility × sqrt(time) |
| **Test** | `assert abs(d2 - (d1 - sigma * sqrt(T))) < epsilon` |
| **Evidence** | `fcffginzu.xlsx B23 = B20-B13*SQRT(C17)` |
| **P0 if** | d2 ≠ d1 − σ√T |

### §EXCEL-09: Merton — C ≥ 0 (limited liability)

| | |
|---|---|
| **Check** | Call option value is non-negative for all valid inputs |
| **Test** | `assert merton_call(100, 80, 0.045, 0.03, 0.25, 3.0) >= 0` |
| **Evidence** | `fcffginzu.xlsx C26 = C17*EXP(...)*B21-C16*EXP(...)*B24` |
| **P0 if** | Call value < 0 (limited liability violation) |

### §EXCEL-10: Hamada round-trip identity

| | |
|---|---|
| **Check** | β_L → β_U → β_L returns original value |
| **Test** | `beta_u = hamada_unlever(1.4, 0.4, 0.2); beta_l = hamada_relever(beta_u, 0.4, 0.2); assert abs(beta_l - 1.4) < 1e-10` |
| **Evidence** | Round-trip must hold for any β_L, D/E, t |
| **P0 if** | Round-trip produces different β_L |

### §EXCEL-11: ICR — zero interest convention

| | |
|---|---|
| **Check** | Interest = 0 → ICR = 10,000,000 (Damodaran convention) |
| **Test** | `assert interest_coverage_ratio(100, 0) == 10_000_000.0` |
| **Evidence** | `capstru.xlsx D7 = IF(F4>0,F3/F4,10000000)` |
| **P0 if** | Returns different value or raises error |

### §EXCEL-12: Kd floor — 0.5% minimum

| | |
|---|---|
| **Check** | Pre-tax cost of debt has 0.5% floor |
| **Test** | `assert pre_tax_cost_of_debt(0.001, 0.004, 0) >= 0.005` |
| **Evidence** | Damodaran convention — pre-tax Kd never below 0.5% |
| **P1 if** | Kd < 0.5% without user override |
```

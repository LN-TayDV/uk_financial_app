# FINANCIAL UI GRAMMAR ENGINE
# UK-Inspired Spatial & Interaction Layout Intelligence
# Version: 1.0

> Skill entry: `Skill(financial-ui-grammar-engine)/SKILL.md`  
> Living rules: `UK-UI-GRAMMAR.md` · Design authority: `financial-ui/grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md`

---

# 0. MỤC ĐÍCH

Skill này là nền tảng bắt buộc cho toàn bộ `/fn-ui`.

Mục tiêu KHÔNG PHẢI:

- làm UI đẹp hơn;
- đổi màu;
- đổi button;
- đổi font;
- copy một vài màn hình UK;
- tạo layout tùy ý;
- làm cho màn hình "trông hiện đại".

Mục tiêu thực sự:

> Reverse-engineer cách Universal Kinjirou (UK) tổ chức thông tin,
> không gian, component, navigation, list/detail, form, table, action,
> trạng thái và workflow thành một UI Grammar có thể áp dụng lại.

Sau khi xây dựng Grammar này:

`/fn-ui <group>` hoặc `/fn-ui <screen>`

PHẢI sử dụng Grammar làm nguồn quyết định layout.

Không được bố trí component theo cảm tính.

---

# 1. NGUYÊN TẮC CAO NHẤT

## RULE 1.1 — Current UI được coi là SAI cho mục đích layout

Màn hình hiện tại KHÔNG được xem là baseline UI.

Không được suy luận:

> "Component hiện đang nằm ở đây nên giữ nguyên."

Phải suy luận:

> "Component này thuộc loại thông tin nào?
> Người dùng cần thao tác với nó như thế nào?
> UK thường đặt loại component này ở đâu?
> Quan hệ không gian nào là phù hợp?"

Current UI chỉ được dùng để:

- xác định business capability;
- xác định component đang tồn tại;
- xác định binding;
- xác định event;
- xác định validation;
- xác định data;
- xác định workflow.

Không được coi current layout là chuẩn.

---

# 2. NGUỒN THAM CHIẾU UK

Primary reference:

```text
C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view
```

Đây là nguồn để Reverse Engineering UI Grammar.

Không được chỉ đọc một vài file.

Không được chọn ngẫu nhiên 3-5 màn hình rồi kết luận.

Phải nghiên cứu theo CATEGORY.

---

# 3. UK REVERSE ENGINEERING PHASE

Trước khi sửa UI, phải xây dựng hoặc cập nhật:

`UK-UI-GRAMMAR.md`

Nếu file đã tồn tại:

- phải đọc;
- phải kiểm chứng;
- phải bổ sung;
- phải sửa rule sai;
- không được mặc nhiên tin rule cũ.

Companion evidence (do not replace this file):

- `financial-ui/grammar/UK-SCREEN-INVENTORY.md`
- `financial-ui/grammar/UK-PATTERN-LIBRARY.md`
- `financial-ui/grammar/UK-SPATIAL-GRAMMAR.md`
- `financial-ui/grammar/UK-INTERACTION-GRAMMAR.md`

---

# 4. PHÂN LOẠI MÀN HÌNH UK

Phải tìm và phân loại các màn hình UK thành tối thiểu:

1. MASTER LIST + DETAIL
2. MASTER LIST + FORM
3. LIST + DETAIL
4. LIST + DETAIL + HISTORY
5. TABLE + DETAIL
6. TABLE + CHART
7. TABLE + SUMMARY
8. SEARCH + RESULT
9. SEARCH + DETAIL
10. FORM
11. FORM + HISTORY
12. FORM + RELATED DATA
13. DASHBOARD
14. CONFIGURATION
15. MULTI-STEP
16. MODAL / DIALOG
17. TREE + DETAIL
18. DATE-RANGE + RESULT
19. SELECTION + DETAIL
20. REPORT / OUTPUT
21. IMPORT / EXPORT
22. WORKFLOW / PROCESSING

Mỗi category phải có trong `UK-UI-GRAMMAR.md`:

- layout structure;
- spatial hierarchy;
- component relationship;
- sizing rules;
- alignment rules;
- interaction rules;
- empty-state rules;
- overflow rules;
- responsive rules;
- table rules;
- detail rules;
- action rules.

---

# 5. KHÔNG ĐƯỢC HỌC UK BẰNG CÁCH "NHÌN"

Không được chỉ quan sát screenshot và nói:

> "UK có sidebar bên trái."

Phải chuyển observation thành RULE.

SAI:

> UK có list bên trái.

ĐÚNG:

> Khi một màn hình có entity collection + selected entity detail,
> collection đóng vai trò navigation/context selector,
> detail đóng vai trò primary workspace.
> Collection phải nằm ở vùng dễ scan và có width ổn định.
> Detail chiếm phần không gian còn lại.
> Selection phải được biểu diễn rõ ràng.
> Detail không được xuất hiện như một panel độc lập không có quan hệ với selection.

---

# 6. UI GRAMMAR = COMPONENT RELATIONSHIP

Không chỉ học từng component. Phải học quan hệ giữa component.

TABLE → DETAIL:

- table là navigation/context source;
- detail là consequence của selection;
- detail không được cạnh tranh visual priority với table khi table là primary job (hoặc ngược lại nếu detail là primary — declare);
- selected row phải có visual state;
- detail phải nằm trong cùng spatial context;
- không được đặt detail ở vị trí khiến user phải scan toàn màn hình để tìm consequence.

---

# 7. TABLE → CHART

Không mặc định xếp dọc tùy ý. Xác định:

- chart giải thích / summarize / filter table?
- chart independent analysis?
- cùng time axis / entity scope?

Nếu TABLE = source of truth và CHART = interpretation → hierarchy TABLE → CHART.  
Nếu CHART = primary decision và TABLE = evidence → CHART → TABLE có thể đúng.  
Không quyết định bằng convention đơn giản.

---

# 8. TABLE → DETAIL (học sâu)

| Case | Pattern | Khi nào |
|------|---------|---------|
| A | TABLE → click → DETAIL (navigate) | Detail là workflow riêng / full width |
| B | LIST → DETAIL | Collection nhỏ, identity-first |
| C | TABLE → side detail | High-frequency select↔inspect |
| D | TABLE → full detail area below | Table needs full width; detail short |
| E | TABLE → modal detail | Rare / confirm / picker sub-task |

---

# 9. COMPONENT PLACEMENT GRAMMAR

Mỗi component phải trả lời 7 câu:

1. Nó phục vụ task nào?
2. Nó thuộc information hierarchy nào?
3. Nó phụ thuộc component nào?
4. Component nào phụ thuộc nó?
5. User nhìn nó trước hay sau?
6. User thao tác nó trước hay sau?
7. Nó nên nằm ở đâu để giảm cognitive load?

Nếu không trả lời được: **KHÔNG ĐƯỢC ĐẶT COMPONENT.**

---

# 10. SPATIAL PRIORITY

L0 Global Navigation · L1 Screen Identity · L2 Primary Task · L3 Context/Filter · L4 Primary Data · L5 Supporting · L6 Secondary Action · L7 Auxiliary · L8 Technical/Rare.

Không để L6/L7/L8 chiếm visual space lớn hơn L2/L3/L4.

---

# 11. FIRST VIEW RULE

Viewport đầu phải trả lời: đang ở đâu · làm gì · chọn gì · xem data nào · action chính là gì.  
Phải scan quá nhiều vùng để hiểu → **FAIL**.

---

# 12. ONE SCREEN = ONE PRIMARY JOB

Task A+B+C+D ngang hàng → đánh giá tab / sub-screen / modal / drill-down / progressive disclosure. Không nhồi một viewport.

---

# 13. KINJIROU SIMPLICITY PRINCIPLE

UK = reference về simplicity, task focus, spatial consistency, predictable interaction, hierarchy, master/detail, list/form, action placement, density — **không** copy visual.

> User nhìn màn hình và biết ngay: "Tôi đang ở đâu và tôi phải làm gì tiếp theo."

---

# 14. KHÔNG ĐƯỢC NHỒI COMPONENT

20 controls ≠ 20 hiển thị đồng thời. Phân PRIMARY / SECONDARY / OPTIONAL / ADVANCED / RARE → progressive disclosure / tabs / accordion / modal / drill-down / secondary action area.

---

# 15. HORIZONTAL SPACE RULE

Không LEFT=20% RIGHT=80% chỉ vì "còn chỗ". Width từ content density, reading width, interaction frequency, column count, label length, scanning.

List selector ~240–360px vì đủ identifier + label + search + selection + scrollbar — không vì số tuyệt đối thần thánh.

---

# 16. VERTICAL RHYTHM

Header → Primary controls → Context → Primary content → Supporting.  
Không theo thứ tự DOM nếu không phản ánh task flow.

---

# 17. ALIGNMENT RULE

Related controls share visual columns. Không zigzag label/input vì CSS thuận tiện.

---

# 18. FORM GRAMMAR

Nhóm theo domain meaning: Identity · Context · Core · Optional · Advanced · Notes.  
**Không** theo HTML / DB / API / object property order.

---

# 19. ACTION GRAMMAR

PRIMARY · SECONDARY · DESTRUCTIVE · UTILITY.  
Primary: dễ tìm, gần task, visual priority.  
Destructive: không dễ nhầm với primary; confirm nếu cần.  
Utility: không chiếm chỗ primary task.

---

# 20. BUTTON PLACEMENT

Button gần object nó tác động (Add gần table, Save gần form, Edit/Delete gần selected entity). Không data dưới / button trên xa.

---

# 21–24. TABLE / WIDTH / DENSITY / NUMERIC

Mỗi table: purpose, row meaning, primary/numeric/action columns, selection, sort/filter/page, overflow, empty.  
Không full-width vanity nếu 4 cột không cần. Dense enough for financial work, not compressed. Numbers align consistently, comparable, unit rõ.

---

# 25–26. CHART / CHART+TABLE

Chart chỉ khi giúp hiểu/quyết định điều table khó thể hiện. Không trang trí / lấp trống.  
Cùng tồn tại → declare PRIMARY vs SUPPORTING; không equal weight nếu không cần cả hai đồng thời.

---

# 27–28. DETAIL / MASTER-DETAIL

Detail trả lời: object nào · vì sao · action gì · quay lại list thế nào · phụ thuộc selection?  
Selected entity phải rõ — không để user đoán.

```text
┌──────────────┬──────────────────────────────┐
│ MASTER       │ DETAIL                       │
│ Search+List  │ Selected · Summary · Details · Actions │
└──────────────┴──────────────────────────────┘
```

Không chèn whitespace vô nghĩa giữa list và detail.

---

# 29–31. EMPTY SPACE / EMPTY STATE / VIEWPORT

Whitespace = cognitive | structural | responsive — else FAIL.  
Empty state: trạng thái + next step; không chiếm cực lớn.  
Không 30% content / 70% meaningless whitespace; cũng không 95%/5%.

---

# 32–35. REGION / NEIGHBORHOOD / VISUAL PATH / SCANNING

Mỗi region một responsibility. Đánh giá 8 hướng quanh mỗi component.  
Visual path = ENTRY → CONTEXT → PRIMARY ACTION → PRIMARY DATA → DECISION → NEXT ACTION.  
Nếu visual order ≠ task order → REFACTOR. Scanning không chống hierarchy.

---

# 36. FINANCIAL DECISION RULE

Ưu tiên mặc định: Amount → Direction/movement → Time → Entity → Status → Comparison → Detail (điều chỉnh theo screen type).

---

# 37–38. DO NOT COPY UK LITERALLY · EVIDENCE

Pattern → purpose → spatial relationship → map SPA → validate → implement.  
Mỗi quyết định quan trọng: DECISION + EVIDENCE (multi-screen) + PATTERN ID + CONFIDENCE.

---

# 39. UI DECISION RECORD

Trước khi code: `UI-DECISION.md` (xem `templates/UI-DECISION.md`).

---

# 40. KHÔNG ĐƯỢC CODE NGAY

PHASE 1 Inventory → 2 Business → 3 Component classification → 4 UK match → 5 Spatial → 6 Alternatives → 7 Decision → 8 Implement → 9 Visual validation → 10 Second-pass refinement.

---

# 41. COMPONENT INVENTORY

| Component | Type | Purpose | Priority | Dependency | Frequency |

Chưa có bảng → **KHÔNG được refactor.**

---

# 42–43. LAYOUT ALTERNATIVES + SCORING

≥3 candidates A/B/C. Score /10 mỗi tiêu chí → /100:

Task clarity · UK consistency · Cognitive load · Scan efficiency · Spatial efficiency · Data readability · Action discoverability · Financial usability · Visual hierarchy · Maintainability.

Không chọn vì "trông đẹp". **PASS layout ≥ 90/100** và không Hard Fail.

---

# 44. HARD FAIL

primary task không rõ · component quan trọng bị đẩy xuống · whitespace vô nghĩa lớn · table quá rộng vô lý · detail không liên hệ selection · chart không purpose · action xa object · form không grouping · phải scan toàn màn · quá nhiều task cùng cấp · hierarchy ≠ business · khác UK không lý do.

---

# 45–47. SELF-CRITIQUE · SECOND PASS · THIRD PASS

Pass: Functional · Layout · UK Grammar · Spatial · Cognition · Financial · Visual cleanliness.  
Sau Pass 1: **≥3 layout problems** bắt buộc rồi sửa.  
Third pass: review **toàn** màn — một fix không tạo fail vùng khác.

---

# 48–49. PIXEL-LEVEL + WHY HERE

Cân nhắc x/y/width/height/gap/alignment/baseline/grouping/weight — mỗi cái có spatial reason.  
WHY HERE / WIDTH / HEIGHT / ABOVE / BESIDE / NOT BELOW / NOT TAB / NOT MODAL / NOT SEPARATE / NOT DISCLOSE — thiếu → chưa đạt.

---

# 50. REFACTOR UNTIL BEST

Không "reasonable UI". Iterate đến hết Hard Fail, score ≥90, task rõ, spatial rõ, UK hợp lý, placement có lý do.

---

# 51–53. RULES MUTABLE · QUALITY · CONFLICT

KEEP / UPDATE / REPLACE / REMOVE / MERGE.  
Rule format: WHEN / IF / THEN / BECAUSE / EXCEPTION / EVIDENCE.  
Priority: Business → Task clarity → Info hierarchy → UK Grammar → Financial UI → Design system → Visual consistency → Implementation convenience.

---

# 54–56. /FN-UI CONTRACT · GROUP · CROSS-SCREEN

Refactor **cả group**. Shared grammar cho nav/filter/header/action/table/detail/analysis.  
Cùng filter/selector/table pattern → vị trí & interaction nhất quán trừ khi có UX reason rõ.

---

# 57–58. LEARNING LOOP · DEDUPLICATION

Sau mỗi group: pattern mới → verify UK → update Grammar → conflict → merge → remove dư.  
Grammar **nhỏ hơn nhưng mạnh hơn**. 5 rules cùng ý → MERGE. Rule không quyết định được gì → REMOVE.

---

# 59. FINAL VALIDATION

USER / SPATIAL / INFORMATION / UK / FINANCIAL checklists (Engine SKILL + quality gate).

---

# 60. FINAL OUTPUT

Báo cáo theo `Skill(fn-ui)/GROUP-REPORT-TEMPLATE.md` + Grammar KEEP/UPDATE/REPLACE/REMOVE/MERGE + scores /100 + PASS/FAIL.

---

# 61. ABSOLUTE PROHIBITIONS

Không: vài CSS gọi refactor · đổi màu gọi redesign · copy layout hiện tại · copy một màn UK · đọc 3 màn rồi tạo rule · đặt vì còn chỗ · full-width mặc định · card mọi thứ · chart trang trí · nhồi một viewport · giữ layout vì code cũ · DONE sau một pass · bỏ visual validation · whitespace lớn = tốt · layout không spatial rationale.

---

# 62. CORE PHILOSOPHY

```text
BUSINESS TASK → INFORMATION HIERARCHY → USER FLOW
  → COMPONENT RELATIONSHIP → SPATIAL RELATIONSHIP
  → VISUAL HIERARCHY → INTERACTION
```

Không hỏi "Component đặt ở đâu?"  
Hỏi: "User cần hiểu/thao tác theo thứ tự nào, và spatial arrangement nào làm thứ tự đó tự nhiên nhất?"

---

# 63. ULTIMATE RULE

> NEVER PLACE A COMPONENT BECAUSE THERE IS SPACE.

Luôn vì THERE IS A USER REASON — và mỗi vị trí cần:

BUSINESS REASON + UX REASON + SPATIAL REASON + UK EVIDENCE + VISUAL HIERARCHY.

Thiếu một → reconsider layout.

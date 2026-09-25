# Workflow 2 — Design (`/fn-ui` group reconstruct)

> Nguồn: `screen-design` + `slash/fn-ui.md` + `grammar-engine`.
> **Tuyệt đối không** bắt đầu bằng sửa HTML/CSS.

---

## 1. Phạm vi

`/fn-ui <GROUP>` = reconstruct **cả một Functional Group** (tất cả màn trong group),
không phải 1 màn, không phải màn dễ nhất, không phải màn đại diện.

**Không** dùng cho polish CSS hằng ngày → [`implementation.md`](./implementation.md).

---

## 2. Absolute gate — claim UK

```text
FORBIDDEN: "I analyzed UK" mà không có docs/ui-grammar/UK-VIEW-COVERAGE.md
FORBIDDEN: NOT_ANALYZED > 0 khi claim corpus đã cover
FORBIDDEN: "Applied UK" mà không có UK Pattern → Rule → Screen → Component → Decision
FORBIDDEN: "Improved UI" mà không có Before/After/Reason/Evidence/Rule/Visual Audit
```

---

## 3. Execution order (12 phase, bắt buộc)

```text
PHASE 1  — DISCOVERY           Scan toàn bộ GROUP
PHASE 2  — UK LEARNING         Verify/update UK-VIEW-COVERAGE; match pattern theo interaction
PHASE 3  — GRAMMAR EXTRACTION  Áp dụng docs/ui-grammar/* (KHÔNG phải style token)
PHASE 4  — RULE CONFLICT       vs project rules → KEEP/UPDATE/REPLACE/REMOVE/MERGE
PHASE 5  — RULE UPDATE         Ghi thay đổi vào grammar / uk-design RULES.md
PHASE 6  — GROUP LAYOUT MODEL  Shared axes: nav/filter/table/detail/action
PHASE 7  — SCREEN REFACTOR     MỌI màn (không phải màn đầu / dễ / đại diện)
PHASE 8  — VISUAL AUDIT        Từng màn + reading order + lint
PHASE 9  — CROSS-SCREEN AUDIT  Group consistency
PHASE 10 — SECOND PASS         Tìm ≥3 lỗi layout & sửa; audit lại
PHASE 11 — FINAL LINT          Layout lint
PHASE 12 — FINAL REPORT        DONE chỉ khi checklist đủ
```

Trước Phase 7 (code): **UI-DECISION.md** (≥3 layout scored) + SCREEN LAYOUT PLAN.

---

## 4. NGĂN PHỦ TINH THẦN (absolute)

1. **Current UI SAI về layout** — chỉ là INPUT cho capability/binding/data/workflow.
2. **Không đặt component vì còn chỗ** — chỉ vì lý do user/business/spatial/UK.
3. **Không code trước khi** có inventory → UK match → ≥3 layout option → scored decision → `UI-DECISION.md`.
4. **Quan hệ hơn template** — `Table↔Detail`, `Table↔Chart`, `List↔Detail`, `Filter→Data→Decision` là **relationship pattern**, không phải khung cứng cho mọi màn.
5. **Second pass bắt buộc** — tìm ≥3 lỗi layout sau implement đầu; pass 3 = review toàn màn.
6. **Rule không bất di bất dịch** — KEEP / UPDATE / REPLACE / REMOVE / MERGE.
7. **Ultimate rule:** WHY HERE / WHY THIS WIDTH / WHY BESIDE / WHY NOT TAB|MODAL|SPLIT — không trả lời được thì layout FAIL.

---

## 5. Component gate — 7 câu

Trước khi đặt bất kỳ major component nào:

1. Phục vụ task nào?
2. Thuộc level hierarchy nào?
3. Phụ thuộc gì?
4. Có gì phụ thuộc nó?
5. User nhìn trước hay sau?
6. User thao tác trước hay sau?
7. Đặt ở đâu giảm cognitive load nhất?

**Không trả lời được → KHÔNG ĐẶT.**

### Phân loại role (mỗi component đúng 1 role)

`INFORMATION | INPUT | SETTING | ACTION | RESULT | DETAIL | NAVIGATION`

**Cấm** flat-pack nhiều role khác nhau trên một mặt phẳng chỉ vì còn chỗ.
Group INPUT/SETTING theo **spacing + hierarchy**, không theo card trang trí.
RESULT không trộn vào hàng control như một blob ngang hàng.

---

## 6. Spatial priority L0–L8

```text
L0 Global navigation
L1 Screen identity
L2 Primary task
L3 Context / filter
L4 Primary data
L5 Supporting
L6 Secondary action
L7 Auxiliary
L8 Rare / technical
```

**L6–L8 không được chiếm nhiều không gian hơn L2–L4.**

---

## 7. UI-DECISION.md (bắt buộc trước code)

Template: [`../qa/audit.md`](../qa/audit.md) § UI-DECISION.

| Artifact | Bắt buộc |
|----------|----------|
| Component inventory table | ✅ (không có → không refactor) |
| ≥3 layout candidates A/B/C | ✅ |
| Scorecard /100 | ✅ (≥90 để PASS) |
| `UI-DECISION.md` mỗi screen/family | ✅ trước code |
| UK evidence (≥ multi-screen khi là pattern) | ✅ |
| Hard-fail check | ✅ |

### Tiêu chí chấm điểm

Task clarity · UK consistency · Cognitive load · Scan efficiency · Spatial efficiency · Data readability · Action discoverability · Financial usability · Visual hierarchy · Maintainability.

**Không chọn vì "trông đẹp".** PASS = ≥90/100 và không Hard Fail.

### Hard Fail

Primary task không rõ · major component bị đẩy xuống · whitespace vô nghĩa lớn · bảng quá rộng vô lý · detail không liên hệ selection · chart không có purpose · action xa object · form không grouping · phải scan toàn màn · quá nhiều task cùng cấp · hierarchy ≠ business · khác UK không có lý do.

---

## 8. Classify mọi component — 7 UK category

Reverse-engineer UK theo **category**, không đọc 3–5 màn rồi kết luận:

`MASTER LIST + DETAIL` · `MASTER LIST + FORM` · `LIST + DETAIL` · `LIST + DETAIL + HISTORY` · `TABLE + DETAIL` · `TABLE + CHART` · `TABLE + SUMMARY` · `SEARCH + RESULT` · `SEARCH + DETAIL` · `FORM` · `FORM + HISTORY` · `FORM + RELATED DATA` · `DASHBOARD` · `CONFIGURATION` · `MULTI-STEP` · `MODAL / DIALOG` · `TREE + DETAIL` · `DATE-RANGE + RESULT` · `SELECTION + DETAIL` · `REPORT / OUTPUT` · `IMPORT / EXPORT` · `WORKFLOW / PROCESSING`

**Không học UK bằng cách "nhìn":**

```text
SAI:   "UK có list bên trái."
ĐÚNG:  "Khi màn có entity collection + selected detail, collection là
        navigation/context selector, detail là primary workspace.
        Collection nằm ở vùng dễ scan, width ổn định. Detail chiếm
        phần còn lại. Selection phải thể hiện rõ. Detail không được
        xuất hiện như panel độc lập không quan hệ với selection."
```

---

## 9. Width & rhythm rules

- **Horizontal:** không `20% / 80%` vì "còn chỗ". Width từ content density, reading width, interaction frequency, column count, label length, scanning. List selector ~240–360px vì đủ identifier + label + search + selection + scrollbar — **không** vì số tuyệt đối.
- **Vertical rhythm:** Header → primary controls → context → primary content → supporting. Không theo DOM order nếu không phản ánh task flow.
- **Alignment:** control liên quan dùng chung cột thị giác. Không zigzag label/input vì CSS thuận tiện.

---

## 10. Nhóm contract

- `/fn-ui <group>` → inventory **tất cả** màn → refactor **tất cả** → cross-screen grammar
- Cùng interaction pattern → filter/table/detail/action nhất quán, trừ khi có **UX exception đã ghi**
- Group refactor xong → cập nhật `uk-design/RULES.md` (M/R/O) + `../MAP.md` nếu có rule mới

---

## 11. DONE checklist (mỗi màn + group)

```text
[ ] Business logic được giữ nguyên
[ ] UI hierarchy rõ · primary task nổi bật · reading order đã ghi
[ ] Layout theo grammar · position/width/height/spacing đều có lý do
[ ] Quan hệ table/chart/detail đúng
[ ] Toolbar không quá tải · không whitespace/component thừa
[ ] Không layout-by-available-space · không arbitrary positioning
[ ] UK pattern được cite · Financial rules đã áp
[ ] Group consistency đã kiểm
[ ] Visual audit + second pass xong
[ ] Lint sạch (hoặc exception đã ghi)
```

**Self-critique:** 5s hiểu không? nhìn đâu? bấm đâu? đọc/nhảy mắt nhiều không? size sai? hành động cạnh tranh? component thừa chỉ còn vì code? whitespace vô nghĩa?
→ YES / MAYBE / UNCLEAR = **chưa DONE**.

---

## 12. Superficial compliance = FAILURE

Chỉ đổi màu · CSS không đổi hierarchy · resize không đổi quan hệ · card đẹp · thêm khoảng trắng · sample UK rồi kết luận · báo cáo dài không evidence · giữ layout vì "vẫn chạy" · làm mẫu màn đầu tiên.

---

## 13. Deliverables

1. Code — tất cả màn trong scope
2. `UI-DECISION.md` mỗi family/screen
3. `reports/<group>-GROUP-UI-REFACTOR-REPORT.md` với Before/After/Reason/Evidence/Rule + score
4. Cập nhật grammar / `RULES.md` nếu có rule mới hoặc conflict
5. Kết quả lint

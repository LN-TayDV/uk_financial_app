---
name: s7-screen-design
description: Screen design skill — SPEC.md + HTML mock. ĐỌC domain artifacts TRƯỚC. KHÔNG phát minh domain meaning. Thiết kế SPEC.md đầy đủ (14 section chuẩn) + HTML mock cho một màn hình tại một thời điểm.
---

# s7-screen-design — Screen Design SoT

## Năng lực

Thiết kế SPEC.md đầy đủ (14 section chuẩn) + HTML mock cho **một màn hình tại một thời điểm**. Mỗi screen item phải trace được về domain artifact (entity/DTO/use case) — không có UI mồ côi.

## Phạm vi

| Dùng khi | Không dùng khi |
|---|---|
| Thiết SPEC.md + HTML mock cho 1 màn | Thiết kế UI layout/CSS/component/viewport (thuộc s7 catalog 13–16: `13-financial-layout-systems-library.md` → `16-uk-classic-viewport.md`) |
| Trace screen item về domain/DTO/use case | Tự sinh Entity từ Screen (CẤM) |
| Xây wireframe, slot sheet, binding sheet, ALGO mapping | Thêm screen item không có trong SPEC §5 |
| Áp dụng i18n key placeholder, state machine ≥3 states | Thay đổi API endpoint không có trong §7 |
| Validate SPEC theo 14 section, §36A/§36B | Chạy tất cả 68 màn trong một lượt |

## Quy tắc ra quyết định (anti-fabrication)

1. Mọi screen item phải trace được về SPEC.md §5 (field list).
2. Mọi KPI/label phải có i18n key placeholder.
3. Mọi button/action phải trace được về use case.
4. Mọi wireframe phải match với actual SPEC.md layout.
5. KHI wireframe không khớp spec → báo user, không tự sửa.
6. KHI DTO chưa có trong §7 → dừng, không tự tạo.
7. KHI thiếu bằng chứng domain/SPEC → ghi `UNVERIFIED` hoặc `DOMAIN_GAP`, không tự suy đoán.

## SPEC.md — 14 section canonical (bắt buộc thứ tự và tên)

```
§1  Mục đích
§2  User story
§3  Điều kiện vào / Deep-link — phân cấp (parent), điều hướng (entry point), ngữ cảnh (context contract)
§4  Layout (wireframe) — ASCII, zones, glyphs, slot sheet, binding sheet, ALGO mapping
§5  Trường & control (field list)
§6  Hành động (action list)
§7  API / Dữ liệu (DTO definitions — TypeScript)
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability (UI → DTO → Domain) — reference s5-domain-design domain/design.md §6.1
§11 §36B Canonical Checklist (HOM-001 quality)
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết (related screens) — phân biệt parent/hierarchy, cross-link, context contract
```

### §3 Điều kiện vào / Deep-link (MANDATORY)

Mỗi SPEC phải khai báo rõ ba loại quan hệ:
- **Phân cấp (Hierarchy)**: `Parent` = screen ID cha (nếu là màn con). Màn gốc để trống.
- **Điều hướng (Navigation)**: từ màn hình/button/link/tab/hành động nào người dùng mở màn này. Không mặc định mọi entry point là cha–con.
- **Ngữ cảnh (Context)**: `inherits`, `requiredParams`, `restoreOnBack`. Không truyền toàn bộ state màn cha máy móc.

Quy tắc: màn hình con phải được truy cập qua button/link/tab/bảng dữ liệu/thao tác nghiệp vụ trên màn cha — KHÔNG xuất hiện trên thanh điều hướng chính chỉ vì có route/SPEC/component/router.

### §14 Liên kết (MANDATORY)

Phân biệt:
- **Parent**: tối đa 1 cha trong cây phân cấp.
- **Cross-link**: liên kết đến màn nghiệp vụ khác KHÔNG phải cha–con. Không tự biến đích thành con của nguồn.
- **Context contract**: dữ liệu/ngữ cảnh truyền giữa màn nguồn và màn đích.

Mỗi liên kết phải kèm bằng chứng (SPEC màn nguồn đề cập hành động mở màn này, hoặc domain/luồng nghiệp vụ). Nếu không có bằng chứng → đánh dấu `Cần review`, không tự suy đoán.

### §4 Subsections (MANDATORY — 7 subsections)

```
§4.1 Pattern Decision      — Taxonomy → SDL pattern + density
§4.2 Zone Allocation       — Z-CMD/Z-SUB/Z-WORK/Z-AUX or Z-DLG-BODY/Z-DLG-CMD
§4.3 Wireframe             — ASCII with zones + glyphs
§4.4 Slot Sheet            — Slot | Zone | Glyph | Required | Width | Enable Rule
§4.5 Binding Sheet         — Slot | Event | App | Domain | Next UI State | Message
§4.6 Exceptions            — Exception | Reason | Impact | Alternative
§4.7 ALGO Mapping          — Screen Element | ALGO ID | Description
§4.8 IA Review             — information hierarchy, grouping order, density, comparability,
                              navigation, behaviour as data grows + THE ALTERNATIVE CONSIDERED
§4.9 Financial UX Fit      — archetype verdict (statement / cash-flow / allocation /
                              attribution / scenario / sensitivity / correlation /
                              period-comparison / reconciliation / ledger / risk / …)
```

### §4.8 IA Review — MANDATORY (bổ sung 2026-11-05, WP3)

> §4.1–§4.7 mô tả layout. §4.8 **phán xử** layout đó.

§4 phải trả lời, bằng văn bản (không chỉ bằng wireframe):

| # | Câu hỏi bắt buộc |
|---|---|
| 4.8.1 | Cấu trúc tổng thể và thứ tự các nhóm nội dung — thứ tự này theo *task order* hay theo *thói quen*? |
| 4.8.2 | Phân cấp thông tin: primary / supporting / analytical / contextual / actions — rõ ở đâu? |
| 4.8.3 | Quan hệ giữa thông tin chính và thông tin phụ |
| 4.8.4 | Mật độ thông tin — có hợp với tác vụ không (không tối giản hình thức, không nhồi nhét)? |
| 4.8.5 | Khả năng đọc và **so sánh** — những gì cần so sánh có thực sự so sánh được trên màn? |
| 4.8.6 | Khả năng điều hướng vào/ra — khớp §3 / §14? |
| 4.8.7 | Hành vi khi dữ liệu tăng (10 → 1 000 dòng, 1 → 50 kỳ)? |
| 4.8.8 | **Phương án bố cục thay thế đã cân nhắc — và lý do phương án hiện tại thắng** |

> **4.8.8 là hàng chống neo bám.** "Đã được SPEC/prototype trước đó" **không phải** lý do
> hợp lệ. Nếu không có phương án thay thế nào được cân nhắc, ghi rõ là chưa cân nhắc —
> không được bịa một phương án.

### §4.9 Financial UX Fit — MANDATORY (bổ sung 2026-11-05, WP3)

Đặt tên **archetype tài chính** của màn và phán xử sự phù hợp:

`financial statement` · `cash flow` · `portfolio allocation` · `performance attribution` ·
`scenario analysis` · `sensitivity analysis` · `correlation matrix` · `period comparison` ·
`reconciliation` · `ledger` · `transaction history` · `risk analysis` · `reference lookup`

| # | Câu hỏi bắt buộc |
|---|---|
| 4.9.1 | Archetype của màn là gì? |
| 4.9.2 | Dạng trình bày có khớp archetype không (bảng vẫn là bảng, ma trận vẫn là ma trận)? |
| 4.9.3 | Có bảng/ma trận nào bị thay bằng card **chỉ vì dễ triển khai hoặc "có vẻ hiện đại"** không? → nếu có, phải nêu lý do tài chính giữ lại bảng |
| 4.9.4 | Đối chiếu giữa các kỳ — có hỗ trợ không? |
| 4.9.5 | So sánh các đối tượng — có hỗ trợ không? |
| 4.9.6 | Theo dõi biến động — Δ có dấu đúng, base xác định không? |
| 4.9.7 | Phát hiện bất thường — ngưỡng / breach / ngoại lệ có hiện ra không? |
| 4.9.8 | Truy xuất nguồn dữ liệu — nguồn / kỳ / as-of hiển thị được không? |
| 4.9.9 | Ngữ cảnh chỉ số — đơn vị, tiền tệ, basis, actual vs forecast rõ không? |

Số tài chính theo `s4` §19.1: thiếu dữ liệu ≠ 0 · money luôn có mã tiền tệ · phần trăm
luôn có scale · Δ có base. Xem `components/ui/finoraFormat.ts` (prototype) để tham chiếu
cách hiện thực.

> Chi tiết đầy đủ: `SCREEN_MASTER/review/TEMPLATES/SCREEN_DESIGN_REVIEW_CHECKLIST.md` §2–§4.
> Hình thức tự đánh giá bằng checklist **không thay thế** vòng critique độc lập ở `s12-review-audit`
> Part 2.

## §36A Domain Traceability

Mỗi screen item phải có 1 row trong §36A table:

| Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|
| KPI Card: ROE | KPI | ROE = LNST/VCSH | roe: number | UC-001 | LOADED |
| Table Row: Symbol | Data | Security entity | symbol: string | UC-002 | LOADED |

§36A table = trích dẫn từ `domain/design.md §6.1 Screen Item Traceability` (KHÔNG tự tạo row mới).
Minimum: 10 items per screen.

## §36B Canonical Checklist (13 items)

```
[ ] §36A Domain Traceability table present (reference)
[ ] §36A table rows ≥ 10 (theo s5-domain-design domain/design.md §6.1 count)
[ ] §36A table has Domain Source column
[ ] §36B Checklist section present
[ ] §36B has ≥ 13 rows
[ ] TypeScript DTO interfaces present (§7)
[ ] State Machine section present (§9)
[ ] State Machine has ≥ 3 states (INITIAL/LOADING/LOADED/ERROR minimum)
[ ] Damodaran BC mapping present (§12)
[ ] I18N keys section present (§13)
[ ] I18N keys use screen prefix (CTX-NNN_KEY)
[ ] Layout wireframe present (§4)
[ ] API endpoints present with DTO references (§7)
[ ] §3 Entry declares hierarchy/navigation/context relationships + context contract
[ ] §14 Links distinguish parent/hierarchy, cross-link, context contract
```

§36B phải dùng format checklist (`- [x]` / `- [ ]`) để validator nhận diện.

## Automated Validation vs Semantic Review

**Automated validation** (script-based, nhanh, không cần LLM context):
```
python .claude/skills/s7-screen-design/scripts/validate_spec_structure.py <SPEC.md>
```
Kiểm tra: 14 sections có thứ tự đúng; §36A reference đến domain/design.md §6.1 (không inline table); §36B 13 checklist rows (`- [x]`/`- [ ]`); §9 ≥3 states; §13 keys prefixed CTXNNN_; §4 có zones + slot sheet + binding sheet + ALGO mapping; §7 DTO interfaces có type annotation.

**Semantic review** (chỉ chạy sau automated PASS): kiểm tra chất lượng traceability, convention i18n, tuân thủ wireframe SDL, tính chính xác ALGO mapping. Mỗi button/action trong §6 phải có Action Contract có handler wired đến runtime.

## I18N Key Convention

Tiền tố màn: `<CTX><NNN>_` (ví dụ: `CAS002_`, `CFN001_`, `SYS101_`).

Danh mục key:
- `screenName`, `sections.*`, `fields.<fieldId>.label|placeholder|help`
- `actions.<actionId>.label|confirm`, `messages.<messageId>`
- `enums.<EnumType>.<value>`, `states.<StateName>`, `tabs.<tabId>`

§13 MUST là JSON object key:value (không phải markdown table).

## Stop Condition

Đã xong 1 màn khi:
- SPEC.md đủ 14 section với header và thứ tự đúng
- §4 đủ 9 subsections (§4.1–4.9) — §4.8 IA Review + §4.9 Financial UX Fit **không rỗng**
- Automated validation PASS
- Semantic review PASS (hoặc blockers đã lưu trong checkpoint)
- MATRIX.md đã cập nhật bằng bằng chứng cụ thể

## Files đọc trước khi thiết kế (tối thiểu, cho màn CTX-NNNv)

1. `domain/{ctx}/entity/design.md` → §6.1 Screen Item Traceability (nguồn cho §10)
2. `domain/{ctx}/entity/design.md` → §7 DTOs, §8 Services, §9 ALGO refs
3. `SPEC.md` (nếu tồn tại) → grep existing sections
4. `SCREEN_DESIGN_LANGUAGE.md` → Pattern cho loại màn (SDL-A…I)
5. `MATRIX.md` → hàng màn để biết trạng thái

KHÔNG đọc: toàn bộ SDL, toàn bộ SPEC của màn khác, archive docs, file domain không liên quan.

## Tham chiếu

- `s5-domain-design` — domain artifacts (entity/design.md, domain/design.md §6.1) (depends_on)
- `s4-investment-architecture` — business architecture SoT (precedence cao hơn về nghiệp vụ)
- `s11-i18n` — i18n bundle (vi/en)
- `s12-review-audit` — audit §36A/§36B/§36D **+ Part 2 design/UX review** (chạy sau thiết kế)
- `SCREEN_MASTER/review/TEMPLATES/` — 4 template review record cho 1 màn

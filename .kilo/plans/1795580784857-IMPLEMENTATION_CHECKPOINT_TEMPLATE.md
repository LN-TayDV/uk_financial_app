# IMPLEMENTATION CHECKPOINT TEMPLATE — Plan V4, Deliverable #12

> Template cho checkpoint hàng batch (P-batch / S-batch / K-batch). Sinh một file checkpoint
> mới cho mỗi batch hoàn tất, lưu tại `.kilo/plans/checkpoints/`, đặt tên theo convention
> `CP-<BATCH>-<YYYYMMDD>.md`. Không sao chép nội dung plan đã có — chỉ ghi nhận kết quả thực tế
> của batch vừa chạy, liền với evidence + gate + sign-off.

## 1. META

| Trường | Giá trị |
|---|---|
| Checkpoint ID | `CP-<BATCH>-<YYYYMMDD>` |
| Batch | `<K1\|K2\|...\|S1\|...\|S5\|P1\|...\|P13>` |
| Context(s) | `<CTX1, CTX2, ...>` |
| Screen(s) | `<CTX-NNN[a-z]?, ...>` |
| Ngày thực hiện | `YYYY-MM-DD` |
| Thực hiện bởi | `<tên agent / người>` |
| Trạng thái | `DRAFT / READY_FOR_REVIEW / APPROVED / BLOCKED / REJECTED` |
| Base commit | `<git rev-parse HEAD>` |
| Lien plan | `.kilo/plans/1795580784857-production-migration-plan-v4.md` |

## 2. MỤC TIÊU BATCH

Mô tả ngắn gọn mục tiêu batch này theo §8 (roadmap), ví dụ: "S2 — hoàn thiện domain + SPEC redesign cho ACC, CAS, CFN, DAT (31 màn)".

## 3. THAY ĐỔI THỰC TẾ (theo file)

| # | Đường dẫn file | Hành động (create/edit/delete) | Lý do | Evidence trace (BR-ID / FormulaCatalog-# / user directive) |
|---|---|---|---|---|
| 1 | `.claude/screens/<CTX>/<NNN>/<sec>/SPEC.md` | edit | ... | `BR-XX-...` |
| 2 | `.claude/screens/<CTX>/<NNN>/<sec>/domain/design.md` | edit | ... | `BR-XX-...` |
| 3 | `.claude/screens/<CTX>/<NNN>/<sec>/entity/design.md` | edit | ... | `BR-XX-...` |
| 4 | `.claude/screens/<CTX>/<NNN>/<sec>/i18n/vi.json` | edit | ... | `BR-XX-...` |
| 5 | `.claude/screens/<CTX>/<NNN>/<sec>/i18n/en.json` | edit | ... | `BR-XX-...` |

> Quy tắc (CLAUDE.md §2): mọi edit spec phải mang trace `evidence_id` (từ `work/evidence/book-research/`), `FormulaCatalog` `#ID`, hoặc chỉ thị user rõ rệt. Không edit vo lý do.

## 4. GATE KIỂM TRA (Quality Gates — §7.2)

| Gate | Lệnh / kiểm tra | Kết quả thực tế | PASS/FAIL | Ghi chú |
|---|---|---|---|---|
| SPEC validator | 14 section đầy đủ (MATRIX validator) | ... | | |
| §36A traceability | ≥10 dòng, đầy đủ DTO field | ... | | |
| §36B checklist | 14/14 PASS | ... | | |
| §36D Damodaran BC | ≥5 mapping mỗi màn | ... | | |
| I18N parity | ≥15 key, prefix màn, vi/en đồng bộ | ... | | |
| Type-check (FE) | `vue-tsc -p build/typescript/ts-config-view.json` | 0 lỗi cho màn | | *(chỉ khi view/ được mở khóa)* |
| BE unit test | `pytest uk.core -k <context>` | không 실패 mới vs baseline 317/12 | | |
| FE unit test | `npx vitest run <context>/<nnn>/a` | tất cả PASS | | *(chỉ khi view/ được mở khóa)* |
| Sync codegen | `node build/cli/uk.cjs sync` | loại màn/types tăng đúng | | *(chỉ khi view/ được mở khóa)* |
| i18n audit | custom script | vi/en key parity, không dev shorthand | | |
| Evidence audit (s13) | `s13-evidence-audit` | git diff khớp báo cáo, lệnh exit 0 | | |
| uk.vue compliance | custom lint | toàn bộ component từ uk.vue, token `--uk-app-*` | | *(chỉ khi view/ được mở khóa)* |
| uk.core compliance | custom lint | domain service ở `fn.ctx`, API ở `fn.ctx/ws`, không logic trong view | | *(chỉ khi view/ được mở khóa)* |

## 5. DOMAIN GAP (nếu có)

| Gap ID | Domain | Màn ảnh hưởng | Tác động | Kế hoạch giải quyết | Owner |
|---|---|---|---|---|---|
| GAP-XXX | ... | ... | ... | ... | ... |

> Quy tắc (§9.2): không Domain_GAP bị lặng lẽ đóng. Mỗi gap phải có: résolution, evidence, hoặc chấp nhận rõ ràng kèm rủi ro ghi chép.

## 6. RÚT RA / RỦI RO / BLOCKER

- Rút ra: ...
- Rủi ro còn lại: ...
- Blocker (nếu BLOCKED): lý do + điều kiện để mở khóa + ai được hỏi.

## 7. SIGN-OFF

| Vai trò | Tên | Ngày | Ý kiến | Chữ ký |
|---|---|---|---|---|
| Thực hiện | ... | ... | ... | ... |
| Reviewer (domain) | ... | ... | ... | ... |
| Stakeholder | ... | ... | ... | ... |

> Checkpoint chỉ được đánh `APPROVED` khi toàn bộ gate PASS và các blocker đã có kế hoạch rõ. Các gate đánh `*` yêu cầu `uk.fn/fn.web/view/` được mở khóa (P10 + user "OK PROMOTE TO PRODUCTION") — trước đó checkpoint giữ trạng thái `DRAFT` đối với phần FE.

## 8. TIẾP THEO

- Batch kế tiếp: `<BATCH+1>`
- Hành động cần user xác nhận: `<nếu có>`
- Open questions chưa giải quyết (§12.3 plan): `<danh sách>`

---

**Văn bản mẫu (viết bằng tiếng Việt theo CLAUDE.md §7).** Sao chép template này, điền đầy đủ, rồi review với stakeholder trước khi sang batch kế tiếp.

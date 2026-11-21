# BR-04 — Domain Impact Trace & Change Proposal

## 1. Identity
- **ID**: BR-04
- **Tên**: Domain Impact Trace & Change Proposal
- **Nhóm**: D — Domain impact analysis + E — Domain correction and change proposal
- **Mục tiêu**: Với mỗi lý thuyết/phương pháp có khả năng áp dụng (từ BR-03), thực hiện truy vết `Book Evidence → Financial Concept → Business Use Case → Domain → Entity → Relationship → Data Contract → Calculation → Analytics → Screen → Test`; xác định sai sót/khoảng trống; đề xuất thay đổi tối thiểu; thực hiện nếu trong quyền cho phép, chặn nếu vượt quyền.
- **Trạng thái**: **TODO**
- **Depends on**: BR-03 (cần kết quả validation trước khi truy vết domain impact)

## 2. Business Rationale
Không tạo domain, entity, relationship, business rule, API hoặc schema chỉ để khớp với cấu trúc của sách. Không ép kiến thức nghiên cứu vào sản phẩm khi không có nhu cầu nghiệp vụ xác thực. Chỉ thay đổi domain khi nghiên cứu chứng minh được sai sót hoặc khoảng trống có căn cứ bằng chứng. Phân biệt rõ bằng chứng (có trang sách) với suy luận (quyết định thiết kế của Finora).

## 3. Dependencies
- **Tiên quyết**: BR-03 = DONE (có validation result APPLICABLE/NEEDS_BUSINESS_DECISION)
- **Có thể chạy song song**: Mỗi impact trace là một đơn vị độc lập.
- **Điều kiện mở khóa**: BR-03 = DONE
- **Integration point**: Kết quả BR-04 (change proposal) được P5 (formula provenance), P9 (screen gap closure), P2 (domain audit) sử dụng khi đến phase đó. BR-04 KHÔNG tự sửa P5/P9 — chỉ提出 propuesta, P5/P9 quyết định thực hiện theo quyền của họ.

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/book-research/BR-04-impact-<topic>.md`, `.claude/work/evidence/book-research/evidence-registry.md` (change records + DOMAIN_GAP log), `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- **Loại trừ**: KHÔNG tự tạo domain/entity/relationship/business rule/API/schema chỉ để khớp sách, KHÔNG ép kiến thức vào sản phẩm không có nhu cầu nghiệp vụ, KHÔNG tự sửa production uk.fn/uk.vue/uk.core (chỉ trong phạm vi đã được user phê duyệt), KHÔNG tự mở rộng quyền sửa file

## 5. Sources of Truth
- Kết quả validation BR-03 (`.claude/work/evidence/book-research/BR-03-validation-*.md`)
- Bằng chứng sách BR-02 (`.claude/work/evidence/book-research/BR-02-*.md`)
- Domain artifacts hiện tại: `.claude/screens/MATRIX.md`, `.claude/screens/REGISTRY.md`, `.claude/s4-investment-architecture/ARCHITECTURE.md`, `.claude/governance/fn-formula.md`, `.claude/screens/prototype/` (reference, read-only)
- `.claude/work/tasks/P5-formula-engine.md`, `P9-gap-closure.md`, `P2-domain-design-audit.md` (integration points, read-only)

## 6. Current State
- Chưa có impact trace hay change proposal nào từ sách. BR-03 sẽ cung cấp validation result.
- Viện bản đề xuất thay đổi từ sách chỉ được thực hiện khi:
  (a) nghiên cứu chứng minh sai sót/khoảng trống có bằng chứng trang sách, VÀ
  (b) có nhu cầu nghiệp vụ xác thực, VÀ
  (c) nằm trong quyền cho phép (xem CHECKPOINT.md Scope Boundaries).
- Nếu vượt quyền → ghi rõ "thay đổi bị chặn" + lý do, KHÔNG tự thực hiện.

## 7. Execution Steps (lặp lại cho mỗi lý thuyết/phương pháp APPLICABLE từ BR-03)
1. **Truy vết**: ghi chuỗi `Book Evidence → Financial Concept → Business Use Case → Domain → Entity → Relationship → Data Contract → Calculation → Analytics → Screen → Test` với trích dẫn sách (tác giả, sách, phiên bản, chapter, trang).
2. **Xác định vấn đề**: domain/usecase hiện tại có phản ánh đúng nghiệp vụ không? Entity/quan hệ đã đủ chưa, bị mô hình hóa sai hoặc thiếu không? Dữ liệu nào cần có, dữ liệu nào là input, dữ liệu nào là kết quả dẫn xuất? Công thức/business rule nào cần xác minh? Analytics/bảng/ma trận/biản đồ/form nào cần thay đổi? API/backend/persistence/component nào bị ảnh hưởng?
3. **Ghi vấn đề chưa kết luận** (thiếu nguồn, thiếu dữ liệu, cần quyết định nghiệp vụ) — KHÔNG bịt bởi trạng thái hoàn thành.
4. **Nếu có sai sót/khoảng trống có căn cứ**: thực hiện change proposal theo §8 (bằng chứng+trang, artifact hiện tại vấn đề, khác biệt hiện tại vs đề xuất, phân loại, tác động, đề xuất thay đổi tối thiểu, file cần sửa + dependency + quyền + acceptance criteria).
5. **Phân loại vấn đề**: `VERIFIED_ERROR` (đã chứng minh bằng bằng chứng trang sách) / `INFERRED_NEEDS_VERIFICATION` (suy luận cần xác minh) / `DOMAIN_GAP` (khoảng trống cần quyết định nghiệp vụ).
6. **Quyền thực hiện**: 
   - Change proposal **KHÔNG tự sửa** `.claude/screens/**` (READ-ONLY), `uk.fn/fn.web/view/**` (FORBIDDEN đến P10), `uk.vue`/`uk.core` (READ-ONLY đến P4/P9).
   - Nếu thay đổi nằm trong quyền P5 (formula provenance, 1 test file `uk.core/tests/test_formula_*.py`) → BR-04 đề xuất, P5 thực hiện khi đến phase.
   - Nếu thay đổi nằm trong quyền P9 (prototype `index.vue`, `*.vm.ts`, `*.style.css`, thêm `*.test.ts`, SPEC.md) → BR-04 đề xuất, P9 thực hiện khi đến phase.
   - Nếu thay đổi là domain entity/relationship/business rule (s4-investment-architecture) → BR-04 đề xuất, P2/P9 thực hiện khi đến phase.
   - Nếu vượt quyền → ghi "BLOCKED: <ly do>", KHÔNG tự sửa. Escalate sang P5/P9/P2 hoặc user phê duyệt.
7. Đăng ký change record + DOMAIN_GAP vào evidence-registry.
8. Ghi checkpoint: topic, sách/chapter/trang, phân loại, trạng thái thay đổi (đã thực hiện / bị chặn / chờ P-phase thực hiện).

## 8. Deliverables
- `.claude/work/evidence/book-research/BR-04-impact-<topic>.md` — impact trace + change proposal, schema:
  - `topic`, `book/chapter/page` (+ trich dan), `financial_concept`, `business_usecase`, `domain_entity_relationship`, `data_contract`, `calculation`, `analytics_screen_test`, `van_de_phat_hien`, `phan_loai` (VERIFIED_ERROR / INFERRED_NEEDS_VERIFICATION / DOMAIN_GAP), `tac_dong_entity_data_calc_analytics_screen_api_test`, `de_xuat_thay_doi_toi_thieu`, `file_can_sua` (liệt kê rõ: domain entity file, SPEC.md section, prototype `index.vue`/`*.vm.ts`, FormulaCatalog file), `dependency` (P5/P9/P2), `quyen_han` (da_duoc_phe_duyet / vuot_quyen), `acceptance_criteria`, `trang_thai` (da_thuc_hien / bi_chuan_ly_do / cho_p5_p9_p2_thuc_hien).
- `.claude/work/evidence/book-research/evidence-registry.md` — thêm change record + DOMAIN_GAP log.

**Mục tiêu cuối cùng của change proposal:** mỗi bản phải ghi rõ "sửa domain ở đâu, sửa SPEC ở đâu, sửa prototype ở đâu" để P5/P9/P2 có thể thực hiện tiếp. BR-04 chỉ NGHIÊN CỨU + ĐỀ XUẤT; P5/P9/P2 là track thực hiện sửa domain/spec/prototype.

## 9. Evidence-registry schema (change record / DOMAIN_GAP)
- `evidence_id`: BR-04-<topic>-<seq>
- `book`, `chapter`, `page`
- `content_supported`
- `verification_status`: DIRECTLY_VERIFIED / INFERRED / NOT_VERIFIED / NOT_EXTRACTABLE
- `linked_domain_usecase`: use case Finora
- `linked_test`: test liên quan (hoặc `none-yet`)
- `record_type`: CHANGE_PROPOSAL / DOMAIN_GAP
- `classification`: VERIFIED_ERROR / INFERRED_NEEDS_VERIFICATION / DOMAIN_GAP
- `status`: APPLIED / BLOCKED_REASON / PENDING_BUSINESS_DECISION
- `source_file`: file artifact BR-04

## 10. Tests
- Không lệnh test build. Kiểm tra: mỗi change proposal có `phan_loai` rõ ràng, `trich_dan_chinh_xac` kèm trang sách, `quyen_han` ghi `da_duoc_phe_duyet` mới được đánh dấu `da_thuc_hien`; `vuot_quyen` phải đánh dấu `bi_chuan` + lý do.

## 11. Evidence
- `.claude/work/evidence/book-research/BR-04-impact-*.md`
- `.claude/work/evidence/book-research/evidence-registry.md`

## 12. Exit Conditions
- **PASS**: Ít nhất một impact trace đã được ghi kèm truy vết đầy đủ và change proposal (nếu có vấn đề); phân loại rõ ràng; thay đổi trong quyền đã thực hiện, vượt quyền đã bị chặn + lý do; checkpoint ghi trạng thái.
- **FAIL**: Biến đề xuất chưa kiểm chứng thành domain truth, hoặc tự sửa production vượt quyền, hoặc tạo domain/entity chỉ để khớp sách.
- **BLOCKED**: Nếu cần quyết định nghiệp vụ chưa có → đánh dấu `DOMAIN_GAP` + `PENDING_BUSINESS_DECISION`, không coi là "đã giải quyết".

## 13. Checkpoint
- Ghi tại đây: topic / sách-chapter-trang / phân loại / trạng thái thay đổi (đã thực hiện / bị chặn lý do).
- Next unlockable: BR-05 (depends on BR-04)

## 14. Next Task
BR-05 (depends on BR-04)

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-04 là responsibility chưa có.
- Integration point: P5 (formula provenance), P9 (screen gap closure), P2 (domain audit) đọc BR-04 change records khi đến phase của họ.
